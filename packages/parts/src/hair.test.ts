import { compose, toSvgString } from "@figurine/core";
import { beforeAll, expect, test } from "vitest";
import { registerDefaultParts } from "./index";
import { baseSpec, layer } from "./test-utils";

beforeAll(() => registerDefaultParts());

for (const style of ["long", "bob", "bun"]) {
  test(`${style} hair draws both behind and in front of the head`, () => {
    const svg = compose(baseSpec("female", { hair: style }));
    expect(layer(svg, "hair-back").children.length).toBeGreaterThan(0);
    expect(layer(svg, "hair-front").children.length).toBeGreaterThan(0);
  });
}

for (const style of ["side", "short"]) {
  test(`${style} hair is front-only and uses the hair colour`, () => {
    const svg = compose(baseSpec("male", { hair: style }));
    expect(layer(svg, "hair-back").children).toHaveLength(0);
    expect(toSvgString(layer(svg, "hair-front"))).toContain('fill="#2e211a"');
  });
}

test("bald draws nothing behind the head", () => {
  expect(layer(compose(baseSpec("male", { hair: "bald" })), "hair-back").children).toHaveLength(0);
});
