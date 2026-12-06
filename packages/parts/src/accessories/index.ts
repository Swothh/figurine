import { el, type PartDef } from "@figurine/core";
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

export const accessoryParts = [glasses, pearlEarrings, necklace, bracelet, pocketSquare];
