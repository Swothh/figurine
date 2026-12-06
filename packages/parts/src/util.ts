import { el, shadeNode, type AttrValue, type RenderNode } from "@figurine/core";

export const sh = shadeNode;

export const path = (d: string, attrs: Record<string, AttrValue | undefined> = {}): RenderNode => el("path", { d, ...attrs });

/** Stroke-only path helper. */
export const line = (d: string, stroke: string, width: number, extra: Record<string, AttrValue> = {}): RenderNode =>
  el("path", { d, stroke, "stroke-width": width, fill: "none", "stroke-linecap": "round", ...extra });
