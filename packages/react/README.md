<p align="center">
  <img src="https://cdn.jsdelivr.net/npm/@figurine/react/assets/banner.svg" alt="@figurine/react: Character for React and Next.js" width="100%">
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@figurine/react"><img alt="npm" src="https://img.shields.io/npm/v/@figurine/react?style=flat-square&color=2b3446&label=npm"></a>
  <img alt="MIT license" src="https://img.shields.io/badge/license-MIT-c8323f?style=flat-square">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-included-3d6b8f?style=flat-square">
</p>

<p align="center">
  <a href="https://figurine.swoth.dev"><b>figurine.swoth.dev</b></a> · <a href="https://github.com/swothh/figurine">GitHub</a>
</p>

One component. Give `<Character />` a spec and it draws the person as inline SVG: crisp at any size, styleable with CSS, readable by screen readers when you give it a title. The default parts come with it and register themselves, so there is nothing to set up.

## Install

```bash
bun add @figurine/react @figurine/parts
# or: npm i @figurine/react @figurine/parts
```

React 19 or later.

## Draw the figure

```tsx
import { Character } from "@figurine/react";
import { newsAnchorFemale } from "@figurine/parts";

export function Studio() {
  return <Character spec={newsAnchorFemale} size={240} title="News anchor" />;
}
```

<p align="center">
  <img src="https://cdn.jsdelivr.net/npm/@figurine/react/assets/presets.svg" alt="The two preset characters" width="100%">
</p>

### Next.js

It works the same in the App Router. `Character` uses no state or effects, so it renders in server components with no `"use client"`. Each environment (server, server rendering, browser) loads the component on its own and registers the parts itself.

## Props

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `spec` | `CharacterSpec` | | The person. See [`@figurine/core`](https://www.npmjs.com/package/@figurine/core) for its shape. |
| `size` | `number` | | Width in px. Height follows the 400 × 580 frame. |
| `shading` | `boolean` | `true` | `false` draws flat colours. |
| `title` | `string` | | Accessible name. Without it the figure is decorative (`aria-hidden`). |
| `className` | `string` | | On the `<svg>`. |

Any number of characters can share a page: each one gets its own clip path ids.

```tsx
import { generateCharacter } from "@figurine/parts";

const crowd = Array.from({ length: 6 }, (_, i) => generateCharacter(i));

export function Crowd() {
  return crowd.map((spec, i) => <Character key={i} spec={spec} size={120} />);
}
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
