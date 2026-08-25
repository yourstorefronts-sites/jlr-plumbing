'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useEditMode } from './EditModeProvider';
import { resolveRepeatable, type RepeatableEntry } from './blocks/repeatables';

type Block = { componentName: string; props: Record<string, unknown>; baseProps?: Record<string, unknown> };
type Target = {
  sectionIndex: number;
  component: string;
  /** The section wrapper ([data-wf-section-index]). */
  el: HTMLElement;
  /** The populated alias on this section (see resolveRepeatable). */
  prop: string;
  entry: RepeatableEntry;
  /** Item count as rendered by the server (from the merged props). */
  count: number;
  primaryColor: string;
};

// Page-level editor for REPEATABLE UNITS (FAQ pairs, reviews, steps, team
// members, …). Sibling of ImageEditor / LinkEditor: in 'items' mode it finds
// every section wrapper whose block is in the repeatables manifest and anchors
// one stepper pill — "FAQs  [−] 5 [+]" — at the section's top-left (top-right
// is where the auth pill lives). "+" appends a manifest placeholder, "−" removes
// the LAST item; both write the whole array through saveItems (which also
// clears stale per-item overrides) and then router.refresh() re-renders the
// force-dynamic page with the new array while edit-mode state survives.
//
// Demo visitors ("Try adding / removing items" on a preview) get the same
// steppers, found and drawn the same way. Unlike the text/image/link editors
// there is no local DOM mutation to show them, so "+" / "−" in the demo shows
// the shared demo note in the pill instead (DEMO_ITEMS_HINT — the same copy
// SiteAuthControl's hint bar shows for this mode) and does nothing else: no
// saveItems, no router.refresh, no count change. The owner path is unchanged.
//
// Count display mirrors the rating control in TestimonialCarouselDrag: local
// optimistic state seeded from the server props and re-synced when they change.
// The demo copy for this mode. One string, two surfaces: SiteAuthControl's
// fixed hint bar (next to the image/link/text demo lines) and the pill note a
// demo visitor sees after pressing + or −. Same shape as the other demo lines:
// "Demo — <the owner's instruction>. Changes are not saved."
export const DEMO_ITEMS_HINT = 'Demo — use − and + at the top of a section to remove or add entries. Changes are not saved.';

