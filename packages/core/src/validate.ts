import { DEFAULT_LAYER_ORDER } from "./layers";
import type { CharacterSpec } from "./types";

export interface SpecError {
  path: string;
  message: string;
}

export type ValidationResult = { ok: true; spec: CharacterSpec } | { ok: false; errors: SpecError[] };

const HEX = /^#[0-9a-fA-F]{6}$/;
const isObj = (x: unknown): x is Record<string, unknown> => typeof x === "object" && x !== null && !Array.isArray(x);

/** Checks a value against the CharacterSpec shape. Colours must be #rrggbb. */
export function validateSpec(input: unknown): ValidationResult {
  const errors: SpecError[] = [];
  const err = (path: string, message: string) => errors.push({ path, message });
  const str = (v: unknown, path: string, optional = false) => {
    if (v === undefined && optional) return;
    if (typeof v !== "string" || v.length === 0) err(path, "must be a non-empty string");
  };
  const hex = (v: unknown, path: string, optional = false) => {
    if (v === undefined && optional) return;
    if (typeof v !== "string" || !HEX.test(v)) err(path, `must be a colour like #2b3446, got ${JSON.stringify(v)}`);
  };
  const num = (v: unknown, path: string) => {
    if (typeof v !== "number" || !Number.isFinite(v)) err(path, "must be a finite number");
  };
  const obj = (v: unknown, path: string): Record<string, unknown> | undefined => {
    if (isObj(v)) return v;
    err(path, "must be an object");
    return undefined;
  };

  const s = obj(input, "spec");
  if (!s) return { ok: false, errors };

  const body = obj(s.body, "body");
  if (body) {
    str(body.type, "body.type");
    hex(body.skin, "body.skin");
  }
  const face = obj(s.face, "face");
  if (face) {
    str(face.eyes, "face.eyes");
    str(face.mood, "face.mood");
    str(face.facialHair, "face.facialHair", true);
    hex(face.lip, "face.lip", true);
  }
  const hair = obj(s.hair, "hair");
  if (hair) {
    str(hair.style, "hair.style");
    hex(hair.color, "hair.color");
  }
  if (!Array.isArray(s.outfit)) err("outfit", "must be an array");
  else
    s.outfit.forEach((o: unknown, i) => {
      const item = obj(o, `outfit[${i}]`);
      if (!item) return;
      str(item.slot, `outfit[${i}].slot`);
      str(item.id, `outfit[${i}].id`);
      hex(item.color, `outfit[${i}].color`, true);
      hex(item.secondary, `outfit[${i}].secondary`, true);
    });
  if (s.accessories !== undefined) {
    if (!Array.isArray(s.accessories)) err("accessories", "must be an array");
    else
      s.accessories.forEach((a: unknown, i) => {
        const acc = obj(a, `accessories[${i}]`);
        if (!acc) return;
        str(acc.id, `accessories[${i}].id`);
        hex(acc.color, `accessories[${i}].color`, true);
      });
  }
  const hands = obj(s.hands, "hands");
  if (hands) {
    str(hands.right, "hands.right", true);
    str(hands.left, "hands.left", true);
  }
  const pose = obj(s.pose, "pose");
  if (pose) {
    for (const arm of ["armRight", "armLeft"] as const) {
      const a = obj(pose[arm], `pose.${arm}`);
      if (a) {
        num(a.shoulder, `pose.${arm}.shoulder`);
        num(a.elbow, `pose.${arm}.elbow`);
      }
    }
    if (pose.layerOrder !== undefined) {
      if (!Array.isArray(pose.layerOrder)) err("pose.layerOrder", "must be an array");
      else
        pose.layerOrder.forEach((l: unknown, i) => {
          if (!(DEFAULT_LAYER_ORDER as unknown[]).includes(l)) err(`pose.layerOrder[${i}]`, `unknown layer ${JSON.stringify(l)}`);
        });
    }
  }

  return errors.length ? { ok: false, errors } : { ok: true, spec: input as CharacterSpec };
}
