import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { newsAnchorFemale } from "@figurine/parts";
import { beforeAll, describe, expect, test } from "vitest";
import { createServer } from "./server";

type Content = { type: string; text?: string; data?: string; mimeType?: string };
type Result = { content: Content[]; isError?: boolean };

let client: Client;

beforeAll(async () => {
  const [a, b] = InMemoryTransport.createLinkedPair();
  await createServer().connect(a);
  client = new Client({ name: "test", version: "0" });
  await client.connect(b);
});

const call = async (name: string, args: Record<string, unknown> = {}) => (await client.callTool({ name, arguments: args })) as Result;
const text = (r: Result) => r.content.find((c) => c.type === "text")?.text ?? "";
const json = (r: Result) => JSON.parse(text(r));
const PNG = [0x89, 0x50, 0x4e, 0x47];

test("offers the five tools", async () => {
  const { tools } = await client.listTools();
  expect(tools.map((t) => t.name).sort()).toEqual(["generate_character", "list_parts", "render_character", "sprite_sheet", "validate_spec"]);
});

test("list_parts names every slot with its ids", async () => {
  const parts = json(await call("list_parts"));
  expect(parts.bodyTypes).toEqual(["male", "female"]);
  expect(parts.hair).toContain("afro");
  expect(parts.outfit.top).toContain("blazer");
  expect(parts.outfit.feet).toContain("sneakers");
  expect(parts.accessories).toContain("glasses");
  expect(parts.hands).toContain("coffee");
  expect(parts.face.mood).toEqual(["smile", "serious", "talk"]);
});

test("generate_character gives the same valid spec for the same seed", async () => {
  const a = json(await call("generate_character", { seed: 42 }));
  const b = json(await call("generate_character", { seed: 42 }));
  expect(a).toEqual(b);
  expect(json(await call("validate_spec", { spec: a }))).toEqual({ ok: true });
  expect(json(await call("generate_character", { seed: 7, body: "female" })).body.type).toBe("female");
});

describe("validate_spec", () => {
  test("names a malformed colour by its path", async () => {
    const bad = { ...newsAnchorFemale, hair: { ...newsAnchorFemale.hair, color: "red" } };
    const r = json(await call("validate_spec", { spec: bad }));
    expect(r.ok).toBe(false);
    expect(JSON.stringify(r.errors)).toContain("hair.color");
  });

  test("names a part that does not exist", async () => {
    const bad = { ...newsAnchorFemale, outfit: [...newsAnchorFemale.outfit, { slot: "top", id: "spacesuit" }] };
    const r = json(await call("validate_spec", { spec: bad }));
    expect(r.ok).toBe(false);
    expect(JSON.stringify(r.errors)).toContain("spacesuit");
  });
});

describe("render_character", () => {
  test("returns SVG markup", async () => {
    const r = await call("render_character", { spec: newsAnchorFemale, format: "svg" });
    expect(r.isError).toBeFalsy();
    expect(text(r)).toMatch(/^<svg[^>]*viewBox="0 0 400 580"/);
  });

  test("returns a PNG the model can look at, at the asked width", async () => {
    const r = await call("render_character", { spec: newsAnchorFemale, width: 200 });
    const img = r.content.find((c) => c.type === "image")!;
    expect(img.mimeType).toBe("image/png");
    const bytes = Buffer.from(img.data!, "base64");
    expect([...bytes.subarray(0, 4)]).toEqual(PNG);
    expect(bytes.readUInt32BE(16)).toBe(200); // IHDR width
    expect(bytes.readUInt32BE(20)).toBe(290); // 200 × 580 / 400
  });

  test("writes the file when given a path", async () => {
    const dir = mkdtempSync(join(tmpdir(), "figurine-mcp-"));
    const svgPath = join(dir, "anchor.svg");
    const pngPath = join(dir, "anchor.png");
    await call("render_character", { spec: newsAnchorFemale, format: "svg", outputPath: svgPath });
    await call("render_character", { spec: newsAnchorFemale, outputPath: pngPath });
    expect(readFileSync(svgPath, "utf8")).toMatch(/^<svg/);
    expect([...readFileSync(pngPath).subarray(0, 4)]).toEqual(PNG);
  });

  test("reports a bad spec as a tool error, not a crash", async () => {
    const r = await call("render_character", { spec: { ...newsAnchorFemale, hair: { style: "mohawk", color: "#000000" } } });
    expect(r.isError).toBe(true);
    expect(text(r)).toContain("mohawk");
  });
});

test("sprite_sheet lays out one frame per pose", async () => {
  const poses = [10, 50, 90].map((shoulder) => ({ armRight: { shoulder, elbow: -20 }, armLeft: { shoulder: -8, elbow: 10 } }));
  const r = await call("sprite_sheet", { spec: newsAnchorFemale, poses, frame: { w: 100, h: 145 }, columns: 3, format: "svg" });
  expect(text(r).match(/data-frame=/g)).toHaveLength(3);
  expect(text(r)).toMatch(/^<svg[^>]*width="300" height="145"/);
});

test("serves the presets and the spec guide as resources", async () => {
  const { resources } = await client.listResources();
  expect(resources.map((r) => r.uri).sort()).toEqual(["figurine://guide", "figurine://presets"]);
  const presets = await client.readResource({ uri: "figurine://presets" });
  expect(JSON.parse((presets.contents[0] as { text: string }).text).newsAnchorFemale).toEqual(newsAnchorFemale);
});
