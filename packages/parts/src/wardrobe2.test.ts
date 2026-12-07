import { compose, forearmPath, getBodyType, hasPart, toSvgString, upperArmPath, type CharacterSpec } from "@figurine/core";
import { beforeAll, describe, expect, test } from "vitest";
import { registerDefaultParts } from "./index";
import { baseSpec, insidePolygon, layer, samplePath, withOutfit } from "./test-utils";

beforeAll(() => registerDefaultParts());

const SKIN = { male: "#dba977", female: "#eac09a" } as const;
const C = "#3d6b8f";

const armSvg = (s: CharacterSpec) => toSvgString(layer(compose(s), "arm-right"));
const fill = (d: string, color: string) => `<path d="${d}" fill="${color}"`;

describe("second wardrobe batch", () => {
  test("every new part is registered", () => {
    for (const id of ["quiff", "afro", "slickBack", "curlyHalfBun"]) expect(hasPart("hair", id), id).toBe(true);
    for (const id of ["tshirt", "cropTop", "ruffleBlouse"]) expect(hasPart("top", id), id).toBe(true);
    for (const id of ["leggings", "sweatpants"]) expect(hasPart("bottom", id), id).toBe(true);
    for (const id of ["boots", "loafers"]) expect(hasPart("feet", id), id).toBe(true);
    for (const id of ["roundGlasses", "sunglasses", "catEyeGlasses"]) expect(hasPart("accessory", id), id).toBe(true);
    for (const id of ["coffee", "phone", "book", "umbrella"]) expect(hasPart("items", id), id).toBe(true);
  });

  for (const body of ["male", "female"] as const) {
    const arm = getBodyType(body).arm;

    for (const style of ["quiff", "afro", "slickBack", "curlyHalfBun"]) {
      test(`${style} hair on ${body} uses the hair colour`, () => {
        const s = baseSpec(body, { hair: style });
        expect(toSvgString(layer(compose(s), "hair-front"))).toContain('fill="#2e211a"');
        expect(() => compose(s, { shading: false })).not.toThrow();
      });
    }

    test(`a t-shirt on ${body} has short sleeves: coloured upper arm, bare forearm`, () => {
      const svg = armSvg(withOutfit(body, { slot: "top", id: "tshirt", color: C }));
      expect(svg).toContain(`fill="${C}"`);
      expect(svg).toContain(fill(forearmPath(arm), SKIN[body]));
      expect(svg).toContain(fill(upperArmPath(arm), SKIN[body]));
    });

    test(`a long-sleeved top on ${body} still covers the forearm`, () => {
      for (const id of ["sweater", "ruffleBlouse"]) {
        expect(armSvg(withOutfit(body, { slot: "top", id, color: C })), id).toContain(fill(forearmPath(arm), C));
      }
    });

    test(`a crop top on ${body} leaves the arms and the midriff bare`, () => {
      const s = withOutfit(body, { slot: "top", id: "cropTop", color: C });
      const svg = armSvg(s);
      expect(svg).toContain(fill(upperArmPath(arm), SKIN[body]));
      expect(svg).not.toContain(`fill="${C}"`);
      const torso = toSvgString(layer(compose(s), "torso"));
      expect(torso).toContain(`fill="${SKIN[body]}"`);
      const outer = toSvgString(layer(compose(s), "torso-outer"));
      const d = outer.match(new RegExp(`<path d="([^"]+)" fill="${C}"`))?.[1];
      expect(d).toBeDefined();
      expect(Math.max(...samplePath(d!).map(([, y]) => y))).toBeLessThan(250);
    });

    test(`a shirt worn under a t-shirt on ${body} draws no cuff on the bare wrist`, () => {
      const s = withOutfit(body, { slot: "inner", id: "shirt", color: "#f5f5f2" }, { slot: "top", id: "tshirt", color: C });
      expect(armSvg(s)).not.toContain('fill="#f5f5f2"');
    });

    for (const id of ["leggings", "sweatpants"]) {
      test(`${id} on ${body} draws in the bottom layer and cover the calf`, () => {
        const s = toSvgString(layer(compose(withOutfit(body, { slot: "bottom", id, color: "#44506b" })), "bottom"));
        const d = s.match(/<path d="([^"]+)" fill="#44506b"/)?.[1];
        expect(d).toBeDefined();
        expect(insidePolygon([182, 470], samplePath(d!))).toBe(true);
      });
    }

    test(`boots on ${body} reach up the shin`, () => {
      const s = toSvgString(layer(compose(withOutfit(body, { slot: "feet", id: "boots", color: "#5a3a26" })), "shoes"));
      const d = s.match(/<path d="([^"]+)" fill="#5a3a26"/)?.[1];
      expect(d).toBeDefined();
      expect(insidePolygon([182, 450], samplePath(d!))).toBe(true);
    });

    for (const id of ["coffee", "phone", "book", "umbrella"]) {
      test(`${id} can be held in either hand on ${body}`, () => {
        const s: CharacterSpec = { ...baseSpec(body), hands: { right: id, left: id } };
        const svg = toSvgString(compose(s));
        expect(svg).toContain('data-item="right"');
        expect(svg).toContain('data-item="left"');
      });
    }
  }

  test("curly hair is built from separate ringlets, each with its own lit spiral", () => {
    for (const style of ["curly", "curlyHalfBun"]) {
      const svg = toSvgString(compose(baseSpec("female", { hair: style })));
      expect((svg.match(/<circle/g) ?? []).length, style).toBeGreaterThan(20);
      expect((svg.match(/ A[\d.]+,[\d.]+ 0 1 1 /g) ?? []).length, style).toBeGreaterThan(20);
    }
  });

  test("short men's styles draw no loose block beside the eyes: every hair shape starts at the hairline", () => {
    for (const style of ["side", "short", "quiff", "slickBack", "buzz"]) {
      const front = toSvgString(layer(compose(baseSpec("male", { hair: style })), "hair-front"));
      for (const [, d] of front.matchAll(/<path d="([^"]+)" fill="#2e211a"/g)) {
        const top = Math.min(...samplePath(d!).map(([, y]) => y));
        expect(top, `${style}: ${d}`).toBeLessThan(60);
      }
    }
  });

  test("loafers default to brown and take an outfit colour", () => {
    const plain = toSvgString(layer(compose(withOutfit("male", { slot: "feet", id: "loafers" })), "shoes"));
    expect(plain).toContain('fill="#6b3f24"');
    const red = toSvgString(layer(compose(withOutfit("male", { slot: "feet", id: "loafers", color: "#c8323f" })), "shoes"));
    expect(red).toContain('fill="#c8323f"');
  });

  test("glasses styles draw on the face in the frame colour; sunglasses have dark lenses", () => {
    for (const id of ["roundGlasses", "sunglasses", "catEyeGlasses"]) {
      const s: CharacterSpec = { ...baseSpec("female"), accessories: [{ id, color: "#7a2030" }] };
      expect(toSvgString(layer(compose(s), "face")), id).toContain("#7a2030");
    }
    const sun = toSvgString(layer(compose({ ...baseSpec("male"), accessories: [{ id: "sunglasses" }] }), "face"));
    expect(sun).toMatch(/fill-opacity="0\.(8|9)/);
  });
});
