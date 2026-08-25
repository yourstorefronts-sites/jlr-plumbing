"use client";

import type { ArchitectCtaProps } from "@/components/blocks/architectProps";
import { motion } from "framer-motion";
import { Phone, ArrowRight, ShieldCheck, Clock, Wrench } from "lucide-react";
import { isLight } from "@/lib/colorUtils";

type JlrPlumbingCta7Props = ArchitectCtaProps & {
  buttonText?: string;
  ctaLink?: string;
  secondaryCTA?: string;
  imageUrl?: string;
  backgroundImageUrl?: string;
  logoUrl?: string;
  eyebrow?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function JlrPlumbingCta7({
  headline,
  heading,
  subheadline,
  subheading,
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
  eyebrow,
  primaryColor = "#154688",
  backgroundColor = "#ffffff",
  accentColor = "#045cb4",
  sectionBackground,
}: JlrPlumbingCta7Props) {
  const sectionBg = sectionBackground ?? backgroundColor ?? "#045cb4";
  const bgIsLight = isLight(sectionBg);

  const resolvedHeadline =
    headline ?? heading ?? "Ready for Cleaner, Softer Water in Spokane?";
  const resolvedSubheadline =
    subheadline ??
    subheading ??
    "Get your free water quality assessment and quote today from JLR Plumbing.";
  const resolvedCtaText = ctaText ?? buttonText ?? "Get Free Quote";
  const resolvedCtaHref = ctaHref ?? ctaLink ?? "/contact";
  const resolvedSecondaryText = secondaryCtaText ?? secondaryCTA ?? "Call 509-472-5655";
  const resolvedPhone = phone ?? "509-472-5655";
  const telHref = `tel:${resolvedPhone.replace(/\D/g, "")}`;
  const resolvedImage = imageUrl ?? backgroundImageUrl;
  const resolvedAlt =
    imageAlt ?? "Clean filtered water pouring from a Spokane kitchen faucet";
  const resolvedEyebrow = eyebrow ?? locationByline ?? "JLR Plumbing · Spokane, WA";
  const resolvedExperience = experienceLabel ?? servingSinceLabel ?? "20+ years serving Spokane";
  const resolvedServiceArea = serviceAreaLabel ?? "Water filtration & softener specialists";
  const resolvedHeritage =
    heritageCaption ??
    "Master journeyman plumber with 30+ years of hands-on plumbing experience.";
  const resolvedReassurance =
    reassuranceCaption ?? "Talk to a Spokane plumber, not a call center.";
  const resolvedAvailability = availabilityLabel ?? "Same-day installation available";
  const resolvedUrgency = urgencyLabel ?? "Small business · transparent pricing";
  const resolvedLicense = licenseLabel ?? "Master journeyman licensed & insured";
  const resolvedPhoneCard = phoneCardLabel ?? "Talk to John directly";

  // Text colors adapt to section background
  const headingColor = bgIsLight ? "#0a0a0a" : "#ffffff";
  const bodyColor = bgIsLight ? "#262626" : "#f5f5f5";
  const mutedColor = bgIsLight
    ? `color-mix(in srgb, ${sectionBg} 40%, #262626)`
    : `color-mix(in srgb, ${sectionBg} 40%, #ffffff)`;

  // Card / panel surfaces derive from sectionBg
  const panelBg = `color-mix(in srgb, ${sectionBg} 85%, ${primaryColor})`;
  const softPanelBg = `color-mix(in srgb, ${sectionBg} 92%, ${primaryColor})`;
  const panelBorder = `color-mix(in srgb, ${sectionBg} 75%, ${accentColor})`;

  // Primary button contrasts against sectionBg
  const primaryBtnBg = bgIsLight ? primaryColor : "#ffffff";
  const primaryBtnText = bgIsLight ? "#ffffff" : primaryColor;

  const trustItems = [
    { icon: ShieldCheck, label: resolvedLicense },
    { icon: Clock, label: resolvedAvailability },
    { icon: Wrench, label: resolvedExperience },
  ];

  return (
    <section
      className="relative w-full overflow-hidden px-4 py-20 md:py-28"
      style={{ backgroundColor: sectionBg }}
    >
      {/* Subtle brand-derived grid pattern */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(${accentColor}22 1px, transparent 1px), linear-gradient(90deg, ${accentColor}22 1px, transparent 1px)`,
          backgroundSize: "56px 56px",
          maskImage: `linear-gradient(180deg, ${primaryColor} 0%, transparent 90%)`,
          WebkitMaskImage: `linear-gradient(180deg, ${primaryColor} 0%, transparent 90%)`,
          opacity: 0.5,
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT — Editorial content (left-aligned per Rule 20 asymmetric grid) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, ease: EASE }}
              className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest"
              style={{
                backgroundColor: `color-mix(in srgb, ${sectionBg} 78%, ${accentColor})`,
                color: bgIsLight ? primaryColor : "#ffffff",
                border: `1px solid ${panelBorder}`,
              }}
            >
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: bgIsLight ? primaryColor : "#ffffff" }}
              />
              <span data-wf-path="eyebrow">{resolvedEyebrow}</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease: EASE }}
              className="font-sans text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl"
              style={{ color: headingColor }}
              data-wf-path="headline"
            >
              {resolvedHeadline}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
              className="mt-5 max-w-2xl text-lg leading-relaxed md:text-xl"
              style={{ color: bodyColor }}
              data-wf-path="subheadline"
            >
              {resolvedSubheadline}
            </motion.p>

            {/* CTAs — left-aligned column, primary + secondary phone */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
              className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <a
                href={resolvedCtaHref}
                data-wf-href="ctaHref"
                className="group inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-base font-semibold shadow-lg transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                style={{
                  backgroundColor: primaryBtnBg,
                  color: primaryBtnText,
                }}
              >
                <span data-wf-path="ctaText">{resolvedCtaText}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  color={primaryBtnText}
                />
              </a>

              <a
                href={telHref}
                data-wf-tel="phone"
                className="group inline-flex items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                style={{
                  backgroundColor: "transparent",
                  color: headingColor,
                  border: `1.5px solid ${bgIsLight ? primaryColor : "#ffffff"}`,
                }}
              >
                <Phone
                  className="h-4 w-4"
                  color={bgIsLight ? primaryColor : "#ffffff"}
                />
                <span data-wf-path="secondaryCtaText">{resolvedSecondaryText}</span>
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.24, ease: EASE }}
              className="mt-4 text-sm"
              style={{ color: mutedColor }}
              data-wf-path="reassuranceCaption"
            >
              {resolvedReassurance}
            </motion.p>

            {/* Trust row */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
              className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3"
            >
              {trustItems.map((item, i) => {
                const Icon = item.icon;
                const isEmphasis = i === 0;
                const dataPath =
                  i === 0
                    ? "licenseLabel"
                    : i === 1
                      ? "availabilityLabel"
                      : "experienceLabel";
                return (
                  <div
                    key={i}
                    className="flex items-center gap-3 rounded-xl px-4 py-3"
                    style={{
                      backgroundColor: isEmphasis ? panelBg : softPanelBg,
                      border: `1px solid ${panelBorder}`,
                    }}
                  >
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: bgIsLight
                          ? `color-mix(in srgb, ${primaryColor} 12%, transparent)`
                          : `color-mix(in srgb, #ffffff 18%, transparent)`,
                      }}
                    >
                      <Icon
                        className="h-4 w-4"
                        color={bgIsLight ? primaryColor : "#ffffff"}
                      />
                    </span>
                    <span
                      className="text-sm font-medium leading-snug"
                      style={{ color: bodyColor }}
                      data-wf-path={dataPath}
                    >
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* RIGHT — Visual anchor: image + phone card, right-aligned in grid */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease: EASE }}
              className="relative"
            >
              {/* Image panel */}
              <div
                className="relative overflow-hidden rounded-2xl"
                style={{
                  border: `1px solid ${panelBorder}`,
                  boxShadow: `0 20px 60px -20px color-mix(in srgb, ${primaryColor} 60%, transparent)`,
                }}
              >
                {resolvedImage ? (
                  <img
                    src={resolvedImage}
                    alt={resolvedAlt}
                    data-wf-image="imageUrl"
                    className="h-72 w-full object-cover md:h-96"
                  />
                ) : null}

                {/* Bottom vignette — kept under 60% ceiling */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3"
                  style={{
                    background: `linear-gradient(180deg, transparent 0%, color-mix(in srgb, ${primaryColor} 55%, transparent) 100%)`,
                  }}
                  aria-hidden
                />

                {/* Overlay caption */}
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div
                    className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${primaryColor} 40%, transparent)`,
                      color: "#ffffff",
                      border: `1px solid color-mix(in srgb, #ffffff 40%, transparent)`,
                    }}
                  >
                    <span
                      className="inline-block h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: "#ffffff" }}
                    />
                    <span data-wf-path="serviceAreaLabel">{resolvedServiceArea}</span>
                  </div>
                  <p
                    className="mt-2 max-w-sm text-sm leading-relaxed"
                    style={{ color: "#ffffff", textShadow: "0 1px 8px rgba(0,0,0,0.4)" }}
                    data-wf-path="heritageCaption"
                  >
                    {resolvedHeritage}
                  </p>
                </div>
              </div>

              {/* Phone card — offset to break grid, right-aligned trailing edge */}
              <div
                className="relative mt-4 flex items-center gap-4 rounded-2xl px-5 py-4 lg:absolute lg:-bottom-8 lg:-left-8 lg:mt-0 lg:max-w-[85%]"
                style={{
                  backgroundColor: panelBg,
                  border: `1px solid ${panelBorder}`,
                  boxShadow: `0 12px 40px -12px color-mix(in srgb, ${primaryColor} 50%, transparent)`,
                }}
              >
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: bgIsLight ? primaryColor : "#ffffff",
                  }}
                >
                  <Phone
                    className="h-5 w-5"
                    color={bgIsLight ? "#ffffff" : primaryColor}
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <p
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: mutedColor }}
                    data-wf-path="phoneCardLabel"
                  >
                    {resolvedPhoneCard}
                  </p>
                  <a
                    href={telHref}
                    data-wf-tel="phone"
                    className="block text-lg font-semibold leading-tight hover:underline"
                    style={{ color: headingColor }}
                  >
                    <span data-wf-path="phone">{resolvedPhone}</span>
                  </a>
                  <p
                    className="mt-0.5 text-xs"
                    style={{ color: mutedColor }}
                    data-wf-path="urgencyLabel"
                  >
                    {resolvedUrgency}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export const imageSlots = { type: "single", field: "imageUrl", field_aliases: ["imageUrl", "backgroundImageUrl"] };