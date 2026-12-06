export type Hex = `#${string}`;

export type LayerId =
  | "ground"
  | "hair-back"
  | "legs"
  | "bottom"
  | "shoes"
  | "neck"
  | "torso"
  | "torso-inner"
  | "torso-outer"
  | "arm-left"
  | "ears"
  | "head"
  | "face-skin"
  | "face"
  | "earrings"
  | "hair-front"
  | "headwear"
  | "arm-right";

export interface ArmAngles {
  /** Degrees, SVG rotate direction (clockwise on screen). */
  shoulder: number;
  elbow: number;
}

export interface Pose {
  armRight: ArmAngles;
  armLeft: ArmAngles;
  /** Layers listed here are moved, in this order, to the top of the stack. */
  layerOrder?: LayerId[];
}

export interface OutfitItem {
  slot: string;
  id: string;
  color?: Hex;
  secondary?: Hex;
}

export interface CharacterSpec {
  body: { type: string; skin: Hex };
  face: { eyes: string; mood: string; facialHair?: string; lip?: Hex };
  hair: { style: string; color: Hex };
  outfit: OutfitItem[];
  accessories?: { id: string; color?: Hex }[];
  hands: { right?: string; left?: string };
  pose: Pose;
}
