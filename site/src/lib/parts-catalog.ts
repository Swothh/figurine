import { compose, toSvgString, type CharacterSpec, type Hex, type OutfitItem } from "@figurine/core";
import "./figures"; // registers the default parts

/** Region of the 400×580 frame to show: x, y, width, height. */
type Crop = [number, number, number, number];

export interface CatalogPart {
  slot: string;
  id: string;
  label: string;
  isNew: boolean;
  /** Pastel tile tone, a site token name (sky, peach, ...). */
  tone: string;
  /** Builds the cropped SVG; `prefix` keeps clipPath ids unique when a part is drawn twice. */
  svg: (prefix: string) => string;
}

export interface Category {
  id: string;
  title: string;
  parts: CatalogPart[];
}

const relaxed: CharacterSpec["pose"] = { armRight: { shoulder: 8, elbow: -10 }, armLeft: { shoulder: -8, elbow: 10 } };

const female = (over: Partial<CharacterSpec> = {}): CharacterSpec => ({
  body: { type: "female", skin: "#eac09a" },
  face: { eyes: "female", mood: "smile", lip: "#b03a4a" },
  hair: { style: "bob", color: "#2e211a" },
  outfit: [
    { slot: "inner", id: "blouse", color: "#f3ede1" },
    { slot: "bottom", id: "trousers", color: "#3a3f4a" },
    { slot: "feet", id: "heels" },
  ],
  hands: {},
  pose: relaxed,
  ...over,
});

const male = (over: Partial<CharacterSpec> = {}): CharacterSpec => ({
  body: { type: "male", skin: "#dba977" },
  face: { eyes: "male", mood: "smile" },
  hair: { style: "short", color: "#1c1410" },
  outfit: [
    { slot: "inner", id: "shirt", color: "#f5f5f2" },
    { slot: "bottom", id: "trousers", color: "#2b3446" },
    { slot: "feet", id: "dressShoes" },
  ],
  hands: {},
  pose: relaxed,
  ...over,
});

/** Replace one outfit slot (or add it) on a base spec. */
const wear = (spec: CharacterSpec, ...items: OutfitItem[]): CharacterSpec => {
  const slots = new Set(items.map((i) => i.slot));
  return { ...spec, outfit: [...spec.outfit.filter((o) => !slots.has(o.slot)), ...items] };
};

function cropped(spec: CharacterSpec, [x, y, w, h]: Crop, label: string, prefix: string): string {
  return toSvgString(compose(spec, { idPrefix: prefix })).replace(
    'viewBox="0 0 400 580"',
    `viewBox="${x} ${y} ${w} ${h}" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid meet"`,
  );
}

const NEW = new Set(["curly", "curlyHalfBun", "quiff", "afro", "slickBack", "tshirt", "cropTop", "ruffleBlouse", "leggings", "sweatpants", "boots", "loafers", "roundGlasses", "sunglasses", "catEyeGlasses", "coffee", "phone", "book", "umbrella"]);

const part = (slot: string, id: string, label: string, spec: CharacterSpec, crop: Crop): CatalogPart => ({
  slot,
  id,
  label,
  isNew: NEW.has(id),
  tone: "",
  svg: (prefix) => cropped(spec, crop, label, `${prefix}-${slot}-${id}`),
});

const HEAD: Crop = [128, 8, 144, 204];
const FACE: Crop = [152, 40, 96, 96];
const TORSO: Crop = [108, 116, 184, 236];
const CHEST: Crop = [118, 112, 164, 176];
const LEGS: Crop = [104, 268, 192, 292];
const HAND_UP: Crop = [112, 150, 150, 150];
const FEET: Crop = [130, 486, 140, 84];

const hairColors: Hex[] = ["#2e211a", "#6b3a22", "#1c1410", "#b8452e", "#d9b26a", "#8a5a2b"];

