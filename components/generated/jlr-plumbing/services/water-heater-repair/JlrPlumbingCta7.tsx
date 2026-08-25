"use client";

import type { ArchitectCtaProps } from "@/components/blocks/architectProps";
import { motion } from "framer-motion";
import { Phone, Clock, Wrench, ShieldCheck } from "lucide-react";
import { isLight } from "@/lib/colorUtils";

type JlrPlumbingCta7Props = ArchitectCtaProps & {
  buttonText?: string;
  secondaryCTA?: string;
  ctaLink?: string;
  imageUrl?: string;
  backgroundImageUrl?: string;
  logoUrl?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function JlrPlumbingCta7({
  sectionBackground,
  backgroundColor = "#ffffff",
  primaryColor = "#154688",
  accentColor = "#045cb4",
  headline,
  heading,
  subheadline,
  subheading,
  ctaText = "Call 509-472-5655 for fast, reliable repair service throughout Spokane and surrounding communities.",
  buttonText = "Schedule Repair Now",
  secondaryCtaText,
  secondaryCTA = "Call: 509-472-5655",
  ctaHref,
  ctaLink = "/contact",
  secondaryCtaHref,
  reassuranceCaption = "Master journeyman plumber · 30+ years of experience · Same-day service available",
  phoneCardLabel = "Talk to a Spokane plumber now",
  availabilityLabel = "Same-day water heater repair",
  heritageCaption = "Serving Spokane homes and businesses for over 20 years",
  servicesLabel = "Water Heaters · Tankless · Repair · Replacement",
  urgencyLabel = "No hot water? We can help today.",
  licenseLabel = "Licensed · Insured · Small business, low overhead",
  locationByline,
  servingSinceLabel = "Family-owned in Spokane since 2003",
  experienceLabel = "30+ years of plumbing experience",
  serviceAreaLabel = "Spokane & surrounding communities",
  phone = "509-472-5655",
  phoneTelHref: _phoneTelHref,
  imageUrl,
  backgroundImageUrl,
  imageAlt = "JLR Plumbing water heater repair technician in Spokane",
  logoUrl,
}: JlrPlumbingCta7Props) {
  const sectionBg = sectionBackground ?? backgroundColor ?? "#ffffff";
  const bgIsLight = isLight(sectionBg);

  const resolvedHeadline = headline ?? heading ?? "Need Your Water Heater Repaired Today?";
  const resolvedSubheadline = subheadline ?? subheading ?? ctaText;
  const resolvedCtaHref = ctaHref ?? ctaLink ?? "/contact";
  const resolvedSecondaryLabel = secondaryCtaText ?? secondaryCTA ?? `Call: ${phone}`;

  // Build tel: href from phone at render time
  const telHref = `tel:${(phone ?? "").replace(/[^\d+]/g, "")}`;

  const textPrimary = bgIsLight ? "#0a0a0a" : "#ffffff";
  const textSecondary = bgIsLight
    ? `color-mix(in srgb, ${sectionBg} 30%, #0a0a0a)`
    : `color-mix(in srgb, ${sectionBg} 30%, #ffffff)`;

  // Visible-surface colors derive from sectionBg (Rule 21)
  const cardBg = `color-mix(in srgb, ${sectionBg} 82%, ${primaryColor})`;
  const accentCardBg = `color-mix(in srgb, ${sectionBg} 74%, ${accentColor})`;
  const softDivider = `color-mix(in srgb, ${primaryColor} 20%, transparent)`;
  const cardBorder = `color-mix(in srgb, ${primaryColor} 25%, transparent)`;

  const heroImage = imageUrl ?? backgroundImageUrl;
  const primaryBtnBg = bgIsLight ? primaryColor : accentColor;

  return (
    <section
      className="relative w-full overflow-hidden px-4 py-20 md:px-8 md:py-28"
      style={{ backgroundColor: sectionBg }}
    >
      {/* Subtle brand grid pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(to right, ${primaryColor}12 1px, transparent 1px), linear-gradient(to bottom, ${primaryColor}12 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          maskImage: `radial-gradient(ellipse at center, ${primaryColor} 40%, transparent 80%)`,
          WebkitMaskImage: `radial-gradient(ellipse at center, ${primaryColor} 40%, transparent 80%)`,
        }}
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* LEFT: Text column — left-aligned (Rule 20: asymmetric grid) */}
        <div className="flex flex-col justify-center lg:col-span-7">
          {logoUrl ? (
            <motion.img
              src={logoUrl}
              alt="JLR Plumbing"
              data-wf-image="logoUrl"
              className="mb-6 h-12 w-auto object-contain"
              style={{ maxWidth: 160 }}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, ease: EASE }}
            />
          ) : null}

          <motion.span
            className="mb-4 inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wider"
            style={{
              backgroundColor: `color-mix(in srgb, ${accentColor} 18%, transparent)`,
              color: bgIsLight ? primaryColor : "#ffffff",
              border: `1px solid ${cardBorder}`,
            }}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <Clock color={bgIsLight ? primaryColor : "#ffffff"} className="h-3.5 w-3.5" />
            <span data-wf-path="urgencyLabel">{urgencyLabel}</span>
          </motion.span>

          <motion.h2
            className="font-sans text-3xl font-semibold leading-tight tracking-tight md:text-4xl lg:text-5xl"
            style={{ color: textPrimary }}
            data-wf-path="headline"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            {resolvedHeadline}
          </motion.h2>

          {resolvedSubheadline ? (
            <motion.p
              className="mt-5 max-w-xl text-base leading-relaxed md:text-lg"
              style={{ color: textSecondary }}
              data-wf-path="subheadline"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            >
              {resolvedSubheadline}
            </motion.p>
          ) : null}

          {/* CTA row */}
          <motion.div
            className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
          >
            <a
              href={resolvedCtaHref}
              data-wf-href="ctaHref"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-base font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
              style={{ backgroundColor: primaryBtnBg }}
            >
              <Wrench color="#ffffff" className="h-4 w-4" />
              <span data-wf-path="buttonText">{buttonText}</span>
            </a>

            <a
              href={telHref}
              data-wf-tel="phone"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-semibold transition-colors focus:outline-none focus-visible:ring-2"
              style={{
                backgroundColor: `color-mix(in srgb, ${sectionBg} 88%, ${accentColor})`,
                color: bgIsLight ? primaryColor : "#ffffff",
                border: `1.5px solid ${cardBorder}`,
              }}
            >
              <Phone color={bgIsLight ? primaryColor : "#ffffff"} className="h-4 w-4" />
              <span data-wf-path="secondaryCtaText">{resolvedSecondaryLabel}</span>
            </a>
          </motion.div>

          {/* Reassurance line */}
          {reassuranceCaption ? (
            <motion.p
              className="mt-6 text-sm"
              style={{ color: textSecondary }}
              data-wf-path="reassuranceCaption"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.25, ease: EASE }}
            >
              {reassuranceCaption}
            </motion.p>
          ) : null}
        </div>

        {/* RIGHT: Visual + info column */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          {heroImage ? (
            <motion.div
              className="relative overflow-hidden rounded-2xl shadow-xl"
              style={{ border: `1px solid ${cardBorder}` }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <img
                src={heroImage}
                alt={imageAlt}
                data-wf-image="imageUrl"
                className="h-64 w-full object-cover md:h-80"
              />
              {/* Vignette overlay — single stop, ≤ 60% (Rule 18) */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `linear-gradient(to top, color-mix(in srgb, ${primaryColor} 55%, transparent) 0%, transparent 55%)`,
                }}
              />
              <div className="absolute bottom-4 left-4 right-4">
                <div
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white"
                  style={{ backgroundColor: `color-mix(in srgb, ${primaryColor} 90%, black)` }}
                >
                  <Clock color="#ffffff" className="h-3.5 w-3.5" />
                  <span data-wf-path="availabilityLabel">{availabilityLabel}</span>
                </div>
              </div>
            </motion.div>
          ) : null}

          {/* Phone card — emphasis card (Rule 19: emphasis variation) */}
          <motion.a
            href={telHref}
            data-wf-tel="phone"
            className="group flex items-center justify-between gap-4 rounded-2xl p-5 transition-transform hover:-translate-y-0.5"
            style={{
              backgroundColor: accentCardBg,
              border: `1px solid ${cardBorder}`,
            }}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
          >
            <div className="flex items-center gap-3">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                style={{ backgroundColor: primaryBtnBg }}
              >
                <Phone color="#ffffff" className="h-5 w-5" />
              </div>
              <div>
                <div
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: textSecondary }}
                >
                  <span data-wf-path="phoneCardLabel">{phoneCardLabel}</span>
                </div>
                <div className="text-lg font-bold" style={{ color: textPrimary }}>
                  <span data-wf-path="phone">{phone}</span>
                </div>
              </div>
            </div>
            <span
              aria-hidden
              className="hidden h-px w-8 sm:block"
              style={{ backgroundColor: softDivider }}
            />
          </motion.a>

          {/* Secondary info card — heritage + services */}
          <motion.div
            className="rounded-2xl p-5"
            style={{
              backgroundColor: cardBg,
              border: `1px solid ${cardBorder}`,
            }}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.18, ease: EASE }}
          >
            <div className="flex items-start gap-3">
              <ShieldCheck
                color={bgIsLight ? primaryColor : "#ffffff"}
                className="mt-0.5 h-5 w-5 shrink-0"
              />
              <div className="flex-1">
                <div className="text-sm font-semibold" style={{ color: textPrimary }}>
                  <span data-wf-path="heritageCaption">{heritageCaption}</span>
                </div>
                <div className="mt-1 text-xs" style={{ color: textSecondary }}>
                  <span data-wf-path="servicesLabel">{servicesLabel}</span>
                </div>
              </div>
            </div>

            <div
              aria-hidden
              className="my-4 h-px w-full"
              style={{ backgroundColor: softDivider }}
            />

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <div
                  className="font-semibold uppercase tracking-wider"
                  style={{ color: textSecondary }}
                >
                  Experience
                </div>
                <div className="mt-1 font-medium" style={{ color: textPrimary }}>
                  <span data-wf-path="experienceLabel">{experienceLabel}</span>
                </div>
              </div>
              <div>
                <div
                  className="font-semibold uppercase tracking-wider"
                  style={{ color: textSecondary }}
                >
                  Service area
                </div>
                <div className="mt-1 font-medium" style={{ color: textPrimary }}>
                  <span data-wf-path="serviceAreaLabel">{serviceAreaLabel}</span>
                </div>
              </div>
              <div>
                <div
                  className="font-semibold uppercase tracking-wider"
                  style={{ color: textSecondary }}
                >
                  Established
                </div>
                <div className="mt-1 font-medium" style={{ color: textPrimary }}>
                  <span data-wf-path="servingSinceLabel">{servingSinceLabel}</span>
                </div>
              </div>
              <div>
                <div
                  className="font-semibold uppercase tracking-wider"
                  style={{ color: textSecondary }}
                >
                  Trust
                </div>
                <div className="mt-1 font-medium" style={{ color: textPrimary }}>
                  <span data-wf-path="licenseLabel">{licenseLabel}</span>
                </div>
              </div>
            </div>

            {locationByline ? (
              <>
                <div
                  aria-hidden
                  className="my-4 h-px w-full"
                  style={{ backgroundColor: softDivider }}
                />
                <p className="text-xs" style={{ color: textSecondary }}>
                  <span data-wf-path="locationByline">{locationByline}</span>
                </p>
              </>
            ) : null}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export const imageSlots = { type: "single", field: "imageUrl", field_aliases: ["imageUrl", "backgroundImageUrl"] };