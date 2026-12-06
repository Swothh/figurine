import { expect, test } from "vitest";
import { el, shadeNode } from "./node";
import { toSvgString } from "./toSvgString";

test("serializes nested elements with self-closing leaves", () => {
  expect(toSvgString(el("g", { id: "a" }, el("path", { d: "M0,0" })))).toBe('<g id="a"><path d="M0,0"/></g>');
});

test("escapes attribute values and text", () => {
  expect(toSvgString(el("text", { title: 'x"<y' }, "A & B"))).toBe('<text title="x&quot;&lt;y">A &amp; B</text>');
});

test("numbers are written as-is", () => {
  expect(toSvgString(el("circle", { r: 2.5, opacity: 0.2 }))).toBe('<circle r="2.5" opacity="0.2"/>');
});

test("shadeNode marks a node as shading", () => {
  expect(shadeNode(el("rect")).attrs["data-shade"]).toBe("1");
});
