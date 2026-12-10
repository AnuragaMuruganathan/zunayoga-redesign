"use client";

import { useState, useSyncExternalStore } from "react";
import { WHY } from "@/lib/content";
import Pic from "./Pic";

const WIDE = "(min-width: 1024px)";
const subscribe = (cb: () => void) => {
  const mq = matchMedia(WIDE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

// Desktop: one panel open at a time (hover, focus or click its title).
// Below 1024px every panel shows its full text, so nothing is collapsed.
export default function WhyPanels() {
  const [active, setActive] = useState(0);
  const wide = useSyncExternalStore(
    subscribe,
    () => matchMedia(WIDE).matches,
    () => true,
  );
  return (
    <div className="why__panels" data-reveal-group>
      {WHY.map((w, i) => (
        <article key={w.title} className="wpanel" data-active={active === i} onMouseEnter={() => setActive(i)}>
          <Pic src={w.img} small={w.imgSm} alt={w.alt} />
          <div className="wpanel__card">
            <h3>
              <button
                type="button"
                className="wpanel__btn"
                aria-expanded={wide ? active === i : true}
                aria-controls={`why-more-${i}`}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                {w.title}
              </button>
            </h3>
            <div className="wpanel__more" id={`why-more-${i}`}>
              <p className="wpanel__sub">{w.sub}</p>
              <p className="wpanel__text">{w.text}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
