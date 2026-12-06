import type { BodyType } from "./body/bodyTypes";
import type { shade } from "./color";
import { PartNotFoundError } from "./errors";
import type { RenderNode } from "./render/node";
import type { CharacterSpec, Hex, LayerId, OutfitItem } from "./types";

export interface PartContext {
  spec: CharacterSpec;
  body: BodyType;
  /** Prefixes a local id so several characters can share one document. */
  id: (local: string) => string;
  shade: typeof shade;
  /** The colour the spec gives this part (falls back to skin). */
  color: Hex;
  /** The outfit entry that selected this part, when it came from `spec.outfit`. */
  item?: OutfitItem;
}

export type LayerOutput = RenderNode | RenderNode[] | null;

export interface PartDef {
  id: string;
  slot: string;
  layers: Partial<Record<LayerId, (ctx: PartContext) => LayerOutput>>;
  /** clipPath definitions this part references; ids must come from ctx.id(). */
  clips?: (ctx: PartContext) => RenderNode[];
  /** Drawn at the wrist of each arm (shirt cuff, bracelet). Return null to skip a side. */
  cuff?: (ctx: PartContext, side: "left" | "right", wristHalfWidth: number, forearmLength: number) => LayerOutput;
  /** How far a top's sleeves reach: "long" (default) to the wrist, "short" over the upper arm, "none" bare arms. */
  sleeve?: "long" | "short" | "none";
  /** Held items (slot "items"): drawn in the hand frame, origin at the hand centre, +y along the forearm. */
  draw?: (ctx: PartContext) => LayerOutput;
  /** Held item stays vertical however the arm turns. */
  upright?: boolean;
  /** Held item is drawn over the hand instead of under it. */
  overHand?: boolean;
}

const parts = new Map<string, PartDef>();
const key = (slot: string, id: string) => `${slot}/${id}`;

export function registerPart(def: PartDef): void {
  parts.set(key(def.slot, def.id), def);
}

export function getPart(slot: string, id: string): PartDef {
  const part = parts.get(key(slot, id));
  if (!part) throw new PartNotFoundError(slot, id);
  return part;
}

export function hasPart(slot: string, id: string): boolean {
  return parts.has(key(slot, id));
}

export function listParts(slot?: string): PartDef[] {
  return [...parts.values()].filter((p) => slot === undefined || p.slot === slot);
}

/** Removes every registered part. Meant for tests. */
export function clearRegistry(): void {
  parts.clear();
}
