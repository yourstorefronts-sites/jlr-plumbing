"use client";

import type { BlockHeadlineProps } from "./blockHeadlineProps";
import { motion } from "framer-motion";
import { useRef, useState, useCallback } from "react";
import { isLight } from "@/lib/colorUtils";
import { useEditMode } from "@/components/EditModeProvider";
import EmptyImageSlot from "@/components/EmptyImageSlot";
import Icon from "./Icon";

export type BentoFeature = {
  title: string;
  description: string;
  /** Letter / key used when `icon` is not set. */
  iconName?: string;
  /** Emoji or short glyph (builder); shown when set. */
  icon?: string;
  /** Builder extras — accepted but not rendered. */
  cta?: string;
  link?: string;
  href?: string;
  imageUrl?: string;
  size?: string;
  badge?: string;
  details?: unknown;
  [key: string]: unknown;
};

type BentoGridFeaturesProps = {
  sectionTitle?: string;
  primaryColor: string;
  backgroundColor: string;
  accentColor: string;
  features?: BentoFeature[];
} & BlockHeadlineProps;

const DEFAULT_PRIMARY = "#a78bfa";

const container = {
  hidden: { opacity: 0 },
  visible: (i = 1) => ({
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.08 },
  }),
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.6, -0.05, 0.01, 0.99] as unknown as any
    }
  }
};

function FeatureIcon({
  displayIcon,
  accentColor,
}: {
  displayIcon: string;
  accentColor: string;
}) {
  return (
    <div
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border"
      style={{ borderColor: `${accentColor}30`, backgroundColor: `${accentColor}15` }}
      aria-hidden
    >
      <Icon name={displayIcon} className="h-6 w-6" color={accentColor} />
    </div>
  );
}

function BentoCard({
  feature,
  index,
  primaryColor,
  accentColor,
  spanTwo,
  cardBg,
  cardBorder,
  textPrimary,
  textSecondary,
}: {
  feature: BentoFeature;
  index: number;
  primaryColor: string;
  accentColor: string;
  spanTwo: boolean;
  cardBg: string;
  cardBorder: string;
  textPrimary: string;
  textSecondary: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [glow, setGlow] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setGlow({ x, y, opacity: 1 });
    },
    []
  );

  const handleMouseLeave = useCallback(() => {
    setGlow((g) => ({ ...g, opacity: 0 }));
  }, []);

  const glowColor = `${primaryColor}35`;
  const glowSize = 120;

  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      className={`group relative overflow-hidden rounded-3xl border p-8 backdrop-blur-sm transition-colors duration-300 md:min-h-[200px] ${cardBg} ${cardBorder} ${spanTwo ? "md:col-span-2" : ""}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        boxShadow: glow.opacity
          ? `0 0 0 1px ${primaryColor}20, 0 0 ${glowSize}px ${glowSize / 2}px ${glowColor}`
          : undefined,
        transition: "box-shadow 0.4s ease-out",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle ${glowSize}px at ${glow.x}% ${glow.y}%, ${glowColor} 0%, transparent 70%)`,
          opacity: glow.opacity,
        }}
        aria-hidden
      />
      <div className="relative z-10">
        <FeatureIcon
          displayIcon={feature.icon ?? feature.iconName ?? ""}
          accentColor={accentColor}
        />
        <h3 className="mt-5 text-xl font-semibold tracking-tight" style={{ color: textPrimary }} data-wf-path={`features.${index}.title`}>
          {feature.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: textSecondary }} data-wf-path={`features.${index}.description`}>
          {feature.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function BentoGridFeatures({
  sectionTitle,
  headline = "",
  subheadline = "",
  imageUrl = "",
  primaryColor,
  backgroundColor,
  sectionBackground,
  accentColor,
  features,
}: BentoGridFeaturesProps) {
  const sectionBg = sectionBackground ?? backgroundColor;
  const bgIsLight = isLight(sectionBg);
  const cardBg = bgIsLight ? 'bg-zinc-100' : 'bg-white/5';
  const cardBorder = bgIsLight ? 'border-black/10' : 'border-white/10';
  const textPrimary = bgIsLight ? '#1a1a1a' : '#ffffff';
  const textSecondary = bgIsLight ? '#4a4a4a' : '#cccccc';

  const edit = useEditMode();
  const showSlots = !!edit?.isOwner && !!edit.editing;

  if (!features?.length) return null;

  const displayTitle = headline || sectionTitle;

  return (
    <section className={`w-full px-4 py-8 md:px-6 md:py-12`} style={{ backgroundColor: sectionBg }}>
      <div className="mb-12 text-center">
        {imageUrl ? (
          <motion.img
            src={imageUrl}
            data-wf-image="imageUrl"
            alt=""
            className="mx-auto mb-8 h-32 max-w-2xl rounded-2xl object-cover md:h-40"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as unknown as any }}
          />
        ) : showSlots ? (
          <EmptyImageSlot path="imageUrl" whileEditing className="mx-auto mb-8 h-32 max-w-2xl md:h-40" />
        ) : null}
        {displayTitle ? (
          <motion.h2
            className="text-3xl font-semibold tracking-tight md:text-4xl"
            style={{ color: textPrimary }}
            data-wf-path={headline ? "headline" : "sectionTitle"}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as unknown as any }}
          >
            {displayTitle}
          </motion.h2>
        ) : null}
        {subheadline ? (
          <motion.p
            className="mx-auto mt-3 max-w-3xl text-base leading-relaxed md:text-lg"
            style={{ color: textSecondary }}
            data-wf-path="subheadline"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] as unknown as any }}
          >
            {subheadline}
          </motion.p>
        ) : null}
      </div>

      <motion.div
        className="mx-auto grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-3 md:gap-6"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0 }}
      >
        {features.map((feature, index) => (
          <BentoCard
            key={`${feature.title}-${index}`}
            feature={feature}
            index={index}
            primaryColor={primaryColor}
            accentColor={accentColor}
            spanTwo={index === 0}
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
