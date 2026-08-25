"use client";

import type { ArchitectCtaProps } from "@/components/blocks/architectProps";
import { motion } from "framer-motion";
import { Phone, Flame, Clock, ShieldCheck, ArrowRight } from "lucide-react";
import { isLight } from "@/lib/colorUtils";

type JlrPlumbingCta8Props = ArchitectCtaProps & {
  urgencyChips?: string[];
  imageUrl?: string;
  backgroundImageUrl?: string;
  logoUrl?: string;
  buttonText?: string;
  ctaLink?: string;
  secondaryCTA?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function JlrPlumbingCta8({
  headline = "Need Water Heater Service Today?",
  heading,
  subheadline,
  ctaText = "Call 509-472-5655 or request a free quote online.",
  buttonText = "Get Free Quote",
  ctaHref,
  ctaLink = "/contact",
  secondaryCtaText,
  secondaryCtaHref,
  secondaryCTA = "Call 509-472-5655",
  reassuranceCaption = "Master journeyman plumber with 30+ years of experience. Same-day water heater installation available across Spokane.",
  phoneCardLabel = "Talk to a Spokane plumber",
  availabilityLabel = "Same-day installation available",
  heritageCaption = "Family-owned by John & Hallie — over 20 years serving Spokane",
  servicesLabel = "Water heaters · Tankless · Filtration · Softeners",
  urgencyLabel = "No cold showers — we install today",
  licenseLabel = "Master Journeyman Plumber",
  locationByline = "JLR Plumbing · Spokane, WA",
  servingSinceLabel = "Serving Spokane since 2003",
  experienceLabel = "20+ years in Spokane",
  serviceAreaLabel = "Greater Spokane area",
  phone = "509-472-5655",
  imageUrl,
  logoUrl,
  urgencyChips = [
    "Same-day water heater install",
    "Tankless specialists",
    "Transparent flat-rate pricing",
    "Small business — direct to the owner",
  ],
  primaryColor = "#154688",
  backgroundColor = "#ffffff",
  accentColor = "#045cb4",
  sectionBackground,
}: JlrPlumbingCta8Props) {
  const sectionBg = sectionBackground ?? backgroundColor ?? "#045cb4";
  const bgIsLight = isLight(sectionBg);

  const resolvedHeadline = headline ?? heading;
  const resolvedHref = ctaHref ?? ctaLink ?? "#contact";
  const resolvedSecondaryText = secondaryCtaText ?? secondaryCTA;
  const telHref = `tel:${(phone ?? "").replace(/\D/g, "")}`;

  const textPrimary = bgIsLight ? "#0a0a0a" : "#ffffff";
  const textSecondary = bgIsLight ? "#3f3f46" : "rgba(255,255,255,0.82)";
  const textMuted = bgIsLight ? "#52525b" : "rgba(255,255,255,0.65)";

  // Rule 21: surfaces derive from sectionBg with N >= 70
  const panelBg = `color-mix(in srgb, ${sectionBg} 88%, ${primaryColor})`;
  const cardBg = `color-mix(in srgb, ${sectionBg} 82%, ${primaryColor})`;
  const chipBg = `color-mix(in srgb, ${sectionBg} 85%, ${accentColor})`;
  const dividerColor = `${accentColor}55`;
  const borderColor = bgIsLight
    ? `color-mix(in srgb, ${primaryColor} 20%, transparent)`
    : `color-mix(in srgb, ${accentColor} 45%, transparent)`;

  const primaryBtnBg = bgIsLight ? primaryColor : "#ffffff";
  const primaryBtnText = bgIsLight ? "#ffffff" : primaryColor;

  return (
    <section
      className="relative w-full overflow-hidden px-4 py-16 sm:px-6 md:py-24"
      style={{ backgroundColor: sectionBg }}
    >
      {/* Subtle brand-tinted decorative pattern (Rule 11 — no hardcoded darks) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: `radial-gradient(${accentColor}22 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* LEFT: Main CTA panel (asymmetric — text left aligned, Rule 20) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="relative overflow-hidden rounded-3xl border p-8 sm:p-10 md:p-12 lg:col-span-7"
          style={{ backgroundColor: panelBg, borderColor }}
        >
          {/* eyebrow row */}
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span
              className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wider"
              style={{
                backgroundColor: accentColor,
                color: "#ffffff",
              }}
            >
              <Flame color="#ffffff" className="h-3.5 w-3.5" />
              <span data-wf-path="urgencyLabel">{urgencyLabel}</span>
            </span>
            <span
              className="text-xs font-medium uppercase tracking-wider"
              style={{ color: textMuted }}
              data-wf-path="servingSinceLabel"
            >
              {servingSinceLabel}
            </span>
          </div>

          <h2
            className="text-left font-sans text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl"
            style={{ color: textPrimary }}
            data-wf-path="headline"
          >
            {resolvedHeadline}
          </h2>

          <p
            className="mt-5 max-w-xl text-left text-base leading-relaxed sm:text-lg"
            style={{ color: textSecondary }}
            data-wf-path="ctaText"
          >
            {ctaText}
          </p>

          {subheadline && (
            <p
              className="mt-3 max-w-xl text-left text-sm leading-relaxed"
              style={{ color: textMuted }}
              data-wf-path="subheadline"
            >
              {subheadline}
            </p>
          )}

          {/* Trailing-edge action row (Rule 20 — mixed alignment) */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-start">
            <motion.a
              href={resolvedHref}
              data-wf-href="ctaHref"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring" as const, stiffness: 300, damping: 20 }}
              className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-semibold shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              style={{ backgroundColor: primaryBtnBg, color: primaryBtnText }}
            >
              <span data-wf-path="buttonText">{buttonText}</span>
              <ArrowRight color={primaryBtnText} className="h-4 w-4" />
            </motion.a>

            <a
              href={telHref}
              data-wf-tel="phone"
              className="inline-flex items-center justify-center gap-2 rounded-xl border px-6 py-4 text-base font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              style={{
                borderColor: bgIsLight ? primaryColor : "#ffffff",
                color: bgIsLight ? primaryColor : "#ffffff",
                backgroundColor: "transparent",
              }}
            >
              <Phone color={bgIsLight ? primaryColor : "#ffffff"} className="h-4 w-4" />
              <span data-wf-path="secondaryCtaText">{resolvedSecondaryText}</span>
            </a>
          </div>

          {/* Reassurance caption */}
          <p
            className="mt-6 max-w-xl text-left text-sm leading-relaxed"
            style={{ color: textMuted }}
            data-wf-path="reassuranceCaption"
          >
            {reassuranceCaption}
          </p>

          {/* Divider */}
          <div
            className="my-8 h-px w-full"
            style={{ backgroundColor: dividerColor }}
            aria-hidden
          />

          {/* Urgency chips row */}
          <ul className="flex flex-wrap gap-2">
            {urgencyChips.map((chip, i) => (
              <li
                key={i}
                className="rounded-full px-3 py-1.5 text-xs font-medium"
                style={{
                  backgroundColor: chipBg,
                  color: textPrimary,
                  border: `1px solid ${borderColor}`,
                }}
                data-wf-path={`urgencyChips.${i}`}
              >
                {chip}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* RIGHT: Info stack — differentiated cards (Rule 19: accent color varies) */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          {/* Phone card — emphasized (primary fill treatment) */}
          <motion.a
            href={telHref}
            data-wf-tel="phone"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
            whileHover={{ y: -2 }}
            className="group relative overflow-hidden rounded-3xl p-6 shadow-lg sm:p-7"
            style={{
              backgroundColor: bgIsLight ? primaryColor : accentColor,
              color: "#ffffff",
            }}
          >
            <div className="flex items-start gap-4">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                style={{ backgroundColor: "rgba(255,255,255,0.15)" }}
              >
                <Phone color="#ffffff" className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p
                  className="text-xs font-semibold uppercase tracking-wider opacity-80"
                  data-wf-path="phoneCardLabel"
                >
                  {phoneCardLabel}
                </p>
                <p className="mt-1 text-2xl font-bold sm:text-3xl" data-wf-path="phone">
                  {phone}
                </p>
                <p className="mt-2 text-sm opacity-85" data-wf-path="availabilityLabel">
                  {availabilityLabel}
                </p>
              </div>
            </div>
          </motion.a>

          {/* Services / license card — tinted neutral (differentiator: color-mix panel) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.2 }}
            className="rounded-3xl border p-6 sm:p-7"
            style={{ backgroundColor: cardBg, borderColor }}
          >
            <div className="flex items-start gap-3">
              <ShieldCheck color={accentColor} className="mt-0.5 h-5 w-5 shrink-0" />
              <div className="min-w-0 flex-1">
                <p
                  className="text-sm font-semibold"
                  style={{ color: textPrimary }}
                  data-wf-path="licenseLabel"
                >
                  {licenseLabel}
                </p>
                <p
                  className="mt-1 text-sm leading-relaxed"
                  style={{ color: textSecondary }}
                  data-wf-path="servicesLabel"
                >
                  {servicesLabel}
                </p>
              </div>
            </div>

            <div
              className="my-5 h-px w-full"
              style={{ backgroundColor: dividerColor }}
              aria-hidden
            />

            <div className="flex items-start gap-3">
              <Clock color={accentColor} className="mt-0.5 h-5 w-5 shrink-0" />
              <div className="min-w-0 flex-1">
                <p
                  className="text-sm font-semibold"
                  style={{ color: textPrimary }}
                  data-wf-path="experienceLabel"
                >
                  {experienceLabel}
                </p>
                <p
                  className="mt-1 text-sm leading-relaxed"
                  style={{ color: textMuted }}
                  data-wf-path="heritageCaption"
                >
                  {heritageCaption}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Footer byline card (smallest, differentiated by size — Rule 19) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.3 }}
            className="flex items-center justify-between gap-4 rounded-2xl border px-5 py-4"
            style={{
              backgroundColor: `color-mix(in srgb, ${sectionBg} 92%, ${accentColor})`,
              borderColor,
            }}
          >
            <div className="min-w-0 flex-1">
              <p
                className="truncate text-sm font-semibold"
                style={{ color: textPrimary }}
                data-wf-path="locationByline"
              >
                {locationByline}
              </p>
              <p
                className="mt-0.5 truncate text-xs"
                style={{ color: textMuted }}
                data-wf-path="serviceAreaLabel"
              >
                {serviceAreaLabel}
              </p>
            </div>
            {logoUrl && (
              <img
                src={logoUrl}
                alt="JLR Plumbing"
                data-wf-image="logoUrl"
                className="h-10 w-auto shrink-0 object-contain"
              />
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export const imageSlots = { type: "none" } as const;