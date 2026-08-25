"use client";

import type { BlockHeadlineProps } from "./blockHeadlineProps";
import { motion } from "framer-motion";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { isLight } from "@/lib/colorUtils";
import { useEditMode } from "@/components/EditModeProvider";
import EmptyImageSlot from "@/components/EmptyImageSlot";

export type LightTestimonial = {
  quote?: string;
  author?: string;
  name?: string;
  role?: string;
  avatar?: string;
  imageUrl?: string;
  rating?: number;
};

type TestimonialCardsLightProps = {
  headline?: string;
  testimonials?: LightTestimonial[];
  /** Alias for `testimonials`. */
  reviews?: LightTestimonial[];
  primaryColor: string;
  backgroundColor: string;
  accentColor: string;
} & BlockHeadlineProps;

const DEFAULT_PRIMARY = "#a78bfa";
const EASE = [0.22, 1, 0.36, 1] as const;
const CLAMP_LINES = 4;

function StarRating({ rating = 5, color }: { rating?: number; color: string }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className="h-4 w-4"
          viewBox="0 0 20 20"
          fill={i < rating ? color : "none"}
          stroke={i < rating ? "none" : "#d1d5db"}
          strokeWidth={1.5}
          aria-hidden
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function LightCard({
  item,
  index,
  listKey,
  cardBg,
  cardBorder,
  cardShadow,
  textSecondary,
  primaryColor,
  accentColor,
}: {
  item: LightTestimonial;
  index: number;
  /** Which prop the rendered list came from ("testimonials" or the "reviews"
      alias) — the owner editor's path must name the array actually emitted. */
  listKey: "testimonials" | "reviews";
  cardBg: string;
  cardBorder: string;
  cardShadow: string;
  textSecondary: string;
  primaryColor: string;
  accentColor: string;
}) {
  const name = item.author ?? item.name ?? "";
  const nameKey = item.author != null ? "author" : "name";
  const avatar = item.avatar ?? item.imageUrl ?? "";
  const edit = useEditMode();
  const showSlots = !!edit?.isOwner && !!edit.editing;
  const quoteRef = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);

  useLayoutEffect(() => {
    const el = quoteRef.current;
    if (!el || expanded) return;
    const measure = () => setOverflowing(el.scrollHeight > el.clientHeight + 1);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [expanded, item.quote]);

  const quoteStyle: CSSProperties | undefined = expanded
    ? undefined
    : {
        display: "-webkit-box",
        WebkitLineClamp: CLAMP_LINES,
        WebkitBoxOrient: "vertical",
        overflow: "hidden",
      };

  return (
    <motion.div
      className={`flex flex-col rounded-2xl border p-6 transition-shadow ${cardBg} ${cardBorder} ${cardShadow}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: EASE }}
    >
      <StarRating rating={item.rating ?? 5} color={accentColor} />
      <p ref={quoteRef} className={`mt-4 text-sm leading-relaxed ${textSecondary}`} style={quoteStyle}>
        {/* The quote gets its own marked span so the owner editor can edit it —
            the curly-quote glyphs are decorative siblings and stay untouched. */}
        &ldquo;<span data-wf-path={`${listKey}.${index}.quote`}>{item.quote ?? ""}</span>&rdquo;
      </p>
      {(overflowing || expanded) && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-2 self-start text-xs font-semibold underline-offset-2 hover:underline"
          style={{ color: primaryColor }}
        >
          {expanded ? "Read less" : "Read more"}
        </button>
      )}
      <div className="mt-auto flex items-center gap-3 pt-5">
        {avatar ? (
          <img
            src={avatar}
            data-wf-image={`${listKey}.${index}.avatar`}
            alt={name}
            className="h-9 w-9 rounded-full object-cover"
          />
        ) : showSlots ? (
          <EmptyImageSlot path={`${listKey}.${index}.avatar`} whileEditing className="h-9 w-9 shrink-0 overflow-hidden rounded-full" />
        ) : (
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
            style={{ backgroundColor: primaryColor }}
          >
            {name ? name[0] : ""}
          </div>
        )}
        <div>
          {name ? (
            <p className="text-sm font-semibold" style={{ color: primaryColor }} data-wf-path={`${listKey}.${index}.${nameKey}`}>
              {name}
            </p>
          ) : null}
          {item.role ? (
            <p className={`text-xs ${textSecondary}`} data-wf-path={`${listKey}.${index}.role`}>{item.role}</p>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}

export default function TestimonialCardsLight({
  headline,
  testimonials = [],
  reviews = [],
  primaryColor,
  backgroundColor,
  sectionBackground,
  accentColor,
}: TestimonialCardsLightProps) {
  const sectionBg = sectionBackground ?? backgroundColor;
  const bgIsLight = isLight(sectionBg);
  const textPrimary = bgIsLight ? "text-zinc-900" : "text-white";
  const textSecondary = bgIsLight ? "text-zinc-600" : "text-zinc-400";
  const cardBg = bgIsLight ? "bg-white" : "bg-zinc-800";
  const cardBorder = bgIsLight ? "border-zinc-200" : "border-white/10";
  const cardShadow = bgIsLight ? "shadow-sm hover:shadow-md" : "";

  // Render from testimonials / reviews alias chain only — no placeholder content.
  const raw = testimonials.length ? testimonials : reviews;
  const listKey = testimonials.length ? ("testimonials" as const) : ("reviews" as const);
  // Zero items → render nothing (no heading over an empty grid). Defence in depth for an
  // architect/stepper-emptied array; the manifest min stays as it is.
  if (raw.length === 0) return null;

  return (
    <section className="w-full px-4 py-8 md:px-6 md:py-12" style={{ backgroundColor: sectionBg }}>
      <div className="mx-auto max-w-6xl">
        {headline ? (
          <motion.h2
            className={`mb-10 text-center text-3xl font-bold tracking-tight ${textPrimary} md:text-4xl`}
            data-wf-path="headline"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            {headline}
          </motion.h2>
        ) : null}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {raw.map((item, i) => (
            <LightCard
              key={i}
              item={item}
              index={i}
              listKey={listKey}
              cardBg={cardBg}
              cardBorder={cardBorder}
              cardShadow={cardShadow}
              textSecondary={textSecondary}
              primaryColor={primaryColor}
              accentColor={accentColor}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
