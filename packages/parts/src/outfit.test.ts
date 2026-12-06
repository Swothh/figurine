import { compose, FEMALE, MALE, torsoPath, toSvgString } from "@figurine/core";
import { beforeAll, describe, expect, test } from "vitest";
import { registerDefaultParts } from "./index";
import { anchorFemaleLike, anchorMaleLike, baseSpec, layer, withOutfit } from "./test-utils";

beforeAll(() => registerDefaultParts());

describe("outfits", () => {
  test("jackets are cut from each body's torso measures", () => {
    expect(toSvgString(compose(anchorMaleLike()))).toContain(torsoPath(MALE.torso));
    expect(toSvgString(compose(anchorFemaleLike()))).toContain(torsoPath(FEMALE.torso));
  });

  test("a skirt fits any body type", () => {
    expect(() => compose(withOutfit("male", { slot: "bottom", id: "pencilSkirt", color: "#333333" }))).not.toThrow();
    expect(layer(compose(anchorFemaleLike()), "bottom").children.length).toBeGreaterThan(0);
  });

  test("lapels sit above the tie", () => {
    const outer = toSvgString(layer(compose(anchorMaleLike()), "torso-outer"));
    const inner = toSvgString(layer(compose(anchorMaleLike()), "torso-inner"));
    expect(inner).toContain('fill="#8c1c2c"');
    expect(outer).toContain("M184,136 L197,230");
  });

  test("shirt cuffs show on both sleeves, the bracelet only on the left", () => {
    const m = compose(anchorMaleLike());
    expect(toSvgString(layer(m, "arm-left"))).toContain('fill="#f5f5f2"');
    expect(toSvgString(layer(m, "arm-right"))).toContain('fill="#f5f5f2"');
    const f = compose(anchorFemaleLike());
    expect(toSvgString(layer(f, "arm-left"))).toContain('fill="#d4af37"');
    expect(toSvgString(layer(f, "arm-right"))).not.toContain('fill="#d4af37"');
  });

  test("earrings and necklace land in their layers", () => {
    const f = compose(anchorFemaleLike());
    expect(layer(f, "earrings").children.length).toBe(2);
    expect(toSvgString(layer(f, "torso-inner"))).toContain('stroke="#d4af37"');
  });

  test("glasses take the accessory colour", () => {
    const s = { ...baseSpec("male"), accessories: [{ id: "glasses", color: "#111111" as const }] };
    expect(toSvgString(layer(compose(s), "face"))).toContain('stroke="#111111"');
  });

  for (const id of ["trousers", "pencilSkirt"]) {
    for (const body of ["male", "female"] as const) {
      test(`${id} on ${body} composes with and without shading`, () => {
        const s = withOutfit(body, { slot: "bottom", id, color: "#444444" });
        expect(() => compose(s, { shading: false })).not.toThrow();
        expect(() => compose(s)).not.toThrow();
      });
    }
  }
});
