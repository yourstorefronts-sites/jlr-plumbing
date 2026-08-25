"use client";

import type { ArchitectHeroProps } from "@/components/blocks/architectProps";
import { isLight } from "@/lib/colorUtils";
import { motion } from "framer-motion";
import Link from "next/link";
import { Phone, Wrench, Clock, ShieldCheck } from "lucide-react";

type JlrPlumbingHero1Props = ArchitectHeroProps & {
  title?: string;
  description?: string;
  ctaLink?: string;
  ctaButtonText?: string;
  ctaButtonLink?: string;
  backgroundImageUrl?: string;
  logoUrl?: string;
  logoAlt?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function JlrPlumbingHero1({
  // Content
  eyebrow,
  headline,
  heading,
  title,
  subheadline,
  description,
  ctaText,
  ctaHref,
  ctaLink,
  ctaButtonText,
  ctaButtonLink,
  secondaryCtaText,
  secondaryCtaHref,
  reassuranceCaption,
  phoneCardLabel,
  availabilityLabel,
  heritageCaption,
  trustBadges = [],
  // Composites
  locationByline,
  servingSinceLabel,
  experienceLabel,
  serviceAreaLabel,
  serviceChips = [],
  // Data
  phone,
  imageUrl,
  imageAlt = "JLR Plumbing commercial water heater service in Spokane",
  backgroundImageUrl,
  logoUrl,
  logoAlt = "JLR Plumbing",
  // Tokens
  primaryColor = "#154688",
  backgroundColor = "#ffffff",
  accentColor = "#045cb4",
  sectionBackground,
}: JlrPlumbingHero1Props) {
  const bg = sectionBackground || backgroundColor || "#1a2a3d";
  const bgIsLight = isLight(bg);
  const textPrimary = bgIsLight ? "#0a0a0a" : "#ffffff";
  const textSecondary = bgIsLight ? "#3f3f46" : "rgba(255,255,255,0.78)";
  const textMuted = bgIsLight ? "#52525b" : "rgba(255,255,255,0.62)";

  const displayHeadline = headline ?? heading ?? title;
  const displaySubheadline = subheadline ?? description;
  const displayHeroImage = imageUrl || backgroundImageUrl;

  const primaryLabel = ctaText ?? ctaButtonText;
  const primaryHref = ctaHref ?? ctaLink ?? ctaButtonLink;
  const secondaryLabel = secondaryCtaText;
  const secondaryHref = secondaryCtaHref;

  const telHref = phone ? `tel:${phone.replace(/\D/g, "")}` : undefined;

  // Card surfaces derive from sectionBackground
  const cardBg = `color-mix(in srgb, ${bg} 82%, ${primaryColor})`;
  const cardBgSubtle = `color-mix(in srgb, ${bg} 88%, ${accentColor})`;
  const cardBorder = `color-mix(in srgb, ${bg} 70%, ${primaryColor})`;
  const chipBg = `color-mix(in srgb, ${bg} 85%, ${accentColor})`;

  const primaryBtnTextColor = isLight(primaryColor) ? "#0a0a0a" : "#ffffff";
  const accentBtnTextColor = isLight(accentColor) ? "#0a0a0a" : "#ffffff";

  const renderableChips = serviceChips.filter(
    (c) => typeof c === "string" && c.length > 0
  );
  const renderableBadges = trustBadges.filter(
    (b) => typeof b === "string" && b.length > 0
  );

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: bg }}
    >
      {/* Decorative brand-tinted grid pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(${accentColor}18 1px, transparent 1px), linear-gradient(90deg, ${accentColor}18 1px, transparent 1px)`,
          backgroundSize: "56px 56px",
          maskImage: `radial-gradient(ellipse at 20% 30%, ${primaryColor} 40%, transparent 75%)`,
          WebkitMaskImage: `radial-gradient(ellipse at 20% 30%, ${primaryColor} 40%, transparent 75%)`,
        }}
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-12 lg:gap-12">
        {/* LEFT: Content column, left-aligned */}
        <div className="relative z-10 flex flex-col justify-center lg:col-span-7">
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
                alt={logoAlt}
                className="h-12 w-auto object-contain md:h-14"
              />
            </motion.div>
          ) : null}

          {eyebrow ? (
            <motion.p
              className="text-xs font-bold uppercase tracking-[0.2em]"
              style={{ color: accentColor }}
              data-wf-path="eyebrow"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              {eyebrow}
            </motion.p>
          ) : null}

          {displayHeadline ? (
            <motion.h1
              className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl"
              style={{ color: textPrimary }}
              data-wf-path="headline"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06, ease: EASE }}
            >
              {displayHeadline}
            </motion.h1>
          ) : null}

          {displaySubheadline ? (
            <motion.p
              className="mt-5 max-w-xl text-lg leading-relaxed md:text-xl"
              style={{ color: textSecondary }}
              data-wf-path="subheadline"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
            >
              {displaySubheadline}
            </motion.p>
          ) : null}

          {locationByline ? (
            <motion.p
              className="mt-4 text-sm font-medium md:text-base"
              style={{ color: textMuted }}
              data-wf-path="locationByline"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
            >
              {locationByline}
            </motion.p>
          ) : null}

          {/* Service chips */}
          {renderableChips.length > 0 ? (
            <motion.div
              className="mt-7 flex flex-wrap gap-2"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EASE }}
            >
              {renderableChips.map((chip, i) => (
                <span
                  key={`${chip}-${i}`}
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold md:text-sm"
                  style={{
                    backgroundColor: chipBg,
                    color: textPrimary,
                    border: `1px solid ${cardBorder}`,
                  }}
                >
                  <Wrench className="h-3.5 w-3.5" color={accentColor} />
                  <span data-wf-path={`serviceChips.${i}`}>{chip}</span>
                </span>
              ))}
            </motion.div>
          ) : null}

          {/* CTAs — trailing-edge action asymmetry */}
          <motion.div
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: EASE }}
          >
            {primaryLabel && primaryHref ? (
              <Link
                href={primaryHref}
                data-wf-href="ctaHref"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-base font-bold tracking-tight shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] md:text-lg"
                style={{
                  backgroundColor: primaryColor,
                  color: primaryBtnTextColor,
                  boxShadow: `0 10px 30px -10px ${primaryColor}80`,
                }}
              >
                <span data-wf-path="ctaText">{primaryLabel}</span>
              </Link>
            ) : null}

            {secondaryLabel && secondaryHref ? (
              secondaryHref.startsWith("tel:") && phone ? (
                <a
                  href={telHref}
                  data-wf-tel="phone"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 px-7 py-4 text-base font-bold tracking-tight transition-colors md:text-lg"
                  style={{
                    borderColor: accentColor,
                    color: textPrimary,
                    backgroundColor: `color-mix(in srgb, ${bg} 90%, ${accentColor})`,
                  }}
                >
                  <Phone className="h-5 w-5" color={accentColor} />
                  <span data-wf-path="secondaryCtaText">{secondaryLabel}</span>
                </a>
              ) : (
                <Link
                  href={secondaryHref}
                  data-wf-href="secondaryCtaHref"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 px-7 py-4 text-base font-bold tracking-tight transition-colors md:text-lg"
                  style={{
                    borderColor: accentColor,
                    color: textPrimary,
                    backgroundColor: `color-mix(in srgb, ${bg} 90%, ${accentColor})`,
                  }}
                >
                  <Phone className="h-5 w-5" color={accentColor} />
                  <span data-wf-path="secondaryCtaText">{secondaryLabel}</span>
                </Link>
              )
            ) : null}
          </motion.div>

          {reassuranceCaption ? (
            <motion.p
              className="mt-5 text-sm"
              style={{ color: textMuted }}
              data-wf-path="reassuranceCaption"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.36, ease: EASE }}
            >
              {reassuranceCaption}
            </motion.p>
          ) : null}

          {/* Trust badges row */}
          {renderableBadges.length > 0 ? (
            <motion.div
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium"
              style={{ color: textSecondary }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42, ease: EASE }}
            >
              {renderableBadges.map((badge, i) => (
                <span key={`${badge}-${i}`} className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" color={accentColor} />
                  <span data-wf-path={`trustBadges.${i}`}>{badge}</span>
                </span>
              ))}
            </motion.div>
          ) : null}
        </div>

        {/* RIGHT: Image + info stack, asymmetric */}
        <div className="relative lg:col-span-5">
          <motion.div
            className="relative overflow-hidden rounded-3xl shadow-2xl"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            style={{
              border: `1px solid ${cardBorder}`,
              aspectRatio: "4 / 5",
              backgroundColor: cardBg,
            }}
          >
            {displayHeroImage ? (
              <img
                src={displayHeroImage}
                data-wf-image="imageUrl"
                alt={imageAlt}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : null}
            {/* Bottom vignette (single-stop, well under 60%) */}
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-1/3"
              style={{
                background: `linear-gradient(to top, color-mix(in srgb, ${primaryColor} 55%, transparent), transparent)`,
              }}
            />

            {/* Floating phone card — bottom-left overlay */}
            {phone ? (
              <a
                href={telHref}
                data-wf-tel="phone"
                className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-xl backdrop-saturate-150 transition-transform hover:scale-[1.02]"
                style={{
                  backgroundColor: `color-mix(in srgb, ${bg} 78%, ${primaryColor})`,
                  border: `1px solid ${cardBorder}`,
                }}
              >
                <span
                  className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: accentColor }}
                >
                  <Phone className="h-5 w-5" color={accentBtnTextColor} />
                </span>
                <span className="flex min-w-0 flex-col">
                  {phoneCardLabel ? (
                    <span
                      className="text-[11px] font-semibold uppercase tracking-wider"
                      style={{ color: textMuted }}
                      data-wf-path="phoneCardLabel"
                    >
                      {phoneCardLabel}
                    </span>
                  ) : null}
                  <span
                    className="truncate text-lg font-bold"
                    style={{ color: textPrimary }}
                    data-wf-path="phone"
                  >
                    {phone}
                  </span>
                </span>
              </a>
            ) : null}
          </motion.div>

          {/* Side info cards — varied treatment (emphasis + subtle) */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            {availabilityLabel ? (
              <motion.div
                className="rounded-2xl px-4 py-4"
                style={{
                  backgroundColor: primaryColor,
                  color: primaryBtnTextColor,
                }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.32, ease: EASE }}
              >
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" color={primaryBtnTextColor} />
                  <span className="text-[11px] font-bold uppercase tracking-wider opacity-90">
                    Availability
                  </span>
                </div>
                <p
                  className="mt-2 text-sm font-semibold leading-snug"
                  data-wf-path="availabilityLabel"
                >
                  {availabilityLabel}
                </p>
              </motion.div>
            ) : null}

            {experienceLabel ? (
              <motion.div
                className="rounded-2xl px-4 py-4"
                style={{
                  backgroundColor: cardBgSubtle,
                  border: `1px solid ${cardBorder}`,
                  color: textPrimary,
                }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.38, ease: EASE }}
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" color={accentColor} />
                  <span
                    className="text-[11px] font-bold uppercase tracking-wider"
                    style={{ color: textMuted }}
                  >
                    Experience
                  </span>
                </div>
                <p
                  className="mt-2 text-sm font-semibold leading-snug"
                  data-wf-path="experienceLabel"
                >
                  {experienceLabel}
                </p>
              </motion.div>
            ) : null}
          </div>

          {/* Footer meta line */}
          {(servingSinceLabel || serviceAreaLabel || heritageCaption) ? (
            <motion.div
              className="mt-4 space-y-1.5 rounded-2xl px-4 py-3"
              style={{
                backgroundColor: `color-mix(in srgb, ${bg} 90%, ${primaryColor})`,
                border: `1px solid ${cardBorder}`,
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.44, ease: EASE }}
            >
              {servingSinceLabel ? (
                <p
                  className="text-xs font-semibold"
                  style={{ color: textPrimary }}
                  data-wf-path="servingSinceLabel"
                >
                  {servingSinceLabel}
                </p>
              ) : null}
              {serviceAreaLabel ? (
                <p
                  className="text-xs"
                  style={{ color: textSecondary }}
                  data-wf-path="serviceAreaLabel"
                >
                  {serviceAreaLabel}
                </p>
              ) : null}
              {heritageCaption ? (
                <p
                  className="text-xs italic"
                  style={{ color: textMuted }}
                  data-wf-path="heritageCaption"
                >
                  {heritageCaption}
                </p>
              ) : null}
            </motion.div>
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