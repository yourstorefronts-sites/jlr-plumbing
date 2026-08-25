"use client";

// Filename is a legacy artifact. This component was restyled in 2026-05 from
// a sticky mega-menu "glass" bar to a floating, detached bar with a
// transparent→filled scroll-state transition and a mobile hamburger menu.
// The "Glass" suffix predates that restyle and is preserved only because
// every already-generated app/client/<slug>/page.tsx imports from this exact
// path — renaming would break those imports. The component is no longer
// glassmorphic; minimal backdrop-blur on the bar itself in the filled state
// is functional UI (legibility), not decoration.

import type { BlockHeadlineProps } from "./blockHeadlineProps";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { isLight } from "@/lib/colorUtils";
import { useEditMode } from "@/components/EditModeProvider";
import EmptyImageSlot from "@/components/EmptyImageSlot";

export type MegaMenuColumn = {
  title?: string;
  links: { label: string; href: string }[];
};

export type MegaMenuItem = {
  label: string;
  href?: string;
  columns?: MegaMenuColumn[];
  /** Builder alias — array of strings or link objects for a simple dropdown. */
  submenu?: string[] | { label?: string; text?: string; href?: string }[];
};

/** Builder nav row before mapping to `MegaMenuItem`. */
export type NavLinkInput = {
  label?: string;
  /** Alias for `label`. */
  text?: string;
  href?: string;
  submenu?: { label?: string; text?: string; href: string }[];
};

function navLinkToMegaItem(item: NavLinkInput): MegaMenuItem {
  const label = item.label ?? item.text ?? "";
  if (item.submenu && item.submenu.length > 0) {
    return {
      label,
      href: item.href,
      columns: [
        {
          links: item.submenu.map((s) => ({
            label: s.label ?? s.text ?? "",
            href: s.href,
          })),
        },
      ],
    };
  }
  return { label, href: item.href };
}

type NavbarMegaMenuGlassProps = {
  logoText?: string;
  /** Alias for `logoText`. */
  logo?: string;
  /** Alt text for the logo image. */
  logoAlt?: string;
  /** Where the logo links. Defaults to "/"; the assembler stamps the client home. */
  logoHref?: string;
  menuItems?: MegaMenuItem[];
  /** Alias / builder props (optional) */
  companyName?: string;
  brandName?: string;
  logoUrl?: string;
  brandLogoUrl?: string;
  navLinks?: NavLinkInput[];
  /** Alias for `navLinks`. */
  navItems?: NavLinkInput[];
  /** Alias for `navLinks`. */
  links?: NavLinkInput[];
  callToAction?: { label: string; href: string };
  /** Builder alias for `callToAction`. */
  ctaButtonText?: string;
  ctaButtonLink?: string;
  /** Alias for `ctaButtonText`. */
  ctaText?: string;
  /** Alias for `ctaButtonLink`. */
  ctaLink?: string;
  /** Builder alias for `ctaLink`. */
  ctaHref?: string;
  /** Builder object CTA (`text` + `href`). */
  cta?: { text: string; href: string };
  /** Builder alias for `logoText` / `companyName`. */
  businessName?: string;
  /** Builder — phone number in nav CTA (accepted, not displayed). */
  ctaPhone?: string;
  primaryColor: string;
  backgroundColor: string;
  accentColor: string;
  /**
   * Colour for the in-flow clearance spacer below the fixed bar — the next
   * section's sectionBackground, stamped by the assembler. Absent on any page
   * the assembler didn't stamp (FloatingDockNav pages, the company site,
   * /showroom), where the spacer paints nothing, exactly as before.
   */
  clearanceColor?: string;
} & BlockHeadlineProps;

const EASE = [0.22, 1, 0.36, 1] as const;

// Threshold for transparent→filled transition. 60% of viewport height puts the
// switch slightly before the hero scrolls fully out of view, so the filled bar
// is already in place by the time the next section meets the top of the page.
// Bidirectional — re-transparent when the user scrolls back above the threshold.
function computeScrollThreshold(): number {
  if (typeof window === "undefined") return 480;
  return Math.max(120, Math.round(window.innerHeight * 0.6));
}

