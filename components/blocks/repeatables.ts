// Repeatable-unit manifest for the owner "Add / remove items" editor (ItemsEditor).
//
// Pure data, no React. One entry per block whose array prop an owner may grow or
// shrink one item at a time. Grounded in element-inventory.txt §2 and
// star-stepper-pattern.txt §D:
//   - props:   alias names in preference order. At runtime the alias that is
//              currently NON-EMPTY on the section wins (resolveRepeatable); the
//              order only decides the default when every alias is empty. Writing
//              to a fixed canonical alias while another alias is populated would
//              leave two non-empty arrays with identical strings, which makes
//              SectionEditor's findPaths() report 'ambiguous-match' and the text
//              un-editable.
//   - min:     1 for every block that `return null`s at zero items — saving []
//              would collapse the section, hide the stepper and strand the owner.
//   - max:     the block's own .slice cap, or null when uncapped.
//   - newItem: a placeholder matching the block's declared item type. Every
//              string is distinct and non-empty so SectionEditor can map each
//              rendered leaf back to exactly one prop path.
//
// Deliberately absent (and why):
//   HeroGeometricShapes, BentoGridAsymmetric, VideoBackgroundGrid — fixed-count layouts.
//   (GalleryHorizontalScroll.images and ParallaxMasonryGallery.images ARE listed:
//     newItem() is "" — visitors never see it (both blocks filter ""), while an
//     owner in any edit mode sees an EmptyImageSlot for it and fills it in image
//     mode through ImageEditor. The count the stepper shows includes empty slots.)
//   ArticleGridSimple, HeroSplitSlider, HoverImageRevealList, ScrollingImageFrames,
//     FeatureAccordionSticky — item type REQUIRES imageUrl/image and the image is the
//     point of the block; an empty image renders nothing and no editor can fill it.
//   TestimonialVideoGrid, VideoEmbedGrid — items need media ids/URLs no editor can set.
//   PricingToggleSwitch — two independent arrays (monthlyTiers/yearlyTiers), not aliases.
//   FooterMegaColumns — certifications never renders; columns/legalLinks are nested (v2).
//   FooterRevealPerspective.links — hrefs carry no data-wf-href marker, so a new link
//     could never be retargeted.
//   HeroLocalService.callToAction — an empty array falls back to the scalar CTA pair;
//     a placeholder would silently replace both real buttons.
//   NavbarMegaMenuGlass, FloatingDockNav — site chrome.
//   Nested arrays anywhere (bullets, tier features, submenu, column links).

export type RepeatableEntry = {
  /** Alias names in preference order; the populated one wins at runtime. */
  props: readonly string[];
  /** Short owner-facing noun shown in the stepper pill. */
  label: string;
  /** Floor: 1 where the block renders null at zero items. */
  min: number;
  /** Ceiling from the block's .slice cap; null when uncapped. */
  max: number | null;
  /** Placeholder for the item that will sit at `index` (0-based). */
  newItem: (index: number) => unknown;
};

