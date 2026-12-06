import { compose, type CharacterSpec } from "@figurine/core";
import { useId, useMemo } from "react";
import { renderNode } from "./renderNode";

const FRAME_W = 400;
const FRAME_H = 580;

export interface CharacterProps {
  spec: CharacterSpec;
  /** Rendered width in px; height follows the 400 x 580 frame. */
  size?: number;
  /** false hides all shading. Default true. */
  shading?: boolean;
  /** Accessible name; without it the figure is decorative. */
  title?: string;
  className?: string;
}

export function Character({ spec, size, shading = true, title, className }: CharacterProps) {
  const idPrefix = `fg${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const tree = useMemo(() => compose(spec, { idPrefix, shading }), [spec, idPrefix, shading]);
  const a11y = title ? { role: "img", "aria-label": title } : { "aria-hidden": true };
  const sized = size === undefined ? {} : { width: size, height: Math.round((size * FRAME_H) / FRAME_W) };
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={String(tree.attrs.viewBox)} className={className} {...sized} {...a11y}>
      {title ? <title>{title}</title> : null}
      {tree.children.map((c, i) => renderNode(c, i))}
    </svg>
  );
}
