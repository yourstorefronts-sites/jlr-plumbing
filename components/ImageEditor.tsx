'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useEditMode } from './EditModeProvider';
import { supabaseBrowser } from '@/lib/supabaseBrowser';
import { getByPath } from '@/lib/getByPath';
import { withTimeout, TIMED_OUT } from '@/lib/withTimeout';

type Block = { componentName: string; props: Record<string, any>; baseProps?: Record<string, any> };

// Fallback only: dotted paths whose string value === target.
function findPaths(obj: any, target: string, base = ''): string[] {
  const out: string[] = [];
  if (obj == null) return out;
  if (typeof obj === 'string') { if (obj === target && base) out.push(base); return out; }
  if (Array.isArray(obj)) { obj.forEach((v, i) => out.push(...findPaths(v, target, base ? `${base}.${i}` : String(i)))); return out; }
  if (typeof obj === 'object') { for (const k of Object.keys(obj)) out.push(...findPaths(obj[k], target, base ? `${base}.${k}` : k)); }
  return out;
}

function cssUrl(v: string | null | undefined): string | null {
  if (!v) return null;
  const m = /url\((['"]?)(.*?)\1\)/.exec(v);
  return m ? m[2] : null;
}

// Dev-only editability diagnostics. Append ?wfdebug to any page URL, enter image
// edit mode, and every image/video/background the editor could NOT make editable
// is logged with a reason (and the URL it tried to match) and pushed to
// window.__WF_SKIPS__. Off unless the flag is present — owners never see it.
const WF_EDIT_DEBUG = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('wfdebug');

const UPLOAD_BUCKET = 'build-assets';
const UPLOAD_ACCEPT = 'image/png,image/jpeg,image/webp,image/avif';
const UPLOAD_MIME_EXT: Record<string, string> = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/avif': 'avif' };
// Guards the SOURCE file, pre-decode — what actually uploads is the (usually
// far smaller) downscaled re-encode below. Bucket hard cap is 50 MB.
const UPLOAD_MAX_BYTES = 10 * 1024 * 1024;

const DOWNSCALE_MAX_EDGE = 1920;
const DOWNSCALE_JPEG_QUALITY = 0.85;

// Shrink a picked image to ≤1920px on the long edge and re-encode. Phone
// photos and design-tool PNGs at native resolution run several MB and can
// outlive the 30s upload guard on a slow uplink; a hero never needs more than
// 1920px. Photos become JPEG; sources that actually use transparency stay PNG
// (JPEG has no alpha — the canvas would composite their background to black),
// detected by scanning the drawn canvas's alpha channel. Never upscales, and
// keeps the original whenever it can't do strictly better: decode/encode
// failure, already within the cap, or a re-encode that came out larger.
async function downscaleImage(f: File): Promise<File> {
  const objUrl = URL.createObjectURL(f);
  try {
    // onload/onerror, NOT img.decode() — decode() can sit unsettled forever
    // (observed in a backgrounded tab during verification), and a hung pick
    // is this editor's cardinal sin. onload/onerror always settles.
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = () => reject(new Error('image failed to decode'));
      i.src = objUrl;
    });
    const w = img.naturalWidth, h = img.naturalHeight;
    if (!w || !h) return f;
    const scale = DOWNSCALE_MAX_EDGE / Math.max(w, h);
    if (scale >= 1) return f;
    const cw = Math.round(w * scale), ch = Math.round(h * scale);
    const canvas = document.createElement('canvas');
    canvas.width = cw; canvas.height = ch;
    const ctx = canvas.getContext('2d');
    if (!ctx) return f;
    ctx.drawImage(img, 0, 0, cw, ch);
    let hasAlpha = false;
    if (f.type !== 'image/jpeg') {
      const px = ctx.getImageData(0, 0, cw, ch).data;
      for (let i = 3; i < px.length; i += 4) { if (px[i] < 255) { hasAlpha = true; break; } }
    }
    const type = hasAlpha ? 'image/png' : 'image/jpeg';
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, DOWNSCALE_JPEG_QUALITY));
    if (!blob || blob.size >= f.size) return f;
    return new File([blob], f.name, { type: blob.type });
  } catch {
    return f;
  } finally {
    URL.revokeObjectURL(objUrl);
  }
}

