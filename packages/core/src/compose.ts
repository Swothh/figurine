import { armClips, drawArm, sleeveOf, type CuffHook } from "./arm";
import { getBodyType } from "./body/bodyTypes";
import { shade } from "./color";
import { getPart, type LayerOutput, type PartContext, type PartDef } from "./registry";
import { InvalidSpecError } from "./errors";
import { DEFAULT_LAYER_ORDER } from "./layers";
import { el, type RenderNode } from "./render/node";
import { validateSpec } from "./validate";
import type { CharacterSpec, Hex, LayerId, OutfitItem } from "./types";

export { DEFAULT_LAYER_ORDER };

export interface ComposeOptions {
  /** Prefix for clipPath ids. Defaults to a hash of the spec, unique per distinct character. */
  idPrefix?: string;
  /** false drops every shading node. Default true. */
  shading?: boolean;
}

/** Draw order inside a layer: garments worn underneath come first. */
const SLOT_PRIORITY = ["body", "eyes", "brows", "mouth", "facialHair", "hair", "bottom", "feet", "inner", "neckwear", "top", "accessory"];
const priority = (slot: string) => {
  const i = SLOT_PRIORITY.indexOf(slot);
  return i === -1 ? SLOT_PRIORITY.length : i;
};

interface Resolved {
  part: PartDef;
  color: Hex;
  item?: OutfitItem;
}

function resolveParts(spec: CharacterSpec): Resolved[] {
  const skin = spec.body.skin;
  const out: Resolved[] = [
    { part: getPart("body", "base"), color: skin },
    { part: getPart("eyes", spec.face.eyes), color: skin },
    { part: getPart("brows", spec.face.eyes), color: spec.hair.color },
    { part: getPart("mouth", spec.face.mood), color: spec.face.lip ?? skin },
  ];
  if (spec.face.facialHair) out.push({ part: getPart("facialHair", spec.face.facialHair), color: spec.hair.color });
  out.push({ part: getPart("hair", spec.hair.style), color: spec.hair.color });
  for (const item of spec.outfit) out.push({ part: getPart(item.slot, item.id), color: item.color ?? skin, item });
  for (const acc of spec.accessories ?? []) {
    const item: OutfitItem = acc.color ? { slot: "accessory", id: acc.id, color: acc.color } : { slot: "accessory", id: acc.id };
    out.push({ part: getPart("accessory", acc.id), color: acc.color ?? "#d4af37", item });
  }
  return out.map((r, i) => ({ r, i })).sort((a, b) => priority(a.r.part.slot) - priority(b.r.part.slot) || a.i - b.i).map((x) => x.r);
}

const asList = (x: LayerOutput): RenderNode[] => (x == null ? [] : Array.isArray(x) ? x : [x]);

function layerOrder(spec: CharacterSpec): LayerId[] {
  const top = spec.pose.layerOrder ?? [];
  return [...DEFAULT_LAYER_ORDER.filter((l) => !top.includes(l)), ...top];
}

function stripShading(node: RenderNode): RenderNode {
  return {
    ...node,
    children: node.children
      .filter((c) => typeof c === "string" || c.attrs["data-shade"] !== "1")
      .map((c) => (typeof c === "string" ? c : stripShading(c))),
  };
}

function referencedIds(nodes: RenderNode[], into = new Set<string>()): Set<string> {
  for (const n of nodes) {
    for (const v of Object.values(n.attrs)) {
      for (const m of String(v).matchAll(/url\(#([^)]+)\)/g)) if (m[1]) into.add(m[1]);
    }
    referencedIds(n.children.filter((c): c is RenderNode => typeof c !== "string"), into);
  }
  return into;
}

/**
 * Default clipPath id prefix: a short hash of the spec, so different characters on one page
 * never share ids while the same spec always gives the same output.
 */
export function defaultIdPrefix(spec: CharacterSpec): string {
  const text = JSON.stringify(spec);
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return `fig${(h >>> 0).toString(36)}`;
}

/** Turns a character spec into an SVG render tree. */
export function compose(spec: CharacterSpec, opts: ComposeOptions = {}): RenderNode {
  const checked = validateSpec(spec);
  if (!checked.ok) throw new InvalidSpecError(checked.errors);
  const prefix = opts.idPrefix ?? defaultIdPrefix(spec);
  const shading = opts.shading ?? true;
  const body = getBodyType(spec.body.type);
  const base = { spec, body, shade, id: (local: string) => `${prefix}-${local}` };

  const layers = new Map<LayerId, RenderNode[]>(DEFAULT_LAYER_ORDER.map((l) => [l, []]));
  let clips: RenderNode[] = [];
  const cuffs: CuffHook[] = [];
  const sleeve = sleeveOf(spec);

  for (const { part, color, item } of resolveParts(spec)) {
    const ctx: PartContext = item ? { ...base, color, item } : { ...base, color };
    if (part.clips) clips.push(...part.clips(ctx));
    const cuff = part.cuff;
    // A garment's cuff belongs on a long sleeve; on a bare wrist it would float.
    const garment = part.slot === "top" || part.slot === "inner";
    if (cuff && !(garment && sleeve.length !== "long")) cuffs.push((side, w, fl) => cuff(ctx, side, w, fl));
    for (const [layerId, draw] of Object.entries(part.layers) as [LayerId, (c: PartContext) => LayerOutput][]) {
      layers.get(layerId)?.push(...asList(draw(ctx)));
    }
  }

  const armCtx: PartContext = { ...base, color: spec.body.skin };
  clips.push(...armClips(armCtx));
  layers.get("arm-left")?.push(drawArm(armCtx, "left", cuffs));
  layers.get("arm-right")?.push(drawArm(armCtx, "right", cuffs));

  let groups = layerOrder(spec).map((l) => el("g", { "data-layer": l }, ...(layers.get(l) ?? [])));
  if (!shading) {
    groups = groups.map(stripShading);
    const used = referencedIds(groups);
    clips = clips.filter((c) => used.has(String(c.attrs.id)));
  }

  return el(
    "svg",
    { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 400 580" },
    clips.length ? el("defs", {}, ...clips) : null,
    ...groups,
  );
}
