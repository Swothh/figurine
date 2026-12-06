import { el, mirrorPath, torsoPath, type PartContext, type PartDef, type RenderNode } from "@figurine/core";
import { line, path, sh } from "../util";

/** Jacket body plus its light/shadow, shared by the suit jacket and the blazer. */
function jacketBody(ctx: PartContext): RenderNode[] {
  const { sh: S, wa, hi, hem, nw } = ctx.body.torso;
  const su = ctx.color;
  const dk = ctx.shade(su, -0.2);
  return [
    path(torsoPath(ctx.body.torso), { fill: su }),
    sh(
      el(
        "g",
        { "clip-path": `url(#${ctx.id("jk")})` },
        path(`M${200 + S - 16},140 Q${200 + S + 4},150 ${200 + S + 6},170 L${200 + hi + 10},${hem + 12} L${200 + hi - 24},${hem + 12} Q${200 + wa - 6},220 ${200 + S - 16},140Z`, { fill: dk }),
        line(`M${200 - wa + 4},258 Q${200 - wa + 16},250 ${200 - wa + 30},260`, dk, 1.6),
        line(`M${200 + wa - 30},260 Q${200 + wa - 16},250 ${200 + wa - 4},258`, ctx.shade(su, -0.32), 1.6),
        line(`M${200 - S + 6},154 Q${200 - S + 18},141 ${200 - nw - 6},138`, ctx.shade(su, 0.12), 3),
        path(`M130,${hem - 10} Q200,${hem} 270,${hem - 10} L270,${hem + 20} L130,${hem + 20}Z`, { fill: dk, opacity: 0.45 }),
      ),
    ),
  ];
}

const jacketClip = (ctx: PartContext) => [el("clipPath", { id: ctx.id("jk") }, path(torsoPath(ctx.body.torso)))];

/** Two lapels (left lit, right in shadow) with their edge lines. */
function lapels(ctx: PartContext, lap: string, edge: string): RenderNode[] {
  const su = ctx.color;
  return [
    path(lap, { fill: su }),
    path(mirrorPath(lap), { fill: su }),
    sh(path(lap, { fill: "#fff", opacity: 0.05 })),
    sh(path(mirrorPath(lap), { fill: "#000", opacity: 0.12 })),
    sh(line(edge, ctx.shade(su, -0.38), 1.2, { "stroke-linecap": "butt" })),
    sh(line(mirrorPath(edge), ctx.shade(su, -0.42), 1.2, { "stroke-linecap": "butt" })),
  ];
}

const stitch = (ctx: PartContext) => ctx.shade(ctx.color, -0.38);

const SUIT_LAPEL = "M184,136 L197,230 L183,218 L169,178 L177,168 L165,158 Q169,141 184,136Z";
const BLAZER_LAPEL = "M187,136 L198,216 L187,207 L175,174 L181,165 L172,156 Q175,141 187,136Z";

export const suitJacket: PartDef = {
  id: "suitJacket",
  slot: "top",
  clips: jacketClip,
  layers: {
    torso: jacketBody,
    "torso-outer": (ctx) => [
      ...lapels(ctx, SUIT_LAPEL, "M197,230 L183,218 L169,178"),
      sh(line("M185,138 L196,226", ctx.shade(ctx.color, 0.22), 1, { "stroke-linecap": "butt" })),
      line("M220,190 L246,187", ctx.shade(ctx.color, -0.35), 1.3),
      el("circle", { cx: 200, cy: 246, r: 3, fill: stitch(ctx) }),
      el("circle", { cx: 200, cy: 276, r: 3, fill: stitch(ctx) }),
      line("M200,252 L194,322", stitch(ctx), 1.2),
      line("M160,286 L186,288", ctx.shade(ctx.color, -0.35), 1.3),
      line("M214,288 L240,286", ctx.shade(ctx.color, -0.35), 1.3),
    ],
  },
};

export const blazer: PartDef = {
  id: "blazer",
  slot: "top",
  clips: jacketClip,
  layers: {
    torso: jacketBody,
    "torso-outer": (ctx) => [
      ...lapels(ctx, BLAZER_LAPEL, "M198,216 L187,207 L175,174"),
      sh(line("M188,138 L197,212", ctx.shade(ctx.color, 0.22), 1, { "stroke-linecap": "butt" })),
      el("circle", { cx: 200, cy: 246, r: 3, fill: stitch(ctx) }),
      line(`M200,250 L190,${ctx.body.torso.hem}`, stitch(ctx), 1.2),
    ],
  },
};
