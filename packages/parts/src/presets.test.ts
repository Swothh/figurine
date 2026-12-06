import { compose, validateSpec } from "@figurine/core";
import { beforeAll, expect, test } from "vitest";
import { generateCharacter } from "./generate";
import { registerDefaultParts } from "./index";
import { newsAnchorFemale, newsAnchorMale } from "./presets";

beforeAll(() => registerDefaultParts());

test("presets are valid and compose", () => {
  for (const p of [newsAnchorMale, newsAnchorFemale]) {
    expect(validateSpec(p).ok).toBe(true);
    expect(() => compose(p)).not.toThrow();
  }
});

test("presets keep the prototype colours", () => {
  expect(newsAnchorMale.outfit.find((o) => o.slot === "top")?.color).toBe("#2b3446");
  expect(newsAnchorMale.outfit.find((o) => o.slot === "neckwear")?.color).toBe("#8c1c2c");
  expect(newsAnchorFemale.outfit.find((o) => o.slot === "top")?.color).toBe("#a3202f");
  expect(newsAnchorFemale.outfit.find((o) => o.slot === "inner")?.color).toBe("#f3ede1");
  expect(newsAnchorFemale.face.lip).toBe("#b03a4a");
  expect(newsAnchorFemale.hair.color).toBe("#6b3a22");
});

test("same seed, same character", () => {
  expect(generateCharacter(7)).toEqual(generateCharacter(7));
});

test("generated characters are always valid and drawable", () => {
  for (let i = 0; i < 50; i++) {
    const c = generateCharacter(i);
    expect(validateSpec(c).ok).toBe(true);
    expect(() => compose(c)).not.toThrow();
  }
});

test("body option is respected", () => {
  for (let i = 0; i < 10; i++) expect(generateCharacter(i, { body: "female" }).body.type).toBe("female");
});
