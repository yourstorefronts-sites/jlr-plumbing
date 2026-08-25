"use client";

import type { BlockHeadlineProps } from "./blockHeadlineProps";
import { motion } from "framer-motion";
import { isLight } from "@/lib/colorUtils";

export type ComparisonFeature = {
  name?: string;
  /** Builder alias for `name`. */
  feature?: string;
  us?: boolean;
  /** Builder alias for `us`. */
  ours?: boolean;
  them?: boolean;
  /** Builder alias for `them`. */
  theirs?: boolean;
};

type ComparisonTableGlassProps = {
  competitorName?: string;
  features?: ComparisonFeature[];
  primaryColor: string;
  backgroundColor: string;
  accentColor: string;
} & BlockHeadlineProps;

const DEFAULT_PRIMARY = "#a78bfa";
const EASE = [0.22, 1, 0.36, 1] as const;

function CheckIcon({
  primaryColor,
  muted,
  bgIsLight,
}: {
  primaryColor: string;
  muted?: boolean;
  bgIsLight: boolean;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0"
      style={{ color: muted ? (bgIsLight ? "rgba(82,82,91,0.4)" : "rgba(255,255,255,0.4)") : primaryColor }}
      aria-hidden
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function XIcon({ bgIsLight }: { bgIsLight: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0"
      style={{ color: bgIsLight ? "rgba(82,82,91,0.3)" : "rgba(255,255,255,0.3)" }}
      aria-hidden
    >
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}

export default function ComparisonTableGlass({
  competitorName,
  features = [],
  primaryColor,
  backgroundColor,
  sectionBackground,
  accentColor,
}: ComparisonTableGlassProps) {
  if (!features.length) return null;

  const sectionBg = sectionBackground ?? backgroundColor;

  const bgIsLight = isLight(sectionBg);
  const cardBg = bgIsLight ? 'bg-black/5' : 'bg-white/5';
  const cardBorder = bgIsLight ? 'border-black/10' : 'border-white/10';
  const textPrimary = bgIsLight ? 'text-zinc-900' : 'text-white';
  const textSecondary = bgIsLight ? 'text-zinc-600' : 'text-zinc-400';

  const normalizedFeatures = features.map((row) => ({
    name: row.name ?? row.feature ?? "",
    us: row.us ?? row.ours ?? false,
    them: row.them ?? row.theirs ?? false,
  }));

  return (
    <section className={`w-full px-4 py-8 md:px-6 md:py-12`} style={{ backgroundColor: sectionBg }}>
      <motion.div
        className={`mx-auto max-w-4xl overflow-hidden rounded-3xl border ${cardBorder} ${cardBg} shadow-2xl backdrop-blur-sm`}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <table className="w-full border-collapse">
          <thead>
            <tr className={`border-b ${cardBorder}`}>
              <th
                className={`px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider ${textSecondary}`}
                scope="col"
              >
                Feature
              </th>
              <th
                className="px-6 py-4 text-center text-sm font-semibold tracking-tight"
                scope="col"
                style={{ color: primaryColor }}
              >
                Us
              </th>
              <th
                className={`px-6 py-4 text-center text-sm font-semibold tracking-tight ${textSecondary}`}
                scope="col"
                data-wf-path="competitorName"
              >
                {competitorName}
              </th>
            </tr>
          </thead>
          <tbody>
            {normalizedFeatures.map((row, index) => (
              <motion.tr
                key={`${row.name}-${index}`}
                className={`border-b ${cardBorder} last:border-b-0 transition-colors ${bgIsLight ? 'hover:bg-black/[0.03]' : 'hover:bg-white/[0.03]'}`}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.4, delay: index * 0.04, ease: EASE }}
              >
                <td className={`px-6 py-4 text-sm font-medium ${textPrimary}`} data-wf-path={`features.${index}.name`}>
                  {row.name}
                </td>
                <td className="px-6 py-4 text-center">
                  {row.us ? (
                    <CheckIcon primaryColor={primaryColor} bgIsLight={bgIsLight} />
                  ) : (
                    <XIcon bgIsLight={bgIsLight} />
                  )}
                </td>
                <td className="px-6 py-4 text-center">
                  {row.them ? (
                    <CheckIcon primaryColor={primaryColor} muted bgIsLight={bgIsLight} />
                  ) : (
                    <XIcon bgIsLight={bgIsLight} />
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </section>
  );
}
