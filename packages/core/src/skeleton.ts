import type { BodyType } from "./body/bodyTypes";
import type { ArmAngles } from "./types";

export type Point = { x: number; y: number };
export type Side = "left" | "right";

export interface ArmSolution {
  shoulder: Point;
  elbow: Point;
  wrist: Point;
  /** Centre of the hand, where held items attach. */
  hand: Point;
  /** shoulder + elbow, in degrees: the hand frame's rotation. */
  handRotation: number;
}

const RAD = Math.PI / 180;

/** Moves `len` along the limb's local +y axis after an SVG-style rotation of `deg`. */
function step(from: Point, deg: number, len: number): Point {
  return { x: from.x - len * Math.sin(deg * RAD), y: from.y + len * Math.cos(deg * RAD) };
}

/** Hand centre offset along the forearm, as a fraction of hand length past the wrist. */
export const HAND_CENTRE = 0.42;

/**
 * Forward kinematics for a two-segment arm. The right arm is on screen left
 * (x = 200 - jx). Angles follow SVG `rotate`: positive is clockwise on screen.
 */
export function solveArm(body: BodyType, side: Side, angles: ArmAngles): ArmSolution {
  const a = body.arm;
  const shoulder = { x: side === "right" ? 200 - a.jx : 200 + a.jx, y: a.jy };
  const elbow = step(shoulder, angles.shoulder, a.ul);
  const handRotation = angles.shoulder + angles.elbow;
  const wrist = step(elbow, handRotation, a.fl);
  const hand = step(elbow, handRotation, a.fl + a.hl * HAND_CENTRE);
  return { shoulder, elbow, wrist, hand, handRotation };
}
