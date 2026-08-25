"use client";

import type { BlockHeadlineProps } from "./blockHeadlineProps";
import { motion } from "framer-motion";
import { useState } from "react";
import { isLight } from "@/lib/colorUtils";

export type MarqueeReview = {
  author?: string;
  /** Builder alias for `author`. */
  name?: string;
  role?: string;
  text?: string;
  /** Builder alias for `text`. */
  quote?: string;
  rating?: number;
};

type InfiniteMarqueeProps = {
  speed?: number;
  primaryColor: string;
  reviews?: MarqueeReview[];
  backgroundColor: string;
  accentColor: string;
} & BlockHeadlineProps;

const MARQUEE_EDGE_MASK = "linear-gradient(to right, transparent, black 10%, black 90%, transparent)";
const DEFAULT_PRIMARY = "#10b981";

function ReviewCard({
  review,
  index,
  primaryColor,
  isHighlighted,
  onHoverChange,
  cardBg,
  cardBorder,
  textPrimary,
  textSecondary,
}: {
  review: MarqueeReview;
  /** Index into the ORIGINAL `reviews` array (the track is duplicated 4x). */
  index: number;
  primaryColor: string;
  isHighlighted: boolean;
  onHoverChange: (hovered: boolean) => void;
  cardBg: string;
  cardBorder: string;
  textPrimary: string;
  textSecondary: string;
}) {
  const displayAuthor = review.author ?? review.name ?? "";
  const displayText = review.text ?? review.quote ?? "";
  return (
    <motion.div
      className={`flex shrink-0 flex-col rounded-2xl border ${cardBorder} ${cardBg} p-6 transition-shadow duration-300`}
      style={{
        width: "min(340px, 85vw)",
        boxShadow: isHighlighted ? `0 0 0 1px ${primaryColor}40, 0 0 32px ${primaryColor}25` : undefined,
        borderColor: isHighlighted ? `${primaryColor}50` : undefined,
      }}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
    >
      <p className={`text-sm leading-relaxed ${textSecondary}`} data-wf-path={`reviews.${index}.${review.text != null ? "text" : "quote"}`}>{displayText}</p>
      <div className="mt-4 flex flex-col gap-0.5">
        <span className={`text-sm font-medium ${textPrimary}`} data-wf-path={`reviews.${index}.${review.author != null ? "author" : "name"}`}>{displayAuthor}</span>
        <span className={`text-xs ${textSecondary}`} data-wf-path={`reviews.${index}.role`}>{review.role}</span>
      </div>
    </motion.div>
  );
}

export default function InfiniteMarquee({
  speed = 30, // Default safe speed
  primaryColor,
  reviews = [],
  backgroundColor,
  accentColor,
}: InfiniteMarqueeProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const bgIsLight = isLight(backgroundColor);
  const cardBg = bgIsLight ? 'bg-black/5' : 'bg-zinc-900';
  const cardBorder = bgIsLight ? 'border-black/10' : 'border-zinc-800';
  const textPrimary = bgIsLight ? 'text-zinc-900' : 'text-white';
  const textSecondary = bgIsLight ? 'text-zinc-600' : 'text-zinc-400';

  // Render from the `reviews` prop only — no in-component placeholder content.
  const safeReviews: MarqueeReview[] = reviews;
  // Zero items → render nothing (no heading over an empty grid). Defence in depth for an
  // architect/stepper-emptied array; the manifest min stays as it is.
  if (safeReviews.length === 0) return null;

  // Duplicate 4 times to guarantee it stretches way past a 4K monitor
  const duplicated = [...safeReviews, ...safeReviews, ...safeReviews, ...safeReviews];

  return (
    <section className={`relative w-full overflow-hidden py-12`} style={{ backgroundColor, WebkitMaskImage: MARQUEE_EDGE_MASK, maskImage: MARQUEE_EDGE_MASK }}>
      <motion.div
        className="flex w-max gap-6"
        // Move exactly 1 set's worth (25% of the 4x array) to create a perfect invisible loop
        animate={{ x: ["0%", "-25%"] }}
        transition={{ duration: hoveredIndex !== null ? speed * 2 : speed, repeat: Infinity, ease: "linear" }}
      >
        {duplicated.map((review, index) => (
          <ReviewCard
            key={`${review.author ?? review.name}-${index}`}
            review={review}
            index={index % safeReviews.length}
            primaryColor={primaryColor}
            isHighlighted={hoveredIndex === index}
            onHoverChange={(hovered) => setHoveredIndex(hovered ? index : null)}
            cardBg={cardBg}
            cardBorder={cardBorder}
            textPrimary={textPrimary}
            textSecondary={textSecondary}
          />
        ))}
      </motion.div>
    </section>
  );
}
