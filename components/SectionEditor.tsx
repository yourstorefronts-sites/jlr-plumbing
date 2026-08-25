'use client';

import { useEffect, useRef } from 'react';
import { useEditMode } from './EditModeProvider';
import { getByPath } from '@/lib/getByPath';

// Recursively collect dotted paths whose value === target (compared as a string,
// so numeric props also match the DOM's textContent).
function findPaths(obj: any, target: string, base = ''): string[] {
  const out: string[] = [];
  if (obj == null) return out;
  if (typeof obj === 'string') {
    if (obj === target && base) out.push(base);
    return out;
  }
  if (typeof obj === 'number') {
    if (String(obj) === target && base) out.push(base);
    return out;
  }
  if (Array.isArray(obj)) {
    obj.forEach((v, i) => out.push(...findPaths(v, target, base ? `${base}.${i}` : String(i))));
    return out;
  }
  if (typeof obj === 'object') {
    for (const k of Object.keys(obj)) {
      out.push(...findPaths((obj as Record<string, unknown>)[k], target, base ? `${base}.${k}` : k));
    }
  }
  return out;
}

// getByPath: look up the original value at a dotted path so we know whether to
// save as string or number — JSONB preserves the type and the server render
// needs it. Shared with ImageEditor/LinkEditor via lib/getByPath.

// Text inside these is never made editable. Buttons/links are NOT in this list
// anymore: their text is editable, but their click default is suppressed while
// editing so they don't navigate or fire handlers.
const SKIP = 'input, textarea, select, [data-wf-noedit], [data-wf-editable]';
const CLICKABLE = 'a, button, [role="button"]';

// Dev-only editability diagnostics. Append ?wfdebug to any page URL, enter text
// edit mode, and every text node the editor could NOT make editable is logged
// with a reason and pushed to window.__WF_SKIPS__ (run copy(window.__WF_SKIPS__)
// in the console to grab it). Off unless the flag is present — owners never see it.
const WF_EDIT_DEBUG = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('wfdebug');

// Matches any string containing at least one letter or digit in ANY script.
// Built with the RegExp constructor rather than a /u literal so it type-checks
// under the repo's es5 tsc target (TS1501 only fires on /u regex literals, not on
// a constructor's flag-string argument). \p{...} + u is supported at runtime by
// all current browsers and the Node SSR runtime, which is where this code runs.
// An explicit data-wf-path marker OVERRIDES this filter: a marked lone glyph
// (a "+" or "%" stat suffix) is real owner-editable content even though it has
// no letter or digit — only unmarked symbol runs are decoration.
const WF_HAS_ALNUM = new RegExp('[\\p{L}\\p{N}]', 'u');

