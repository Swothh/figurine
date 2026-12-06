import { compose, toSvgString, type ArmAngles, type CharacterSpec, type RenderNode } from "@figurine/core";
import { beforeAll, expect, test } from "vitest";
import { registerDefaultParts } from "./index";
import { baseSpec } from "./test-utils";

beforeAll(() => registerDefaultParts());

function pose(s: CharacterSpec, arms: { left?: ArmAngles; right?: ArmAngles }, hands?: CharacterSpec["hands"]): CharacterSpec {
  return {
    ...s,
    hands: hands ?? s.hands,
    pose: { ...s.pose, armLeft: arms.left ?? s.pose.armLeft, armRight: arms.right ?? s.pose.armRight },
  };
}

function itemGroup(svg: RenderNode, side: "left" | "right"): RenderNode {
  const walk = (n: RenderNode): RenderNode | undefined => {
    if (n.attrs["data-item"] === side) return n;
    for (const c of n.children) if (typeof c !== "string") { const f = walk(c); if (f) return f; }
    return undefined;
  };
  const g = walk(svg);
  if (!g) throw new Error(`no item on ${side}`);
  return g;
}

const anchor = pose(baseSpec("male"), { left: { shoulder: -10, elbow: 34 } }, { left: "cueCards", right: "microphone" });

test("upright items cancel the arm rotation", () => {
  expect(itemGroup(compose(anchor), "left").attrs.transform).toContain("rotate(-24)");
});

test("other items turn with the hand", () => {
  expect(itemGroup(compose(anchor), "right").attrs.transform).not.toContain("rotate(");
});

test("upright still holds at extreme angles", () => {
  const ext = pose(anchor, { left: { shoulder: 180, elbow: -170 } });
  expect(itemGroup(compose(ext), "left").attrs.transform).toContain("rotate(-10)");
});

test("items sit in their arm's layer and the pen composes", () => {
  const svg = toSvgString(compose(pose(anchor, {}, { right: "pen" })));
  expect(svg).toContain('data-item="right"');
});

test("an empty hand draws no item group", () => {
  expect(toSvgString(compose(baseSpec("female")))).not.toContain("data-item");
});

test("the microphone flag reads upright when the mic points up", () => {
  const svg = toSvgString(compose(anchor));
  expect(svg).toMatch(/<text[^>]*transform="rotate\(180/);
});
