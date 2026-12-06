import { el, mirrorPath, type PartDef } from "@figurine/core";
import { line, path, sh } from "../util";

const GOLD = "#d4af37";

export const glasses: PartDef = {
  id: "glasses",
  slot: "accessory",
  layers: {
    face: (ctx) => {
      const frame = ctx.item?.color ?? "#1d1d20";
      const lens = (x: number) => el("rect", { x, y: 69.5, width: 18, height: 13, rx: 4, fill: "#cfe3f5", "fill-opacity": 0.18, stroke: frame, "stroke-width": 1.6 });
      return [
        lens(180),
        lens(202),
        line("M198,74.5 Q200,72.5 202,74.5 M180,73 L172.5,72 M220,73 L227.5,72", frame, 1.5),
        sh(line("M183,72 L187,71", "#fff", 1.3, { opacity: 0.7 })),
      ];
    },
  },
};

export const pearlEarrings: PartDef = {
  id: "pearlEarrings",
  slot: "accessory",
  layers: {
    earrings: () =>
      [172.5, 227.5].map((cx) => el("circle", { cx, cy: 91, r: 3, fill: "#f3efe6", stroke: "#d8cfbd", "stroke-width": 0.8 })),
  },
};

export const necklace: PartDef = {
  id: "necklace",
  slot: "accessory",
  layers: {
    "torso-inner": (ctx) => {
      const c = ctx.item?.color ?? GOLD;
      return [line("M190,140 Q200,166 210,140", c, 1.3), el("circle", { cx: 200, cy: 160, r: 2.8, fill: c })];
    },
  },
};

export const bracelet: PartDef = {
  id: "bracelet",
  slot: "accessory",
  layers: {},
  cuff: (ctx, side, w, fl) =>
    side === "left" ? el("rect", { x: -w - 1.5, y: fl + 1, width: 2 * w + 3, height: 3.5, rx: 1.5, fill: ctx.item?.color ?? GOLD }) : null,
};

export const pocketSquare: PartDef = {
  id: "pocketSquare",
  slot: "accessory",
  layers: {
    "torso-outer": (ctx) => path("M223,189 L228,178 L233,186 L239,179 L243,188Z", { fill: ctx.item?.color ?? "#f5f5f2" }),
  },
};

const temples = (frame: string) => line("M180.5,74 L172.5,72.5 M219.5,74 L227.5,72.5", frame, 1.5);

/** Round wire frames. */
export const roundGlasses: PartDef = {
  id: "roundGlasses",
  slot: "accessory",
  layers: {
    face: (ctx) => {
      const frame = ctx.item?.color ?? "#9a7a3a";
      return [
        ...[189.5, 210.5].map((cx) => el("circle", { cx, cy: 76, r: 8.6, fill: "#cfe3f5", "fill-opacity": 0.18, stroke: frame, "stroke-width": 1.4 })),
        line("M198,74.5 Q200,72 202,74.5", frame, 1.3),
        temples(frame),
        sh(line("M185,72 L188,70.5", "#fff", 1.2, { opacity: 0.7 })),
      ];
    },
  },
};

const WAYFARER = "M179,70 L199,70 L198,79 Q197,84 190,84 Q181,84 180,78Z";

/** Dark wayfarer lenses under a heavy brow bar. */
export const sunglasses: PartDef = {
  id: "sunglasses",
  slot: "accessory",
  layers: {
    face: (ctx) => {
      const frame = ctx.item?.color ?? "#1d1d20";
      const lens = { fill: "#141418", "fill-opacity": 0.88, stroke: frame, "stroke-width": 1.8, "stroke-linejoin": "round" };
      return [
        path(WAYFARER, lens),
        path(mirrorPath(WAYFARER), lens),
        line("M178,70.5 L222,70.5", frame, 2.6),
        line("M198,73 Q200,71.5 202,73", frame, 1.6),
        temples(frame),
        sh(line("M183,74 L190,72", "#fff", 1.6, { opacity: 0.45 })),
        sh(line("M205,74 L210,72.5", "#fff", 1.2, { opacity: 0.3 })),
      ];
    },
  },
};

const CAT_EYE = "M181,73 Q178,67 175,66 Q186,67 198,70 Q199,80 191,82 Q182,82 181,73Z";

/** Frames that sweep up to a point at the outer corners. */
export const catEyeGlasses: PartDef = {
  id: "catEyeGlasses",
  slot: "accessory",
  layers: {
    face: (ctx) => {
      const frame = ctx.item?.color ?? "#7a2030";
      const lens = { fill: "#cfe3f5", "fill-opacity": 0.18, stroke: frame, "stroke-width": 1.8, "stroke-linejoin": "round" };
      return [
        path(CAT_EYE, lens),
        path(mirrorPath(CAT_EYE), lens),
        line("M198,73 Q200,71 202,73", frame, 1.5),
        line("M176,67 L172.5,71 M224,67 L227.5,71", frame, 1.5),
        sh(line("M185,71.5 L189,71", "#fff", 1.2, { opacity: 0.7 })),
      ];
    },
  },
};

export const accessoryParts = [glasses, roundGlasses, sunglasses, catEyeGlasses, pearlEarrings, necklace, bracelet, pocketSquare];
