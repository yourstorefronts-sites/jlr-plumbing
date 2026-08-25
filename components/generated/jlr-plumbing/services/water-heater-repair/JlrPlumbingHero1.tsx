"use client";

import type { ArchitectHeroProps } from "@/components/blocks/architectProps";
import { isLight } from "@/lib/colorUtils";
import { motion } from "framer-motion";
import Link from "next/link";
import { Flame, Phone, ShieldCheck, Wrench } from "lucide-react";

type JlrPlumbingHero1Props = ArchitectHeroProps & {
  logoUrl?: string;
  backgroundImageUrl?: string;
  description?: string;
  ratingLabel?: string;
  responseTimeLabel?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function JlrPlumbingHero1({
  eyebrow = "Water Heater Repair",
  headline,
  heading,
  subheadline,
  subheading,
  description,
  ctaText = "Schedule Repair",
  ctaHref,
  ctaLink,
  secondaryCtaText,
  secondaryCtaHref,
  secondaryCtaLink,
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
  imageAlt,
  backgroundImageUrl,
  logoUrl,
  ratingLabel,
  responseTimeLabel,
  primaryColor = "#154688",
  backgroundColor = "#ffffff",
  accentColor = "#045cb4",
  sectionBackground,
}: JlrPlumbingHero1Props) {
  const sectionBg = sectionBackground || backgroundColor || "#1a2e29";
  const bgIsLight = isLight(sectionBg);
  const textPrimary = bgIsLight ? "#0a0a0a" : "#ffffff";
  const textMuted = bgIsLight
    ? `color-mix(in srgb, ${textPrimary} 70%, transparent)`
    : `color-mix(in srgb, ${textPrimary} 75%, transparent)`;

  const displayHeadline = headline ?? heading ?? "Expert Water Heater Repair Throughout Spokane";
  const displaySubheadline = subheadline ?? subheading;
  const primaryHref = ctaHref ?? ctaLink ?? "/contact";
  const secondaryHref = secondaryCtaHref ?? secondaryCtaLink;
  const heroImage = imageUrl ?? backgroundImageUrl;
  const telHref = phone ? `tel:${phone.replace(/\D/g, "")}` : undefined;

  // Surfaces derived from sectionBg
  const cardSurface = `color-mix(in srgb, ${sectionBg} 82%, ${primaryColor})`;
  const chipSurface = `color-mix(in srgb, ${sectionBg} 88%, ${accentColor})`;
  const panelBorder = `color-mix(in srgb, ${textPrimary} 15%, transparent)`;
  const inlineDivider = `color-mix(in srgb, ${accentColor} 40%, transparent)`;

  const primaryTextColor = isLight(primaryColor) ? "#0a0a0a" : "#ffffff";
  const accentTextColor = isLight(accentColor) ? "#0a0a0a" : "#ffffff";

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: sectionBg, color: textPrimary }}
    >
      {/* Subtle grid pattern using brand accent (no hardcoded darks) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(${accentColor}12 1px, transparent 1px), linear-gradient(90deg, ${accentColor}12 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          maskImage: `radial-gradient(ellipse at 70% 30%, ${primaryColor} 30%, transparent 75%)`,
          WebkitMaskImage: `radial-gradient(ellipse at 70% 30%, ${primaryColor} 30%, transparent 75%)`,
        }}
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-6 pb-16 pt-10 md:px-10 md:pt-14 lg:grid-cols-12 lg:gap-14 lg:pb-24 lg:pt-20">
        {/* LEFT: text column, left-aligned */}
        <div className="lg:col-span-7">
          {/* Logo */}
          {logoUrl && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="mb-6"
            >
              <img
                src={logoUrl}
                data-wf-image="logoUrl"
                alt={imageAlt || ""}
                aria-hidden={!imageAlt}
                className="h-12 w-auto object-contain"
              />
            </motion.div>
          )}

          {/* Eyebrow chip */}
          {eyebrow && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="mb-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest"
              style={{
                backgroundColor: chipSurface,
                border: `1px solid ${panelBorder}`,
                color: textPrimary,
              }}
            >
              <Flame color={accentColor} className="h-3.5 w-3.5" />
              <span data-wf-path="eyebrow">{eyebrow}</span>
            </motion.div>
          )}

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            className="text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl"
            data-wf-path="headline"
            style={{ color: textPrimary }}
          >
            {displayHeadline}
          </motion.h1>

          {/* Subheadline */}
          {displaySubheadline && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
              className="mt-5 max-w-2xl text-lg leading-relaxed md:text-xl"
              data-wf-path="subheadline"
              style={{ color: textMuted }}
            >
              {displaySubheadline}
            </motion.p>
          )}

          {/* Description */}
          {description && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: EASE }}
              className="mt-4 max-w-2xl text-base leading-relaxed md:text-lg"
              data-wf-path="description"
              style={{ color: textMuted }}
            >
              {description}
            </motion.p>
          )}

          {/* Byline / experience line */}
          {(locationByline || experienceLabel) && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: EASE }}
              className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium"
              style={{ color: textMuted }}
            >
              {locationByline && (
                <span data-wf-path="locationByline">{locationByline}</span>
              )}
              {locationByline && experienceLabel && (
                <span
                  aria-hidden
                  className="inline-block h-4 w-px"
                  style={{ backgroundColor: inlineDivider }}
                />
              )}
              {experienceLabel && (
                <span data-wf-path="experienceLabel">{experienceLabel}</span>
              )}
            </motion.div>
          )}

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: EASE }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Link
              href={primaryHref}
              data-wf-href="ctaHref"
              className="inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-4 text-base font-semibold shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] md:text-lg"
              style={{
                backgroundColor: accentColor,
                color: accentTextColor,
                boxShadow: `0 10px 30px -12px ${accentColor}80`,
              }}
            >
              <Wrench color={accentTextColor} className="h-5 w-5" />
              <span data-wf-path="ctaText">{ctaText}</span>
            </Link>

            {secondaryCtaText && (secondaryHref || telHref) && (
              secondaryHref ? (
                <Link
                  href={secondaryHref}
                  data-wf-href="secondaryCtaHref"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border px-7 py-4 text-base font-semibold transition-colors md:text-lg"
                  style={{
                    borderColor: panelBorder,
                    backgroundColor: `color-mix(in srgb, ${sectionBg} 92%, ${primaryColor})`,
                    color: textPrimary,
                  }}
                >
                  <Phone color={accentColor} className="h-5 w-5" />
                  <span data-wf-path="secondaryCtaText">{secondaryCtaText}</span>
                </Link>
              ) : (
                <a
                  href={telHref}
                  data-wf-tel="phone"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border px-7 py-4 text-base font-semibold transition-colors md:text-lg"
                  style={{
                    borderColor: panelBorder,
                    backgroundColor: `color-mix(in srgb, ${sectionBg} 92%, ${primaryColor})`,
                    color: textPrimary,
                  }}
                >
                  <Phone color={accentColor} className="h-5 w-5" />
                  <span data-wf-path="secondaryCtaText">{secondaryCtaText}</span>
                </a>
              )
            )}
          </motion.div>

          {/* Reassurance caption */}
          {reassuranceCaption && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.34, ease: EASE }}
              className="mt-5 text-sm"
              data-wf-path="reassuranceCaption"
              style={{ color: textMuted }}
            >
              {reassuranceCaption}
            </motion.p>
          )}

          {/* Service chips */}
          {serviceChips && serviceChips.length > 0 && (
            <motion.ul
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38, ease: EASE }}
              className="mt-7 flex flex-wrap gap-2"
            >
              {serviceChips.map((chip, i) => {
                const isEmphasis = i === 0;
                return (
                  <li
                    key={`${chip}-${i}`}
                    className="rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide"
                    style={
                      isEmphasis
                        ? {
                            backgroundColor: primaryColor,
                            color: primaryTextColor,
                          }
                        : {
                            backgroundColor: chipSurface,
                            color: textPrimary,
                            border: `1px solid ${panelBorder}`,
                          }
                    }
                    data-wf-path={`serviceChips.${i}`}
                  >
                    {chip}
                  </li>
                );
              })}
            </motion.ul>
          )}

          {/* Trust badges row */}
          {trustBadges && trustBadges.length > 0 && (
            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.44, ease: EASE }}
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium uppercase tracking-widest"
              style={{ color: textMuted }}
            >
              {trustBadges.map((badge, i) => (
                <li
                  key={`${badge}-${i}`}
                  className="inline-flex items-center gap-1.5"
                  data-wf-path={`trustBadges.${i}`}
                >
                  <ShieldCheck color={accentColor} className="h-3.5 w-3.5" />
                  <span>{badge}</span>
                </li>
              ))}
            </motion.ul>
          )}
        </div>

        {/* RIGHT: image + info cards */}
        <div className="lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
            className="relative"
          >
            {/* Main image */}
            {heroImage && (
              <div
                className="relative overflow-hidden rounded-3xl"
                style={{
                  border: `1px solid ${panelBorder}`,
                  boxShadow: `0 30px 80px -30px ${primaryColor}80`,
                }}
              >
                <img
                  src={heroImage}
                  data-wf-image="imageUrl"
                  alt={imageAlt || ""}
                  aria-hidden={!imageAlt}
                  className="aspect-[4/5] h-auto w-full object-cover"
                />
                {/* Soft vignette from bottom (≤ 60%) */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `linear-gradient(to top, ${primaryColor}55 0%, transparent 45%)`,
                  }}
                />
              </div>
            )}

            {/* Floating call card */}
            {(phone || phoneCardLabel || availabilityLabel) && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.34, ease: EASE }}
                className="absolute -bottom-6 left-4 right-4 rounded-2xl p-4 shadow-2xl backdrop-saturate-150 md:left-6 md:right-auto md:max-w-xs"
                style={{
                  backgroundColor: cardSurface,
                  border: `1px solid ${panelBorder}`,
                  boxShadow: `0 20px 50px -20px ${accentColor}80`,
                }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: accentColor }}
                  >
                    <Phone color={accentTextColor} className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    {phoneCardLabel && (
                      <p
                        className="text-[11px] font-semibold uppercase tracking-widest"
                        data-wf-path="phoneCardLabel"
                        style={{ color: textMuted }}
                      >
                        {phoneCardLabel}
                      </p>
                    )}
                    {phone && telHref && (
                      <a
                        href={telHref}
                        data-wf-tel="phone"
                        className="mt-0.5 block text-lg font-bold leading-tight md:text-xl"
                        style={{ color: textPrimary }}
                      >
                        <span data-wf-path="phone">{phone}</span>
                      </a>
                    )}
                    {availabilityLabel && (
                      <p
                        className="mt-1 text-xs font-medium"
                        data-wf-path="availabilityLabel"
                        style={{ color: textMuted }}
                      >
                        {availabilityLabel}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Side info panel — service area / heritage */}
          {(serviceAreaLabel || servingSinceLabel || heritageCaption || ratingLabel || responseTimeLabel) && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease: EASE }}
              className="mt-10 rounded-2xl p-5"
              style={{
                backgroundColor: `color-mix(in srgb, ${sectionBg} 88%, ${primaryColor})`,
                border: `1px solid ${panelBorder}`,
              }}
            >
              <div className="grid grid-cols-2 gap-4">
                {servingSinceLabel && (
                  <div>
                    <p
                      className="text-[10px] font-semibold uppercase tracking-widest"
                      style={{ color: textMuted }}
                    >
                      Established
                    </p>
                    <p
                      className="mt-1 text-sm font-bold leading-tight"
                      data-wf-path="servingSinceLabel"
                      style={{ color: textPrimary }}
                    >
                      {servingSinceLabel}
                    </p>
                  </div>
                )}
                {serviceAreaLabel && (
                  <div>
                    <p
                      className="text-[10px] font-semibold uppercase tracking-widest"
                      style={{ color: textMuted }}
                    >
                      Service Area
                    </p>
                    <p
                      className="mt-1 text-sm font-bold leading-tight"
                      data-wf-path="serviceAreaLabel"
                      style={{ color: textPrimary }}
                    >
                      {serviceAreaLabel}
                    </p>
                  </div>
                )}
                {ratingLabel && (
                  <div>
                    <p
                      className="text-[10px] font-semibold uppercase tracking-widest"
                      style={{ color: textMuted }}
                    >
                      Reputation
                    </p>
                    <p
                      className="mt-1 text-sm font-bold leading-tight"
                      data-wf-path="ratingLabel"
                      style={{ color: textPrimary }}
                    >
                      {ratingLabel}
                    </p>
                  </div>
                )}
                {responseTimeLabel && (
                  <div>
                    <p
                      className="text-[10px] font-semibold uppercase tracking-widest"
                      style={{ color: textMuted }}
                    >
                      Response
                    </p>
                    <p
                      className="mt-1 text-sm font-bold leading-tight"
                      data-wf-path="responseTimeLabel"
                      style={{ color: textPrimary }}
                    >
                      {responseTimeLabel}
                    </p>
                  </div>
                )}
              </div>
              {heritageCaption && (
                <p
                  className="mt-4 border-t pt-4 text-sm leading-relaxed"
                  data-wf-path="heritageCaption"
                  style={{
                    borderColor: panelBorder,
                    color: textMuted,
                  }}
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