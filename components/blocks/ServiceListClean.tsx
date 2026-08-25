"use client";

import type { BlockHeadlineProps } from "./blockHeadlineProps";
import { motion } from "framer-motion";
import { isLight } from "@/lib/colorUtils";
import Icon from "./Icon";

type ServiceItem = {
  title?: string;
  /** Builder alias for title. */
  heading?: string;
  description?: string;
  icon?: string;
  iconName?: string;
};

type ServiceListCleanProps = {
  headline?: string;
  subheadline?: string;
  services?: ServiceItem[];
  primaryColor: string;
  backgroundColor: string;
  accentColor: string;
} & BlockHeadlineProps;

const DEFAULT_PRIMARY = "#a78bfa";
const EASE = [0.22, 1, 0.36, 1] as const;

export default function ServiceListClean({
  headline,
  subheadline,
  services = [],
  primaryColor,
  backgroundColor,
  sectionBackground,
  accentColor,
}: ServiceListCleanProps) {
  const sectionBg = sectionBackground ?? backgroundColor;
  const bgIsLight = isLight(sectionBg);
  const textPrimary = bgIsLight ? "text-zinc-900" : "text-white";
  const textSecondary = bgIsLight ? "text-zinc-600" : "text-zinc-400";
  const iconRingBg = bgIsLight ? "bg-zinc-100" : "bg-white/10";

  // Render from the `services` prop only — no in-component placeholder content.
  const displayServices = services;
  // Zero items → render nothing (no heading over an empty grid). Defence in depth for an
  // architect/stepper-emptied array; the manifest min stays as it is.
  if (displayServices.length === 0) return null;

  return (
    <section className="w-full px-4 py-8 md:px-6 md:py-12" style={{ backgroundColor: sectionBg }}>
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-10 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {headline ? (
            <h2 className={`text-3xl font-bold tracking-tight ${textPrimary} md:text-4xl`} data-wf-path="headline">
              {headline}
            </h2>
          ) : null}
          {subheadline ? (
            <p className={`mx-auto mt-4 max-w-2xl text-base leading-relaxed ${textSecondary} md:text-lg`} data-wf-path="subheadline">
              {subheadline}
            </p>
          ) : null}
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {displayServices.map((svc, i) => {
            const title = svc.title ?? svc.heading ?? "";
            const icon = svc.icon ?? svc.iconName ?? "✦";
            return (
              <motion.div
                key={i}
                className="flex gap-4"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.06, ease: EASE }}
              >
                <div
                  className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg ${iconRingBg}`}
                  style={{ color: primaryColor }}
                >
                  <Icon name={icon} className="h-5 w-5" />
                </div>
                <div>
                  <h3 className={`text-base font-semibold ${textPrimary}`} data-wf-path={`services.${i}.${svc.title != null ? "title" : "heading"}`}>{title}</h3>
                  {svc.description ? (
                    <p className={`mt-1 text-sm leading-relaxed ${textSecondary}`} data-wf-path={`services.${i}.description`}>{svc.description}</p>
                  ) : null}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
