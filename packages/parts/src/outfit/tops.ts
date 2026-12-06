import { el, torsoPath, type PartContext, type PartDef, type RenderNode } from "@figurine/core";
import { line, path, sh } from "../util";

/**
 * Casual tops with their own sleeve lengths. The arm drawing reads `sleeve` from the part, so a
 * t-shirt leaves the forearm bare and a crop top the whole arm.
 */

const clip = (local: string) => (ctx: PartContext) => [el("clipPath", { id: ctx.id(local) }, path(torsoPath(ctx.body.torso)))];

/** Shadow down the far side of the torso, clipped to it. */
function sideShadow(ctx: PartContext, local: string): RenderNode {
  const { wa, hem } = ctx.body.torso;
  return sh(
    el(
      "g",
      { "clip-path": `url(#${ctx.id(local)})` },
      el("rect", { x: 200 + wa - 12, y: 130, width: 60, height: hem, fill: ctx.shade(ctx.color, -0.16) }),
      line(`M${200 - wa + 8},186 Q${200 - wa + 2},234 ${200 - wa + 8},${hem - 16}`, ctx.shade(ctx.color, 0.12), 3),
    ),
  );
}

export const tshirt: PartDef = {
  id: "tshirt",
  slot: "top",
  sleeve: "short",
  clips: clip("ts"),
  layers: {
    "torso-outer": (ctx) => {
      const { nw, hem } = ctx.body.torso;
      const c = ctx.color;
      return [
        path(torsoPath(ctx.body.torso), { fill: c }),
        sideShadow(ctx, "ts"),
        line(`M${200 - nw - 1},136 Q200,150 ${200 + nw + 1},136`, ctx.shade(c, -0.18), 3.5),
        line(`M${200 - 44},${hem - 6} Q200,${hem + 2} ${200 + 44},${hem - 6}`, ctx.shade(c, -0.12), 1.2, { opacity: 0.7 }),
      ];
    },
  },
};

/** The crop's outline: the torso from the neck down to just under the ribs. */
function cropPath(ctx: PartContext, y: number): string {
  const { nw, sh: S, wa } = ctx.body.torso;
  return (
    `M${200 - nw},136 L${200 + nw},136 Q${200 + S - 4},138 ${200 + S},156 Q${200 + S + 2},176 ${200 + S - 4},200 ` +
    `Q${200 + wa + 5},214 ${200 + wa + 3},${y} Q200,${y + 6} ${200 - wa - 3},${y} ` +
    `Q${200 - wa - 5},214 ${200 - S + 4},200 Q${200 - S - 2},176 ${200 - S},156 Q${200 - S + 4},138 ${200 - nw},136Z`
  );
}

/** Sleeveless and cut above the waist; the midriff shows unless something is worn underneath. */
export const cropTop: PartDef = {
  id: "cropTop",
  slot: "top",
  sleeve: "none",
  clips: clip("ct"),
  layers: {
    torso: (ctx) => {
      if (ctx.spec.outfit.some((o) => o.slot === "inner")) return null;
      const skin = ctx.spec.body.skin;
      return [
        path(torsoPath(ctx.body.torso), { fill: skin }),
        sh(el("rect", { x: 200 + ctx.body.torso.wa - 12, y: 200, width: 60, height: 140, fill: ctx.shade(skin, -0.14), "clip-path": `url(#${ctx.id("ct")})` })),
        el("ellipse", { cx: 200, cy: 268, rx: 1.6, ry: 2.6, fill: ctx.shade(skin, -0.25) }),
      ];
    },
    "torso-outer": (ctx) => {
      const { nw } = ctx.body.torso;
      const c = ctx.color;
      const skin = ctx.spec.body.skin;
      return [
        path(cropPath(ctx, 230), { fill: c }),
        sh(el("rect", { x: 200 + ctx.body.torso.wa - 10, y: 130, width: 60, height: 100, fill: ctx.shade(c, -0.16), "clip-path": `url(#${ctx.id("ct")})` })),
        path(`M${200 - nw - 4},136 Q200,166 ${200 + nw + 4},136Z`, { fill: skin }),
        line(`M${200 - nw - 4},136 Q200,166 ${200 + nw + 4},136`, ctx.shade(c, -0.2), 2),
        line(`M${200 - 40},228 Q200,236 ${200 + 40},228`, ctx.shade(c, -0.18), 1.4),
      ];
    },
  },
};

/** Long-sleeved blouse worn as the top: frilled neckline, buttons and a flared peplum. */
export const ruffleBlouse: PartDef = {
  id: "ruffleBlouse",
  slot: "top",
  clips: clip("rb"),
  layers: {
    "torso-outer": (ctx) => {
      const { nw, wa, hi, hem } = ctx.body.torso;
      const c = ctx.color;
      const d = ctx.shade(c, -0.14);
      const skin = ctx.spec.body.skin;
      const frill = (sx: number) =>
        Array.from({ length: 5 }, (_, i) => el("circle", { cx: 200 + sx * (nw - 1 - i * 2.4), cy: 140 + i * 9, r: 4.4, fill: ctx.shade(c, 0.06), stroke: d, "stroke-width": 0.8 }));
      return [
        path(torsoPath(ctx.body.torso), { fill: c }),
        sideShadow(ctx, "rb"),
        path(`M${200 - nw + 2},136 L200,176 L${200 + nw - 2},136Z`, { fill: skin }),
        ...frill(-1),
        ...frill(1),
        ...[190, 208, 226].map((cy) => el("circle", { cx: 200, cy, r: 1.8, fill: d })),
        path(`M${200 - wa},244 Q200,250 ${200 + wa},244 L${200 + hi + 10},${hem} Q200,${hem + 10} ${200 - hi - 10},${hem}Z`, { fill: ctx.shade(c, -0.04) }),
        line(`M${200 - wa},244 Q200,250 ${200 + wa},244`, d, 3),
        line(`M${200 - 18},252 L${200 - 24},${hem + 2} M${200 + 18},252 L${200 + 24},${hem + 2}`, d, 1, { opacity: 0.7 }),
      ];
    },
  },
};

export const casualTops = [tshirt, cropTop, ruffleBlouse];
