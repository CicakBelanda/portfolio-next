import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange) {
  const mediaQuery = window.matchMedia(QUERY);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

// On the server the preference is unknown, so assume reduced motion:
// animations only start once the client confirms the user allows them.
function getServerSnapshot() {
  return true;
}

/**
 * Returns true when the user prefers reduced motion, and updates live if the
 * preference changes. Use it in Client Components that run JavaScript
 * animations; CSS transitions are already handled in globals.css.
 */
export default function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
