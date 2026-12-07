import { el, torsoPath, type PartContext, type PartDef, type RenderNode } from "@figurine/core";
import { line, path, sh } from "../util";

/**
 * Knitwear and casual tops. Unlike jackets they are drawn in the outer torso layer, so a shirt
 * and tie worn underneath stay hidden except where the garment leaves an opening.
 */

const clip = (local: string) => (ctx: PartContext) => [el("clipPath", { id: ctx.id(local) }, path(torsoPath(ctx.body.torso)))];

/** Side shadow and a ribbed band at the hem, clipped to the torso. */
function knitShading(ctx: PartContext, local: string): RenderNode[] {
  const { wa, hem } = ctx.body.torso;
  const c = ctx.color;
  return [
    sh(
      el(
        "g",
        { "clip-path": `url(#${ctx.id(local)})` },
        el("rect", { x: 200 + wa - 14, y: 130, width: 60, height: hem, fill: ctx.shade(c, -0.18) }),
        line(`M${200 - wa + 6},176 Q${200 - wa + 2},230 ${200 - wa + 8},${hem - 20}`, ctx.shade(c, 0.12), 3),
      ),
    ),
    el(
      "g",
      { "clip-path": `url(#${ctx.id(local)})` },
      el("rect", { x: 120, y: hem - 16, width: 160, height: 30, fill: ctx.shade(c, -0.1) }),
      ...Array.from({ length: 13 }, (_, i) => line(`M${146 + i * 9},${hem - 14} L${146 + i * 9},${hem + 6}`, ctx.shade(c, -0.22), 1, { opacity: 0.6 })),
    ),
  ];
}

export const sweater: PartDef = {
  id: "sweater",
  slot: "top",
  clips: clip("sw"),
  layers: {
    "torso-outer": (ctx) => {
      const { nw } = ctx.body.torso;
      return [
        path(torsoPath(ctx.body.torso), { fill: ctx.color }),
        ...knitShading(ctx, "sw"),
        line(`M${200 - nw - 1},137 Q200,152 ${200 + nw + 1},137`, ctx.shade(ctx.color, -0.2), 5),
      ];
    },
  },
};

export const cardigan: PartDef = {
  id: "cardigan",
  slot: "top",
  clips: clip("cd"),
  layers: {
    "torso-outer": (ctx) => {
      const { nw, hem } = ctx.body.torso;
      const c = ctx.color;
      const vy = 214;
      const v = `M${200 - nw},136 L200,${vy} L${200 + nw},136Z`;
      const trim = ctx.shade(c, -0.22);
      return [
        path(`${torsoPath(ctx.body.torso)} ${v}`, { fill: c, "fill-rule": "evenodd" }),
        ...knitShading(ctx, "cd"),
        line(`M${200 - nw},136 L200,${vy} L${200 + nw},136`, trim, 3.5, { "stroke-linejoin": "round" }),
        line(`M200,${vy} L200,${hem + 4}`, trim, 2),
        ...[vy + 14, vy + 38, vy + 62].filter((y) => y < hem - 14).map((cy) => el("circle", { cx: 200, cy, r: 2.8, fill: ctx.shade(c, -0.4) })),
      ];
    },
  },
};

export const hoodie: PartDef = {
  id: "hoodie",
  slot: "top",
  clips: clip("hood"),
  layers: {
    // The hood lies behind the head and shows between the neck and the shoulders.
    "hair-back": (ctx) => {
      const { sh: S } = ctx.body.torso;
      return path(`M${200 - S + 12},162 Q${200 - S + 4},96 200,88 Q${200 + S - 4},96 ${200 + S - 12},162Z`, { fill: ctx.shade(ctx.color, -0.22) });
    },
    "torso-outer": (ctx) => {
      const { nw, hem } = ctx.body.torso;
      const c = ctx.color;
      const string = "#f3ede1";
      return [
        path(torsoPath(ctx.body.torso), { fill: c }),
        ...knitShading(ctx, "hood"),
        line(`M${200 - nw - 9},134 Q200,164 ${200 + nw + 9},134`, ctx.shade(c, -0.14), 9),
        line("M194,152 L192,196", string, 2),
        line("M206,152 L208,196", string, 2),
        el("circle", { cx: 192, cy: 198, r: 2.4, fill: string }),
        el("circle", { cx: 208, cy: 198, r: 2.4, fill: string }),
        path(`M168,${hem - 62} L232,${hem - 62} L242,${hem - 18} L158,${hem - 18}Z`, { fill: ctx.shade(c, -0.08) }),
        line(`M168,${hem - 62} L158,${hem - 18} M232,${hem - 62} L242,${hem - 18}`, ctx.shade(c, -0.28), 1.4),
      ];
    },
  },
};

export const knitTops = [sweater, cardigan, hoodie];
