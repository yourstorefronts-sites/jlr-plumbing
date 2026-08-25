"use client";

import type { ArchitectCtaProps } from "@/components/blocks/architectProps";
import { motion } from "framer-motion";
import { Phone, Clock, Wrench, ShieldCheck, Flame } from "lucide-react";
import { isLight } from "@/lib/colorUtils";

type JlrPlumbingCta6Props = ArchitectCtaProps & {
  urgency?: boolean;
  logoUrl?: string;
  backgroundImageUrl?: string;
  ctaLink?: string;
  secondaryCTA?: string;
  buttonText?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function JlrPlumbingCta6({
  headline = "Need a Water Heater Installed or Replaced Today?",
  heading,
  subheadline,
  ctaText = "Same-day installation available throughout Spokane",
  buttonText = "Get Free Quote",
  ctaHref,
  ctaLink,
  secondaryCtaText,
  secondaryCTA,
  secondaryCtaHref,
  reassuranceCaption = "Master journeyman plumber · Transparent, affordable pricing",
  phoneCardLabel = "Talk to a Spokane plumber now",
  availabilityLabel = "Same-day service available",
  heritageCaption = "Family-owned in Spokane since 2004",
  servicesLabel = "Water Heaters · Tankless · Filtration · Commercial",
  urgencyLabel = "Water heater emergency? We can be onsite today.",
  licenseLabel = "Licensed · Bonded · Insured",
  locationByline = "JLR Plumbing · Spokane, WA",
  servingSinceLabel,
  experienceLabel = "30+ years of plumbing experience",
  serviceAreaLabel = "Serving greater Spokane",
  phone = "509-472-5655",
  phoneTelHref,
  imageAlt = "JLR Plumbing water heater installation in Spokane",
  primaryColor = "#154688",
  backgroundColor = "#ffffff",
  accentColor = "#045cb4",
  sectionBackground,
  urgency = true,
  logoUrl,
  backgroundImageUrl,
  imageUrl,
}: JlrPlumbingCta6Props & { imageUrl?: string }) {
  const sectionBg = sectionBackground ?? backgroundColor ?? "#045cb4";
  const bgIsLight = isLight(sectionBg);

  const resolvedHeadline = headline ?? heading;
  const resolvedCtaHref = ctaHref ?? ctaLink ?? "/contact";
  const resolvedSecondary = secondaryCtaText ?? secondaryCTA ?? phone;
  const resolvedImage = imageUrl ?? backgroundImageUrl;

  const telDigits = (phone ?? "").replace(/[^0-9]/g, "");
  const telHref = telDigits ? `tel:${telDigits}` : phoneTelHref ?? undefined;

  const textPrimary = bgIsLight ? "text-zinc-900" : "text-white";
  const textSecondary = bgIsLight ? "text-zinc-700" : "text-white/80";
  const textMuted = bgIsLight ? "text-zinc-500" : "text-white/60";

  const panelBg = `color-mix(in srgb, ${sectionBg} 80%, ${primaryColor})`;
  const cardBg = `color-mix(in srgb, ${sectionBg} 88%, ${primaryColor})`;
  const insetBg = `color-mix(in srgb, ${sectionBg} 92%, ${accentColor})`;
  const borderCol = `color-mix(in srgb, ${sectionBg} 70%, ${primaryColor})`;
  const dividerCol = `${accentColor}55`;

  const buttonBg = bgIsLight ? primaryColor : accentColor;

  return (
    <section
      className="relative w-full overflow-hidden px-4 py-16 md:px-8 md:py-24"
      style={{ backgroundColor: sectionBg }}
    >
      {/* Subtle brand grid pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(${primaryColor}12 1px, transparent 1px), linear-gradient(90deg, ${primaryColor}12 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          maskImage: `linear-gradient(180deg, ${primaryColor} 0%, transparent 90%)`,
          WebkitMaskImage: `linear-gradient(180deg, ${primaryColor} 0%, transparent 90%)`,
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <div
          className="grid overflow-hidden rounded-3xl border shadow-2xl md:grid-cols-5"
          style={{
            backgroundColor: panelBg,
            borderColor: borderCol,
          }}
        >
          {/* LEFT — Copy + CTAs (3 cols, left-aligned) */}
          <div className="relative flex flex-col justify-between gap-8 p-8 md:col-span-3 md:p-12">
            {urgency && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, ease: EASE }}
                className="inline-flex items-center gap-2 self-start rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-wide"
                style={{
                  backgroundColor: `color-mix(in srgb, ${sectionBg} 78%, #f21616)`,
                  borderColor: `#f2161680`,
                  color: bgIsLight ? "#a30f0f" : "#ffdede",
                }}
              >
                <Flame className="h-3.5 w-3.5" color={bgIsLight ? "#a30f0f" : "#ffdede"} />
                <span data-wf-path="urgencyLabel">{urgencyLabel}</span>
              </motion.div>
            )}

            <div className="flex flex-col gap-5">
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, ease: EASE }}
                className={`text-xs font-semibold uppercase tracking-[0.18em] ${textMuted}`}
                data-wf-path="locationByline"
              >
                {locationByline}
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, ease: EASE }}
                className={`font-sans text-3xl font-semibold leading-tight tracking-tight ${textPrimary} md:text-4xl lg:text-5xl`}
                data-wf-path="headline"
              >
                {resolvedHeadline}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
                className={`max-w-xl text-base leading-relaxed ${textSecondary} md:text-lg`}
                data-wf-path="ctaText"
              >
                {ctaText}
              </motion.p>

              {subheadline && (
                <p className={`max-w-xl text-sm ${textMuted}`} data-wf-path="subheadline">
                  {subheadline}
                </p>
              )}
            </div>

            {/* CTA row — trailing-edge on desktop */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
              className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <a
                href={resolvedCtaHref}
                data-wf-href="ctaHref"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                style={{ backgroundColor: buttonBg }}
              >
                <Wrench className="h-4 w-4" color="#ffffff" />
                <span data-wf-path="buttonText">{buttonText}</span>
              </a>

              {telHref && (
                <a
                  href={telHref}
                  data-wf-tel="phone"
                  className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-base font-semibold transition-colors ${textPrimary}`}
                  style={{
                    borderColor: dividerCol,
                    backgroundColor: `color-mix(in srgb, ${sectionBg} 85%, ${accentColor})`,
                  }}
                >
                  <Phone className="h-4 w-4" color={bgIsLight ? primaryColor : "#ffffff"} />
                  <span data-wf-path="phone">{resolvedSecondary}</span>
                </a>
              )}
            </motion.div>

            {/* Reassurance strip */}
            <div
              className="flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between"
              style={{ borderColor: dividerCol }}
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0" color={accentColor} />
                <span className={`text-sm ${textSecondary}`} data-wf-path="reassuranceCaption">
                  {reassuranceCaption}
                </span>
              </div>
              <span className={`text-xs uppercase tracking-wider ${textMuted}`} data-wf-path="licenseLabel">
                {licenseLabel}
              </span>
            </div>
          </div>

          {/* RIGHT — Image + info cards (2 cols) */}
          <div
            className="relative flex flex-col gap-4 p-6 md:col-span-2 md:p-8"
            style={{ backgroundColor: cardBg }}
          >
            {resolvedImage && (
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={resolvedImage}
                  alt={imageAlt}
                  data-wf-image="imageUrl"
                  className="h-56 w-full object-cover md:h-64"
                />
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-24"
                  style={{
                    background: `linear-gradient(to top, ${primaryColor}99, transparent)`,
                  }}
                />
                {logoUrl && (
                  <img
                    src={logoUrl}
                    alt="JLR Plumbing logo"
                    data-wf-image="logoUrl"
                    className="absolute bottom-3 left-3 h-10 w-auto rounded bg-white/95 p-1.5 shadow"
                  />
                )}
              </div>
            )}

            {/* Availability card */}
            <div
              className="flex items-start gap-3 rounded-2xl border p-4"
              style={{ backgroundColor: insetBg, borderColor: borderCol }}
            >
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                style={{ backgroundColor: primaryColor }}
              >
                <Clock className="h-4 w-4" color="#ffffff" />
              </div>
              <div className="flex flex-col">
                <span className={`text-sm font-semibold ${textPrimary}`} data-wf-path="availabilityLabel">
                  {availabilityLabel}
                </span>
                <span className={`text-xs ${textMuted}`} data-wf-path="serviceAreaLabel">
                  {serviceAreaLabel}
                </span>
              </div>
            </div>

            {/* Experience card */}
            <div
              className="flex items-start gap-3 rounded-2xl border p-4"
              style={{ backgroundColor: insetBg, borderColor: borderCol }}
            >
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                style={{ backgroundColor: accentColor }}
              >
                <Wrench className="h-4 w-4" color="#ffffff" />
              </div>
              <div className="flex flex-col">
                <span className={`text-sm font-semibold ${textPrimary}`} data-wf-path="experienceLabel">
                  {experienceLabel}
                </span>
                <span className={`text-xs ${textMuted}`} data-wf-path="heritageCaption">
                  {heritageCaption}
                </span>
              </div>
            </div>

            {/* Services strip */}
            <div
              className="rounded-2xl border p-4"
              style={{ backgroundColor: insetBg, borderColor: borderCol }}
            >
              <span className={`block text-xs font-semibold uppercase tracking-wider ${textMuted}`}>
                What we do
              </span>
              <span className={`mt-1 block text-sm ${textPrimary}`} data-wf-path="servicesLabel">
                {servicesLabel}
              </span>
            </div>

            {telHref && (
              <div
                className="mt-auto flex items-center justify-between rounded-2xl border p-4"
                style={{ backgroundColor: insetBg, borderColor: borderCol }}
              >
                <span className={`text-xs uppercase tracking-wider ${textMuted}`} data-wf-path="phoneCardLabel">
                  {phoneCardLabel}
                </span>
                <a
                  href={telHref}
                  data-wf-tel="phone"
                  className={`text-sm font-semibold ${textPrimary}`}
                >
                  <span data-wf-path="phone">{phone}</span>
                </a>
              </div>
            )}
          </div>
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