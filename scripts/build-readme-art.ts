// Draws the SVG art for the package READMEs, from the library itself: bun scripts/build-readme-art.ts
// Writes packages/<name>/assets/*.svg. Text is turned into paths, so the files need no fonts.
import { compose, registerPart, type CharacterSpec, type Pose, type RenderNode, toSvgString } from "@figurine/core";
import { spriteSheetSvg } from "@figurine/export";
import { defaultParts, newsAnchorFemale, newsAnchorMale } from "@figurine/parts";
import opentype from "opentype.js";
import { lineup } from "../site/src/lib/lineup";

// Each workspace package may load its own copy of core, so register the parts with the copy compose uses.
for (const part of defaultParts) registerPart(part);

const root = new URL("../", import.meta.url);
const font = opentype.parse(
  await Bun.file(new URL("site/node_modules/@fontsource/capriola/files/capriola-latin-400-normal.woff", root)).arrayBuffer(),
);
const wordmarkSvg = await Bun.file(new URL("assets/logo/wordmark.svg", root)).text();

// Site tokens (site/src/styles/tokens.css).
const C = {
  ink: "#1b2130",
  copy: "#474b57",
  muted: "#666a75",
  navy: "#2b3446",
  cream: "#f3ede1",
  sky: "#e4edf6",
  lavender: "#ece6f5",
  sage: "#e4eee1",
  butter: "#f8efd2",
  accent: "#c8323f",
};

/** Darker shade of a tone for the 4px raised bottom edge, like the site's cards. */
function edge(hex: string, k = 0.86): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = (s: number) => Math.round(((n >> s) & 255) * k).toString(16).padStart(2, "0");
  return `#${ch(16)}${ch(8)}${ch(0)}`;
}

/** Fewer digits: the drawings do not need more than a tenth of a unit. */
const tidy = (svg: string) => svg.replace(/(\d+\.\d)\d+/g, "$1");

const TRACK = -0.03; // --display-tracking for Capriola

function textWidth(s: string, size: number, track = TRACK): number {
  let w = 0;
  const glyphs = font.stringToGlyphs(s);
  glyphs.forEach((g, i) => {
    w += (g.advanceWidth ?? 0) * (size / font.unitsPerEm) + track * size;
    const next = glyphs[i + 1];
    if (next) w += font.getKerningValue(g, next) * (size / font.unitsPerEm);
  });
  return w - track * size;
}

type Anchor = "start" | "middle" | "end";

/** Text as one path, so it looks the same on npm and GitHub without the font. */
function text(s: string, x: number, y: number, size: number, fill: string, anchor: Anchor = "start", track = TRACK): string {
  const w = textWidth(s, size, track);
  let cx = anchor === "start" ? x : anchor === "middle" ? x - w / 2 : x - w;
  let d = "";
  const glyphs = font.stringToGlyphs(s);
  glyphs.forEach((g, i) => {
    d += g.getPath(cx, y, size).toPathData(2);
    cx += (g.advanceWidth ?? 0) * (size / font.unitsPerEm) + track * size;
    const next = glyphs[i + 1];
    if (next) cx += font.getKerningValue(g, next) * (size / font.unitsPerEm);
  });
  return `<path fill="${fill}" d="${d}"/>`;
}

/** The figurine wordmark, `width` wide, top-left at (x, y). */
function wordmark(x: number, y: number, width: number, color = C.navy): string {
  const inner = wordmarkSvg.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "").replace(/#2b3446/g, color);
  return `<svg x="${x}" y="${y}" width="${width}" height="${(width * 125) / 290}" viewBox="0 0 290 125">${inner}</svg>`;
}

/** A composed figure drawn in a box; the frame is 400 × 580 and the feet sit near its bottom. */
function figure(spec: CharacterSpec, id: string, x: number, y: number, h: number): string {
  const tree = compose(spec, { idPrefix: id });
  const w = (h * 400) / 580;
  const inner = (tree.children as RenderNode[]).map(toSvgString).join("");
  return `<svg x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" viewBox="0 0 400 580">${inner}</svg>`;
}

/** Soft contact shadow under a figure standing at (x, floor). */
const shadow = (x: number, floor: number, w: number) =>
  `<ellipse cx="${x}" cy="${floor - 6}" rx="${w}" ry="${w * 0.13}" fill="${C.ink}" fill-opacity="0.08"/>`;

