<p align="center">
  <img src="https://cdn.jsdelivr.net/npm/@figurine/parts/assets/banner.svg" alt="@figurine/parts: the default wardrobe" width="100%">
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@figurine/parts"><img alt="npm" src="https://img.shields.io/npm/v/@figurine/parts?style=flat-square&color=2b3446&label=npm"></a>
  <img alt="MIT license" src="https://img.shields.io/badge/license-MIT-c8323f?style=flat-square">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-included-3d6b8f?style=flat-square">
</p>

<p align="center">
  <a href="https://figurine.swoth.dev"><b>figurine.swoth.dev</b></a> · <a href="https://github.com/swothh/figurine">GitHub</a>
</p>

Everything figurine can draw out of the box: two body types, faces, fourteen hairstyles, a wardrobe of tops, bottoms and shoes, glasses and jewellery, and things to hold. Every piece takes its colour from the spec and is shaded for light from the top left.

<p align="center">
  <img src="https://cdn.jsdelivr.net/npm/@figurine/parts/assets/cast.svg" alt="Fourteen people dressed from the default wardrobe" width="100%">
</p>

## Install

```bash
bun add @figurine/parts
# or: npm i @figurine/parts
```

With [`@figurine/react`](https://www.npmjs.com/package/@figurine/react) the parts register themselves. With [`@figurine/core`](https://www.npmjs.com/package/@figurine/core) alone, register them once:

```ts
import { compose, toSvgString } from "@figurine/core";
import { generateCharacter, registerDefaultParts } from "@figurine/parts";

registerDefaultParts();
const svg = toSvgString(compose(generateCharacter(7)));
```

## What is in the box

| Slot | Ids |
| --- | --- |
| `hair` | bald, side, short, long, bob, bun, ponytail, curly, curlyHalfBun, buzz, pixie, quiff, afro, slickBack |
| `top` | suitJacket, blazer, sweater, cardigan, hoodie, tshirt, cropTop, ruffleBlouse |
| `inner` | shirt, blouse |
| `neckwear` | tie |
| `bottom` | trousers, jeans, shorts, leggings, sweatpants, pencilSkirt, aLineSkirt |
| `feet` | dressShoes, heels, sneakers, boots, loafers |
| accessories | glasses, roundGlasses, sunglasses, catEyeGlasses, pearlEarrings, necklace, bracelet, pocketSquare |
| hands | microphone, cueCards, pen, coffee, phone, book, umbrella |
| face | eyes and brows: male, female · mood: smile, serious, talk · facialHair: none, stubble, mustache, full |

Body types are `male` and `female`. Colours are `#rrggbb`.

## Presets and the generator

| Export | What it gives you |
| --- | --- |
| `newsAnchorFemale`, `newsAnchorMale` | Two finished specs to start from. |
| `generateCharacter(seed, { body? })` | A random office look. The same seed always gives the same person. |
| `defaultParts` | The whole set as an array, to register selectively. |
| `registerDefaultParts()` | Registers all of it. Registering again is harmless. |

```ts
import { generateCharacter } from "@figurine/parts";

const team = Array.from({ length: 12 }, (_, i) => generateCharacter(1000 + i));
```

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
