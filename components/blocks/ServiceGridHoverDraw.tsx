"use client";

import type { BlockHeadlineProps } from "./blockHeadlineProps";
import { motion } from "framer-motion";
import Link from "next/link";
import { isLight } from "@/lib/colorUtils";
import { useEditMode } from "@/components/EditModeProvider";
import EmptyImageSlot from "@/components/EmptyImageSlot";
import Icon from "./Icon";

export type ServiceItem = {
  title: string;
  description: string;
  /** Optional route; when set, the card wraps in a Next.js `Link`. */
  link?: string;
  /** Optional label (e.g. icon name) shown above the title. */
  icon?: string;
  /** Optional card image. */
  imageUrl?: string;
};

type ServiceGridHoverDrawProps = {
  id?: string;
  title?: string;
  services?: ServiceItem[];
  primaryColor: string;
  backgroundColor: string;
  accentColor: string;
} & BlockHeadlineProps;

const DEFAULT_PRIMARY = "#a78bfa";
const EASE = [0.22, 1, 0.36, 1] as const;

const ROUNDED_RECT_PATH =
  "M 8,0 L 92,0 Q 100,0 100,8 L 100,92 Q 100,100 92,100 L 8,100 Q 0,100 0,92 L 0,8 Q 0,0 8,0 Z";

function ServiceCard({
  service,
  index,
  primaryColor,
  cardBg,
  cardBorder,
  textPrimary,
  textSecondary,
}: {
  service: ServiceItem;
  index: number;
  primaryColor: string;
  cardBg: string;
  cardBorder: string;
  textPrimary: string;
  textSecondary: string;
}) {
  const edit = useEditMode();
  const showSlots = !!edit?.isOwner && !!edit.editing;
  const card = (
    <motion.div
      className={`group relative rounded-3xl border p-8 backdrop-blur-sm md:min-h-[200px] ${cardBg} ${cardBorder}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: EASE }}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden
      >
        <motion.path
          d={ROUNDED_RECT_PATH}
          fill="none"
          stroke={primaryColor}
          strokeWidth="2"
          pathLength={1}
          strokeDasharray={1}
          initial={{ strokeDashoffset: 1 }}
          whileHover={{ strokeDashoffset: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        />
      </svg>

      <div className="relative z-10">
        {service.imageUrl ? (
          <img
            src={service.imageUrl}
            data-wf-image={`services.${index}.imageUrl`}
            alt=""
            className="mb-4 h-36 w-full rounded-2xl object-cover"
          />
        ) : showSlots ? (
          <EmptyImageSlot path={`services.${index}.imageUrl`} whileEditing className="mb-4 h-36 w-full" />
        ) : null}
        {service.icon ? (
          <Icon
            name={service.icon}
            className="mb-3 h-6 w-6"
            color={primaryColor}
          />
        ) : null}
        <h3 className={`text-xl font-semibold tracking-tight ${textPrimary}`} data-wf-path={`services.${index}.title`}>
          {service.title}
        </h3>
        <p className={`mt-2 text-sm leading-relaxed ${textSecondary}`} data-wf-path={`services.${index}.description`}>
          {service.description}
        </p>
      </div>
    </motion.div>
  );

  if (service.link) {
    return (
      <Link href={service.link} data-wf-href={`services.${index}.link`} className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded-3xl">
        {card}
      </Link>
    );
  }

  return card;
}

export default function ServiceGridHoverDraw({
  id,
  title,
  headline,
  subheadline = "",
  imageUrl = "",
  services = [],
  primaryColor,
  backgroundColor,
  sectionBackground,
  accentColor,
}: ServiceGridHoverDrawProps) {
  const sectionBg = sectionBackground ?? backgroundColor;
  const bgIsLight = isLight(sectionBg);
  const cardBg = bgIsLight ? 'bg-black/5' : 'bg-white/5';
  const cardBorder = bgIsLight ? 'border-black/10' : 'border-white/10';
  const textPrimary = bgIsLight ? 'text-zinc-900' : 'text-white';
  const textSecondary = bgIsLight ? 'text-zinc-600' : 'text-zinc-400';

  const displayTitle = headline ?? title;
  // Render from the `services` prop only — no in-component placeholder content.
  const displayServices = services;
  // Zero items → render nothing (no heading over an empty grid). Defence in depth for an
  // architect/stepper-emptied array; the manifest min stays as it is.
  if (displayServices.length === 0) return null;

  return (
    <section
      id={id}
      className={`w-full px-4 py-8 md:px-6 md:py-12`}
      style={{ backgroundColor: sectionBg }}
    >
      <motion.div
        className="mb-12 text-center"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        {displayTitle ? (
          <h2 className={`text-3xl font-semibold tracking-tight ${textPrimary} md:text-4xl`} data-wf-path={headline != null ? "headline" : "title"}>
            {displayTitle}
          </h2>
        ) : null}
        {subheadline && (
          <p className={`mt-3 text-base ${textSecondary} max-w-2xl mx-auto`} data-wf-path="subheadline">
            {subheadline}
          </p>
        )}
      </motion.div>

      <motion.div
        className="mx-auto grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-3 md:gap-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px 0px -80px 0px" }}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.08, delayChildren: 0.08 },
          },
        }}
      >
        {displayServices.map((service, index) => (
          <ServiceCard
            key={`${service.title}-${index}`}
            service={service}
            index={index}
            primaryColor={primaryColor}
            cardBg={cardBg}
            cardBorder={cardBorder}
            textPrimary={textPrimary}
            textSecondary={textSecondary}
          />
        ))}
      </motion.div>
    </section>
  );
}