/** A raised card: tone fill with a darker 4px bottom edge, rounded like the site's cards. */
function card(w: number, h: number, tone: string, id: string, glow: { x: number; y: number }): string {
  return `<defs>
<radialGradient id="${id}-glow" cx="${glow.x}" cy="${glow.y}" r="0.62"><stop offset="0" stop-color="#fff" stop-opacity="0.7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<clipPath id="${id}-clip"><rect width="${w}" height="${h - 4}" rx="32"/></clipPath>
</defs>
<rect width="${w}" height="${h}" rx="32" fill="${edge(tone)}"/>
<rect width="${w}" height="${h - 4}" rx="32" fill="${tone}"/>
<rect width="${w}" height="${h - 4}" rx="32" fill="url(#${id}-glow)"/>`;
}

/** Dashed floor line that fades out at both ends. */
function floor(id: string, x1: number, x2: number, y: number): string {
  return `<defs><linearGradient id="${id}" x1="${x1}" x2="${x2}" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C.ink}" stop-opacity="0"/><stop offset="0.2" stop-color="${C.ink}" stop-opacity="0.18"/><stop offset="0.8" stop-color="${C.ink}" stop-opacity="0.18"/><stop offset="1" stop-color="${C.ink}" stop-opacity="0"/></linearGradient></defs>
<line x1="${x1}" x2="${x2}" y1="${y}" y2="${y}" stroke="url(#${id})" stroke-width="1.5" stroke-dasharray="5 6"/>`;
}

/** White pill with a raised bottom edge, like the site's code pills. */
function pill(label: string, x: number, y: number, size = 19): string {
  const w = textWidth(label, size, 0) + 56;
  const h = size + 26;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h + 3}" rx="${(h + 3) / 2}" fill="#1b21302e"/>
<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="#fff" stroke="#1b21301c"/>
${text("$", x + 20, y + h / 2 + size * 0.36, size, C.muted, "start", 0)}
${text(label, x + 40, y + h / 2 + size * 0.36, size, C.ink, "start", 0)}`;
}

const svg = (w: number, h: number, body: string, label: string) =>
  tidy(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")}">${body}</svg>`);

const SCALE = [0.92, 1, 0.96, 0.9];

/** The header for one package: name, tagline and install pill on the left, a small group on the right. */
function banner(pkg: string, tagline: string[], tone: string, people: CharacterSpec[], install = `bun add @figurine/${pkg}`): string {
  const W = 1200, H = 420, FLOOR = 372;
  const xs = [742, 862, 982, 1098];
  const group = people
    .slice(0, 4)
    .map((p, i) => shadow(xs[i]!, FLOOR, 46) + figure(p, `${pkg}-b${i}`, xs[i]!, FLOOR + 8, 320 * SCALE[i]!))
    .join("");
  const lines = tagline.map((l, i) => text(l, 72, 246 + i * 34, 25, C.copy, "start", -0.01)).join("");
  const body = `${card(W, H, tone, `${pkg}-card`, { x: 0.78, y: 0.45 })}
<g clip-path="url(#${pkg}-card-clip)">
${wordmark(66, 54, 132)}
${text(`@figurine/${pkg}`, 72, 196, 66, C.ink)}
${lines}
${pill(install, 72, 246 + tagline.length * 34 + 10)}
${floor(`${pkg}-floor`, 640, 1180, FLOOR)}
${group}
</g>`;
  return svg(W, H, body, `@figurine/${pkg}: ${tagline.join(" ")}`);
}

const relaxed: Pose = { armRight: { shoulder: 8, elbow: -10 }, armLeft: { shoulder: -8, elbow: 10 } };

/** core: one spec, five poses. */
function poses(): string {
  const spec = lineup(11)[1]!;
  const set: [string, Pose][] = [
    ["relaxed", relaxed],
    ["reaching", { armRight: { shoulder: 40, elbow: -40 }, armLeft: relaxed.armLeft }],
    ["holding", { armRight: { shoulder: 12, elbow: -112 }, armLeft: relaxed.armLeft }],
    ["hand on chest", { armRight: { shoulder: 14, elbow: -150 }, armLeft: { shoulder: -10, elbow: 34 } }],
    ["arms out", { armRight: { shoulder: 48, elbow: -8 }, armLeft: { shoulder: -48, elbow: 8 } }],
  ];
  const W = 1200, H = 470, cw = 204, gap = 18;
  const x0 = (W - (set.length * cw + (set.length - 1) * gap)) / 2;
  const cells = set
    .map(([name, pose], i) => {
      const x = x0 + i * (cw + gap);
      return `<rect x="${x}" y="64" width="${cw}" height="340" rx="22" fill="#1b21301f"/>
<rect x="${x}" y="64" width="${cw}" height="336" rx="22" fill="#fff" fill-opacity="0.82"/>
${shadow(x + cw / 2, 372, 40)}${figure({ ...spec, pose }, `core-p${i}`, x + cw / 2, 380, 300)}
${text(name, x + cw / 2, 438, 19, C.copy, "middle", 0)}`;
    })
    .join("");
  const body = `${card(W, H, C.cream, "core-poses", { x: 0.5, y: 0.4 })}
${text("One spec, any pose: the skeleton bends the arms, the clothes follow.", W / 2, 40, 19, C.muted, "middle", 0)}
${cells}`;
  return svg(W, H, body, "The same character in five poses");
}

