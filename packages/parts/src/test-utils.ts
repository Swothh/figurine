import type { CharacterSpec, Hex, RenderNode } from "@figurine/core";

interface BaseOptions {
  mood?: string;
  facialHair?: string;
  hair?: string;
  lip?: Hex;
}

/** Minimal valid spec: no outfit, arms hanging. */
export function baseSpec(body: "male" | "female", o: BaseOptions = {}): CharacterSpec {
  return {
    body: { type: body, skin: body === "male" ? "#dba977" : "#eac09a" },
    face: {
      eyes: body,
      mood: o.mood ?? "smile",
      ...(o.facialHair ? { facialHair: o.facialHair } : {}),
      ...(o.lip ? { lip: o.lip } : {}),
    },
    hair: { style: o.hair ?? "bald", color: "#2e211a" },
    outfit: [],
    hands: {},
    pose: { armRight: { shoulder: 8, elbow: 0 }, armLeft: { shoulder: -8, elbow: 0 } },
  };
}

export function layer(svg: RenderNode, id: string): RenderNode {
  const g = svg.children.find((c): c is RenderNode => typeof c !== "string" && c.attrs["data-layer"] === id);
  if (!g) throw new Error(`layer ${id} missing`);
  return g;
}

export function anchorMaleLike(): CharacterSpec {
  return {
    ...baseSpec("male", { hair: "side", facialHair: "stubble" }),
    outfit: [
      { slot: "top", id: "suitJacket", color: "#2b3446" },
      { slot: "inner", id: "shirt", color: "#f5f5f2" },
      { slot: "neckwear", id: "tie", color: "#8c1c2c" },
      { slot: "bottom", id: "trousers", color: "#2b3446" },
      { slot: "feet", id: "dressShoes" },
    ],
    accessories: [{ id: "pocketSquare" }],
  };
}

export function anchorFemaleLike(): CharacterSpec {
  return {
    ...baseSpec("female", { hair: "long", lip: "#b03a4a" }),
    outfit: [
      { slot: "top", id: "blazer", color: "#a3202f" },
      { slot: "inner", id: "blouse", color: "#f3ede1" },
      { slot: "bottom", id: "pencilSkirt", color: "#a3202f" },
      { slot: "feet", id: "heels" },
    ],
    accessories: [{ id: "necklace" }, { id: "pearlEarrings" }, { id: "bracelet" }],
  };
}

export function withOutfit(body: "male" | "female", ...items: CharacterSpec["outfit"]): CharacterSpec {
  return { ...baseSpec(body), outfit: items };
}

type Pt = [number, number];

/** Samples an absolute M/L/Q/Z path (the form our parts use) into points. */
export function samplePath(d: string, steps = 12): Pt[] {
  const tokens = d.match(/[MLQZ]|-?\d+\.?\d*/g) ?? [];
  const pts: Pt[] = [];
  let i = 0;
  let cur: Pt = [0, 0];
  let start: Pt = [0, 0];
  const num = () => Number(tokens[i++]);
  while (i < tokens.length) {
    const cmd = tokens[i++];
    if (cmd === "M") { cur = [num(), num()]; start = cur; pts.push(cur); }
    else if (cmd === "L") { cur = [num(), num()]; pts.push(cur); }
    else if (cmd === "Q") {
      const c: Pt = [num(), num()]; const e: Pt = [num(), num()];
      for (let s = 1; s <= steps; s++) {
        const t = s / steps, u = 1 - t;
        pts.push([u * u * cur[0] + 2 * u * t * c[0] + t * t * e[0], u * u * cur[1] + 2 * u * t * c[1] + t * t * e[1]]);
      }
      cur = e;
    } else if (cmd === "Z") { cur = start; }
  }
  return pts;
}

export function insidePolygon([x, y]: Pt, poly: Pt[]): boolean {
  let inside = false;
  for (let a = 0, b = poly.length - 1; a < poly.length; b = a++) {
    const [xa, ya] = poly[a]!; const [xb, yb] = poly[b]!;
    if ((ya > y) !== (yb > y) && x < ((xb - xa) * (y - ya)) / (yb - ya) + xa) inside = !inside;
  }
  return inside;
}
