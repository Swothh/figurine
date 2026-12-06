import { compose, toSvgString, type CharacterSpec, type Hex, type OutfitItem } from "@figurine/core";
import "./figures"; // registers the default parts

/** Region of the 400×580 frame to show: x, y, width, height. */
type Crop = [number, number, number, number];

export interface CatalogPart {
  slot: string;
  id: string;
  label: string;
  isNew: boolean;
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

const NEW = new Set(["ponytail", "curly", "buzz", "pixie", "sweater", "cardigan", "hoodie", "jeans", "shorts", "aLineSkirt", "sneakers"]);

const part = (slot: string, id: string, label: string, spec: CharacterSpec, crop: Crop): CatalogPart => ({
  slot,
  id,
  label,
  isNew: NEW.has(id),
  svg: (prefix) => cropped(spec, crop, label, `${prefix}-${slot}-${id}`),
});

const HEAD: Crop = [128, 8, 144, 204];
const FACE: Crop = [152, 40, 96, 96];
const TORSO: Crop = [108, 116, 184, 236];
const CHEST: Crop = [118, 112, 164, 176];
const LEGS: Crop = [104, 268, 192, 292];
const FEET: Crop = [130, 486, 140, 84];

const hairColors: Hex[] = ["#2e211a", "#6b3a22", "#1c1410", "#b8452e", "#d9b26a", "#8a5a2b"];

export const categories: Category[] = [
  {
    id: "sac",
    title: "Saç",
    parts: [
      ...([["long", "Uzun"], ["bob", "Küt"], ["bun", "Topuz"], ["ponytail", "At kuyruğu"], ["curly", "Kıvırcık"], ["pixie", "Pixie"]] as const).map(
        ([id, label], i) => part("hair", id, label, female({ hair: { style: id, color: hairColors[i % hairColors.length]! } }), HEAD),
      ),
      ...([["side", "Yana tarama"], ["short", "Kısa"], ["buzz", "Asker tıraşı"], ["bald", "Kel"]] as const).map(([id, label], i) =>
        part("hair", id, label, male({ hair: { style: id, color: hairColors[(i + 2) % hairColors.length]! } }), HEAD),
      ),
    ],
  },
  {
    id: "sakal",
    title: "Sakal ve bıyık",
    parts: ([["stubble", "Kirli sakal"], ["mustache", "Bıyık"], ["full", "Gür sakal"]] as const).map(([id, label]) =>
      part("facialHair", id, label, male({ face: { eyes: "male", mood: "smile", facialHair: id } }), FACE),
    ),
  },
  {
    id: "ust",
    title: "Üst giyim",
    parts: [
      part("top", "suitJacket", "Takım ceketi", wear(male(), { slot: "top", id: "suitJacket", color: "#2b3446" }, { slot: "neckwear", id: "tie", color: "#8c1c2c" }), TORSO),
      part("top", "blazer", "Blazer", wear(female(), { slot: "top", id: "blazer", color: "#a3202f" }), TORSO),
      part("top", "sweater", "Kazak", wear(male(), { slot: "top", id: "sweater", color: "#3d6b8f" }), TORSO),
      part("top", "cardigan", "Hırka", wear(female(), { slot: "top", id: "cardigan", color: "#7a5c8f" }), TORSO),
      part("top", "hoodie", "Kapüşonlu", wear(male({ hair: { style: "buzz", color: "#1c1410" } }), { slot: "top", id: "hoodie", color: "#2f5d50" }), TORSO),
    ],
  },
  {
    id: "ic",
    title: "Gömlek ve kravat",
    parts: [
      part("inner", "shirt", "Gömlek", male(), CHEST),
      part("inner", "blouse", "Bluz", female(), CHEST),
      part("neckwear", "tie", "Kravat", wear(male(), { slot: "neckwear", id: "tie", color: "#1f3b6b" }), CHEST),
    ],
  },
  {
    id: "alt",
    title: "Alt giyim",
    parts: [
      part("bottom", "trousers", "Kumaş pantolon", male(), LEGS),
      part("bottom", "jeans", "Kot", wear(male(), { slot: "bottom", id: "jeans", color: "#3b5a85" }, { slot: "feet", id: "sneakers" }), LEGS),
      part("bottom", "shorts", "Şort", wear(male(), { slot: "bottom", id: "shorts", color: "#b59a6b" }, { slot: "feet", id: "sneakers" }), LEGS),
      part("bottom", "pencilSkirt", "Kalem etek", wear(female(), { slot: "bottom", id: "pencilSkirt", color: "#2b3446" }), LEGS),
      part("bottom", "aLineSkirt", "A kesim etek", wear(female(), { slot: "bottom", id: "aLineSkirt", color: "#c8323f" }), LEGS),
    ],
  },
  {
    id: "ayakkabi",
    title: "Ayakkabı",
    parts: [
      part("feet", "dressShoes", "Klasik ayakkabı", male(), FEET),
      part("feet", "heels", "Topuklu", female(), FEET),
      part("feet", "sneakers", "Spor ayakkabı", wear(male(), { slot: "feet", id: "sneakers" }), FEET),
    ],
  },
  {
    id: "aksesuar",
    title: "Aksesuar",
    parts: [
      part("accessory", "glasses", "Gözlük", male({ accessories: [{ id: "glasses" }] }), FACE),
      part("accessory", "pearlEarrings", "İnci küpe", female({ hair: { style: "bun", color: "#2e211a" }, accessories: [{ id: "pearlEarrings" }] }), FACE),
      part("accessory", "necklace", "Kolye", female({ hair: { style: "bun", color: "#2e211a" }, accessories: [{ id: "necklace" }] }), [150, 96, 100, 100]),
      part("accessory", "pocketSquare", "Mendil", wear(male({ accessories: [{ id: "pocketSquare" }] }), { slot: "top", id: "suitJacket", color: "#2b3446" }), CHEST),
      part("accessory", "bracelet", "Bilezik", wear(female({ accessories: [{ id: "bracelet" }] }), { slot: "top", id: "blazer", color: "#2b3446" }), [196, 262, 104, 104]),
    ],
  },
  {
    id: "esya",
    title: "Eldeki eşya",
    parts: [
      part("items", "microphone", "Mikrofon",
        female({ hands: { right: "microphone" }, pose: { armRight: { shoulder: 14, elbow: -150 }, armLeft: relaxed.armLeft } }), [130, 120, 140, 150]),
      part("items", "pen", "Kalem", male({ hands: { right: "pen" } }), [96, 262, 120, 124]),
      part("items", "cueCards", "Not kartları",
        female({ hands: { left: "cueCards" }, pose: { armRight: relaxed.armRight, armLeft: { shoulder: -10, elbow: 32 } } }), [186, 222, 124, 130]),
    ],
  },
];

export const allParts = categories.flatMap((c) => c.parts);

/** The parts shown before the section is expanded: mostly the newest. */
export const featured = ["curly", "ponytail", "hoodie", "cardigan", "jeans", "aLineSkirt", "sneakers", "glasses"].map(
  (id) => allParts.find((p) => p.id === id)!,
);
