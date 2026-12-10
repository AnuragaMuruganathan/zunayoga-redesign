"use client";

import { useRef, useState } from "react";
import { VALUES } from "@/lib/content";
import Kinetic from "./Kinetic";

// Tabs: hover, focus or click a word; arrow keys, Home and End move between words.
// The definition fades in with CSS (keyed on the word, so it replays on each change).
export default function Values() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const v = VALUES[i];
  const n = VALUES.length;

  const onKey = (e: React.KeyboardEvent, k: number) => {
    const to =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? (k + 1) % n
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? (k - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : -1;
    if (to < 0) return;
    e.preventDefault();
    tabs.current[to]?.focus();
  };

  return (
    <div className="values__in">
      <div className="values__words" role="tablist" aria-label="Our values" data-reveal-group>
        {VALUES.map((val, k) => (
          <button
            key={val.word}
            ref={(el) => {
              tabs.current[k] = el;
            }}
            type="button"
            role="tab"
            id={`value-tab-${k}`}
            aria-selected={i === k}
            aria-controls="value-panel"
            tabIndex={i === k ? 0 : -1}
            className="values__word"
            onMouseEnter={() => setI(k)}
            onFocus={() => setI(k)}
            onClick={() => setI(k)}
            onKeyDown={(e) => onKey(e, k)}
          >
            {val.word}
          </button>
        ))}
      </div>
      <div className="values__panel">
        <Kinetic text="What guides our work" className="h2" />
        <div id="value-panel" role="tabpanel" aria-labelledby={`value-tab-${i}`} className="values__def">
          <div key={v.word} className="values__fade">
            <p>{v.line}</p>
            <p>{v.body}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
