import type { Pose } from "@figurine/core";
import { compose, toSvgString } from "@figurine/core";
import { rasterize, spriteSheetSvg } from "@figurine/export";
import { newsAnchorFemale } from "@figurine/parts";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

const meta: Meta = { title: "Dışa aktarma/PNG ve sprite sheet" };
export default meta;

const poses: Pose[] = [-150, -120, -90, -60].map((elbow) => ({ armRight: { shoulder: 14, elbow }, armLeft: { shoulder: -10, elbow: 34 } }));

function download(blob: Blob, name: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}

export const SpriteSheet: StoryObj = {
  render: () => {
    const sheet = spriteSheetSvg(newsAnchorFemale, poses, { w: 160, h: 232 }, 4);
    const [status, setStatus] = useState("");
    return (
      <div style={{ font: "13px sans-serif" }}>
        <div dangerouslySetInnerHTML={{ __html: sheet }} />
        <button
          onClick={async () => {
            download(await rasterize(sheet, 640, 232), "sprite-sheet.png");
            setStatus("PNG hazır");
          }}
        >
          Sprite sheet'i PNG olarak indir
        </button>
        <button
          style={{ marginLeft: 8 }}
          onClick={async () => download(await rasterize(toSvgString(compose(newsAnchorFemale)), 400, 580), "karakter.png")}
        >
          Tek kareyi PNG olarak indir
        </button>
        <span style={{ marginLeft: 8 }}>{status}</span>
      </div>
    );
  },
};
