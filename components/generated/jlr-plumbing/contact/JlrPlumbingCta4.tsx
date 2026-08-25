"use client";

import type { ArchitectCtaProps } from "@/components/blocks/architectProps";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock, ShieldCheck, Wrench } from "lucide-react";
import { isLight } from "@/lib/colorUtils";

type JlrPlumbingCta4Props = ArchitectCtaProps & {
  contactInfo?: {
    phone?: string;
    address?: string;
    email?: string;
  };
  ctaLink?: string;
  buttonText?: string;
  imageUrl?: string;
  backgroundImageUrl?: string;
  logoUrl?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function JlrPlumbingCta4({
  sectionBackground,
  backgroundColor = "#ffffff",
  primaryColor = "#154688",
  accentColor = "#045cb4",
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
  contactInfo,
  imageUrl,
  backgroundImageUrl,
  imageAlt,
  logoUrl,
}: JlrPlumbingCta4Props) {
  const sectionBg = sectionBackground ?? backgroundColor ?? "#045cb4";
  const bgIsLight = isLight(sectionBg);

  const resolvedHeadline = headline ?? heading ?? "Ready to Get Started?";
  const resolvedSubheadline =
    subheadline ?? subheading ?? "Call us today for same-day water heater installation throughout Spokane";
  const resolvedButtonText = ctaText ?? buttonText ?? "Call Now";
  const resolvedHref = ctaHref ?? ctaLink ?? "#contact";
  const resolvedSecondaryText = secondaryCtaText ?? "Learn More";
  const resolvedSecondaryHref = secondaryCtaHref ?? "#services";

  const resolvedPhone = phone ?? contactInfo?.phone;
  const telHref = resolvedPhone ? `tel:${resolvedPhone.replace(/[^\d+]/g, "")}` : resolvedHref;
  const resolvedAddress = contactInfo?.address;
  const resolvedImage = imageUrl ?? backgroundImageUrl;

  const textOnPrimary = isLight(primaryColor) ? "#0a0a0a" : "#ffffff";
  const textOnAccent = isLight(accentColor) ? "#0a0a0a" : "#ffffff";
  const textPrimary = bgIsLight ? "text-zinc-900" : "text-white";
  const textSecondary = bgIsLight ? "text-zinc-700" : "text-white/85";
  const textMuted = bgIsLight ? "text-zinc-600" : "text-white/70";

  // Rule 21: visible surfaces derived from sectionBg
  const cardBg = `color-mix(in srgb, ${sectionBg} 88%, ${primaryColor})`;
  const emphasisCardBg = `color-mix(in srgb, ${sectionBg} 75%, ${primaryColor})`;
  const cardBorder = `color-mix(in srgb, ${sectionBg} 78%, ${primaryColor})`;

  const trustItems = [
    {
      icon: ShieldCheck,
      label: licenseLabel ?? "Licensed Master Plumber",
    },
    {
      icon: Clock,
      label: availabilityLabel ?? "Same-Day Installation",
    },
    {
      icon: Wrench,
      label: experienceLabel ?? "30+ Years Experience",
    },
  ];

  return (
    <section
      className="relative w-full overflow-hidden px-4 py-20 md:px-8 md:py-28"
      style={{ backgroundColor: sectionBg }}
    >
      {/* Subtle brand-tinted grid pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(${accentColor}22 1px, transparent 1px), linear-gradient(90deg, ${accentColor}22 1px, transparent 1px)`,
          backgroundSize: "56px 56px",
          maskImage: `linear-gradient(180deg, ${primaryColor} 0%, transparent 100%)`,
          WebkitMaskImage: `linear-gradient(180deg, ${primaryColor} 0%, transparent 100%)`,
          opacity: 0.35,
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* LEFT — asymmetric text column (Rule 20 alignment variety) */}
        <div className="flex flex-col items-start justify-center lg:col-span-7">
          {servingSinceLabel ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, ease: EASE }}
              className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5"
              style={{
                backgroundColor: `color-mix(in srgb, ${sectionBg} 80%, ${accentColor})`,
                border: `1px solid ${cardBorder}`,
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: accentColor }}
                aria-hidden
              />
              <span
                className={`text-xs font-medium uppercase tracking-wider ${textSecondary}`}
                data-wf-path="servingSinceLabel"
              >
                {servingSinceLabel}
              </span>
            </motion.div>
          ) : null}

          <motion.h2
            className={`font-sans text-4xl font-bold leading-tight tracking-tight ${textPrimary} md:text-5xl lg:text-6xl`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: EASE }}
            data-wf-path="headline"
          >
            {resolvedHeadline}
          </motion.h2>

          <motion.p
            className={`mt-5 max-w-xl text-lg leading-relaxed ${textSecondary} md:text-xl`}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            data-wf-path="subheadline"
          >
            {resolvedSubheadline}
          </motion.p>

          {reassuranceCaption ? (
            <motion.p
              className={`mt-4 max-w-xl text-sm leading-relaxed ${textMuted}`}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
              data-wf-path="reassuranceCaption"
            >
              {reassuranceCaption}
            </motion.p>
          ) : null}

          {/* CTAs — trailing-edge action on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href={telHref}
              data-wf-tel="phone"
              className="group inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-4 text-base font-semibold shadow-xl transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
              style={{
                backgroundColor: bgIsLight ? primaryColor : accentColor,
                color: bgIsLight ? textOnPrimary : textOnAccent,
              }}
            >
              <Phone
                className="h-5 w-5"
                color={bgIsLight ? textOnPrimary : textOnAccent}
              />
              <span data-wf-path="ctaText">{resolvedButtonText}</span>
            </a>

            <a
              href={resolvedSecondaryHref}
              data-wf-href="secondaryCtaHref"
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-semibold transition-colors ${textPrimary}`}
              style={{
                border: `1px solid ${cardBorder}`,
                backgroundColor: `color-mix(in srgb, ${sectionBg} 82%, ${primaryColor})`,
              }}
            >
              <span data-wf-path="secondaryCtaText">{resolvedSecondaryText}</span>
            </a>
          </motion.div>

          {/* Trust row */}
          <motion.ul
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.28, ease: EASE }}
            className="mt-10 grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {trustItems.map((item, i) => {
              const Icon = item.icon;
              const isEmphasis = i === 0;
              return (
                <li
                  key={i}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2.5"
                  style={{
                    backgroundColor: isEmphasis ? emphasisCardBg : cardBg,
                    border: `1px solid ${cardBorder}`,
                  }}
                >
                  <Icon className="h-4 w-4 shrink-0" color={accentColor} />
                  <span className={`text-xs font-medium leading-tight ${textPrimary}`}>
                    {item.label}
                  </span>
                </li>
              );
            })}
          </motion.ul>
        </div>

        {/* RIGHT — contact card column */}
        <motion.aside
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
          className="relative flex flex-col gap-4 lg:col-span-5"
        >
          {/* Anchor image */}
          {resolvedImage ? (
            <div
              className="relative overflow-hidden rounded-2xl"
              style={{ border: `1px solid ${cardBorder}` }}
            >
              <img
                src={resolvedImage}
                alt={imageAlt ?? "JLR Plumbing water heater service in Spokane"}
                data-wf-image="imageUrl"
                className="h-56 w-full object-cover md:h-64"
              />
              {/* Vignette — capped ≤ 60% (Rule 18) */}
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(180deg, transparent 40%, color-mix(in srgb, ${primaryColor} 55%, transparent) 100%)`,
                }}
              />
              {logoUrl ? (
                <div className="absolute bottom-4 left-4 rounded-lg px-3 py-2"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${sectionBg} 82%, ${primaryColor})`,
                  }}
                >
                  <img
                    src={logoUrl}
                    alt="JLR Plumbing logo"
                    className="h-8 w-auto object-contain"
                  />
                </div>
              ) : null}
            </div>
          ) : null}

          {/* Contact card — emphasis */}
          <div
            className="rounded-2xl p-6 md:p-7"
            style={{
              backgroundColor: emphasisCardBg,
              border: `1px solid ${cardBorder}`,
            }}
          >
            {phoneCardLabel ? (
              <div
                className={`mb-1 text-xs font-semibold uppercase tracking-wider ${textMuted}`}
                data-wf-path="phoneCardLabel"
              >
                {phoneCardLabel}
              </div>
            ) : (
              <div className={`mb-1 text-xs font-semibold uppercase tracking-wider ${textMuted}`}>
                Call the master plumber
              </div>
            )}

            {resolvedPhone ? (
              <a
                href={telHref}
                data-wf-tel="phone"
                className={`block text-3xl font-bold tracking-tight ${textPrimary} md:text-4xl`}
              >
                <span data-wf-path="phone">{resolvedPhone}</span>
              </a>
            ) : null}

            <div className="mt-5 space-y-3.5">
              {resolvedAddress ? (
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" color={accentColor} />
                  <span
                    className={`text-sm leading-relaxed ${textSecondary}`}
                    data-wf-path="contactInfo.address"
                  >
                    {resolvedAddress}
                  </span>
                </div>
              ) : null}

              {serviceAreaLabel ? (
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0" color={accentColor} />
                  <span
                    className={`text-sm leading-relaxed ${textSecondary}`}
                    data-wf-path="serviceAreaLabel"
                  >
                    {serviceAreaLabel}
                  </span>
                </div>
              ) : null}

              {locationByline ? (
                <div className="flex items-start gap-3">
                  <Wrench className="mt-0.5 h-4 w-4 shrink-0" color={accentColor} />
                  <span
                    className={`text-sm leading-relaxed ${textSecondary}`}
                    data-wf-path="locationByline"
                  >
                    {locationByline}
                  </span>
                </div>
              ) : null}
            </div>

            {(urgencyLabel || heritageCaption || servicesLabel) ? (
              <div
                className="mt-5 border-t pt-4"
                style={{ borderColor: `color-mix(in srgb, ${accentColor} 30%, transparent)` }}
              >
                {urgencyLabel ? (
                  <p
                    className={`text-sm font-semibold ${textPrimary}`}
                    data-wf-path="urgencyLabel"
                  >
                    {urgencyLabel}
                  </p>
                ) : null}
                {servicesLabel ? (
                  <p
                    className={`mt-1 text-xs ${textMuted}`}
                    data-wf-path="servicesLabel"
                  >
                    {servicesLabel}
                  </p>
                ) : null}
                {heritageCaption ? (
                  <p
                    className={`mt-1 text-xs ${textMuted}`}
                    data-wf-path="heritageCaption"
                  >
                    {heritageCaption}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
        </motion.aside>
      </div>
    </section>
  );
}

export const imageSlots = { type: "single", field: "imageUrl", field_aliases: ["imageUrl", "backgroundImageUrl"] };