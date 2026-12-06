import { el, mirrorPath, type PartContext, type PartDef, type RenderNode } from "@figurine/core";
import { line, path, sh } from "../util";

function eye(ctx: PartContext, x: number, look: number, fem: boolean): RenderNode[] {
  const out = x < 200 ? -1 : 1;
  const nodes: RenderNode[] = [];
  if (fem) nodes.push(path(`M${x - 7},75 Q${x},66 ${x + 7},75 Q${x},71 ${x - 7},75Z`, { fill: "#9a6f80", opacity: 0.35 }));
  nodes.push(
    path(`M${x - 7},76 Q${x},70.5 ${x + 7},76 Q${x},80 ${x - 7},76Z`, { fill: "#fbfaf7" }),
    el("circle", { cx: x + look, cy: 75.8, r: 3, fill: fem ? "#5b3d26" : "#4a3424" }),
    el("circle", { cx: x + look, cy: 75.8, r: 1.5, fill: "#120c08" }),
    el("circle", { cx: x + look + 1, cy: 74.7, r: 0.85, fill: "#fff" }),
    line(`M${x - 7.3},76 Q${x},70.2 ${x + 7.3},76`, "#1e130e", fem ? 2.3 : 1.7),
  );
  if (fem) nodes.push(line(`M${x + out * 7},76 L${x + out * 10.5},72.6`, "#1e130e", 1.8));
  nodes.push(sh(line(`M${x - 5.5},79.2 Q${x},81 ${x + 5.5},79.2`, ctx.shade(ctx.spec.body.skin, -0.15), 1)));
  return nodes;
}

const eyes = (id: "male" | "female"): PartDef => ({
  id,
  slot: "eyes",
  layers: { face: (ctx) => [...eye(ctx, 189, 0.6, id === "female"), ...eye(ctx, 211, -0.6, id === "female")] },
});

const BROW = {
  male: "M181,67 Q188,62 197,65 L197,68.5 Q188,66 181,70Z",
  female: "M181,68 Q188,61 197,65 L197,66.6 Q188,64 181,69.6Z",
};

const brows = (id: "male" | "female"): PartDef => ({
  id,
  slot: "brows",
  layers: {
    face: (ctx) => {
      const fill = ctx.shade(ctx.color, -0.1);
      return [path(BROW[id], { fill }), path(mirrorPath(BROW[id]), { fill })];
    },
  },
});

export const eyeParts = [eyes("male"), eyes("female"), brows("male"), brows("female")];
