"use client";

import { useEffect, useState } from "react";
import { NAV, WHATSAPP } from "@/lib/content";
import { CloseIcon, MenuIcon, WhatsApp } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  // Highlight the menu item of the section that fills most of the screen.
  useEffect(() => {
    const ids = NAV.map((n) => n.id);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onTop = () => window.scrollY < 40 && setActive("");
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // The page behind the open menu does not scroll.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Close the mobile menu first, then scroll, so nothing is left over the page.
  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      history.replaceState(null, "", `#${id}`);
    });
  };

  return (
    <>
      <header className="hdr">
        <div className="hdr__in">
          <a href="#home" className="hdr__logo" onClick={(e) => go(e, "home")} aria-label="Zuna Yoga, back to top">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="Zuna Yoga" width={135} height={46} />
          </a>
          <div className="hdr__right">
            <nav className="hdr__nav" aria-label="Main">
              <ul>
                {NAV.map((n) => (
                  <li key={n.id}>
                    <a href={`#${n.id}`} onClick={(e) => go(e, n.id)} aria-current={active === n.id ? "true" : undefined}>
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <a className="btn btn--gold hdr__cta" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              <WhatsApp /> Apply
            </a>
          </div>
          <button
            type="button"
            className="burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mnav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>
      <div id="mnav" className="mnav" data-open={open} aria-hidden={!open}>
        <nav aria-label="Mobile">
          <ul>
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={(e) => go(e, n.id)} tabIndex={open ? 0 : -1}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn--gold" href={WHATSAPP} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
          <WhatsApp /> Apply on WhatsApp
        </a>
      </div>
    </>
  );
}
