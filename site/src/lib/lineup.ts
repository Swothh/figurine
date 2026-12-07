import { createRng, type CharacterSpec, type Hex, type OutfitItem } from "@figurine/core";
import "./figures"; // registers the default parts

/**
 * Casual looks for the hero line-up, picked from the whole wardrobe. Unlike generateCharacter
 * (office wear only), this mixes knits, tees, crop tops, skirts, joggers and props, with shoes
 * that suit the bottoms. The same seed always gives the same row.
 */

type Rng = () => number;
const pick = <T,>(rng: Rng, list: readonly T[]): T => list[Math.floor(rng() * list.length)]!;
const chance = (rng: Rng, p: number) => rng() < p;

const SKIN: Hex[] = ["#f1cfb0", "#eac09a", "#dba977", "#c68c5c", "#a8754d", "#6b4630"];
const HAIR: Hex[] = ["#1c1410", "#2e211a", "#6b3a22", "#8a5a2b", "#b8452e", "#d9b26a"];
const CLOTH: Hex[] = ["#2b3446", "#3d6b8f", "#2f5d50", "#7a5c8f", "#c8323f", "#b59a6b", "#e9b8c0", "#d9cbb8", "#3a3f4a", "#f3ede1"];
const DENIM: Hex[] = ["#3b5a85", "#2c4466", "#5a7fa8"];

const relaxed: CharacterSpec["pose"] = { armRight: { shoulder: 8, elbow: -10 }, armLeft: { shoulder: -8, elbow: 10 } };
const holding: CharacterSpec["pose"] = { armRight: { shoulder: 12, elbow: -112 }, armLeft: relaxed.armLeft };

const FEMALE_HAIR = ["long", "bob", "bun", "ponytail", "curly", "curlyHalfBun", "pixie"];
const MALE_HAIR = ["side", "short", "quiff", "slickBack", "afro", "buzz"];

function tops(rng: Rng, female: boolean): OutfitItem[] {
  const c = pick(rng, CLOTH);
  const options: (() => OutfitItem[])[] = female
    ? [
        () => [{ slot: "top", id: "blazer", color: c }, { slot: "inner", id: "blouse", color: "#f3ede1" }],
        () => [{ slot: "top", id: "cardigan", color: c }, { slot: "inner", id: "blouse", color: "#f3ede1" }],
        () => [{ slot: "top", id: "ruffleBlouse", color: c }],
        () => [{ slot: "top", id: "cropTop", color: c }],
        () => [{ slot: "top", id: "tshirt", color: c }],
        () => [{ slot: "top", id: "sweater", color: c }],
        () => [{ slot: "top", id: "hoodie", color: c }],
      ]
    : [
        () => [{ slot: "top", id: "suitJacket", color: c }, { slot: "inner", id: "shirt", color: "#f5f5f2" }, { slot: "neckwear", id: "tie", color: pick(rng, CLOTH) }],
        () => [{ slot: "top", id: "sweater", color: c }, { slot: "inner", id: "shirt", color: "#f5f5f2" }],
        () => [{ slot: "top", id: "hoodie", color: c }],
        () => [{ slot: "top", id: "tshirt", color: c }],
        () => [{ slot: "inner", id: "shirt", color: pick(rng, ["#f5f5f2", "#dfe8f2", "#e9e1d2"] as Hex[]) }],
      ];
  return pick(rng, options)();
}

function bottomAndFeet(rng: Rng, female: boolean): OutfitItem[] {
  const options: (() => OutfitItem[])[] = female
    ? [
        () => [{ slot: "bottom", id: "pencilSkirt", color: pick(rng, CLOTH) }, { slot: "feet", id: pick(rng, ["heels", "boots"]) }],
        () => [{ slot: "bottom", id: "aLineSkirt", color: pick(rng, CLOTH) }, { slot: "feet", id: pick(rng, ["heels", "boots", "loafers"]) }],
        () => [{ slot: "bottom", id: "jeans", color: pick(rng, DENIM) }, { slot: "feet", id: pick(rng, ["sneakers", "boots", "loafers"]) }],
        () => [{ slot: "bottom", id: "leggings", color: pick(rng, ["#1f2024", "#2b3446", "#3a3f4a"] as Hex[]) }, { slot: "feet", id: pick(rng, ["sneakers", "boots"]) }],
        () => [{ slot: "bottom", id: "trousers", color: pick(rng, CLOTH) }, { slot: "feet", id: pick(rng, ["heels", "loafers"]) }],
      ]
    : [
        () => [{ slot: "bottom", id: "trousers", color: pick(rng, CLOTH) }, { slot: "feet", id: pick(rng, ["dressShoes", "loafers"]) }],
        () => [{ slot: "bottom", id: "jeans", color: pick(rng, DENIM) }, { slot: "feet", id: pick(rng, ["sneakers", "loafers"]) }],
        () => [{ slot: "bottom", id: "shorts", color: pick(rng, ["#b59a6b", "#3d6b8f", "#2f5d50"] as Hex[]) }, { slot: "feet", id: "sneakers" }],
        () => [{ slot: "bottom", id: "sweatpants", color: pick(rng, ["#3a3f4a", "#8a95a5", "#2b3446"] as Hex[]) }, { slot: "feet", id: "sneakers" }],
      ];
  return pick(rng, options)();
}

/** A suit jacket keeps its trousers and dress shoes; everything else mixes freely. */
function dressed(rng: Rng, female: boolean): OutfitItem[] {
  const top = tops(rng, female);
  const rest = bottomAndFeet(rng, female);
  if (!top.some((o) => o.id === "suitJacket")) return [...top, ...rest];
  const suit = top[0]!.color;
  return [...top, { slot: "bottom", id: "trousers", color: suit }, { slot: "feet", id: pick(rng, ["dressShoes", "loafers"]) }];
}

export function casualLook(seed: number, body: "female" | "male"): CharacterSpec {
  const rng = createRng(seed);
  const female = body === "female";
  const item = chance(rng, 0.55) ? pick(rng, ["coffee", "phone", "book", "umbrella"]) : undefined;
  const glasses = chance(rng, 0.35) ? pick(rng, ["glasses", "roundGlasses", "catEyeGlasses", "sunglasses"]) : undefined;
  const accessories = [
    ...(glasses ? [{ id: glasses }] : []),
    ...(female && chance(rng, 0.4) ? [{ id: "pearlEarrings" }] : []),
  ];
  return {
    body: { type: body, skin: pick(rng, SKIN) },
    face: female
      ? { eyes: "female", mood: "smile", lip: pick(rng, ["#b03a4a", "#a8545a", "#c0606a"] as Hex[]) }
      : { eyes: "male", mood: "smile", facialHair: pick(rng, ["none", "none", "stubble", "mustache", "full"]) },
    hair: { style: pick(rng, female ? FEMALE_HAIR : MALE_HAIR), color: pick(rng, HAIR) },
    outfit: dressed(rng, female),
    accessories,
    hands: item ? { right: item } : {},
    pose: item === "coffee" || item === "phone" ? holding : relaxed,
  };
}

/** A row of seven, alternating bodies, so every shuffle shows a mixed group. */
export function lineup(seed: number): CharacterSpec[] {
  return Array.from({ length: 7 }, (_, i) => casualLook(seed * 31 + i * 7919, i % 2 === 0 ? "female" : "male"));
}
