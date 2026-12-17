import { useSyncExternalStore } from "react";

const MINUTE = 60_000;

const subscribe = (notify: () => void) => {
  const timer = setInterval(notify, 10_000);
  return () => clearInterval(timer);
};

/**
 * Current time of the visitor, rounded down to the minute, or null while prerendering.
 * Pages are static, so the build-time date must never end up in the HTML.
 */
export function useNow(): number | null {
  return useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / MINUTE) * MINUTE,
    () => null,
  );
}

/** Weekday of the visitor (0 = Sunday), or null while prerendering. */
export function useToday(): number | null {
  const now = useNow();
  return now === null ? null : new Date(now).getDay();
}
