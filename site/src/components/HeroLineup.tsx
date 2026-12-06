import { useEffect, useMemo, useRef, useState } from "react";
import type { CharacterSpec } from "@figurine/core";
import { Character } from "@figurine/react";
import { lineup } from "../lib/lineup";
import "./HeroLineup.css";

/** Scale per place, centre largest: a shallow arc that reads as a group photo. */
const SCALE = [0.84, 0.9, 0.96, 1, 0.96, 0.9, 0.84];
const FIRST_SEED = 7;

type Row = { slot: string; id: string; color?: string };

function rows(spec: CharacterSpec): Row[] {
  const out: Row[] = [{ slot: "hair", id: spec.hair.style, color: spec.hair.color }];
  if (spec.face.facialHair && spec.face.facialHair !== "none") out.push({ slot: "facialHair", id: spec.face.facialHair });
  for (const o of spec.outfit) out.push({ slot: o.slot, id: o.id, color: o.color });
  for (const a of spec.accessories ?? []) out.push({ slot: "accessory", id: a.id });
  if (spec.hands.right) out.push({ slot: "hands", id: spec.hands.right });
  return out;
}

const label = (spec: CharacterSpec) =>
  `${spec.body.type} figure wearing ${spec.outfit.map((o) => o.id).join(", ")}, ${spec.hair.style} hair`;

/**
 * Hero line-up: seven people dressed from the whole wardrobe. Clicking one lifts it and shows
 * the spec it is drawn from; Shuffle redresses the row with a new seed.
 */
export default function HeroLineup() {
  const [seed, setSeed] = useState(FIRST_SEED);
  const [picked, setPicked] = useState<number | null>(null);
  const specs = useMemo(() => lineup(seed), [seed]);
  const root = useRef<HTMLDivElement>(null);
  const shuffled = seed !== FIRST_SEED;

  // A click outside the row closes the card.
  useEffect(() => {
    const close = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setPicked(null);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  return (
    <div className="lineup" ref={root}>
      <div className="lineup-bar">
        <span className="lineup-seed">
          <code>lineup({seed})</code>
        </span>
        <span className="lineup-hint" aria-hidden="true">
          click anyone
        </span>
        <button
          type="button"
          className="lineup-shuffle"
          onClick={() => {
            setSeed(Math.floor(Math.random() * 9000) + 1000);
            setPicked(null);
          }}
        >
          Shuffle <span aria-hidden="true">↻</span>
        </button>
      </div>

      <ol className="lineup-row" aria-label="Seven generated figures">
        {specs.map((spec, i) => {
          const on = picked === i;
          const side = i < 3 ? "start" : i > 3 ? "end" : "mid";
          return (
            <li key={`${seed}-${i}`} className={`lineup-slot slot-${i}`} data-on={on} style={{ "--i": i, "--r": SCALE[i] } as React.CSSProperties}>
              <button
                type="button"
                className={`lineup-fig${shuffled ? " pop" : ""}`}
                aria-pressed={on}
                aria-label={label(spec)}
                onClick={() => setPicked(on ? null : i)}
              >
                <Character spec={spec} size={200} />
              </button>
              {on && (
                <div className={`lineup-card card-${side}`} role="note">
                  <span className="card-title">
                    {spec.body.type} · {rows(spec).length} parts
                  </span>
                  <ul>
                    {rows(spec).map((r) => (
                      <li key={r.slot + r.id}>
                        <span className="card-slot">{r.slot}</span>
                        <span className="card-id">
                          {r.color && <i className="card-swatch" style={{ background: r.color }} />}
                          {r.id}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <div className="lineup-floor" aria-hidden="true" />
    </div>
  );
}
