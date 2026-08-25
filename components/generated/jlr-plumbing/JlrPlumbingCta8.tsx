"use client";

import type { ArchitectCtaProps } from "@/components/blocks/architectProps";
import { motion } from "framer-motion";
import { Phone, Clock, ShieldCheck, Wrench } from "lucide-react";
import { isLight } from "@/lib/colorUtils";

type JlrPlumbingCta8Props = ArchitectCtaProps & {
  ctaLink?: string;
  secondaryCTA?: string;
  backgroundImageUrl?: string;
  imageUrl?: string;
  urgency?: boolean;
  buttonText?: string;
  logoUrl?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function JlrPlumbingCta8({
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
  phone,
  imageUrl,
  backgroundImageUrl,
  imageAlt,
  urgency = true,
  primaryColor = "#154688",
  backgroundColor = "#ffffff",
  accentColor = "#045cb4",
  sectionBackground,
}: JlrPlumbingCta8Props) {
  const sectionBg = sectionBackground ?? "#045cb4";
  const bgIsLight = isLight(sectionBg);

  const resolvedHeadline =
    headline ?? heading ?? "Need a water heater installed or replaced today?";
  const resolvedSubheadline =
    subheadline ??
    subheading ??
    "Same-day water heater service across Spokane from a master journeyman plumber with 30+ years on the tools.";
  const resolvedCta = ctaText ?? buttonText ?? "Call Now for Same-Day Service";
  const resolvedSecondaryCta =
    secondaryCtaText ?? secondaryCTA ?? "Or request a free quote online";
  const resolvedPhone = phone ?? "509-472-5655";
  const telHref = `tel:${resolvedPhone.replace(/\D/g, "")}`;
  const resolvedCtaHref = ctaHref ?? ctaLink ?? telHref;
  const resolvedSecondaryHref = secondaryCtaHref ?? "#contact";
  const resolvedImage = imageUrl ?? backgroundImageUrl;
  const resolvedImageAlt =
    imageAlt ?? "JLR Plumbing water heater service in Spokane";

  const resolvedPhoneCardLabel = phoneCardLabel ?? "Talk to a Spokane plumber now";
  const resolvedAvailabilityLabel =
    availabilityLabel ?? "Same-day water heater installs available";
  const resolvedUrgencyLabel =
    urgencyLabel ?? "No hot water? We can be out today.";
  const resolvedLicenseLabel =
    licenseLabel ?? "Licensed master journeyman · Spokane, WA";
  const resolvedHeritageCaption =
    heritageCaption ?? "Family-run by John & Hallie since 2003.";
  const resolvedServicesLabel =
    servicesLabel ?? "Water heaters · Tankless · Repair · Replacement";
  const resolvedLocationByline =
    locationByline ?? "JLR Plumbing · Spokane, WA";
  const resolvedExperienceLabel =
    experienceLabel ?? "20+ years serving Spokane";
  const resolvedReassurance =
    reassuranceCaption ??
    "Transparent, small-business pricing — no call center, no upsell games.";

  // Text tokens derived from sectionBg
  const textPrimary = bgIsLight ? "#0a0a0a" : "#ffffff";
  const textMuted = bgIsLight ? "#3f3f46" : "#e5e7eb";
  const textFaint = bgIsLight ? "#52525b" : "#d4d4d8";

  // Cards derive from sectionBg per Rule 21
  const cardBg = `color-mix(in srgb, ${sectionBg} 82%, ${primaryColor})`;
  const cardBorder = `color-mix(in srgb, ${sectionBg} 70%, ${accentColor})`;
  const panelBg = `color-mix(in srgb, ${sectionBg} 88%, ${primaryColor})`;

  // Primary button: solid brand
  const primaryBtnBg = bgIsLight ? primaryColor : "#ffffff";
  const primaryBtnText = bgIsLight ? "#ffffff" : primaryColor;

  const trustItems = [
    { icon: Clock, label: resolvedAvailabilityLabel },
    { icon: ShieldCheck, label: resolvedLicenseLabel },
    { icon: Wrench, label: resolvedServicesLabel },
  ];

  return (
    <section
      className="relative w-full overflow-hidden px-4 py-16 md:py-24"
      style={{ backgroundColor: sectionBg }}
    >
      {/* Subtle brand grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `linear-gradient(${accentColor} 1px, transparent 1px), linear-gradient(90deg, ${accentColor} 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* LEFT: text column, left-aligned per Rule 20 */}
        <div className="lg:col-span-7">
          {urgency && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, ease: EASE }}
              className="mb-5 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wide"
              style={{
                backgroundColor: `color-mix(in srgb, ${sectionBg} 72%, ${accentColor})`,
                color: textPrimary,
                border: `1px solid ${cardBorder}`,
              }}
            >
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: "#f21616" }}
                aria-hidden
              />
              <span data-wf-path="urgencyLabel">{resolvedUrgencyLabel}</span>
            </motion.div>
          )}

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, ease: EASE }}
            className="max-w-2xl text-left font-sans text-3xl font-semibold leading-tight tracking-tight md:text-4xl lg:text-5xl"
            style={{ color: textPrimary }}
            data-wf-path="headline"
          >
            {resolvedHeadline}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            className="mt-4 max-w-xl text-left text-base leading-relaxed md:text-lg"
            style={{ color: textMuted }}
            data-wf-path="subheadline"
          >
            {resolvedSubheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
            className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
          >
            <a
              href={resolvedCtaHref}
              data-wf-tel={resolvedCtaHref.startsWith("tel:") ? resolvedPhone : undefined}
              data-wf-href={resolvedCtaHref.startsWith("tel:") ? undefined : "ctaHref"}
              className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-semibold shadow-lg transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
              style={{
                backgroundColor: primaryBtnBg,
                color: primaryBtnText,
              }}
            >
              <Phone color={primaryBtnText} className="h-4 w-4" />
              <span data-wf-path="ctaText">{resolvedCta}</span>
            </a>
            <a
              href={resolvedSecondaryHref}
              data-wf-href="secondaryCtaHref"
              className="inline-flex items-center justify-center rounded-xl border px-6 py-3.5 text-base font-semibold transition-colors hover:opacity-90 focus:outline-none focus-visible:ring-2"
              style={{
                borderColor: cardBorder,
                color: textPrimary,
                backgroundColor: `color-mix(in srgb, ${sectionBg} 88%, ${accentColor})`,
              }}
            >
              <span data-wf-path="secondaryCtaText">{resolvedSecondaryCta}</span>
            </a>
          </motion.div>

          <p
            className="mt-4 text-sm"
            style={{ color: textFaint }}
            data-wf-path="reassuranceCaption"
          >
            {resolvedReassurance}
          </p>

          {/* Trust row — varied per Rule 19 (first item emphasized) */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {trustItems.map((item, i) => {
              const Icon = item.icon;
              const isPrimary = i === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: 0.05 * i, ease: EASE }}
                  className="flex items-start gap-3 rounded-xl border p-3"
                  style={{
                    backgroundColor: isPrimary
                      ? `color-mix(in srgb, ${sectionBg} 74%, ${primaryColor})`
                      : cardBg,
                    borderColor: cardBorder,
                  }}
                >
                  <Icon color={accentColor} className="mt-0.5 h-5 w-5 shrink-0" />
                  <span
                    className="text-sm font-medium leading-snug"
                    style={{ color: textPrimary }}
                    data-wf-path={
                      i === 0
                        ? "availabilityLabel"
                        : i === 1
                        ? "licenseLabel"
                        : "servicesLabel"
                    }
                  >
                    {item.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* RIGHT: image + phone card, right-aligned trailing action per Rule 20 */}
        <div className="lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="relative overflow-hidden rounded-2xl border shadow-xl"
            style={{
              borderColor: cardBorder,
              backgroundColor: panelBg,
            }}
          >
            {resolvedImage && (
              <div className="relative h-56 w-full sm:h-64 lg:h-72">
                <img
                  src={resolvedImage}
                  alt={resolvedImageAlt}
                  data-wf-image="imageUrl"
                  className="h-full w-full object-cover"
                />
                {/* Vignette bottom fade — single stop under 60% */}
                <div
                  className="absolute inset-x-0 bottom-0 h-24"
                  style={{
                    background: `linear-gradient(to top, color-mix(in srgb, ${sectionBg} 60%, transparent), transparent)`,
                  }}
                  aria-hidden
                />
              </div>
            )}

            <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <span
                  className="text-xs font-semibold uppercase tracking-wide"
                  style={{ color: textFaint }}
                  data-wf-path="phoneCardLabel"
                >
                  {resolvedPhoneCardLabel}
                </span>
                <span
                  className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase"
                  style={{
                    backgroundColor: accentColor,
                    color: "#ffffff",
                  }}
                  data-wf-path="experienceLabel"
                >
                  {resolvedExperienceLabel}
                </span>
              </div>

              <a
                href={telHref}
                data-wf-tel="phone"
                className="mt-3 flex items-center gap-3 rounded-xl border p-4 transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: `color-mix(in srgb, ${sectionBg} 78%, ${primaryColor})`,
                  borderColor: cardBorder,
                }}
              >
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                  style={{ backgroundColor: primaryColor }}
                >
                  <Phone color="#ffffff" className="h-5 w-5" />
                </span>
                <span className="flex flex-col text-left">
                  <span
                    className="text-xl font-bold tracking-tight sm:text-2xl"
                    style={{ color: textPrimary }}
                    data-wf-path="phone"
                  >
                    {resolvedPhone}
                  </span>
                  <span
                    className="text-xs"
                    style={{ color: textFaint }}
                    data-wf-path="locationByline"
                  >
                    {resolvedLocationByline}
                  </span>
                </span>
              </a>

              <div
                className="mt-4 h-px w-full"
                style={{
                  backgroundColor: `color-mix(in srgb, ${accentColor} 40%, transparent)`,
                }}
                aria-hidden
              />

              <p
                className="mt-4 text-sm leading-relaxed"
                style={{ color: textMuted }}
                data-wf-path="heritageCaption"
              >
                {resolvedHeritageCaption}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export const imageSlots = { type: "single", field: "imageUrl", field_aliases: ["imageUrl", "backgroundImageUrl"] };