export default function ItemsEditor({ blocks }: { blocks: Block[] }) {
  const edit = useEditMode();
  const router = useRouter();
  // Mounted for ANYONE in items mode, like ImageEditor/LinkEditor in theirs;
  // isOwner decides only whether "+" / "−" persist (see step()).
  const active = edit?.mode === 'items';
  const isOwner = !!edit?.isOwner;

  const [targets, setTargets] = useState<Target[]>([]);
  const [rects, setRects] = useState<Record<number, DOMRect>>({});
  const [counts, setCounts] = useState<Record<number, number>>({});
  const [busy, setBusy] = useState<Record<number, boolean>>({});
  const [errors, setErrors] = useState<Record<number, string | null>>({});
  // Demo only: which section's pill is showing DEMO_ITEMS_HINT after a press.
  const [demoNote, setDemoNote] = useState<Record<number, boolean>>({});
  // A save that succeeded but whose refresh hasn't landed yet: keep showing the
  // optimistic count through any rescan until the server count catches up.
  const pendingRef = useRef<Record<number, number>>({});
  const busyRef = useRef<Record<number, boolean>>({});

  const scan = useCallback(() => {
    if (!active) { setTargets([]); setRects({}); return; }
    const found: Target[] = [];
    document.querySelectorAll<HTMLElement>('[data-wf-section-index]').forEach((wrapper) => {
      const sectionIndex = Number(wrapper.dataset.wfSectionIndex);
      if (!Number.isFinite(sectionIndex)) return;
      const block = blocks[sectionIndex];
      if (!block) return;
      const component = wrapper.dataset.wfSectionComponent || block.componentName;
      const resolved = resolveRepeatable(component, block.props ?? {});
      if (!resolved) return;
      const primaryColor = typeof block.props?.primaryColor === 'string' && block.props.primaryColor ? block.props.primaryColor : '#111111';
      found.push({ sectionIndex, component, el: wrapper, prop: resolved.prop, entry: resolved.entry, count: resolved.items.length, primaryColor });
    });
    setTargets(found);
  }, [active, blocks]);

  useEffect(() => {
    if (!active) { scan(); return; }
    scan();
    let raf = 0;
    const debounced = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => scan()); };
    const roots = document.querySelectorAll('[data-wf-section-index]');
    const obs = new MutationObserver(debounced);
    roots.forEach((r) => obs.observe(r, { childList: true, subtree: true }));
    return () => { cancelAnimationFrame(raf); obs.disconnect(); };
  }, [active, scan]);

  // Re-seed the visible counts from the server whenever the targets (i.e. the
  // blocks prop) change — except where an optimistic value is still pending and
  // the server hasn't caught up yet.
  useEffect(() => {
    setCounts((prev) => {
      const next: Record<number, number> = {};
      for (const t of targets) {
        const pending = pendingRef.current[t.sectionIndex];
        if (pending !== undefined && pending !== t.count && !busyRef.current[t.sectionIndex]) {
          next[t.sectionIndex] = pending;
        } else {
          if (pending !== undefined && pending === t.count) delete pendingRef.current[t.sectionIndex];
          next[t.sectionIndex] = prev[t.sectionIndex] !== undefined && busyRef.current[t.sectionIndex] ? prev[t.sectionIndex] : t.count;
        }
      }
      return next;
    });
  }, [targets]);

  // Anchor rect: the wrapper is a class-less in-flow div, so its rect is the
  // block's section rect. Blocks with an out-of-flow root (a fixed header) leave
  // the wrapper at zero height — fall back to the first child's rect then.
  const measure = useCallback(() => {
    setRects(() => {
      const next: Record<number, DOMRect> = {};
      for (const t of targets) {
        let r = t.el.getBoundingClientRect();
        if (r.height < 8) {
          const child = t.el.firstElementChild as HTMLElement | null;
          if (child) r = child.getBoundingClientRect();
        }
        next[t.sectionIndex] = r;
      }
      return next;
    });
  }, [targets]);

  useEffect(() => {
    if (!active) return;
    measure();
    let raf = 0;
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(measure); };
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onScroll);
    const interval = window.setInterval(measure, 500);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onScroll);
      window.clearInterval(interval);
    };
  }, [active, measure]);

  if (!active || !edit) return null;

  const step = async (t: Target, delta: 1 | -1) => {
    const idx = t.sectionIndex;
    // Demo visitor: surface the note, persist nothing, refresh nothing, keep
    // the count. (saveItems would be a no-op for a non-owner anyway — the
    // early return is so the demo never even reaches the provider.)
    if (!isOwner) { setDemoNote((d) => ({ ...d, [idx]: true })); return; }
    if (busyRef.current[idx]) return;
    const block = blocks[idx];
    if (!block) return;
    // Always derive from the MERGED props so earlier per-item edits are kept.
    const resolved = resolveRepeatable(t.component, block.props ?? {});
    if (!resolved) return;
    const items = resolved.items;
    const max = resolved.entry.max ?? Infinity;
    let next: unknown[];
    if (delta > 0) {
      if (items.length >= max) return;
      next = [...items, resolved.entry.newItem(items.length)];
    } else {
      if (items.length <= resolved.entry.min) return;
      next = items.slice(0, -1);
    }

    busyRef.current[idx] = true;
    setBusy((b) => ({ ...b, [idx]: true }));
    setErrors((e) => ({ ...e, [idx]: null }));
    setCounts((c) => ({ ...c, [idx]: next.length }));
    try {
      const { error } = await edit.saveItems(idx, t.component, resolved.prop, next);
      if (error) {
        setErrors((e) => ({ ...e, [idx]: error }));
        setCounts((c) => ({ ...c, [idx]: items.length }));
        return;
      }
      pendingRef.current[idx] = next.length;
      router.refresh();
    } catch (err) {
      setErrors((e) => ({ ...e, [idx]: err instanceof Error ? err.message : String(err) }));
      setCounts((c) => ({ ...c, [idx]: items.length }));
    } finally {
      busyRef.current[idx] = false;
      setBusy((b) => ({ ...b, [idx]: false }));
    }
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-[9998]">
      {targets.map((t) => {
        const r = rects[t.sectionIndex];
        if (!r) return null;
        const idx = t.sectionIndex;
        const count = counts[idx] ?? t.count;
        const isBusy = !!busy[idx];
        const atMin = count <= t.entry.min;
        const atMax = t.entry.max !== null && count >= t.entry.max;
        const err = errors[idx];
        return (
          <div
            key={idx}
            className="pointer-events-auto absolute flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1.5 text-zinc-900 shadow-lg ring-2 ring-white"
            style={{ top: r.top + 8, left: r.left + 8 }}
            data-wf-noedit
          >
            <span className="text-xs font-semibold">{t.entry.label}</span>
            <button
              type="button"
              onClick={() => step(t, -1)}
              disabled={isBusy || atMin}
              aria-label={`Remove the last item from ${t.entry.label}`}
              className="flex h-6 w-6 items-center justify-center rounded-full border text-sm font-bold leading-none disabled:opacity-40"
              style={{ borderColor: t.primaryColor, color: t.primaryColor }}
            >
              −
            </button>
            <span className="text-xs tabular-nums">{count}</span>
            <button
              type="button"
              onClick={() => step(t, 1)}
              disabled={isBusy || atMax}
              aria-label={`Add an item to ${t.entry.label}`}
              className="flex h-6 w-6 items-center justify-center rounded-full border text-sm font-bold leading-none disabled:opacity-40"
              style={{ borderColor: t.primaryColor, color: t.primaryColor }}
            >
              +
            </button>
            {isBusy && <span className="text-xs text-zinc-500">Saving…</span>}
            {err && <span className="max-w-[16rem] text-xs text-red-600">{err}</span>}
            {!isOwner && demoNote[idx] && <span className="max-w-[16rem] text-xs text-zinc-500">{DEMO_ITEMS_HINT}</span>}
          </div>
        );
      })}
    </div>
  );
}
