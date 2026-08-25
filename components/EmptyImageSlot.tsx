'use client';

import { useEditMode } from './EditModeProvider';

// Renders nothing for normal visitors. In image-edit mode it shows a dashed
// "Add a photo" placeholder carrying a data-wf-image marker, so the owner can
// add an image where the block currently renders none (text logo, empty
// above-title slot, imageless card). ImageEditor treats it as an empty target:
// "Add a photo" → save → reload renders the real image from the now-set prop.
//
// whileEditing (opt-in, default off): show the same placeholder in EVERY edit
// mode, not just image mode. Gallery blocks use it so an empty images[] slot
// appended by the items stepper is visible right away ("Photos 7" with a
// dashed seventh frame). ImageEditor discovers empty markers in every edit
// mode (full image discovery stays image-only), so the slot is fillable where
// it appears: it carries the "Change this image" chip and is itself a click
// target for the same "Add a photo" modal (ImageEditor delegates the click —
// there is no handler here). data-wf-image-slot is what ImageEditor keys that
// outside-image-mode discovery on, so a bare empty marker elsewhere (a text
// logo carrying data-wf-image) stays image-mode-only. Callers gate on the owner
// themselves. The default path is unchanged for the existing users (FAQ,
// footer, step cards).
// data-wf-noedit keeps SectionEditor from treating "Add a photo" as page text
// when the slot is visible in text mode.
export default function EmptyImageSlot({ path, className = '', whileEditing = false }: { path: string; className?: string; whileEditing?: boolean }) {
  const edit = useEditMode();
  const visible = whileEditing ? !!edit?.editing : edit?.mode === 'image';
  if (!visible) return null;
  return (
    <div
      data-wf-image={path}
      data-wf-image-slot
      data-wf-noedit
      aria-hidden
      className={`flex cursor-pointer items-center justify-center rounded-2xl border-2 border-dashed text-xs ${className}`}
      style={{ borderColor: 'rgba(127,127,127,0.6)', color: 'rgba(127,127,127,0.9)' }}
    >
      Add a photo
    </div>
  );
}
