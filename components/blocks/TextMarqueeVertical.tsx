"use client";

import type { BlockHeadlineProps } from "./blockHeadlineProps";
import { motion } from "framer-motion";
import { isLight } from "@/lib/colorUtils";

type TextMarqueeVerticalProps = {
  words?: string[];
  primaryColor: string;
  backgroundColor: string;
  accentColor: string;
} & BlockHeadlineProps;

const DEFAULT_PRIMARY = "#a78bfa";
const DURATION = 25;

export default function TextMarqueeVertical({
  words = [],
  primaryColor,
  backgroundColor,
  sectionBackground,
  accentColor,
  headline,
  subheadline,
}: TextMarqueeVerticalProps) {
  const sectionBg = sectionBackground ?? backgroundColor;
  const bgIsLight = isLight(sectionBg);

  // Carry the ORIGINAL array index through the filter so the owner editor's
  // per-word paths point at the right slot of `words`.
  const list = words
    .map((word, index) => ({ word, index }))
    .filter((w) => Boolean(w.word));
  const duplicated = [...list, ...list];

  // A marquee with no words is pointless → nothing.
  if (!list.length) return null;

  return (
    <section className={`relative min-h-[420px] w-full overflow-hidden py-8 md:min-h-[520px]`} style={{ backgroundColor: sectionBg }}>
      {/* Left column - scrolls upwards */}
      <div className="absolute left-0 top-0 h-full min-h-[400px] w-[min(18vw,160px)] overflow-hidden md:w-[min(14vw,140px)]">
        <motion.div
          className="flex flex-col gap-2 py-2"
          animate={{ y: ["0%", "-50%"] }}
          transition={{
            duration: DURATION,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {duplicated.map(({ word, index: wordIndex }, i) => (
            <span
              key={`left-${word}-${i}`}
              className="whitespace-nowrap text-4xl font-bold uppercase leading-none tracking-tighter md:text-5xl lg:text-6xl"
              data-wf-path={`words.${wordIndex}`}
              style={{
                color: i % 2 === 0
                  ? (bgIsLight ? "rgba(24,24,27,0.12)" : "rgba(255,255,255,0.12)")
                  : `${primaryColor}25`,
              }}
            >
              {word}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Right column - scrolls downwards */}
      <div className="absolute right-0 top-0 h-full min-h-[400px] w-[min(18vw,160px)] overflow-hidden md:w-[min(14vw,140px)]">
        <motion.div
          className="flex flex-col gap-2 py-2"
          animate={{ y: ["-50%", "0%"] }}
          transition={{
            duration: DURATION,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {duplicated.map(({ word, index: wordIndex }, i) => (
            <span
              key={`right-${word}-${i}`}
              className="whitespace-nowrap text-4xl font-bold uppercase leading-none tracking-tighter md:text-5xl lg:text-6xl"
              data-wf-path={`words.${wordIndex}`}
              style={{
                color: i % 2 === 0
                  ? `${primaryColor}25`
                  : (bgIsLight ? "rgba(24,24,27,0.12)" : "rgba(255,255,255,0.12)"),
              }}
            >
              {word}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Center body text — sits above the two side columns (z-10) in the
          empty middle band. Holds a sentence or two of regular paragraph copy
          (e.g. extra subpage info), NOT a title. Rendered ONLY when text is
          supplied; when it is absent this branch is null and the section output
          is byte-identical to the columns-only original (no empty/broken
          center artifact). Colors reuse the file's existing bgIsLight base
          tones + primaryColor token — no new color logic. */}
      {headline ? (
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
          <p
            className="max-w-[42rem] text-base font-normal leading-relaxed md:text-lg"
            data-wf-path="headline"
            style={{ color: bgIsLight ? "#18181b" : "#ffffff" }}
          >
            {headline}
          </p>
          {subheadline ? (
            <p
              className="mt-3 max-w-[40rem] text-sm font-medium leading-relaxed md:text-base"
              data-wf-path="subheadline"
              style={{ color: primaryColor }}
            >
              {subheadline}
            </p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
