import { compose, hasPart, toSvgString } from "@figurine/core";
import { beforeAll, describe, expect, test } from "vitest";
import { registerDefaultParts } from "./index";
import { baseSpec, insidePolygon, layer, samplePath, withOutfit } from "./test-utils";

beforeAll(() => registerDefaultParts());

const NEW_HAIR = ["ponytail", "curly", "buzz", "pixie"];
const NEW_TOPS = ["sweater", "cardigan", "hoodie"];
const NEW_BOTTOMS = ["jeans", "shorts", "aLineSkirt"];

describe("wardrobe additions", () => {
  test("every new part is registered by registerDefaultParts", () => {
    for (const id of NEW_HAIR) expect(hasPart("hair", id)).toBe(true);
    for (const id of NEW_TOPS) expect(hasPart("top", id)).toBe(true);
    for (const id of NEW_BOTTOMS) expect(hasPart("bottom", id)).toBe(true);
    expect(hasPart("feet", "sneakers")).toBe(true);
  });

  for (const body of ["male", "female"] as const) {
    for (const style of NEW_HAIR) {
      test(`${style} hair on ${body} uses the hair colour, with and without shading`, () => {
        const s = baseSpec(body, { hair: style });
        expect(toSvgString(layer(compose(s), "hair-front"))).toContain('fill="#2e211a"');
        expect(() => compose(s, { shading: false })).not.toThrow();
      });
    }
    for (const id of NEW_TOPS) {
      test(`${id} on ${body} composes and colours the sleeves`, () => {
        const s = withOutfit(body, { slot: "top", id, color: "#3d6b8f" });
        expect(toSvgString(layer(compose(s), "arm-right"))).toContain('fill="#3d6b8f"');
        expect(() => compose(s, { shading: false })).not.toThrow();
      });
    }
    for (const id of NEW_BOTTOMS) {
      test(`${id} on ${body} draws in the bottom layer`, () => {
        const s = withOutfit(body, { slot: "bottom", id, color: "#44506b" });
        expect(toSvgString(layer(compose(s), "bottom"))).toContain('fill="#44506b"');
        expect(() => compose(s, { shading: false })).not.toThrow();
      });
    }
  }

  test("ponytail and curly hair also draw behind the head; buzz does not", () => {
    expect(layer(compose(baseSpec("female", { hair: "ponytail" })), "hair-back").children.length).toBeGreaterThan(0);
    expect(layer(compose(baseSpec("female", { hair: "curly" })), "hair-back").children.length).toBeGreaterThan(0);
    expect(layer(compose(baseSpec("male", { hair: "buzz" })), "hair-back").children).toHaveLength(0);
  });

  test("a sweater covers the shirt and tie: it is drawn in the outer torso layer", () => {
    const s = withOutfit(
      "male",
      { slot: "inner", id: "shirt", color: "#f5f5f2" },
      { slot: "neckwear", id: "tie", color: "#8c1c2c" },
      { slot: "top", id: "sweater", color: "#3d6b8f" },
    );
    expect(toSvgString(layer(compose(s), "torso-outer"))).toContain('fill="#3d6b8f"');
  });

  test("a cardigan leaves a V open over the shirt", () => {
    const s = withOutfit("female", { slot: "top", id: "cardigan", color: "#7a5c8f" });
    const outer = toSvgString(layer(compose(s), "torso-outer"));
    expect(outer).toContain('fill-rule="evenodd"');
  });

  test("the hoodie's hood shows behind the head", () => {
    const s = withOutfit("male", { slot: "top", id: "hoodie", color: "#2f5d50" });
    expect(toSvgString(layer(compose(s), "hair-back"))).toContain("#");
    expect(layer(compose(s), "hair-back").children.length).toBeGreaterThan(0);
  });

  test("every new top gives its clipPath an id no other part of the figure uses", () => {
    for (const body of ["male", "female"] as const) {
      for (const id of NEW_TOPS) {
        const svg = toSvgString(compose(withOutfit(body, { slot: "top", id, color: "#3d6b8f" })));
        const ids = [...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
        expect(ids.length - new Set(ids).size, `${id} on ${body}`).toBe(0);
      }
    }
  });

  for (const body of ["male", "female"] as const) {
    for (const id of ["shirt", "blouse"]) {
      test(`${id} worn alone on ${body} covers the whole torso, not just the strip a jacket leaves open`, () => {
        const s = withOutfit(body, { slot: "inner", id, color: "#5a7fa8" });
        const svg = compose(s);
        const torso = toSvgString(layer(svg, "torso"));
        const d = torso.match(/<path d="([^"]+)" fill="#5a7fa8"/)?.[1];
        expect(d, "a garment body in the torso layer").toBeDefined();
        const shape = samplePath(d!);
        // Points on the chest beside the placket and low on the belly at each side.
        for (const p of [[172, 200], [228, 200], [180, 270], [220, 270]] as [number, number][]) {
          expect(insidePolygon(p, shape), `${p}`).toBe(true);
        }
      });
    }
  }

  test("shorts stop above the knee, so the shins show", () => {
    const s = toSvgString(layer(compose(withOutfit("male", { slot: "bottom", id: "shorts", color: "#44506b" })), "bottom"));
    const d = s.match(/<path d="([^"]+)" fill="#44506b"/)?.[1];
    expect(d).toBeDefined();
    const lowest = Math.max(...samplePath(d!).map(([, y]) => y));
    expect(lowest).toBeLessThan(410);
  });

  test("jeans cover the bare leg like trousers do", () => {
    const s = toSvgString(layer(compose(withOutfit("female", { slot: "bottom", id: "jeans", color: "#44506b" })), "bottom"));
    const d = s.match(/<path d="([^"]+)" fill="#44506b"/)?.[1];
    const leg = samplePath(d!);
    expect(insidePolygon([178, 470], leg)).toBe(true);
  });

  test("sneakers default to white and take an outfit colour", () => {
    const plain = toSvgString(layer(compose(withOutfit("male", { slot: "feet", id: "sneakers" })), "shoes"));
    expect(plain).toContain('fill="#f5f5f2"');
    const red = toSvgString(layer(compose(withOutfit("male", { slot: "feet", id: "sneakers", color: "#c8323f" })), "shoes"));
    expect(red).toContain('fill="#c8323f"');
  });
});
