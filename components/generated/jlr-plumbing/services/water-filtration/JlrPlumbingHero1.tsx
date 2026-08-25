"use client";

import type { ArchitectHeroProps } from "@/components/blocks/architectProps";
import { motion } from "framer-motion";
import Link from "next/link";
import { Phone, Droplets, ShieldCheck, Clock } from "lucide-react";
import { isLight } from "@/lib/colorUtils";

type JlrPlumbingHero1Props = ArchitectHeroProps & {
  description?: string;
  ctaLink?: string;
  logoUrl?: string;
  backgroundImageUrl?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function JlrPlumbingHero1({
  headline,
  heading,
  subheadline,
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
  description,
  logoUrl,
  primaryColor = "#154688",
  backgroundColor = "#ffffff",
  accentColor = "#045cb4",
  sectionBackground,
  title,
}: JlrPlumbingHero1Props & { title?: string }) {
  const bg = sectionBackground || backgroundColor || "#ffffff";
  const bgIsLight = isLight(bg);
  const textPrimary = bgIsLight ? "#0a0a0a" : "#ffffff";
  const textMuted = bgIsLight ? "#3f3f46" : "rgba(255,255,255,0.78)";
  const textSubtle = bgIsLight ? "#525252" : "rgba(255,255,255,0.65)";

  const displayHeadline = headline ?? heading ?? title;
  const displayHero = imageUrl || backgroundImageUrl;
  const heroPhone = phone || "509-472-5655";
  const telHref = `tel:${heroPhone.replace(/\D/g, "")}`;

  const displayPrimaryCta = ctaText;
  const displayPrimaryHref = ctaHref ?? ctaLink;
  const displaySecondaryCta = secondaryCtaText;
  const displaySecondaryHref = secondaryCtaHref ?? telHref;

  const chips = (serviceChips && serviceChips.length > 0
    ? serviceChips
    : trustBadges) ?? [];

  const cardBg = `color-mix(in srgb, ${bg} 88%, ${primaryColor})`;
  const cardBorder = `color-mix(in srgb, ${bg} 72%, ${primaryColor})`;
  const chipBg = `color-mix(in srgb, ${bg} 92%, ${accentColor})`;
  const chipBorder = `color-mix(in srgb, ${bg} 78%, ${accentColor})`;
  const accentSoft = `color-mix(in srgb, ${bg} 82%, ${accentColor})`;

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: bg }}
    >
      {/* Subtle brand-tinted decorative wash (no dark hardcodes) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 85% 0%, color-mix(in srgb, ${accentColor} 12%, transparent) 0%, transparent 55%), radial-gradient(ellipse at 0% 100%, color-mix(in srgb, ${primaryColor} 10%, transparent) 0%, transparent 50%)`,
        }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-12 lg:gap-14">
        {/* LEFT — text column (left-aligned, per Rule 20) */}
        <div className="flex flex-col justify-center lg:col-span-7">
          {logoUrl ? (
            <motion.img
              src={logoUrl}
              data-wf-image="logoUrl"
              alt="JLR Plumbing logo"
              className="mb-6 h-12 w-auto object-contain md:h-14"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            />
          ) : null}

          {eyebrow ? (
            <motion.p
              data-wf-path="eyebrow"
              className="text-xs font-semibold uppercase tracking-[0.18em] md:text-sm"
              style={{ color: accentColor }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              {eyebrow}
            </motion.p>
          ) : (
            <motion.p
              data-wf-path="locationByline"
              className="text-xs font-semibold uppercase tracking-[0.18em] md:text-sm"
              style={{ color: accentColor }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              {locationByline ?? "JLR Plumbing · Spokane, WA"}
            </motion.p>
          )}

          {displayHeadline ? (
            <motion.h1
              data-wf-path="headline"
              className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl"
              style={{ color: textPrimary }}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            >
              {displayHeadline}
            </motion.h1>
          ) : null}

          {subheadline ? (
            <motion.p
              data-wf-path="subheadline"
              className="mt-5 max-w-xl text-lg leading-relaxed md:text-xl"
              style={{ color: textMuted }}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
            >
              {subheadline}
            </motion.p>
          ) : description ? (
            <motion.p
              data-wf-path="description"
              className="mt-5 max-w-xl text-lg leading-relaxed md:text-xl"
              style={{ color: textMuted }}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
            >
              {description}
            </motion.p>
          ) : null}

          {experienceLabel ? (
            <motion.p
              data-wf-path="experienceLabel"
              className="mt-3 text-sm md:text-base"
              style={{ color: textSubtle }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: EASE }}
            >
              {experienceLabel}
            </motion.p>
          ) : null}

          {/* CTAs — trailing-edge action variety (Rule 20C) */}
          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: EASE }}
          >
            {displayPrimaryCta && displayPrimaryHref ? (
              <Link
                href={displayPrimaryHref}
                data-wf-href="ctaHref"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-base font-semibold shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] md:text-lg"
                style={{
                  backgroundColor: primaryColor,
                  color: isLight(primaryColor) ? "#0a0a0a" : "#ffffff",
                  boxShadow: `0 10px 30px -12px ${primaryColor}80`,
                }}
              >
                <Droplets
                  color={isLight(primaryColor) ? "#0a0a0a" : "#ffffff"}
                  className="h-5 w-5"
                />
                <span data-wf-path="ctaText">{displayPrimaryCta}</span>
              </Link>
            ) : null}

            {displaySecondaryCta ? (
              <Link
                href={displaySecondaryHref ?? telHref}
                data-wf-tel={
                  (secondaryCtaHref ?? "").startsWith("tel:") || !secondaryCtaHref
                    ? "phone"
                    : undefined
                }
                data-wf-href={
                  secondaryCtaHref && !secondaryCtaHref.startsWith("tel:")
                    ? "secondaryCtaHref"
                    : undefined
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 px-7 py-4 text-base font-semibold transition-colors md:text-lg"
                style={{
                  borderColor: accentColor,
                  color: accentColor,
                  backgroundColor: "transparent",
                }}
              >
                <Phone color={accentColor} className="h-5 w-5" />
                <span data-wf-path="secondaryCtaText">
                  {displaySecondaryCta}
                </span>
              </Link>
            ) : null}
          </motion.div>

          {reassuranceCaption ? (
            <motion.p
              data-wf-path="reassuranceCaption"
              className="mt-5 text-sm md:text-base"
              style={{ color: textSubtle }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32, ease: EASE }}
            >
              {reassuranceCaption}
            </motion.p>
          ) : null}

          {/* Service chips — varied per-index emphasis (Rule 19C) */}
          {chips.length > 0 ? (
            <motion.ul
              className="mt-8 flex flex-wrap gap-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36, ease: EASE }}
            >
              {chips.map((chip, i) => {
                const isPrimary = i === 0;
                return (
                  <li
                    key={`${chip}-${i}`}
                    className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium md:text-sm"
                    style={{
                      backgroundColor: isPrimary ? primaryColor : chipBg,
                      color: isPrimary
                        ? isLight(primaryColor)
                          ? "#0a0a0a"
                          : "#ffffff"
                        : textPrimary,
                      borderColor: isPrimary ? primaryColor : chipBorder,
                    }}
                  >
                    <span
                      data-wf-path={
                        serviceChips && serviceChips.length > 0
                          ? `serviceChips.${i}`
                          : `trustBadges.${i}`
                      }
                    >
                      {chip}
                    </span>
                  </li>
                );
              })}
            </motion.ul>
          ) : null}
        </div>

        {/* RIGHT — image + stacked info cards */}
        <div className="relative lg:col-span-5">
          <motion.div
            className="relative overflow-hidden rounded-3xl shadow-2xl"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
            style={{
              aspectRatio: "4 / 5",
              border: `1px solid ${cardBorder}`,
            }}
          >
            {displayHero ? (
              <img
                src={displayHero}
                data-wf-image="imageUrl"
                alt={imageAlt ?? "JLR Plumbing water heater and filtration service in Spokane"}
                className="h-full w-full object-cover"
              />
            ) : (
              <div
                aria-hidden
                className="h-full w-full"
                style={{
                  background: `linear-gradient(135deg, color-mix(in srgb, ${bg} 78%, ${primaryColor}) 0%, color-mix(in srgb, ${bg} 82%, ${accentColor}) 100%)`,
                }}
              />
            )}

            {/* Soft vignette (within 60% ceiling — Rule 18) */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background: `linear-gradient(180deg, transparent 55%, color-mix(in srgb, ${primaryColor} 45%, transparent) 100%)`,
              }}
            />

            {/* Phone floating card — bottom-left of image */}
            <motion.a
              href={telHref}
              data-wf-tel="phone"
              className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-xl transition-transform hover:scale-[1.01] md:right-auto md:max-w-[85%]"
              style={{
                backgroundColor: bg,
                border: `1px solid ${cardBorder}`,
              }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4, ease: EASE }}
            >
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                style={{ backgroundColor: primaryColor }}
              >
                <Phone
                  color={isLight(primaryColor) ? "#0a0a0a" : "#ffffff"}
                  className="h-5 w-5"
                />
              </span>
              <span className="flex flex-col leading-tight">
                <span
                  data-wf-path="phoneCardLabel"
                  className="text-[11px] font-semibold uppercase tracking-wider"
                  style={{ color: accentColor }}
                >
                  {phoneCardLabel ?? "Call a Spokane plumber"}
                </span>
                <span
                  data-wf-path="phone"
                  className="text-lg font-bold md:text-xl"
                  style={{ color: textPrimary }}
                >
                  {heroPhone}
                </span>
              </span>
            </motion.a>
          </motion.div>

          {/* Info cards — varied emphasis (Rule 19C) */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <motion.div
              className="rounded-2xl p-4"
              style={{
                backgroundColor: primaryColor,
                color: isLight(primaryColor) ? "#0a0a0a" : "#ffffff",
              }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.44, ease: EASE }}
            >
              <Clock
                color={isLight(primaryColor) ? "#0a0a0a" : "#ffffff"}
                className="h-5 w-5"
              />
              <p
                data-wf-path="availabilityLabel"
                className="mt-2 text-sm font-semibold leading-snug md:text-base"
              >
                {availabilityLabel ?? "Same-day water heater installation"}
              </p>
            </motion.div>

            <motion.div
              className="rounded-2xl p-4"
              style={{
                backgroundColor: cardBg,
                border: `1px solid ${cardBorder}`,
              }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5, ease: EASE }}
            >
              <ShieldCheck color={accentColor} className="h-5 w-5" />
              <p
                data-wf-path="heritageCaption"
                className="mt-2 text-sm font-semibold leading-snug md:text-base"
                style={{ color: textPrimary }}
              >
                {heritageCaption ??
                  servingSinceLabel ??
                  "Master journeyman · 30+ years"}
              </p>
            </motion.div>
          </div>

          {serviceAreaLabel ? (
            <motion.p
              data-wf-path="serviceAreaLabel"
              className="mt-4 rounded-xl px-4 py-3 text-sm font-medium md:text-base"
              style={{
                backgroundColor: accentSoft,
                color: textPrimary,
                border: `1px solid ${chipBorder}`,
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.56, ease: EASE }}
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