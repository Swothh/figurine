import { useState } from "react";
import type { CharacterSpec } from "@figurine/core";
import { generateCharacter } from "@figurine/parts";
import { Character } from "@figurine/react";
import { newsAnchorFemale, newsAnchorMale, partsOf } from "../lib/figures";

const SIZE = 230;
const HEIGHT = (SIZE * 580) / 400;
const describe = (spec: CharacterSpec) =>
  `${spec.body.type === "female" ? "Kadın" : "Erkek"} figür: ${partsOf(spec).join(", ")}`;

/** Hero stage on a head-unit grid: the two anchors, or a random pair from generateCharacter(seed). */
export default function FigureStage() {
  const [seed, setSeed] = useState<number | null>(null);
  const pair: CharacterSpec[] =
    seed === null
      ? [newsAnchorFemale, newsAnchorMale]
      : [generateCharacter(seed, { body: "female" }), generateCharacter(seed + 1, { body: "male" })];

  return (
    <figure className="stage">
      <div className="stage-bar">
        <span className="chip">{seed === null ? "presets" : `seed ${seed}`}</span>
        <button
          type="button"
          className="btn btn-secondary btn-sm stage-shuffle"
          onClick={() => setSeed(Math.floor(Math.random() * 9000) + 1000)}
          aria-label="Rastgele iki yeni karakter çiz"
        >
          Rastgele <span aria-hidden="true">↻</span>
        </button>
      </div>
      <div className="stage-canvas" style={{ height: HEIGHT }}>
        <svg className="stage-grid" viewBox="0 0 400 580" preserveAspectRatio="none" aria-hidden="true">
          {Array.from({ length: 8 }, (_, k) => (
            <line key={k} x1="0" x2="400" y1={40 + 72 * k} y2={40 + 72 * k} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <ol className="stage-units" aria-hidden="true">
          {Array.from({ length: 7 }, (_, k) => (
            <li key={k} style={{ top: `${((40 + 72 * k + 36) / 580) * 100}%` }}>{k + 1}</li>
          ))}
        </ol>
        <div className={seed === null ? "stage-figures" : "stage-figures changed"} key={seed ?? "presets"}>
          {pair.map((spec, i) => (
            <Character key={i} spec={spec} size={SIZE} title={describe(spec)} />
          ))}
        </div>
        <span className="note note-a" aria-hidden="true">
          7 baş boyunda
          <svg viewBox="0 0 60 40"><path d="M4,8 C24,4 42,12 52,32 M44,30 L52,33 L53,24" /></svg>
        </span>
        <span className="note note-b" aria-hidden="true">
          <svg viewBox="0 0 60 40"><path d="M56,8 C38,6 18,14 8,32 M16,31 L8,33 L8,24" /></svg>
          gölgeler otomatik
        </span>
      </div>
    </figure>
  );
}
