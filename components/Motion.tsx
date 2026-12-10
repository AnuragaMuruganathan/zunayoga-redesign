"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// All page motion. Only transform and opacity are animated, every effect stays
// inside its own section, nothing is pinned, and each reveal plays once.
export default function Motion() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Hero: sunburst rays grow out from the centre, headline rises word by word.
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(".hero__media img", { scale: 1.12 }, { scale: 1, duration: 2.6, ease: "power2.out" }, 0)
        .fromTo(
          "[data-hero] .ray",
          { scale: 0, opacity: 0, svgOrigin: "73.4 73.4", smoothOrigin: false },
          { scale: 1, opacity: 1, svgOrigin: "73.4 73.4", duration: 0.9, stagger: { each: 0.018, from: "random" } },
          0.1,
        )
        .fromTo("[data-hero] h1 .kw > span", { y: 0, yPercent: 110 }, { y: 0, yPercent: 0, duration: 0.9, stagger: 0.06 }, 0.25)
        .fromTo("[data-hero-fade]", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, 0.75);

      // Section headings: words rise into their masks when the section arrives.
      gsap.utils.toArray<HTMLElement>("main section:not([data-hero]) [data-kinetic]").forEach((h) => {
        gsap.fromTo(
          h.querySelectorAll(".kw > span"),
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.04,
            scrollTrigger: { trigger: h, start: "top 92%", once: true },
          },
        );
      });

      // Blocks and grids: a short fade-and-rise, staggered inside a group.
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 94%", once: true } },
        );
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
        gsap.fromTo(
          group.children,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            stagger: 0.08,
            scrollTrigger: { trigger: group, start: "top 92%", once: true },
          },
        );
      });

      // Bali: a small parallax drift, clipped by its own frame.
      gsap.fromTo(
        ".bali__parallax",
        { yPercent: -4 },
        {
          yPercent: 4,
          ease: "none",
          scrollTrigger: { trigger: ".bali", start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, []);

  return null;
}