type Kind = 'img' | 'video' | 'bg' | 'empty';
type Target = { id: number; el: HTMLElement; kind: Kind; sectionIndex: number; component: string; path: string; currentUrl: string };

export default function ImageEditor({ blocks }: { blocks: Block[] }) {
  const edit = useEditMode();
  // Mounted in EVERY edit mode, not just image mode. Full discovery (every
  // image/video/background, plus the URL-matched fallback) stays image-only;
  // in text/link/items mode only EmptyImageSlots are discovered (the dashed
  // placeholders a block renders while editing, tagged data-wf-image-slot) so
  // a slot the items stepper appends gets its chip, and is clickable, the
  // moment it renders, without the owner leaving the mode they are in. Real
  // images — and a bare empty marker such as a text logo carrying
  // data-wf-image — never grow a chip outside image mode.
  const active = !!edit?.editing;
  const fullScan = edit?.mode === 'image';

  const [targets, setTargets] = useState<Target[]>([]);
  const [rects, setRects] = useState<Record<number, DOMRect>>({});
  const [activeId, setActiveId] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const idRef = useRef(0);
  const [file, setFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  // Invalidates in-flight downscales: a pick that finishes after the modal
  // changed hands (newer pick, close, reopen) must not paint its stale file.
  const pickSeqRef = useRef(0);

  // Mirror activeId into a ref so the MutationObserver's debounced callback reads
  // the live value — its closure is created per [active, scan] effect run and
  // would otherwise capture a stale activeId.
  const activeIdRef = useRef<number | null>(null);
  useEffect(() => { activeIdRef.current = activeId; }, [activeId]);
  // Same for targets: the delegated slot-click handler below lives in the
  // [active, scan] effect and must resolve against the CURRENT target list.
  const targetsRef = useRef<Target[]>([]);
  useEffect(() => { targetsRef.current = targets; }, [targets]);

  const openModal = useCallback((id: number) => {
    pickSeqRef.current++;
    setFilePreview((p) => { if (p) URL.revokeObjectURL(p); return null; });
    setFile(null); setErr(null); setActiveId(id);
  }, []);

  const scan = useCallback(() => {
    if (!active) { setTargets([]); setRects({}); setActiveId(null); return; }

    const found: Target[] = [];
    const seen = new Set<HTMLElement>();

    const wfImgSkip = (reason: string, el: HTMLElement, imgKind: string, extra: Record<string, unknown> = {}) => {
      if (!WF_EDIT_DEBUG) return;
      const rec = { kind: 'image', reason, imgKind, tag: el.tagName.toLowerCase(), ...extra };
      console.warn('[wf-skip]', rec);
      const w = window as any;
      (w.__WF_SKIPS__ = w.__WF_SKIPS__ || []).push(rec);
    };

    const ctxOf = (el: HTMLElement) => {
      const wrapper = el.closest('[data-wf-section-index]') as HTMLElement | null;
      if (!wrapper) return null;
      const sectionIndex = Number(wrapper.dataset.wfSectionIndex);
      if (!Number.isFinite(sectionIndex)) return null;
      const block = blocks[sectionIndex];
      if (!block) return null;
      return { sectionIndex, component: wrapper.dataset.wfSectionComponent || block.componentName, block };
    };

    // 1) Explicit markers — path is declared, no URL guessing needed.
    document.querySelectorAll<HTMLElement>('[data-wf-section-index] [data-wf-image]').forEach((el) => {
      if (seen.has(el)) return;
      const path = el.getAttribute('data-wf-image');
      if (!path) { wfImgSkip('marker-no-path', el, 'marker'); return; }
      const ctx = ctxOf(el);
      if (!ctx) { wfImgSkip('no-section-ctx', el, 'marker', { path }); return; }
      const tag = el.tagName.toLowerCase();
      let kind: Kind = 'empty';
      let currentUrl = '';
      if (tag === 'img') { kind = 'img'; currentUrl = el.getAttribute('src') || ''; }
      else if (tag === 'video') { kind = 'video'; currentUrl = el.getAttribute('src') || el.querySelector('source')?.getAttribute('src') || ''; }
      else {
        const bg = cssUrl(el.style.backgroundImage);
        const innerImg = el.querySelector('img');
        const innerVid = el.querySelector('video');
        if (bg) { kind = 'bg'; currentUrl = bg; }
        else if (innerImg) { kind = 'img'; currentUrl = innerImg.getAttribute('src') || ''; }
        else if (innerVid) { kind = 'video'; currentUrl = innerVid.getAttribute('src') || ''; }
        else { kind = 'empty'; currentUrl = ''; }
      }
      // Outside image mode only EmptyImageSlots are targets (see `active`).
      if (!fullScan && !(kind === 'empty' && el.hasAttribute('data-wf-image-slot'))) return;
      seen.add(el);
      found.push({ id: idRef.current++, el, kind, sectionIndex: ctx.sectionIndex, component: ctx.component, path, currentUrl });
    });

    if (!fullScan) { setTargets(found); return; }

    // 2) Fallback: unmarked media matched by URL → prop.
    const consider = (el: HTMLElement, kind: Kind, candidate: string | null) => {
      if (seen.has(el)) return;
      if (!candidate) { wfImgSkip('no-url', el, kind); return; }
      const ctx = ctxOf(el);
      if (!ctx) { wfImgSkip('no-section-ctx', el, kind); return; }
      const paths = findPaths(ctx.block.props, candidate);
      if (paths.length !== 1) {
        wfImgSkip(paths.length === 0 ? 'no-url-match' : 'ambiguous-url-match', el, kind, {
          url: candidate.slice(0, 140),
          section: ctx.sectionIndex,
          component: ctx.component,
          matchCount: paths.length,
        });
        return;
      }
      seen.add(el);
      found.push({ id: idRef.current++, el, kind, sectionIndex: ctx.sectionIndex, component: ctx.component, path: paths[0], currentUrl: candidate });
    };
    document.querySelectorAll<HTMLImageElement>('[data-wf-section-index] img').forEach((img) => consider(img, 'img', img.getAttribute('src')));
    document.querySelectorAll<HTMLVideoElement>('[data-wf-section-index] video').forEach((v) => consider(v, 'video', v.getAttribute('src') || v.querySelector('source')?.getAttribute('src') || null));
    document.querySelectorAll<HTMLElement>('[data-wf-section-index] [style*="background-image"]').forEach((el) => {
      const bgUrl = cssUrl(el.style.backgroundImage);
      if (!bgUrl) return; // gradient/pattern background — decoration, not a content image slot
      consider(el, 'bg', bgUrl);
    });

    setTargets(found);
  }, [active, fullScan, blocks]);

  useEffect(() => {
    if (!active) { scan(); return; } // scan() handles the !active reset
    scan(); // initial discovery
    let raf = 0;
    const debounced = () => {
      // Don't rescan while an edit modal is open (activeId set): a rescan calls
      // setTargets with fresh ids, which would dangle the open modal's activeId.
      if (activeIdRef.current != null) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => scan());
    };
    // Observe only the editable section roots (not the whole document); subtree
    // catches the nested <img> mount/unmount inside blocks that swap media on
    // scroll (ScrollingImageFrames, StickyScrollProcess). rAF-debounce coalesces
    // the rapid remove+add of a frame swap into a single rescan.
    const roots = document.querySelectorAll('[data-wf-section-index]');
    const obs = new MutationObserver(debounced);
    roots.forEach((r) => obs.observe(r, { childList: true, subtree: true }));
    // An empty slot is itself a click target (the chip stays as well): a click
    // anywhere inside a discovered `empty` marker opens its "Add a photo"
    // modal. Delegated from document so it needs no per-element wiring and
    // covers slots that appear after a rescan; resolved through targetsRef so
    // a slot discovered later in this effect's lifetime still opens. Removed
    // with the observer on mode exit / rescan setup.
    const onSlotClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.('[data-wf-image]') as HTMLElement | null;
      if (!el) return;
      const t = targetsRef.current.find((x) => x.el === el && x.kind === 'empty');
      if (!t) return;
      e.preventDefault();
      openModal(t.id);
    };
    document.addEventListener('click', onSlotClick);
    return () => { cancelAnimationFrame(raf); obs.disconnect(); document.removeEventListener('click', onSlotClick); };
  }, [active, scan, openModal]);

  const measure = useCallback(() => {
    setRects(() => {
      const next: Record<number, DOMRect> = {};
      for (const t of targets) next[t.id] = t.el.getBoundingClientRect();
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

  const activeTarget = targets.find((t) => t.id === activeId) || null;

  // Returns true if applied live; false if the change needs a reload to show
  // (e.g. adding an image where the element currently renders text).
  const applyUrl = (t: Target, next: string): boolean => {
    const el = t.el;
    const tag = el.tagName.toLowerCase();
    if (t.kind === 'img') {
      if (tag === 'img') { (el as HTMLImageElement).src = next; return true; }
      const inner = el.querySelector('img'); if (inner) { inner.src = next; return true; }
      return false;
    }
    if (t.kind === 'video') {
      if (tag === 'video') { (el as HTMLVideoElement).src = next; return true; }
      const inner = el.querySelector('video'); if (inner) { inner.src = next; return true; }
      return false;
    }
    if (t.kind === 'bg') { el.style.backgroundImage = `url("${next}")`; return true; }
    return false;
  };

  const closeModal = () => {
    pickSeqRef.current++;
    setFilePreview((p) => { if (p) URL.revokeObjectURL(p); return null; });
    setFile(null); setErr(null); setActiveId(null);
  };
  const onPickFile = async (f: File | null) => {
    const seq = ++pickSeqRef.current;
    setErr(null);
    setFilePreview((p) => { if (p) URL.revokeObjectURL(p); return null; });
    if (!f) { setFile(null); return; }
    if (!UPLOAD_MIME_EXT[f.type]) { setFile(null); setErr('Use a PNG, JPG, WebP, or AVIF image.'); return; }
    if (f.size > UPLOAD_MAX_BYTES) { setFile(null); setErr('That image is over 10 MB — please choose a smaller file.'); return; }
    // Downscale at pick time so the preview below shows exactly what will
    // upload, and so save() spends its 30s budget on the wire, not re-encoding.
    const scaled = await downscaleImage(f);
    if (seq !== pickSeqRef.current) return;
    setFile(scaled); setFilePreview(URL.createObjectURL(scaled));
  };
  const uploadFile = async (f: File): Promise<string> => {
    const ext = UPLOAD_MIME_EXT[f.type] || 'jpg';
    const objectPath = `${edit.slug}/owner-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    // Same hang-guard as the provider's override writes, with headroom for a
    // real multi-MB upload on a slow link. Throwing routes into save()'s
    // existing catch → setErr, so a wedged client surfaces instead of leaving
    // the modal spinning forever.
    const uploaded = await withTimeout(
      supabaseBrowser.storage
        .from(UPLOAD_BUCKET)
        .upload(objectPath, f, { contentType: f.type, upsert: true, cacheControl: '31536000' }),
      30_000,
    );
    if (uploaded === TIMED_OUT) throw new Error('Upload timed out — check your connection and reload.');
    const { error: upErr } = uploaded;
    if (upErr) throw new Error(upErr.message);
    const { data } = supabaseBrowser.storage.from(UPLOAD_BUCKET).getPublicUrl(objectPath);
    if (!data?.publicUrl) throw new Error('Could not get a public URL for the upload.');
    return data.publicUrl;
  };
  const save = async () => {
    if (!activeTarget || !file) return;
    setBusy(true); setErr(null);
    let next: string;
    try {
      // Owners upload to storage; in the buyer preview we only make a local
      // object URL so the flow is visible without writing to our bucket
      // (and it resets on reload, like every other demo edit).
      next = edit.isOwner ? await uploadFile(file) : URL.createObjectURL(file);
    } catch (e) {
      setBusy(false);
      setErr(e instanceof Error ? e.message : 'Upload failed.');
      return;
    }
    const { error } = await edit.saveOverride(activeTarget.sectionIndex, activeTarget.component, activeTarget.path, next);
    setBusy(false);
    if (error) { setErr(error); return; }
    const applied = applyUrl(activeTarget, next);
    if (!applied) { window.location.reload(); return; }
    setTargets((ts) => ts.map((t) => (t.id === activeTarget.id ? { ...t, currentUrl: next } : t)));
    closeModal();
  };

  // The generated original: props is override-MERGED, so restore must read the
  // pre-override baseProps (applyOverrides attaches it) or it repaints the very
  // override the owner is removing. Fallback covers blocks without baseProps.
  const originalFor = (t: Target) => getByPath(blocks[t.sectionIndex]?.baseProps ?? blocks[t.sectionIndex]?.props, t.path);
  // Page-load state (merged) — what a demo visitor's "undo" reverts to.
  const mergedFor = (t: Target) => getByPath(blocks[t.sectionIndex]?.props, t.path);
  const applyRestored = (t: Target, raw: unknown) => {
    const s = raw == null ? '' : String(raw);
    const applied = applyUrl(t, s);
    if (!applied) { window.location.reload(); return; }
    setTargets((ts) => ts.map((x) => (x.id === t.id ? { ...x, currentUrl: s } : x)));
  };
  const undo = async () => {
    if (!activeTarget) return;
    // Demo undo reverts to the page-load state, which IS the merged value.
    if (!edit.isOwner) { applyRestored(activeTarget, mergedFor(activeTarget)); closeModal(); return; }
    setBusy(true); setErr(null);
    const { error, restored } = await edit.undoOverride(activeTarget.sectionIndex, activeTarget.path);
    setBusy(false);
    if (error) { setErr(error); return; }
    if (restored === undefined) { closeModal(); return; }
    applyRestored(activeTarget, restored === null ? originalFor(activeTarget) : restored);
    closeModal();
  };
  const restore = async () => {
    if (!activeTarget) return;
    if (!edit.isOwner) { applyRestored(activeTarget, originalFor(activeTarget)); closeModal(); return; }
    setBusy(true); setErr(null);
    const { error } = await edit.restoreOriginal(activeTarget.sectionIndex, activeTarget.path);
    setBusy(false);
    if (error) { setErr(error); return; }
    applyRestored(activeTarget, originalFor(activeTarget));
    closeModal();
  };

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-[9998]">
        {targets.map((t) => {
          const r = rects[t.id];
          if (!r || r.width < 8 || r.height < 8) return null;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => openModal(t.id)}
              className="pointer-events-auto absolute flex h-9 w-9 items-center justify-center rounded-full bg-black/80 text-white shadow-lg ring-2 ring-white"
              style={{ top: r.top + 8, left: r.left + r.width - 44 }}
              aria-label="Change this image"
              title="Change this image"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="9" cy="9" r="2" />
                <path d="M21 15l-5-5L5 21" />
              </svg>
            </button>
          );
        })}
      </div>

      {activeTarget && (
        <div
          className="fixed inset-0 z-[10001] flex items-center justify-center bg-black/50 p-4"
          onClick={closeModal}
        >
          <div className="w-full max-w-sm rounded-2xl bg-white p-5 text-zinc-900 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <p className="text-base font-semibold">{activeTarget.currentUrl ? 'Replace this image' : 'Add a photo'}</p>
            <div className="mt-3 overflow-hidden rounded-xl border border-black/10 bg-zinc-50">
              {filePreview ? (
                <img src={filePreview} alt="" className="h-40 w-full object-cover" />
              ) : activeTarget.currentUrl ? (
                activeTarget.kind === 'video' ? (
                  <video src={activeTarget.currentUrl} className="h-40 w-full object-cover" muted />
                ) : (
                  <img src={activeTarget.currentUrl} alt="" className="h-40 w-full object-cover" />
                )
              ) : (
                <div className="flex h-40 w-full items-center justify-center border-2 border-dashed border-black/10 text-sm text-zinc-400">
                  No image yet
                </div>
              )}
            </div>
            <input ref={fileInputRef} type="file" accept={UPLOAD_ACCEPT} className="hidden" onChange={(e) => onPickFile(e.target.files && e.target.files[0] ? e.target.files[0] : null)} />
            <button type="button" onClick={() => fileInputRef.current?.click()} className="mt-4 w-full truncate rounded-lg border border-black/15 px-3 py-2 text-sm font-medium hover:border-black/40">
              {file ? `Selected: ${file.name}` : 'Upload a photo from your device'}
            </button>
            {err && <p className="mt-2 text-xs text-red-600">{err}</p>}
            <div className="mt-3 flex gap-3 text-xs">
              <button onClick={undo} disabled={busy} className="text-zinc-500 underline-offset-2 hover:underline disabled:opacity-40">Undo last change</button>
              <button onClick={restore} disabled={busy} className="text-zinc-500 underline-offset-2 hover:underline disabled:opacity-40">Restore original</button>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={closeModal} className="rounded-lg border border-black/15 px-4 py-2 text-sm hover:border-black/40">Cancel</button>
              <button onClick={save} disabled={busy || !file} className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-40">{busy ? (file ? 'Uploading…' : 'Saving…') : 'Save'}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
