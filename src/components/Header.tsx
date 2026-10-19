"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import { EMAIL } from "@/lib/data";

const links = [
  { id: "villas", label: "Villas" },
  { id: "estate-builder", label: "Combinations" },
  { id: "events", label: "Events" },
  { id: "gallery", label: "Gallery" },
];

/** `home` is false on the legal pages: links then point back to the home page sections. */
export default function Header({ home = true }: { home?: boolean }) {
  const [solid, setSolid] = useState(!home);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const base = home ? "" : "/";

  useEffect(() => {
    if (!home) return;
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [home]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  // Highlight the nav item of the section in view.
  useEffect(() => {
    if (!home) return;
    const sections = [...links.map((l) => l.id), "enquire"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = e.target.id;
          if (e.isIntersecting) setActive(id);
          else setActive((cur) => (cur === id ? null : cur));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [home]);

  // In-page links land with the section's heading just under the header, not its top padding.
  useEffect(() => {
    if (!home) return;
    const HEADER = 80;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const hash = a.getAttribute("href")!;
      if (hash === "#") return;
      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;
      e.preventDefault();
      let y: number;
      if (hash === "#top") y = 0;
      else if (target.hasAttribute("data-anchor-self") && target.querySelector(".is-pinned"))
        y = target.getBoundingClientRect().top + window.scrollY;
      else {
        // Measure the heading's wrapper: the heading itself may still be offset by its reveal animation.
        const h2 = target.querySelector<HTMLElement>("h2");
        const focus = h2?.parentElement ?? target;
        y = focus.getBoundingClientRect().top + window.scrollY - HEADER - 16;
      }
      document.documentElement.style.overflow = "";
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      history.replaceState(null, "", hash);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [home]);

  return (
    <header className={`header ${solid || open ? "is-solid" : ""} ${open ? "is-open" : ""}`}>
      <div className="header__bar">
        <a href={home ? "#top" : "/"} className="header__logo" onClick={() => setOpen(false)}>
          <Logo />
        </a>
        <nav className="header__nav" aria-label="Main">
          {links.map((l) => (
            <a key={l.id} href={`${base}#${l.id}`} aria-current={active === l.id ? "true" : undefined}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="header__end">
          <a href={`${base}#enquire`} className="btn btn--gold header__cta">
            Enquire
          </a>
          <button className="header__menu" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
            <span />
            <span />
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </div>
      <nav id="mobile-nav" className="mnav" aria-label="Mobile" hidden={!open}>
        {links.map((l) => (
          <a key={l.id} href={`${base}#${l.id}`} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <div className="mnav__end">
          <a href={`${base}#enquire`} className="btn btn--gold" onClick={() => setOpen(false)}>
            Plan your stay
          </a>
          <a href={`mailto:${EMAIL}`} className="mnav__mail">
            {EMAIL}
          </a>
        </div>
      </nav>
    </header>
  );
}
