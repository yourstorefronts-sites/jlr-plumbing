"use client";

import type { BlockHeadlineProps } from "./blockHeadlineProps";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { isLight } from "@/lib/colorUtils";
import EmptyImageSlot from "@/components/EmptyImageSlot";
import { useEditMode } from "@/components/EditModeProvider";

export type StepCard = {
  title: string;
  description: string;
  icon?: string;
  stepNumber?: number | string;
};

type StepByStepCardsProps = {
  steps?: StepCard[];
  primaryColor: string;
  backgroundColor: string;
  accentColor: string;
} & BlockHeadlineProps;

// How many cards behind the active one stay visible as peeking edges.
const PEEK_DEPTH = 3;
// Per-card visual offsets for the resting pack (in px / scale / opacity units).
const PEEK_Y = 26; // vertical edge separation between stacked cards
const PEEK_SCALE = 0.05; // how much smaller each card behind is
const PEEK_DIM = 0.18; // how much dimmer each card behind is
// Dwell: fraction of each card's scroll band it sits still on top (readable)
// before it begins exiting. 0.6 = hold for 60%, exit over the last 40%.
const DWELL = 0.6;
// Exit motion of the leaving card: how far up and to the right it travels (px),
// and the small 3D tip applied as it goes.
const EXIT_Y = -460; // travels up and off the top
const EXIT_X = 220; // drifts right
const EXIT_ROT_X = 10; // small tip back
const EXIT_ROT_Y = 12; // small tip sideways

// ── Button-driven advance ───────────────────────────────────────────────────
// The prev/next buttons do NOT hold an index and do NOT write to the
// `progress` MotionValue. They animate the WINDOW SCROLL POSITION to the
// target card's document offset, so the deck stays exactly what it already
// is: a pure function of the scrollbar. That keeps one source of truth and
// leaves scroll-up reversibility intact.
//
// Tween rate is constant (px/second) so a click reads as an ordinary — if
// brisk — scroll rather than a teleport. One card band is ~125-140vh of
// scroll (span/(n-1) where span = n*120vh - 100vh), i.e. ~1000-1120px on an
// 800px-tall laptop viewport → ~830-930ms per step, inside the clamp.
const TWEEN_PX_PER_SEC = 1200;
const TWEEN_MIN_MS = 450;
const TWEEN_MAX_MS = 1100;

// Tapping a button on a touch screen almost always emits a touchmove or two
// as the finger lifts, which would cancel the tween the tap just started.
// Touchmoves arriving inside this window after a tween starts are ignored;
// a deliberate drag keeps firing well past it and still cancels.
const TOUCH_GRACE_MS = 150;

// Keys that mean "the user is scrolling" — any of them kills an in-flight
// tween so a manual scroll always wins over a button press.
const SCROLL_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "PageUp",
  "PageDown",
  "Home",
  "End",
]);

const easeInOutQuad = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

