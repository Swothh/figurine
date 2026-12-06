import { registerPart, type PartDef } from "@figurine/core";
import { bodyBase } from "./body/base";
import { eyeParts } from "./face/eyes";
import { facialHairParts } from "./face/facialHair";
import { mouthParts } from "./face/mouth";
import { bald } from "./hair/bald";

export const defaultParts: PartDef[] = [bodyBase, ...eyeParts, ...mouthParts, ...facialHairParts, bald];

/** Registers the default part set with @figurine/core. Safe to call more than once. */
export function registerDefaultParts(): void {
  for (const part of defaultParts) registerPart(part);
}
