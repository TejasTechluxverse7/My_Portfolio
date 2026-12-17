/**
 * Safe wrapper around the browser View Transitions API.
 * Falls back synchronously when unsupported or when reduced-motion is preferred.
 */
export function withViewTransition(callback) {
  if (typeof window === 'undefined') {
    callback();
    return;
  }
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  if (typeof document.startViewTransition === 'function' && !reducedMotion) {
    document.startViewTransition(() => {
      callback();
    });
  } else {
    callback();
  }
}
