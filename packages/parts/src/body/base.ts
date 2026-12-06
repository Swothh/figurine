import { el, mirrorPath, type PartDef } from "@figurine/core";
import { line, path, sh } from "../util";

const LEG = {
  male: "M148,300 L199,300 L196,404 Q195,468 192,532 L174,532 Q150,452 160,404 Q150,350 148,300Z",
  female: "M146,292 L199,292 L196,404 Q194,468 191,530 L178,530 Q153,452 161,404 Q150,350 146,292Z",
};

/** Skin, head, ears, neck, legs, nose and blush: everything every figure has. */
export const bodyBase: PartDef = {
  id: "base",
  slot: "body",
  clips: (ctx) => {
    const leg = LEG[ctx.body.sex];
    return [
      el("clipPath", { id: ctx.id("hd") }, path(ctx.body.head)),
      el("clipPath", { id: ctx.id("lg") }, path(leg), path(mirrorPath(leg))),
    ];
  },
  layers: {
    ground: () => sh(el("ellipse", { cx: 200, cy: 556, rx: 62, ry: 6, fill: "#000", opacity: 0.12 })),
    legs: (ctx) => {
      const leg = LEG[ctx.body.sex];
      const k = ctx.color;
      return [
        path(leg, { fill: k }),
        path(mirrorPath(leg), { fill: k }),
        sh(
          el(
            "g",
            { "clip-path": `url(#${ctx.id("lg")})` },
            el("rect", { x: 186, y: 280, width: 14, height: 270, fill: ctx.shade(k, -0.16) }),
            el("rect", { x: 200, y: 280, width: 70, height: 270, fill: "#000", opacity: 0.06 }),
            el("rect", { x: 226, y: 280, width: 40, height: 270, fill: ctx.shade(k, -0.2) }),
          ),
        ),
      ];
    },
    neck: (ctx) => {
      const n = ctx.body.neck;
      return [
        el("rect", { x: 200 - n, y: 100, width: 2 * n, height: 44, fill: ctx.color }),
        sh(path(`M${200 - n},106 Q200,124 ${200 + n},106 L${200 + n},128 Q200,134 ${200 - n},128Z`, { fill: ctx.shade(ctx.color, -0.14) })),
      ];
    },
    ears: (ctx) => {
      const fem = ctx.body.sex === "female";
      const [rx, ry] = fem ? [4.5, 8] : [5, 9];
      const ex = fem ? 173.5 : 171.5;
      return [
        el("ellipse", { cx: ex, cy: 79, rx, ry, fill: ctx.color }),
        el("ellipse", { cx: 400 - ex, cy: 79, rx, ry, fill: ctx.color }),
        sh(el("ellipse", { cx: 400 - ex, cy: 79, rx, ry, fill: ctx.shade(ctx.color, -0.14) })),
      ];
    },
    head: (ctx) => {
      const kd = ctx.shade(ctx.color, -0.14);
      return [
        path(ctx.body.head, { fill: ctx.color }),
        sh(
          el(
            "g",
            { "clip-path": `url(#${ctx.id("hd")})` },
            path("M212,40 Q232,70 222,104 Q212,118 200,121 L240,121 L240,40Z", { fill: kd }),
            line("M181,68 Q190,63 197,67", kd, 4, { opacity: 0.35 }),
          ),
        ),
      ];
    },
    "face-skin": (ctx) => {
      const fem = ctx.body.sex === "female";
      return [
        el("ellipse", { cx: 184, cy: 91, rx: 6, ry: 3, fill: "#e0707a", opacity: fem ? 0.28 : 0.1 }),
        el("ellipse", { cx: 216, cy: 91, rx: 6, ry: 3, fill: "#e0707a", opacity: fem ? 0.2 : 0.07 }),
      ];
    },
    face: (ctx) => {
      const fem = ctx.body.sex === "female";
      return [
        line(fem ? "M200.5,78 Q199.5,86 197.5,88.5 Q200,90.5 203,88.8" : "M200.5,76 Q199,86 196,89 Q200,92 204.5,89.5", ctx.shade(ctx.color, -0.24), 1.4),
        sh(path("M201,78 Q203.5,84 204,88 Q202,87 201,84Z", { fill: ctx.shade(ctx.color, -0.14) })),
      ];
    },
  },
};
