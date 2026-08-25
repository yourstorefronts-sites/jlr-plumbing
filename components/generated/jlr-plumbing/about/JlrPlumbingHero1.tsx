"use client";

import type { ArchitectHeroProps } from "@/components/blocks/architectProps";
import { motion } from "framer-motion";
import Link from "next/link";
import { Phone, Flame, Wrench, ShieldCheck } from "lucide-react";
import { isLight } from "@/lib/colorUtils";

type JlrPlumbingHero1Props = ArchitectHeroProps & {
  logoUrl?: string;
  imagePosition?: "left" | "right";
  body?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function JlrPlumbingHero1({
  eyebrow = "About JLR Plumbing",
  headline,
  heading,
  subheadline,
  subheading,
  body,
  ctaText,
  ctaHref,
  secondaryCtaText,
  secondaryCtaHref,
  reassuranceCaption,
  phoneCardLabel,
  availabilityLabel,
  heritageCaption,
  trustBadges,
  locationByline,
  servingSinceLabel,
  experienceLabel,
  serviceAreaLabel,
  serviceChips,
  phone,
  imageUrl,
  imageAlt = "Professional plumber installing water heater in Spokane home",
  imagePosition = "right",
  logoUrl,
  primaryColor = "#154688",
  backgroundColor = "#ffffff",
  accentColor = "#045cb4",
  sectionBackground,
}: JlrPlumbingHero1Props) {
  const bg = sectionBackground || backgroundColor || "#fafaf8";
  const bgIsLight = isLight(bg);
  const textPrimary = bgIsLight ? "#0a0a0a" : "#ffffff";
  const textMuted = bgIsLight ? "#3f3f46" : "#e4e4e7";
  const textSubtle = bgIsLight ? "#525b6a" : "#a1a1aa";

  const displayHeadline = headline ?? heading ?? "Spokane's Water Heater Specialists for Over 20 Years";
  const displaySub = subheadline ?? subheading;
  const displayBody = body;

  const telDigits = (phone || "").replace(/\D/g, "");
  const telHref = telDigits ? `tel:${telDigits}` : undefined;

  const isImageRight = imagePosition !== "left";

  const cardBg = `color-mix(in srgb, ${bg} 88%, ${primaryColor})`;
  const cardBorder = `color-mix(in srgb, ${bg} 78%, ${primaryColor})`;
  const chipBg = `color-mix(in srgb, ${bg} 82%, ${accentColor})`;
  const chipBorder = `color-mix(in srgb, ${bg} 70%, ${accentColor})`;

  const defaultChips = ["Water Heaters", "Tankless Systems", "Water Filtration", "Commercial Plumbing"];
  const chips = serviceChips && serviceChips.length > 0 ? serviceChips : defaultChips;

  const defaultBadges = ["Master Journeyman", "20+ Years in Spokane", "Same-Day Install"];
  const badges = trustBadges && trustBadges.length > 0 ? trustBadges : defaultBadges;

  const featureItems: { icon: typeof Flame; label: string; sub: string }[] = [
    {
      icon: Flame,
      label: experienceLabel || "30+ years hands-on experience",
      sub: "Master journeyman on every job",
    },
    {
      icon: Wrench,
      label: servingSinceLabel || "Serving Spokane since 2004",
      sub: "Family-owned by John & Hallie",
    },
    {
      icon: ShieldCheck,
      label: serviceAreaLabel || "Water heater specialists",
      sub: "Same-day installation available",
    },
  ];

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: bg }}
    >
      {/* Subtle brand-tinted grid pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(to right, ${primaryColor}0d 1px, transparent 1px), linear-gradient(to bottom, ${primaryColor}0d 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          maskImage: `radial-gradient(ellipse at center, ${primaryColor} 40%, transparent 85%)`,
          WebkitMaskImage: `radial-gradient(ellipse at center, ${primaryColor} 40%, transparent 85%)`,
        }}
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-12 lg:gap-14">
        {/* TEXT COLUMN */}
        <div
          className={`flex flex-col justify-center lg:col-span-6 ${
            isImageRight ? "lg:order-1" : "lg:order-2"
          }`}
        >
          {logoUrl ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="mb-6 flex items-center gap-3"
            >
              <img
                src={logoUrl}
                data-wf-image="logoUrl"
                alt=""
                aria-hidden
                className="h-12 w-auto object-contain"
              />
            </motion.div>
          ) : null}

          {eyebrow ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border px-4 py-1.5"
              style={{
                backgroundColor: chipBg,
                borderColor: chipBorder,
              }}
            >
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: accentColor }}
              />
              <span
                data-wf-path="eyebrow"
                className="text-xs font-semibold uppercase tracking-[0.14em]"
                style={{ color: accentColor }}
              >
                {eyebrow}
              </span>
            </motion.div>
          ) : null}

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: EASE }}
            data-wf-path="headline"
            className="text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl"
            style={{ color: textPrimary }}
          >
            {displayHeadline}
          </motion.h1>

          {displaySub ? (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
              data-wf-path="subheadline"
              className="mt-5 max-w-xl text-lg leading-relaxed md:text-xl"
              style={{ color: textMuted }}
            >
              {displaySub}
            </motion.p>
          ) : null}

          {displayBody ? (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
              data-wf-path="body"
              className="mt-5 max-w-xl text-base leading-relaxed"
              style={{ color: textMuted }}
            >
              {displayBody}
            </motion.p>
          ) : null}

          {locationByline ? (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16, ease: EASE }}
              data-wf-path="locationByline"
              className="mt-4 text-sm font-medium"
              style={{ color: textSubtle }}
            >
              {locationByline}
            </motion.p>
          ) : null}

          {/* Service chips */}
          {chips.length > 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
              className="mt-7 flex flex-wrap gap-2"
            >
              {chips.map((chip, i) => (
                <span
                  key={`${chip}-${i}`}
                  data-wf-path={`serviceChips.${i}`}
                  className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold"
                  style={{
                    backgroundColor: chipBg,
                    borderColor: chipBorder,
                    color: textPrimary,
                  }}
                >
                  {chip}
                </span>
              ))}
            </motion.div>
          ) : null}

          {/* CTAs — trailing edge asymmetry: text left, actions row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: EASE }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            {telHref ? (
              <a
                href={telHref}
                data-wf-tel="phone"
                className="inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-4 text-base font-bold shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  backgroundColor: primaryColor,
                  color: isLight(primaryColor) ? "#0a0a0a" : "#ffffff",
                }}
              >
                <Phone
                  color={isLight(primaryColor) ? "#0a0a0a" : "#ffffff"}
                  className="h-4 w-4"
                />
                <span data-wf-path="phone">{phone || "Call Us"}</span>
              </a>
            ) : ctaText && ctaHref ? (
              <Link
                href={ctaHref}
                data-wf-href="ctaHref"
                className="inline-flex items-center justify-center rounded-2xl px-6 py-4 text-base font-bold shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  backgroundColor: primaryColor,
                  color: isLight(primaryColor) ? "#0a0a0a" : "#ffffff",
                }}
              >
                <span data-wf-path="ctaText">{ctaText}</span>
              </Link>
            ) : null}

            {secondaryCtaText && secondaryCtaHref ? (
              <Link
                href={secondaryCtaHref}
                data-wf-href="secondaryCtaHref"
                className="inline-flex items-center justify-center rounded-2xl border-2 px-6 py-4 text-base font-bold transition-colors"
                style={{
                  borderColor: accentColor,
                  color: accentColor,
                  backgroundColor: "transparent",
                }}
              >
                <span data-wf-path="secondaryCtaText">{secondaryCtaText}</span>
              </Link>
            ) : null}
          </motion.div>

          {reassuranceCaption ? (
            <p
              data-wf-path="reassuranceCaption"
              className="mt-4 text-sm"
              style={{ color: textSubtle }}
            >
              {reassuranceCaption}
            </p>
          ) : null}

          {/* Trust badges row */}
          {badges.length > 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t pt-6"
              style={{
                borderColor: `color-mix(in srgb, ${bg} 75%, ${primaryColor})`,
              }}
            >
              {badges.map((badge, i) => (
                <div
                  key={`${badge}-${i}`}
                  className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: textSubtle }}
                >
                  <ShieldCheck color={accentColor} className="h-3.5 w-3.5" />
                  <span data-wf-path={`trustBadges.${i}`}>{badge}</span>
                </div>
              ))}
            </motion.div>
          ) : null}
        </div>

        {/* IMAGE COLUMN */}
        <div
          className={`relative lg:col-span-6 ${
            isImageRight ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="relative"
          >
            {/* Offset frame accent */}
            <div
              aria-hidden
              className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-3xl md:block"
              style={{
                backgroundColor: `color-mix(in srgb, ${bg} 78%, ${primaryColor})`,
              }}
            />

            <div
              className="relative overflow-hidden rounded-3xl shadow-2xl"
              style={{
                border: `1px solid ${cardBorder}`,
              }}
            >
              <img
                src={imageUrl}
                data-wf-image="imageUrl"
                alt={imageAlt}
                className="h-full max-h-[620px] w-full object-cover"
              />

              {/* Bottom-anchored info panel — occupies part of image, not full overlay */}
              {(phoneCardLabel || availabilityLabel || heritageCaption) ? (
                <div className="absolute inset-x-4 bottom-4 md:inset-x-5 md:bottom-5">
                  <div
                    className="rounded-2xl border p-4 md:p-5"
                    style={{
                      backgroundColor: cardBg,
                      borderColor: cardBorder,
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                        style={{ backgroundColor: accentColor }}
                      >
                        <Flame
                          color={isLight(accentColor) ? "#0a0a0a" : "#ffffff"}
                          className="h-5 w-5"
                        />
                      </div>
                      <div className="min-w-0">
                        {phoneCardLabel ? (
                          <div
                            data-wf-path="phoneCardLabel"
                            className="text-sm font-bold leading-snug"
                            style={{ color: textPrimary }}
                          >
                            {phoneCardLabel}
                          </div>
                        ) : null}
                        {availabilityLabel ? (
                          <div
                            data-wf-path="availabilityLabel"
                            className="mt-1 text-xs font-medium"
                            style={{ color: accentColor }}
                          >
                            {availabilityLabel}
                          </div>
                        ) : null}
                        {heritageCaption ? (
                          <div
                            data-wf-path="heritageCaption"
                            className="mt-1 text-xs"
                            style={{ color: textSubtle }}
                          >
                            {heritageCaption}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </motion.div>

          {/* Feature stack — differentiated cards (first emphasized) */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.08, delayChildren: 0.35 } },
            }}
            className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {featureItems.map((item, i) => {
              const isPrimary = i === 0;
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
                  }}
                  className={`rounded-2xl border p-4 ${isPrimary ? "sm:col-span-1" : ""}`}
                  style={{
                    backgroundColor: isPrimary
                      ? `color-mix(in srgb, ${bg} 72%, ${primaryColor})`
                      : cardBg,
                    borderColor: cardBorder,
                  }}
                >
                  <div className="flex items-center gap-2">
                    <Icon
                      color={isPrimary ? accentColor : primaryColor}
                      className="h-4 w-4"
                    />
                    <div
                      className="text-sm font-bold leading-snug"
                      style={{ color: textPrimary }}
                    >
                      {item.label}
                    </div>
                  </div>
                  <div
                    className="mt-1.5 text-xs"
                    style={{ color: textSubtle }}
                  >
                    {item.sub}
                  </div>
                </motion.div>
              );
            })}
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