"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Sunburst from "./Sunburst";

type Phase = "idle" | "in" | "full" | "out";

// Nothing is written beside the sun until someone points at it, focuses it or breathes,
// so it never reads as a small heading above the hero title.
const HINT = "Press and hold to breathe";
const LABEL: Record<Phase, string> = {
  idle: "",
  in: "Breathe in",
  full: "Hold",
  out: "Breathe out",
};
const INHALE = 4; // seconds for a full breath in
const EXHALE = 6; // a longer breath out, as taught in class

// The logo sunburst as a breathing guide: hold it (pointer, touch, Space or Enter)
// and the sun opens and glows; let go and it settles back. Interruptible at any point.
export default function BreathSun() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [hint, setHint] = useState(false);
  const sunRef = useRef<HTMLSpanElement>(null);
  const glowRef = useRef<HTMLSpanElement>(null);
  const breath = useRef<gsap.core.Timeline | null>(null);
  const tween = useRef<gsap.core.Tween | null>(null);
  const holding = useRef(false);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // One breath, 0 → 1. Holding plays it forward, letting go plays it back.
    const tl = gsap.timeline({ paused: true, defaults: { ease: "sine.inOut", duration: 1 } });
    if (!reduce) tl.to(sunRef.current, { scale: 1.14, rotation: 24 }, 0);
    tl.fromTo(glowRef.current, { opacity: 0, scale: reduce ? 1 : 0.7 }, { opacity: 1, scale: reduce ? 1 : 1.1 }, 0);
    breath.current = tl;
    return () => {
      tween.current?.kill();
      tl.kill();
    };
  }, []);

  const inhale = () => {
    const tl = breath.current;
    if (!tl || holding.current) return;
    holding.current = true;
    setPhase("in");
    tween.current?.kill();
    tween.current = gsap.to(tl, {
      progress: 1,
      duration: INHALE * (1 - tl.progress()),
      ease: "none",
      onComplete: () => setPhase("full"),
    });
  };

  const exhale = () => {
    const tl = breath.current;
    if (!tl || !holding.current) return;
    holding.current = false;
    tween.current?.kill();
    const p = tl.progress();
    if (p === 0) return setPhase("idle");
    setPhase("out");
    tween.current = gsap.to(tl, {
      progress: 0,
      duration: EXHALE * p,
      ease: "none",
      onComplete: () => setPhase("idle"),
    });
  };

  const isKey = (e: React.KeyboardEvent) => e.key === " " || e.key === "Enter";

  return (
    <div className="breath">
      <button
        type="button"
        className="breath__btn"
        aria-label="Breathe with the sun: press and hold to breathe in, let go to breathe out"
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          inhale();
        }}
        onPointerUp={exhale}
        onPointerCancel={exhale}
        onLostPointerCapture={exhale}
        onKeyDown={(e) => {
          if (!isKey(e)) return;
          e.preventDefault();
          if (!e.repeat) inhale();
        }}
        onKeyUp={(e) => {
          if (!isKey(e)) return;
          e.preventDefault();
          exhale();
        }}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHint(true)}
        onPointerLeave={() => setHint(false)}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && setHint(true)}
        onBlur={() => {
          setHint(false);
          exhale();
        }}
        onContextMenu={(e) => e.preventDefault()}
      >
        <span ref={glowRef} className="breath__glow" aria-hidden="true" />
        <span ref={sunRef} className="breath__sun">
          <Sunburst className="hero__burst" />
        </span>
      </button>
      <span className="breath__label" aria-live="polite">
        {(LABEL[phase] || hint) && <span key={phase}>{LABEL[phase] || HINT}</span>}
      </span>
    </div>
  );
}
