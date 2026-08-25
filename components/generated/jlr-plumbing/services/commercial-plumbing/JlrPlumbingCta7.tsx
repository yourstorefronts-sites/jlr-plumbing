"use client";

import type { ArchitectCtaProps } from "@/components/blocks/architectProps";
import { motion } from "framer-motion";
import { Phone, ArrowRight, Wrench, Clock } from "lucide-react";
import { isLight } from "@/lib/colorUtils";

type JlrPlumbingCta7Props = ArchitectCtaProps & {
  title?: string;
  ctaText?: string;
  buttonText?: string;
  ctaLink?: string;
  secondaryCTA?: string;
  urgency?: boolean;
  imageUrl?: string;
  backgroundImageUrl?: string;
  logoUrl?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function JlrPlumbingCta7({
  title,
  headline,
  heading,
  subheadline,
  ctaText,
  buttonText,
  ctaHref,
  ctaLink,
  secondaryCtaText,
  secondaryCTA,
  secondaryCtaHref,
  reassuranceCaption,
  phoneCardLabel,
  availabilityLabel,
  heritageCaption,
  servicesLabel,
  urgencyLabel,
  licenseLabel,
  locationByline,
  servingSinceLabel,
  experienceLabel,
  serviceAreaLabel,
  phone,
  imageUrl,
  backgroundImageUrl,
  imageAlt,
  logoUrl,
  urgency,
  primaryColor = "#154688",
  backgroundColor = "#ffffff",
  accentColor = "#045cb4",
  sectionBackground,
}: JlrPlumbingCta7Props) {
  const sectionBg = sectionBackground ?? backgroundColor;
  const bgIsLight = isLight(sectionBg);

  const resolvedHeadline =
    title ?? headline ?? heading ?? "Ready to Discuss Your Commercial Plumbing Needs?";
  const resolvedSub =
    ctaText ?? subheadline ?? "Get a free consultation and detailed quote for your commercial project.";
  const resolvedButton = buttonText ?? "Request Commercial Quote";
  const resolvedButtonHref = ctaHref ?? ctaLink ?? "/contact";
  const resolvedSecondary = secondaryCtaText ?? secondaryCTA ?? "Call 509-472-5655";
  const resolvedImage = imageUrl ?? backgroundImageUrl;
  const resolvedImageAlt = imageAlt ?? "JLR Plumbing master journeyman plumber in Spokane";
  const resolvedByline = locationByline ?? "JLR Plumbing · Spokane, WA";
  const resolvedExperience = experienceLabel ?? "20+ years in Spokane";
  const resolvedAvailability = availabilityLabel ?? "Same-day water heater installation available";
  const resolvedServices = servicesLabel ?? "Water heaters · Tankless · Commercial plumbing · Water filtration";
  const resolvedReassurance =
    reassuranceCaption ?? "Transparent, affordable pricing from a small, family-run team.";

  // Compute tel href from phone (if provided) or fall back to hardcoded from secondary
  const telDigits = (phone ?? "509-472-5655").replace(/\D/g, "");
  const telHref = `tel:${telDigits}`;

  const bgIsLightForText = isLight(sectionBg);
  const textPrimary = bgIsLightForText ? "text-zinc-900" : "text-white";
  const textSecondary = bgIsLightForText ? "text-zinc-700" : "text-white/85";
  const textMuted = bgIsLightForText ? "text-zinc-600" : "text-white/70";

  // Surface derivations from sectionBg (Rule 21)
  const cardSurface = `color-mix(in srgb, ${sectionBg} 85%, ${primaryColor})`;
  const softSurface = `color-mix(in srgb, ${sectionBg} 90%, ${accentColor})`;
  const dividerColor = `color-mix(in srgb, ${primaryColor} 30%, transparent)`;
  const primaryBtnBg = bgIsLightForText ? primaryColor : `color-mix(in srgb, ${sectionBg} 12%, #ffffff)`;
  const primaryBtnText = bgIsLightForText ? "#ffffff" : primaryColor;

  return (
    <section
      className="relative w-full overflow-hidden px-4 py-16 md:py-24"
      style={{ backgroundColor: sectionBg }}
    >
      {/* Subtle brand grid pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `linear-gradient(to right, ${primaryColor} 1px, transparent 1px), linear-gradient(to bottom, ${primaryColor} 1px, transparent 1px)`,
          backgroundSize: "56px 56px",
          maskImage: `linear-gradient(to bottom, ${accentColor} 20%, transparent 90%)`,
          WebkitMaskImage: `linear-gradient(to bottom, ${accentColor} 20%, transparent 90%)`,
        }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
        {/* LEFT: text block, left-aligned (Rule 20 asymmetric grid) */}
        <div className="flex flex-col justify-center lg:col-span-7">
          {logoUrl ? (
            <motion.img
              src={logoUrl}
              alt="JLR Plumbing logo"
              data-wf-image="logoUrl"
              className="mb-6 h-12 w-auto object-contain"
              style={{
                filter: bgIsLightForText ? "none" : "brightness(0) invert(1)",
              }}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, ease: EASE }}
            />
          ) : null}

          <motion.div
            className="mb-5 inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider"
            style={{
              backgroundColor: softSurface,
              color: bgIsLightForText ? primaryColor : "#ffffff",
              border: `1px solid ${dividerColor}`,
            }}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <Wrench color={accentColor} className="h-3.5 w-3.5" />
            <span data-wf-path="experienceLabel">{resolvedExperience}</span>
          </motion.div>

          <motion.h2
            className={`font-sans text-3xl font-semibold tracking-tight ${textPrimary} md:text-4xl lg:text-5xl`}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: EASE }}
            data-wf-path="title"
          >
            {resolvedHeadline}
          </motion.h2>

          <motion.p
            className={`mt-5 max-w-2xl text-lg leading-relaxed ${textSecondary}`}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            data-wf-path="ctaText"
          >
            {resolvedSub}
          </motion.p>

          {/* CTA row — trailing-edge action variety */}
          <motion.div
            className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.15, ease: EASE }}
          >
            <a
              href={resolvedButtonHref}
              data-wf-href="ctaLink"
              className="group inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-semibold shadow-lg transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              style={{
                backgroundColor: primaryBtnBg,
                color: primaryBtnText,
              }}
            >
              <span data-wf-path="buttonText">{resolvedButton}</span>
              <ArrowRight color={primaryBtnText} className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href={telHref}
              data-wf-tel="phone"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              style={{
                backgroundColor: "transparent",
                color: bgIsLightForText ? primaryColor : "#ffffff",
                border: `1.5px solid ${bgIsLightForText ? primaryColor : "rgba(255,255,255,0.55)"}`,
              }}
            >
              <Phone color={bgIsLightForText ? primaryColor : "#ffffff"} className="h-4 w-4" />
              <span data-wf-path="secondaryCTA">{resolvedSecondary}</span>
            </a>
          </motion.div>

          <motion.p
            className={`mt-5 max-w-xl text-sm ${textMuted}`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.25, ease: EASE }}
            data-wf-path="reassuranceCaption"
          >
            {resolvedReassurance}
          </motion.p>
        </div>

        {/* RIGHT: image + info card (Rule 19 variety, Rule 20 asymmetric) */}
        <div className="relative lg:col-span-5">
          <div className="grid grid-cols-1 gap-4">
            {/* Primary image tile */}
            {resolvedImage ? (
              <motion.div
                className="relative overflow-hidden rounded-2xl shadow-xl"
                style={{
                  aspectRatio: "4 / 3",
                  border: `1px solid ${dividerColor}`,
                }}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                <img
                  src={resolvedImage}
                  alt={resolvedImageAlt}
                  data-wf-image="imageUrl"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                {/* Vignette — bottom fade only, ≤60% (Rule 18) */}
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-1/2"
                  style={{
                    background: `linear-gradient(to top, color-mix(in srgb, ${primaryColor} 55%, transparent) 0%, transparent 100%)`,
                  }}
                />
                {/* Overlay badge on image */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div
                    className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-white"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${primaryColor} 90%, black)`,
                    }}
                  >
                    <Clock color="#ffffff" className="h-3.5 w-3.5" />
                    <span data-wf-path="availabilityLabel">{resolvedAvailability}</span>
                  </div>
                </div>
              </motion.div>
            ) : null}

            {/* Info card — emphasis surface (Rule 19 variety C) */}
            <motion.div
              className="rounded-2xl p-5"
              style={{
                backgroundColor: cardSurface,
                border: `1px solid ${dividerColor}`,
              }}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
            >
              <div className={`text-xs font-semibold uppercase tracking-wider ${textMuted}`}
                data-wf-path="locationByline"
              >
                {resolvedByline}
              </div>
              <div className="mt-3 flex items-start gap-3">
                <div
                  className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-lg"
                  style={{ backgroundColor: accentColor }}
                >
                  <Wrench color="#ffffff" className="h-4 w-4" />
                </div>
                <p className={`text-sm leading-relaxed ${textSecondary}`}
                  data-wf-path="servicesLabel"
                >
                  {resolvedServices}
                </p>
              </div>
              {servingSinceLabel ? (
                <>
                  <div
                    className="my-4 h-px w-full"
                    style={{ backgroundColor: dividerColor }}
                    aria-hidden
                  />
                  <p className={`text-sm ${textMuted}`} data-wf-path="servingSinceLabel">
                    {servingSinceLabel}
                  </p>
                </>
              ) : null}
              {heritageCaption ? (
                <p className={`mt-2 text-sm ${textMuted}`} data-wf-path="heritageCaption">
                  {heritageCaption}
                </p>
              ) : null}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export const imageSlots = { type: "single", field: "imageUrl", field_aliases: ["imageUrl", "backgroundImageUrl"] };