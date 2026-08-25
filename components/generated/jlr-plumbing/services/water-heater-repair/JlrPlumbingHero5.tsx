"use client";

import type { ArchitectHeroProps } from "@/components/blocks/architectProps";
import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle2, Phone, ShieldCheck, Wrench } from "lucide-react";
import { isLight } from "@/lib/colorUtils";

type JlrPlumbingHero5Props = ArchitectHeroProps & {
  decisionPoints?: string[];
  assessmentLabel?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function JlrPlumbingHero5({
  eyebrow = "Repair or Replace?",
  headline = "We Help You Make the Right Decision",
  heading,
  subheadline,
  body,
  ctaText = "Get Expert Assessment",
  ctaLink,
  ctaHref,
  secondaryCtaText,
  secondaryCtaHref,
  reassuranceCaption = "Honest recommendations from a master journeyman plumber—never a hard sell.",
  phoneCardLabel,
  availabilityLabel = "Same-day water heater service in Spokane",
  heritageCaption,
  trustBadges = [
    "20+ years serving Spokane",
    "Master journeyman plumber",
    "Transparent, honest pricing",
  ],
  locationByline = "JLR Plumbing · Spokane, WA",
  servingSinceLabel,
  experienceLabel = "30+ years of plumbing experience",
  serviceAreaLabel,
  serviceChips = [
    "Water Heater Repair",
    "Water Heater Replacement",
    "Tankless Water Heaters",
    "Water Filtration",
  ],
  phone,
  imageUrl,
  imageAlt = "Water heater inspection and diagnosis",
  imagePosition = "right",
  primaryColor = "#154688",
  backgroundColor = "#ffffff",
  accentColor = "#045cb4",
  sectionBackground,
  decisionPoints = [
    "Evaluate age, repair history, and unit condition",
    "Compare repair costs against long-term value",
    "Fair-price repairs when replacement isn't needed",
  ],
  assessmentLabel = "Free honest evaluation",
}: JlrPlumbingHero5Props) {
  const bg = sectionBackground || backgroundColor || "#ffffff";
  const bgIsLight = isLight(bg);
  const textPrimary = bgIsLight ? "#0a0a0a" : "#ffffff";
  const textMuted = bgIsLight ? "#404040" : "rgba(255,255,255,0.8)";
  const textSubtle = bgIsLight ? "#525252" : "rgba(255,255,255,0.7)";

  const displayHeadline = headline || heading;
  const displayCtaHref = ctaHref || ctaLink || "/contact";
  const primaryCtaTextColor = isLight(accentColor) ? "#0a0a0a" : "#ffffff";
  const imageOnRight = imagePosition !== "left";

  const cardBg = `color-mix(in srgb, ${bg} 92%, ${primaryColor})`;
  const cardBorder = `color-mix(in srgb, ${bg} 80%, ${primaryColor})`;
  const chipBg = `color-mix(in srgb, ${bg} 88%, ${accentColor})`;
  const eyebrowBg = `color-mix(in srgb, ${bg} 82%, ${accentColor})`;
  const dividerBg = `color-mix(in srgb, ${primaryColor} 20%, transparent)`;

  const telHref = phone ? `tel:${phone.replace(/\D/g, "")}` : undefined;

  return (
    <section
      className="relative w-full overflow-hidden py-16 md:py-24 lg:py-28"
      style={{ backgroundColor: bg }}
    >
      {/* Subtle brand tint corner */}
      <div
        className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full"
        style={{
          background: `radial-gradient(closest-side, color-mix(in srgb, ${primaryColor} 14%, transparent), transparent 70%)`,
        }}
        aria-hidden
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
        {/* TEXT COLUMN */}
        <div
          className={`lg:col-span-6 ${imageOnRight ? "lg:order-1" : "lg:order-2"}`}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest"
            style={{
              backgroundColor: eyebrowBg,
              color: accentColor,
              border: `1px solid ${cardBorder}`,
            }}
          >
            <Wrench className="h-3.5 w-3.5" color={accentColor} />
            <span data-wf-path="eyebrow">{eyebrow}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            className="mt-5 text-left text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl"
            style={{ color: textPrimary }}
            data-wf-path="headline"
          >
            {displayHeadline}
          </motion.h1>

          {locationByline ? (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
              className="mt-4 text-sm font-medium tracking-wide"
              style={{ color: accentColor }}
              data-wf-path="locationByline"
            >
              {locationByline}
            </motion.p>
          ) : null}

          {body ? (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed md:text-lg"
              style={{ color: textMuted }}
              data-wf-path="body"
            >
              {body}
            </motion.p>
          ) : subheadline ? (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed md:text-lg"
              style={{ color: textMuted }}
              data-wf-path="subheadline"
            >
              {subheadline}
            </motion.p>
          ) : null}

          {/* Decision checklist */}
          {decisionPoints.length > 0 ? (
            <motion.ul
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
              className="mt-7 space-y-3"
            >
              {decisionPoints.map((point, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm md:text-base"
                  style={{ color: textPrimary }}
                >
                  <span
                    className="mt-0.5 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full"
                    style={{
                      backgroundColor: chipBg,
                      border: `1px solid ${cardBorder}`,
                    }}
                    aria-hidden
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" color={accentColor} />
                  </span>
                  <span data-wf-path={`decisionPoints.${i}`}>{point}</span>
                </li>
              ))}
            </motion.ul>
          ) : null}

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: EASE }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link
              href={displayCtaHref}
              data-wf-href="ctaHref"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-semibold shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.99]"
              style={{
                backgroundColor: accentColor,
                color: primaryCtaTextColor,
                boxShadow: `0 10px 30px -12px ${accentColor}80`,
              }}
            >
              <ShieldCheck
                className="h-4 w-4"
                color={primaryCtaTextColor}
              />
              <span data-wf-path="ctaText">{ctaText}</span>
            </Link>

            {phone && telHref ? (
              <a
                href={telHref}
                data-wf-tel="phone"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-semibold transition-colors"
                style={{
                  backgroundColor: "transparent",
                  color: textPrimary,
                  border: `1.5px solid ${cardBorder}`,
                }}
              >
                <Phone className="h-4 w-4" color={accentColor} />
                <span data-wf-path="phone">{phone}</span>
              </a>
            ) : secondaryCtaText && secondaryCtaHref ? (
              <Link
                href={secondaryCtaHref}
                data-wf-href="secondaryCtaHref"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-semibold transition-colors"
                style={{
                  backgroundColor: "transparent",
                  color: textPrimary,
                  border: `1.5px solid ${cardBorder}`,
                }}
              >
                <span data-wf-path="secondaryCtaText">{secondaryCtaText}</span>
              </Link>
            ) : null}
          </motion.div>

          {reassuranceCaption ? (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.36, ease: EASE }}
              className="mt-5 max-w-md text-sm"
              style={{ color: textSubtle }}
              data-wf-path="reassuranceCaption"
            >
              {reassuranceCaption}
            </motion.p>
          ) : null}

          {/* Trust row */}
          {trustBadges.length > 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium md:text-sm"
            >
              {trustBadges.map((badge, i) => (
                <div key={i} className="flex items-center gap-2">
                  {i > 0 ? (
                    <span
                      className="h-3 w-px"
                      style={{ backgroundColor: dividerBg }}
                      aria-hidden
                    />
                  ) : null}
                  <span
                    style={{ color: textMuted }}
                    data-wf-path={`trustBadges.${i}`}
                  >
                    {badge}
                  </span>
                </div>
              ))}
            </motion.div>
          ) : null}
        </div>

        {/* IMAGE COLUMN */}
        <div
          className={`lg:col-span-6 ${imageOnRight ? "lg:order-2" : "lg:order-1"}`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="relative"
          >
            {/* Accent frame */}
            <div
              className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-3xl lg:block"
              style={{
                backgroundColor: `color-mix(in srgb, ${bg} 78%, ${primaryColor})`,
                border: `1px solid ${cardBorder}`,
              }}
              aria-hidden
            />

            <div
              className="relative overflow-hidden rounded-3xl shadow-2xl"
              style={{
                border: `1px solid ${cardBorder}`,
              }}
            >
              <img
                src={imageUrl}
                alt={imageAlt}
                data-wf-image="imageUrl"
                className="h-[380px] w-full object-cover md:h-[460px] lg:h-[540px]"
              />

              {/* Bottom-left floating card */}
              <div
                className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl p-4 md:right-auto md:max-w-xs"
                style={{
                  backgroundColor: cardBg,
                  border: `1px solid ${cardBorder}`,
                  boxShadow: `0 20px 40px -20px color-mix(in srgb, ${primaryColor} 40%, transparent)`,
                }}
              >
                <div
                  className="flex h-11 w-11 flex-none items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: accentColor,
                  }}
                  aria-hidden
                >
                  <ShieldCheck
                    className="h-5 w-5"
                    color={isLight(accentColor) ? "#0a0a0a" : "#ffffff"}
                  />
                </div>
                <div className="min-w-0">
                  <div
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: accentColor }}
                    data-wf-path="assessmentLabel"
                  >
                    {assessmentLabel}
                  </div>
                  {experienceLabel ? (
                    <div
                      className="mt-0.5 truncate text-sm font-semibold"
                      style={{ color: textPrimary }}
                      data-wf-path="experienceLabel"
                    >
                      {experienceLabel}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>

            {/* Availability strip below image */}
            {availabilityLabel ? (
              <div
                className="mt-5 flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium"
                style={{
                  backgroundColor: chipBg,
                  border: `1px solid ${cardBorder}`,
                  color: textPrimary,
                }}
              >
                <span
                  className="inline-block h-2 w-2 flex-none rounded-full"
                  style={{ backgroundColor: accentColor }}
                  aria-hidden
                />
                <span data-wf-path="availabilityLabel">{availabilityLabel}</span>
              </div>
            ) : null}

            {/* Service chips */}
            {serviceChips.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {serviceChips.map((chip, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center rounded-full px-3 py-1.5 text-xs font-medium"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${bg} 90%, ${primaryColor})`,
                      border: `1px solid ${cardBorder}`,
                      color: textPrimary,
                    }}
                    data-wf-path={`serviceChips.${i}`}
                  >
                    {chip}
                  </span>
                ))}
              </div>
            ) : null}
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