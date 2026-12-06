import { el, type PartContext, type PartDef } from "@figurine/core";
import { path, sh } from "../util";

const MUSTACHE = "M189,97 Q194,92.5 200,94.5 Q206,92.5 211,97 Q206,100 200,97.8 Q194,100 189,97Z";
const clipHead = (ctx: PartContext) => ({ "clip-path": `url(#${ctx.id("hd")})` });

export const facialHairParts: PartDef[] = [
  { id: "none", slot: "facialHair", layers: {} },
  {
    id: "stubble",
    slot: "facialHair",
    layers: {
      "face-skin": (ctx) =>
        el(
          "g",
          clipHead(ctx),
          path("M174,86 Q176,110 200,116 Q224,110 226,86 Q220,104 208,104 Q200,100 192,104 Q180,104 174,86Z", { fill: ctx.color, opacity: 0.2 }),
          path("M190,96 Q200,92 210,96 L209,98.5 Q200,96 191,98.5Z", { fill: ctx.color, opacity: 0.24 }),
        ),
    },
  },
  { id: "mustache", slot: "facialHair", layers: { face: (ctx) => path(MUSTACHE, { fill: ctx.color }) } },
  {
    id: "full",
    slot: "facialHair",
    layers: {
      "face-skin": (ctx) =>
        el(
          "g",
          clipHead(ctx),
          path("M173,80 Q175,106 186,113 Q200,119 214,113 Q225,106 227,80 Q223,99 213,104 Q200,108 187,104 Q177,99 173,80Z", { fill: ctx.color }),
          sh(path("M213,104 Q223,99 227,80 L228,116 L206,120Z", { fill: "#000", opacity: 0.2 })),
        ),
      face: (ctx) => path(MUSTACHE, { fill: ctx.color }),
    },
  },
];
