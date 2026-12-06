import { el, mirrorPath, type PartContext, type PartDef, type RenderNode } from "@figurine/core";
import { line, path, sh } from "../util";

const dark = (ctx: PartContext, a = -0.3) => ctx.shade(ctx.color, a);
const crownHighlight = (ctx: PartContext) => sh(line("M180,42 Q200,33 222,42", ctx.shade(ctx.color, 0.3), 2.6));

const SIDEBURN = "M173.5,72 L178,72 L178,88 L174,88Z";

export const side: PartDef = {
  id: "side",
  slot: "hair",
  layers: {
    "hair-front": (ctx) => [
      path("M170,82 Q165,33 200,31 Q235,31 230,80 Q229,62 224,56 Q211,48 196,53 Q185,57 180,65 Q177,72 177,84Z", { fill: ctx.color }),
      path(SIDEBURN, { fill: ctx.color }),
      path(mirrorPath(SIDEBURN), { fill: ctx.color }),
      sh(path("M224,56 Q229,62 230,80 Q233,52 220,40Z", { fill: dark(ctx) })),
      sh(line("M180,44 Q199,34 220,40", ctx.shade(ctx.color, 0.3), 2.5)),
    ],
  },
};

export const short: PartDef = {
  id: "short",
  slot: "hair",
  layers: {
    "hair-front": (ctx) => [
      path("M171,80 Q166,36 200,34 Q234,36 229,80 Q227,58 214,52 Q200,48 186,52 Q173,58 171,80Z", { fill: ctx.color }),
      sh(path("M214,52 Q227,58 229,80 Q233,48 218,38Z", { fill: dark(ctx) })),
      sh(line("M183,44 Q200,37 216,42", ctx.shade(ctx.color, 0.25), 1.8)),
    ],
  },
};

const sideStrand = (d: string, fill: string): RenderNode => path(d, { fill });

export const long: PartDef = {
  id: "long",
  slot: "hair",
  layers: {
    "hair-back": (ctx) =>
      path("M168,72 Q166,32 200,30 Q234,32 232,72 Q236,130 242,186 Q222,198 200,192 Q178,198 158,186 Q164,130 168,72Z", { fill: ctx.shade(ctx.color, -0.12) }),
    "hair-front": (ctx) => [
      path("M169,92 Q163,32 200,29 Q237,31 231,92 Q229,62 218,52 Q208,64 186,60 Q176,68 175,96Z", { fill: ctx.color }),
      sideStrand("M171,74 Q166,130 170,176 L182,172 Q176,128 178,80Z", ctx.color),
      sideStrand("M229,74 Q234,130 230,176 L218,172 Q224,128 222,80Z", ctx.color),
      sh(path("M229,74 Q234,130 230,176 L218,172 Q224,128 222,80Z", { fill: "#000", opacity: 0.15 })),
      sh(path("M218,52 Q229,62 231,92 Q236,50 222,38Z", { fill: dark(ctx) })),
      sh(line("M174,90 Q171,130 174,170", ctx.shade(ctx.color, 0.2), 1.4)),
      crownHighlight(ctx),
    ],
  },
};

export const bob: PartDef = {
  id: "bob",
  slot: "hair",
  layers: {
    "hair-back": (ctx) =>
      path("M165,72 Q163,32 200,30 Q237,32 235,72 L238,124 Q226,132 216,124 L184,124 Q174,132 162,124Z", { fill: ctx.shade(ctx.color, -0.12) }),
    "hair-front": (ctx) => [
      path("M167,100 Q162,32 200,29 Q238,32 233,100 Q231,64 221,52 Q201,62 181,56 Q171,66 171,102Z", { fill: ctx.color }),
      sideStrand("M167,72 L164,122 Q172,128 180,120 L176,74Z", ctx.color),
      sideStrand("M233,72 L236,122 Q228,128 220,120 L224,74Z", ctx.color),
      sh(path("M233,72 L236,122 Q228,128 220,120 L224,74Z", { fill: "#000", opacity: 0.15 })),
      sh(path("M221,52 Q231,64 233,100 Q238,50 224,38Z", { fill: dark(ctx) })),
      crownHighlight(ctx),
    ],
  },
};

