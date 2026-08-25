"use client";

import type { ArchitectHeroProps } from "@/components/blocks/architectProps";
import { isLight } from "@/lib/colorUtils";
import { motion } from "framer-motion";
import Link from "next/link";
import { Phone, Flame, Wrench, Droplets, CheckCircle2 } from "lucide-react";

type JlrPlumbingHero1Props = ArchitectHeroProps & {
  logoUrl?: string;
  backgroundImageUrl?: string;
  description?: string;
  ctaLink?: string;
  secondaryCtaHref?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function JlrPlumbingHero1({
  eyebrow = "Master Journeyman Plumber · Spokane",
  headline,
  heading = "Complete Plumbing Solutions",
  subheadline,
  description = "Expert water heater services, commercial plumbing, and water treatment systems throughout Spokane and surrounding communities.",
  ctaText = "Get Same-Day Service",
  ctaHref,
  ctaLink = "/contact",
  secondaryCtaText = "Call 509-472-5655",
  secondaryCtaHref = "tel:509-472-5655",
  phone,
  phoneCardLabel = "Talk to a Spokane plumber, not a call center.",
  availabilityLabel = "Same-day water heater installation available",
  reassuranceCaption,
  heritageCaption = "Family-owned by John & Hallie · Serving Spokane for 20+ years",
  experienceLabel = "30+ years of plumbing experience",
  servingSinceLabel,
  locationByline,
  trustBadges = [
    "Master Journeyman Plumber",
    "20+ Years in Spokane",
    "Transparent, Affordable Pricing",
    "Same-Day Water Heater Service",
  ],
  serviceChips = [
    "Water Heater Installation",
    "Tankless Water Heaters",
    "Commercial Plumbing",
    "Water Filtration",
    "Water Softeners",
  ],
  imageUrl,
  imageAlt = "JLR Plumbing water heater installation in Spokane",
  logoUrl,
  backgroundImageUrl,
  primaryColor = "#154688",
  backgroundColor = "#ffffff",
  accentColor = "#045cb4",
  sectionBackground = "#fafaf8",
}: JlrPlumbingHero1Props) {
  const bg = sectionBackground || backgroundColor;
  const bgIsLight = isLight(bg);
  const textPrimary = bgIsLight ? "#0a0a0a" : "#ffffff";
  const textSecondary = bgIsLight ? "#404040" : "#e5e5e5";
  const textMuted = bgIsLight ? "#525252" : "#a3a3a3";

  const resolvedHeading = headline ?? heading;
  const resolvedSub = subheadline ?? description;
  const resolvedCtaHref = ctaHref ?? ctaLink ?? "/contact";
  const resolvedImage = imageUrl || backgroundImageUrl;

  const cardBg = `color-mix(in srgb, ${bg} 90%, ${primaryColor})`;
  const chipBg = `color-mix(in srgb, ${bg} 88%, ${accentColor})`;
  const panelBorder = `color-mix(in srgb, ${bg} 82%, ${primaryColor})`;
  const emphasisCardBg = `color-mix(in srgb, ${bg} 75%, ${primaryColor})`;

  const primaryBtnTextColor = isLight(primaryColor) ? "#0a0a0a" : "#ffffff";
  const accentBtnTextColor = isLight(accentColor) ? "#0a0a0a" : "#ffffff";

  const serviceIcons = [Flame, Droplets, Wrench, Droplets, Wrench];

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: bg }}
    >
      {/* Subtle brand-derived grid pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(to right, ${primaryColor}0d 1px, transparent 1px), linear-gradient(to bottom, ${primaryColor}0d 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:px-10 md:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
        {/* LEFT COLUMN — text (left-aligned, asymmetric) */}
        <div className="lg:col-span-7">
          {logoUrl ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="mb-6"
            >
              <img
                src={logoUrl}
                data-wf-image="logoUrl"
                alt="JLR Plumbing logo"
                className="h-12 w-auto object-contain"
              />
            </motion.div>
          ) : null}

          {eyebrow ? (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest"
              style={{
                color: accentColor,
                backgroundColor: `color-mix(in srgb, ${bg} 85%, ${accentColor})`,
                border: `1px solid ${accentColor}33`,
              }}
            >
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: accentColor }}
                aria-hidden
              />
              <span data-wf-path="eyebrow">{eyebrow}</span>
            </motion.p>
          ) : null}

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
            className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl"
            style={{ color: textPrimary }}
            data-wf-path="headline"
          >
            {resolvedHeading}
          </motion.h1>

          {resolvedSub ? (
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15, ease: EASE }}
              className="mt-5 max-w-xl text-lg leading-relaxed md:text-xl"
              style={{ color: textSecondary }}
              data-wf-path="subheadline"
            >
              {resolvedSub}
            </motion.p>
          ) : null}

          {/* Service chips — array with size variation (first is wider/emphasis) */}
          {serviceChips && serviceChips.length > 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EASE }}
              className="mt-7 flex flex-wrap gap-2"
            >
              {serviceChips.map((chip, i) => {
                const Icon = serviceIcons[i % serviceIcons.length];
                const isFirst = i === 0;
                return (
                  <span
                    key={`${chip}-${i}`}
                    className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium ${
                      isFirst ? "px-4 py-2 text-sm font-semibold" : ""
                    }`}
                    style={{
                      color: isFirst ? primaryBtnTextColor : textSecondary,
                      backgroundColor: isFirst ? primaryColor : chipBg,
                      border: isFirst
                        ? `1px solid ${primaryColor}`
                        : `1px solid ${panelBorder}`,
                    }}
                  >
                    <Icon
                      color={isFirst ? primaryBtnTextColor : accentColor}
                      className="h-3.5 w-3.5"
                    />
                    <span data-wf-path={`serviceChips.${i}`}>{chip}</span>
                  </span>
                );
              })}
            </motion.div>
          ) : null}

          {/* CTAs — left-aligned per alignment strategy A (asymmetric) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Link
              href={resolvedCtaHref}
              data-wf-href="ctaHref"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-semibold shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
              style={{
                backgroundColor: primaryColor,
                color: primaryBtnTextColor,
              }}
            >
              <span data-wf-path="ctaText">{ctaText}</span>
            </Link>

            {phone ? (
              <a
                href={`tel:${phone.replace(/\D/g, "")}`}
                data-wf-tel="phone"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  backgroundColor: "transparent",
                  color: textPrimary,
                  border: `2px solid ${accentColor}`,
                }}
              >
                <Phone color={accentColor} className="h-4 w-4" />
                <span data-wf-path="phone">{phone}</span>
              </a>
            ) : secondaryCtaText && secondaryCtaHref ? (
              <a
                href={secondaryCtaHref}
                data-wf-href="secondaryCtaHref"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  backgroundColor: "transparent",
                  color: textPrimary,
                  border: `2px solid ${accentColor}`,
                }}
              >
                <Phone color={accentColor} className="h-4 w-4" />
                <span data-wf-path="secondaryCtaText">{secondaryCtaText}</span>
              </a>
            ) : null}
          </motion.div>

          {/* Availability + reassurance micro-line */}
          {availabilityLabel ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38, ease: EASE }}
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium"
              style={{ color: textMuted }}
            >
              <span
                className="relative flex h-2.5 w-2.5"
                aria-hidden
              >
                <span
                  className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                  style={{ backgroundColor: accentColor }}
                />
                <span
                  className="relative inline-flex h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: accentColor }}
                />
              </span>
              <span data-wf-path="availabilityLabel">{availabilityLabel}</span>
            </motion.div>
          ) : null}

          {phoneCardLabel ? (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42, ease: EASE }}
              className="mt-2 max-w-md text-sm"
              style={{ color: textMuted }}
              data-wf-path="phoneCardLabel"
            >
              {phoneCardLabel}
            </motion.p>
          ) : null}

          {reassuranceCaption ? (
            <p
              className="mt-2 max-w-md text-sm"
              style={{ color: textMuted }}
              data-wf-path="reassuranceCaption"
            >
              {reassuranceCaption}
            </p>
          ) : null}
        </div>

        {/* RIGHT COLUMN — image + credential cards */}
        <div className="relative lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
            className="relative overflow-hidden rounded-3xl shadow-2xl"
            style={{
              border: `1px solid ${panelBorder}`,
              aspectRatio: "4 / 5",
            }}
          >
            <img
              src={resolvedImage}
              data-wf-image="imageUrl"
              alt={imageAlt}
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* Bottom vignette (≤60% ceiling) */}
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-1/2"
              style={{
                background: `linear-gradient(to top, color-mix(in srgb, ${primaryColor} 55%, transparent) 0%, transparent 100%)`,
              }}
            />

            {/* Floating credential badge — bottom-left of image */}
            {experienceLabel ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
                className="absolute bottom-5 left-5 right-5 rounded-2xl px-4 py-3 shadow-xl"
                style={{
                  backgroundColor: emphasisCardBg,
                  border: `1px solid ${panelBorder}`,
                  backdropFilter: "none",
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: primaryColor }}
                  >
                    <Wrench color={primaryBtnTextColor} className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p
                      className="text-sm font-bold leading-tight"
                      style={{ color: textPrimary }}
                      data-wf-path="experienceLabel"
                    >
                      {experienceLabel}
                    </p>
                    {heritageCaption ? (
                      <p
                        className="mt-0.5 text-xs leading-snug"
                        style={{ color: textSecondary }}
                        data-wf-path="heritageCaption"
                      >
                        {heritageCaption}
                      </p>
                    ) : null}
                  </div>
                </div>
              </motion.div>
            ) : null}
          </motion.div>

          {/* Trust badges list — vertical stack, alternating emphasis */}
          {trustBadges && trustBadges.length > 0 ? (
            <motion.ul
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35, ease: EASE }}
              className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1"
            >
              {trustBadges.map((badge, i) => {
                const isEmphasis = i === 0;
                return (
                  <li
                    key={`${badge}-${i}`}
                    className="flex items-center gap-3 rounded-xl px-3.5 py-2.5"
                    style={{
                      backgroundColor: isEmphasis ? emphasisCardBg : cardBg,
                      border: `1px solid ${panelBorder}`,
                    }}
                  >
                    <CheckCircle2
                      color={accentColor}
                      className="h-4 w-4 shrink-0"
                    />
                    <span
                      className="text-sm font-medium leading-tight"
                      style={{ color: textPrimary }}
                      data-wf-path={`trustBadges.${i}`}
                    >
                      {badge}
                    </span>
                  </li>
                );
              })}
            </motion.ul>
          ) : null}

          {locationByline ? (
            <p
              className="mt-4 text-center text-xs font-medium uppercase tracking-widest lg:text-left"
              style={{ color: textMuted }}
              data-wf-path="locationByline"
            >
              {locationByline}
            </p>
          ) : null}
          {servingSinceLabel ? (
            <p
              className="mt-1 text-center text-xs lg:text-left"
              style={{ color: textMuted }}
              data-wf-path="servingSinceLabel"
            >
              {servingSinceLabel}
            </p>
          ) : null}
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