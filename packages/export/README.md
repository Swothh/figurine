<p align="center">
  <img src="https://cdn.jsdelivr.net/npm/@figurine/export/assets/banner.svg" alt="@figurine/export: sprite sheets and PNG textures" width="100%">
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@figurine/export"><img alt="npm" src="https://img.shields.io/npm/v/@figurine/export?style=flat-square&color=2b3446&label=npm"></a>
  <img alt="MIT license" src="https://img.shields.io/badge/license-MIT-c8323f?style=flat-square">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-included-3d6b8f?style=flat-square">
</p>

<p align="center">
  <a href="https://figurine.swoth.dev"><b>figurine.swoth.dev</b></a> · <a href="https://github.com/swothh/figurine">GitHub</a>
</p>

Take a figurine character into a game engine or a design tool. Lay out a set of poses as one sprite sheet SVG, then turn any SVG into a PNG in the browser, ready for PixiJS, Phaser or a canvas.

## Install

```bash
bun add @figurine/export @figurine/parts
# or: npm i @figurine/export @figurine/parts
```

## A sprite sheet

```ts
import type { Pose } from "@figurine/core";
import { rasterize, spriteSheetSvg } from "@figurine/export";
import { newsAnchorFemale, registerDefaultParts } from "@figurine/parts";

registerDefaultParts();

// A wave: the right arm rises over four frames.
const poses: Pose[] = [10, 50, 90, 130].map((shoulder) => ({
  armRight: { shoulder, elbow: -20 },
  armLeft: { shoulder: -8, elbow: 10 },
}));

const svg = spriteSheetSvg(newsAnchorFemale, poses, { w: 200, h: 290 }, 4);
const png = await rasterize(svg, 800, 290); // a Blob, browser only
```

<p align="center">
  <img src="https://cdn.jsdelivr.net/npm/@figurine/export/assets/sprite-sheet.svg" alt="A four-frame sprite sheet" width="100%">
</p>

## API

| Export | What it does |
| --- | --- |
| `spriteSheetSvg(spec, poses, frame, columns, { idPrefix? })` | One SVG with the character in each pose, `columns` frames per row. |
| `spriteSheetLayout(frames, frame, columns)` | The sheet's size and the top-left corner of every frame, for your atlas. |
| `rasterize(svg, width, height)` | An SVG string to a PNG `Blob`. Browser only: it uses `OffscreenCanvas`. |
| `toSvgString(node)` | Re-exported from core, for single frames: `toSvgString(compose(spec))`. |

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
