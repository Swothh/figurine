export type AttrValue = string | number;

/** Framework-neutral SVG element tree. React and string output both read this. */
export interface RenderNode {
  tag: string;
  attrs: Record<string, AttrValue>;
  children: (RenderNode | string)[];
}

export function el(tag: string, attrs: Record<string, AttrValue | undefined> = {}, ...children: (RenderNode | string | null | undefined | false)[]): RenderNode {
  const clean: Record<string, AttrValue> = {};
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined) clean[k] = v;
  return { tag, attrs: clean, children: children.filter((c): c is RenderNode | string => !!c) };
}

/** Marks a node as shading so `shading: false` can drop it. */
export function shadeNode(node: RenderNode): RenderNode {
  return { ...node, attrs: { ...node.attrs, "data-shade": "1" } };
}

export function isRenderNode(x: unknown): x is RenderNode {
  return typeof x === "object" && x !== null && "tag" in x && "attrs" in x;
}
