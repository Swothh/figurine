import { expect, test } from "vitest";
import { compose } from "./compose";
import { InvalidSpecError } from "./errors";
import type { CharacterSpec } from "./types";
import { validateSpec } from "./validate";

const good: CharacterSpec = {
  body: { type: "male", skin: "#dba977" },
  face: { eyes: "male", mood: "smile" },
  hair: { style: "side", color: "#2e211a" },
  outfit: [{ slot: "top", id: "suitJacket", color: "#2b3446" }],
  hands: { right: "microphone" },
  pose: { armRight: { shoulder: 14, elbow: -150 }, armLeft: { shoulder: -10, elbow: 34 } },
};

test("a well-formed spec passes", () => {
  expect(validateSpec(good).ok).toBe(true);
});

test("a named colour is rejected with its field path", () => {
  const r = validateSpec({ ...good, hair: { style: "side", color: "red" } });
  expect(r.ok).toBe(false);
  if (!r.ok) {
    expect(r.errors).toHaveLength(1);
    expect(r.errors[0]!.path).toBe("hair.color");
  }
});

test("a short hex is rejected", () => {
  expect(validateSpec({ ...good, body: { type: "male", skin: "#12" } }).ok).toBe(false);
});

test("outfit entries and pose angles are checked", () => {
  const r = validateSpec({ ...good, outfit: [{ slot: "top" }], pose: { armRight: { shoulder: Number.NaN, elbow: 0 }, armLeft: good.pose.armLeft } });
  expect(r.ok).toBe(false);
  if (!r.ok) expect(r.errors.map((e) => e.path)).toEqual(["outfit[0].id", "pose.armRight.shoulder"]);
});

test("unknown layer names in layerOrder are rejected", () => {
  const r = validateSpec({ ...good, pose: { ...good.pose, layerOrder: ["head", "cape"] } });
  expect(r.ok).toBe(false);
  if (!r.ok) expect(r.errors[0]!.path).toBe("pose.layerOrder[1]");
});

test("non-objects are rejected", () => {
  expect(validateSpec(null).ok).toBe(false);
  expect(validateSpec("hero").ok).toBe(false);
});

test("compose refuses an invalid spec before drawing", () => {
  expect(() => compose({ ...good, hair: { style: "side", color: "red" as `#${string}` } })).toThrow(InvalidSpecError);
  expect(() => compose({ ...good, hair: { style: "side", color: "red" as `#${string}` } })).toThrow(/hair\.color/);
});
