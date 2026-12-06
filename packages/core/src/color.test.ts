import { describe, expect, test } from "vitest";
import { shade } from "./color";

describe("shade", () => {
  test("darkens with a negative amount", () => {
    expect(shade("#ffffff", -0.25)).toBe("#999999");
  });
  test("lightens toward white with a positive amount", () => {
    expect(shade("#000000", 0.5)).toBe("#808080");
  });
  test("clamps channels at zero", () => {
    expect(shade("#ff0000", -1)).toBe("#000000");
  });
});