export default function NavbarMegaMenuGlass({
  logoText,
  logo,
  logoAlt = "",
  logoHref = "/",
  menuItems = [],
  navLinks = [],
  navItems = [],
  links = [],
  companyName,
  brandName,
  logoUrl,
  brandLogoUrl,
  callToAction,
  ctaButtonText,
  ctaButtonLink,
  ctaText,
  ctaLink,
  ctaHref,
  cta,
  primaryColor,
  headline = "",
  subheadline = "",
  imageUrl = "",
  backgroundColor,
  clearanceColor,
}: NavbarMegaMenuGlassProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navEdit = useEditMode();
  // Owner editing (any mode): with no logo image, a small "Add a photo" slot
  // sits next to the text logo. The <a> keeps its bare data-wf-image marker
  // (image-mode-only discovery) so visitor markup is unchanged.
  const showSlots = !!navEdit?.isOwner && !!navEdit.editing;
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (navEdit?.editing) setMobileOpen(false);
  }, [navEdit?.editing]);

  useEffect(() => {
    let threshold = computeScrollThreshold();
    const onScroll = () => setScrolled(window.scrollY > threshold);
    const onResize = () => {
      threshold = computeScrollThreshold();
      onScroll();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // ── TOP CLEARANCE ─────────────────────────────────────────────────────────
  // The bar is position:fixed, so it reserves no space of its own and whatever
  // section follows starts underneath it. Same shape as SiteBanner: measure the
  // element, publish its height as a CSS var on <html>, and render an in-flow
  // spacer of that height as a sibling. The bar itself is untouched — it stays
  // fixed and keeps floating over content on scroll; this only claims space at
  // y=0. Measurement needs window, so it lives in an effect and the spacer
  // renders at the var's 0px fallback until this runs.
  useEffect(() => {
    const root = document.documentElement;
    const el = headerRef.current;
    if (!el) return;

    const publish = () => {
      // getComputedStyle resolves the className's calc() to a px value, so
      // `top` already carries BOTH the responsive 0.75rem/1.25rem offset and
      // the live --wf-banner-offset. Reading it back is why no breakpoint
      // value is hardcoded here.
      const topPx = parseFloat(getComputedStyle(el).top) || 0;
      const bannerPx =
        parseFloat(
          getComputedStyle(root).getPropertyValue("--wf-banner-offset"),
        ) || 0;
      // WHY THE SUBTRACTION — get this wrong and the page shifts down by the
      // banner's height twice. SiteBanner ALREADY renders its own in-flow
      // spacer for the strip (SiteBanner.tsx:107). Our `topPx` includes that
      // same banner height, because the navbar is pushed below the strip by
      // the var in its own top-[calc(...)]. Reserving topPx + height as-is
      // would therefore re-reserve the banner on top of SiteBanner's spacer.
      // Subtracting it leaves exactly the navbar's own contribution: its top
      // gap plus its measured height.
      //
      // A useful consequence: the published value is banner-INDEPENDENT. When
      // the banner appears, resizes, or slides away, topPx and bannerPx move
      // by the same amount and cancel. That is why nothing here observes the
      // banner — there is no banner change this value needs to react to.
      const offset = Math.max(0, topPx + el.offsetHeight - bannerPx);
      root.style.setProperty("--wf-navbar-offset", offset + "px");
    };

    publish();
    // The bar has no fixed height — it is content-driven (py-2/md:py-2.5 around
    // its tallest child), so its height moves with font size, logo, and CTA.
    const ro = new ResizeObserver(publish);
    ro.observe(el);
    // The top offset itself changes at the md breakpoint (0.75rem → 1.25rem),
    // which is a viewport change the observer on the bar may never see.
    window.addEventListener("resize", publish);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", publish);
      root.style.removeProperty("--wf-navbar-offset");
    };
  }, []);

  // Lock background scroll while the mobile menu is open.
  useEffect(() => {
    if (typeof document === "undefined") return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = mobileOpen ? "hidden" : prev || "";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  // LIGHT-HERO SAFETY:
  // The transparent state sits OVER the hero. Per homepageArchitect.js, the
  // hero anchors to the page's siteTheme — light-dominant pages emit a light
  // hero, dark-dominant a dark hero. The navbar can't see the hero's
  // sectionBackground directly, so we use the canvas `backgroundColor` as the
  // theme proxy:
  //   isLight(backgroundColor)  ⇒ light hero ⇒ near-black logo/link text
  //   !isLight(backgroundColor) ⇒ dark hero  ⇒ white logo/link text
  // The filled state's background is either primaryColor (on light-dominant
  // pages — which can be a perceptually LIGHT brand color such as yellow) or a
  // near-black overlay (on dark pages). Because primaryColor is not always dark,
  // the filled-bar text is derived from the bar's own luminance below rather
  // than hardcoded white, so light brand bars get dark ink instead of an
  // unreadable white-on-yellow.
  // Per-button readable text color: dark ink on perceptually-light backgrounds,
  // white on dark — reusing the same WCAG-luminance helper the rest of the
  // engine uses. Only ever called with a hex brand color (primaryColor); the
  // dark rgba() constants below are known-dark, so their text is white directly.
  const readable = (bg: string) =>
    isLight(bg) ? "rgb(24 24 27)" : "rgb(255 255 255)";
  const bgIsLight = isLight(backgroundColor);
  const transparentTextColor = bgIsLight ? "rgb(24 24 27)" : "rgb(255 255 255)";
  // The filled bar is primaryColor on light-dominant pages (which may be a light
  // brand color like yellow) or a near-black overlay on dark pages. Derive the
  // bar's text from the bar's own background so light brand bars get dark ink
  // instead of unreadable white. This single const flows to the logo, dropdown
  // panel items, and mobile menu links, which all already reference it.
  const filledTextColor = bgIsLight ? readable(primaryColor) : "rgb(255 255 255)";
  const filledBackground = bgIsLight ? primaryColor : "rgba(10,10,10,0.92)";

  const displayLogoText =
    headline || logo || logoText || companyName || brandName || "";
  const resolvedLogoSrc = imageUrl || logoUrl || brandLogoUrl || "";
  const linkSource =
    navLinks.length > 0
      ? navLinks
      : navItems.length > 0
        ? navItems
        : links;
  const resolvedMenuItems: MegaMenuItem[] = (
    menuItems.length > 0 ? menuItems : linkSource.map(navLinkToMegaItem)
  ).map((item) => {
    if (!item.submenu || item.columns?.length) return item;
    const normalizedLinks = item.submenu.map((s) =>
      typeof s === "string"
        ? { label: s, href: "#" }
        : { label: s.label ?? s.text ?? "", href: s.href ?? "#" }
    );
    return {
      label: item.label,
      href: item.href,
      columns: [{ links: normalizedLinks }],
    };
  });

  const resolvedCtaHref = ctaLink ?? ctaHref ?? ctaButtonLink;
  const resolvedCta =
    callToAction ??
    (ctaText && resolvedCtaHref
      ? { label: ctaText, href: resolvedCtaHref }
      : ctaButtonText && ctaButtonLink
        ? { label: ctaButtonText, href: ctaButtonLink }
        : cta?.text && cta?.href
          ? { label: cta.text, href: cta.href }
          : undefined);

  // Flatten the link list for the mobile menu — top-level items plus any
  // submenu children, indented.
  //
  // `header: true` marks a GROUP HEADER — an item that owns children and has no
  // page of its own. There is no hover on mobile, so a header rendered as a link
  // was doubly wrong: tapping it jumped to the top of the page AND closed the
  // menu, with nothing to signal it was not a destination. Headers render as a
  // non-interactive <div> (see the render below); the indented children beneath
  // them stay real links, and they are the only way into the group.
  const mobileLinks: { label: string; href: string; indent?: boolean; header?: boolean }[] = [];
  for (const item of resolvedMenuItems) {
    const kids = item.columns?.flatMap((col) => col.links ?? []) ?? [];
    if (kids.length > 0) {
      mobileLinks.push({ label: item.label, href: "", header: true });
    } else {
      mobileLinks.push({ label: item.label, href: item.href ?? "#" });
    }
    item.columns?.forEach((col) => {
      col.links?.forEach((l) => {
        mobileLinks.push({ label: l.label, href: l.href, indent: true });
      });
    });
  }

  // Pill styling in the transparent state — primaryColor at low alpha gives a
  // brand-tinted soft fill, with a stronger primaryColor outline ring for
  // separation. Works against either a light or dark hero because the pill
  // sits between the text and the hero background.
  const pillBg = `${primaryColor}26`; // ~15% alpha
  const pillRing = `${primaryColor}80`; // ~50% alpha

  // Transparent-state nav-link pills: a fully-opaque dark fill so the
  // links read clearly over any hero photo. Deliberately a neutral dark
  // (NOT primaryColor) so the pills stay a visual tier below the
  // solid-primaryColor CTA — the CTA must remain the single most
  // prominent action. Filled-state pills are unaffected (they go
  // transparent on the filled bar as before).
  const navPillSolidBg = "rgba(17,17,19,0.92)";

  // Hamburger bars track the active text color so the icon is always legible:
  // near-black over a light hero, white over a dark hero or the filled bar.
  const burgerColor = scrolled ? filledTextColor : transparentTextColor;

  // Halo polarity for the logo IMAGE: dark halo on a light surface, light halo
  // on a dark one, so a logo that would otherwise vanish keeps an edge.
  //
  // This does NOT reduce to bgIsLight alone. Unscrolled, bgIsLight is right —
  // the bar is transparent and the hero behind it is what backgroundColor
  // describes. Scrolled, the surface is the BAR, and when bgIsLight the bar is
  // primaryColor — which is dark on most real sites (#1c2a38, #1e3a5f, and
  // mid-tone oranges like #d16912/#f7931e all fall under isLight's 0.179
  // luminance threshold). Collapsing to bgIsLight would put a dark halo on a
  // dark bar for exactly those sites. filledTextColor on line 253 already
  // draws this same distinction through readable(primaryColor); the halo has to
  // follow the same surface, so it asks the same question of the same prop.
  const logoSurfaceIsLight = scrolled
    ? bgIsLight && isLight(primaryColor)
    : bgIsLight;

  return (
    <>
    <header
      ref={headerRef}
      data-wf-auth-host
      // AUTH LANE: the bar gives up width on the RIGHT only, against the lane
      // SiteAuthControl publishes for its fixed pill (0px when the pill is not
      // in the top-right corner). Left padding is NOT a plain px-3/md:px-6 any
      // more: `max(base, (100% - 72rem)/2)` is the algebraic identity of what
      // `justify-center` was doing to the max-w-6xl bar, so switching to
      // justify-start reproduces today's geometry exactly at lane=0 while
      // pinning the left edge as the right side shrinks. Plain justify-start
      // would have slammed wide layouts left; symmetric padding would have
      // moved BOTH edges inward. 100% (not 100vw) because the header is
      // left-0 right-0, so 100% is its own width and excludes the scrollbar.
      className="fixed left-0 right-0 top-[calc(0.75rem_+_var(--wf-banner-offset,0px))] z-50 flex justify-start pl-[max(0.75rem,calc((100%_-_72rem)/2))] pr-[calc(0.75rem_+_var(--wf-auth-lane,0px))] md:top-[calc(1.25rem_+_var(--wf-banner-offset,0px))] md:pl-[max(1.5rem,calc((100%_-_72rem)/2))] md:pr-[calc(1.5rem_+_var(--wf-auth-lane,0px))]"
      aria-label="Site"
    >
      <div
        className="flex w-full max-w-6xl items-center justify-between rounded-full border px-3 py-2 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-out md:px-4 md:py-2.5"
        style={{
          backgroundColor: scrolled ? filledBackground : "transparent",
          borderColor: scrolled
            ? "rgba(255,255,255,0.12)"
            : `${primaryColor}33`,
          boxShadow: scrolled ? "0 10px 30px -12px rgba(0,0,0,0.35)" : "none",
          backdropFilter: scrolled ? "saturate(140%) blur(8px)" : "none",
          WebkitBackdropFilter: scrolled ? "saturate(140%) blur(8px)" : "none",
        }}
      >
        {subheadline ? <span className="sr-only">{subheadline}</span> : null}

        <a
          href={logoHref}
          data-wf-image="imageUrl"
          className="flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-base font-semibold tracking-tight transition-[color,opacity] duration-300 hover:opacity-90"
          style={{
            color: scrolled ? filledTextColor : transparentTextColor,
            textShadow:
              !scrolled && !bgIsLight ? "0 1px 2px rgba(0,0,0,0.35)" : "none",
          }}
        >
          {resolvedLogoSrc ? (
            <img
              src={resolvedLogoSrc}
              alt={logoAlt}
              className="h-7 w-auto max-w-[160px] object-contain"
              style={{
                // drop-shadow, NOT box-shadow: it follows the alpha channel, so
                // on the transparent-background PNG/SVG a logo almost always is
                // this traces the artwork. box-shadow would draw a grey
                // rectangle around the <img> box instead.
                filter: logoSurfaceIsLight
                  ? "drop-shadow(0 1px 2px rgba(0,0,0,0.35))"
                  : "drop-shadow(0 1px 2px rgba(255,255,255,0.45))",
                // Match the bar's own 500ms ease-out so the polarity flip rides
                // the same transition instead of snapping mid-scroll.
                transition: "filter 500ms ease-out",
              }}
            />
          ) : null}
          <span className={resolvedLogoSrc ? "sr-only" : ""} data-wf-path="headline">
            {displayLogoText}
          </span>
        </a>
        {!resolvedLogoSrc && showSlots ? (
          <EmptyImageSlot path="imageUrl" whileEditing className="h-8 w-24 shrink-0" />
        ) : null}

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {resolvedMenuItems.map((item, index) => {
            const children =
              item.columns?.flatMap((col) => col.links ?? []) ?? [];
            // A group header is NOT a destination. An item WITH children opens a
            // flyout and has no page of its own, so it renders <button>; an item
            // WITHOUT children is a real link and renders <a href> exactly as
            // before. Rendering the header as <a href="#"> made clicking it jump
            // to the top of the page — a wrong action with no way to undo it.
            //
            // ONE JSX block, conditional element type: PillTag switches the tag
            // and pillProps switches only the tag-specific attributes, so the
            // className / style / label / chevron below can never drift apart
            // between the two branches.
            //
            // <button> is deliberate and load-bearing: it is natively focusable,
            // so the panel's group-focus-within still opens the flyout for
            // keyboard users. A <span>/<div> would NOT be focusable and would
            // silently break keyboard access to the submenu.
            const isGroupHeader = children.length > 0;
            const PillTag = isGroupHeader ? "button" : "a";
            const pillProps = isGroupHeader
              // type="button" is mandatory — a bare <button> defaults to
              // type="submit" and would submit any form it is ever nested in.
              // border:none resets the UA default border the anchor never had.
              ? { type: "button" as const, "aria-haspopup": "true" as const }
              : { href: item.href ?? "#" };
            const pill = (
              <PillTag
                {...pillProps}
                className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-[background-color,box-shadow,opacity,color] duration-300 hover:opacity-100"
                style={{
                  // PER-STATE text: in the transparent state the pill carries
                  // its own solid dark fill (navPillSolidBg) so text is white;
                  // when scrolled the pill goes transparent and sits directly on
                  // the filled bar, so it must adopt the bar's readable color
                  // (dark on a light brand bar, white on a dark bar). A single
                  // shared value would put dark text on the dark transparent pill.
                  color: scrolled ? filledTextColor : "rgb(255 255 255)",
                  backgroundColor: scrolled ? "transparent" : navPillSolidBg,
                  boxShadow: "none",
                  opacity: scrolled ? 0.9 : 1,
                  // UA default border reset — <button> ships one, <a> does not.
                  border: "none",
                  // <button> does not inherit the bar's font; <a> does.
                  font: "inherit",
                  cursor: "pointer",
                }}
              >
                {item.label}
                {isGroupHeader ? (
                  <svg
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    aria-hidden
                  >
                    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : null}
              </PillTag>
            );

            // Items with no submenu children render exactly as before.
            if (children.length === 0) {
              return <div key={`${item.label}-${index}`}>{pill}</div>;
            }

            // Items WITH children get a hover/focus-within flyout. The parent
            // pill still links to item.href (e.g. /services); the panel exposes
            // the children that previously only reached the mobile menu. Pure
            // CSS (group-hover + group-focus-within) so keyboard tabbing opens
            // it too — no JS state. Panel matches the mobile menu styling
            // (filledBackground + white links).
            return (
              <div key={`${item.label}-${index}`} className="group relative">
                {pill}
                <div
                  className="invisible absolute left-0 top-full mt-2 min-w-[13rem] -translate-y-1 rounded-2xl p-2 opacity-0 transition-[opacity,transform,visibility] duration-200 ease-out group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100"
                  style={{
                    backgroundColor: filledBackground,
                    boxShadow: "0 20px 40px -16px rgba(0,0,0,0.5)",
                    border: "1px solid rgba(255,255,255,0.12)",
                  }}
                  role="menu"
                  aria-label={item.label}
                >
                  {children.map((child, ci) => (
                    <a
                      key={`${child.href}-${ci}`}
                      href={child.href}
                      role="menuitem"
                      className="block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors hover:bg-white/10"
                      style={{ color: filledTextColor }}
                    >
                      {child.label}
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
          {resolvedCta ? (
            <a
              href={resolvedCta.href}
              data-wf-href="ctaLink"
              data-wf-path="ctaText"
              className="ml-2 shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-[background-color,box-shadow,color] duration-300 hover:opacity-90"
              style={{
                // Transparent state: solid primaryColor pill — stands out
                // against the hero with brand color.
                // Filled state: subtle white-tinted pill with a white outline.
                // This avoids the collision that would happen on light-dominant
                // pages where filledBackground IS primaryColor — a primaryColor
                // CTA would camouflage into the bar. The frosted-white pill
                // stays distinct against both filled-state backgrounds
                // (primaryColor bar OR near-black bar).
                // Transparent state: pill IS primaryColor, so derive text from
                // primaryColor (dark on a light brand like yellow, white on a
                // dark brand). Filled state: frosted pill over the bar — adopt
                // the bar's readable color via filledTextColor.
                color: scrolled ? filledTextColor : readable(primaryColor),
                backgroundColor: scrolled
                  ? "rgba(255,255,255,0.18)"
                  : primaryColor,
                boxShadow: scrolled
                  ? "inset 0 0 0 1px rgba(255,255,255,0.4)"
                  : `0 6px 20px -8px ${primaryColor}`,
              }}
            >
              {resolvedCta.label}
            </a>
          ) : null}
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-[background-color,box-shadow] duration-300 md:hidden"
          style={{
            backgroundColor: scrolled ? "rgba(255,255,255,0.12)" : pillBg,
            boxShadow: scrolled
              ? "inset 0 0 0 1px rgba(255,255,255,0.2)"
              : `inset 0 0 0 1px ${pillRing}`,
          }}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="navbar-mobile-menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span className="relative block h-3.5 w-5">
            <span
              className="absolute left-0 right-0 h-0.5 rounded transition-[transform,background-color,top] duration-300"
              style={{
                top: mobileOpen ? "calc(50% - 1px)" : "0",
                transform: mobileOpen ? "rotate(45deg)" : "rotate(0deg)",
                backgroundColor: burgerColor,
              }}
            />
            <span
              className="absolute left-0 right-0 top-1/2 -mt-px h-0.5 rounded transition-[opacity,background-color] duration-200"
              style={{
                opacity: mobileOpen ? 0 : 1,
                backgroundColor: burgerColor,
              }}
            />
            <span
              className="absolute left-0 right-0 h-0.5 rounded transition-[transform,background-color,bottom] duration-300"
              style={{
                bottom: mobileOpen ? "calc(50% - 1px)" : "0",
                transform: mobileOpen ? "rotate(-45deg)" : "rotate(0deg)",
                backgroundColor: burgerColor,
              }}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="navbar-mobile-menu"
            className="absolute left-3 right-3 top-[calc(100%+0.5rem)] overflow-hidden rounded-2xl md:hidden"
            style={{
              backgroundColor: filledBackground,
              boxShadow: "0 20px 40px -16px rgba(0,0,0,0.5)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            <ul className="flex flex-col py-2">
              {mobileLinks.map((l, i) => (
                <li key={`${l.href || l.label}-${i}`}>
                  {l.header ? (
                    // Group header — NOT a link. No href, no onClick, no hover
                    // affordance: tapping it must do nothing at all. Styled like
                    // a row so the list reads evenly, but dimmed and letter-spaced
                    // so it reads as a section label rather than a dead link.
                    <div
                      className="block px-5 pb-1 pt-3 text-xs font-semibold uppercase tracking-widest"
                      style={{ color: filledTextColor, opacity: 0.55 }}
                    >
                      {l.label}
                    </div>
                  ) : (
                    <a
                      href={l.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-5 py-3 text-base font-medium transition-colors hover:bg-white/10 ${
                        l.indent ? "pl-9 text-sm opacity-80" : ""
                      }`}
                      style={{ color: filledTextColor }}
                    >
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
              {resolvedCta ? (
                <li className="px-4 py-3">
                  <a
                    href={resolvedCta.href}
                    data-wf-href="ctaLink"
                    data-wf-path="ctaText"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-full px-4 py-3 text-center text-sm font-semibold"
                    style={{
                      // Frosted pill over the mobile panel (filledBackground) —
                      // same readable color as the bar so it isn't white-on-yellow.
                      backgroundColor: "rgba(255,255,255,0.18)",
                      boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.4)",
                      color: filledTextColor,
                    }}
                  >
                    {resolvedCta.label}
                  </a>
                </li>
              ) : null}
            <li className="px-4 pb-3 pt-1">
                <div data-wf-auth-slot />
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
    {/* In-flow clearance for the fixed bar above. Height comes from the var
        published in the effect; the 0px fallback is what the server renders
        and what stands until the first measurement lands. */}
    <div
      aria-hidden
      style={{ height: "var(--wf-navbar-offset, 0px)", backgroundColor: clearanceColor }}
    />
    </>
  );
}
