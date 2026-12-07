import { el, type PartDef } from "@figurine/core";
import { line, path, sh } from "../util";

export const microphone: PartDef = {
  id: "microphone",
  slot: "items",
  layers: {},
  draw: (ctx) => {
    const flag = ctx.item?.color ?? "#c0392b";
    return [
      el("rect", { x: -4, y: -24, width: 8, height: 66, rx: 3, fill: "#1f1f22" }),
      sh(el("rect", { x: -2.6, y: -22, width: 1.6, height: 62, fill: "#55555a" })),
      el("rect", { x: -10, y: 20, width: 20, height: 16, rx: 2, fill: flag }),
      sh(el("rect", { x: 3, y: 20, width: 7, height: 16, fill: "#000", opacity: 0.22 })),
      el("text", { x: 0, y: 31.5, transform: "rotate(180 0 28)", "font-size": 9, "font-weight": 500, fill: "#fff", "text-anchor": "middle", "font-family": "sans-serif" }, "TV"),
      el("circle", { cy: 48, r: 11, fill: "#46464b" }),
      line("M-9,44 h18 M-10.5,48 h21 M-9,52 h18 M-4.5,38 v20 M0,37 v22 M4.5,38 v20", "#68686e", 0.9, { "stroke-linecap": "butt" }),
      sh(el("circle", { cx: -4, cy: 43.5, r: 3, fill: "#a0a0a6", opacity: 0.7 })),
    ];
  },
};

export const cueCards: PartDef = {
  id: "cueCards",
  slot: "items",
  layers: {},
  upright: true,
  draw: () => [
    el("rect", { x: -17, y: -54, width: 34, height: 44, rx: 2, fill: "#e4dfd3", transform: "rotate(-7)" }),
    el("rect", { x: -17, y: -54, width: 34, height: 44, rx: 2, fill: "#f8f6f0", stroke: "#d6d1c4", "stroke-width": 0.8 }),
    line("M-11,-46 h22 M-11,-40 h15 M-11,-34 h19 M-11,-28 h12", "#b5afa1", 1.4, { "stroke-linecap": "butt" }),
    sh(el("rect", { x: 6, y: -54, width: 11, height: 44, fill: "#000", opacity: 0.05 })),
  ],
};

export const pen: PartDef = {
  id: "pen",
  slot: "items",
  layers: {},
  draw: () => [
    el("rect", { x: -2.2, y: -22, width: 4.4, height: 46, rx: 2, fill: "#1d2a4a" }),
    sh(el("rect", { x: -2.2, y: -22, width: 1.6, height: 46, fill: "#3a4c78" })),
    path("M-2.2,24 L0,31 L2.2,24Z", { fill: "#c9a24a" }),
  ],
};

/** Takeaway cup with a lid and a card sleeve; the hand wraps round it. */
export const coffee: PartDef = {
  id: "coffee",
  slot: "items",
  layers: {},
  upright: true,
  draw: (ctx) => {
    const cup = "#f5f2ea";
    const band = ctx.item?.color ?? "#b98a5e";
    return [
      path("M-9,-22 L9,-22 L7,14 L-7,14Z", { fill: cup }),
      path("M-8.6,-12 L8.6,-12 L7.8,4 L-7.8,4Z", { fill: band }),
      el("rect", { x: -11, y: -27, width: 22, height: 6, rx: 2.5, fill: "#3a2f2a" }),
      el("rect", { x: -7, y: -30, width: 14, height: 4, rx: 1.5, fill: "#3a2f2a" }),
      sh(path("M3,-22 L9,-22 L7,14 L2,14Z", { fill: "#000", opacity: 0.1 })),
    ];
  },
};

/** Phone held upright, screen facing out. */
export const phone: PartDef = {
  id: "phone",
  slot: "items",
  layers: {},
  upright: true,
  draw: (ctx) => {
    const body = ctx.item?.color ?? "#1f2024";
    return [
      el("rect", { x: -8, y: -34, width: 16, height: 30, rx: 3, fill: body }),
      el("rect", { x: -6.5, y: -31.5, width: 13, height: 25, rx: 1.8, fill: "#3b5f86" }),
      sh(path("M-6.5,-31.5 L1,-31.5 L-6.5,-18Z", { fill: "#fff", opacity: 0.2 })),
      el("rect", { x: -2.5, y: -33, width: 5, height: 1.2, rx: 0.6, fill: "#000", opacity: 0.6 }),
    ];
  },
};

/** Hardback carried against the side, spine in the hand. */
export const book: PartDef = {
  id: "book",
  slot: "items",
  layers: {},
  upright: true,
  draw: (ctx) => {
    const cover = ctx.item?.color ?? "#2f5d50";
    return [
      el("rect", { x: -13, y: -38, width: 26, height: 40, rx: 2, fill: "#efe9dc" }),
      el("rect", { x: -15, y: -40, width: 26, height: 40, rx: 2, fill: cover }),
      el("rect", { x: -15, y: -40, width: 5, height: 40, fill: ctx.shade(cover, -0.22) }),
      el("rect", { x: -6, y: -32, width: 13, height: 8, rx: 1, fill: ctx.shade(cover, 0.3), opacity: 0.8 }),
      sh(el("rect", { x: 4, y: -40, width: 7, height: 40, fill: "#000", opacity: 0.1 })),
    ];
  },
};

/** Closed umbrella carried like a cane: crook in the hand, tip near the ground. */
export const umbrella: PartDef = {
  id: "umbrella",
  slot: "items",
  layers: {},
  draw: (ctx) => {
    const canopy = ctx.item?.color ?? "#2b3446";
    return [
      line("M0,8 L0,-8 Q0,-18 -9,-18 Q-16,-18 -16,-10", "#5a3a26", 4),
      line("M0,6 L0,176", "#8a8a90", 2),
      path("M-2,40 L-9,62 L-6,164 L0,176 L6,164 L9,62 L2,40Z", { fill: canopy }),
      sh(path("M0,40 L2,40 L9,62 L6,164 L0,176Z", { fill: "#000", opacity: 0.18 })),
      line("M-6,90 L6,96 M-6,120 L6,126", ctx.shade(canopy, -0.3), 1, { opacity: 0.6 }),
      el("circle", { cx: 0, cy: 178, r: 1.6, fill: "#8a8a90" }),
    ];
  },
};

export const itemParts = [microphone, cueCards, pen, coffee, phone, book, umbrella];
