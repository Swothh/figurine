import { useMemo } from "react";
import { Character } from "@figurine/react";
import { lineup } from "../lib/lineup";
import { FIRST_SEED, useLineupSeed } from "../lib/lineup-seed";

/**
 * The crowd in the footer's closing scene. It follows the visit's seed like the hero row, but
 * from a different part of the sequence, so the footer shows a second, different group.
 */
export default function FooterCrowd() {
  const seed = useLineupSeed();
  const ready = seed !== FIRST_SEED;
  const crowd = useMemo(() => lineup(seed * 7 + 3), [seed]);
  return (
    <>
      {crowd.map((spec, i) => (
        <span key={`${seed}-${i}`} className="person" data-ready={ready}>
          <Character spec={spec} size={96} />
        </span>
      ))}
    </>
  );
}
