import { useState } from "react";
import { Character } from "@figurine/react";
import { newsAnchorFemale, newsAnchorMale } from "../lib/figures";

/** Shading on/off switch over two figures. */
export default function ShadingToggle() {
  const [on, setOn] = useState(true);
  return (
    <div className="shade-demo">
      <button type="button" role="switch" aria-checked={on} className="switch" onClick={() => setOn(!on)}>
        <span className="switch-track"><span className="switch-thumb" /></span>
        <code>shading={on ? "{true}" : "{false}"}</code>
      </button>
      <div className="shade-figures">
        {[newsAnchorFemale, newsAnchorMale].map((spec, i) => (
          <Character key={i} spec={spec} size={120} shading={on} title={on ? "Gölgeli figür" : "Gölgesiz figür"} />
        ))}
      </div>
    </div>
  );
}
