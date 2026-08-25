"use client";

import type { ArchitectCtaProps } from "@/components/blocks/architectProps";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock, ShieldCheck, Wrench, CheckCircle2 } from "lucide-react";
import { isLight } from "@/lib/colorUtils";
import { useState } from "react";

type ContactInfoItem = {
  type?: string;
  label?: string;
  value?: string;
  link?: string;
};

type SideContent = {
  headline?: string;
  body?: string;
  contactInfo?: ContactInfoItem[];
};

type FormField = {
  name?: string;
  label?: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  options?: string[];
};

type JlrPlumbingCta2Props = ArchitectCtaProps & {
  title?: string;
  subtitle?: string;
  description?: string;
  submitButtonText?: string;
  showEmergencyCallout?: boolean;
  emergencyCalloutText?: string;
  emergencyText?: string;
  emergencyPhone?: string;
  fields?: FormField[];
  sideContent?: SideContent;
  imageUrl?: string;
  backgroundImageUrl?: string;
  logoUrl?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

function telHref(phone?: string): string {
  if (!phone) return "#";
  return `tel:${phone.replace(/[^0-9+]/g, "")}`;
}

export default function JlrPlumbingCta2({
  sectionBackground,
  backgroundColor = "#ffffff",
  primaryColor = "#154688",
  accentColor = "#045cb4",
  title = "Request a Free Quote",
  subtitle = "We respond within one business day",
  description = "Tell us about your water heater or plumbing needs, and we'll get back to you with a personalized quote.",
  submitButtonText = "Send Message",
  showEmergencyCallout = true,
  emergencyCalloutText = "Need immediate service?",
  emergencyText = "Call us now for same-day installation",
  emergencyPhone = "509-472-5655",
  fields = [],
  sideContent,
  headline,
  heading,
  subheadline,
  ctaText,
  ctaHref,
  reassuranceCaption,
  availabilityLabel,
  locationByline,
  experienceLabel,
  servingSinceLabel,
  phone,
  imageUrl,
  backgroundImageUrl,
  logoUrl,
}: JlrPlumbingCta2Props) {
  const sectionBg = sectionBackground ?? backgroundColor;
  const bgIsLight = isLight(sectionBg);

  const textPrimary = bgIsLight ? "#0a0a0a" : "#ffffff";
  const textSecondary = bgIsLight ? "#525252" : "#d4d4d4";
  const textMuted = bgIsLight ? "#737373" : "#a3a3a3";

  const cardBg = `color-mix(in srgb, ${sectionBg} 88%, ${primaryColor})`;
  const cardBorder = `color-mix(in srgb, ${sectionBg} 78%, ${accentColor})`;
  const inputBg = `color-mix(in srgb, ${sectionBg} 82%, ${primaryColor})`;
  const inputBorder = `color-mix(in srgb, ${sectionBg} 70%, ${accentColor})`;
  const emergencyBg = `color-mix(in srgb, ${sectionBg} 75%, ${accentColor})`;

  const bgImg = backgroundImageUrl ?? imageUrl;

  const resolvedTitle = title ?? headline ?? heading;
  const resolvedSideHeadline = sideContent?.headline ?? "Why Choose JLR Plumbing?";
  const resolvedSideBody =
    sideContent?.body ??
    "Over 20 years serving Spokane with master journeyman expertise.";
  const contactInfo = sideContent?.contactInfo ?? [];

  const [submitted, setSubmitted] = useState(false);

  const trustPoints: { icon: typeof ShieldCheck; label: string }[] = [
    { icon: ShieldCheck, label: experienceLabel ?? "20+ years in Spokane" },
    { icon: Wrench, label: "Master journeyman plumber" },
    { icon: Clock, label: availabilityLabel ?? "Same-day installation available" },
  ];

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      className="relative w-full overflow-hidden px-4 py-16 md:px-8 md:py-24"
      style={{ backgroundColor: sectionBg }}
    >
      {/* Subtle background image with brand-tinted vignette */}
      {bgImg ? (
        <>
          <img
            src={bgImg}
            alt=""
            aria-hidden
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.18]"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `linear-gradient(135deg, color-mix(in srgb, ${sectionBg} 82%, transparent) 0%, color-mix(in srgb, ${sectionBg} 55%, transparent) 100%)`,
            }}
            aria-hidden
          />
        </>
      ) : null}

      {/* Decorative dot grid using accentColor */}
      <div
        className="pointer-events-none absolute right-0 top-0 h-64 w-64 opacity-30"
        style={{
          backgroundImage: `radial-gradient(${accentColor}55 1px, transparent 1px)`,
          backgroundSize: "16px 16px",
        }}
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-5 lg:gap-12">
        {/* LEFT — informational column (asymmetric, left-aligned) */}
        <motion.div
          className="flex flex-col gap-8 lg:col-span-2"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {logoUrl ? (
            <img
              src={logoUrl}
              alt="JLR Plumbing logo"
              data-wf-image="logoUrl"
              className="h-12 w-auto self-start object-contain"
            />
          ) : null}

          <div>
            <div
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider"
              style={{
                backgroundColor: `color-mix(in srgb, ${sectionBg} 78%, ${accentColor})`,
                color: textPrimary,
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: accentColor }}
              />
              <span data-wf-path="subtitle">{subtitle}</span>
            </div>

            <h2
              className="mt-4 font-sans text-3xl font-bold leading-tight tracking-tight md:text-4xl lg:text-5xl"
              style={{ color: textPrimary }}
              data-wf-path="title"
            >
              {resolvedTitle}
            </h2>

            <p
              className="mt-4 max-w-md text-base leading-relaxed md:text-lg"
              style={{ color: textSecondary }}
              data-wf-path="description"
            >
              {description}
            </p>
          </div>

          {/* Side content — Why Choose */}
          <div
            className="rounded-2xl border p-6"
            style={{
              backgroundColor: cardBg,
              borderColor: cardBorder,
            }}
          >
            <h3
              className="text-lg font-semibold"
              style={{ color: textPrimary }}
              data-wf-path="sideContent.headline"
            >
              {resolvedSideHeadline}
            </h3>
            <p
              className="mt-2 text-sm leading-relaxed"
              style={{ color: textSecondary }}
              data-wf-path="sideContent.body"
            >
              {resolvedSideBody}
            </p>

            <ul className="mt-5 space-y-3">
              {trustPoints.map((point, i) => {
                const Icon = point.icon;
                return (
                  <li key={i} className="flex items-start gap-3">
                    <span
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${sectionBg} 60%, ${accentColor})`,
                      }}
                    >
                      <Icon color={accentColor} className="h-3.5 w-3.5" />
                    </span>
                    <span
                      className="text-sm font-medium"
                      style={{ color: textPrimary }}
                    >
                      {point.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact info list */}
          {contactInfo.length > 0 ? (
            <div className="flex flex-col gap-3">
              {contactInfo.map((item, i) => {
                const isPhone = item.type === "phone";
                const Icon = isPhone ? Phone : MapPin;
                const href = isPhone
                  ? telHref(item.value)
                  : item.link ?? "#";
                const dataAttr = isPhone
                  ? { "data-wf-tel": item.value ?? "" }
                  : { "data-wf-href": `sideContent.contactInfo.${i}.link` };

                return (
                  <a
                    key={i}
                    href={href}
                    {...dataAttr}
                    className="group flex items-start gap-3 rounded-xl border p-4 transition-colors hover:opacity-90"
                    style={{
                      backgroundColor: cardBg,
                      borderColor: cardBorder,
                    }}
                  >
                    <span
                      className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                      style={{ backgroundColor: primaryColor }}
                    >
                      <Icon color="#ffffff" className="h-4 w-4" />
                    </span>
                    <span className="flex flex-col">
                      <span
                        className="text-xs font-semibold uppercase tracking-wider"
                        style={{ color: textMuted }}
                      >
                        {item.label}
                      </span>
                      <span
                        className="text-sm font-medium"
                        style={{ color: textPrimary }}
                        data-wf-path={`sideContent.contactInfo.${i}.value`}
                      >
                        {item.value}
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>
          ) : null}

          {locationByline ? (
            <p
              className="text-xs"
              style={{ color: textMuted }}
              data-wf-path="locationByline"
            >
              {locationByline}
            </p>
          ) : null}
        </motion.div>

        {/* RIGHT — form column */}
        <motion.div
          className="lg:col-span-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
        >
          <div
            className="rounded-3xl border p-6 md:p-8"
            style={{
              backgroundColor: cardBg,
              borderColor: cardBorder,
              boxShadow: `0 20px 50px -20px color-mix(in srgb, ${primaryColor} 40%, transparent)`,
            }}
          >
            {/* Emergency callout — trailing edge asymmetry */}
            {showEmergencyCallout ? (
              <div
                className="mb-6 flex flex-col items-start justify-between gap-3 rounded-xl border p-4 sm:flex-row sm:items-center"
                style={{
                  backgroundColor: emergencyBg,
                  borderColor: `color-mix(in srgb, ${sectionBg} 60%, ${accentColor})`,
                }}
              >
                <div className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                    style={{ backgroundColor: accentColor }}
                  >
                    <Phone color="#ffffff" className="h-4 w-4" />
                  </span>
                  <div className="flex flex-col">
                    <span
                      className="text-sm font-semibold"
                      style={{ color: textPrimary }}
                      data-wf-path="emergencyCalloutText"
                    >
                      {emergencyCalloutText}
                    </span>
                    <span
                      className="text-xs"
                      style={{ color: textSecondary }}
                      data-wf-path="emergencyText"
                    >
                      {emergencyText}
                    </span>
                  </div>
                </div>
                <a
                  href={telHref(emergencyPhone)}
                  data-wf-tel={emergencyPhone}
                  className="inline-flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold text-white transition-opacity hover:opacity-90"
                  style={{ backgroundColor: accentColor }}
                >
                  <Phone color="#ffffff" className="h-3.5 w-3.5" />
                  <span data-wf-path="emergencyPhone">{emergencyPhone}</span>
                </a>
              </div>
            ) : null}

            {submitted ? (
              <div className="flex flex-col items-center gap-4 py-10 text-center">
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-full"
                  style={{ backgroundColor: primaryColor }}
                >
                  <CheckCircle2 color="#ffffff" className="h-7 w-7" />
                </span>
                <h3
                  className="text-xl font-semibold"
                  style={{ color: textPrimary }}
                >
                  Thanks — we'll be in touch shortly.
                </h3>
                <p className="text-sm" style={{ color: textSecondary }}>
                  A member of the JLR Plumbing team will respond within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  {fields.map((field, i) => {
                    const isFullWidth =
                      field.type === "textarea" || field.type === "select";
                    return (
                      <div
                        key={field.name ?? i}
                        className={isFullWidth ? "sm:col-span-2" : ""}
                      >
                        <label
                          htmlFor={field.name}
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider"
                          style={{ color: textMuted }}
                        >
                          {field.label}
                          {field.required ? (
                            <span style={{ color: accentColor }}> *</span>
                          ) : null}
                        </label>
                        {field.type === "textarea" ? (
                          <textarea
                            id={field.name}
                            name={field.name}
                            required={field.required}
                            placeholder={field.placeholder}
                            rows={4}
                            className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition-colors focus:ring-2"
                            style={{
                              backgroundColor: inputBg,
                              borderColor: inputBorder,
                              color: textPrimary,
                            }}
                          />
                        ) : field.type === "select" ? (
                          <select
                            id={field.name}
                            name={field.name}
                            required={field.required}
                            className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition-colors focus:ring-2"
                            style={{
                              backgroundColor: inputBg,
                              borderColor: inputBorder,
                              color: textPrimary,
                            }}
                            defaultValue=""
                          >
                            <option value="" disabled>
                              Select a service…
                            </option>
                            {(field.options ?? []).map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            id={field.name}
                            name={field.name}
                            type={field.type ?? "text"}
                            required={field.required}
                            placeholder={field.placeholder}
                            className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition-colors focus:ring-2"
                            style={{
                              backgroundColor: inputBg,
                              borderColor: inputBorder,
                              color: textPrimary,
                            }}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-2 flex flex-col-reverse items-stretch justify-between gap-4 sm:flex-row sm:items-center">
                  <p
                    className="text-xs sm:text-left"
                    style={{ color: textMuted }}
                  >
                    {reassuranceCaption ??
                      "Transparent pricing. No obligation. Spokane's water heater specialists."}
                  </p>
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white shadow-lg transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                    style={{ backgroundColor: primaryColor }}
                  >
                    <span data-wf-path="submitButtonText">
                      {submitButtonText}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export const imageSlots = { type: "single", field: "imageUrl", field_aliases: ["imageUrl", "backgroundImageUrl"] } as const;