import { writeFile } from "node:fs/promises";
import { extname, resolve } from "node:path";
import { compose, FEMALE, MALE, PartNotFoundError, registerPart, toSvgString, validateSpec, type CharacterSpec, type Pose } from "@figurine/core";
import { spriteSheetLayout, spriteSheetSvg } from "@figurine/export";
import { defaultParts, generateCharacter, newsAnchorFemale, newsAnchorMale } from "@figurine/parts";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
import { GUIDE, INSTRUCTIONS } from "./guide";
import { svgToPng } from "./png";

// Register through this package's own copy of core, so compose always finds the parts.
for (const part of defaultParts) registerPart(part);

const VERSION = "0.1.2";

const ids = (slot: string) => defaultParts.filter((p) => p.slot === slot).map((p) => p.id);

/** Every id a spec may use, grouped the way the spec is written. */
export function partCatalog() {
  return {
    bodyTypes: [MALE.id, FEMALE.id],
    face: { eyes: ids("eyes"), mood: ids("mouth"), facialHair: ids("facialHair") },
    hair: ids("hair"),
    outfit: { top: ids("top"), inner: ids("inner"), neckwear: ids("neckwear"), bottom: ids("bottom"), feet: ids("feet") },
    accessories: ids("accessory"),
    hands: ids("items"),
  };
}

// Input schemas describe the shape for the model; validateSpec does the real checking, so a bad
// value comes back as a readable error with its path instead of a schema rejection.
const hex = z.string().describe("Colour as #rrggbb");
const arm = z.object({ shoulder: z.number(), elbow: z.number() }).describe("Degrees, clockwise on screen");
const pose = z.object({ armRight: arm, armLeft: arm, layerOrder: z.array(z.string()).optional() });
const spec = z
  .object({
    body: z.object({ type: z.string().describe("male or female"), skin: hex }),
    face: z.object({ eyes: z.string(), mood: z.string(), facialHair: z.string().optional(), lip: hex.optional() }),
    hair: z.object({ style: z.string(), color: hex }),
    outfit: z.array(z.object({ slot: z.string(), id: z.string(), color: hex.optional(), secondary: hex.optional() })),
    accessories: z.array(z.object({ id: z.string(), color: hex.optional() })).optional(),
    hands: z.object({ right: z.string().optional(), left: z.string().optional() }),
    pose,
  })
  .describe("A figurine CharacterSpec. See the figurine://guide resource.");
const format = z.enum(["png", "svg", "both"]).default("png").describe("png to look at the result, svg for the markup, or both");
const outputPath = z.string().optional().describe("Also save the file here; .svg saves SVG, .png saves PNG");

type Check = { ok: true; spec: CharacterSpec } | { ok: false; errors: { path: string; message: string }[] };

/** Shape check, then a trial compose to catch ids that are not registered. */
function check(input: unknown): Check {
  const shape = validateSpec(input);
  if (!shape.ok) return shape;
  try {
    compose(shape.spec);
    return shape;
  } catch (e) {
    if (e instanceof PartNotFoundError) return { ok: false, errors: [{ path: e.slot, message: `unknown id "${e.id}" for slot "${e.slot}"; call list_parts` }] };
    throw e;
  }
}

const json = (value: unknown): CallToolResult => ({ content: [{ type: "text", text: JSON.stringify(value, null, 2) }] });
const fail = (errors: unknown): CallToolResult => ({ isError: true, content: [{ type: "text", text: `Invalid spec:\n${JSON.stringify(errors, null, 2)}` }] });

