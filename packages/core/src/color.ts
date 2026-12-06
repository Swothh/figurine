import type { Hex } from "./types";

/**
 * Derives a shadow (amount < 0) or highlight (amount > 0) tone from a base colour.
 * Darkening scales each channel by (1 + amount * 1.6); lightening moves it toward white.
 */
export function shade(hex: Hex, amount: number): Hex {
  const n = parseInt(hex.slice(1), 16);
  const channel = (v: number) => {
    const out = amount < 0 ? v * (1 + amount * 1.6) : v + (255 - v) * amount;
    return Math.max(0, Math.min(255, Math.round(out)));
  };
  const r = channel(n >> 16);
  const g = channel((n >> 8) & 255);
  const b = channel(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}
