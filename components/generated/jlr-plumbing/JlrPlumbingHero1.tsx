"use client";

import type { ArchitectHeroProps } from "@/components/blocks/architectProps";
import { motion } from "framer-motion";
import Link from "next/link";
import { Phone, Flame, ShieldCheck, Clock, Wrench } from "lucide-react";

type JlrPlumbingHero1Props = ArchitectHeroProps & {
  features?: string[];
  logoUrl?: string;
  bgImageUrl?: string;
  backgroundImageUrl?: string;
  backgroundVideoUrl?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function JlrPlumbingHero1({
  headline = "Spokane's Water Heater Specialists for Over 20 Years",
  heading,
  subheadline = "Expert installation, replacement, and repair of tank and tankless water heaters throughout Spokane, Spokane Valley, and surrounding communities.",
  subheading,
  eyebrow,
  ctaText = "Get Same-Day Installation",
  ctaHref,
  ctaLink,
  secondaryCtaText = "View Services",
  secondaryCtaHref,
  secondaryCtaLink,
  reassuranceCaption,
  phoneCardLabel,
  availabilityLabel,
  heritageCaption,
  trustBadges = [
    "Master Journeyman Plumber",
    "Same-Day Installation Available",
    "30+ Years Experience",
  ],
  features = [
    "50-gallon units starting at $1,995",
    "Licensed & insured",
    "Transparent pricing",
  ],
  locationByline,
  servingSinceLabel,
  experienceLabel,
  serviceAreaLabel,
  serviceChips,
  phone = "509-472-5655",
  imageUrl,
  imageAlt = "JLR Plumbing water heater installation in Spokane",
  bgImageUrl,
  backgroundImageUrl,
  backgroundVideoUrl,
  logoUrl,
  primaryColor = "#154688",
  backgroundColor = "#ffffff",
  accentColor = "#045cb4",
  sectionBackground = "#0a1419",
}: JlrPlumbingHero1Props) {
  const displayHeadline = headline ?? heading;
  const displaySubheadline = subheadline ?? subheading;
  const primaryHref = ctaHref ?? ctaLink ?? (phone ? `tel:${phone.replace(/\D/g, "")}` : "#");
  const secondaryHref = secondaryCtaHref ?? secondaryCtaLink ?? "#";
  const displayImage = imageUrl || bgImageUrl || backgroundImageUrl;
  const telHref = phone ? `tel:${phone.replace(/\D/g, "")}` : undefined;

  const badges = (trustBadges && trustBadges.length > 0 ? trustBadges : []).filter(Boolean);
  const chipList = (serviceChips && serviceChips.length > 0
    ? serviceChips
    : ["Water Heaters", "Tankless", "Commercial Plumbing", "Water Filtration"]
  ).filter(Boolean);
  const featureList = (features || []).filter(Boolean);

  const featureIcons = [Flame, ShieldCheck, Wrench];

  const panelBg = `color-mix(in srgb, ${sectionBackground} 78%, ${primaryColor})`;
  const cardBg = `color-mix(in srgb, ${sectionBackground} 85%, ${primaryColor})`;
  const chipBg = `color-mix(in srgb, ${sectionBackground} 82%, ${accentColor})`;
  const dividerColor = `${accentColor}55`;

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: sectionBackground }}
    >
      {/* Decorative brand grid (no hardcoded dark hex) */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          backgroundImage: `linear-gradient(${accentColor}12 1px, transparent 1px), linear-gradient(90deg, ${accentColor}12 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          maskImage: `radial-gradient(ellipse at 30% 20%, ${primaryColor} 40%, transparent 75%)`,
          WebkitMaskImage: `radial-gradient(ellipse at 30% 20%, ${primaryColor} 40%, transparent 75%)`,
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14 lg:pt-16">
        {/* Top bar: logo + phone */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {logoUrl ? (
              <img
                src={logoUrl}
                data-wf-image="logoUrl"
                alt="JLR Plumbing"
                className="h-11 w-auto md:h-12"
              />
            ) : (
              <span
                className="text-lg font-bold tracking-tight text-white"
                data-wf-path="locationByline"
              >
                {locationByline ?? "JLR Plumbing · Spokane"}
              </span>
            )}
          </div>

          {telHref && (
            <Link
              href={telHref}
              data-wf-tel="phone"
              className="group inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-sm font-semibold text-white transition-all hover:scale-[1.02]"
              style={{
                borderColor: `${accentColor}66`,
                backgroundColor: `color-mix(in srgb, ${sectionBackground} 80%, ${accentColor})`,
              }}
            >
              <Phone color={accentColor} className="h-4 w-4" />
              <span data-wf-path="phone">{phone}</span>
            </Link>
          )}
        </div>

        {/* Asymmetric grid: LEFT text (7 cols) | RIGHT image + panel (5 cols) */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* LEFT column — left-aligned text (Rule 20: asymmetric grid) */}
          <div className="lg:col-span-7">
            {eyebrow && (
              <motion.p
                className="text-xs font-bold uppercase tracking-[0.2em]"
                style={{ color: accentColor }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                data-wf-path="eyebrow"
              >
                {eyebrow}
              </motion.p>
            )}

            {servingSinceLabel && (
              <motion.p
                className="mt-1 text-sm font-semibold uppercase tracking-widest"
                style={{ color: accentColor }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                data-wf-path="servingSinceLabel"
              >
                {servingSinceLabel}
              </motion.p>
            )}

            <motion.h1
              className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-white md:text-5xl lg:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
              data-wf-path="headline"
            >
              {displayHeadline}
            </motion.h1>

            {displaySubheadline && (
              <motion.p
                className="mt-5 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
                data-wf-path="subheadline"
              >
                {displaySubheadline}
              </motion.p>
            )}

            {/* Feature bullets — differentiated cards (Rule 19: emphasis + accent variation) */}
            {featureList.length > 0 && (
              <motion.ul
                className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22, ease: EASE }}
              >
                {featureList.map((feat, i) => {
                  const Icon = featureIcons[i % featureIcons.length];
                  const isEmphasis = i === 0;
                  return (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 rounded-xl border px-4 py-3.5"
                      style={{
                        backgroundColor: isEmphasis
                          ? `color-mix(in srgb, ${sectionBackground} 72%, ${primaryColor})`
                          : cardBg,
                        borderColor: isEmphasis
                          ? `${accentColor}66`
                          : `${accentColor}2e`,
                      }}
                    >
                      <Icon
                        color={isEmphasis ? accentColor : "#ffffff"}
                        className="mt-0.5 h-4 w-4 shrink-0"
                      />
                      <span
                        className="text-sm font-medium leading-snug text-white"
                        data-wf-path={`features.${i}`}
                      >
                        {feat}
                      </span>
                    </li>
                  );
                })}
              </motion.ul>
            )}

            {/* CTAs */}
            <motion.div
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: EASE }}
            >
              <Link
                href={primaryHref}
                data-wf-href="ctaHref"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-base font-bold text-white shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98] md:text-lg"
                style={{
                  backgroundColor: accentColor,
                  boxShadow: `0 10px 30px -12px ${accentColor}80`,
                }}
              >
                <Phone color="#ffffff" className="h-5 w-5" />
                <span data-wf-path="ctaText">{ctaText}</span>
              </Link>

              <Link
                href={secondaryHref}
                data-wf-href="secondaryCtaHref"
                className="inline-flex items-center justify-center rounded-xl border-2 px-7 py-4 text-base font-bold text-white transition-all hover:scale-[1.02] active:scale-[0.98] md:text-lg"
                style={{
                  borderColor: `${accentColor}80`,
                  backgroundColor: `color-mix(in srgb, ${sectionBackground} 80%, ${primaryColor})`,
                }}
              >
                <span data-wf-path="secondaryCtaText">{secondaryCtaText}</span>
              </Link>
            </motion.div>

            {reassuranceCaption && (
              <motion.p
                className="mt-5 text-sm text-white/70"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.36, ease: EASE }}
                data-wf-path="reassuranceCaption"
              >
                {reassuranceCaption}
              </motion.p>
            )}

            {/* Trust badges strip */}
            {badges.length > 0 && (
              <motion.div
                className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4, ease: EASE }}
              >
                {badges.map((badge, i) => (
                  <div key={i} className="flex items-center gap-2">
                    {i > 0 && (
                      <span
                        className="h-4 w-px"
                        aria-hidden
                        style={{ backgroundColor: dividerColor }}
                      />
                    )}
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-white/85">
                      <ShieldCheck color={accentColor} className="h-4 w-4" />
                      <span data-wf-path={`trustBadges.${i}`}>{badge}</span>
                    </span>
                  </div>
                ))}
              </motion.div>
            )}
          </div>

          {/* RIGHT column — image + floating info panels */}
          <div className="relative lg:col-span-5">
            <motion.div
              className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border shadow-2xl lg:aspect-[3/4]"
              style={{
                borderColor: `${accentColor}40`,
                backgroundColor: cardBg,
              }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
            >
              {displayImage && (
                <img
                  src={displayImage}
                  data-wf-image="imageUrl"
                  alt={imageAlt}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
              {/* Vignette only (≤ 60% at strongest point — Rule 18) */}
              <div
                className="pointer-events-none absolute inset-0"
                aria-hidden
                style={{
                  background: `linear-gradient(to top, ${sectionBackground}99 0%, transparent 45%, transparent 100%)`,
                }}
              />

              {/* Floating: experience / serving-since */}
              {(experienceLabel || servingSinceLabel) && (
                <div
                  className="absolute left-4 top-4 rounded-2xl border px-4 py-3 shadow-lg"
                  style={{
                    backgroundColor: panelBg,
                    borderColor: `${accentColor}55`,
                  }}
                >
                  <div className="flex items-center gap-2">
                    <Clock color={accentColor} className="h-4 w-4" />
                    <span
                      className="text-xs font-bold uppercase tracking-widest text-white"
                      data-wf-path="experienceLabel"
                    >
                      {experienceLabel ?? servingSinceLabel}
                    </span>
                  </div>
                </div>
              )}

              {/* Floating: phone card */}
              {telHref && (
                <Link
                  href={telHref}
                  data-wf-tel="phone"
                  className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl border px-4 py-3.5 shadow-xl transition-all hover:scale-[1.01]"
                  style={{
                    backgroundColor: panelBg,
                    borderColor: `${accentColor}66`,
                  }}
                >
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: accentColor }}
                  >
                    <Phone color="#ffffff" className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div
                      className="text-[11px] font-semibold uppercase tracking-widest"
                      style={{ color: accentColor }}
                    >
                      <span data-wf-path="phoneCardLabel">
                        {phoneCardLabel ?? "Call our Spokane team"}
                      </span>
                    </div>
                    <div
                      className="mt-0.5 truncate text-lg font-extrabold text-white"
                      data-wf-path="phone"
                    >
                      {phone}
                    </div>
                  </div>
                </Link>
              )}
            </motion.div>

            {/* Availability + service area strip */}
            {(availabilityLabel || serviceAreaLabel) && (
              <motion.div
                className="mt-4 flex flex-col gap-2 rounded-2xl border px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                style={{
                  backgroundColor: cardBg,
                  borderColor: `${accentColor}30`,
                }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35, ease: EASE }}
              >
                {availabilityLabel && (
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-block h-2 w-2 rounded-full"
                      style={{ backgroundColor: accentColor }}
                      aria-hidden
                    />
                    <span
                      className="text-sm font-semibold text-white"
                      data-wf-path="availabilityLabel"
                    >
                      {availabilityLabel}
                    </span>
                  </div>
                )}
                {serviceAreaLabel && (
                  <span
                    className="text-sm text-white/75"
                    data-wf-path="serviceAreaLabel"
                  >
                    {serviceAreaLabel}
                  </span>
                )}
              </motion.div>
            )}
          </div>
        </div>

        {/* Service chips row — right-aligned rhythm break (Rule 20: mixed rhythm) */}
        {chipList.length > 0 && (
          <motion.div
            className="mt-12 flex flex-wrap items-center justify-start gap-2 lg:justify-end"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45, ease: EASE }}
          >
            <span
              className="mr-2 text-xs font-bold uppercase tracking-widest"
              style={{ color: accentColor }}
            >
              Water Heater Services
            </span>
            {chipList.map((chip, i) => (
              <span
                key={i}
                className="rounded-full border px-3.5 py-1.5 text-xs font-semibold text-white"
                style={{
                  backgroundColor: chipBg,
                  borderColor: `${accentColor}40`,
                }}
                data-wf-path={`serviceChips.${i}`}
              >
                {chip}
              </span>
            ))}
          </motion.div>
        )}

        {heritageCaption && (
          <p
            className="mt-8 text-center text-sm text-white/60 lg:text-right"
            data-wf-path="heritageCaption"
          >
            {heritageCaption}
          </p>
        )}
      </div>
    </section>
  );
}

export const imageSlots = {
  type: "single",
  field: "imageUrl",
  field_aliases: ["imageUrl", "bgImageUrl", "backgroundImageUrl"],
};