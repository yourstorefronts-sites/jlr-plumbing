"use client";

import type { ArchitectHeroProps } from "@/components/blocks/architectProps";
import { motion } from "framer-motion";
import Link from "next/link";
import { Droplets, ShieldCheck, Wrench, CheckCircle2, Phone } from "lucide-react";
import { isLight } from "@/lib/colorUtils";

type JlrPlumbingHero4Props = ArchitectHeroProps & {
  featureBullets?: string[];
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function JlrPlumbingHero4({
  eyebrow = "Why Choose JLR Plumbing",
  headline,
  heading,
  subheadline,
  subheading,
  body,
  ctaText = "Schedule Installation",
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
  imageAlt = "Water filtration and softener installation by JLR Plumbing in Spokane",
  primaryColor = "#154688",
  backgroundColor = "#ffffff",
  accentColor = "#045cb4",
  sectionBackground = "#262626",
  featureBullets,
}: JlrPlumbingHero4Props) {
  const sectionBg = sectionBackground || backgroundColor;
  const bgIsLight = isLight(sectionBg);

  const textPrimary = bgIsLight ? "#0a0a0a" : "#ffffff";
  const textSecondary = bgIsLight ? "#3f3f46" : "rgba(255,255,255,0.78)";
  const textMuted = bgIsLight ? "#52525b" : "rgba(255,255,255,0.62)";

  const displayHeadline = headline ?? heading ?? "Expert Water Treatment Solutions";
  const displaySubheadline = subheadline ?? subheading ?? body;
  const primaryHref = ctaHref ?? ctaLink ?? "/contact";
  const primaryHrefField = ctaHref ? "ctaHref" : "ctaLink";

  const bullets: string[] =
    (featureBullets && featureBullets.length > 0 ? featureBullets : trustBadges) || [];

  const cardBg = `color-mix(in srgb, ${sectionBg} 88%, ${primaryColor})`;
  const cardBgEmphasis = `color-mix(in srgb, ${sectionBg} 72%, ${primaryColor})`;
  const dividerColor = `color-mix(in srgb, ${primaryColor} 30%, transparent)`;
  const chipBg = `color-mix(in srgb, ${sectionBg} 82%, ${accentColor})`;

  const telHref = phone ? `tel:${phone.replace(/\D/g, "")}` : undefined;

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: sectionBg }}
    >
      {/* Subtle decorative grid — brand-derived, no hardcoded darks */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          backgroundImage: `linear-gradient(to right, ${accentColor}12 1px, transparent 1px), linear-gradient(to bottom, ${accentColor}12 1px, transparent 1px)`,
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-6 py-16 md:px-10 md:py-24 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 lg:items-center">
          {/* LEFT: text column, LEFT-aligned (asymmetric grid — Rule 20) */}
          <div className="lg:col-span-6 xl:col-span-7">
            {eyebrow && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, ease: EASE }}
                className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5"
                style={{
                  borderColor: `${accentColor}55`,
                  backgroundColor: `color-mix(in srgb, ${sectionBg} 84%, ${accentColor})`,
                }}
              >
                <Droplets color={accentColor} className="h-3.5 w-3.5" />
                <span
                  data-wf-path="eyebrow"
                  className="text-xs font-semibold uppercase tracking-[0.15em]"
                  style={{ color: bgIsLight ? accentColor : "#ffffff" }}
                >
                  {eyebrow}
                </span>
              </motion.div>
            )}

            <motion.h1
              data-wf-path="headline"
              className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl lg:text-6xl"
              style={{ color: textPrimary }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            >
              {displayHeadline}
            </motion.h1>

            {displaySubheadline && (
              <motion.p
                data-wf-path="subheadline"
                className="mt-5 max-w-xl text-lg leading-relaxed md:text-xl"
                style={{ color: textSecondary }}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
              >
                {displaySubheadline}
              </motion.p>
            )}

            {/* Feature bullets — varied size (first card wider, Rule 19) */}
            {bullets.length > 0 && (
              <motion.ul
                className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: 0.22, ease: EASE }}
              >
                {bullets.map((b, i) => (
                  <li
                    key={i}
                    className={`flex items-start gap-3 rounded-xl border px-4 py-3 ${
                      i === 0 ? "sm:col-span-2" : ""
                    }`}
                    style={{
                      borderColor: `${primaryColor}22`,
                      backgroundColor: i === 0 ? cardBgEmphasis : cardBg,
                    }}
                  >
                    <CheckCircle2
                      color={accentColor}
                      className="mt-0.5 h-5 w-5 flex-shrink-0"
                    />
                    <span
                      data-wf-path={`featureBullets.${i}`}
                      className="text-sm font-medium leading-snug"
                      style={{ color: textPrimary }}
                    >
                      {b}
                    </span>
                  </li>
                ))}
              </motion.ul>
            )}

            {/* Service chips */}
            {serviceChips.length > 0 && (
              <motion.div
                className="mt-6 flex flex-wrap gap-2"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: 0.28, ease: EASE }}
              >
                {serviceChips.map((chip, i) => (
                  <span
                    key={i}
                    data-wf-path={`serviceChips.${i}`}
                    className="rounded-full border px-3 py-1 text-xs font-semibold"
                    style={{
                      borderColor: `${accentColor}44`,
                      backgroundColor: chipBg,
                      color: bgIsLight ? accentColor : "#ffffff",
                    }}
                  >
                    {chip}
                  </span>
                ))}
              </motion.div>
            )}

            {/* CTAs — trailing edge action, primary + secondary */}
            <motion.div
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: 0.34, ease: EASE }}
            >
              <Link
                href={primaryHref}
                data-wf-href={primaryHrefField}
                className="inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-base font-bold tracking-tight shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  backgroundColor: accentColor,
                  color: isLight(accentColor) ? "#0a0a0a" : "#ffffff",
                  boxShadow: `0 12px 40px -12px ${accentColor}80`,
                }}
              >
                <Wrench className="h-4 w-4" color={isLight(accentColor) ? "#0a0a0a" : "#ffffff"} />
                <span data-wf-path="ctaText">{ctaText}</span>
              </Link>

              {telHref && phone && (
                <a
                  href={telHref}
                  data-wf-tel="phone"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 px-6 py-4 text-base font-semibold transition-all hover:scale-[1.02]"
                  style={{
                    borderColor: `${primaryColor}66`,
                    color: textPrimary,
                    backgroundColor: `color-mix(in srgb, ${sectionBg} 90%, ${primaryColor})`,
                  }}
                >
                  <Phone className="h-4 w-4" color={accentColor} />
                  <span data-wf-path="phone">{phone}</span>
                </a>
              )}

              {secondaryCtaText && secondaryCtaHref && !phone && (
                <Link
                  href={secondaryCtaHref}
                  data-wf-href="secondaryCtaHref"
                  className="inline-flex items-center justify-center rounded-xl border-2 px-6 py-4 text-base font-semibold transition-all hover:scale-[1.02]"
                  style={{
                    borderColor: `${primaryColor}66`,
                    color: textPrimary,
                  }}
                >
                  <span data-wf-path="secondaryCtaText">{secondaryCtaText}</span>
                </Link>
              )}
            </motion.div>

            {reassuranceCaption && (
              <motion.p
                data-wf-path="reassuranceCaption"
                className="mt-5 text-sm"
                style={{ color: textMuted }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4, ease: EASE }}
              >
                {reassuranceCaption}
              </motion.p>
            )}
          </div>

          {/* RIGHT: image + floating credential card */}
          <motion.div
            className="relative lg:col-span-6 xl:col-span-5"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
          >
            <div
              className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-2xl"
              style={{
                boxShadow: `0 30px 80px -30px ${primaryColor}80`,
              }}
            >
              <img
                src={imageUrl}
                data-wf-image="imageUrl"
                alt={imageAlt}
                className="absolute inset-0 h-full w-full object-cover"
              />
              {/* Vignette (single stop, ≤ 60%) */}
              <div
                className="absolute inset-0"
                aria-hidden
                style={{
                  background: `linear-gradient(180deg, transparent 40%, color-mix(in srgb, ${primaryColor} 55%, transparent) 100%)`,
                }}
              />
            </div>

            {/* Floating credential card */}
            {(experienceLabel || servingSinceLabel || heritageCaption) && (
              <motion.div
                className="absolute -bottom-6 -left-4 max-w-[280px] rounded-2xl border p-5 shadow-xl sm:-left-8 sm:-bottom-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.4, ease: EASE }}
                style={{
                  borderColor: `${primaryColor}22`,
                  backgroundColor: `color-mix(in srgb, ${sectionBg} 78%, ${primaryColor})`,
                  backdropFilter: "none",
                }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: accentColor }}
                  >
                    <ShieldCheck
                      className="h-5 w-5"
                      color={isLight(accentColor) ? "#0a0a0a" : "#ffffff"}
                    />
                  </div>
                  <div className="min-w-0">
                    {experienceLabel && (
                      <p
                        data-wf-path="experienceLabel"
                        className="text-sm font-bold leading-tight"
                        style={{ color: textPrimary }}
                      >
                        {experienceLabel}
                      </p>
                    )}
                    {servingSinceLabel && (
                      <p
                        data-wf-path="servingSinceLabel"
                        className="mt-1 text-xs font-medium"
                        style={{ color: textSecondary }}
                      >
                        {servingSinceLabel}
                      </p>
                    )}
                    {heritageCaption && !servingSinceLabel && (
                      <p
                        data-wf-path="heritageCaption"
                        className="mt-1 text-xs font-medium"
                        style={{ color: textSecondary }}
                      >
                        {heritageCaption}
                      </p>
                    )}
                    <div
                      className="mt-3 h-px w-full"
                      style={{ backgroundColor: dividerColor }}
                      aria-hidden
                    />
                    {locationByline && (
                      <p
                        data-wf-path="locationByline"
                        className="mt-3 text-xs font-semibold"
                        style={{ color: bgIsLight ? accentColor : "#ffffff" }}
                      >
                        {locationByline}
                      </p>
                    )}
                    {!locationByline && serviceAreaLabel && (
                      <p
                        data-wf-path="serviceAreaLabel"
                        className="mt-3 text-xs font-semibold"
                        style={{ color: bgIsLight ? accentColor : "#ffffff" }}
                      >
                        {serviceAreaLabel}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Top-right availability pill */}
            {availabilityLabel && (
              <motion.div
                className="absolute -top-3 right-4 sm:-top-4 sm:right-6"
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: 0.5, ease: EASE }}
              >
                <div
                  className="rounded-full px-4 py-2 text-xs font-bold shadow-lg"
                  style={{
                    backgroundColor: primaryColor,
                    color: isLight(primaryColor) ? "#0a0a0a" : "#ffffff",
                    boxShadow: `0 10px 30px -10px ${primaryColor}aa`,
                  }}
                >
                  <span data-wf-path="availabilityLabel">{availabilityLabel}</span>
                </div>
              </motion.div>
            )}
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