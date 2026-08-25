"use client";

import type { ArchitectCtaProps } from "@/components/blocks/architectProps";
import { motion } from "framer-motion";
import { Phone, ArrowRight, Wrench, ShieldCheck } from "lucide-react";
import { isLight } from "@/lib/colorUtils";

type JlrPlumbingCta7Props = ArchitectCtaProps & {
  eyebrow?: string;
  trustBadges?: string[];
  imageUrl?: string;
  backgroundImageUrl?: string;
  logoUrl?: string;
  buttonText?: string;
  secondaryCTA?: string;
  ctaLink?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function JlrPlumbingCta7({
  headline,
  heading,
  subheadline,
  subheading,
  ctaText,
  buttonText,
  secondaryCtaText,
  secondaryCTA,
  ctaHref,
  ctaLink,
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
  eyebrow,
  trustBadges,
  phone,
  imageAlt,
  imageUrl,
  backgroundImageUrl,
  logoUrl,
  primaryColor = "#154688",
  backgroundColor = "#ffffff",
  accentColor = "#045cb4",
  sectionBackground,
}: JlrPlumbingCta7Props) {
  const sectionBg = sectionBackground ?? backgroundColor ?? "#045cb4";
  const bgIsLight = isLight(sectionBg);

  const resolvedHeadline = headline ?? heading ?? "Ready to Upgrade to Tankless?";
  const resolvedSubheadline =
    subheadline ??
    subheading ??
    "Get a free consultation and quote from Spokane's tankless water heater specialists.";
  const resolvedPrimaryCTA = ctaText ?? buttonText ?? "Get Free Quote";
  const resolvedSecondaryCTA = secondaryCtaText ?? secondaryCTA ?? (phone ? `Call ${phone}` : undefined);
  const resolvedPrimaryHref = ctaHref ?? ctaLink ?? "/contact";
  const heroImage = imageUrl ?? backgroundImageUrl;

  const digits = (phone ?? "").replace(/\D/g, "");
  const telHref = digits ? `tel:${digits}` : secondaryCtaHref ?? "#";

  const textPrimary = bgIsLight ? "text-zinc-900" : "text-white";
  const textSecondary = bgIsLight ? "text-zinc-700" : "text-white/85";
  const textMuted = bgIsLight ? "text-zinc-600" : "text-white/70";
  const eyebrowColor = bgIsLight ? primaryColor : "#ffffff";

  // Rule 21: visible-surface derives from sectionBg
  const panelBg = `color-mix(in srgb, ${sectionBg} 82%, ${primaryColor})`;
  const panelBorder = `color-mix(in srgb, ${sectionBg} 60%, ${accentColor})`;
  const chipBg = `color-mix(in srgb, ${sectionBg} 78%, ${accentColor})`;
  const chipBorder = `color-mix(in srgb, ${sectionBg} 55%, ${accentColor})`;
  const dividerBg = `color-mix(in srgb, ${accentColor} 40%, transparent)`;

  const primaryBtnBg = bgIsLight ? primaryColor : "#ffffff";
  const primaryBtnText = bgIsLight ? "#ffffff" : primaryColor;

  return (
    <section
      className="relative isolate w-full overflow-hidden px-4 py-20 md:px-8 md:py-28"
      style={{ backgroundColor: sectionBg }}
    >
      {/* Subtle grid pattern using brand color */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: `linear-gradient(to right, ${accentColor}15 1px, transparent 1px), linear-gradient(to bottom, ${accentColor}15 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          maskImage: `radial-gradient(ellipse at center, ${primaryColor} 30%, transparent 75%)`,
          WebkitMaskImage: `radial-gradient(ellipse at center, ${primaryColor} 30%, transparent 75%)`,
        }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* LEFT: Text block — left-aligned per Rule 20 */}
        <div className="flex flex-col justify-center lg:col-span-7">
          {(eyebrow || servicesLabel) && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, ease: EASE }}
              className="mb-4 inline-flex items-center gap-2"
            >
              <span
                className="h-px w-8"
                style={{ backgroundColor: dividerBg }}
                aria-hidden
              />
              <span
                className="text-xs font-semibold uppercase tracking-[0.18em]"
                style={{ color: eyebrowColor }}
                data-wf-path={eyebrow ? "eyebrow" : "servicesLabel"}
              >
                {eyebrow ?? servicesLabel}
              </span>
            </motion.div>
          )}

          <motion.h2
            className={`font-sans text-4xl font-semibold leading-[1.05] tracking-tight ${textPrimary} md:text-5xl lg:text-6xl`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: EASE }}
            data-wf-path="headline"
          >
            {resolvedHeadline}
          </motion.h2>

          <motion.p
            className={`mt-6 max-w-xl text-lg leading-relaxed ${textSecondary} md:text-xl`}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            data-wf-path="subheadline"
          >
            {resolvedSubheadline}
          </motion.p>

          {experienceLabel && (
            <motion.p
              className={`mt-4 text-sm ${textMuted}`}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
              data-wf-path="experienceLabel"
            >
              {experienceLabel}
            </motion.p>
          )}

          {/* CTAs — trailing-edge rhythm */}
          <motion.div
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
          >
            <a
              href={resolvedPrimaryHref}
              data-wf-href="ctaHref"
              className="group inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-base font-semibold shadow-lg transition-all hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
              style={{
                backgroundColor: primaryBtnBg,
                color: primaryBtnText,
              }}
            >
              <span data-wf-path="ctaText">{resolvedPrimaryCTA}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            {resolvedSecondaryCTA && (
              <a
                href={telHref}
                data-wf-tel="phone"
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-6 py-4 text-base font-semibold transition-colors ${textPrimary} hover:opacity-90 focus:outline-none focus-visible:ring-2`}
                style={{
                  borderColor: bgIsLight ? primaryColor : "#ffffff66",
                  backgroundColor: "transparent",
                }}
              >
                <Phone className="h-4 w-4" color={bgIsLight ? primaryColor : "#ffffff"} />
                <span data-wf-path="secondaryCtaText">{resolvedSecondaryCTA}</span>
              </a>
            )}
          </motion.div>

          {/* Reassurance row */}
          {(reassuranceCaption || availabilityLabel || licenseLabel) && (
            <motion.div
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.28, ease: EASE }}
            >
              {availabilityLabel && (
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block h-2 w-2 rounded-full"
                    style={{ backgroundColor: bgIsLight ? primaryColor : "#ffffff" }}
                    aria-hidden
                  />
                  <span className={`text-sm font-medium ${textSecondary}`} data-wf-path="availabilityLabel">
                    {availabilityLabel}
                  </span>
                </div>
              )}
              {reassuranceCaption && (
                <span className={`text-sm ${textMuted}`} data-wf-path="reassuranceCaption">
                  {reassuranceCaption}
                </span>
              )}
              {licenseLabel && (
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" color={bgIsLight ? primaryColor : "#ffffff"} />
                  <span className={`text-sm ${textSecondary}`} data-wf-path="licenseLabel">
                    {licenseLabel}
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {trustBadges && trustBadges.length > 0 && (
            <motion.ul
              className="mt-6 flex flex-wrap gap-2"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.32, ease: EASE }}
            >
              {trustBadges.map((badge, i) => (
                <li
                  key={`${badge}-${i}`}
                  className={`rounded-full border px-3 py-1 text-xs font-medium ${textSecondary}`}
                  style={{
                    backgroundColor: chipBg,
                    borderColor: chipBorder,
                  }}
                  data-wf-path={`trustBadges.${i}`}
                >
                  {badge}
                </li>
              ))}
            </motion.ul>
          )}
        </div>

        {/* RIGHT: Contact panel + image */}
        <motion.aside
          className="relative lg:col-span-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
        >
          <div
            className="relative overflow-hidden rounded-2xl border shadow-2xl"
            style={{
              backgroundColor: panelBg,
              borderColor: panelBorder,
            }}
          >
            {heroImage && (
              <div className="relative h-56 w-full overflow-hidden md:h-64">
                <img
                  src={heroImage}
                  alt={imageAlt ?? "JLR Plumbing tankless water heater installation in Spokane"}
                  className="h-full w-full object-cover"
                  data-wf-image="imageUrl"
                />
                {/* Vignette overlay — within 60% ceiling per Rule 18 */}
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(to bottom, transparent 40%, color-mix(in srgb, ${primaryColor} 55%, transparent) 100%)`,
                  }}
                />
                {logoUrl && (
                  <div className="absolute left-4 top-4 rounded-lg bg-white/95 p-2 shadow-md">
                    <img
                      src={logoUrl}
                      alt="JLR Plumbing"
                      className="h-8 w-auto object-contain"
                      data-wf-image="logoUrl"
                    />
                  </div>
                )}
              </div>
            )}

            <div className="p-6 md:p-7">
              {phoneCardLabel && (
                <p
                  className="mb-2 text-xs font-semibold uppercase tracking-[0.16em]"
                  style={{ color: eyebrowColor }}
                  data-wf-path="phoneCardLabel"
                >
                  {phoneCardLabel}
                </p>
              )}

              {phone && (
                <a
                  href={telHref}
                  data-wf-tel="phone"
                  className={`group flex items-center gap-3 ${textPrimary}`}
                >
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: bgIsLight ? primaryColor : "#ffffff",
                    }}
                  >
                    <Phone className="h-5 w-5" color={bgIsLight ? "#ffffff" : primaryColor} />
                  </span>
                  <span
                    className="text-2xl font-bold tracking-tight md:text-3xl"
                    data-wf-path="phone"
                  >
                    {phone}
                  </span>
                </a>
              )}

              {(locationByline || serviceAreaLabel) && (
                <div
                  className="mt-5 space-y-2 border-t pt-5"
                  style={{ borderColor: dividerBg }}
                >
                  {locationByline && (
                    <div className="flex items-start gap-2">
                      <Wrench
                        className="mt-0.5 h-4 w-4 shrink-0"
                        color={bgIsLight ? primaryColor : "#ffffff"}
                      />
                      <p className={`text-sm ${textSecondary}`} data-wf-path="locationByline">
                        {locationByline}
                      </p>
                    </div>
                  )}
                  {serviceAreaLabel && (
                    <p className={`text-sm ${textMuted}`} data-wf-path="serviceAreaLabel">
                      {serviceAreaLabel}
                    </p>
                  )}
                  {servingSinceLabel && (
                    <p className={`text-sm font-medium ${textSecondary}`} data-wf-path="servingSinceLabel">
                      {servingSinceLabel}
                    </p>
                  )}
                </div>
              )}

              {urgencyLabel && (
                <div
                  className="mt-5 rounded-lg px-4 py-3"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${sectionBg} 70%, ${accentColor})`,
                  }}
                >
                  <p className={`text-sm font-semibold ${textPrimary}`} data-wf-path="urgencyLabel">
                    {urgencyLabel}
                  </p>
                </div>
              )}

              {heritageCaption && (
                <p className={`mt-5 text-xs italic ${textMuted}`} data-wf-path="heritageCaption">
                  {heritageCaption}
                </p>
              )}
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}

export const imageSlots = {
  type: "single" as const,
  field: "imageUrl",
  field_aliases: ["imageUrl", "backgroundImageUrl"],
};