export const categories: Category[] = [
  {
    id: "hair",
    title: "Hair",
    parts: [
      ...([["long", "Long"], ["bob", "Bob"], ["bun", "Bun"], ["ponytail", "Ponytail"], ["curly", "Curly"], ["curlyHalfBun", "Curly half bun"], ["pixie", "Pixie"]] as const).map(
        ([id, label], i) => part("hair", id, label, female({ hair: { style: id, color: hairColors[i % hairColors.length]! } }), HEAD),
      ),
      ...([["side", "Side part"], ["short", "Short"], ["quiff", "Quiff"], ["slickBack", "Slicked back"], ["afro", "Afro"], ["buzz", "Buzz cut"], ["bald", "Bald"]] as const).map(([id, label], i) =>
        part("hair", id, label, male({ hair: { style: id, color: hairColors[(i + 2) % hairColors.length]! } }), HEAD),
      ),
    ],
  },
  {
    id: "facial-hair",
    title: "Facial hair",
    parts: ([["stubble", "Stubble"], ["mustache", "Mustache"], ["full", "Full beard"]] as const).map(([id, label]) =>
      part("facialHair", id, label, male({ face: { eyes: "male", mood: "smile", facialHair: id } }), FACE),
    ),
  },
  {
    id: "tops",
    title: "Tops",
    parts: [
      part("top", "suitJacket", "Suit jacket", wear(male(), { slot: "top", id: "suitJacket", color: "#2b3446" }, { slot: "neckwear", id: "tie", color: "#8c1c2c" }), TORSO),
      part("top", "blazer", "Blazer", wear(female(), { slot: "top", id: "blazer", color: "#a3202f" }), TORSO),
      part("top", "sweater", "Sweater", wear(male(), { slot: "top", id: "sweater", color: "#3d6b8f" }), TORSO),
      part("top", "cardigan", "Cardigan", wear(female(), { slot: "top", id: "cardigan", color: "#7a5c8f" }), TORSO),
      part("top", "tshirt", "T-shirt", wear(male({ hair: { style: "quiff", color: "#3a2a1e" } }), { slot: "top", id: "tshirt", color: "#c8323f" }, { slot: "bottom", id: "jeans", color: "#3b5a85" }), TORSO),
      part("top", "cropTop", "Crop top", { ...female({ hair: { style: "ponytail", color: "#6b3a22" } }), outfit: [{ slot: "top", id: "cropTop", color: "#2b3446" }, { slot: "bottom", id: "leggings", color: "#1f2024" }, { slot: "feet", id: "sneakers" }] }, TORSO),
      part("top", "ruffleBlouse", "Ruffle blouse", wear(female(), { slot: "top", id: "ruffleBlouse", color: "#e9b8c0" }), TORSO),
      part("top", "hoodie", "Hoodie", wear(male({ hair: { style: "buzz", color: "#1c1410" } }), { slot: "top", id: "hoodie", color: "#2f5d50" }), TORSO),
    ],
  },
  {
    id: "shirts",
    title: "Shirts and ties",
    parts: [
      part("inner", "shirt", "Shirt", male(), CHEST),
      part("inner", "blouse", "Blouse", female(), CHEST),
      part("neckwear", "tie", "Tie", wear(male(), { slot: "neckwear", id: "tie", color: "#1f3b6b" }), CHEST),
    ],
  },
  {
    id: "bottoms",
    title: "Bottoms",
    parts: [
      part("bottom", "trousers", "Trousers", male(), LEGS),
      part("bottom", "jeans", "Jeans", wear(male(), { slot: "bottom", id: "jeans", color: "#3b5a85" }, { slot: "feet", id: "sneakers" }), LEGS),
      part("bottom", "shorts", "Shorts", wear(male(), { slot: "bottom", id: "shorts", color: "#b59a6b" }, { slot: "feet", id: "sneakers" }), LEGS),
      part("bottom", "sweatpants", "Sweatpants", { ...male(), outfit: [{ slot: "top", id: "tshirt", color: "#8a95a5" }, { slot: "bottom", id: "sweatpants", color: "#3a3f4a" }, { slot: "feet", id: "sneakers" }] }, LEGS),
      part("bottom", "leggings", "Leggings", { ...female(), outfit: [{ slot: "top", id: "sweater", color: "#d9cbb8" }, { slot: "bottom", id: "leggings", color: "#1f2024" }, { slot: "feet", id: "sneakers" }] }, LEGS),
      part("bottom", "pencilSkirt", "Pencil skirt", wear(female(), { slot: "bottom", id: "pencilSkirt", color: "#2b3446" }), LEGS),
      part("bottom", "aLineSkirt", "A-line skirt", wear(female(), { slot: "bottom", id: "aLineSkirt", color: "#c8323f" }), LEGS),
    ],
  },
  {
    id: "shoes",
    title: "Shoes",
    parts: [
      part("feet", "dressShoes", "Dress shoes", male(), FEET),
      part("feet", "heels", "Heels", female(), FEET),
      part("feet", "boots", "Boots", { ...female(), outfit: [{ slot: "inner", id: "blouse", color: "#f3ede1" }, { slot: "bottom", id: "aLineSkirt", color: "#7a5c8f" }, { slot: "feet", id: "boots" }] }, [126, 400, 148, 168]),
      part("feet", "loafers", "Loafers", wear(male(), { slot: "feet", id: "loafers" }), FEET),
      part("feet", "sneakers", "Sneakers", wear(male(), { slot: "feet", id: "sneakers" }), FEET),
    ],
  },
  {
    id: "accessories",
    title: "Accessories",
    parts: [
      part("accessory", "glasses", "Glasses", male({ accessories: [{ id: "glasses" }] }), FACE),
      part("accessory", "roundGlasses", "Round glasses", female({ hair: { style: "bun", color: "#6b3a22" }, accessories: [{ id: "roundGlasses" }] }), FACE),
      part("accessory", "catEyeGlasses", "Cat-eye glasses", female({ hair: { style: "bob", color: "#1c1410" }, accessories: [{ id: "catEyeGlasses" }] }), FACE),
      part("accessory", "sunglasses", "Sunglasses", male({ hair: { style: "slickBack", color: "#1c1410" }, accessories: [{ id: "sunglasses" }] }), FACE),
      part("accessory", "pearlEarrings", "Pearl earrings", female({ hair: { style: "bun", color: "#2e211a" }, accessories: [{ id: "pearlEarrings" }] }), FACE),
      part("accessory", "necklace", "Necklace", female({ hair: { style: "bun", color: "#2e211a" }, accessories: [{ id: "necklace" }] }), [150, 96, 100, 100]),
      part("accessory", "pocketSquare", "Pocket square", wear(male({ accessories: [{ id: "pocketSquare" }] }), { slot: "top", id: "suitJacket", color: "#2b3446" }), CHEST),
      part("accessory", "bracelet", "Bracelet", wear(female({ accessories: [{ id: "bracelet" }] }), { slot: "top", id: "blazer", color: "#2b3446" }), [196, 262, 104, 104]),
    ],
  },
  {
    id: "items",
    title: "Held items",
    parts: [
      part("items", "microphone", "Microphone",
        female({ hands: { right: "microphone" }, pose: { armRight: { shoulder: 14, elbow: -150 }, armLeft: relaxed.armLeft } }), [130, 120, 140, 150]),
      part("items", "pen", "Pen", male({ hands: { right: "pen" } }), [96, 262, 120, 124]),
      part("items", "coffee", "Coffee", female({ hands: { right: "coffee" }, pose: { armRight: { shoulder: 12, elbow: -112 }, armLeft: relaxed.armLeft } }), HAND_UP),
      part("items", "phone", "Phone", male({ hands: { right: "phone" }, pose: { armRight: { shoulder: 12, elbow: -112 }, armLeft: relaxed.armLeft } }), HAND_UP),
      part("items", "book", "Book", female({ hands: { right: "book" } }), [90, 270, 132, 132]),
      part("items", "umbrella", "Umbrella", male({ hands: { right: "umbrella" } }), [70, 300, 150, 260]),
      part("items", "cueCards", "Cue cards",
        female({ hands: { left: "cueCards" }, pose: { armRight: relaxed.armRight, armLeft: { shoulder: -10, elbow: 32 } } }), [186, 222, 124, 130]),
    ],
  },
];

