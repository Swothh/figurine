<p align="center">
  <img src="https://cdn.jsdelivr.net/npm/@figurine/mcp/assets/banner.svg" alt="@figurine/mcp: let AI assistants design, check and draw people" width="100%">
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@figurine/mcp"><img alt="npm" src="https://img.shields.io/npm/v/@figurine/mcp?style=flat-square&color=2b3446&label=npm"></a>
  <img alt="MIT license" src="https://img.shields.io/badge/license-MIT-c8323f?style=flat-square">
  <img alt="MCP" src="https://img.shields.io/badge/MCP-stdio-3d6b8f?style=flat-square">
</p>

<p align="center">
  <a href="https://figurine.swoth.dev"><b>figurine.swoth.dev</b></a> · <a href="https://github.com/swothh/figurine">GitHub</a>
</p>

A [Model Context Protocol](https://modelcontextprotocol.io) server for figurine. Ask your assistant for a person in plain words; it looks up the parts, writes the spec, checks it, draws it and looks at the result before handing you the SVG or PNG.

<p align="center">
  <img src="https://cdn.jsdelivr.net/npm/@figurine/mcp/assets/chat.svg" alt="A request in a chat turns into tool calls and a drawn figure" width="100%">
</p>

## Add it

Claude Code:

```bash
claude mcp add figurine -- bunx @figurine/mcp
```

Any other client that runs MCP servers over stdio (Claude Desktop, Cursor, VS Code and others):

```json
{
  "mcpServers": {
    "figurine": { "command": "npx", "args": ["-y", "@figurine/mcp"] }
  }
}
```

Node 20 or later, or Bun. Nothing to configure.

## Tools

| Tool | What it does |
| --- | --- |
| `list_parts` | Every body type, face, hairstyle, outfit item, accessory and hand item, so the assistant never invents an id. |
| `generate_character` | A random office look from a seed. The same seed always gives the same person. |
| `validate_spec` | Checks a spec without drawing it and returns each bad field with its path. |
| `render_character` | Draws a spec. PNG comes back as an image the assistant can see, SVG as markup. `outputPath` saves the file. |
| `sprite_sheet` | The character in several poses on one sheet, for game engines. |

## Resources

| URI | |
| --- | --- |
| `figurine://guide` | How to write a spec: fields, rules and a table of pose angles. |
| `figurine://presets` | Two finished characters to start from. |

## Things to ask

- "Draw a team of six for our about page, mixed ages and styles, and save each as an SVG in `public/team`."
- "Make a barista holding a coffee, then a version with her arm raised waving."
- "Give me a four-frame waving sprite sheet of seed 12 as a PNG."

## In your own code

The server is a library too:

```ts
import { createServer } from "@figurine/mcp";

const server = createServer(); // an McpServer; connect it to any transport
```

PNGs are rendered with [resvg](https://github.com/linebender/resvg) compiled to WebAssembly, loaded only the first time a PNG is asked for.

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
