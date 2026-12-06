import type { ArmMeasures, TorsoMeasures } from "./bodyTypes";

const C = 200;

/** Torso outline from the neck base down to the hem, built from body measures. */
export function torsoPath(t: TorsoMeasures): string {
  const { nw, sh, wa, hi, hem } = t;
  return (
    `M${C - nw},136 L${C + nw},136 ` +
    `Q${C + sh - 4},138 ${C + sh},156 Q${C + sh + 2},176 ${C + sh - 4},200 ` +
    `Q${C + wa + 4},222 ${C + wa},244 Q${C + hi + 2},270 ${C + hi},${hem} ` +
    `Q${C},${hem + 8} ${C - hi},${hem} ` +
    `Q${C - hi - 2},270 ${C - wa},244 Q${C - wa - 4},222 ${C - sh + 4},200 ` +
    `Q${C - sh - 2},176 ${C - sh},156 Q${C - sh + 4},138 ${C - nw},136Z`
  );
}

/** Upper arm in its own frame: shoulder joint at (0,0), elbow at (0, ul). */
export function upperArmPath(a: ArmMeasures): string {
  const [w0, w1] = a.uw;
  return (
    `M${-w0},0 Q${-w0 - 1},${a.ul * 0.45} ${-w1},${a.ul} L${w1},${a.ul} ` +
    `Q${w0 + 1},${a.ul * 0.45} ${w0},0 A${w0},${w0} 0 0 0 ${-w0},0Z`
  );
}

/** Forearm in its own frame: elbow at (0,0), wrist at (0, fl). */
export function forearmPath(a: ArmMeasures): string {
  const [w0, w1] = a.fw;
  return `M${-w0},0 Q${-w0},${a.fl * 0.5} ${-w1},${a.fl} L${w1},${a.fl} Q${w0},${a.fl * 0.5} ${w0},0Z`;
}