export const REPEATABLES: Record<string, RepeatableEntry> = {
  BentoGridFeatures: {
    props: ["features"],
    label: "Features",
    min: 1,
    max: null,
    newItem: (i) => ({ title: `New feature ${i + 1}`, description: `Describe feature ${i + 1} here`, iconName: "sparkles" }),
  },
  BentoHoverReveal: {
    props: ["cards"],
    label: "Cards",
    min: 1,
    max: 6,
    newItem: (i) => ({ title: `New card ${i + 1}`, hiddenDescription: `Hidden detail for card ${i + 1}`, icon: "sparkles" }),
  },
  ComparisonTableGlass: {
    props: ["features"],
    label: "Comparison rows",
    min: 1,
    max: null,
    newItem: (i) => ({ feature: `New comparison point ${i + 1}`, ours: true, theirs: false }),
  },
  CouponOfferCard: {
    props: ["offers"],
    label: "Offers",
    min: 1,
    max: null,
    newItem: (i) => ({ title: `New offer ${i + 1}`, amount: `$${(i + 1) * 10} OFF`, terms: `Terms for offer ${i + 1}` }),
  },
  FAQAccordionMinimal: {
    props: ["faqs", "items"],
    label: "FAQs",
    min: 1,
    max: null,
    newItem: (i) => ({ question: `New question ${i + 1}`, answer: `Answer to question ${i + 1} goes here` }),
  },
  FeatureCardsHoverExpand: {
    props: ["cards", "features"],
    label: "Feature cards",
    min: 0,
    max: 4,
    newItem: (i) => ({ title: `New feature card ${i + 1}`, description: `Describe feature card ${i + 1} here`, icon: "sparkles" }),
  },
  GalleryHorizontalScroll: {
    props: ["images"],
    label: "Photos",
    min: 1,
    max: null,
    newItem: () => "",
  },
  GuaranteeBadgesRow: {
    props: ["badges"],
    label: "Badges",
    min: 1,
    max: null,
    newItem: (i) => ({ icon: "shield-check", title: `New guarantee ${i + 1}`, caption: `Caption for guarantee ${i + 1}` }),
  },
  HeroLocalService: {
    props: ["trustBadges", "features"],
    label: "Trust badges",
    min: 0,
    max: null,
    newItem: (i) => `New trust badge ${i + 1}`,
  },
  HeroTypewriter: {
    props: ["dynamicWords"],
    label: "Rotating words",
    min: 0,
    max: null,
    newItem: (i) => `new word ${i + 1}`,
  },
  InfiniteMarquee: {
    props: ["reviews"],
    label: "Reviews",
    min: 0,
    max: null,
    newItem: (i) => ({ name: `Customer ${i + 1}`, text: `Review ${i + 1} text goes here`, rating: 5 }),
  },
  InteractiveStepTabs: {
    props: ["steps"],
    label: "Steps",
    min: 0,
    max: null,
    newItem: (i) => ({ id: `new-step-${i + 1}`, tabTitle: `Step ${i + 1}`, heading: `New step ${i + 1} heading`, description: `Describe step ${i + 1} here` }),
  },
  LogoCloud3D: {
    props: ["logos"],
    label: "Logos",
    min: 0,
    max: null,
    newItem: (i) => `Partner ${i + 1}`,
  },
  ParallaxMasonryGallery: {
    props: ["images"],
    label: "Photos",
    min: 1,
    max: null,
    newItem: () => "",
  },
  LogoGridStagger: {
    props: ["logos"],
    label: "Logos",
    min: 1,
    max: 25,
    newItem: (i) => `Partner ${i + 1}`,
  },
  PricingCardsGlow: {
    props: ["tiers"],
    label: "Pricing tiers",
    min: 1,
    max: null,
    newItem: (i) => ({ name: `New plan ${i + 1}`, price: `$${i + 1}9/mo`, features: [`What plan ${i + 1} includes`], isPopular: false }),
  },
  ProcessTimelineGlowing: {
    props: ["steps"],
    label: "Steps",
    min: 1,
    max: null,
    newItem: (i) => ({ title: `New step ${i + 1}`, description: `Describe step ${i + 1} here` }),
  },
  ServiceAreaColumns: {
    props: ["areas"],
    label: "Service areas",
    min: 1,
    max: null,
    newItem: (i) => `New area ${i + 1}`,
  },
  ServiceDetailFeature: {
    props: ["items"],
    label: "Service details",
    min: 1,
    max: null,
    newItem: (i) => ({ title: `New service ${i + 1}`, body: `Describe service ${i + 1} here` }),
  },
  ServiceGridHoverDraw: {
    props: ["services"],
    label: "Services",
    min: 0,
    max: null,
    newItem: (i) => ({ title: `New service ${i + 1}`, description: `Describe service ${i + 1} here`, icon: "sparkles" }),
  },
  ServiceListClean: {
    props: ["services"],
    label: "Services",
    min: 0,
    max: null,
    newItem: (i) => ({ title: `New service ${i + 1}`, description: `Describe service ${i + 1} here`, icon: "sparkles" }),
  },
  StatCounterGrid: {
    props: ["stats"],
    label: "Stats",
    min: 1,
    max: null,
    newItem: (i) => ({ label: `New stat ${i + 1}`, value: 100 + i + 1, suffix: "+" }),
  },
  StatCounterRing: {
    props: ["stats"],
    label: "Stats",
    min: 1,
    max: null,
    newItem: (i) => ({ label: `New stat ${i + 1}`, value: 10 + i + 1, suffix: "%" }),
  },
  StatsRowLight: {
    props: ["stats"],
    label: "Stats",
    min: 0,
    max: null,
    newItem: (i) => ({ label: `New stat ${i + 1}`, value: 100 + i + 1, suffix: "+" }),
  },
  StepByStepCards: {
    props: ["steps"],
    label: "Steps",
    min: 0,
    max: 8,
    newItem: (i) => ({ stepNumber: i + 1, title: `New step ${i + 1}`, description: `Describe step ${i + 1} here` }),
  },
  StickyScrollProcess: {
    props: ["steps"],
    label: "Steps",
    min: 0,
    max: 12,
    newItem: (i) => ({ stepNumber: i + 1, title: `New step ${i + 1}`, description: `Describe step ${i + 1} here` }),
  },
  TeamCardsFlip: {
    props: ["teamMembers"],
    label: "Team members",
    min: 1,
    max: null,
    newItem: (i) => ({ name: `New team member ${i + 1}`, role: `Role ${i + 1}`, bio: `Short bio for member ${i + 1}` }),
  },
  TeamGridLight: {
    props: ["team", "teamMembers"],
    label: "Team members",
    min: 0,
    max: null,
    newItem: (i) => ({ name: `New team member ${i + 1}`, role: `Role ${i + 1}`, bio: `Short bio for member ${i + 1}` }),
  },
  TestimonialCardsLight: {
    props: ["testimonials", "reviews"],
    label: "Reviews",
    min: 0,
    max: null,
    newItem: (i) => ({ name: `Customer ${i + 1}`, quote: `Review ${i + 1} text goes here`, rating: 5 }),
  },
  TestimonialCarouselDrag: {
    props: ["reviews", "testimonials"],
    label: "Reviews",
    min: 1,
    max: null,
    newItem: (i) => ({ name: `Customer ${i + 1}`, quote: `Review ${i + 1} text goes here`, rating: 5 }),
  },
  TextMarqueeVertical: {
    props: ["words"],
    label: "Marquee words",
    min: 0,
    max: null,
    newItem: (i) => `Word ${i + 1}`,
  },
};

export type ResolvedRepeatable = {
  /** The alias that is populated on this section (or props[0] when all are empty). */
  prop: string;
  /** The current items under that alias, read from the MERGED props. */
  items: unknown[];
  entry: RepeatableEntry;
};

// Pick the alias that currently carries items on this section — the same rule
// the blocks use to resolve their own aliases (`reviews.length > 0 ? reviews :
// testimonials`) — so the editor writes to the array the block is rendering.
export function resolveRepeatable(component: string, props: Record<string, unknown>): ResolvedRepeatable | null {
  const entry = REPEATABLES[component];
  if (!entry) return null;
  for (const prop of entry.props) {
    const v = props[prop];
    if (Array.isArray(v) && v.length > 0) return { prop, items: v, entry };
  }
  return { prop: entry.props[0], items: [], entry };
}
