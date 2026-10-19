"use client";

import { useEffect } from "react";

/**
 * Adds `is-in` to every [data-reveal] element the first time it scrolls into view,
 * and marks sections that are off screen with `is-off` so their looping animations pause.
 */
export default function Reveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));

    const sections = document.querySelectorAll<HTMLElement>("main > section, .finale");
    const pause = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.classList.toggle("is-off", !e.isIntersecting);
      },
      { rootMargin: "100px 0px" },
    );
    sections.forEach((s) => pause.observe(s));

    return () => {
      io.disconnect();
      pause.disconnect();
    };
  }, []);
  return null;
}