/** Builds the tool result for an SVG: an image to look at, the markup, a saved file, or several. */
async function deliver(svg: string, width: number, fmt: "png" | "svg" | "both", path?: string): Promise<CallToolResult> {
  const content: CallToolResult["content"] = [];
  let png: Uint8Array | undefined;
  const getPng = async () => (png ??= await svgToPng(svg, width));
  if (fmt !== "svg") content.push({ type: "image", data: Buffer.from(await getPng()).toString("base64"), mimeType: "image/png" });
  if (fmt !== "png") content.push({ type: "text", text: svg });
  if (path) {
    const file = resolve(path);
    const asPng = extname(file).toLowerCase() === ".png";
    await writeFile(file, asPng ? await getPng() : svg);
    content.push({ type: "text", text: `Saved ${asPng ? "PNG" : "SVG"} to ${file}` });
  }
  return { content };
}

export function createServer(): McpServer {
  const server = new McpServer({ name: "figurine", version: VERSION }, { instructions: INSTRUCTIONS });

  server.registerTool(
    "list_parts",
    { title: "List parts", description: "Every body type, face, hairstyle, outfit item, accessory and hand item a spec can use.", annotations: { readOnlyHint: true } },
    async () => json(partCatalog()),
  );

  server.registerTool(
    "generate_character",
    {
      title: "Generate a character",
      description: "A random office look as a spec. The same seed always gives the same person; edit the result freely.",
      inputSchema: { seed: z.number().int(), body: z.enum(["male", "female"]).optional() },
      annotations: { readOnlyHint: true },
    },
    async ({ seed, body }) => json(generateCharacter(seed, body ? { body } : {})),
  );

  server.registerTool(
    "validate_spec",
    {
      title: "Validate a spec",
      description: "Checks a spec without drawing it. Returns { ok: true } or the errors with the path of each bad field.",
      inputSchema: { spec },
      annotations: { readOnlyHint: true },
    },
    async ({ spec: input }) => {
      const r = check(input);
      return json(r.ok ? { ok: true } : r);
    },
  );

  server.registerTool(
    "render_character",
    {
      title: "Render a character",
      description: "Draws a spec. PNG comes back as an image you can look at; SVG as markup. Optionally saves the file.",
      inputSchema: {
        spec,
        format,
        width: z.number().int().min(16).max(4000).default(400).describe("PNG width in px; the height follows the 400 × 580 frame"),
        shading: z.boolean().default(true).describe("false draws flat colours"),
        outputPath,
      },
    },
    async ({ spec: input, format: fmt, width, shading, outputPath: path }) => {
      const r = check(input);
      if (!r.ok) return fail(r.errors);
      return deliver(toSvgString(compose(r.spec, { shading })), width, fmt, path);
    },
  );

  server.registerTool(
    "sprite_sheet",
    {
      title: "Sprite sheet",
      description: "Lays the character out in each pose on one sheet, `columns` frames per row, for game engines.",
      inputSchema: {
        spec,
        poses: z.array(pose).min(1).max(64),
        frame: z.object({ w: z.number().int().min(16), h: z.number().int().min(16) }).describe("Frame size in px; 200 × 290 keeps the figure's proportions"),
        columns: z.number().int().min(1),
        format,
        outputPath,
      },
    },
    async ({ spec: input, poses, frame, columns, format: fmt, outputPath: path }) => {
      const r = check(input);
      if (!r.ok) return fail(r.errors);
      const svg = spriteSheetSvg(r.spec, poses as Pose[], frame, columns);
      return deliver(svg, spriteSheetLayout(poses.length, frame, columns).width, fmt, path);
    },
  );

  server.registerResource(
    "presets",
    "figurine://presets",
    { title: "Preset characters", description: "Finished specs to start from.", mimeType: "application/json" },
    async (uri) => ({ contents: [{ uri: uri.href, mimeType: "application/json", text: JSON.stringify({ newsAnchorFemale, newsAnchorMale }, null, 2) }] }),
  );

  server.registerResource(
    "guide",
    "figurine://guide",
    { title: "Spec guide", description: "How to write a CharacterSpec: fields, rules and pose angles.", mimeType: "text/markdown" },
    async (uri) => ({ contents: [{ uri: uri.href, mimeType: "text/markdown", text: GUIDE }] }),
  );

  return server;
}
