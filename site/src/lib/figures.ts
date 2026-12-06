import type { CharacterSpec } from "@figurine/core";
import { generateCharacter, newsAnchorFemale, newsAnchorMale, registerDefaultParts } from "@figurine/parts";

registerDefaultParts();

export { newsAnchorFemale, newsAnchorMale };

/** Parts a spec uses, for the chips under a figure. */
export function partsOf(spec: CharacterSpec): string[] {
  const out = [spec.hair.style, ...spec.outfit.map((o) => o.id)];
  if (spec.face.facialHair && spec.face.facialHair !== "none") out.push(spec.face.facialHair);
  for (const a of spec.accessories ?? []) out.push(a.id);
  if (spec.hands.right) out.push(spec.hands.right);
  if (spec.hands.left) out.push(spec.hands.left);
  return [...new Set(out)];
}

const relaxed: CharacterSpec["pose"] = {
  armRight: { shoulder: 8, elbow: -12 },
  armLeft: { shoulder: -8, elbow: 12 },
};

/** Layering demo: the same person dressed in three steps. */
export const dressingSteps: { label: string; spec: CharacterSpec }[] = [
  {
    label: "gövde",
    spec: { ...newsAnchorMale, outfit: [], accessories: [], hands: {}, pose: relaxed },
  },
  {
    label: "+ gömlek, pantolon",
    spec: {
      ...newsAnchorMale,
      outfit: newsAnchorMale.outfit.filter((o) => o.slot !== "top"),
      accessories: [],
      hands: {},
      pose: relaxed,
    },
  },
  { label: "+ ceket", spec: { ...newsAnchorMale, hands: {}, pose: relaxed } },
];

const female = { ...newsAnchorFemale, hands: {}, pose: relaxed };
const male = { ...newsAnchorMale, hands: {}, pose: relaxed };

/** One tile per part: the part named under the tile is the one that changed. */
export const galleryTiles: { part: string; spec: CharacterSpec }[] = [
  { part: "hair/bun", spec: { ...female, hair: { style: "bun", color: "#2e211a" } } },
  { part: "hair/bob", spec: { ...female, hair: { style: "bob", color: "#b8452e" }, body: { type: "female", skin: "#a8754d" } } },
  { part: "facialHair/full", spec: { ...male, face: { ...male.face, facialHair: "full" }, hair: { style: "short", color: "#1c1410" } } },
  { part: "accessory/glasses", spec: { ...male, accessories: [{ id: "glasses" }], body: { type: "male", skin: "#6b4630" } } },
  {
    part: "bottom/trousers",
    spec: {
      ...female,
      outfit: female.outfit.map((o) => (o.slot === "bottom" ? { slot: "bottom", id: "trousers", color: "#2b3446" } : o.slot === "top" ? { ...o, color: "#2b3446" } : o)),
    },
  },
  { part: "top/blazer", spec: { ...female, outfit: female.outfit.map((o) => (o.slot === "top" || o.slot === "bottom" ? { ...o, color: "#2f5d50" } : o)) } },
  { part: "hair/long", spec: { ...female, hair: { style: "long", color: "#d9b26a" }, body: { type: "female", skin: "#f1cfb0" } } },
  {
    part: "items/pen",
    spec: { ...male, hands: { right: "pen" }, pose: { ...newsAnchorMale.pose, armLeft: relaxed.armLeft }, outfit: male.outfit.map((o) => (o.slot === "top" || o.slot === "bottom" ? { ...o, color: "#4b3a2a" } : o)) },
  },
];

/** The same figure in a few arm poses, for the skeleton tile. */
export const poses: { label: string; pose: CharacterSpec["pose"] }[] = [
  { label: "dinlenme", pose: relaxed },
  { label: "sunum", pose: newsAnchorMale.pose },
  { label: "kollar açık", pose: { armRight: { shoulder: 62, elbow: 10 }, armLeft: { shoulder: -62, elbow: -10 } } },
  { label: "el sallama", pose: { armRight: { shoulder: 150, elbow: 28 }, armLeft: { shoulder: -8, elbow: 12 } } },
];

/** Frames for the sprite-sheet strip: one arm swinging. */
export const spriteFrames: CharacterSpec["pose"][] = [0, 30, 60, 90, 120].map((a) => ({
  armRight: { shoulder: a, elbow: -a / 3 },
  armLeft: { shoulder: -8, elbow: 12 },
}));

export const posedMale = male;

/** The little crowd standing on the footer's top edge; the one in the middle waves. */
export const footerCrowd: CharacterSpec[] = [12, 7, 31, 3, 25, 18, 40].map((seed, i) => {
  const spec = generateCharacter(seed, { body: i % 2 ? "male" : "female" });
  return i === 3 ? { ...spec, pose: poses[3]!.pose } : spec;
});
