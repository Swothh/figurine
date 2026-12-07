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

const legClip = (local: string) => (ctx: PartContext) => [el("clipPath", { id: ctx.id(local) }, path(legs(ctx)), path(mirrorPath(legs(ctx))))];

/** Trousers cut, with denim topstitching and front pockets. */
export const jeans: PartDef = {
  id: "jeans",
  slot: "bottom",
  clips: legClip("jn"),
  layers: {
    bottom: (ctx) => {
      const su = ctx.color;
      const top = ctx.body.sex === "male" ? 300 : 292;
      const stitch = "#c9893a";
      return [
        path(legs(ctx), { fill: su }),
        path(mirrorPath(legs(ctx)), { fill: su }),
        sh(
          el(
            "g",
            { "clip-path": `url(#${ctx.id("jn")})` },
            el("rect", { x: 200, y: 280, width: 70, height: 270, fill: "#000", opacity: 0.1 }),
            el("rect", { x: 226, y: 280, width: 40, height: 270, fill: ctx.shade(su, -0.28) }),
            line("M170,330 L176,520", ctx.shade(su, 0.18), 6, { opacity: 0.35 }),
            line("M222,330 L218,520", ctx.shade(su, 0.12), 5, { opacity: 0.25 }),
          ),
        ),
        line(`M152,${top + 6} Q166,${top + 24} 180,${top + 6}`, stitch, 1.2, { opacity: 0.9 }),
        line(`M248,${top + 6} Q234,${top + 24} 220,${top + 6}`, stitch, 1.2, { opacity: 0.9 }),
        line(`M200,${top + 4} Q206,${top + 30} 199,${top + 44}`, stitch, 1.2, { opacity: 0.9 }),
        line(`M${ctx.body.sex === "male" ? 150 : 148},${top + 20} L159,528`, stitch, 1, { opacity: 0.55 }),
        line(`M${ctx.body.sex === "male" ? 250 : 252},${top + 20} L241,528`, stitch, 1, { opacity: 0.55 }),
      ];
    },
  },
};

const SHORTS_LEG = {
  male: "M146,300 L199,300 L197,392 L157,396Z",
  female: "M144,292 L199,292 L197,388 L155,392Z",
};

/** Ends above the knee; the bare legs show below. */
export const shorts: PartDef = {
  id: "shorts",
  slot: "bottom",
  layers: {
    bottom: (ctx) => {
      const su = ctx.color;
      const leg = SHORTS_LEG[ctx.body.sex];
      return [
        path(leg, { fill: su }),
        path(mirrorPath(leg), { fill: su }),
        sh(path(mirrorPath(leg), { fill: "#000", opacity: 0.16 })),
        line(ctx.body.sex === "male" ? "M158,386 L197,383" : "M156,382 L197,379", ctx.shade(su, -0.25), 1.4),
        line(ctx.body.sex === "male" ? "M242,386 L203,383" : "M244,382 L203,379", ctx.shade(su, -0.3), 1.4),
      ];
    },
  },
};

const A_LINE = "M148,282 L252,282 Q266,346 284,424 Q200,436 116,424 Q134,346 148,282Z";

/** Knee-length skirt that flares from the waist. */
export const aLineSkirt: PartDef = {
  id: "aLineSkirt",
  slot: "bottom",
  clips: (ctx) => [el("clipPath", { id: ctx.id("al") }, path(A_LINE))],
  layers: {
    bottom: (ctx) => {
      const su = ctx.color;
      return [
        path(A_LINE, { fill: su }),
        sh(
          el(
            "g",
            { "clip-path": `url(#${ctx.id("al")})` },
            path("M222,282 L290,282 L290,440 L236,440Z", { fill: ctx.shade(su, -0.2) }),
            line("M170,300 Q160,360 150,424", ctx.shade(su, -0.15), 1.4, { opacity: 0.7 }),
            line("M200,300 L200,432", ctx.shade(su, -0.15), 1.2, { opacity: 0.6 }),
            line("M230,300 Q240,360 252,428", ctx.shade(su, -0.3), 1.4, { opacity: 0.7 }),
            line("M158,300 Q150,340 140,400", ctx.shade(su, 0.14), 2.4),
          ),
        ),
      ];
    },
  },
};

