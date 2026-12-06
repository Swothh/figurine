import { FRAME, HEAD_UNIT } from "@figurine/core";
import { newsAnchorFemale, newsAnchorMale } from "@figurine/parts";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Character } from "../src";

const meta: Meta = { title: "Parçalar/Oranlar" };
export default meta;

const W = 260;
const H = Math.round((W * 580) / 400);
const scale = W / 400;

export const BasBirimi: StoryObj = {
  render: () => (
    <div style={{ position: "relative", display: "flex", gap: 0 }}>
      <Character spec={newsAnchorMale} size={W} title="Erkek" />
      <Character spec={newsAnchorFemale} size={W} title="Kadın" />
      <svg width={2 * W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }} aria-hidden>
        {Array.from({ length: 8 }, (_, i) => {
          const y = (FRAME.top + i * HEAD_UNIT) * scale;
          return (
            <g key={i}>
              <line x1={0} x2={2 * W} y1={y} y2={y} stroke="#888" strokeDasharray="4 6" />
              {i < 7 ? (
                <text x={4} y={y + (HEAD_UNIT * scale) / 2} fontSize={12} fill="#888" fontFamily="sans-serif">
                  {i + 1}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
    </div>
  ),
};