export default function StepByStepCards({
  steps = [],
  headline,
  subheadline = "",
  imageUrl = "",
  primaryColor,
  backgroundColor,
  sectionBackground,
  accentColor,
}: StepByStepCardsProps) {
  // Same slot gate as the galleries / FAQ / footer: the owner sees the dashed
  // "Add a photo" frame in every edit mode; visitors and demo see nothing.
  const edit = useEditMode();
  const showSlots = !!edit?.isOwner && !!edit.editing;
  const sectionBg = sectionBackground ?? backgroundColor;
  const bgIsLight = isLight(sectionBg);
  const cardBg = bgIsLight ? "#ffffff" : "#1c1c1e";
  const cardBorder = bgIsLight ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.12)";
  const cardShadow = bgIsLight
    ? "0 24px 60px -20px rgba(0,0,0,0.25)"
    : "0 24px 60px -20px rgba(0,0,0,0.6)";
  const textPrimary = bgIsLight ? "#1a1a1a" : "#ffffff";
  const textSecondary = bgIsLight ? "#4a4a4a" : "#cfcfcf";
  const stepNumberBg = bgIsLight ? "rgba(0,0,0,0.05)" : "rgba(255,255,255,0.06)";
  const stepNumberBorder = bgIsLight ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.2)";

  const sectionRef = useRef<HTMLElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  // Render from the `steps` prop only — no in-component placeholder content.
  const list = (steps ?? []).slice(0, 8);
  const n = Math.max(1, list.length);

  const { scrollYProgress } = useScroll({
    target: isMounted ? sectionRef : undefined,
    offset: ["start start", "end end"],
  });

  // Continuous active position along the deck: 0 → n-1, tracks the scrollbar
  // in real time (no rounding). A value of 1.5 means "halfway between card 1
  // and card 2". The per-card dwell (below) reshapes how this maps to motion.
  const progress = useTransform(scrollYProgress, [0, 1], [0, n - 1]);

  // ── Prev/next controls ────────────────────────────────────────────────────
  // Every card carries its own buttons, so `activeIndex` exists to answer one
  // question: which card is on top, and therefore whose buttons accept
  // pointer events. It is derived from `progress` (never written to it), so it
  // cannot disagree with the scrollbar. The click handler re-reads
  // progress.get() rather than trusting this state.
  const [activeIndex, setActiveIndex] = useState(0);
  useEffect(() => {
    const sync = (v: number) =>
      setActiveIndex(Math.max(0, Math.min(n - 1, Math.round(v))));
    sync(progress.get());
    return progress.on("change", sync);
  }, [progress, n]);

  const tweenRef = useRef<number | null>(null);
  // Teardown for the cancel listeners, which exist only while a tween is in
  // flight — an off-screen deck must not sit on every wheel event on the page.
  const detachRef = useRef<(() => void) | null>(null);

  const cancelTween = useCallback(() => {
    if (tweenRef.current !== null) {
      cancelAnimationFrame(tweenRef.current);
      tweenRef.current = null;
    }
    if (detachRef.current !== null) {
      detachRef.current();
      detachRef.current = null;
    }
  }, []);

  // Scroll the window to the document offset at which card `k` is on top.
  // useScroll's offset is ["start start", "end end"], so scrollYProgress is 0
  // when the section top meets the viewport top and 1 when its bottom meets
  // the viewport bottom — the scrollable span is offsetHeight - innerHeight.
  const scrollToIndex = useCallback(
    (k: number) => {
      const el = sectionRef.current;
      if (!el || n < 2) return;

      const span = el.offsetHeight - window.innerHeight;
      if (span <= 0) return;

      const sectionTop = el.getBoundingClientRect().top + window.scrollY;
      const targetY = sectionTop + (k / (n - 1)) * span;
      const startY = window.scrollY;
      const distance = targetY - startY;

      // Any in-flight tween dies first so rapid clicks don't stack.
      cancelTween();
      if (Math.abs(distance) < 1) return;

      const reduced =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        window.scrollTo(window.scrollX, targetY);
        return;
      }

      const duration = Math.min(
        TWEEN_MAX_MS,
        Math.max(TWEEN_MIN_MS, (Math.abs(distance) / TWEEN_PX_PER_SEC) * 1000),
      );
      const startedAt = performance.now();

      // Manual scrolling always wins: wheel, touch, or a scroll key cancels the
      // tween and leaves the page wherever the user put it. Our own tween moves
      // the page with scrollTo, which fires none of these, so it never
      // self-cancels. Registered here and torn down the moment the tween ends.
      const onTouchMove = () => {
        if (performance.now() - startedAt < TOUCH_GRACE_MS) return;
        cancelTween();
      };
      const onKey = (e: KeyboardEvent) => {
        if (SCROLL_KEYS.has(e.key)) cancelTween();
      };
      window.addEventListener("wheel", cancelTween, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: true });
      window.addEventListener("keydown", onKey);
      detachRef.current = () => {
        window.removeEventListener("wheel", cancelTween);
        window.removeEventListener("touchmove", onTouchMove);
        window.removeEventListener("keydown", onKey);
      };

      const frame = (now: number) => {
        const t = Math.min(1, (now - startedAt) / duration);
        window.scrollTo(window.scrollX, startY + distance * easeInOutQuad(t));
        if (t < 1) {
          tweenRef.current = requestAnimationFrame(frame);
          return;
        }
        // Natural completion — drop the listeners with the tween.
        tweenRef.current = null;
        if (detachRef.current !== null) {
          detachRef.current();
          detachRef.current = null;
        }
      };
      tweenRef.current = requestAnimationFrame(frame);
    },
    [n, cancelTween],
  );

  // Current card = the live progress value rounded; target that ± 1, clamped.
  const step = useCallback(
    (delta: number) => {
      const current = Math.round(progress.get());
      const target = Math.max(0, Math.min(n - 1, current + delta));
      scrollToIndex(target);
    },
    [progress, n, scrollToIndex],
  );

  // Safety net: a tween still in flight at unmount takes its listeners with it.
  useEffect(() => cancelTween, [cancelTween]);

  return (
    <>
      {/* Header */}
      <div
        className="w-full px-4 pb-8 pt-16 text-center md:px-6"
        style={{ backgroundColor: sectionBg }}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            data-wf-image="imageUrl"
            alt=""
            className="mx-auto mb-6 h-32 max-w-2xl rounded-2xl object-cover md:h-40"
          />
        ) : showSlots ? (
          <EmptyImageSlot path="imageUrl" whileEditing className="mx-auto mb-6 h-32 max-w-2xl md:h-40" />
        ) : null}
        {headline ? (
          <h2
            className="font-semibold tracking-tight"
            style={{ color: textPrimary, fontSize: "clamp(1.75rem, 1.1rem + 3.2vw, 3rem)" }}
            data-wf-path="headline"
          >
            {headline}
          </h2>
        ) : null}
        {subheadline ? (
          <p
            className="mx-auto mt-3 max-w-3xl"
            style={{ color: textSecondary, fontSize: "clamp(1rem, 0.9rem + 0.6vw, 1.25rem)" }}
            data-wf-path="subheadline"
          >
            {subheadline}
          </p>
        ) : null}
      </div>

      {/* Pinned scroll-driven card-shuffle (renders at all widths) */}
      <section
        ref={sectionRef}
        className="relative w-full"
        style={{ height: `${n * 120}vh`, backgroundColor: sectionBg }}
        aria-label={headline || undefined}
      >
        <div className="sticky top-0 flex min-h-screen w-full items-center justify-center overflow-hidden px-6">
          <div
            className="relative w-full"
            style={{ width: "min(90vw, 560px)", height: "min(70vh, 460px)", perspective: "1200px" }}
          >
            {/* `card`, not `step` — the map parameter would otherwise shadow
                the `step` callback we need to hand down as onStep. */}
            {list.map((card, i) => (
              <ShuffleCard
                key={`${card.title}-${i}`}
                step={card}
                index={i}
                total={n}
                activeIndex={activeIndex}
                onStep={step}
                progress={progress}
                cardBg={cardBg}
                cardBorder={cardBorder}
                cardShadow={cardShadow}
                textPrimary={textPrimary}
                textSecondary={textSecondary}
                stepNumberBg={stepNumberBg}
                stepNumberBorder={stepNumberBorder}
                primaryColor={primaryColor}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// Inline chevron — no icon library dependency. Inherits the button's color.
function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
    >
      <polyline points={direction === "left" ? "15 18 9 12 15 6" : "9 18 15 12 9 6"} />
    </svg>
  );
}

type ShuffleCardProps = {
  step: StepCard;
  index: number;
  total: number;
  // Internal, parent→child only — NOT part of StepByStepCardsProps, so the
  // assembler's accepted-props set stays new Set(["steps"]).
  activeIndex: number;
  onStep: (delta: number) => void;
  progress: MotionValue<number>;
  cardBg: string;
  cardBorder: string;
  cardShadow: string;
  textPrimary: string;
  textSecondary: string;
  stepNumberBg: string;
  stepNumberBorder: string;
  primaryColor: string;
};

function ShuffleCard({
  step,
  index,
  total,
  activeIndex,
  onStep,
  progress,
  cardBg,
  cardBorder,
  cardShadow,
  textPrimary,
  textSecondary,
  stepNumberBg,
  stepNumberBorder,
  primaryColor,
}: ShuffleCardProps) {
  const n = total;

  // Which controls this card carries, decided purely by its position in the
  // deck — there are no disabled buttons, the ends simply omit the one that
  // would go nowhere. A single-card deck falls out of this with no buttons.
  const showBack = index > 0;
  const showForward = index < n - 1;
  // Only the card on top may be clicked. Gating on index (not opacity or
  // z-index) is what keeps the leaving card inert: it flies off fully opaque
  // and above the whole pack, so any visual test would still call it live.
  const isActive = index === activeIndex;

  // ── Flip-up-and-out deck (variant A) with per-card dwell ────────────────
  // `raw` = index - progress (continuous).
  //   raw >= 0  → resting pack member, peeking by its edge (depth = raw).
  //   raw  < 0  → this card is the one leaving. It does NOT come back —
  //               it holds on top (dwell), then flies UP + RIGHT with a small
  //               3D tip and is gone. Deck depletes.
  //
  // The leaving card's progress through its exit is `exit` ∈ [0,1], built
  // from the dwell: it stays put (exit=0) for the first DWELL of the band,
  // then ramps to 1 over the remaining (1 - DWELL). So each card sits still
  // and readable, then exits quickly. Everything is a function of live
  // `progress`, so it's scroll-linked and reversible on scroll-up.

  // Map the leaving card's raw∈(-1,0] to an exit progress 0→1 with dwell hold.
  const exitOf = (raw: number) => {
    const t = -raw; // 0 at top, →1 as the next card fully arrives
    if (t <= DWELL) return 0; // dwell: still on top, readable
    return (t - DWELL) / (1 - DWELL); // ramp out over the remaining band
  };

  // Vertical: resting cards fan downward by depth; the leaving card holds at 0
  // during dwell, then travels up and off (EXIT_Y) as exit ramps.
  const y = useTransform(progress, (p) => {
    const raw = index - p;
    if (raw >= 0) {
      const depth = Math.min(raw, PEEK_DEPTH);
      return depth * PEEK_Y;
    }
    const e = exitOf(raw);
    return e * EXIT_Y;
  });

  // Horizontal: resting cards centered (0); leaving card drifts right as it exits.
  const x = useTransform(progress, (p) => {
    const raw = index - p;
    if (raw >= 0) return 0;
    return exitOf(raw) * EXIT_X;
  });

  // Small 3D tip — only the leaving card, only as it exits (zero during dwell).
  const rotateX = useTransform(progress, (p) => {
    const raw = index - p;
    if (raw >= 0) return 0;
    return exitOf(raw) * EXIT_ROT_X;
  });
  const rotateY = useTransform(progress, (p) => {
    const raw = index - p;
    if (raw >= 0) return 0;
    return exitOf(raw) * EXIT_ROT_Y;
  });

  // Scale: active full size; resting cards shrink with depth; leaving card
  // holds full size during dwell, then shrinks very slightly as it flies off.
  const scale = useTransform(progress, (p) => {
    const raw = index - p;
    if (raw >= 0) {
      const depth = Math.min(raw, PEEK_DEPTH);
      return 1 - depth * PEEK_SCALE;
    }
    return 1 - exitOf(raw) * 0.08;
  });

  // Opacity: NO fade on the leaving card (it flies off fully opaque, per spec).
  // Resting cards dim progressively into the pack; cards deeper than the peek
  // window go to 0 so we never show all 8 hard-edged at once.
  const opacity = useTransform(progress, (p) => {
    const raw = index - p;
    if (raw < 0) return 1; // leaving card stays fully opaque until it's off-screen
    if (raw > PEEK_DEPTH + 0.5) return 0;
    return Math.max(0, 1 - Math.min(raw, PEEK_DEPTH) * PEEK_DIM);
  });

  // z-index: leaving card stays above everything until gone; resting cards
  // layer by depth (nearer the front = higher).
  const zIndex = useTransform(progress, (p) => {
    const raw = index - p;
    if (raw < 0) return n + 2; // leaving card on top of the whole pack
    return Math.round(n - raw);
  });

  return (
    <motion.div
      className="absolute inset-0 flex flex-col rounded-3xl border p-8 lg:p-10"
      style={{
        backgroundColor: cardBg,
        borderColor: cardBorder,
        boxShadow: cardShadow,
        transformOrigin: "center center",
        transformStyle: "preserve-3d",
        backfaceVisibility: "hidden",
        x,
        y,
        rotateX,
        rotateY,
        scale,
        opacity,
        zIndex,
      }}
    >
      <div className="mb-5 flex items-center gap-4">
        <span
          className="inline-flex items-center justify-center rounded-full font-semibold"
          style={{
            color: textPrimary,
            border: `1px solid ${stepNumberBorder}`,
            backgroundColor: stepNumberBg,
            width: "clamp(2.75rem, 4vw, 3.5rem)",
            height: "clamp(2.75rem, 4vw, 3.5rem)",
            fontSize: "clamp(1rem, 1.2vw, 1.25rem)",
          }}
          aria-hidden
          data-wf-path={`steps.${index}.stepNumber`}
        >
          {step.stepNumber ?? index + 1}
        </span>
        {step.icon ? (
          <span style={{ fontSize: "clamp(2rem, 3vw, 3rem)" }} aria-hidden>
            {step.icon}
          </span>
        ) : null}
        <span
          className="ml-auto font-medium uppercase tracking-widest"
          style={{ color: textSecondary, fontSize: "clamp(0.7rem, 0.9vw, 0.85rem)", opacity: 0.7 }}
          aria-hidden
        >
          {index + 1} / {n}
        </span>
      </div>
      <h3
        className="font-semibold tracking-tight"
        style={{ color: textPrimary, fontSize: "clamp(1.6rem, 1rem + 2vw, 2.5rem)" }}
        data-wf-path={`steps.${index}.title`}
      >
        {step.title}
      </h3>
      {/* CLAMPED — the card is a FIXED-HEIGHT box and this paragraph is the only
          part of it that grows. The card is `absolute inset-0` inside a parent
          sized min(90vw, 560px) × min(70vh, 460px), so it cannot expand to fit
          its content. The footer below (arrows + progress bar) is a NORMAL-FLOW
          `mt-auto` child, so mt-auto collapses to zero once the content fills the
          box and the footer is pushed straight past the bottom edge. The card
          itself sets no `overflow`, so the default `visible` lets the footer
          render OUTSIDE the card's rounded border — only the outer wrapper's
          `overflow-hidden` eventually clips it, which loses the arrows entirely
          rather than tidying them.
          At the desktop clamp ceiling (~22.4px text, 1.625 line-height, ~480px of
          content width) roughly four lines fit before the footer starts moving,
          so 4 is the clamp. Over-long copy now truncates inside the card instead
          of extruding the controls out of it. The real fix is upstream — the
          architect prompt caps step descriptions at 25 words — and this is the
          backstop for when a model overruns it anyway. */}
      <p
        className="mt-4 font-normal leading-relaxed"
        style={{
          color: textSecondary,
          fontSize: "clamp(1.05rem, 0.9rem + 0.8vw, 1.4rem)",
          display: "-webkit-box",
          WebkitBoxOrient: "vertical",
          WebkitLineClamp: 4,
          overflow: "hidden",
        }}
        data-wf-path={`steps.${index}.description`}
      >
        {step.description}
      </p>
      {/* Foot of the card: controls sit directly above the progress bar, and
          the shared mt-auto pins the pair to the bottom so they never overlap. */}
      <div className="mt-auto">
        {showBack || showForward ? (
          <div
            className="mb-6 flex justify-center gap-4"
            style={{ pointerEvents: isActive ? "auto" : "none" }}
          >
            {showBack ? (
              <button
                type="button"
                aria-label="Previous step"
                tabIndex={isActive ? 0 : -1}
                onClick={() => onStep(-1)}
                className="inline-flex cursor-pointer items-center justify-center rounded-full border transition-opacity hover:opacity-70"
                style={{
                  width: 44,
                  height: 44,
                  backgroundColor: stepNumberBg,
                  borderColor: stepNumberBorder,
                  color: textPrimary,
                }}
              >
                <Chevron direction="left" />
              </button>
            ) : null}
            {showForward ? (
              <button
                type="button"
                aria-label="Next step"
                tabIndex={isActive ? 0 : -1}
                onClick={() => onStep(1)}
                className="inline-flex cursor-pointer items-center justify-center rounded-full border transition-opacity hover:opacity-70"
                style={{
                  width: 44,
                  height: 44,
                  backgroundColor: stepNumberBg,
                  borderColor: stepNumberBorder,
                  color: textPrimary,
                }}
              >
                <Chevron direction="right" />
              </button>
            ) : null}
          </div>
        ) : null}
        <div
          className="h-1 w-full rounded-full"
          style={{ backgroundColor: stepNumberBg }}
          aria-hidden
        >
          <div
            className="h-full rounded-full"
            style={{ width: `${((index + 1) / n) * 100}%`, backgroundColor: primaryColor }}
          />
        </div>
      </div>
    </motion.div>
  );
}
