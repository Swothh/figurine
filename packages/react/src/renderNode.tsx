import type { RenderNode } from "@figurine/core";
import { createElement, type ReactNode } from "react";

const camel = (name: string) => name.replace(/-([a-z])/g, (_m, c: string) => c.toUpperCase());

/** SVG attribute name -> React prop name (data-*, aria-* and xmlns stay as they are). */
export function propName(name: string): string {
  if (name.startsWith("data-") || name.startsWith("aria-") || name === "xmlns") return name;
  return camel(name);
}

export function renderNode(node: RenderNode | string, key?: number): ReactNode {
  if (typeof node === "string") return node;
  const props: Record<string, unknown> = key === undefined ? {} : { key };
  for (const [k, v] of Object.entries(node.attrs)) props[propName(k)] = v;
  return createElement(node.tag, props, ...node.children.map((c, i) => renderNode(c, i)));
}
