"use client";

import { useSyncExternalStore } from "react";

/**
 * Tracks the visitor's "reduce motion" system setting.
 *
 * useSyncExternalStore lets the server render a harmless default (false) and
 * lets the browser switch to the real preference after hydration without a
 * React hydration mismatch. Any component can call this hook to skip
 * transforms, delays and pointer effects.
 */

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mediaQuery = window.matchMedia(QUERY);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
