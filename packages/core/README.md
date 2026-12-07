<p align="center">
  <img src="https://cdn.jsdelivr.net/npm/@figurine/core/assets/banner.svg" alt="@figurine/core: layered 2D people from one plain object" width="100%">
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@figurine/core"><img alt="npm" src="https://img.shields.io/npm/v/@figurine/core?style=flat-square&color=2b3446&label=npm"></a>
  <img alt="MIT license" src="https://img.shields.io/badge/license-MIT-c8323f?style=flat-square">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-included-3d6b8f?style=flat-square">
</p>

<p align="center">
  <a href="https://figurine.swoth.dev"><b>figurine.swoth.dev</b></a> · <a href="https://github.com/swothh/figurine">GitHub</a>
</p>

A character in figurine is data. One plain object (a `CharacterSpec`) says the body, face, hair, clothes, accessories, what each hand holds and how the arms are posed. `@figurine/core` turns that object into a tree of SVG nodes: it solves the arm skeleton, stacks the layers in the right order, picks each piece from a parts registry and shades it. It has no dependencies and no framework.

Most apps want [`@figurine/parts`](https://www.npmjs.com/package/@figurine/parts) for the drawings and [`@figurine/react`](https://www.npmjs.com/package/@figurine/react) to put them on a page. Use core on its own to render on a server, in a worker, or to draw your own parts.

## Install

```bash
bun add @figurine/core @figurine/parts
# or: npm i @figurine/core @figurine/parts
```

## Draw a person

```ts
import { compose, toSvgString } from "@figurine/core";
import { generateCharacter, registerDefaultParts } from "@figurine/parts";

registerDefaultParts(); // once; @figurine/react does this for you

const svg = toSvgString(compose(generateCharacter(42)));
```

The same spec always gives the same SVG, byte for byte.

## The spec

```ts
import type { CharacterSpec } from "@figurine/core";

const anchor: CharacterSpec = {
  body: { type: "female", skin: "#eac09a" },
  face: { eyes: "female", mood: "smile", lip: "#b03a4a" },
  hair: { style: "long", color: "#6b3a22" },
  outfit: [
    { slot: "top", id: "blazer", color: "#a3202f" },
    { slot: "inner", id: "blouse", color: "#f3ede1" },
    { slot: "bottom", id: "pencilSkirt", color: "#a3202f" },
    { slot: "feet", id: "heels" },
  ],
  accessories: [{ id: "necklace" }, { id: "pearlEarrings" }],
  hands: { right: "microphone", left: "cueCards" },
  pose: {
    armRight: { shoulder: 14, elbow: -150 }, // degrees, clockwise on screen
    armLeft: { shoulder: -10, elbow: 34 },
  },
};
```

<p align="center">
  <img src="https://cdn.jsdelivr.net/npm/@figurine/core/assets/poses.svg" alt="The same character in five poses" width="100%">
</p>

Change `pose` and nothing else: the skeleton bends the arms and every sleeve, cuff and held item follows.

## API

| Export | What it does |
| --- | --- |
| `compose(spec, options?)` | Spec to a `RenderNode` tree. `options.idPrefix` names the clip paths, `options.shading: false` drops the shading. |
| `toSvgString(node)` | A `RenderNode` tree to an SVG string, with escaping. |
| `validateSpec(spec)` | Checks a spec without drawing it. `compose` throws `InvalidSpecError` with the paths of the bad fields. |
| `registerPart(part)`, `getPart`, `hasPart`, `listParts` | The parts registry. An unknown part throws `PartNotFoundError` naming its slot and id. |
| `registerBodyType(body)`, `MALE`, `FEMALE` | Body types, measured in head units (72). |
| `el`, `shadeNode`, `shade` | Helpers for drawing your own parts. |

Clip path ids come from a hash of the spec, so several characters can share one HTML page without clashing.

## Your own parts

A part is a slot, an id and one function per layer. Coordinates live in a frame 400 units wide, centred on x = 200, from the top of the head at y = 40 to the soles at y = 544.

```ts
import { el, registerPart, shadeNode, type PartDef } from "@figurine/core";

const beanie: PartDef = {
  id: "beanie",
  slot: "accessory",
  clips: (ctx) => [el("clipPath", { id: ctx.id("beanie") }, el("path", { d: "M170,72 Q170,30 200,30 Q230,30 230,72Z" }))],
  layers: {
    headwear: (ctx) => [
      el("path", { d: "M170,72 Q170,30 200,30 Q230,30 230,72Z", fill: ctx.color }),
      shadeNode(el("rect", { x: 210, y: 28, width: 24, height: 48, fill: ctx.shade(ctx.color, -0.3), "clip-path": `url(#${ctx.id("beanie")})` })),
    ],
  },
};

registerPart(beanie);
// spec.accessories: [{ id: "beanie", color: "#2e6b4f" }]
```

Use `ctx.body` for measurements instead of fixed numbers, so the part fits every body type, and `ctx.id()` for every clip id.

## The figurine packages

| Package | What it does |
| --- | --- |
| [`@figurine/core`](https://www.npmjs.com/package/@figurine/core) | Spec to SVG: skeleton, body types, layers, the parts registry. No framework. |
| [`@figurine/parts`](https://www.npmjs.com/package/@figurine/parts) | The default wardrobe, two presets and a seeded generator. |
| [`@figurine/react`](https://www.npmjs.com/package/@figurine/react) | `<Character />` for React and Next.js. |
| [`@figurine/export`](https://www.npmjs.com/package/@figurine/export) | Sprite sheets and PNG textures for games. |
| [`@figurine/mcp`](https://www.npmjs.com/package/@figurine/mcp) | An MCP server, so AI assistants can draw people too. |

## License

MIT
