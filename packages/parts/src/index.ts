import { registerPart, type PartDef } from "@figurine/core";
import { bodyBase } from "./body/base";
import { eyeParts } from "./face/eyes";
import { facialHairParts } from "./face/facialHair";
import { mouthParts } from "./face/mouth";
import { bald } from "./hair/bald";
import { hairStyles } from "./hair/styles";
import { accessoryParts } from "./accessories";
import { itemParts } from "./items";
import { aLineSkirt, boots, dressShoes, heels, jeans, leggings, loafers, pencilSkirt, shorts, sneakers, sweatpants, trousers } from "./outfit/bottoms";
import { casualTops } from "./outfit/tops";
import { knitTops } from "./outfit/knits";
import { blazer, suitJacket } from "./outfit/jackets";
import { blouse, shirt, tie } from "./outfit/shirts";

export const defaultParts: PartDef[] = [bodyBase, ...eyeParts, ...mouthParts, ...facialHairParts, bald, ...hairStyles,
  suitJacket, blazer, ...knitTops, ...casualTops, shirt, blouse, tie, trousers, jeans, shorts, leggings, sweatpants, pencilSkirt, aLineSkirt,
  dressShoes, heels, sneakers, boots, loafers,
  ...accessoryParts, ...itemParts];

/** Registers the default part set with @figurine/core. Safe to call more than once. */
export function registerDefaultParts(): void {
  for (const part of defaultParts) registerPart(part);
}

export { newsAnchorMale, newsAnchorFemale } from "./presets";
export { generateCharacter } from "./generate";
export type { GenerateOptions } from "./generate";
