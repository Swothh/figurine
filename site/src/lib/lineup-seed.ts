import { useEffect, useSyncExternalStore } from "react";

/**
 * The hero line-up's seed, shared by the faces in the headline and the row below, so both show
 * the same people. The server renders seed 7; once on the page, the first island to mount rolls
 * a new seed, so every visit shows a different group.
 */
export const FIRST_SEED = 7;
let seed = FIRST_SEED;
let rolled = false;
const subscribers = new Set<() => void>();

function subscribe(fn: () => void) {
  subscribers.add(fn);
  return () => subscribers.delete(fn);
}

function roll() {
  if (rolled) return;
  rolled = true;
  seed = Math.floor(Math.random() * 90000) + 1000;
  subscribers.forEach((fn) => fn());
}

/** The current seed; the first caller on the page re-rolls it after hydration. */
export function useLineupSeed(): number {
  const value = useSyncExternalStore(subscribe, () => seed, () => FIRST_SEED);
  useEffect(roll, []);
  return value;
}
