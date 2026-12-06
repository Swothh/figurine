import type { Pose } from "@figurine/core";
import { newsAnchorFemale, newsAnchorMale, registerDefaultParts } from "@figurine/parts";
import { beforeAll, describe, expect, test } from "vitest";
import { spriteSheetLayout, spriteSheetSvg } from "./spriteSheet";

beforeAll(() => registerDefaultParts());

describe("spriteSheetLayout", () => {
  test("fills rows left to right", () => {
    const l = spriteSheetLayout(5, { w: 100, h: 145 }, 3);
    expect([l.width, l.height]).toEqual([300, 290]);
    expect(l.cells[4]).toEqual({ x: 100, y: 145 });
    expect(l.cells).toHaveLength(5);
  });

  test("rejects zero columns", () => {
    expect(() => spriteSheetLayout(2, { w: 10, h: 10 }, 0)).toThrow(/columns/);
  });
});

describe("spriteSheetSvg", () => {
  const p1: Pose = newsAnchorMale.pose;
  const p2: Pose = { armRight: { shoulder: 60, elbow: -40 }, armLeft: { shoulder: -10, elbow: 34 } };

  test("one framed figure per pose", () => {
    const svg = spriteSheetSvg(newsAnchorMale, [p1, p2], { w: 100, h: 145 }, 2);
    expect(svg.match(/data-frame=/g)).toHaveLength(2);
    expect(svg).toContain('width="200" height="145"');
  });

  test("frames do not share clip ids", () => {
    const svg = spriteSheetSvg(newsAnchorMale, [p1, p2], { w: 100, h: 145 }, 2);
    const ids = [...svg.matchAll(/<clipPath id="([^"]+)"/g)].map((m) => m[1]);
    expect(new Set(ids).size).toBe(ids.length);
  });

  const ids = (svg: string) => [...svg.matchAll(/<clipPath id="([^"]+)"/g)].map((m) => m[1]);

  test("sheets of two different characters share no clip ids", () => {
    const a = ids(spriteSheetSvg(newsAnchorMale, [p1], { w: 100, h: 145 }, 1));
    const b = ids(spriteSheetSvg(newsAnchorFemale, [p1], { w: 100, h: 145 }, 1));
    expect(a.some((id) => b.includes(id))).toBe(false);
  });

  test("idPrefix option namespaces every frame", () => {
    const svg = spriteSheetSvg(newsAnchorMale, [p1, p2], { w: 100, h: 145 }, 2, { idPrefix: "hero" });
    expect(ids(svg).every((id) => id!.startsWith("hero-f"))).toBe(true);
  });
});