// Generic in-place text editor for one section. In edit mode it walks the section
// root, finds leaf text nodes, resolves each one's prop path ONCE by matching the
// text against the section's props, and only makes it editable if that match is
// unique. Strings save as strings; numbers save as numbers. For text inside a
// link/button, a capture-phase click listener blocks navigation while editing.
export default function SectionEditor({
  index,
  component,
  sectionProps,
}: {
  index: number;
  component: string;
  sectionProps: Record<string, unknown>;
}) {
  const edit = useEditMode();
  const markerRef = useRef<HTMLSpanElement>(null);
  const editing = edit?.mode === 'text';

  useEffect(() => {
    if (!editing || !edit) return;
    const root = markerRef.current?.closest('[data-wf-section-index]') as HTMLElement | null;
    if (!root) return;

    const wfSkip = (reason: string, text: string, extra: Record<string, unknown> = {}) => {
      if (!WF_EDIT_DEBUG) return;
      const rec = { kind: 'text', component, index, reason, text: text.slice(0, 80), ...extra };
      console.warn('[wf-skip]', rec);
      const w = window as any;
      (w.__WF_SKIPS__ = w.__WF_SKIPS__ || []).push(rec);
    };

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const t = node.textContent?.trim() ?? '';
        if (!t) return NodeFilter.FILTER_REJECT;
        const p = node.parentElement;
        // Decorative, symbol-only runs (quote glyphs, em-dashes, bullets, arrows)
        // are not editable content: reject silently so they are neither made
        // editable nor logged as skips — UNLESS the parent carries an explicit
        // data-wf-path marker. A marked glyph (a "+"/"%" stat suffix span) is
        // real content the owner must reach; only unmarked symbols are decor.
        // The empty-text, non-leaf, and skip-zone rejections still apply to
        // marked nodes.
        if (!WF_HAS_ALNUM.test(t) && !p?.dataset.wfPath) return NodeFilter.FILTER_REJECT;
        if (!p || p.children.length !== 0) {
          wfSkip('non-leaf', t, { tag: p?.tagName.toLowerCase() });
          return NodeFilter.FILTER_REJECT;
        }
        if (p.closest(SKIP)) {
          wfSkip('skip-zone', t, { tag: p.tagName.toLowerCase() });
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      },
    });

    const cleanups: (() => void)[] = [];
    // Flipped when this scan is torn down (Done, mode switch, or effect
    // re-run). A blur-triggered save is async: clicking Done blurs the field
    // and starts the save, cleanup runs while it's in flight, and the
    // continuation would otherwise paint its status color onto an element
    // that has already been cleaned — leaving a green outline nothing will
    // ever clear. Removing the blur listener can't cancel an in-flight
    // handler, so the handler checks this before painting.
    let disposed = false;

    // No undo/restore chip in text mode (removed by decision): a text edit is
    // recoverable by retyping, so the affordance carried more confusion than
    // value. Links and images keep both buttons in their own modals — their
    // originals aren't visible on the page and can't be retyped from memory.
    const seen = new Set<HTMLElement>();
    let node: Node | null;
    while ((node = walker.nextNode())) {
      const el = (node as Text).parentElement!;
      if (seen.has(el)) continue;
      seen.add(el);

      const original = el.textContent ?? '';
      const explicit = el.dataset.wfPath;
      const paths = explicit ? [explicit] : findPaths(sectionProps, original);
      if (paths.length !== 1) {
        wfSkip(paths.length === 0 ? 'no-prop-match' : 'ambiguous-match', original, {
          matchCount: paths.length,
          hasMarker: !!explicit,
          tag: el.tagName.toLowerCase(),
        });
        continue; // only outline text we can map to exactly one prop
      }
      const path = paths[0];
      const originalValue = getByPath(sectionProps, path);
      const isNumber = typeof originalValue === 'number';

      el.setAttribute('contenteditable', 'true');
      // Number fields seed the baseline from the PROP, not scan-time DOM text:
      // an animated stat (count-up) scanned mid-flight would otherwise record
      // "0" as its original, and any later blur would diff against that. For
      // string fields the DOM text is the prop text, so nothing changes.
      el.dataset.wfOriginal = isNumber ? String(originalValue) : original;
      el.style.outline = '2px dashed rgba(59,130,246,0.7)';
      el.style.outlineOffset = '2px';
      el.style.borderRadius = '3px';

      // If the editable text is inside (or is) a link/button, suppress its click
      // while edit mode is on, so the owner's click lands as a caret in the text
      // instead of navigating or firing the host's handler.
      const clickHost = (el.closest(CLICKABLE) as HTMLElement | null) ?? null;
      const clickHandler = (e: MouseEvent) => { e.preventDefault(); e.stopPropagation(); };
      if (clickHost) clickHost.addEventListener('click', clickHandler, true);

      const onBlur = async () => {
        const next = el.textContent ?? '';
        const orig = el.dataset.wfOriginal ?? '';
        // Number fields compare on a normalized form (thousands commas and
        // whitespace stripped): the animated stat renders 1200 as "1,200" via
        // toLocaleString, and that formatting alone must not read as an edit.
        const norm = (s: string) => s.replace(/[,\s]/g, '');
        const unchanged = isNumber ? norm(next) === norm(orig) : next === orig;
        if (unchanged) { el.style.outline = '2px dashed rgba(59,130,246,0.7)'; return; }

        let valueToSave: unknown = next;
        if (isNumber) {
          const trimmed = next.trim();
          // Commas are accepted only as standard thousands separators, so
          // "1,300" saves as 1300 while "1,2,3" is rejected instead of being
          // silently collapsed to 123.
          const commaOk = !trimmed.includes(',') || /^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(trimmed);
          const parsed = trimmed === '' || !commaOk ? NaN : Number(norm(trimmed));
          if (!Number.isFinite(parsed)) {
            el.textContent = orig;
            el.style.outline = '2px solid #ef4444';
            return;
          }
          valueToSave = parsed;
        }

        el.style.outline = '2px solid #f59e0b';
        // try/catch so a THROWN rejection (as opposed to a returned {error})
        // can't leave the outline stuck amber with no feedback.
        try {
          const { error } = await edit.saveOverride(index, component, path, valueToSave);
          if (error) {
            console.error('[SectionEditor] save failed', error);
            // Text still reverts after teardown — the DOM must not show
            // content that didn't save — but status colors don't paint.
            el.textContent = orig;
            if (!disposed) el.style.outline = '2px solid #ef4444';
          } else if (!disposed) {
            el.dataset.wfOriginal = isNumber ? String(valueToSave) : next;
            el.style.outline = '2px solid #22c55e';
          }
        } catch (err) {
          console.error('[SectionEditor] save threw', err);
          el.textContent = orig;
          if (!disposed) el.style.outline = '2px solid #ef4444';
        }
      };
      el.addEventListener('blur', onBlur);
      cleanups.push(() => {
        el.removeAttribute('contenteditable');
        // Clear the edit styling outright rather than restoring values
        // captured at scan time. Editable leaves carry no inline outline or
        // border-radius of their own (their look is class-driven), so the
        // true pre-edit state is "no inline value" — whereas a captured
        // string can be a leftover status color from an earlier session
        // (a save that resolved after teardown), which restore would then
        // faithfully re-paint forever. outline-offset was set at scan time
        // too and previously never cleared.
        el.style.removeProperty('outline');
        el.style.removeProperty('outline-offset');
        el.style.removeProperty('border-radius');
        delete el.dataset.wfOriginal;
        el.removeEventListener('blur', onBlur);
        if (clickHost) clickHost.removeEventListener('click', clickHandler, true);
      });
    }
    return () => {
      disposed = true;
      cleanups.forEach((c) => c());
    };
  }, [editing, edit, index, component, sectionProps]);

  return <span ref={markerRef} style={{ display: 'none' }} data-wf-noedit aria-hidden />;
}
