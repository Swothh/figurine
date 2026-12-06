import { useState } from "react";
import { Character } from "@figurine/react";
import Wheel from "./Wheel";
import {
  bottoms, hairColors, hairStyles, items, lookToSpec, moods, skins, startLook, tops,
  type Body, type Look,
} from "../lib/playground";
import "../lib/figures"; // registers the default parts
import "./Playground.css";

const rand = (n: number) => Math.floor(Math.random() * n);

/** Dress-up playground: one large figure between two columns of picker wheels. */
export default function Playground() {
  const [look, setLook] = useState<Look>(startLook);
  const [copied, setCopied] = useState(false);
  const set = <K extends keyof Look>(k: K) => (v: Look[K]) => setLook((l) => ({ ...l, [k]: v }));
  const spec = lookToSpec(look);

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

  const seg = (body: Body, text: string) => (
    <button type="button" aria-pressed={look.body === body} onClick={() => set("body")(body)}>{text}</button>
  );

  return (
    <div className="pg">
      <div className="pg-col">
        <Wheel side="left" label="Saç" options={hairStyles} value={look.hair} onChange={set("hair")} />
        <Wheel side="left" label="Saç rengi" options={hairColors} value={look.hairColor} onChange={set("hairColor")} />
        <Wheel side="left" label="Ten" options={skins} value={look.skin} onChange={set("skin")} />
      </div>

      <div className="pg-center">
        <div className="pg-toolbar">
          <div className="seg" role="group" aria-label="Vücut">{seg("female", "Kadın")}{seg("male", "Erkek")}</div>
          <div className="seg" role="group" aria-label="İfade">
            {moods.map((m, i) => (
              <button key={m.value} type="button" aria-pressed={look.mood === i} onClick={() => set("mood")(i)}>{m.label}</button>
            ))}
          </div>
        </div>
        <div className="pg-figure">
          <Character spec={spec} size={340} title="Oyun alanında giydirdiğin figür" />
        </div>
        <div className="pg-toolbar">
          <button type="button" className="toggle" aria-pressed={look.glasses} onClick={() => set("glasses")(!look.glasses)}>Gözlük</button>
          {look.body === "male" ? (
            <button type="button" className="toggle" aria-pressed={look.beard} onClick={() => set("beard")(!look.beard)}>Sakal</button>
          ) : (
            <button type="button" className="toggle" aria-pressed={look.earrings} onClick={() => set("earrings")(!look.earrings)}>İnci küpe</button>
          )}
          <span className="pg-gap" />
          <button type="button" className="btn btn-secondary btn-sm pg-btn" onClick={shuffle}>Karıştır <span aria-hidden="true">↻</span></button>
          <button type="button" className="btn btn-primary btn-sm" onClick={copy}>{copied ? "Kopyalandı" : "Spec'i kopyala"}</button>
        </div>
      </div>

      <div className="pg-col">
        <Wheel side="right" label="Üst" options={tops} value={look.top} onChange={set("top")} />
        <Wheel side="right" label="Alt" options={bottoms} value={look.bottom} onChange={set("bottom")} />
        <Wheel side="right" label="Eşya" options={items} value={look.item} onChange={set("item")} />
      </div>
    </div>
  );
}
