import type { PartDef } from "@figurine/core";
import { line, sh } from "../util";

export const bald: PartDef = {
  id: "bald",
  slot: "hair",
  layers: { "hair-front": () => sh(line("M184,48 Q196,42 208,44", "#fff", 3, { opacity: 0.25 })) },
};
