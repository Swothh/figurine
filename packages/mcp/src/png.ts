import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { initWasm, Resvg } from "@resvg/resvg-wasm";

let ready: Promise<void> | undefined;

/** Loads resvg's WebAssembly once, on the first PNG; SVG-only use never pays for it. */
function load(): Promise<void> {
  ready ??= readFile(createRequire(import.meta.url).resolve("@resvg/resvg-wasm/index_bg.wasm")).then((wasm) => initWasm(wasm));
  return ready;
}

/** Renders an SVG string to PNG bytes, `width` pixels wide; the height follows the SVG's aspect. */
export async function svgToPng(svg: string, width: number): Promise<Uint8Array> {
  await load();
  const resvg = new Resvg(svg, { fitTo: { mode: "width", value: width } });
  const image = resvg.render();
  try {
    return image.asPng();
  } finally {
    image.free();
    resvg.free();
  }
}
