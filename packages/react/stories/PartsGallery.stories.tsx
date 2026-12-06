import type { CharacterSpec } from "@figurine/core";
import { newsAnchorFemale, newsAnchorMale } from "@figurine/parts";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import { Character } from "../src";

const meta: Meta = { title: "Parçalar/Galeri" };
export default meta;

function Row({ label, specs }: { label: string; specs: [string, CharacterSpec][] }): ReactNode {
  return (
    <section style={{ marginBottom: 24 }}>
      <h3 style={{ font: "500 14px sans-serif", margin: "0 0 8px" }}>{label}</h3>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {specs.map(([name, spec]) => (
          <figure key={name} style={{ margin: 0, textAlign: "center", font: "12px sans-serif" }}>
            <Character spec={spec} size={130} title={name} />
            <figcaption>{name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

const hair = (base: CharacterSpec, styles: string[]) => styles.map((s) => [s, { ...base, hair: { ...base.hair, style: s } }] as [string, CharacterSpec]);
const mood = (base: CharacterSpec) => ["smile", "serious", "talk"].map((m) => [m, { ...base, face: { ...base.face, mood: m } }] as [string, CharacterSpec]);
const facialHair = ["none", "stubble", "mustache", "full"].map((f) => [f, { ...newsAnchorMale, face: { ...newsAnchorMale.face, facialHair: f } }] as [string, CharacterSpec]);

export const Saclar: StoryObj = {
  render: () => (
    <>
      <Row label="Erkek saçları" specs={hair(newsAnchorMale, ["side", "short", "bald"])} />
      <Row label="Kadın saçları" specs={hair(newsAnchorFemale, ["long", "bob", "bun"])} />
    </>
  ),
};

export const Yuz: StoryObj = {
  render: () => (
    <>
      <Row label="İfade (erkek)" specs={mood(newsAnchorMale)} />
      <Row label="İfade (kadın)" specs={mood(newsAnchorFemale)} />
      <Row label="Sakal" specs={facialHair} />
      <Row label="Gözlük" specs={[["gözlük", { ...newsAnchorMale, accessories: [{ id: "glasses" }] }], ["gözlük", { ...newsAnchorFemale, accessories: [{ id: "glasses", color: "#7a2e2e" }] }]]} />
    </>
  ),
};

export const Kiyafet: StoryObj = {
  render: () => (
    <Row
      label="Alt giyim"
      specs={[
        ["pantolon (kadın)", { ...newsAnchorFemale, outfit: newsAnchorFemale.outfit.map((o) => (o.slot === "bottom" ? { ...o, id: "trousers" } : o)) }],
        ["kalem etek", newsAnchorFemale],
        ["kravatsız", { ...newsAnchorMale, outfit: newsAnchorMale.outfit.filter((o) => o.slot !== "neckwear") }],
        ["ceketsiz", { ...newsAnchorMale, outfit: newsAnchorMale.outfit.filter((o) => o.slot !== "top"), accessories: [] }],
      ]}
    />
  ),
};
