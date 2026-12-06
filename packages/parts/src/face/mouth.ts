import { el, type PartContext, type PartDef, type RenderNode } from "@figurine/core";
import { line, path, sh } from "../util";

const LIP_LINE = "#7a3b2e";

function lips(ctx: PartContext, lip: string): RenderNode[] {
  return [
    path("M191,98 Q195.5,94.5 200,96.5 Q204.5,94.5 209,98 Q200,99.5 191,98Z", { fill: ctx.shade(lip as `#${string}`, -0.12) }),
    path("M191,98 Q200,106.5 209,98 Q200,99.5 191,98Z", { fill: lip }),
    el("ellipse", { cx: 201, cy: 101.5, rx: 3, ry: 1, fill: "#fff", opacity: 0.35 }),
  ];
}

const underLip = (ctx: PartContext) => sh(line("M195,104 Q200,106 205,104", ctx.shade(ctx.spec.body.skin, -0.14), 1.2));

const SHAPES: Record<string, (ctx: PartContext) => RenderNode[]> = {
  smile: (ctx) =>
    ctx.spec.face.lip
      ? lips(ctx, ctx.spec.face.lip)
      : [line("M192,98 Q200,104 208,98", LIP_LINE, 1.8), line("M207.5,97 Q209.2,98 208.6,99.8", LIP_LINE, 1.1), underLip(ctx)],
  serious: (ctx) => (ctx.spec.face.lip ? lips(ctx, ctx.spec.face.lip) : [line("M193,99 Q200,100 207,99", LIP_LINE, 1.8), underLip(ctx)]),
  talk: (ctx) => [
    path("M193,98 Q200,96.5 207,98 Q205.5,105 200,105 Q194.5,105 193,98Z", { fill: "#5e2620", stroke: ctx.spec.face.lip ?? "none", "stroke-width": 1.6 }),
    path("M194.8,98.5 Q200,97.6 205.2,98.5 L204.6,100.2 Q200,99.6 195.4,100.2Z", { fill: "#fff" }),
  ],
};

export const mouthParts: PartDef[] = Object.entries(SHAPES).map(([id, draw]) => ({ id, slot: "mouth", layers: { face: draw } }));
