"use client";

import type { BlockHeadlineProps } from "./blockHeadlineProps";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useLayoutEffect } from "react";
import { isLight } from "@/lib/colorUtils";
import { useEditMode } from "@/components/EditModeProvider";
import EmptyImageSlot from "@/components/EmptyImageSlot";

type GalleryHorizontalScrollProps = {
  images?: string[];
  primaryColor: string;
  backgroundColor: string;
  accentColor: string;
} & BlockHeadlineProps;

const EASE = [0.22, 1, 0.36, 1] as const;

function GalleryImage({
  src,
  primaryColor,
  frameBorder,
  frameBg,
}: {
  src: string;
  primaryColor: string;
  frameBorder: string;
  frameBg: string;
}) {
  return (
    <motion.div
      className="relative h-full shrink-0 overflow-hidden rounded-2xl border shadow-lg"
      style={{ borderColor: frameBorder, backgroundColor: frameBg }}
      whileHover={{
        boxShadow: `0 0 0 1px ${primaryColor}40, 0 0 32px ${primaryColor}25`,
        transition: { duration: 0.3 },
      }}
    >
      {/* Uniform height, flexible width: the frame is full-height; the image
          keeps its natural aspect ratio (width = auto), so portrait and
          landscape both fit with no hard crop. */}
      <motion.img
        src={src}
        alt=""
        className="h-full w-auto object-cover"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.4, ease: EASE }}
      />
    </motion.div>
  );
}

export default function GalleryHorizontalScroll({
  images = [],
  primaryColor,
  backgroundColor,
  sectionBackground,
  accentColor,
}: GalleryHorizontalScrollProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const [maxTranslateX, setMaxTranslateX] = useState(0);
  const [sectionHeight, setSectionHeight] = useState(0);

  const sectionBg = sectionBackground ?? backgroundColor;
  const bgIsLight = isLight(sectionBg);
  // Visible, theme-aware frame: dark frame line on light backgrounds and
  // vice-versa, so the border actually reads (the old white/10 was invisible).
  const frameBorder = bgIsLight ? "rgba(0,0,0,0.14)" : "rgba(255,255,255,0.22)";
  const frameBg = bgIsLight ? "rgba(0,0,0,0.03)" : "rgba(255,255,255,0.04)";

  // Render from the `images` prop only — no in-component placeholder content.
  // filter(Boolean) drops empty slots: build20 writes "" for any array
  // position the media pipeline couldn't fill, and "" would render a broken img.
  const displayImages = images.filter(Boolean);

  // Owner editing (any mode, never the demo path): every "" entry becomes an
  // EmptyImageSlot carrying its ORIGINAL index (data-wf-image="images.<i>"), so
  // the items stepper's appended "" is visible at once and fillable in image
  // mode through ImageEditor's existing "Add a photo" flow. Slots are APPENDED
  // after the real photos rather than interleaved at their array position, so
  // the photos a visitor sees never move or remount when the owner enters edit
  // mode — only the row grows. Visitors: slots [] → rendering byte-identical.
  const edit = useEditMode();
  const showSlots = !!edit?.isOwner && !!edit.editing;
  const emptySlots = showSlots
    ? images.map((url, index) => ({ url, index })).filter((e) => !e.url)
    : [];
  const visibleCount = displayImages.length + emptySlots.length;

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  // Measure the real row width AFTER images have laid out, and derive both the
  // horizontal travel and the section height from it. Section height is set so
  // there is exactly enough vertical scroll to pan the row fully end-to-end —
  // no fixed 300vh guess, so EVERY image always scrolls into view regardless
  // of how many there are. Re-measures on resize and on image load.
  useLayoutEffect(() => {
    const measure = () => {
      if (!rowRef.current) return;
      const rowWidth = rowRef.current.scrollWidth;
      const viewportWidth = window.innerWidth;
      const overflow = Math.max(0, rowWidth - viewportWidth);
      setMaxTranslateX(overflow);
      // vertical scroll needed = one screen to pin + the horizontal overflow.
      setSectionHeight(window.innerHeight + overflow);
    };
    measure();
    window.addEventListener("resize", measure);
    // Images can change width as they load (natural aspect), so re-measure then.
    const imgs = rowRef.current?.querySelectorAll("img") ?? [];
    imgs.forEach((img) => img.addEventListener("load", measure));
    return () => {
      window.removeEventListener("resize", measure);
      imgs.forEach((img) => img.removeEventListener("load", measure));
    };
  }, [visibleCount]);

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxTranslateX]);

  // No real images resolved → render nothing (collapses the sticky scaffold
  // instead of an empty/broken gallery). After all hooks, per rules-of-hooks.
  // An owner with only empty slots still gets the scaffold, or nothing could
  // ever be filled.
  if (visibleCount === 0) return null;

  // Scroll-driven horizontal pan (all widths). Section height comes from the
  // measured content width so the pan always completes through all images.
  return (
    <div
      ref={targetRef}
      className="relative w-full"
      style={{ backgroundColor: sectionBg, height: sectionHeight ? `${sectionHeight}px` : "100vh" }}
    >
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden">
        <motion.div
          ref={rowRef}
          className="flex flex-row gap-5 px-6 md:gap-6"
          style={{ x, height: "clamp(360px, 62vh, 900px)" }}
        >
          {displayImages.map((url, i) => (
            <GalleryImage key={`${url}-${i}`} src={url} primaryColor={primaryColor} frameBorder={frameBorder} frameBg={frameBg} />
          ))}
          {emptySlots.map(({ index }) => (
            // Same frame height as the photos; a fixed width since there is no
            // natural aspect to size from. Counted by the measure effect above
            // (it is inside rowRef), so the pan still reaches the last slot.
            <EmptyImageSlot
              key={`slot-${index}`}
              path={`images.${index}`}
              whileEditing
              className="h-full w-[min(40vw,280px)] shrink-0"
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