/** parts: two rows from the whole wardrobe. */
function cast(): string {
  const W = 1200, H = 640;
  const rows = [lineup(23), lineup(58)];
  const step = 150, x0 = (W - step * 6) / 2;
  const body = rows
    .map((row, r) => {
      const y = r === 0 ? 300 : 588;
      return (
        floor(`parts-cast-floor${r}`, 40, W - 40, y) +
        row.map((p, i) => shadow(x0 + i * step, y, 40) + figure(p, `parts-c${r}-${i}`, x0 + i * step, y + 8, 262)).join("")
      );
    })
    .join("");
  return svg(W, H, `${card(W, H, C.sage, "parts-cast", { x: 0.5, y: 0.5 })}${body}`, "Fourteen people dressed from the default wardrobe");
}

/** react: the two presets side by side, with their names. */
function presets(): string {
  const W = 1200, H = 430;
  const body = `${card(W, H, C.sky, "react-presets", { x: 0.5, y: 0.45 })}
${floor("react-presets-floor", 260, 940, 352)}
${shadow(470, 352, 52)}${figure(newsAnchorFemale, "react-pf", 470, 360, 310)}
${shadow(730, 352, 52)}${figure(newsAnchorMale, "react-pm", 730, 360, 320)}
${text("newsAnchorFemale", 470, 400, 20, C.copy, "middle", 0)}
${text("newsAnchorMale", 730, 400, 20, C.copy, "middle", 0)}`;
  return svg(W, H, body, "The two preset characters");
}

