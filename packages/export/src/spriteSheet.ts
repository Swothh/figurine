import { compose, defaultIdPrefix, el, toSvgString, type CharacterSpec, type Pose, type RenderNode } from "@figurine/core";

export interface FrameSize {
  w: number;
  h: number;
}

export interface SpriteSheetLayout {
  width: number;
  height: number;
  cells: { x: number; y: number }[];
}

/** Grid layout for `frames` cells of `frame` size, `columns` per row. */
export function spriteSheetLayout(frames: number, frame: FrameSize, columns: number): SpriteSheetLayout {
  if (!Number.isInteger(columns) || columns < 1) throw new Error(`columns must be a positive integer, got ${columns}`);
  const rows = Math.ceil(frames / columns);
  const cells = Array.from({ length: frames }, (_, i) => ({ x: (i % columns) * frame.w, y: Math.floor(i / columns) * frame.h }));
  return { width: Math.min(frames, columns) * frame.w, height: rows * frame.h, cells };
}

export interface SpriteSheetOptions {
  /** Prefix for clipPath ids; frames get `<prefix>-f<i>`. Defaults to a hash of the spec. */
  idPrefix?: string;
}

/** One SVG holding the character in each pose, laid out as a sprite sheet. */
export function spriteSheetSvg(spec: CharacterSpec, poses: Pose[], frame: FrameSize, columns: number, opts: SpriteSheetOptions = {}): string {
  const layout = spriteSheetLayout(poses.length, frame, columns);
  const base = opts.idPrefix ?? defaultIdPrefix(spec);
  const frames = poses.map((pose, i) => {
    const tree = compose({ ...spec, pose }, { idPrefix: `${base}-f${i}` });
    const cell = layout.cells[i]!;
    return el(
      "svg",
      { x: cell.x, y: cell.y, width: frame.w, height: frame.h, viewBox: tree.attrs.viewBox, "data-frame": i },
      ...(tree.children as RenderNode[]),
    );
  });
  return toSvgString(
    el("svg", { xmlns: "http://www.w3.org/2000/svg", width: layout.width, height: layout.height, viewBox: `0 0 ${layout.width} ${layout.height}` }, ...frames),
  );
}
