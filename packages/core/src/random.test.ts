import { expect, test } from "vitest";
import { createRng } from "./random";

test("same seed gives the same sequence", () => {
  const a = createRng(42);
  const b = createRng(42);
  expect([a(), a(), a()]).toEqual([b(), b(), b()]);
});

test("different seeds give different values", () => {
  expect(createRng(1)()).not.toBe(createRng(2)());
});

test("values stay in [0, 1)", () => {
  const r = createRng(9);
  for (let i = 0; i < 1000; i++) {
    const v = r();
    expect(v >= 0 && v < 1).toBe(true);
  }
});
