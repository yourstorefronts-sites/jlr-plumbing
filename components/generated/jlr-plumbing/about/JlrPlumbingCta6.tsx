"use client";

import type { ArchitectCtaProps } from "@/components/blocks/architectProps";
import { motion } from "framer-motion";
import { Phone, Clock, ShieldCheck, Wrench, ArrowRight } from "lucide-react";
import { isLight } from "@/lib/colorUtils";

type JlrPlumbingCta6Props = ArchitectCtaProps & {
  urgency?: boolean;
  buttonText?: string;
  ctaLink?: string;
  secondaryCTA?: string;
  imageUrl?: string;
  backgroundImageUrl?: string;
  logoUrl?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function JlrPlumbingCta6({
  headline,
  heading,
  subheadline,
  subheading,
  ctaText,
  buttonText,
  ctaHref,
  ctaLink,
  secondaryCtaText,
  secondaryCtaHref,
  secondaryCTA,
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
  urgency,
  primaryColor = "#154688",
  backgroundColor = "#ffffff",
  accentColor = "#045cb4",
  sectionBackground,
}: JlrPlumbingCta6Props) {
  const sectionBg = sectionBackground ?? backgroundColor;
  const bgIsLight = isLight(sectionBg);

  const resolvedHeadline = headline ?? heading ?? "Need a Water Heater Installed or Replaced Today?";
  const resolvedSub = subheadline ?? subheading;
  const resolvedCtaLabel = ctaText ?? buttonText ?? "Get Free Quote";
  const resolvedCtaHref = ctaHref ?? ctaLink ?? "/contact";
  const resolvedSecondaryLabel = secondaryCtaText ?? secondaryCTA ?? phone;
  const resolvedPhone = phone ?? secondaryCTA;
  const telHref = resolvedPhone ? `tel:${String(resolvedPhone).replace(/[^0-9]/g, "")}` : undefined;
  const resolvedImage = imageUrl ?? backgroundImageUrl;
  const resolvedImageAlt = imageAlt ?? "JLR Plumbing water heater technician in Spokane";

  const textPrimary = bgIsLight ? "#0a0a0a" : "#ffffff";
  const textSecondary = bgIsLight ? "#3f3f46" : "#e4e4e7";
  const textMuted = bgIsLight ? "#52525b" : "#d4d4d8";

  const panelBg = `color-mix(in srgb, ${sectionBg} 88%, ${primaryColor})`;
  const panelBorder = `color-mix(in srgb, ${sectionBg} 75%, ${primaryColor})`;
  const emphasisPanelBg = `color-mix(in srgb, ${sectionBg} 78%, ${primaryColor})`;
  const dividerBg = `color-mix(in srgb, ${primaryColor} 25%, transparent)`;

  const primaryBtnBg = bgIsLight ? primaryColor : accentColor;

  const infoCards = [
    {
      icon: Clock,
      label: availabilityLabel ?? "Same-Day Installation",
      value: urgencyLabel ?? "Available Today in Spokane",
      pathLabel: "availabilityLabel",
      pathValue: "urgencyLabel",
    },
    {
      icon: ShieldCheck,
      label: licenseLabel ?? "Master Journeyman Plumber",
      value: experienceLabel ?? "30+ years of plumbing experience",
      pathLabel: "licenseLabel",
      pathValue: "experienceLabel",
    },
    {
      icon: Wrench,
      label: servicesLabel ?? "Water Heater Specialists",
      value: serviceAreaLabel ?? "Serving Spokane & surrounding areas",
      pathLabel: "servicesLabel",
      pathValue: "serviceAreaLabel",
    },
  ];

  return (
    <section
      className="relative w-full overflow-hidden px-4 py-20 sm:px-6 md:py-28"
      style={{ backgroundColor: sectionBg }}
    >
      {/* Subtle brand grid pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: `linear-gradient(to right, ${primaryColor}0d 1px, transparent 1px), linear-gradient(to bottom, ${primaryColor}0d 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left column — content, LEFT-aligned */}
        <div className="lg:col-span-7">
          {urgency && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, ease: EASE }}
              className="mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider"
              style={{
                backgroundColor: `color-mix(in srgb, ${primaryColor} 12%, transparent)`,
                color: bgIsLight ? primaryColor : "#ffffff",
                border: `1px solid ${primaryColor}55`,
              }}
            >
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: accentColor }}
              />
              <span data-wf-path="urgencyLabel">
                {urgencyLabel ?? "Same-Day Service Available"}
              </span>
            </motion.div>
          )}

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="max-w-2xl font-sans text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl"
            style={{ color: textPrimary }}
            data-wf-path="headline"
          >
            {resolvedHeadline}
          </motion.h2>

          {resolvedSub && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
              className="mt-5 max-w-2xl text-lg leading-relaxed md:text-xl"
              style={{ color: textSecondary }}
              data-wf-path="subheadline"
            >
              {resolvedSub}
            </motion.p>
          )}

          {reassuranceCaption && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
              className="mt-4 max-w-2xl text-base leading-relaxed"
              style={{ color: textMuted }}
              data-wf-path="reassuranceCaption"
            >
              {reassuranceCaption}
            </motion.p>
          )}

          {/* CTAs — trailing-edge action pattern on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href={resolvedCtaHref}
              data-wf-href="ctaHref"
              className="group inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-base font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              style={{ backgroundColor: primaryBtnBg }}
            >
              <span data-wf-path="ctaText">{resolvedCtaLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" color="#ffffff" />
            </a>

            {resolvedPhone && telHref && (
              <a
                href={telHref}
                data-wf-tel="phone"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-semibold transition-colors focus:outline-none focus-visible:ring-2"
                style={{
                  backgroundColor: `color-mix(in srgb, ${sectionBg} 82%, ${primaryColor})`,
                  color: bgIsLight ? primaryColor : "#ffffff",
                  border: `1px solid ${panelBorder}`,
                }}
              >
                <Phone className="h-4 w-4" color={bgIsLight ? primaryColor : "#ffffff"} />
                <span data-wf-path="phone">{resolvedSecondaryLabel}</span>
              </a>
            )}
          </motion.div>

          {phoneCardLabel && (
            <p
              className="mt-3 text-sm"
              style={{ color: textMuted }}
              data-wf-path="phoneCardLabel"
            >
              {phoneCardLabel}
            </p>
          )}

          {/* Info cards — varied emphasis, first card is primary */}
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {infoCards.map((card, i) => {
              const Icon = card.icon;
              const isEmphasis = i === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: 0.25 + i * 0.08, ease: EASE }}
                  className="rounded-2xl p-5"
                  style={{
                    backgroundColor: isEmphasis ? emphasisPanelBg : panelBg,
                    border: `1px solid ${panelBorder}`,
                  }}
                >
                  <div
                    className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${primaryColor} 18%, transparent)`,
                    }}
                  >
                    <Icon className="h-4 w-4" color={bgIsLight ? primaryColor : "#ffffff"} />
                  </div>
                  <div
                    className="text-sm font-semibold"
                    style={{ color: textPrimary }}
                    data-wf-path={card.pathLabel}
                  >
                    {card.label}
                  </div>
                  <div
                    className="mt-1 text-xs leading-relaxed"
                    style={{ color: textMuted }}
                    data-wf-path={card.pathValue}
                  >
                    {card.value}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Divider + heritage/location line */}
          {(locationByline || servingSinceLabel || heritageCaption) && (
            <div className="mt-8 flex flex-col gap-3">
              <div className="h-px w-full" style={{ backgroundColor: dividerBg }} />
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                {locationByline && (
                  <span
                    className="font-medium"
                    style={{ color: textSecondary }}
                    data-wf-path="locationByline"
                  >
                    {locationByline}
                  </span>
                )}
                {servingSinceLabel && (
                  <span style={{ color: textMuted }} data-wf-path="servingSinceLabel">
                    {servingSinceLabel}
                  </span>
                )}
                {heritageCaption && (
                  <span style={{ color: textMuted }} data-wf-path="heritageCaption">
                    {heritageCaption}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right column — image panel, asymmetric to left content */}
        {resolvedImage && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="lg:col-span-5"
          >
            <div
              className="relative h-full min-h-[380px] overflow-hidden rounded-3xl"
              style={{ border: `1px solid ${panelBorder}` }}
            >
              <img
                src={resolvedImage}
                alt={resolvedImageAlt}
                data-wf-image="imageUrl"
                className="absolute inset-0 h-full w-full object-cover"
              />
              {/* Bottom vignette only — image stays visible */}
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-1/3"
                style={{
                  background: `linear-gradient(to top, color-mix(in srgb, ${sectionBg} 55%, transparent) 0%, transparent 100%)`,
                }}
              />

              {/* Floating phone card on image */}
              {resolvedPhone && telHref && (
                <a
                  href={telHref}
                  data-wf-tel="phone"
                  className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl p-4 shadow-xl transition-transform hover:-translate-y-0.5"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${sectionBg} 92%, ${primaryColor})`,
                    border: `1px solid ${panelBorder}`,
                  }}
                >
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: primaryBtnBg }}
                  >
                    <Phone className="h-5 w-5" color="#ffffff" />
                  </span>
                  <span className="flex flex-col">
                    <span
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: textMuted }}
                      data-wf-path="phoneCardLabel"
                    >
                      {phoneCardLabel ?? "Call JLR Plumbing"}
                    </span>
                    <span
                      className="text-lg font-bold"
                      style={{ color: textPrimary }}
                      data-wf-path="phone"
                    >
                      {resolvedPhone}
                    </span>
                  </span>
                </a>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export const imageSlots = { type: "single", field: "imageUrl", field_aliases: ["imageUrl", "backgroundImageUrl"] };