import { useState } from "react";
import type { CharacterSpec } from "@figurine/core";
import { generateCharacter } from "@figurine/parts";
import { Character } from "@figurine/react";
import { newsAnchorFemale, newsAnchorMale, partsOf } from "../lib/figures";

const describe = (spec: CharacterSpec) =>
  `${spec.body.type === "female" ? "Kadın" : "Erkek"} figür: ${partsOf(spec).join(", ")}`;

/** Hero stage: the two anchors, or a random pair from generateCharacter(seed). */
export default function FigureStage() {
  const [seed, setSeed] = useState<number | null>(null);
  const pair: CharacterSpec[] =
    seed === null
      ? [newsAnchorFemale, newsAnchorMale]
      : [generateCharacter(seed, { body: "female" }), generateCharacter(seed + 1, { body: "male" })];
  const chips = seed === null ? partsOf(newsAnchorFemale).slice(1, 6) : [`seed ${seed}`, ...partsOf(pair[0]!).slice(0, 3)];

  return (
    <figure className="stage">
      <div className="stage-top">
        <span className="stage-num">01</span>
        <button
          type="button"
          className="pill"
          onClick={() => setSeed(Math.floor(Math.random() * 9000) + 1000)}
          aria-label="Rastgele iki yeni karakter çiz"
        >
          Rastgele <span aria-hidden="true">↻</span>
        </button>
      </div>
      <div className={seed === null ? "stage-figures" : "stage-figures changed"} key={seed ?? "anchors"}>
        {pair.map((spec, i) => (
          <Character key={i} spec={spec} size={210} title={describe(spec)} className="stage-figure" />
        ))}
        <span className="note note-arm" aria-hidden="true">
          kol iskelete bağlı
          <svg viewBox="0 0 60 40"><path d="M4,6 C22,4 40,12 52,32 M44,30 L52,33 L53,24" /></svg>
        </span>
        <span className="note note-shade" aria-hidden="true">
          <svg viewBox="0 0 60 40"><path d="M56,8 C38,6 18,14 8,32 M16,31 L8,33 L8,24" /></svg>
          gölge otomatik
        </span>
      </div>
      <figcaption className="stage-chips">
        {chips.map((c) => (
          <span className="chip" key={c}>{c}</span>
        ))}
      </figcaption>
    </figure>
  );
}
