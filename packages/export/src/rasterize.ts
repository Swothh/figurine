/**
 * Browser only: renders an SVG string to a PNG blob of the given size.
 * Use with toSvgString(compose(spec)) or spriteSheetSvg(...) to make game textures.
 */
export async function rasterize(svg: string, width: number, height: number): Promise<Blob> {
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
  try {
    const img = new Image(width, height);
    img.decoding = "async";
    img.src = url;
    await img.decode();
    const canvas = new OffscreenCanvas(width, height);
    const g = canvas.getContext("2d");
    if (!g) throw new Error("2D canvas is not available");
    g.drawImage(img, 0, 0, width, height);
    return await canvas.convertToBlob({ type: "image/png" });
  } finally {
    URL.revokeObjectURL(url);
  }
}
