import { el, mirrorPath, type Hex, type PartContext, type PartDef, type RenderNode } from "@figurine/core";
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
type Curl = readonly [number, number, number];

/** Curls spaced along an elliptical arc (angles in degrees, 0 = right, 90 = top), sizes varied a little. */
function curlArc(cx: number, cy: number, rx: number, ry: number, from: number, to: number, n: number, r: number): Curl[] {
  return Array.from({ length: n }, (_, i) => {
    const t = ((from + ((to - from) * i) / (n - 1)) * Math.PI) / 180;
    const jitter = 0.86 + (((i * 37) % 7) / 7) * 0.28;
    return [Number((cx + rx * Math.cos(t)).toFixed(1)), Number((cy - ry * Math.sin(t)).toFixed(1)), Number((r * jitter).toFixed(1))] as const;
  });
}

/**
 * One ringlet: a round mass with a lit spiral stroke at its upper left and a shadow crescent at
 * its lower right, so a cluster reads as separate curls rather than one blob.
 */
function drawCurl(ctx: PartContext, [x, y, r]: Curl, base: Hex): RenderNode[] {
  const k = r * 0.52;
  return [
    el("circle", { cx: x, cy: y, r, fill: base }),
    sh(path(`M${x + r * 0.2},${y + r * 0.9} A${r},${r} 0 0 0 ${x + r * 0.92},${y + r * 0.1} A${r * 0.8},${r * 0.8} 0 0 1 ${x + r * 0.2},${y + r * 0.9}Z`, { fill: ctx.shade(base, -0.25) })),
    sh(el("path", { d: `M${x - k},${y + k * 0.2} A${k},${k} 0 1 1 ${x + k * 0.3},${y + k}`, fill: "none", stroke: ctx.shade(base, 0.28), "stroke-width": Math.max(1, r * 0.16), "stroke-linecap": "round", opacity: 0.8 })),
  ];
}

const curls = (ctx: PartContext, list: Curl[], base: Hex) => list.flatMap((c) => drawCurl(ctx, c, base));

/** Ringlets all round: a dark mass behind the head, lighter curls framing the forehead. */
export const curly: PartDef = {
  id: "curly",
  slot: "hair",
  layers: {
    "hair-back": (ctx) => {
      const back = ctx.shade(ctx.color, -0.14);
      const mass: Curl[] = [
        ...curlArc(200, 72, 44, 42, -46, 226, 16, 13),
        ...curlArc(200, 92, 44, 30, -70, -30, 3, 11),
        ...curlArc(200, 92, 44, 30, 210, 250, 3, 11),
        [160, 124, 10], [240, 124, 10], [166, 136, 8], [234, 136, 8],
      ];
      return [el("ellipse", { cx: 200, cy: 80, rx: 42, ry: 46, fill: ctx.shade(back, -0.1) }), ...curls(ctx, mass, back)];
    },
    "hair-front": (ctx) => [
      path("M172,78 Q168,42 200,36 Q232,42 228,78 Q224,62 214,58 Q206,64 198,58 Q190,64 182,60 Q176,66 172,78Z", { fill: ctx.color }),
      ...curls(ctx, [...curlArc(200, 66, 29, 26, 162, 18, 7, 7.5), [200, 38, 8], [186, 42, 7], [214, 42, 7]], ctx.color),
      ...curls(ctx, [[171, 80, 6], [229, 80, 6]], ctx.shade(ctx.color, -0.06)),
    ],
  },
};

