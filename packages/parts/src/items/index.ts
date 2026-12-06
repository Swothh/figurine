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

export const itemParts = [microphone, cueCards, pen];
