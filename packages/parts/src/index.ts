import { registerPart, type PartDef } from "@figurine/core";
import { bodyBase } from "./body/base";
import { eyeParts } from "./face/eyes";
import { facialHairParts } from "./face/facialHair";
import { mouthParts } from "./face/mouth";
import { bald } from "./hair/bald";
import { hairStyles } from "./hair/styles";
import { accessoryParts } from "./accessories";
import { itemParts } from "./items";
import { dressShoes, heels, pencilSkirt, trousers } from "./outfit/bottoms";
import { blazer, suitJacket } from "./outfit/jackets";
import { blouse, shirt, tie } from "./outfit/shirts";

export const defaultParts: PartDef[] = [bodyBase, ...eyeParts, ...mouthParts, ...facialHairParts, bald, ...hairStyles,
  suitJacket, blazer, shirt, blouse, tie, trousers, pencilSkirt, dressShoes, heels, ...accessoryParts, ...itemParts];

/** Registers the default part set with @figurine/core. Safe to call more than once. */
export function registerDefaultParts(): void {
  for (const part of defaultParts) registerPart(part);
}

export { newsAnchorMale, newsAnchorFemale } from "./presets";
export { generateCharacter } from "./generate";
export type { GenerateOptions } from "./generate";
