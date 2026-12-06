import { el, mirrorPath, torsoPath, type PartContext, type PartDef, type RenderNode } from "@figurine/core";
import { line, path, sh } from "../util";

/**
 * The garment body. Under a jacket only the opening shows; worn alone, it has to cover the
 * whole torso, so it is drawn in the torso layer beneath everything else on the chest.
 */
const clipTorso = (local: string) => (ctx: PartContext) => [el("clipPath", { id: ctx.id(local) }, path(torsoPath(ctx.body.torso)))];

function garmentBody(ctx: PartContext, local: string): RenderNode[] {
  const { wa, hem } = ctx.body.torso;
  const c = ctx.color;
  return [
    path(torsoPath(ctx.body.torso), { fill: c }),
    sh(
      el(
        "g",
        { "clip-path": `url(#${ctx.id(local)})` },
        el("rect", { x: 200 + wa - 12, y: 130, width: 60, height: hem, fill: ctx.shade(c, -0.12) }),
        line(`M${200 - wa + 10},190 Q${200 - wa + 18},240 ${200 - wa + 12},${hem - 10}`, ctx.shade(c, -0.08), 2, { opacity: 0.6 }),
      ),
    ),
  ];
}

const COLLAR = "M185,133 L200,152 L190,165 L177,140Z";

export const shirt: PartDef = {
  id: "shirt",
  slot: "inner",
  clips: clipTorso("sh"),
  layers: {
    torso: (ctx) => garmentBody(ctx, "sh"),
    "torso-inner": (ctx) => {
      const { hem } = ctx.body.torso;
      const seam = ctx.shade(ctx.color, -0.16);
      return [
        path("M184,136 L216,136 L203,232 L197,232Z", { fill: ctx.color }),
        sh(path("M184,136 L216,136 L210,158 Q200,150 190,158Z", { fill: ctx.shade(ctx.color, -0.12) })),
        // Placket and buttons; a tie, when worn, is drawn over them.
        line(`M203,160 L203,${hem}`, seam, 1.2),
        ...[178, 206, 234, 262, 290].filter((y) => y < hem - 8).map((cy) => el("circle", { cx: 200, cy, r: 1.8, fill: seam })),
      ];
    },
    "torso-outer": (ctx) => [
      path(COLLAR, { fill: ctx.color }),
      path(mirrorPath(COLLAR), { fill: ctx.color }),
      sh(path(mirrorPath(COLLAR), { fill: "#000", opacity: 0.08 })),
    ],
  },
  cuff: (ctx, _side, w, fl) => [
    el("rect", { x: -w - 2, y: fl - 5, width: 2 * w + 4, height: 9, rx: 2.5, fill: ctx.color }),
    sh(el("rect", { x: w * 0.3, y: fl - 5, width: w * 0.7 + 2, height: 9, fill: "#000", opacity: 0.08 })),
  ],
};

export const blouse: PartDef = {
  id: "blouse",
  slot: "inner",
  clips: clipTorso("bl"),
  layers: {
    torso: (ctx) => garmentBody(ctx, "bl"),
    "torso-inner": (ctx) => {
      const skin = ctx.spec.body.skin;
      return [
        path("M187,136 L213,136 L204,220 L196,220Z", { fill: ctx.color }),
        sh(path("M200,140 L213,136 L204,220 L200,220Z", { fill: "#000", opacity: 0.06 })),
        path("M191,136 Q200,172 209,136Z", { fill: skin }),
        sh(path("M191,136 Q200,150 209,136Z", { fill: ctx.shade(skin, -0.14) })),
      ];
    },
  },
};

export const tie: PartDef = {
  id: "tie",
  slot: "neckwear",
  layers: {
    "torso-inner": (ctx) => {
      const t = ctx.color;
      const d = ctx.shade(t, -0.2);
      return [
        path("M194,150 L206,150 L205,163 L195,163Z", { fill: t }),
        path("M195,163 L205,163 L211,222 L200,234 L189,222Z", { fill: t }),
        sh(path("M200,163 L205,163 L211,222 L200,234Z", { fill: d })),
        sh(path("M200,150 L206,150 L205,163 L200,163Z", { fill: d })),
        line("M192,180 L208,196 M190,202 L210,220", ctx.shade(t, 0.25), 1.2, { opacity: 0.55, "stroke-linecap": "butt" }),
      ];
    },
  },
};
