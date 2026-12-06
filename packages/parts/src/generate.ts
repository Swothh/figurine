import { createRng, type CharacterSpec, type Hex } from "@figurine/core";

const SKIN: Hex[] = ["#f1cfb0", "#eac09a", "#dba977", "#a8754d", "#6b4630"];
const HAIR: Hex[] = ["#1c1410", "#2e211a", "#6b3a22", "#8a5a2b", "#d9b26a", "#b8452e", "#b9b9b9"];
const SUIT: Hex[] = ["#2b3446", "#1f1f24", "#3a3f4a", "#4b3a2a", "#a3202f", "#1f4e79", "#2f5d50", "#6b4f7a"];
const SHIRT: Hex[] = ["#f5f5f2", "#d9e6f4", "#f3ede1", "#efd8d5"];
const TIE: Hex[] = ["#8c1c2c", "#1f3b6b", "#2f5d50", "#5a4a2a", "#7a2e6b"];
const LIP: Hex[] = ["#b03a4a", "#9a4a52", "#c06070", "#8a2a3a"];

export interface GenerateOptions {
  body?: "male" | "female";
}

/** Deterministic random character: the same seed always gives the same spec. */
export function generateCharacter(seed: number, opts: GenerateOptions = {}): CharacterSpec {
  const r = createRng(seed);
  const pick = <T>(xs: readonly T[]): T => xs[Math.floor(r() * xs.length)] as T;
  const chance = (p: number) => r() < p;
  const between = (lo: number, hi: number) => Math.round(lo + r() * (hi - lo));

  const body = opts.body ?? (chance(0.5) ? "male" : "female");
  const male = body === "male";
  const suit = pick(SUIT);

  const outfit: CharacterSpec["outfit"] = [
    { slot: "top", id: male ? "suitJacket" : "blazer", color: suit },
    { slot: "inner", id: male ? "shirt" : "blouse", color: pick(SHIRT) },
  ];
  if (male && chance(0.75)) outfit.push({ slot: "neckwear", id: "tie", color: pick(TIE) });
  outfit.push(
    { slot: "bottom", id: !male && chance(0.5) ? "pencilSkirt" : "trousers", color: chance(0.7) ? suit : pick(SUIT) },
    { slot: "feet", id: male ? "dressShoes" : "heels" },
  );

  const accessories: NonNullable<CharacterSpec["accessories"]> = [];
  if (chance(0.3)) accessories.push({ id: "glasses" });
  if (male && chance(0.4)) accessories.push({ id: "pocketSquare" });
  if (!male && chance(0.6)) accessories.push({ id: "pearlEarrings" });
  if (!male && chance(0.5)) accessories.push({ id: "necklace" });

  const right = pick(["microphone", "pen", undefined] as const);
  const left = pick(["cueCards", undefined] as const);
  const hands: CharacterSpec["hands"] = {};
  if (right) hands.right = right;
  if (left) hands.left = left;

  const facialHair = male ? pick(["none", "stubble", "mustache", "full"]) : undefined;
  const lip = !male && chance(0.6) ? pick(LIP) : undefined;

  return {
    body: { type: body, skin: pick(SKIN) },
    face: {
      eyes: body,
      mood: pick(["smile", "serious", "talk"]),
      ...(facialHair ? { facialHair } : {}),
      ...(lip ? { lip } : {}),
    },
    hair: { style: pick(male ? ["side", "short", "bald"] : ["long", "bob", "bun"]), color: pick(HAIR) },
    outfit,
    ...(accessories.length ? { accessories } : {}),
    hands,
    pose: {
      armRight: right === "microphone" ? { shoulder: 14, elbow: between(-160, -135) } : { shoulder: between(4, 20), elbow: between(-20, 0) },
      armLeft: left ? { shoulder: -10, elbow: between(25, 40) } : { shoulder: between(-20, -4), elbow: between(0, 20) },
    },
  };
}
