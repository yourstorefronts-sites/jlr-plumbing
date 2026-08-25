// Shared override-layering used by BOTH the dynamic catch-all route and every
// builder-generated static client page, so the two render paths can't drift.
// content_overrides has public-read RLS, so the anon server client reads it at
// render time. An override applies only when the component at that section index
// still matches (guards a stale index after a pipeline rebuild).

import type { SupabaseClient } from '@supabase/supabase-js';

// baseProps carries the PRE-override props so the editor can paint the true
// generated original on "Restore original" / undo-to-delete. Optional: blocks
// that never passed through applyOverrides (or came from an older generated
// page) simply don't have it, and consumers fall back to the merged props.
export type WFBlock = { componentName: string; props: Record<string, any>; baseProps?: Record<string, any> };
export type WFOverride = { section_index: number; component: string; prop_path: string; value: unknown };

// Set a value at a dotted path (e.g. "headline", "services.0.title"), creating
// intermediate arrays/objects as needed.
export function setByPath(obj: Record<string, any>, path: string, value: unknown) {
  const keys = path.split('.');
  let cur: any = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    const k = keys[i];
    if (cur[k] == null || typeof cur[k] !== 'object') {
      cur[k] = /^\d+$/.test(keys[i + 1]) ? [] : {};
    }
    cur = cur[k];
  }
  cur[keys[keys.length - 1]] = value;
}

// Read owner edits for a page. Returns [] on any failure so a Supabase outage or
// RLS rejection degrades to "no overrides" rather than a broken page. The failure
// is surfaced in dev only — production stays silent.
export async function fetchOverrides(
  supabase: SupabaseClient,
  businessSlug: string,
  pageRoute: string,
): Promise<WFOverride[]> {
  try {
    const { data } = await supabase
      .from('content_overrides')
      .select('section_index, component, prop_path, value')
      .eq('business_slug', businessSlug)
      .eq('page_route', pageRoute);
    return (data as WFOverride[]) ?? [];
  } catch (err) {
    if (process.env.NODE_ENV !== 'production') console.warn('[applyOverrides] fetchOverrides failed:', err);
    return [];
  }
}

// A per-item override left behind after its array was replaced by a SHORTER one
// (an owner removed items, or a rebuild shipped fewer) must not be applied: setByPath
// on "faqs.4.question" when faqs now has 4 entries would CREATE a sparse 5th item
// holding nothing but that one field, and the block would render a half-empty card
// on every request. saveItems deletes such children when it writes the array, but
// the delete and the upsert are two requests, and older rows can predate it — so the
// reader also refuses them. Only "<arrayProp>.<integer>…" paths whose integer is at
// or past the CURRENT length are dropped; scalar paths, object paths, in-range
// indices, and index paths whose head is not (yet) an array on the props (the
// HeroGeometricShapes images.N case, where the override creates the array) are
// untouched.
//
// ORDER MATTERS for that check: the select has no ORDER BY, and Postgres returns
// heap order, which an UPDATE of the whole-array row can move behind its children.
// If "images.7" (an upload into a slot the stepper appended) were evaluated BEFORE
// the "images" row that grew the array to 8, the guard would see the generated
// 7-element array and drop a perfectly valid override. So overrides within a
// section are applied shallow-first (fewer path segments first): whole-array rows
// land, THEN index rows are judged against the grown array. Stable sort — equal
// depths keep their fetched order.
function pathDepth(path: string): number {
  return path.split('.').length;
}

function isStaleIndexPath(props: Record<string, unknown>, path: string): boolean {
  const [head, idx] = path.split('.');
  if (idx === undefined || !/^\d+$/.test(idx)) return false;
  const arr = props[head];
  return Array.isArray(arr) && Number(idx) >= arr.length;
}

// Layer overrides over blocks. Pure: clones each block's props, applies only the
// overrides whose component still matches the block at that index.
export function applyOverrides(blocks: WFBlock[], overrides: WFOverride[]): WFBlock[] {
  const bySection = new Map<number, WFOverride[]>();
  for (const o of overrides) {
    const list = bySection.get(o.section_index) ?? [];
    list.push(o);
    bySection.set(o.section_index, list);
  }
  return blocks.map((block, i) => {
    const props = structuredClone(block.props);
    const ordered = [...(bySection.get(i) ?? [])].sort((a, b) => pathDepth(a.prop_path) - pathDepth(b.prop_path));
    for (const o of ordered) {
      if (o.component !== block.componentName) continue;
      if (isStaleIndexPath(props, o.prop_path)) continue;
      setByPath(props, o.prop_path, o.value);
    }
    // Keep the pre-override props alongside the merged ones. The input props
    // object is never mutated (overrides land on the clone), so a reference is
    // safe and avoids a second deep clone per block.
    return { componentName: block.componentName, props, baseProps: block.baseProps ?? block.props };
  });
}
