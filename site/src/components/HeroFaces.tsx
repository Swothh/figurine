import { compose, toSvgString } from "@figurine/core";
import { useMemo } from "react";
import { lineup } from "../lib/lineup";
import { FIRST_SEED, useLineupSeed } from "../lib/lineup-seed";

/** Three faces from the hero line-up, for the pill inside the headline. */
export default function HeroFaces() {
  const seed = useLineupSeed();
  const faces = useMemo(() => {
    const row = lineup(seed);
    return [0, 3, 1].map((i) =>
      toSvgString(compose(row[i]!, { idPrefix: `face${seed}x${i}` })).replace('viewBox="0 0 400 580"', 'viewBox="132 22 136 136" aria-hidden="true"'),
    );
  }, [seed]);
  return (
    <span className="faces" aria-hidden="true" data-ready={seed !== FIRST_SEED}>
      {faces.map((svg, i) => (
        <span key={`${seed}-${i}`} className="face" dangerouslySetInnerHTML={{ __html: svg }} />
      ))}
    </span>
  );
}
