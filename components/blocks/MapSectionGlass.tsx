"use client";

import type { BlockHeadlineProps } from "./blockHeadlineProps";
import { motion } from "framer-motion";
import { isLight } from "@/lib/colorUtils";

type MapSectionGlassProps = {
  address?: string;
  officeHours?: string;
  mapUrl?: string;
  primaryColor: string;
  backgroundColor: string;
  accentColor: string;
} & BlockHeadlineProps;

const DEFAULT_PRIMARY = "#a78bfa";
const EASE = [0.22, 1, 0.36, 1] as const;

export default function MapSectionGlass({
  address = "",
  officeHours = "",
  mapUrl = "",
  primaryColor,
  backgroundColor,
  sectionBackground,
  accentColor,
}: MapSectionGlassProps) {
  const glowColor = `${primaryColor}25`;
  const borderGlow = `${primaryColor}40`;
  // Props only — no substitute address, hours, map embed or stock photo.
  const displayAddress = address && address.trim() ? address : "";
  const displayHours = officeHours && officeHours.trim() ? officeHours : "";
  const hasMapUrl = !!(mapUrl && mapUrl.trim());
  const displayMapUrl = hasMapUrl ? mapUrl.trim() : "";
  const useIframe = hasMapUrl && displayMapUrl.startsWith("http") && (displayMapUrl.includes("google.com/maps") || displayMapUrl.includes("openstreetmap") || displayMapUrl.includes("mapbox"));

  const sectionBg = sectionBackground ?? backgroundColor;

  const bgIsLight = isLight(sectionBg);

  // Nothing to show (no map, no address, no hours) → nothing.
  if (!hasMapUrl && !displayAddress && !displayHours) return null;

  return (
    <section
      className={`relative h-[480px] w-full overflow-hidden md:h-[520px] lg:h-[560px]`}
      style={{ backgroundColor: sectionBg }}
    >
      {/* Map background: iframe for embed URLs, else real image (no grey box) */}
      {useIframe ? (
        <iframe
          src={displayMapUrl}
          title="Map"
          className="absolute inset-0 h-full w-full border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : hasMapUrl ? (
        <img
          src={displayMapUrl}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : null}
      {/* Dark overlay so glass card reads well */}
      <div
        className="absolute inset-0 bg-black/40"
        aria-hidden
      />

      {/* Floating glass card - left side */}
      <motion.div
        className="absolute left-4 top-1/2 z-10 w-[calc(100%-2rem)] max-w-md -translate-y-1/2 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl md:left-8 md:p-8 lg:left-12 lg:p-10"
        style={{
          boxShadow: `0 0 0 1px ${borderGlow}, 0 0 60px -12px ${glowColor}`,
        }}
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
          Find us
        </h2>

        {displayAddress ? (
          <div className="mt-4">
            <p className="text-xs font-medium uppercase tracking-wider text-white/50">
              Address
            </p>
            <p className="mt-1 text-lg font-normal leading-relaxed text-white/90" data-wf-path="address">
              {displayAddress}
            </p>
          </div>
        ) : null}

        {displayHours ? (
          <div className="mt-5">
            <p className="text-xs font-medium uppercase tracking-wider text-white/50">
              Office hours
            </p>
            <p className="mt-1 text-lg font-normal leading-relaxed text-white/90 whitespace-pre-line" data-wf-path="officeHours">
              {displayHours}
            </p>
          </div>
        ) : null}

        <div
          className="absolute bottom-0 left-8 right-8 h-px opacity-60 md:left-8 md:right-8"
          style={{ backgroundColor: primaryColor }}
          aria-hidden
        />
      </motion.div>
    </section>
  );
}
