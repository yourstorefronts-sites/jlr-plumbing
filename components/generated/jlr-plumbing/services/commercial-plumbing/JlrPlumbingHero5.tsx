"use client";

import type { ArchitectHeroProps } from "@/components/blocks/architectProps";
import { motion } from "framer-motion";
import Link from "next/link";
import { Wrench, Phone, ShieldCheck, Clock } from "lucide-react";
import { isLight } from "@/lib/colorUtils";

type JlrPlumbingHero5Props = ArchitectHeroProps & {
  statYearsLabel?: string;
  statYearsCaption?: string;
  statExperienceLabel?: string;
  statExperienceCaption?: string;
  statSpecialtyLabel?: string;
  statSpecialtyCaption?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function JlrPlumbingHero5({
  headline,
  heading,
  subheadline,
  subheading,
  eyebrow,
  ctaText,
  ctaHref,
  ctaLink,
  secondaryCtaText,
  secondaryCtaHref,
  reassuranceCaption,
  phoneCardLabel,
  availabilityLabel,
  heritageCaption,
  trustBadges = [],
  locationByline,
  servingSinceLabel,
  experienceLabel,
  serviceAreaLabel,
  serviceChips = [],
  phone,
  imageUrl,
  imageAlt,
  primaryColor = "#154688",
  backgroundColor = "#ffffff",
  accentColor = "#045cb4",
  sectionBackground,
  title,
  body,
  statYearsLabel = "20+",
  statYearsCaption = "Years serving Spokane",
  statExperienceLabel = "30+",
  statExperienceCaption = "Years master journeyman experience",
  statSpecialtyLabel = "Water Heaters",
  statSpecialtyCaption = "Our specialty — same-day install",
}: JlrPlumbingHero5Props) {
  const bg = sectionBackground || backgroundColor || "#ffffff";
  const bgIsLight = isLight(bg);
  const textPrimary = bgIsLight ? "#0a0a0a" : "#ffffff";
  const textSecondary = bgIsLight ? "#3f3f46" : "#e4e4e7";
  const textMuted = bgIsLight ? "#52525b" : "#a1a1aa";

  const displayHeadline = headline ?? heading ?? title ?? "Why Spokane Businesses Choose JLR Plumbing";
  const displaySubheadline = subheadline ?? subheading ?? body;
  const displayCtaText = ctaText ?? "Schedule Commercial Service";
  const displayCtaHref = ctaHref ?? ctaLink ?? "/contact";
  const phoneHref = phone ? `tel:${phone.replace(/\D/g, "")}` : null;

  const cardBg = `color-mix(in srgb, ${bg} 90%, ${primaryColor})`;
  const cardBorder = `color-mix(in srgb, ${bg} 80%, ${primaryColor})`;
  const emphasisCardBg = `color-mix(in srgb, ${bg} 75%, ${primaryColor})`;
  const chipBg = `color-mix(in srgb, ${bg} 88%, ${accentColor})`;
  const dividerBg = `${accentColor}33`;

  const stats = [
    { label: statYearsLabel, caption: statYearsCaption },
    { label: statExperienceLabel, caption: statExperienceCaption },
    { label: statSpecialtyLabel, caption: statSpecialtyCaption },
  ];

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: bg }}
    >
      {/* Decorative diagonal accent strip — brand-derived, no hardcoded darks */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 lg:block"
        style={{
          background: `linear-gradient(135deg, color-mix(in srgb, ${bg} 92%, ${primaryColor}) 0%, color-mix(in srgb, ${bg} 98%, transparent) 100%)`,
        }}
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:px-10 md:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
        {/* LEFT — text column, left-aligned (asymmetric composition) */}
        <div className="lg:col-span-7">
          {eyebrow && (
            <motion.div
              className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest"
              style={{
                backgroundColor: chipBg,
                color: accentColor,
                border: `1px solid ${accentColor}40`,
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <Wrench color={accentColor} className="h-3.5 w-3.5" />
              <span data-wf-path="eyebrow">{eyebrow}</span>
            </motion.div>
          )}

          <motion.h1
            className="text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl"
            style={{ color: textPrimary }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            data-wf-path="headline"
          >
            {displayHeadline}
          </motion.h1>

          {locationByline && (
            <motion.p
              className="mt-4 text-sm font-semibold uppercase tracking-wider"
              style={{ color: accentColor }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
              data-wf-path="locationByline"
            >
              {locationByline}
            </motion.p>
          )}

          {displaySubheadline && (
            <motion.p
              className="mt-6 max-w-2xl text-lg leading-relaxed md:text-xl"
              style={{ color: textSecondary }}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
              data-wf-path="subheadline"
            >
              {displaySubheadline}
            </motion.p>
          )}

          {/* Service chips — content-driven, no slicing */}
          {serviceChips.length > 0 && (
            <motion.ul
              className="mt-7 flex flex-wrap gap-2"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EASE }}
            >
              {serviceChips.map((chip, i) => (
                <li
                  key={i}
                  className="rounded-full px-3.5 py-1.5 text-sm font-medium"
                  style={{
                    backgroundColor: chipBg,
                    color: textPrimary,
                    border: `1px solid ${cardBorder}`,
                  }}
                  data-wf-path={`serviceChips.${i}`}
                >
                  {chip}
                </li>
              ))}
            </motion.ul>
          )}

          {/* CTAs — trailing edge, mixed with left-aligned content above */}
          <motion.div
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: EASE }}
          >
            <Link
              href={displayCtaHref}
              data-wf-href="ctaHref"
              className="inline-flex items-center justify-center rounded-xl px-7 py-4 text-base font-semibold shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] md:text-lg"
              style={{
                backgroundColor: primaryColor,
                color: isLight(primaryColor) ? "#0a0a0a" : "#ffffff",
              }}
            >
              <span data-wf-path="ctaText">{displayCtaText}</span>
            </Link>

            {secondaryCtaText && secondaryCtaHref && (
              <Link
                href={secondaryCtaHref}
                data-wf-href="secondaryCtaHref"
                className="inline-flex items-center justify-center rounded-xl px-7 py-4 text-base font-semibold transition-colors md:text-lg"
                style={{
                  backgroundColor: "transparent",
                  color: textPrimary,
                  border: `2px solid ${cardBorder}`,
                }}
              >
                <span data-wf-path="secondaryCtaText">{secondaryCtaText}</span>
              </Link>
            )}

            {phone && phoneHref && (
              <a
                href={phoneHref}
                data-wf-tel="phone"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-4 text-base font-semibold transition-colors"
                style={{ color: accentColor }}
              >
                <Phone color={accentColor} className="h-5 w-5" />
                <span data-wf-path="phone">{phone}</span>
              </a>
            )}
          </motion.div>

          {reassuranceCaption && (
            <motion.p
              className="mt-5 text-sm"
              style={{ color: textMuted }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.36, ease: EASE }}
              data-wf-path="reassuranceCaption"
            >
              {reassuranceCaption}
            </motion.p>
          )}

          {/* Trust badges */}
          {trustBadges.length > 0 && (
            <motion.div
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4, ease: EASE }}
            >
              {trustBadges.map((badge, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 text-sm font-medium"
                  style={{ color: textSecondary }}
                >
                  <ShieldCheck color={accentColor} className="h-4 w-4" />
                  <span data-wf-path={`trustBadges.${i}`}>{badge}</span>
                </span>
              ))}
            </motion.div>
          )}
        </div>

        {/* RIGHT — image + stat cards, varied card treatment */}
        <div className="lg:col-span-5">
          <motion.div
            className="relative overflow-hidden rounded-2xl shadow-xl"
            style={{ border: `1px solid ${cardBorder}` }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
          >
            <img
              src={imageUrl}
              alt={imageAlt}
              data-wf-image="imageUrl"
              className="aspect-[4/5] w-full object-cover"
            />
            {/* subtle vignette — well under 60% ceiling */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background: `linear-gradient(180deg, transparent 55%, color-mix(in srgb, ${primaryColor} 35%, transparent) 100%)`,
              }}
            />

            {/* Floating experience badge inside image */}
            {experienceLabel && (
              <div
                className="absolute bottom-4 left-4 right-4 rounded-xl px-4 py-3 backdrop-saturate-150"
                style={{
                  backgroundColor: `color-mix(in srgb, ${bg} 82%, ${primaryColor})`,
                  border: `1px solid ${cardBorder}`,
                }}
              >
                <div className="flex items-center gap-3">
                  <Clock color={accentColor} className="h-5 w-5 shrink-0" />
                  <p
                    className="text-sm font-semibold"
                    style={{ color: textPrimary }}
                    data-wf-path="experienceLabel"
                  >
                    {experienceLabel}
                  </p>
                </div>
              </div>
            )}
          </motion.div>

          {/* Stat cards — emphasis variation (first card is primary-filled) */}
          <motion.div
            className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
          >
            {stats.map((stat, i) => {
              const isEmphasis = i === 0;
              return (
                <div
                  key={i}
                  className="rounded-xl p-4"
                  style={{
                    backgroundColor: isEmphasis ? emphasisCardBg : cardBg,
                    border: `1px solid ${cardBorder}`,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="text-2xl font-bold leading-none"
                      style={{ color: accentColor }}
                    >
                      {stat.label}
                    </div>
                    <div
                      className="h-8 w-px"
                      style={{ backgroundColor: dividerBg }}
                      aria-hidden
                    />
                    <p
                      className="text-sm font-medium leading-snug"
                      style={{ color: textSecondary }}
                    >
                      {stat.caption}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>

          {(servingSinceLabel || heritageCaption) && (
            <motion.div
              className="mt-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.44, ease: EASE }}
            >
              {servingSinceLabel && (
                <p
                  className="text-sm font-semibold"
                  style={{ color: textPrimary }}
                  data-wf-path="servingSinceLabel"
                >
                  {servingSinceLabel}
                </p>
              )}
              {heritageCaption && (
                <p
                  className="mt-1 text-sm"
                  style={{ color: textMuted }}
                  data-wf-path="heritageCaption"
                >
                  {heritageCaption}
                </p>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

export const imageSlots = {
  type: "single",
  field: "imageUrl",
  field_aliases: ["imageUrl", "backgroundImageUrl"],
};