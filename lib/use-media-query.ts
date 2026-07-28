"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Subscribes to a CSS media query.
 *
 * Reads through useSyncExternalStore rather than useEffect + useState, so the
 * value is never one render stale and no cascading render is scheduled.
 *
 * On the server every query reports false: the viewport width and the user's
 * motion preference are unknowable there, so components must render their
 * static fallback and only upgrade after hydration.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onStoreChange);
      return () => list.removeEventListener("change", onStoreChange);
    },
    [query],
  );

  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query]);

  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
