import { beforeEach, describe, expect, test } from "vitest";
import { compose, DEFAULT_LAYER_ORDER } from "./compose";
import { PartNotFoundError } from "./errors";
import { clearRegistry, registerPart } from "./registry";
import { el, shadeNode, type RenderNode } from "./render/node";
import { toSvgString } from "./render/toSvgString";
import type { CharacterSpec } from "./types";

const spec: CharacterSpec = {
  body: { type: "male", skin: "#dba977" },
  face: { eyes: "male", mood: "smile" },
  hair: { style: "test", color: "#2e211a" },
  outfit: [{ slot: "top", id: "test", color: "#2b3446" }],
  hands: {},
  pose: { armRight: { shoulder: 10, elbow: 0 }, armLeft: { shoulder: -10, elbow: 0 } },
};

const layerIds = (svg: RenderNode) =>
  svg.children.filter((c): c is RenderNode => typeof c !== "string" && "data-layer" in c.attrs).map((c) => c.attrs["data-layer"]);
const layer = (svg: RenderNode, id: string) =>
  svg.children.find((c): c is RenderNode => typeof c !== "string" && c.attrs["data-layer"] === id)!;
const clipIds = (svg: string) => [...svg.matchAll(/<clipPath id="([^"]+)"/g)].map((m) => m[1]);

beforeEach(() => {
  clearRegistry();
  const blank = (slot: string, id: string) => registerPart({ id, slot, layers: {} });
  blank("body", "base");
  blank("eyes", "male");
  blank("brows", "male");
  blank("mouth", "smile");
  registerPart({
    id: "test",
    slot: "hair",
    layers: {
      "hair-back": (ctx) => el("path", { d: "M0,0", fill: ctx.color }),
      "hair-front": () => el("path", { d: "M1,1" }),
    },
  });
  registerPart({
    id: "test",
    slot: "top",
    clips: (ctx) => [el("clipPath", { id: ctx.id("jk") }, el("path", { d: "M2,2" }))],
    layers: {
      torso: (ctx) => [
        el("path", { d: "M2,2", fill: ctx.color }),
        shadeNode(el("rect", { "clip-path": `url(#${ctx.id("jk")})` })),
      ],
    },
  });
});

describe("compose", () => {
  test("emits one group per layer in the default order", () => {
    expect(layerIds(compose(spec))).toEqual(DEFAULT_LAYER_ORDER);
  });

  test("pose.layerOrder moves the listed layers to the top in that order", () => {
    const s = { ...spec, pose: { ...spec.pose, layerOrder: ["head", "arm-right"] as const } };
    expect(layerIds(compose({ ...s, pose: { ...s.pose, layerOrder: [...s.pose.layerOrder] } })).slice(-2)).toEqual(["head", "arm-right"]);
  });

  test("parts receive their colour and land in their layers", () => {
    const svg = compose(spec);
    expect(toSvgString(layer(svg, "hair-back"))).toContain('fill="#2e211a"');
    expect(layer(svg, "hair-front").children).toHaveLength(1);
  });

  test("an unregistered part throws PartNotFoundError naming slot and id", () => {
    const bad = { ...spec, hair: { style: "afro", color: "#000000" as const } };
    expect(() => compose(bad)).toThrow(PartNotFoundError);
    expect(() => compose(bad)).toThrow(/hair.*afro/);
  });

  test("shading: false removes shade nodes and their unused clip paths", () => {
    const flat = toSvgString(compose(spec, { shading: false }));
    expect(flat).not.toContain("data-shade");
    expect(flat).not.toContain("<clipPath");
    expect(toSvgString(compose(spec))).toContain("data-shade");
  });

  test("two characters with different prefixes share no clip ids", () => {
    const a = clipIds(toSvgString(compose(spec, { idPrefix: "a" })));
    const b = clipIds(toSvgString(compose(spec, { idPrefix: "b" })));
    expect(a.length).toBeGreaterThan(0);
    expect(a.some((id) => b.includes(id))).toBe(false);
  });

  test("characters composed with default options share no clip ids", () => {
    const other: CharacterSpec = { ...spec, body: { type: "male", skin: "#8d5a3b" } };
    const a = clipIds(toSvgString(compose(spec)));
    const b = clipIds(toSvgString(compose(other)));
    expect(a.length).toBeGreaterThan(0);
    expect(a.some((id) => b.includes(id))).toBe(false);
  });

  test("the default prefix is deterministic for the same spec", () => {
    expect(toSvgString(compose(spec))).toBe(toSvgString(compose(structuredClone(spec))));
  });

  test("without a top, arms take the shirt (inner) colour, not skin", () => {
    registerPart({ id: "test", slot: "inner", layers: {} });
    const shirtOnly: CharacterSpec = { ...spec, outfit: [{ slot: "inner", id: "test", color: "#f5f5f2" }] };
    expect(toSvgString(layer(compose(shirtOnly), "arm-right"))).toContain('fill="#f5f5f2"');
  });

  test("arms are drawn in the sleeve colour of the top", () => {
    expect(toSvgString(layer(compose(spec), "arm-right"))).toContain('fill="#2b3446"');
  });
});

describe("outfit layering", () => {
  test("lapels get their own layer above the shirt layer", () => {
    const order = DEFAULT_LAYER_ORDER;
    expect(order.indexOf("torso-outer")).toBe(order.indexOf("torso-inner") + 1);
  });

  test("within a layer, inner is drawn before neckwear before top regardless of outfit order", () => {
    for (const slot of ["inner", "neckwear"]) {
      registerPart({ id: "t", slot, layers: { "torso-outer": () => el("path", { d: slot }) } });
    }
    registerPart({ id: "t2", slot: "top", layers: { "torso-outer": () => el("path", { d: "top" }) } });
    const s: CharacterSpec = {
      ...spec,
      outfit: [
        { slot: "top", id: "t2", color: "#2b3446" },
        { slot: "neckwear", id: "t" },
        { slot: "inner", id: "t" },
      ],
    };
    expect(layer(compose(s), "torso-outer").children.map((c) => (c as RenderNode).attrs.d)).toEqual(["inner", "neckwear", "top"]);
  });

  test("any part's cuff hook draws at the wrist of the sides it chooses", () => {
    registerPart({
      id: "band",
      slot: "accessory",
      layers: {},
      cuff: (_ctx, side) => (side === "left" ? el("rect", { id: "band" }) : null),
    });
    const svg = compose({ ...spec, accessories: [{ id: "band" }] });
    expect(toSvgString(layer(svg, "arm-left"))).toContain('id="band"');
    expect(toSvgString(layer(svg, "arm-right"))).not.toContain('id="band"');
  });

  test("accessories see their own colour through ctx.item", () => {
    registerPart({ id: "specs", slot: "accessory", layers: { face: (ctx) => el("path", { d: "g", stroke: ctx.item?.color ?? "none" }) } });
    expect(toSvgString(layer(compose({ ...spec, accessories: [{ id: "specs", color: "#111111" }] }), "face"))).toContain('stroke="#111111"');
  });
});
