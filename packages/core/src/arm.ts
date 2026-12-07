import { forearmPath, upperArmPath } from "./body/geometry";
import { getPart, hasPart, type LayerOutput, type PartContext } from "./registry";
import { el, shadeNode, type RenderNode } from "./render/node";
import { HAND_CENTRE, solveArm, type Side } from "./skeleton";
import type { CharacterSpec, Hex } from "./types";

const flat = (x: RenderNode | RenderNode[] | null | undefined): RenderNode[] => (x == null ? [] : Array.isArray(x) ? x : [x]);

export type CuffHook = (side: Side, wristHalfWidth: number, forearmLength: number) => LayerOutput;

export interface SleeveInfo {
  color: Hex | null;
  length: "long" | "short" | "none";
}

/**
 * Which garment dresses the arms: the top, unless it is sleeveless, then the inner layer.
 * A sleeveless or missing garment leaves the arm bare.
 */
export function sleeveOf(spec: CharacterSpec): SleeveInfo {
  for (const slot of ["top", "inner"]) {
    const o = spec.outfit.find((x) => x.slot === slot);
    if (!o) continue;
    const length = hasPart(slot, o.id) ? (getPart(slot, o.id).sleeve ?? "long") : "long";
    if (length !== "none") return { color: o.color ?? null, length };
  }
  return { color: null, length: "none" };
}

export function armClips(ctx: PartContext): RenderNode[] {
  const a = ctx.body.arm;
  return (["left", "right"] as const).flatMap((side) => [
    el("clipPath", { id: ctx.id(`arm-${side}-u`) }, el("path", { d: upperArmPath(a) })),
    el("clipPath", { id: ctx.id(`arm-${side}-l`) }, el("circle", { r: a.fw[0] }), el("path", { d: forearmPath(a) })),
  ]);
}

/** A short sleeve: the upper arm's top half, clipped to the arm, with a hem band. */
function shortSleeve(ctx: PartContext, side: Side, color: Hex, dark: Hex): RenderNode[] {
  const a = ctx.body.arm;
  const len = a.ul * 0.46;
  const clip = `url(#${ctx.id(`arm-${side}-u`)})`;
  return [
    el(
      "g",
      { "clip-path": clip },
      el("rect", { x: -a.uw[0] - 3, y: -a.uw[0] - 4, width: 2 * a.uw[0] + 6, height: len + a.uw[0] + 4, fill: color }),
      el("rect", { x: -a.uw[0] - 3, y: len - 4, width: 2 * a.uw[0] + 6, height: 4, fill: ctx.shade(color, -0.12) }),
    ),
    shadeNode(el("rect", { x: a.uw[0] * 0.25, y: -a.uw[0] - 4, width: a.uw[0] * 1.6, height: len + a.uw[0] + 4, fill: dark, "clip-path": clip })),
  ];
}

/** Draws one two-segment arm: sleeve, shading, held item, hand and cuff. */
export function drawArm(ctx: PartContext, side: Side, cuffHooks: CuffHook[] = []): RenderNode {
  const { spec, body, shade } = ctx;
  const a = body.arm;
  const angles = side === "right" ? spec.pose.armRight : spec.pose.armLeft;
  const sol = solveArm(body, side, angles);
  const skin = spec.body.skin;
  const info = sleeveOf(spec);
  const sleeve: Hex = info.length === "none" ? skin : (info.color ?? skin);
  // The upper arm wears the sleeve unless the arms are bare; the forearm only for long sleeves.
  const upperFill: Hex = info.length === "short" ? skin : sleeve;
  const lowerFill: Hex = info.length === "long" ? sleeve : skin;
  const dark = shade(sleeve, -0.2);
  const sg = side === "right" ? -1 : 1;
  const hc = a.fl + a.hl * HAND_CENTRE;

  const hand = [
    el("ellipse", { cy: hc, rx: a.hw / 2, ry: a.hl / 2, fill: skin }),
    el("ellipse", {
      cx: sg * a.hw * 0.42,
      cy: hc - a.hl * 0.15,
      rx: a.hw * 0.2,
      ry: a.hl * 0.26,
      fill: skin,
      transform: `rotate(${-sg * 18} ${sg * a.hw * 0.42} ${hc - a.hl * 0.15})`,
    }),
    shadeNode(
      el("path", {
        d: `M${a.hw * 0.18},${hc - a.hl * 0.36} Q${a.hw * 0.52},${hc} ${a.hw * 0.22},${hc + a.hl * 0.4}`,
        stroke: shade(skin, -0.16),
        "stroke-width": 2.4,
        fill: "none",
        "stroke-linecap": "round",
      }),
    ),
  ];

  const cuff = cuffHooks.flatMap((hook) => flat(hook(side, a.fw[1], a.fl)));

  const itemId = side === "right" ? spec.hands.right : spec.hands.left;
  const itemPart = itemId ? getPart("items", itemId) : undefined;
  const item = itemPart
    ? el(
        "g",
        {
          "data-item": side,
          transform: `translate(0,${hc})${itemPart.upright ? ` rotate(${-sol.handRotation})` : ""}`,
        },
        ...flat(itemPart.draw?.(ctx)),
      )
    : null;
  const handAndItem = itemPart?.overHand ? [...hand, item] : [item, ...hand];

  const forearm = el(
    "g",
    { transform: `translate(0,${a.ul}) rotate(${angles.elbow})` },
    el("circle", { r: a.fw[0], fill: lowerFill }),
    el("path", { d: forearmPath(a), fill: lowerFill }),
    shadeNode(
      el("rect", {
        x: a.fw[0] * 0.2,
        y: -a.fw[0] - 2,
        width: a.fw[0] * 1.6,
        height: a.fl + a.fw[0] + 4,
        fill: shade(lowerFill, -0.2),
        "clip-path": `url(#${ctx.id(`arm-${side}-l`)})`,
      }),
    ),
    ...handAndItem,
    ...cuff,
  );

  return el(
    "g",
    { transform: `translate(${sol.shoulder.x},${sol.shoulder.y}) rotate(${angles.shoulder})`, "data-arm": side },
    el("path", { d: upperArmPath(a), fill: upperFill }),
    shadeNode(
      el("rect", {
        x: a.uw[0] * 0.25,
        y: -a.uw[0] - 4,
        width: a.uw[0] * 1.6,
        height: a.ul + a.uw[0] + 8,
        fill: shade(upperFill, -0.2),
        "clip-path": `url(#${ctx.id(`arm-${side}-u`)})`,
      }),
    ),
    ...(info.length === "short" ? shortSleeve(ctx, side, sleeve, dark) : []),
    forearm,
  );
}