/** Top smoothed back into a curly half bun on the crown; the sides fall in loose curls. */
export const curlyHalfBun: PartDef = {
  id: "curlyHalfBun",
  slot: "hair",
  layers: {
    "hair-back": (ctx) => {
      const back = ctx.shade(ctx.color, -0.14);
      const sides: Curl[] = [
        ...curlArc(200, 92, 42, 40, -64, 16, 6, 12),
        ...curlArc(200, 92, 42, 40, 164, 244, 6, 12),
        [160, 134, 10], [240, 134, 10], [168, 146, 8], [232, 146, 8],
      ];
      const bun: Curl[] = [[200, 24, 9], [189, 28, 7.5], [211, 28, 7.5], [194, 17, 7], [207, 17, 7], [200, 33, 6.5]];
      return [
        el("ellipse", { cx: 200, cy: 106, rx: 38, ry: 30, fill: ctx.shade(back, -0.1) }),
        ...curls(ctx, sides, back),
        el("circle", { cx: 200, cy: 25, r: 12, fill: ctx.shade(ctx.color, -0.08) }),
        ...curls(ctx, bun, ctx.color),
      ];
    },
    "hair-front": (ctx) => [
      path("M171,84 Q166,36 200,33 Q234,36 229,84 Q228,62 220,54 Q206,47 200,48 Q194,47 180,54 Q172,62 171,84Z", { fill: ctx.color }),
      sh(path("M220,54 Q228,62 229,84 Q234,48 218,38Z", { fill: dark(ctx) })),
      sh(line("M182,50 Q190,40 199,36 M218,50 Q210,40 201,36 M188,56 Q194,44 200,38 M212,56 Q206,44 200,38", ctx.shade(ctx.color, -0.22), 1, { opacity: 0.6 })),
      sh(line("M184,42 Q200,34 216,42", ctx.shade(ctx.color, 0.3), 2)),
      el("rect", { x: 193, y: 32, width: 14, height: 4, rx: 2, fill: ctx.shade(ctx.color, -0.35) }),
      ...curls(ctx, [[170, 82, 6.5], [168, 95, 6], [230, 82, 6.5], [232, 95, 6]], ctx.color),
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

/** Short sides, volume swept up and back at the front. */
export const quiff: PartDef = {
  id: "quiff",
  slot: "hair",
  layers: {
    "hair-front": (ctx) => [
      path("M171,80 Q165,42 184,32 Q194,14 216,19 Q238,25 232,50 Q233,64 229,80 Q227,58 214,52 Q200,48 186,52 Q173,58 171,80Z", { fill: ctx.color }),
      path(SIDEBURN, { fill: ctx.color }),
      path(mirrorPath(SIDEBURN), { fill: ctx.color }),
      sh(path("M216,19 Q238,25 232,50 Q233,64 229,80 Q227,58 218,50 Q228,34 216,19Z", { fill: dark(ctx) })),
      sh(line("M186,31 Q200,18 220,24", ctx.shade(ctx.color, 0.3), 2.4)),
      sh(line("M184,40 Q200,30 222,34", ctx.shade(ctx.color, -0.2), 1.2, { opacity: 0.6 })),
    ],
  },
};

/** Full rounded afro: the volume sits behind the head, the hairline in front. */
export const afro: PartDef = {
  id: "afro",
  slot: "hair",
  layers: {
    "hair-back": (ctx) => [
      el("ellipse", { cx: 200, cy: 62, rx: 47, ry: 43, fill: ctx.shade(ctx.color, -0.08) }),
      sh(el("ellipse", { cx: 214, cy: 66, rx: 32, ry: 36, fill: "#000", opacity: 0.12 })),
    ],
    "hair-front": (ctx) => [
      path("M168,80 Q160,30 200,23 Q240,30 232,80 Q229,60 215,54 Q200,50 185,54 Q171,60 168,80Z", { fill: ctx.color }),
      sh(path("M215,54 Q229,60 232,80 Q238,40 222,30Z", { fill: dark(ctx, -0.22) })),
      ...[[184, 34], [198, 29], [212, 33], [190, 44], [206, 41]].map(([cx, cy]) =>
        sh(el("circle", { cx: cx!, cy: cy!, r: 3, fill: ctx.shade(ctx.color, 0.18), opacity: 0.55 })),
      ),
    ],
  },
};

/** Combed straight back, flat and glossy. */
export const slickBack: PartDef = {
  id: "slickBack",
  slot: "hair",
  layers: {
    "hair-front": (ctx) => [
      path("M171,80 Q166,38 200,32 Q234,38 229,80 Q228,62 221,53 Q200,43 179,53 Q172,62 171,80Z", { fill: ctx.color }),
      path(SIDEBURN, { fill: ctx.color }),
      path(mirrorPath(SIDEBURN), { fill: ctx.color }),
      sh(path("M221,53 Q228,62 229,80 Q234,46 216,36Z", { fill: dark(ctx) })),
      sh(line("M181,49 Q200,39 219,49", ctx.shade(ctx.color, -0.25), 1.1, { opacity: 0.7 })),
      sh(line("M176,58 Q200,44 224,58", ctx.shade(ctx.color, -0.25), 1.1, { opacity: 0.55 })),
      sh(line("M186,38 Q200,34 214,38", ctx.shade(ctx.color, 0.4), 2.2)),
    ],
  },
};

export const hairStyles = [side, short, long, bob, bun, ponytail, curly, buzz, pixie, quiff, afro, slickBack, curlyHalfBun];
