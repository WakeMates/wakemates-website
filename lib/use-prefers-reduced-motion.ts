"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useMotionValue, type MotionValue } from "motion/react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

/**
 * Hydration-safe reduced-motion flag: `false` on the server and during
 * hydration, then the real preference (and live updates) after that.
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}

/**
 * The same preference as a MotionValue (1 = reduce, 0 = full motion), so
 * scroll-linked transforms can switch off without re-wiring their inputs.
 */
export function useReducedMotionValue(): MotionValue<number> {
  const reduce = usePrefersReducedMotion();
  const value = useMotionValue(0);
  useEffect(() => {
    value.set(reduce ? 1 : 0);
  }, [reduce, value]);
  return value;
}
