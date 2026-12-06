import { useState, type ReactNode } from "react";
import type { CharacterSpec } from "@figurine/core";
import { generateCharacter } from "@figurine/parts";
import { Character } from "@figurine/react";
import { newsAnchorFemale, newsAnchorMale, partsOf } from "../lib/figures";
import "./FigureStage.css";

const SIZE = 200;
const HEIGHT = (SIZE * 580) / 400;
const describe = (spec: CharacterSpec) =>
  `${spec.body.type === "female" ? "Kadın" : "Erkek"} figür: ${partsOf(spec).join(", ")}`;

const str = (v: string) => (
  <span className="tok-str">
    {/^#[0-9a-f]{6}$/i.test(v) && <i className="swatch" style={{ background: v }} />}"{v}"
  </span>
);
const key = (k: string) => <span className="tok-key">{k}</span>;

/** A short, readable excerpt of the spec, as it would be written in code. */
function specLines(spec: CharacterSpec): ReactNode[] {
  const lines: ReactNode[] = [
    <>{"{"}</>,
    <>  {key("body")}: {"{ "}{key("type")}: {str(spec.body.type)}, {key("skin")}: {str(spec.body.skin)}{" },"}</>,
    <>  {key("hair")}: {"{ "}{key("style")}: {str(spec.hair.style)}, {key("color")}: {str(spec.hair.color)}{" },"}</>,
    <>  {key("outfit")}: [</>,
    ...spec.outfit.map((o) => (
      <>    {"{ "}{key("slot")}: {str(o.slot)}, {key("id")}: {str(o.id)}{" },"}</>
    )),
    <>  ],</>,
  ];
  const held = spec.hands.right ?? spec.hands.left;
  if (held) lines.push(<>  {key("hands")}: {"{ "}{key(spec.hands.right ? "right" : "left")}: {str(held)}{" },"}</>);
  lines.push(<>{"}"}</>);
  return lines;
}

/** Every part the figure is drawn from, with its colour when it has one. */
function partRows(spec: CharacterSpec): { slot: string; id: string; color?: string }[] {
  const rows: { slot: string; id: string; color?: string }[] = [
    { slot: "hair", id: spec.hair.style, color: spec.hair.color },
  ];
  if (spec.face.facialHair && spec.face.facialHair !== "none") rows.push({ slot: "facialHair", id: spec.face.facialHair });
  for (const o of spec.outfit) rows.push({ slot: o.slot, id: o.id, color: o.color });
  for (const a of spec.accessories ?? []) rows.push({ slot: "accessory", id: a.id });
  if (spec.hands.right) rows.push({ slot: "items", id: spec.hands.right });
  if (spec.hands.left) rows.push({ slot: "items", id: spec.hands.left });
  return rows;
}

/**
 * Hero stage: two figures on a head-unit grid between the spec that draws the selected one
 * and the parts it is made of. "Rastgele" swaps in a pair from generateCharacter(seed).
 */
export default function FigureStage() {
  const [seed, setSeed] = useState<number | null>(null);
  const [selected, setSelected] = useState(0);
  const pair: CharacterSpec[] =
    seed === null
      ? [newsAnchorFemale, newsAnchorMale]
      : [generateCharacter(seed, { body: "female" }), generateCharacter(seed + 1, { body: "male" })];
  const spec = pair[selected]!;
  const changeKey = `${seed ?? "p"}-${selected}`;
  const fade = changeKey === "p-0" ? "" : "fade-on-change"; // no fade on first paint

  return (
    <figure className="stage">
      <div className="stage-bar">
        <span className="chip stage-seed">{seed === null ? "presets" : `seed ${seed}`}</span>
        <span className="stage-hint" aria-hidden="true">bir figüre tıkla</span>
        <button
          type="button"
          className="btn btn-secondary btn-sm stage-shuffle"
          onClick={() => setSeed(Math.floor(Math.random() * 9000) + 1000)}
          aria-label="Rastgele iki yeni karakter çiz"
        >
          Rastgele <span aria-hidden="true">↻</span>
        </button>
      </div>

      <div className="stage-body">
        <div className="stage-spec" aria-label="Seçili figürün spec'i">
          <span className="panel-title">spec.ts</span>
          <pre className={`spec-code ${fade}`} key={`s-${changeKey}`}>
            {specLines(spec).map((l, i) => (
              <span className="spec-line" key={i}>{l}{"\n"}</span>
            ))}
          </pre>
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
            {pair.map((s, i) => (
              <button
                key={i}
                type="button"
                className="stage-fig"
                aria-pressed={selected === i}
                aria-label={`${i === 0 ? "Soldaki" : "Sağdaki"} figürün spec'ini göster`}
                onClick={() => setSelected(i)}
              >
                <Character spec={s} size={SIZE} title={describe(s)} />
              </button>
            ))}
          </div>
          <span className="note note-a" aria-hidden="true">
            7 baş boyunda
            <svg viewBox="0 0 60 40"><path d="M4,8 C24,4 42,12 52,32 M44,30 L52,33 L53,24" /></svg>
          </span>
        </div>

        <div className="stage-parts" aria-label="Seçili figürün parçaları">
          <span className="panel-title">parçalar</span>
          <ul className={fade} key={`p-${changeKey}`}>
            {partRows(spec).map((r, i) => (
              <li key={i}>
                <span className="part-slot">{r.slot}</span>
                <span className="part-id">
                  {r.color && <i className="swatch" style={{ background: r.color }} />}
                  {r.id}
                </span>
              </li>
            ))}
          </ul>
          <span className="note note-b" aria-hidden="true">
            <svg viewBox="0 0 60 40"><path d="M56,8 C38,6 18,14 8,32 M16,31 L8,33 L8,24" /></svg>
            gölgeler otomatik
          </span>
        </div>
      </div>
    </figure>
  );
}
