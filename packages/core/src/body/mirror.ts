import { FRAME } from "./bodyTypes";

/**
 * Mirrors a path across the frame's centre line (x -> 400 - x).
 * Only absolute "x,y" pairs are handled: write mirrored parts with absolute commands.
 */
export function mirrorPath(d: string): string {
  return d.replace(/(-?\d+\.?\d*),(-?\d+\.?\d*)/g, (_m, x: string, y: string) => {
    const mx = Number((FRAME.width - Number(x)).toFixed(2));
    return `${mx},${y}`;
  });
}