const SNEAKER = "M160,528 L196,528 L197,544 Q197,554 188,554 L152,554 Q146,542 160,528Z";

/** Casual trainers: white unless the outfit item gives a colour. */
export const sneakers: PartDef = {
  id: "sneakers",
  slot: "feet",
  layers: {
    shoes: (ctx) => {
      const fill = ctx.item?.color ?? "#f5f5f2";
      const sole = "#d9d6cf";
      const lace = ctx.shade(fill, -0.3);
      return [
        path(SNEAKER, { fill }),
        path(mirrorPath(SNEAKER), { fill }),
        path("M150,548 L197,548 L197,554 L152,554Z", { fill: sole }),
        path(mirrorPath("M150,548 L197,548 L197,554 L152,554Z"), { fill: sole }),
        line("M178,532 L190,532 M176,537 L190,537", lace, 1.4),
        line(`${mirrorPath("M178,532 L190,532")} ${mirrorPath("M176,537 L190,537")}`, lace, 1.4),
        sh(path(mirrorPath(SNEAKER), { fill: "#000", opacity: 0.1 })),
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

const LEGGING = {
  male: "M148,300 L199,300 L196,404 Q195,468 193,524 L171,524 Q151,452 159,404 Q150,350 148,300Z",
  female: "M144,292 L199,292 L197,404 Q195,468 192,524 L177,524 Q151,452 159,404 Q148,350 144,292Z",
};

/** Skin-tight to the ankle, with a soft sheen down the front of each leg. */
export const leggings: PartDef = {
  id: "leggings",
  slot: "bottom",
  clips: (ctx) => [el("clipPath", { id: ctx.id("lgg") }, path(LEGGING[ctx.body.sex]), path(mirrorPath(LEGGING[ctx.body.sex])))],
  layers: {
    bottom: (ctx) => {
      const su = ctx.color;
      const leg = LEGGING[ctx.body.sex];
      const top = ctx.body.sex === "male" ? 300 : 292;
      return [
        path(leg, { fill: su }),
        path(mirrorPath(leg), { fill: su }),
        sh(
          el(
            "g",
            { "clip-path": `url(#${ctx.id("lgg")})` },
            el("rect", { x: 186, y: 280, width: 14, height: 260, fill: ctx.shade(su, -0.2) }),
            el("rect", { x: 226, y: 280, width: 40, height: 260, fill: ctx.shade(su, -0.3) }),
            line("M170,318 Q166,404 178,500", ctx.shade(su, 0.28), 3, { opacity: 0.55 }),
            line("M214,318 Q216,404 210,500", ctx.shade(su, 0.16), 2, { opacity: 0.45 }),
          ),
        ),
        line(`M${ctx.body.sex === "male" ? 148 : 144},${top + 8} L${ctx.body.sex === "male" ? 252 : 256},${top + 8}`, ctx.shade(su, -0.25), 1.2),
      ];
    },
  },
};

const SWEAT_LEG = {
  male: "M146,300 L199,300 L197,404 Q199,478 195,516 L161,516 Q152,478 154,404Z",
  female: "M143,292 L199,292 L197,404 Q199,478 194,514 L162,514 Q151,478 152,404Z",
};

/** Loose joggers: drawstring waist, a stripe down the outside, gathered ankle cuffs. */
export const sweatpants: PartDef = {
  id: "sweatpants",
  slot: "bottom",
  clips: (ctx) => [el("clipPath", { id: ctx.id("swp") }, path(SWEAT_LEG[ctx.body.sex]), path(mirrorPath(SWEAT_LEG[ctx.body.sex])))],
  layers: {
    bottom: (ctx) => {
      const su = ctx.color;
      const male = ctx.body.sex === "male";
      const leg = SWEAT_LEG[ctx.body.sex];
      const top = male ? 300 : 292;
      const ankle = male ? 516 : 514;
      const cuff = `M${male ? 162 : 163},${ankle} L${male ? 194 : 193},${ankle} L193,${ankle + 16} L${male ? 164 : 166},${ankle + 16}Z`;
      const stripe = "#f3ede1";
      return [
        path(leg, { fill: su }),
        path(mirrorPath(leg), { fill: su }),
        sh(
          el(
            "g",
            { "clip-path": `url(#${ctx.id("swp")})` },
            el("rect", { x: 200, y: 280, width: 70, height: 260, fill: "#000", opacity: 0.08 }),
            el("rect", { x: 228, y: 280, width: 40, height: 260, fill: ctx.shade(su, -0.28) }),
            line("M176,330 Q172,420 180,500", ctx.shade(su, -0.18), 1.4, { opacity: 0.7 }),
            line("M178,452 Q186,458 194,452 M180,474 Q188,480 196,474", ctx.shade(su, -0.18), 1.2, { opacity: 0.6 }),
          ),
        ),
        path(cuff, { fill: ctx.shade(su, -0.14) }),
        path(mirrorPath(cuff), { fill: ctx.shade(su, -0.24) }),
        line(`M${male ? 149 : 146},${top + 14} L${male ? 156 : 154},${ankle - 4}`, stripe, 2.4, { opacity: 0.9 }),
        line(`M${male ? 251 : 254},${top + 14} L${male ? 244 : 246},${ankle - 4}`, stripe, 2.4, { opacity: 0.7 }),
        el("rect", { x: male ? 146 : 143, y: top, width: male ? 108 : 114, height: 10, fill: ctx.shade(su, -0.1) }),
        line(`M196,${top + 8} Q192,${top + 24} 194,${top + 32} M204,${top + 8} Q208,${top + 24} 206,${top + 32}`, stripe, 1.6),
      ];
    },
  },
};

const BOOT = "M159,412 L198,412 L196,520 L197,540 Q197,552 186,552 L166,552 Q160,544 172,532 Q160,470 159,412Z";

/** Knee-high boots with a block heel; drawn over the trouser leg, as if tucked in. */
export const boots: PartDef = {
  id: "boots",
  slot: "feet",
  layers: {
    shoes: (ctx) => {
      const fill = ctx.item?.color ?? "#3b2a22";
      const d = ctx.shade(fill, -0.25);
      const band = "M159,412 L198,412 L198,422 L159,422Z";
      const heel = "M188,546 L196,546 L196,556 L189,556Z";
      return [
        path(BOOT, { fill }),
        path(mirrorPath(BOOT), { fill }),
        sh(path(mirrorPath(BOOT), { fill: "#000", opacity: 0.14 })),
        path(band, { fill: d }),
        path(mirrorPath(band), { fill: d }),
        path(heel, { fill: d }),
        path(mirrorPath(heel), { fill: d }),
        sh(line("M166,430 Q164,480 174,526", ctx.shade(fill, 0.3), 2.4, { opacity: 0.6 })),
      ];
    },
  },
};

const LOAFER = "M164,532 L196,532 L196,546 Q196,554 188,554 L155,554 Q150,541 164,532Z";

/** Slip-on loafers with a penny strap across the vamp. */
export const loafers: PartDef = {
  id: "loafers",
  slot: "feet",
  layers: {
    shoes: (ctx) => {
      const fill = ctx.item?.color ?? "#6b3f24";
      const d = ctx.shade(fill, -0.3);
      return [
        path(LOAFER, { fill }),
        path(mirrorPath(LOAFER), { fill }),
        line("M162,540 Q176,536 190,540", d, 2.2),
        line(mirrorPath("M162,540 Q176,536 190,540"), d, 2.2),
        path("M150,551 L196,551 L196,554 L154,554Z", { fill: d }),
        path(mirrorPath("M150,551 L196,551 L196,554 L154,554Z"), { fill: d }),
        sh(el("ellipse", { cx: 168, cy: 545, rx: 5, ry: 1.8, fill: "#fff", opacity: 0.3 })),
      ];
    },
  },
};
