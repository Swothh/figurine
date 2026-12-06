import type { CharacterSpec, Hex } from "@figurine/core";

/** One choice on a wheel: a label, an optional swatch colour, and what it changes. */
export interface Option<T> {
  label: string;
  swatch?: Hex;
  value: T;
}

export type Body = "female" | "male";

export const hairStyles: Option<string>[] = [
  { label: "Uzun", value: "long" },
  { label: "Küt", value: "bob" },
  { label: "Topuz", value: "bun" },
  { label: "Yana tarama", value: "side" },
  { label: "Kısa", value: "short" },
  { label: "Kel", value: "bald" },
];

export const hairColors: Option<Hex>[] = [
  { label: "Siyah", swatch: "#1c1410", value: "#1c1410" },
  { label: "Koyu kahve", swatch: "#2e211a", value: "#2e211a" },
  { label: "Kestane", swatch: "#6b3a22", value: "#6b3a22" },
  { label: "Açık kahve", swatch: "#8a5a2b", value: "#8a5a2b" },
  { label: "Sarı", swatch: "#d9b26a", value: "#d9b26a" },
  { label: "Kızıl", swatch: "#b8452e", value: "#b8452e" },
  { label: "Gri", swatch: "#b9b9b9", value: "#b9b9b9" },
];

export const skins: Option<Hex>[] = [
  { label: "Açık", swatch: "#f1cfb0", value: "#f1cfb0" },
  { label: "Buğday", swatch: "#eac09a", value: "#eac09a" },
  { label: "Esmer", swatch: "#dba977", value: "#dba977" },
  { label: "Koyu", swatch: "#a8754d", value: "#a8754d" },
  { label: "Çok koyu", swatch: "#6b4630", value: "#6b4630" },
];

type Outfit = CharacterSpec["outfit"];
const suit = (color: Hex, shirt: Hex, tie: Hex): Outfit => [
  { slot: "top", id: "suitJacket", color },
  { slot: "inner", id: "shirt", color: shirt },
  { slot: "neckwear", id: "tie", color: tie },
];
const blazer = (color: Hex, blouse: Hex): Outfit => [
  { slot: "top", id: "blazer", color },
  { slot: "inner", id: "blouse", color: blouse },
];

export const tops: Option<Outfit>[] = [
  { label: "Lacivert takım", swatch: "#2b3446", value: suit("#2b3446", "#f5f5f2", "#8c1c2c") },
  { label: "Bordo blazer", swatch: "#a3202f", value: blazer("#a3202f", "#f3ede1") },
  { label: "Siyah takım", swatch: "#1f1f24", value: suit("#1f1f24", "#f5f5f2", "#1f3b6b") },
  { label: "Yeşil blazer", swatch: "#2f5d50", value: blazer("#2f5d50", "#f5f5f2") },
  { label: "Kahve takım", swatch: "#4b3a2a", value: suit("#4b3a2a", "#f3ede1", "#5a4a2a") },
  { label: "Mor blazer", swatch: "#6b4f7a", value: blazer("#6b4f7a", "#efd8d5") },
  { label: "Mavi blazer", swatch: "#1f4e79", value: blazer("#1f4e79", "#d9e6f4") },
  { label: "Gömlek, kravat", swatch: "#d9e6f4", value: [{ slot: "inner", id: "shirt", color: "#d9e6f4" }, { slot: "neckwear", id: "tie", color: "#2f5d50" }] },
];

export const bottoms: Option<{ id: string; color: Hex }>[] = [
  { label: "Lacivert pantolon", swatch: "#2b3446", value: { id: "trousers", color: "#2b3446" } },
  { label: "Bordo etek", swatch: "#a3202f", value: { id: "pencilSkirt", color: "#a3202f" } },
  { label: "Siyah pantolon", swatch: "#1f1f24", value: { id: "trousers", color: "#1f1f24" } },
  { label: "Lacivert etek", swatch: "#2b3446", value: { id: "pencilSkirt", color: "#2b3446" } },
  { label: "Gri pantolon", swatch: "#3a3f4a", value: { id: "trousers", color: "#3a3f4a" } },
  { label: "Yeşil etek", swatch: "#2f5d50", value: { id: "pencilSkirt", color: "#2f5d50" } },
  { label: "Kahve pantolon", swatch: "#4b3a2a", value: { id: "trousers", color: "#4b3a2a" } },
];

export const items: Option<CharacterSpec["hands"]>[] = [
  { label: "Boş eller", value: {} },
  { label: "Mikrofon", value: { right: "microphone" } },
  { label: "Kalem", value: { right: "pen" } },
  { label: "Kartlar", value: { left: "cueCards" } },
  { label: "Mikrofon, kartlar", value: { right: "microphone", left: "cueCards" } },
];

export const moods: Option<string>[] = [
  { label: "Gülümse", value: "smile" },
  { label: "Ciddi", value: "serious" },
  { label: "Konuş", value: "talk" },
];

export interface Look {
  body: Body;
  hair: number;
  hairColor: number;
  skin: number;
  top: number;
  bottom: number;
  item: number;
  mood: number;
  glasses: boolean;
  beard: boolean;
  earrings: boolean;
}

export const startLook: Look = {
  body: "female", hair: 2, hairColor: 1, skin: 1, top: 1, bottom: 1, item: 1, mood: 0,
  glasses: false, beard: false, earrings: true,
};

/** Builds the spec the playground figure is drawn from. */
export function lookToSpec(l: Look): CharacterSpec {
  const male = l.body === "male";
  const bottom = bottoms[l.bottom]!.value;
  const hands = items[l.item]!.value;
  const accessories: NonNullable<CharacterSpec["accessories"]> = [];
  if (l.glasses) accessories.push({ id: "glasses" });
  if (l.earrings && !male) accessories.push({ id: "pearlEarrings" });
  return {
    body: { type: l.body, skin: skins[l.skin]!.value },
    face: {
      eyes: l.body,
      mood: moods[l.mood]!.value,
      ...(male && l.beard ? { facialHair: "full" } : {}),
      ...(!male ? { lip: "#b03a4a" as Hex } : {}),
    },
    hair: { style: hairStyles[l.hair]!.value, color: hairColors[l.hairColor]!.value },
    outfit: [
      ...tops[l.top]!.value,
      { slot: "bottom", id: bottom.id, color: bottom.color },
      { slot: "feet", id: bottom.id === "pencilSkirt" || !male ? "heels" : "dressShoes" },
    ],
    ...(accessories.length ? { accessories } : {}),
    hands,
    pose: {
      armRight: hands.right === "microphone" ? { shoulder: 14, elbow: -150 } : { shoulder: 10, elbow: -10 },
      armLeft: hands.left ? { shoulder: -10, elbow: 32 } : { shoulder: -8, elbow: 12 },
    },
  };
}
