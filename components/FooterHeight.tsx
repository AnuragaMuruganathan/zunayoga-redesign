"use client";

import { useEffect } from "react";

// Writes the footer's real height into --footer-h so the last section
// and the footer always share exactly one screen.
export default function FooterHeight() {
  useEffect(() => {
    const footer = document.querySelector<HTMLElement>(".ftr");
    if (!footer) return;
    const set = () =>
      document.documentElement.style.setProperty("--footer-h", `${footer.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(footer);
    return () => ro.disconnect();
  }, []);
  return null;
}
