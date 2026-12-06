import "@testing-library/jest-dom/vitest";
import type { CharacterSpec } from "@figurine/core";
import { registerDefaultParts } from "@figurine/parts";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, expect, test } from "vitest";
import { Character } from "./Character";

const anchor: CharacterSpec = {
  body: { type: "male", skin: "#dba977" },
  face: { eyes: "male", mood: "smile", facialHair: "stubble" },
  hair: { style: "side", color: "#2e211a" },
  outfit: [
    { slot: "top", id: "suitJacket", color: "#2b3446" },
    { slot: "inner", id: "shirt", color: "#f5f5f2" },
    { slot: "neckwear", id: "tie", color: "#8c1c2c" },
  ],
  hands: { right: "microphone", left: "cueCards" },
  pose: { armRight: { shoulder: 14, elbow: -150 }, armLeft: { shoulder: -10, elbow: 34 } },
};

beforeAll(() => registerDefaultParts());
afterEach(cleanup);

test("renders an accessible svg named by its title", () => {
  render(<Character spec={anchor} title="Sunucu" />);
  expect(screen.getByRole("img", { name: "Sunucu" })).toBeInTheDocument();
});

test("two characters on one page get distinct clip ids", () => {
  render(
    <>
      <Character spec={anchor} />
      <Character spec={anchor} />
    </>,
  );
  const ids = [...document.querySelectorAll("clipPath")].map((c) => c.id);
  expect(ids.length).toBeGreaterThan(0);
  expect(new Set(ids).size).toBe(ids.length);
});

test("clip references resolve to clip paths in the same document", () => {
  const { container } = render(<Character spec={anchor} />);
  const refs = [...container.querySelectorAll("[clip-path]")].map((n) => n.getAttribute("clip-path")!.slice(5, -1));
  for (const id of refs) expect(container.querySelector(`[id="${id}"]`)).not.toBeNull();
});

test("size sets the rendered width and keeps the frame's aspect ratio", () => {
  const { container } = render(<Character spec={anchor} size={200} />);
  const svg = container.querySelector("svg")!;
  expect(svg.getAttribute("width")).toBe("200");
  expect(svg.getAttribute("height")).toBe("290");
});

test("shading={false} renders no shade nodes", () => {
  const { container } = render(<Character spec={anchor} shading={false} />);
  expect(container.querySelector("[data-shade]")).toBeNull();
});
