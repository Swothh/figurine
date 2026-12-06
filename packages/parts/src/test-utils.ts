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
