import { expect, test } from "vitest";
import { FEMALE, MALE } from "./body/bodyTypes";
import { solveArm } from "./skeleton";

test("hanging right arm goes straight down from the shoulder joint", () => {
  const r = solveArm(MALE, "right", { shoulder: 0, elbow: 0 });
  expect(r.shoulder).toEqual({ x: 144, y: 158 });
  expect(r.elbow).toEqual({ x: 144, y: 254 });
  expect(r.hand.y).toBeCloseTo(352.8);
});

test("positive shoulder angle swings the right arm outward (screen left)", () => {
  const r = solveArm(MALE, "right", { shoulder: 90, elbow: 0 });
  expect(r.elbow.x).toBeCloseTo(48);
  expect(r.elbow.y).toBeCloseTo(158);
  expect(r.wrist.x).toBeCloseTo(-34);
});

test("left arm joint sits right of centre", () => {
  expect(solveArm(FEMALE, "left", { shoulder: 0, elbow: 0 }).shoulder).toEqual({ x: 246, y: 156 });
});

test("extreme angles stay finite and report the summed hand rotation", () => {
  const r = solveArm(FEMALE, "left", { shoulder: 180, elbow: -170 });
  expect(Number.isFinite(r.hand.x) && Number.isFinite(r.hand.y)).toBe(true);
  expect(r.handRotation).toBe(10);
});
