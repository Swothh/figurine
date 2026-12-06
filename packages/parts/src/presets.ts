import type { CharacterSpec } from "@figurine/core";

const anchorPose: CharacterSpec["pose"] = {
  armRight: { shoulder: 14, elbow: -150 },
  armLeft: { shoulder: -10, elbow: 34 },
};

export const newsAnchorMale: CharacterSpec = {
  body: { type: "male", skin: "#dba977" },
  face: { eyes: "male", mood: "smile", facialHair: "stubble" },
  hair: { style: "side", color: "#2e211a" },
  outfit: [
    { slot: "top", id: "suitJacket", color: "#2b3446" },
    { slot: "inner", id: "shirt", color: "#f5f5f2" },
    { slot: "neckwear", id: "tie", color: "#8c1c2c" },
    { slot: "bottom", id: "trousers", color: "#2b3446" },
    { slot: "feet", id: "dressShoes" },
  ],
  accessories: [{ id: "pocketSquare" }],
  hands: { right: "microphone", left: "cueCards" },
  pose: anchorPose,
};

export const newsAnchorFemale: CharacterSpec = {
  body: { type: "female", skin: "#eac09a" },
  face: { eyes: "female", mood: "smile", lip: "#b03a4a" },
  hair: { style: "long", color: "#6b3a22" },
  outfit: [
    { slot: "top", id: "blazer", color: "#a3202f" },
    { slot: "inner", id: "blouse", color: "#f3ede1" },
    { slot: "bottom", id: "pencilSkirt", color: "#a3202f" },
    { slot: "feet", id: "heels" },
  ],
  accessories: [{ id: "necklace" }, { id: "pearlEarrings" }, { id: "bracelet" }],
  hands: { right: "microphone", left: "cueCards" },
  pose: anchorPose,
};
