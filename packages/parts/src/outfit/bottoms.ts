import { el, mirrorPath, type PartContext, type PartDef } from "@figurine/core";
import { line, path, sh } from "../util";

const TROUSER_LEG = {
  male: "M146,300 L199,300 L196,404 L195,534 L163,534 L156,404Z",
  female: "M144,292 L199,292 L196,404 L195,532 L160,532 L154,404Z",
};
const SKIRT = "M144,282 L256,282 Q264,344 250,416 L150,416 Q136,344 144,282Z";

const legs = (ctx: PartContext) => TROUSER_LEG[ctx.body.sex];

export const trousers: PartDef = {
  id: "trousers",
  slot: "bottom",
  clips: (ctx) => [el("clipPath", { id: ctx.id("tr") }, path(legs(ctx)), path(mirrorPath(legs(ctx))))],
  layers: {
    bottom: (ctx) => {
      const su = ctx.color;
      return [
        path(legs(ctx), { fill: su }),
        path(mirrorPath(legs(ctx)), { fill: su }),
        sh(
          el(
            "g",
            { "clip-path": `url(#${ctx.id("tr")})` },
            el("rect", { x: 200, y: 280, width: 70, height: 270, fill: "#000", opacity: 0.08 }),
            el("rect", { x: 186, y: 280, width: 14, height: 270, fill: ctx.shade(su, -0.2) }),
            el("rect", { x: 226, y: 280, width: 40, height: 270, fill: ctx.shade(su, -0.3) }),
            line("M176,312 L181,530", ctx.shade(su, 0.12), 1.4),
            line("M212,312 L215,530", ctx.shade(su, 0.04), 1),
          ),
        ),
      ];
    },
  },
};

export const pencilSkirt: PartDef = {
  id: "pencilSkirt",
  slot: "bottom",
  clips: (ctx) => [el("clipPath", { id: ctx.id("sk") }, path(SKIRT))],
  layers: {
    bottom: (ctx) => {
      const su = ctx.color;
      return [
        sh(el("rect", { x: 140, y: 414, width: 120, height: 14, fill: "#000", opacity: 0.18, "clip-path": `url(#${ctx.id("lg")})` })),
        path(SKIRT, { fill: su }),
        sh(
          el(
            "g",
            { "clip-path": `url(#${ctx.id("sk")})` },
            path("M224,282 L266,282 L266,420 L226,420Z", { fill: ctx.shade(su, -0.2) }),
            line("M152,296 Q146,330 152,372", ctx.shade(su, 0.12), 2.4),
            line("M200,300 Q198,360 204,416", ctx.shade(su, -0.2), 1.2, { opacity: 0.6 }),
          ),
        ),
        line("M214,416 L213,394", ctx.shade(su, -0.35), 1.2),
      ];
    },
  },
};

const MEN_SHOE = "M166,530 L196,530 L196,546 Q196,554 188,554 L156,554 Q151,540 166,530Z";
const HEEL = "M177,526 L193,526 L195,540 Q194,550 185,550 L168,550 Q164,542 177,526Z";

const shoes = (id: string, d: string, glint: [number, number]): PartDef => ({
  id,
  slot: "feet",
  layers: {
    shoes: (ctx) => {
      const fill = ctx.item?.color ?? "#1b1b1e";
      return [
        path(d, { fill }),
        path(mirrorPath(d), { fill }),
        sh(el("ellipse", { cx: glint[0], cy: glint[1], rx: 6, ry: 2, fill: "#fff", opacity: 0.35 })),
        sh(el("ellipse", { cx: 400 - glint[0], cy: glint[1], rx: 6, ry: 2, fill: "#fff", opacity: 0.18 })),
      ];
    },
  },
});

export const dressShoes = shoes("dressShoes", MEN_SHOE, [172, 540]);
export const heels = shoes("heels", HEEL, [179, 538]);