export const bun: PartDef = {
  id: "bun",
  slot: "hair",
  layers: {
    "hair-back": (ctx) => [
      el("circle", { cx: 200, cy: 32, r: 17, fill: ctx.shade(ctx.color, -0.05) }),
      sh(path("M206,17 A17,17 0 0 1 206,47 A20,20 0 0 0 206,17Z", { fill: "#000", opacity: 0.2 })),
    ],
    "hair-front": (ctx) => [
      path("M172,80 Q168,35 200,33 Q232,35 228,80 Q226,58 214,51 Q200,46 186,51 Q174,58 172,80Z", { fill: ctx.color }),
      sh(path("M214,51 Q226,58 228,80 Q232,48 218,38Z", { fill: dark(ctx) })),
      sh(line("M184,42 Q200,37 216,42", ctx.shade(ctx.color, 0.25), 1.6)),
    ],
  },
};

/** Pulled back, with the tail hanging behind the right shoulder. */
export const ponytail: PartDef = {
  id: "ponytail",
  slot: "hair",
  layers: {
    "hair-back": (ctx) => [
      path("M212,50 Q248,58 246,108 Q248,150 234,188 Q228,198 222,188 Q232,150 228,110 Q226,80 208,62Z", { fill: ctx.shade(ctx.color, -0.08) }),
      sh(path("M240,100 Q244,150 232,188 Q228,198 226,190 Q236,150 234,104Z", { fill: "#000", opacity: 0.18 })),
      el("circle", { cx: 229, cy: 66, r: 5, fill: ctx.shade(ctx.color, -0.45) }),
    ],
    "hair-front": (ctx) => [
      path("M172,80 Q168,34 200,32 Q232,34 228,80 Q226,57 214,50 Q200,45 186,50 Q174,57 172,80Z", { fill: ctx.color }),
      sh(path("M214,50 Q226,57 228,80 Q232,47 218,37Z", { fill: dark(ctx) })),
      sh(line("M182,43 Q200,36 218,43", ctx.shade(ctx.color, 0.25), 1.6)),
    ],
  },
};

/** Round curls framing the face: a cloud behind the head and a bumpy hairline. */
export const curly: PartDef = {
  id: "curly",
  slot: "hair",
  layers: {
    "hair-back": (ctx) => {
      const back = ctx.shade(ctx.color, -0.1);
      return [
        ...([[200, 50, 34], [170, 62, 22], [230, 62, 22], [164, 88, 18], [236, 88, 18], [168, 110, 14], [232, 110, 14]] as const).map(
          ([cx, cy, r]) => el("circle", { cx, cy, r, fill: back }),
        ),
        sh(el("circle", { cx: 236, cy: 88, r: 18, fill: "#000", opacity: 0.14 })),
        sh(el("circle", { cx: 232, cy: 110, r: 14, fill: "#000", opacity: 0.14 })),
      ];
    },
    "hair-front": (ctx) => [
      path("M172,78 Q168,42 200,36 Q232,42 228,78 Q224,62 214,58 Q206,66 198,58 Q190,66 182,60 Q176,66 172,78Z", { fill: ctx.color }),
      ...([[181, 52, 9], [198, 47, 10], [216, 52, 9]] as const).map(([cx, cy, r]) => el("circle", { cx, cy, r, fill: ctx.color })),
      sh(el("circle", { cx: 216, cy: 52, r: 9, fill: "#000", opacity: 0.12 })),
      sh(line("M188,44 Q196,40 204,42", ctx.shade(ctx.color, 0.3), 1.8)),
    ],
  },
};

/** Clipped close to the scalp; the head shape shows through. */
export const buzz: PartDef = {
  id: "buzz",
  slot: "hair",
  layers: {
    "hair-front": (ctx) => [
      path("M173,74 Q172,41 200,40 Q228,41 227,74 Q224,57 200,53 Q176,57 173,74Z", { fill: ctx.color, opacity: 0.88 }),
      sh(path("M214,46 Q226,52 227,74 Q224,57 212,52Z", { fill: "#000", opacity: 0.16 })),
    ],
  },
};

/** Short crop with a fringe swept to one side. */
export const pixie: PartDef = {
  id: "pixie",
  slot: "hair",
  layers: {
    "hair-back": (ctx) => path("M170,70 Q168,98 176,104 L224,104 Q232,98 230,70Z", { fill: ctx.shade(ctx.color, -0.14) }),
    "hair-front": (ctx) => [
      path("M171,86 Q166,34 200,32 Q234,34 229,84 Q228,64 222,56 Q206,70 182,64 Q176,70 174,88Z", { fill: ctx.color }),
      path("M176,64 Q194,44 226,56 Q206,54 184,70Z", { fill: ctx.shade(ctx.color, 0.08) }),
      sh(path("M222,56 Q228,64 229,84 Q234,50 220,38Z", { fill: dark(ctx) })),
      crownHighlight(ctx),
    ],
  },
};

export const hairStyles = [side, short, long, bob, bun, ponytail, curly, buzz, pixie];
