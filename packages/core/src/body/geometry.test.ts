import { describe, expect, test } from "vitest";
import { FEMALE, FRAME, HEAD_UNIT, MALE, getBodyType } from "./bodyTypes";
import { forearmPath, torsoPath, upperArmPath } from "./geometry";
import { mirrorPath } from "./mirror";

describe("proportions", () => {
  test("figure is exactly seven head units tall", () => {
    expect(FRAME.top + 7 * HEAD_UNIT).toBe(FRAME.ground);
  });
  test("female shoulders are narrower than male", () => {
    expect(FEMALE.torso.sh).toBeLessThan(MALE.torso.sh);
  });
  test("female hips are wider than female waist", () => {
    expect(FEMALE.torso.hi).toBeGreaterThan(FEMALE.torso.wa);
  });
});

describe("paths", () => {
  test("mirrorPath reflects absolute x around the frame centre", () => {
    expect(mirrorPath("M186,136 L197,230 Q169,141 184,136Z")).toBe("M214,136 L203,230 Q231,141 216,136Z");
  });
  test("torsoPath starts at the neck base", () => {
    expect(torsoPath(MALE.torso).startsWith("M183,136 L217,136")).toBe(true);
  });
  test("limb paths start at the joint width", () => {
    expect(upperArmPath(MALE.arm).startsWith("M-14,0")).toBe(true);
    expect(forearmPath(FEMALE.arm).startsWith("M-9,0")).toBe(true);
  });
});

test("unknown body type names itself in the error", () => {
  expect(() => getBodyType("giant")).toThrow(/giant/);
});