/** mcp: a request in a chat bubble, the tool calls it turns into, and the figure that comes back. */
function chat(): string {
  const W = 1200, H = 440, FLOOR = 392;
  const barista: CharacterSpec = {
    body: { type: "female", skin: "#c68c5c" },
    face: { eyes: "female", mood: "smile", lip: "#9a4a52" },
    hair: { style: "curlyHalfBun", color: "#2e211a" },
    outfit: [
      { slot: "top", id: "tshirt", color: "#2f5d50" },
      { slot: "bottom", id: "jeans", color: "#3b5a85" },
      { slot: "feet", id: "sneakers" },
    ],
    accessories: [{ id: "roundGlasses" }],
    hands: { right: "coffee" },
    pose: { armRight: { shoulder: 12, elbow: -112 }, armLeft: { shoulder: -8, elbow: 10 } },
  };
  const bubble = `<rect x="64" y="96" width="420" height="132" rx="26" fill="#1b21301f"/>
<rect x="64" y="96" width="420" height="128" rx="26" fill="#fff"/>
${text("Draw a barista with curly hair,", 92, 146, 24, C.ink, "start", -0.01)}
${text("a green tee and a coffee.", 92, 182, 24, C.ink, "start", -0.01)}
${text("you", 92, 80, 17, C.muted, "start", 0)}`;
  const steps = ["list_parts", "validate_spec", "render_character"];
  const calls = steps
    .map((s, i) => {
      const y = 112 + i * 64;
      return `<rect x="560" y="${y}" width="250" height="46" rx="23" fill="#1b21302e"/>
<rect x="560" y="${y}" width="250" height="43" rx="21.5" fill="#fff" stroke="#1b21301c"/>
${text(`${i + 1}`, 584, y + 28, 17, C.accent, "start", 0)}${text(s, 606, y + 28, 19, C.ink, "start", 0)}`;
    })
    .join("");
  const arrow = (x1: number, x2: number, y: number) =>
    `<path d="M${x1},${y} L${x2},${y} M${x2 - 9},${y - 7} L${x2},${y} L${x2 - 9},${y + 7}" fill="none" stroke="${C.ink}" stroke-opacity="0.35" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const body = `${card(W, H, C.butter, "mcp-chat", { x: 0.8, y: 0.5 })}
${bubble}
${text("the assistant", 560, 92, 17, C.muted, "start", 0)}
${calls}
${arrow(500, 544, 160)}${arrow(826, 900, 261)}
${floor("mcp-chat-floor", 880, 1160, FLOOR)}
${shadow(1020, FLOOR, 50)}${figure(barista, "mcp-chat-f", 1020, FLOOR + 8, 330)}`;
  return svg(W, H, body, "A request in a chat turns into tool calls and a drawn figure");
}

/** export: a real sprite sheet from spriteSheetSvg, on a gridded sheet of paper. */
function sheet(): string {
  const spec = newsAnchorFemale; // the same spec as the README example
  // A wave: the right arm rises over four frames. Keep in step with the example in packages/export/README.md.
  const posesList: Pose[] = [10, 50, 90, 130].map((shoulder) => ({ armRight: { shoulder, elbow: -20 }, armLeft: { shoulder: -8, elbow: 10 } }));
  const fw = 200, fh = 290, cols = 4;
  const sprite = spriteSheetSvg(spec, posesList, { w: fw, h: fh }, cols, { idPrefix: "export-s" });
  const W = 1200, H = 470, sw = fw * cols, sx = (W - sw) / 2, sy = 66;
  const grid = Array.from({ length: cols + 1 }, (_, i) =>
    `<line x1="${sx + i * fw}" x2="${sx + i * fw}" y1="${sy}" y2="${sy + fh}" stroke="${C.ink}" stroke-opacity="0.16" stroke-dasharray="4 5"/>`).join("");
  const labels = posesList.map((_, i) => text(`frame ${i}`, sx + i * fw + fw / 2, sy + fh + 50, 18, C.muted, "middle", 0)).join("");
  const nested = sprite.replace(/^<svg[^>]*>/, `<svg x="${sx}" y="${sy}" width="${sw}" height="${fh}" viewBox="0 0 ${sw} ${fh}">`);
  const body = `${card(W, H, C.lavender, "export-sheet", { x: 0.5, y: 0.45 })}
${text("spriteSheetSvg(spec, poses, { w: 200, h: 290 }, 4)", W / 2, 40, 19, C.muted, "middle", 0)}
<rect x="${sx - 14}" y="${sy - 14}" width="${sw + 28}" height="${fh + 32}" rx="18" fill="#1b21301f"/>
<rect x="${sx - 14}" y="${sy - 14}" width="${sw + 28}" height="${fh + 28}" rx="18" fill="#fff"/>
${grid}
<line x1="${sx}" x2="${sx + sw}" y1="${sy}" y2="${sy}" stroke="${C.ink}" stroke-opacity="0.16" stroke-dasharray="4 5"/>
<line x1="${sx}" x2="${sx + sw}" y1="${sy + fh}" y2="${sy + fh}" stroke="${C.ink}" stroke-opacity="0.16" stroke-dasharray="4 5"/>
${nested}
${labels}`;
  return svg(W, H, body, "A four-frame sprite sheet");
}

const out: Record<string, Record<string, string>> = {
  core: {
    "banner.svg": banner("core", ["Layered 2D people from one plain object.", "Skeleton, parts registry, SVG out."], C.cream, lineup(5).slice(1)),
    "poses.svg": poses(),
  },
  parts: {
    "banner.svg": banner("parts", ["The default wardrobe: hair, faces,", "clothes, shoes and props."], C.sage, lineup(17).slice(2)),
    "cast.svg": cast(),
  },
  react: {
    "banner.svg": banner("react", ["<Character /> for React and Next.js.", "A spec in, inline SVG out."], C.sky, lineup(29)),
    "presets.svg": presets(),
  },
  export: {
    "banner.svg": banner("export", ["Sprite sheets and PNG textures", "for games and design tools."], C.lavender, lineup(37).slice(3)),
    "sprite-sheet.svg": sheet(),
  },
  mcp: {
    "banner.svg": banner("mcp", ["Let AI assistants design, check", "and draw people for you."], C.butter, lineup(47).slice(2), "claude mcp add figurine -- bunx @figurine/mcp"),
    "chat.svg": chat(),
  },
};

for (const [pkg, files] of Object.entries(out)) {
  for (const [name, content] of Object.entries(files)) {
    const path = new URL(`packages/${pkg}/assets/${name}`, root);
    await Bun.write(path, content + "\n");
    console.log(`packages/${pkg}/assets/${name}  ${(content.length / 1024).toFixed(1)} KB`);
  }
}
