"use client";

import type { ArchitectHeroProps } from "@/components/blocks/architectProps";
import { motion } from "framer-motion";
import Link from "next/link";
import { Phone, MapPin, Clock, ShieldCheck } from "lucide-react";
import { isLight } from "@/lib/colorUtils";

type JlrPlumbingHero1Props = ArchitectHeroProps & {
  eyebrow?: string;
  description?: string;
  ctaLink?: string;
  variant?: string;
  logoUrl?: string;
  backgroundImageUrl?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function JlrPlumbingHero1({
  sectionBackground = "#fafaf8",
  backgroundColor = "#ffffff",
  primaryColor = "#154688",
  accentColor = "#045cb4",
  eyebrow = "Get in Touch",
  headline = "Contact JLR Plumbing",
  heading,
  subheadline,
  subheading,
  description = "Reach out for same-day water heater installation, repairs, or any plumbing service throughout Spokane and surrounding communities.",
  ctaText = "Call Now: 509-472-5655",
  ctaHref,
  ctaLink,
  secondaryCtaText,
  secondaryCtaHref,
  phone = "509-472-5655",
  reassuranceCaption,
  phoneCardLabel = "Speak with a master plumber",
  availabilityLabel = "Same-day service available",
  heritageCaption,
  trustBadges,
  locationByline = "JLR Plumbing · Spokane, WA",
  servingSinceLabel = "Serving Spokane for 20+ years",
  experienceLabel = "30+ years of hands-on plumbing expertise",
  serviceAreaLabel = "Spokane & surrounding communities",
  serviceChips = [
    "Water Heater Installation",
    "Tankless Water Heaters",
    "Water Filtration",
    "Commercial Plumbing",
  ],
  imageUrl,
  imageAlt = "JLR Plumbing water heater service in Spokane",
  backgroundImageUrl,
  logoUrl,
  variant,
}: JlrPlumbingHero1Props) {
  const sectionBg = sectionBackground || backgroundColor;
  const bgIsLight = isLight(sectionBg);
  const textPrimary = bgIsLight ? "#0a0a0a" : "#ffffff";
  const textSecondary = bgIsLight ? "#404040" : "#e5e5e5";
  const textMuted = bgIsLight ? "#525252" : "#a3a3a3";

  const displayHeadline = headline ?? heading;
  const displaySubheadline = subheadline ?? subheading;
  const displayImage = imageUrl || backgroundImageUrl;

  const phoneDigits = (phone || "").replace(/\D/g, "");
  const telHref = phoneDigits ? `tel:${phoneDigits}` : undefined;
  const primaryHref = ctaHref ?? ctaLink ?? telHref ?? "#";
  const isPrimaryTel = primaryHref.startsWith("tel:");

  const cardBg = `color-mix(in srgb, ${sectionBg} 90%, ${primaryColor})`;
  const cardBorder = `color-mix(in srgb, ${sectionBg} 78%, ${primaryColor})`;
  const chipBg = `color-mix(in srgb, ${sectionBg} 85%, ${accentColor})`;
  const dividerColor = `${accentColor}33`;

  const chips = (serviceChips || []).filter((s) => typeof s === "string" && s.length > 0);
  const badges = (trustBadges || []).filter((b) => typeof b === "string" && b.length > 0);

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: sectionBg }}
    >
      {/* Subtle brand-tinted top edge */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ backgroundColor: dividerColor }}
        aria-hidden
      />

      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: text column, left-aligned */}
          <div className="lg:col-span-7">
            {logoUrl ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="mb-6"
              >
                <img
                  src={logoUrl}
                  data-wf-image="logoUrl"
                  alt="JLR Plumbing logo"
                  className="h-12 w-auto object-contain"
                />
              </motion.div>
            ) : null}

            {eyebrow ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5"
                style={{
                  backgroundColor: chipBg,
                  border: `1px solid ${accentColor}33`,
                }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: accentColor }}
                  aria-hidden
                />
                <span
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{ color: accentColor }}
                  data-wf-path="eyebrow"
                >
                  {eyebrow}
                </span>
              </motion.div>
            ) : null}

            {displayHeadline ? (
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05, ease: EASE }}
                className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl"
                style={{ color: textPrimary }}
                data-wf-path="headline"
              >
                {displayHeadline}
              </motion.h1>
            ) : null}

            {displaySubheadline ? (
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
                className="mt-4 max-w-xl text-lg font-medium md:text-xl"
                style={{ color: textSecondary }}
                data-wf-path="subheadline"
              >
                {displaySubheadline}
              </motion.p>
            ) : null}

            {description ? (
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
                className="mt-5 max-w-xl text-base leading-relaxed md:text-lg"
                style={{ color: textSecondary }}
                data-wf-path="description"
              >
                {description}
              </motion.p>
            ) : null}

            {/* Meta row: location + experience */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: EASE }}
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm"
              style={{ color: textMuted }}
            >
              {locationByline ? (
                <span className="inline-flex items-center gap-2">
                  <MapPin color={accentColor} className="h-4 w-4" />
                  <span data-wf-path="locationByline">{locationByline}</span>
                </span>
              ) : null}
              {servingSinceLabel ? (
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck color={accentColor} className="h-4 w-4" />
                  <span data-wf-path="servingSinceLabel">{servingSinceLabel}</span>
                </span>
              ) : null}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              {ctaText ? (
                <Link
                  href={primaryHref}
                  {...(isPrimaryTel
                    ? { "data-wf-tel": "phone" }
                    : { "data-wf-href": "ctaHref" })}
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-4 text-base font-semibold text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] md:text-lg"
                  style={{
                    backgroundColor: primaryColor,
                    boxShadow: `0 12px 32px -12px ${primaryColor}80`,
                  }}
                >
                  <Phone color="#ffffff" className="h-5 w-5" />
                  <span data-wf-path="ctaText">{ctaText}</span>
                </Link>
              ) : null}

              {secondaryCtaText && secondaryCtaHref ? (
                <Link
                  href={secondaryCtaHref}
                  data-wf-href="secondaryCtaHref"
                  className="inline-flex items-center justify-center rounded-xl px-6 py-4 text-base font-semibold transition-colors md:text-lg"
                  style={{
                    color: primaryColor,
                    border: `1.5px solid ${accentColor}55`,
                    backgroundColor: `color-mix(in srgb, ${sectionBg} 92%, ${accentColor})`,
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
                transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
                className="mt-4 text-sm"
                style={{ color: textMuted }}
                data-wf-path="reassuranceCaption"
              >
                {reassuranceCaption}
              </motion.p>
            ) : null}

            {/* Service chips */}
            {chips.length > 0 ? (
              <motion.ul
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35, ease: EASE }}
                className="mt-8 flex flex-wrap gap-2"
              >
                {chips.map((chip, i) => (
                  <li
                    key={`${chip}-${i}`}
                    className="inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-medium md:text-sm"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${sectionBg} 88%, ${primaryColor})`,
                      color: textPrimary,
                      border: `1px solid ${primaryColor}22`,
                    }}
                  >
                    <span
                      className="mr-2 h-1 w-1 rounded-full"
                      style={{ backgroundColor: accentColor }}
                      aria-hidden
                    />
                    <span data-wf-path={`serviceChips.${i}`}>{chip}</span>
                  </li>
                ))}
              </motion.ul>
            ) : null}
          </div>

          {/* RIGHT: image + info card stack (asymmetric column) */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
              className="relative"
            >
              {displayImage ? (
                <div
                  className="relative overflow-hidden rounded-3xl shadow-xl"
                  style={{
                    border: `1px solid ${cardBorder}`,
                  }}
                >
                  <img
                    src={displayImage}
                    data-wf-image="imageUrl"
                    alt={imageAlt}
                    className="h-[380px] w-full object-cover md:h-[460px] lg:h-[520px]"
                  />
                  {/* light vignette — well under 60% ceiling */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: `linear-gradient(to top, ${primaryColor}55 0%, transparent 45%)`,
                    }}
                    aria-hidden
                  />

                  {/* Floating phone card at bottom */}
                  <div className="absolute inset-x-4 bottom-4 md:inset-x-6 md:bottom-6">
                    <div
                      className="rounded-2xl p-4 md:p-5"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${sectionBg} 92%, ${primaryColor})`,
                        border: `1px solid ${cardBorder}`,
                        boxShadow: `0 20px 50px -20px ${primaryColor}55`,
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                          style={{ backgroundColor: primaryColor }}
                        >
                          <Phone color="#ffffff" className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          {phoneCardLabel ? (
                            <div
                              className="text-xs font-medium"
                              style={{ color: textMuted }}
                              data-wf-path="phoneCardLabel"
                            >
                              {phoneCardLabel}
                            </div>
                          ) : null}
                          {phone ? (
                            <Link
                              href={telHref || "#"}
                              data-wf-tel="phone"
                              className="block text-lg font-bold tracking-tight md:text-xl"
                              style={{ color: textPrimary }}
                            >
                              <span data-wf-path="phone">{phone}</span>
                            </Link>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}

              {/* Info panel below image */}
              <div
                className="mt-5 rounded-2xl p-5 md:p-6"
                style={{
                  backgroundColor: cardBg,
                  border: `1px solid ${cardBorder}`,
                }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${sectionBg} 80%, ${accentColor})`,
                    }}
                  >
                    <Clock color={accentColor} className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    {availabilityLabel ? (
                      <div
                        className="text-sm font-semibold"
                        style={{ color: textPrimary }}
                        data-wf-path="availabilityLabel"
                      >
                        {availabilityLabel}
                      </div>
                    ) : null}
                    {experienceLabel ? (
                      <div
                        className="mt-1 text-sm"
                        style={{ color: textSecondary }}
                        data-wf-path="experienceLabel"
                      >
                        {experienceLabel}
                      </div>
                    ) : null}
                  </div>
                </div>

                {serviceAreaLabel ? (
                  <>
                    <div
                      className="my-4 h-px w-full"
                      style={{ backgroundColor: dividerColor }}
                      aria-hidden
                    />
                    <div className="flex items-center gap-2">
                      <MapPin color={accentColor} className="h-4 w-4" />
                      <span
                        className="text-sm"
                        style={{ color: textSecondary }}
                        data-wf-path="serviceAreaLabel"
                      >
                        {serviceAreaLabel}
                      </span>
                    </div>
                  </>
                ) : null}
              </div>

              {/* Trust badges row */}
              {badges.length > 0 ? (
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                  {badges.map((badge, i) => (
                    <span
                      key={`${badge}-${i}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium"
                      style={{ color: textMuted }}
                    >
                      <ShieldCheck color={accentColor} className="h-3.5 w-3.5" />
                      <span data-wf-path={`trustBadges.${i}`}>{badge}</span>
                    </span>
                  ))}
                </div>
              ) : null}

              {heritageCaption ? (
                <p
                  className="mt-4 text-xs italic"
                  style={{ color: textMuted }}
                  data-wf-path="heritageCaption"
                >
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

export const imageSlots = {
  type: "single" as const,
  field: "imageUrl",
  field_aliases: ["imageUrl", "backgroundImageUrl"],
};