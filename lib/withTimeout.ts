// Shared timeout guard for the owner-editor's Supabase calls. A wedged
// supabase-js client (see the auth-hash note in EditModeProvider) hangs its
// promises forever, which left outlines stuck amber and undo/restore buttons
// silently dead. Racing every editor write against a wall clock turns a hang
// into a visible, actionable error.

export const EDITOR_TIMEOUT_MS = 8000;

// Sentinel resolved on timeout — distinguishable from any real result without
// throwing, so call sites branch with an identity check instead of try/catch.
export const TIMED_OUT: unique symbol = Symbol('wf-editor-timeout');

// Rejections from the wrapped promise still reject: a real error should keep
// its message rather than masquerade as a timeout.
export function withTimeout<T>(promise: Promise<T>, ms: number = EDITOR_TIMEOUT_MS): Promise<T | typeof TIMED_OUT> {
  return new Promise<T | typeof TIMED_OUT>((resolve, reject) => {
    const timer = setTimeout(() => resolve(TIMED_OUT), ms);
    promise.then(
      (value) => { clearTimeout(timer); resolve(value); },
      (err) => { clearTimeout(timer); reject(err); },
    );
  });
}