/**
 * Tile tones come from a hash of the part, not its position, so tones do not line up in columns
 * whatever the grid width; a tone equal to the previous tile's is moved on to the next one.
 */
const TONES = ["sky", "peach", "sage", "lavender", "butter", "rose"];
const hash = (text: string) => [...text].reduce((h, ch) => Math.imul(h ^ ch.charCodeAt(0), 0x01000193) >>> 0, 0x811c9dc5);
function assignTones(list: CatalogPart[], salt: string): CatalogPart[] {
  let prev = -1;
  let prev2 = -1;
  return list.map((p) => {
    let t = hash(`${salt}/${p.slot}/${p.id}`) % TONES.length;
    while (t === prev || t === prev2) t = (t + 1) % TONES.length;
    prev2 = prev;
    prev = t;
    return { ...p, tone: TONES[t]! };
  });
}
for (const c of categories) c.parts = assignTones(c.parts, c.id);

export const allParts = categories.flatMap((c) => c.parts);

/** The parts shown before the section is expanded: one of each kind, chosen by hand. */
export const featured = assignTones(
  ["curlyHalfBun", "suitJacket", "blazer", "jeans", "pencilSkirt", "heels", "roundGlasses", "microphone"].map((id) => allParts.find((p) => p.id === id)!),
  "featured",
);
