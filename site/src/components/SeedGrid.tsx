import { useState } from "react";
import { generateCharacter } from "@figurine/parts";
import { Character } from "@figurine/react";

const START = 41;

/** Nine generated characters; "Karıştır" picks a new run of seeds. */
export default function SeedGrid() {
  const [base, setBase] = useState(START);
  const seeds = Array.from({ length: 9 }, (_, i) => base + i);
  return (
    <div className="seed-demo">
      <div className={base === START ? "seed-grid" : "seed-grid changed"} key={base}>
        {seeds.map((s) => (
          <figure key={s}>
            <Character spec={generateCharacter(s)} size={72} title={`Rastgele karakter, seed ${s}`} />
            <figcaption>{s}</figcaption>
          </figure>
        ))}
      </div>
      <button type="button" className="btn btn-secondary btn-sm" onClick={() => setBase(Math.floor(Math.random() * 9000) + 100)}>
        Karıştır <span aria-hidden="true">↻</span>
      </button>
    </div>
  );
}
