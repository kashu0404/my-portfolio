import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { nav } from "../data/content";

// Number of "steps" out from home — with 4 nav pages that's 3 hops
// (home -> about -> work -> projects).
const STEPS = nav.length - 1;

// A tiny retro HUD badge that tracks how deep into the navbar you are.
// It's purely position-based: moving forward fills it in, moving
// backward drains it by exactly the number of tabs you skipped, and
// clicking home always brings it back to empty.
export default function XPBar() {
  const { pathname } = useLocation();
  const [justChanged, setJustChanged] = useState(false);
  const prevIndex = useRef(null);

  const found = nav.findIndex((item) => item.to === pathname);
  const index = found === -1 ? 0 : found;

  useEffect(() => {
    if (prevIndex.current !== null && prevIndex.current !== index) {
      setJustChanged(true);
      const t = setTimeout(() => setJustChanged(false), 500);
      prevIndex.current = index;
      return () => clearTimeout(t);
    }
    prevIndex.current = index;
  }, [index]);

  const maxed = index >= STEPS;

  return (
    <div className={`xp-badge${justChanged ? " xp-badge-pop" : ""}`} aria-hidden="true">
      <div className="xp-badge-row">
        <span className="font-pixel xp-label">{maxed ? "MAX" : `LVL ${index + 1}`}</span>
        <span className="font-pixel xp-count">
          {index}/{STEPS}
        </span>
      </div>
      <div className="xp-track">
        {Array.from({ length: STEPS }).map((_, i) => (
          <div key={i} className={`xp-segment${i < index ? " xp-segment-filled" : ""}`} />
        ))}
      </div>
    </div>
  );
}
