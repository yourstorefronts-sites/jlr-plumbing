"use client";

import type { BlockHeadlineProps } from "./blockHeadlineProps";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useRef, useState } from "react";
import { isLight } from "@/lib/colorUtils";

export type TimelineStep = { title: string; description: string; };

type ProcessTimelineGlowingProps = {
  title?: string;
  steps?: TimelineStep[];
  primaryColor: string;
  backgroundColor: string;
  accentColor: string;
} & BlockHeadlineProps;

const DEFAULT_PRIMARY = "#10b981";
const EASE = [0.22, 1, 0.36, 1] as const;

export default function ProcessTimelineGlowing({
  title = "Our process",
  steps = [],
  primaryColor,
  backgroundColor,
  sectionBackground,
  accentColor,
}: ProcessTimelineGlowingProps) {
  const sectionBg = sectionBackground ?? backgroundColor;
  const bgIsLight = isLight(sectionBg);
  const cardBg = bgIsLight ? 'bg-black/5' : 'bg-white/5';
  const cardBorder = bgIsLight ? 'border-black/10' : 'border-white/10';
  const textPrimary = bgIsLight ? 'text-zinc-900' : 'text-white';
  const textSecondary = bgIsLight ? 'text-zinc-600' : 'text-zinc-400';

  const containerRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const fillHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (v) => setProgress(v));

  const n = Math.max(1, steps.length);

  if (!steps.length) return null;

  const dotInactiveBg = bgIsLight ? "rgb(212 212 216)" : "rgb(39 39 42)";
  const dotInactiveBorder = bgIsLight ? "rgba(0,0,0,0.15)" : "rgba(255,255,255,0.2)";
  const trackBg = bgIsLight ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.1)";

  return (
    <section
      ref={containerRef}
      className={`relative w-full px-4 py-8 md:px-6 md:py-12`}
      style={{ backgroundColor: sectionBg }}
    >
      <motion.h2
        className={`mb-16 text-center font-sans text-3xl font-semibold tracking-tight ${textPrimary} md:text-4xl`}
        data-wf-path="title"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        {title}
      </motion.h2>

      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-6 top-0 bottom-0 w-0.5 md:left-1/2 md:-translate-x-px" style={{ backgroundColor: trackBg }} aria-hidden />
        <motion.div className="absolute left-6 top-0 w-0.5 md:left-1/2 md:-translate-x-px" style={{ height: fillHeight, backgroundColor: primaryColor, boxShadow: `0 0 12px ${primaryColor}60` }} aria-hidden />

        {steps.map((step, i) => {
          const threshold = (i + 0.2) / n;
          const isActive = progress >= threshold;

          return (
            <div key={`${step.title}-${i}`} className="relative flex gap-6 pb-16 last:pb-0 md:min-h-[120px] md:gap-0">
              <div className="relative z-10 flex shrink-0 items-start justify-center pt-1 md:absolute md:left-1/2 md:top-8 md:-translate-x-1/2">
                <motion.span
                  className="h-4 w-4 rounded-full border-2 md:h-5 md:w-5"
                  style={{
                    backgroundColor: isActive ? primaryColor : dotInactiveBg,
                    borderColor: isActive ? primaryColor : dotInactiveBorder,
                    boxShadow: isActive ? `0 0 20px ${primaryColor}50` : undefined,
                  }}
                  transition={{ duration: 0.4, ease: EASE }}
                />
              </div>
              <motion.div
                className={`ml-10 flex-1 rounded-2xl border ${cardBorder} ${cardBg} p-6 backdrop-blur-sm md:ml-0 md:ml-[calc(50%+1.5rem)] md:min-w-0 md:max-w-[calc(50%-2rem)]`}
                initial={false}
                animate={{ opacity: isActive ? 1 : 0.4, y: isActive ? 0 : 8 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <h3 className={`font-sans text-xl font-semibold tracking-tight ${textPrimary}`} data-wf-path={`steps.${i}.title`}>{step.title}</h3>
                <p className={`mt-2 text-lg font-normal leading-relaxed ${textSecondary}`} data-wf-path={`steps.${i}.description`}>{step.description}</p>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
