"use client";

import type { BlockHeadlineProps } from "./blockHeadlineProps";
import { motion } from "framer-motion";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { isLight } from "@/lib/colorUtils";
import { useEditMode } from "@/components/EditModeProvider";
import EmptyImageSlot from "@/components/EmptyImageSlot";

type ContactInfoObject = { email?: string; phone?: string; address?: string };

type MagneticCTAProps = {
  buttonText?: string;
  ctaLabel?: string;
  ctaLink?: string;
  contactInfo?: string | ContactInfoObject;
  primaryColor: string;
  backgroundColor: string;
  accentColor: string;
} & BlockHeadlineProps;

function resolveContactInfo(v: string | ContactInfoObject | undefined): string {
  if (!v) return "";
  if (typeof v === "string") return v;
  return [v.email, v.phone, v.address].filter(Boolean).join(" · ");
}

const MotionLink = motion(Link);

const DEFAULT_PRIMARY = "#a78bfa";
const EASE = [0.22, 1, 0.36, 1] as unknown as any;
const MAGNET_RADIUS = 140;
const MAX_OFFSET = 18;
const PULL_STRENGTH = 0.2;

export default function MagneticCTA({
  headline,
  subheadline = "",
  imageUrl = "",
  buttonText,
  ctaLabel,
  ctaLink,
  contactInfo,
  primaryColor,
  backgroundColor,
  sectionBackground,
  accentColor,
}: MagneticCTAProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const displayButtonText = ctaLabel ?? buttonText;
  const displayContactInfo = resolveContactInfo(contactInfo);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  // Owner editing (any mode): an empty imageUrl renders an "Add a photo" slot
  // where the section image would sit. Visitors: null, markup unchanged.
  const edit = useEditMode();
  const showSlots = !!edit?.isOwner && !!edit.editing;

  const sectionBg = sectionBackground ?? backgroundColor;

  const bgIsLight = isLight(sectionBg);
  const cardBg = bgIsLight ? 'bg-black/5' : 'bg-white/5';
  const cardBorder = bgIsLight ? 'border-black/10' : 'border-white/10';
  const textPrimary = bgIsLight ? 'text-zinc-900' : 'text-white';
  const textSecondary = bgIsLight ? 'text-zinc-600' : 'text-zinc-400';

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const btn = buttonRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const distance = Math.hypot(dx, dy);

      if (distance < MAGNET_RADIUS) {
        const t = 1 - distance / MAGNET_RADIUS;
        const strength = t * t * PULL_STRENGTH;
        const ox = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, dx * strength));
        const oy = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, dy * strength));
        setOffset({ x: ox, y: oy });
      } else {
        setOffset({ x: 0, y: 0 });
      }
    },
    []
  );

  const handleMouseLeave = useCallback(() => {
    setOffset({ x: 0, y: 0 });
  }, []);

  const orbColor = `${primaryColor}30`;
  const orbAccentColor = `${accentColor}20`;

  return (
    <section
      ref={sectionRef}
      className={`relative flex min-h-[50vh] w-full items-center justify-center overflow-hidden px-4 py-12`}
      style={{ backgroundColor: sectionBg }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes magnetic-orb-pulse {
              0%, 100% { opacity: 0.6; transform: translate(-50%, -50%) scale(1); }
              50% { opacity: 1; transform: translate(-50%, -50%) scale(1.1); }
            }
          `,
        }}
      />

      {/* Pulsing orb behind button */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl md:h-[360px] md:w-[360px]"
        style={{
          backgroundColor: orbColor,
          animation: "magnetic-orb-pulse 4s ease-in-out infinite",
        }}
        aria-hidden
      />

      {/* Second orb variant using accentColor */}
      <div
        className="pointer-events-none absolute left-[55%] top-[45%] h-[200px] w-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl md:h-[260px] md:w-[260px]"
        style={{
          backgroundColor: orbAccentColor,
          animation: "magnetic-orb-pulse 5s ease-in-out infinite 1.5s",
        }}
        aria-hidden
      />

      <div className="relative z-10 flex flex-col items-center gap-8">
        {imageUrl ? (
          <motion.img
            src={imageUrl}
            alt=""
            data-wf-image="imageUrl"
            className="max-h-40 w-auto max-w-full rounded-2xl object-cover"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: EASE }}
          />
        ) : showSlots ? (
          <EmptyImageSlot path="imageUrl" whileEditing className="h-40 w-full max-w-md" />
        ) : null}
        {headline ? (
          <motion.h2
            className={`max-w-2xl text-center font-sans text-3xl font-semibold tracking-tight ${textPrimary} drop-shadow-sm md:text-4xl lg:text-5xl`}
            data-wf-path="headline"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            {headline}
          </motion.h2>
        ) : null}

        {subheadline ? (
          <motion.p
            className={`max-w-3xl text-center text-base leading-relaxed ${textSecondary} md:text-lg`}
            data-wf-path="subheadline"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
          >
            {subheadline}
          </motion.p>
        ) : null}

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
          className="relative flex flex-col items-center gap-4"
        >
          {!displayButtonText ? null : ctaLink ? (
            <MotionLink
              ref={buttonRef as React.Ref<HTMLAnchorElement>}
              href={ctaLink}
              data-wf-href="ctaLink"
              data-wf-path="ctaLabel"
              className="relative z-10 inline-block rounded-2xl px-8 py-4 text-lg font-semibold text-white shadow-xl transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              style={{
                backgroundColor: bgIsLight ? primaryColor : accentColor,
                x: offset.x,
                y: offset.y,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              {displayButtonText}
            </MotionLink>
          ) : (
            <motion.button
              ref={buttonRef as React.Ref<HTMLButtonElement>}
              type="button"
              data-wf-path="ctaLabel"
              className="relative z-10 rounded-2xl px-8 py-4 text-lg font-semibold text-white shadow-xl transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              style={{
                backgroundColor: bgIsLight ? primaryColor : accentColor,
                x: offset.x,
                y: offset.y,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              {displayButtonText}
            </motion.button>
          )}
          {displayContactInfo ? (
            <p className={`max-w-xl text-center text-sm ${bgIsLight ? 'text-zinc-500' : 'text-white/55'}`} data-wf-path={typeof contactInfo === "string" ? "contactInfo" : undefined}>{displayContactInfo}</p>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}
