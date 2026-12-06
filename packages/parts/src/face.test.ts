import { compose, toSvgString } from "@figurine/core";
import { beforeAll, describe, expect, test } from "vitest";
import { registerDefaultParts } from "./index";
import { baseSpec, layer } from "./test-utils";

beforeAll(() => registerDefaultParts());

describe("body and face parts", () => {
  for (const body of ["male", "female"] as const) {
    for (const mood of ["smile", "serious", "talk"]) {
      test(`${body} with ${mood} mouth composes`, () => {
        expect(() => compose(baseSpec(body, { mood }))).not.toThrow();
      });
    }
  }

  test("head is drawn from the body type's head path", () => {
    expect(toSvgString(layer(compose(baseSpec("female")), "head"))).toContain("M174,76 Q173,40");
  });

  test("stubble is a translucent hair-coloured overlay", () => {
    const face = toSvgString(compose(baseSpec("male", { facialHair: "stubble" })));
    expect(face).toContain('opacity="0.2"');
    expect(face).toContain('fill="#2e211a"');
  });

  test("lip colour turns the mouth into filled lips", () => {
    expect(toSvgString(layer(compose(baseSpec("female", { lip: "#b03a4a" })), "face"))).toContain('fill="#b03a4a"');
  });

  for (const fh of ["none", "mustache", "full"]) {
    test(`facial hair ${fh} composes`, () => {
      expect(() => compose(baseSpec("male", { facialHair: fh }))).not.toThrow();
    });
  }

  test("female figure snapshot", () => {
    expect(toSvgString(compose(baseSpec("female", { lip: "#b03a4a" })))).toMatchSnapshot();
  });
});
