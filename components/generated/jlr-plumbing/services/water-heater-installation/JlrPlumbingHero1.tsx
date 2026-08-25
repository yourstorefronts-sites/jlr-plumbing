"use client";

import type { ArchitectHeroProps } from "@/components/blocks/architectProps";
import { motion } from "framer-motion";
import Link from "next/link";
import { Phone, Flame, Wrench, ShieldCheck, Clock } from "lucide-react";
import { isLight } from "@/lib/colorUtils";

type JlrPlumbingHero1Props = ArchitectHeroProps & {
  logoUrl?: string;
  backgroundImageUrl?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function JlrPlumbingHero1({
  sectionBackground,
  backgroundColor = "#ffffff",
  primaryColor = "#154688",
  accentColor = "#045cb4",
  eyebrow = "Water Heater Installation",
  headline = "Professional Water Heater Installation & Replacement in Spokane",
  heading,
  subheadline,
  subheading,
  description,
  ctaText = "Get Same-Day Installation",
  ctaHref = "/contact",
  ctaLink,
  secondaryCtaText,
  secondaryCtaHref,
  reassuranceCaption,
  phoneCardLabel,
  availabilityLabel,
  heritageCaption,
  trustBadges,
  locationByline,
  servingSinceLabel,
  experienceLabel,
  serviceAreaLabel,
  serviceChips,
  phone,
  imageUrl,
  imageAlt = "JLR Plumbing water heater installation in Spokane",
  backgroundImageUrl,
  logoUrl,
}: JlrPlumbingHero1Props) {
  const bg = sectionBackground || backgroundColor;
  const bgIsLight = isLight(bg);
  const textPrimary = bgIsLight ? "#0a0a0a" : "#ffffff";
  const textMuted = bgIsLight ? "#404040" : "#d4d4d4";
  const textSubtle = bgIsLight ? "#525252" : "#a3a3a3";

  const displayHeadline = headline ?? heading;
  const displaySubheadline = subheadline ?? subheading ?? description;
  const displayCtaHref = ctaHref ?? ctaLink ?? "#";
  const heroImage = imageUrl || backgroundImageUrl;

  const phoneTel = phone ? `tel:${phone.replace(/\D/g, "")}` : secondaryCtaHref;
  const phoneDisplay = phone ?? secondaryCtaText;

  const chips: string[] =
    (serviceChips && serviceChips.length > 0
      ? serviceChips
      : trustBadges && trustBadges.length > 0
      ? trustBadges
      : []) as string[];

  const iconBank = [Flame, Wrench, ShieldCheck, Clock];

  // Rule 21: derive card surfaces from sectionBg
  const panelSurface = `color-mix(in srgb, ${bg} 88%, ${primaryColor})`;
  const panelBorder = `color-mix(in srgb, ${bg} 70%, ${primaryColor})`;
  const chipSurface = `color-mix(in srgb, ${bg} 92%, ${accentColor})`;

  const primaryBtnTextColor = isLight(primaryColor) ? "#0a0a0a" : "#ffffff";
  const accentBtnTextColor = isLight(accentColor) ? "#0a0a0a" : "#ffffff";

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: bg }}
    >
      {/* Decorative grid pattern derived from brand */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(to right, ${primaryColor}0d 1px, transparent 1px), linear-gradient(to bottom, ${primaryColor}0d 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-12 lg:gap-12">
        {/* LEFT: Text column (asymmetric, left-aligned per Rule 20) */}
        <div className="flex flex-col justify-center lg:col-span-7">
          {logoUrl ? (
            <motion.div
              className="mb-6 flex items-center gap-3"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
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
            <motion.div
              className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border px-4 py-1.5"
              style={{
                borderColor: panelBorder,
                backgroundColor: chipSurface,
              }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <Flame color={accentColor} className="h-3.5 w-3.5" />
              <span
                data-wf-path="eyebrow"
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: accentColor }}
              >
                {eyebrow}
              </span>
            </motion.div>
          ) : null}

          {displayHeadline ? (
            <motion.h1
              data-wf-path="headline"
              className="text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl lg:text-6xl"
              style={{ color: textPrimary }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            >
              {displayHeadline}
            </motion.h1>
          ) : null}

          {displaySubheadline ? (
            <motion.p
              data-wf-path="subheadline"
              className="mt-5 max-w-xl text-lg leading-relaxed md:text-xl"
              style={{ color: textMuted }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
            >
              {displaySubheadline}
            </motion.p>
          ) : null}

          {locationByline ? (
            <motion.p
              data-wf-path="locationByline"
              className="mt-3 text-sm font-medium md:text-base"
              style={{ color: textSubtle }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: EASE }}
            >
              {locationByline}
            </motion.p>
          ) : null}

          {/* Service chips */}
          {chips.length > 0 ? (
            <motion.div
              className="mt-6 flex flex-wrap gap-2"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EASE }}
            >
              {chips.map((chip, i) => (
                <span
                  key={`${chip}-${i}`}
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium"
                  style={{
                    borderColor: panelBorder,
                    backgroundColor: chipSurface,
                    color: textPrimary,
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: accentColor }}
                    aria-hidden
                  />
                  <span
                    data-wf-path={
                      serviceChips && serviceChips.length > 0
                        ? `serviceChips.${i}`
                        : `trustBadges.${i}`
                    }
                  >
                    {chip}
                  </span>
                </span>
              ))}
            </motion.div>
          ) : null}

          {/* CTAs */}
          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: EASE }}
          >
            {ctaText ? (
              <Link
                href={displayCtaHref}
                data-wf-href="ctaHref"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-base font-bold tracking-tight shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] md:text-lg"
                style={{
                  backgroundColor: primaryColor,
                  color: primaryBtnTextColor,
                }}
              >
                <Wrench color={primaryBtnTextColor} className="h-5 w-5" />
                <span data-wf-path="ctaText">{ctaText}</span>
              </Link>
            ) : null}

            {phoneDisplay && phoneTel ? (
              <Link
                href={phoneTel}
                data-wf-tel={phone ? "phone" : undefined}
                data-wf-href={!phone ? "secondaryCtaHref" : undefined}
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 px-7 py-4 text-base font-bold tracking-tight transition-all hover:scale-[1.02] active:scale-[0.98] md:text-lg"
                style={{
                  borderColor: accentColor,
                  color: accentColor,
                  backgroundColor: "transparent",
                }}
              >
                <Phone color={accentColor} className="h-5 w-5" />
                <span data-wf-path={phone ? "phone" : "secondaryCtaText"}>
                  {phoneDisplay}
                </span>
              </Link>
            ) : null}
          </motion.div>

          {/* Reassurance line */}
          {reassuranceCaption ? (
            <motion.p
              data-wf-path="reassuranceCaption"
              className="mt-5 text-sm"
              style={{ color: textSubtle }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35, ease: EASE }}
            >
              {reassuranceCaption}
            </motion.p>
          ) : null}

          {/* Trust row (varied cards per Rule 19: emphasis + subtle) */}
          <motion.div
            className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4, ease: EASE }}
          >
            {experienceLabel ? (
              <div
                className="rounded-xl border p-4 sm:col-span-2"
                style={{
                  borderColor: panelBorder,
                  backgroundColor: `color-mix(in srgb, ${bg} 75%, ${primaryColor})`,
                }}
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck color={accentColor} className="h-4 w-4" />
                  <span
                    className="text-[11px] font-semibold uppercase tracking-widest"
                    style={{ color: accentColor }}
                  >
                    <span data-wf-path="servingSinceLabel">
                      {servingSinceLabel ?? "Master Journeyman"}
                    </span>
                  </span>
                </div>
                <p
                  data-wf-path="experienceLabel"
                  className="mt-1.5 text-base font-bold"
                  style={{ color: textPrimary }}
                >
                  {experienceLabel}
                </p>
              </div>
            ) : null}

            {availabilityLabel ? (
              <div
                className="rounded-xl border p-4"
                style={{
                  borderColor: panelBorder,
                  backgroundColor: panelSurface,
                }}
              >
                <div className="flex items-center gap-2">
                  <Clock color={accentColor} className="h-4 w-4" />
                  <span
                    className="text-[11px] font-semibold uppercase tracking-widest"
                    style={{ color: accentColor }}
                  >
                    Availability
                  </span>
                </div>
                <p
                  data-wf-path="availabilityLabel"
                  className="mt-1.5 text-sm font-semibold"
                  style={{ color: textPrimary }}
                >
                  {availabilityLabel}
                </p>
              </div>
            ) : null}
          </motion.div>

          {heritageCaption ? (
            <motion.p
              data-wf-path="heritageCaption"
              className="mt-6 text-xs italic"
              style={{ color: textSubtle }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5, ease: EASE }}
            >
              {heritageCaption}
            </motion.p>
          ) : null}
        </div>

        {/* RIGHT: Image column */}
        <div className="relative lg:col-span-5">
          <motion.div
            className="relative overflow-hidden rounded-3xl border shadow-xl"
            style={{
              borderColor: panelBorder,
              backgroundColor: panelSurface,
              minHeight: "420px",
            }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
          >
            {heroImage ? (
              <img
                src={heroImage}
                data-wf-image="imageUrl"
                alt={imageAlt}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : null}

            {/* Subtle bottom vignette for text-panel legibility (≤ 60%) */}
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-2/5"
              style={{
                background: `linear-gradient(to top, color-mix(in srgb, ${primaryColor} 55%, transparent) 0%, transparent 100%)`,
              }}
            />

            {/* Floating info card on image */}
            {(phoneCardLabel || serviceAreaLabel) ? (
              <motion.div
                className="absolute bottom-5 left-5 right-5 rounded-2xl border p-4 shadow-lg"
                style={{
                  borderColor: panelBorder,
                  backgroundColor: `color-mix(in srgb, ${bg} 95%, ${primaryColor})`,
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.5, ease: EASE }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: primaryColor }}
                  >
                    <Phone color={primaryBtnTextColor} className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    {phoneCardLabel ? (
                      <p
                        data-wf-path="phoneCardLabel"
                        className="text-[11px] font-semibold uppercase tracking-widest"
                        style={{ color: accentColor }}
                      >
                        {phoneCardLabel}
                      </p>
                    ) : null}
                    {phoneDisplay ? (
                      <p
                        className="mt-0.5 truncate text-base font-bold"
                        style={{ color: textPrimary }}
                      >
                        <span data-wf-path={phone ? "phone" : "secondaryCtaText"}>
                          {phoneDisplay}
                        </span>
                      </p>
                    ) : null}
                    {serviceAreaLabel ? (
                      <p
                        data-wf-path="serviceAreaLabel"
                        className="mt-0.5 truncate text-xs"
                        style={{ color: textSubtle }}
                      >
                        {serviceAreaLabel}
                      </p>
                    ) : null}
                  </div>
                </div>
              </motion.div>
            ) : null}
          </motion.div>

          {/* Secondary badge card offset for visual variety */}
          <motion.div
            className="absolute -top-4 -right-2 hidden rounded-2xl border p-3 shadow-lg md:block"
            style={{
              borderColor: panelBorder,
              backgroundColor: `color-mix(in srgb, ${bg} 88%, ${accentColor})`,
            }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: EASE }}
          >
            <div className="flex items-center gap-2 px-1">
              <Flame color={accentColor} className="h-4 w-4" />
              <span
                className="text-xs font-bold"
                style={{ color: textPrimary }}
              >
                Water Heater Specialists
              </span>
            </div>
          </motion.div>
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