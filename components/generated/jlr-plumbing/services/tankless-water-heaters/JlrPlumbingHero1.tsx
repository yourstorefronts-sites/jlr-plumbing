"use client";

import type { BlockHeadlineProps } from "@/components/blocks/blockHeadlineProps";
import type { ArchitectHeroProps } from "@/components/blocks/architectProps";
import { isLight } from "@/lib/colorUtils";
import { motion } from "framer-motion";
import Link from "next/link";
import { Phone, Flame, Clock, ShieldCheck, ArrowRight } from "lucide-react";

type JlrPlumbingHero1Props = ArchitectHeroProps & {
  ctaLink?: string;
  secondaryCtaLink?: string;
  backgroundImageUrl?: string;
  logoUrl?: string;
  description?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function JlrPlumbingHero1({
  sectionBackground,
  backgroundColor = "#ffffff",
  primaryColor = "#154688",
  accentColor = "#045cb4",
  eyebrow = "Tankless Water Heaters",
  headline,
  heading,
  subheadline,
  subheading,
  description,
  ctaText = "Get Free Quote",
  ctaHref,
  ctaLink,
  secondaryCtaText,
  secondaryCtaHref,
  secondaryCtaLink,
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
  phoneTelHref,
  imageUrl,
  backgroundImageUrl,
  imageAlt = "JLR Plumbing tankless water heater installation in Spokane",
  logoUrl,
}: JlrPlumbingHero1Props) {
  const sectionBg = sectionBackground || backgroundColor || "#ffffff";
  const bgIsLight = isLight(sectionBg);
  const textPrimary = bgIsLight ? "#0a0a0a" : "#ffffff";
  const textSecondary = bgIsLight ? "#404040" : "#e5e5e5";
  const textMuted = bgIsLight ? "#525252" : "#a3a3a3";

  const displayHeadline = headline ?? heading ?? "Endless Hot Water for Your Spokane Home";
  const displaySubheadline = subheadline ?? subheading;
  const displayDescription = description;
  const displayImage = imageUrl || backgroundImageUrl;

  const primaryHref = ctaHref ?? ctaLink ?? "/contact";
  const secondaryHref = secondaryCtaHref ?? secondaryCtaLink;
  const telHref = phone ? `tel:${phone.replace(/\D/g, "")}` : phoneTelHref;

  const cardBg = `color-mix(in srgb, ${sectionBg} 88%, ${primaryColor})`;
  const cardBgEmphasis = `color-mix(in srgb, ${sectionBg} 75%, ${primaryColor})`;
  const subtleBorder = `color-mix(in srgb, ${primaryColor} 20%, transparent)`;
  const chipBg = `color-mix(in srgb, ${sectionBg} 82%, ${accentColor})`;

  const chips = serviceChips.length > 0 ? serviceChips : [];
  const badges = trustBadges.length > 0 ? trustBadges : [];

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: sectionBg }}
    >
      {/* Subtle decorative grid pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: `linear-gradient(to right, ${primaryColor}0d 1px, transparent 1px), linear-gradient(to bottom, ${primaryColor}0d 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14 lg:grid-cols-12 lg:gap-12">
        {/* LEFT: Text column (asymmetric, left-aligned) */}
        <div className="flex flex-col justify-center lg:col-span-7">
          {logoUrl ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="mb-6 inline-flex"
            >
              <img
                src={logoUrl}
                data-wf-image="logoUrl"
                alt="JLR Plumbing"
                className="h-12 w-auto md:h-14"
              />
            </motion.div>
          ) : null}

          {eyebrow ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="mb-5 inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5"
              style={{
                backgroundColor: chipBg,
                border: `1px solid ${subtleBorder}`,
              }}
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

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: EASE }}
            data-wf-path="headline"
            className="text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl"
            style={{ color: textPrimary }}
          >
            {displayHeadline}
          </motion.h1>

          {displaySubheadline ? (
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
              data-wf-path="subheadline"
              className="mt-5 max-w-xl text-lg leading-relaxed md:text-xl"
              style={{ color: textSecondary }}
            >
              {displaySubheadline}
            </motion.p>
          ) : null}

          {displayDescription ? (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
              data-wf-path="description"
              className="mt-4 max-w-xl text-base leading-relaxed md:text-lg"
              style={{ color: textMuted }}
            >
              {displayDescription}
            </motion.p>
          ) : null}

          {locationByline ? (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: EASE }}
              data-wf-path="locationByline"
              className="mt-4 text-sm font-medium"
              style={{ color: accentColor }}
            >
              {locationByline}
            </motion.p>
          ) : null}

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25, ease: EASE }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Link
              href={primaryHref}
              data-wf-href="ctaHref"
              className="group inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-base font-semibold text-white shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{
                backgroundColor: primaryColor,
                boxShadow: `0 10px 30px -12px ${primaryColor}80`,
              }}
            >
              <span data-wf-path="ctaText">{ctaText}</span>
              <ArrowRight color="#ffffff" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>

            {secondaryCtaText && (telHref || secondaryHref) ? (
              <Link
                href={telHref || secondaryHref || "#"}
                data-wf-tel={telHref ? "phone" : undefined}
                data-wf-href={!telHref && secondaryHref ? "secondaryCtaHref" : undefined}
                className="inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-base font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  backgroundColor: cardBg,
                  color: textPrimary,
                  border: `1.5px solid ${subtleBorder}`,
                }}
              >
                <Phone color={accentColor} className="h-4 w-4" />
                <span data-wf-path="secondaryCtaText">{secondaryCtaText}</span>
              </Link>
            ) : null}
          </motion.div>

          {reassuranceCaption ? (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35, ease: EASE }}
              data-wf-path="reassuranceCaption"
              className="mt-4 text-sm"
              style={{ color: textMuted }}
            >
              {reassuranceCaption}
            </motion.p>
          ) : null}

          {/* Trust badges + service chips */}
          {(badges.length > 0 || chips.length > 0) && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-2"
            >
              {badges.map((badge, i) => (
                <span
                  key={`badge-${i}`}
                  data-wf-path={`trustBadges.${i}`}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium"
                  style={{
                    backgroundColor: cardBg,
                    color: textPrimary,
                    border: `1px solid ${subtleBorder}`,
                  }}
                >
                  <ShieldCheck color={accentColor} className="h-3.5 w-3.5" />
                  <span>{badge}</span>
                </span>
              ))}
              {chips.map((chip, i) => (
                <span
                  key={`chip-${i}`}
                  data-wf-path={`serviceChips.${i}`}
                  className="inline-flex items-center rounded-full px-3 py-1.5 text-xs font-medium"
                  style={{
                    backgroundColor: chipBg,
                    color: accentColor,
                    border: `1px solid ${subtleBorder}`,
                  }}
                >
                  {chip}
                </span>
              ))}
            </motion.div>
          )}
        </div>

        {/* RIGHT: Image column with floating info card */}
        <div className="relative lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
            className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-2xl md:aspect-[3/4] lg:aspect-[4/5]"
            style={{
              boxShadow: `0 25px 60px -20px ${primaryColor}55`,
            }}
          >
            {displayImage ? (
              <img
                src={displayImage}
                data-wf-image="imageUrl"
                alt={imageAlt}
                className="h-full w-full object-cover"
              />
            ) : null}

            {/* Vignette (single stop, ≤ 60%) */}
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to top, ${primaryColor}55 0%, transparent 45%)`,
              }}
            />

            {/* Bottom-anchored floating panel over image */}
            {(experienceLabel || servingSinceLabel || heritageCaption) && (
              <div className="absolute inset-x-4 bottom-4 md:inset-x-6 md:bottom-6">
                <div
                  className="rounded-2xl p-4 md:p-5"
                  style={{
                    backgroundColor: cardBgEmphasis,
                    border: `1px solid ${subtleBorder}`,
                  }}
                >
                  {experienceLabel ? (
                    <p
                      data-wf-path="experienceLabel"
                      className="text-sm font-semibold md:text-base"
                      style={{ color: textPrimary }}
                    >
                      {experienceLabel}
                    </p>
                  ) : null}
                  {servingSinceLabel ? (
                    <p
                      data-wf-path="servingSinceLabel"
                      className="mt-1 text-xs md:text-sm"
                      style={{ color: textMuted }}
                    >
                      {servingSinceLabel}
                    </p>
                  ) : null}
                  {heritageCaption && !servingSinceLabel ? (
                    <p
                      data-wf-path="heritageCaption"
                      className="mt-1 text-xs md:text-sm"
                      style={{ color: textMuted }}
                    >
                      {heritageCaption}
                    </p>
                  ) : null}
                </div>
              </div>
            )}
          </motion.div>

          {/* Floating phone/availability card — right-aligned, offset */}
          {(phone || availabilityLabel || phoneCardLabel) && (
            <motion.div
              initial={{ opacity: 0, y: 20, x: 20 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: EASE }}
              className="absolute -left-2 top-6 hidden max-w-[240px] rounded-2xl p-4 shadow-xl md:block lg:-left-8"
              style={{
                backgroundColor: sectionBg,
                border: `1px solid ${subtleBorder}`,
                boxShadow: `0 15px 40px -15px ${primaryColor}55`,
              }}
            >
              <div className="flex items-start gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: primaryColor }}
                >
                  <Clock color="#ffffff" className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  {phoneCardLabel ? (
                    <p
                      data-wf-path="phoneCardLabel"
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: accentColor }}
                    >
                      {phoneCardLabel}
                    </p>
                  ) : (
                    <p
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: accentColor }}
                    >
                      Same-Day Service
                    </p>
                  )}
                  {phone && telHref ? (
                    <a
                      href={telHref}
                      data-wf-tel="phone"
                      className="mt-1 block text-base font-bold"
                      style={{ color: textPrimary }}
                    >
                      <span data-wf-path="phone">{phone}</span>
                    </a>
                  ) : null}
                  {availabilityLabel ? (
                    <p
                      data-wf-path="availabilityLabel"
                      className="mt-1 text-xs"
                      style={{ color: textMuted }}
                    >
                      {availabilityLabel}
                    </p>
                  ) : null}
                </div>
              </div>
            </motion.div>
          )}

          {serviceAreaLabel ? (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5, ease: EASE }}
              data-wf-path="serviceAreaLabel"
              className="mt-4 text-center text-xs font-medium md:text-sm"
              style={{ color: textMuted }}
            >
              {serviceAreaLabel}
            </motion.p>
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