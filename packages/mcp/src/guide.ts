/** The spec guide served as figurine://guide and summarised in the server instructions. */
export const GUIDE = `# Writing a figurine CharacterSpec

A character is one plain object. Every id must exist: call list_parts first.

\`\`\`ts
{
  body: { type: "female" | "male", skin: "#eac09a" },
  face: { eyes: "female" | "male", mood: "smile" | "serious" | "talk", facialHair?: "none" | "stubble" | "mustache" | "full", lip?: "#b03a4a" },
  hair: { style: "long", color: "#6b3a22" },
  outfit: [
    { slot: "top", id: "blazer", color: "#a3202f" },
    { slot: "inner", id: "blouse", color: "#f3ede1" },
    { slot: "bottom", id: "pencilSkirt", color: "#a3202f" },
    { slot: "feet", id: "heels" }
  ],
  accessories: [{ id: "necklace" }, { id: "glasses", color: "#2b3446" }],
  hands: { right: "microphone", left: "cueCards" },
  pose: {
    armRight: { shoulder: 14, elbow: -150 },
    armLeft: { shoulder: -10, elbow: 34 }
  }
}
\`\`\`

## Rules

- Colours are always \`#rrggbb\`.
- Outfit slots: top, inner (worn under a top: shirt or blouse), neckwear, bottom, feet. Use at most one item per slot.
- facialHair suits male faces; lip colour suits female faces. Use the eyes that match the body type.
- hands.right and hands.left are optional item ids.

## Poses

Angles are degrees, clockwise on screen. The figure faces you, so its right arm is on the left of the image.

| Pose | armRight | armLeft |
| --- | --- | --- |
| relaxed | shoulder 8, elbow -10 | shoulder -8, elbow 10 |
| holding something up | shoulder 12, elbow -112 | shoulder -8, elbow 10 |
| hand on chest | shoulder 14, elbow -150 | shoulder -10, elbow 34 |
| reaching out | shoulder 40, elbow -40 | shoulder -8, elbow 10 |
| arms out | shoulder 48, elbow -8 | shoulder -48, elbow 8 |
| waving (raised) | shoulder 130, elbow -20 | shoulder -8, elbow 10 |

pose.layerOrder moves layers to the top of the stack, for example ["arm-right"] to bring a held microphone in front of the face.

## Workflow

1. list_parts, or start from a preset (figurine://presets) or generate_character.
2. validate_spec until it returns ok.
3. render_character with format "png" to look at the result, then adjust colours, parts or the pose.
4. render_character with outputPath ending in .svg or .png to save the file.
`;

export const INSTRUCTIONS = `figurine draws layered 2D people as SVG from a plain JSON spec.
Call list_parts for the valid ids, then write a spec (see the figurine://guide resource), check it with validate_spec and render it with render_character.
Render as PNG to see what you drew and correct it; save files with outputPath. generate_character and figurine://presets give starting points.`;
