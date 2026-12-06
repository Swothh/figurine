/** Height of one head in frame units. The figure is seven heads tall. */
export const HEAD_UNIT = 72;

/** Drawing frame shared by every part: 400 wide, centred on x = 200. */
export const FRAME = { width: 400, cx: 200, top: 40, ground: 544 } as const;

export interface TorsoMeasures {
  /** Half width of the neck opening. */
  nw: number;
  /** Half width at the shoulder point. */
  sh: number;
  /** Half width at the waist (y = 244). */
  wa: number;
  /** Half width at the hip / jacket hem. */
  hi: number;
  /** y of the jacket hem. */
  hem: number;
}

export interface ArmMeasures {
  /** Shoulder joint offset from the centre line, and its y. */
  jx: number;
  jy: number;
  /** Upper arm length and width at [shoulder, elbow]. */
  ul: number;
  uw: [number, number];
  /** Forearm length and width at [elbow, wrist]. */
  fl: number;
  fw: [number, number];
  /** Hand length and width. */
  hl: number;
  hw: number;
}

export interface BodyType {
  id: string;
  sex: "male" | "female";
  /** Head outline path in frame coordinates. */
  head: string;
  /** Half width of the neck. */
  neck: number;
  torso: TorsoMeasures;
  arm: ArmMeasures;
}

export const MALE: BodyType = {
  id: "male",
  sex: "male",
  head: "M172,76 Q171,40 200,40 Q229,40 228,76 Q228,98 216,108 Q201,117 184,108 Q172,98 172,76Z",
  neck: 13,
  torso: { nw: 17, sh: 64, wa: 52, hi: 56, hem: 318 },
  arm: { jx: 56, jy: 158, ul: 96, uw: [14, 11], fl: 82, fw: [11, 8.5], hl: 40, hw: 20 },
};

export const FEMALE: BodyType = {
  id: "female",
  sex: "female",
  head: "M174,76 Q173,40 200,40 Q227,40 226,76 Q226,96 214,106 Q201,117 186,106 Q174,96 174,76Z",
  neck: 10,
  torso: { nw: 14, sh: 52, wa: 38, hi: 57, hem: 298 },
  arm: { jx: 46, jy: 156, ul: 90, uw: [11.5, 9], fl: 78, fw: [9, 6.5], hl: 34, hw: 16 },
};

const bodyTypes = new Map<string, BodyType>([
  [MALE.id, MALE],
  [FEMALE.id, FEMALE],
]);

export function registerBodyType(body: BodyType): void {
  bodyTypes.set(body.id, body);
}

export function getBodyType(id: string): BodyType {
  const body = bodyTypes.get(id);
  if (!body) {
    throw new Error(`Unknown body type "${id}". Registered: ${[...bodyTypes.keys()].join(", ")}`);
  }
  return body;
}
