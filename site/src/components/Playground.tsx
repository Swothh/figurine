import { useCallback, useState } from "react";
import { Character } from "@figurine/react";
import Ring from "./Ring";
import {
  bottoms, hairColors, hairStyles, items, lookToSpec, moods, skins, startLook, tops,
  type Body, type Look, type Option,
} from "../lib/playground";
import "../lib/figures"; // registers the default parts
import "./Playground.css";

const SIZE = 300;
const rand = (n: number) => Math.floor(Math.random() * n);

/**
 * Dress-up playground: the figure stands in the middle of three garment rings (hair, top,
 * bottom). Turning a ring brings the next garment onto the figure.
 */
export default function Playground() {
  const [look, setLook] = useState<Look>(startLook);
  const [copied, setCopied] = useState(false);
  const spec = lookToSpec(look);

  const setter = <K extends keyof Look>(k: K) => (v: Look[K]) => setLook((l) => ({ ...l, [k]: v }));
  const setHair = useCallback((i: number) => setLook((l) => ({ ...l, hair: i })), []);
  const setTop = useCallback((i: number) => setLook((l) => ({ ...l, top: i })), []);
  const setBottom = useCallback((i: number) => setLook((l) => ({ ...l, bottom: i })), []);

  const shuffle = () =>
    setLook((l) => ({
      ...l,
      hair: rand(hairStyles.length), hairColor: rand(hairColors.length), skin: rand(skins.length),
      top: rand(tops.length), bottom: rand(bottoms.length), item: rand(items.length), mood: rand(moods.length),
    }));

  const copy = async () => {
    await navigator.clipboard.writeText(JSON.stringify(spec, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  const seg = <T,>(label: string, opts: Option<T>[], value: number, on: (i: number) => void) => (
    <div className="seg" role="group" aria-label={label}>
      {opts.map((o, i) => (
        <button key={i} type="button" aria-pressed={value === i} onClick={() => on(i)}>{o.label}</button>
      ))}
    </div>
  );

  const swatches = (label: string, opts: Option<string>[], value: number, on: (i: number) => void) => (
    <div className="swatches" role="group" aria-label={label}>
      <span className="ctl-label">{label}</span>
      {opts.map((o, i) => (
        <button key={i} type="button" className="sw" aria-pressed={value === i} aria-label={o.label} title={o.label}
          style={{ background: o.swatch }} onClick={() => on(i)} />
      ))}
    </div>
  );

  const bodies: Option<Body>[] = [{ label: "Kadın", value: "female" }, { label: "Erkek", value: "male" }];

  return (
    <div className="pg">
      <div className="pg-stage" style={{ height: (SIZE * 580) / 400 }}>
        <Ring label="Saç" options={hairStyles} value={look.hair} onChange={setHair} y1={8} y2={150} size={SIZE}
          specFor={(i) => lookToSpec({ ...look, hair: i })} />
        <Ring label="Üst" options={tops} value={look.top} onChange={setTop} y1={150} y2={318} size={SIZE}
          specFor={(i) => lookToSpec({ ...look, top: i })} />
        <Ring label="Alt" options={bottoms} value={look.bottom} onChange={setBottom} y1={318} y2={572} size={SIZE}
          specFor={(i) => lookToSpec({ ...look, bottom: i })} />
        <div className="pg-figure">
          <Character spec={spec} size={SIZE} title="Oyun alanında giydirdiğin figür" />
        </div>
      </div>

      <div className="pg-summary" aria-live="polite">
        <span><b>Saç</b> {hairStyles[look.hair]!.label}</span>
        <span><b>Üst</b> {tops[look.top]!.label}</span>
        <span><b>Alt</b> {bottoms[look.bottom]!.label}</span>
      </div>
      <p className="pg-hint" aria-hidden="true">tekerleği çevir, sürükle ya da yandaki parçaya tıkla</p>

      <div className="pg-controls">
        <div className="pg-row">
          {seg("Vücut", bodies, look.body === "female" ? 0 : 1, (i) => setter("body")(bodies[i]!.value))}
          {seg("İfade", moods, look.mood, setter("mood"))}
          {seg("Eşya", items, look.item, setter("item"))}
        </div>
        <div className="pg-row">
          {swatches("Saç rengi", hairColors, look.hairColor, setter("hairColor"))}
          {swatches("Ten", skins, look.skin, setter("skin"))}
          <button type="button" className="toggle" aria-pressed={look.glasses} onClick={() => setter("glasses")(!look.glasses)}>Gözlük</button>
          {look.body === "male" ? (
            <button type="button" className="toggle" aria-pressed={look.beard} onClick={() => setter("beard")(!look.beard)}>Sakal</button>
          ) : (
            <button type="button" className="toggle" aria-pressed={look.earrings} onClick={() => setter("earrings")(!look.earrings)}>İnci küpe</button>
          )}
        </div>
        <div className="pg-row">
          <button type="button" className="btn btn-secondary btn-sm pg-btn" onClick={shuffle}>Karıştır <span aria-hidden="true">↻</span></button>
          <button type="button" className="btn btn-primary btn-sm" onClick={copy}>{copied ? "Kopyalandı" : "Spec'i kopyala"}</button>
        </div>
      </div>
    </div>
  );
}
