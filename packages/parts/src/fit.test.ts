import { compose, type RenderNode } from "@figurine/core";
import { beforeAll, expect, test } from "vitest";
import { registerDefaultParts } from "./index";
import { insidePolygon, layer, samplePath, withOutfit } from "./test-utils";

beforeAll(() => registerDefaultParts());

const firstPath = (g: RenderNode) => String((g.children[0] as RenderNode).attrs.d);

for (const body of ["male", "female"] as const) {
  test(`bare ${body} legs stay hidden inside trousers`, () => {
    const svg = compose(withOutfit(body, { slot: "bottom", id: "trousers", color: "#333333" }));
    const skin = samplePath(firstPath(layer(svg, "legs")));
    const cloth = samplePath(firstPath(layer(svg, "bottom")));
    // Shrink-test each skin point a hair inward so points exactly on a shared edge pass.
    const outside = skin.filter(([x, y]) => !insidePolygon([x + 0.5, y], cloth) && !insidePolygon([x - 0.5, y], cloth) && y > 300 && y < 530);
    expect(outside).toEqual([]);
  });
}
