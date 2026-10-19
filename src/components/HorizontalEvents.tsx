"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { events } from "@/lib/data";
import { WaveLines } from "./Wave";

/**
 * Pinned section that turns vertical scroll into a sideways walk along the shore.
 * Below 900px (or with reduced motion) it is a plain vertical stack.
 */
export default function HorizontalEvents() {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const o = outer.current;
    const t = track.current;
    if (!o || !t) return;
    const wide = window.matchMedia("(min-width: 901px) and (prefers-reduced-motion: no-preference)");
    let distance = 0;

    const measure = () => {
      o.classList.toggle("is-pinned", wide.matches);
      if (!wide.matches) {
        o.style.height = "";
        t.style.transform = "";
        return;
      }
      distance = Math.max(0, t.scrollWidth - window.innerWidth);
      o.style.height = `${distance + window.innerHeight}px`;
      onScroll();
    };
    const onScroll = () => {
      if (!wide.matches) return;
      const top = o.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, -top / Math.max(1, distance)));
      t.style.transform = `translate3d(${-p * distance}px,0,0)`;
      o.style.setProperty("--p", String(p));
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    wide.addEventListener("change", measure);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      wide.removeEventListener("change", measure);
    };
  }, []);

  return (
    <div className="hscroll" ref={outer}>
      <div className="hscroll__pin">
        <div className="hscroll__track" ref={track}>
          <div className="hscroll__intro">
            <h2>Weddings &amp; retreats</h2>
            <p>Lawns, pavilions and a private shore, set up for your occasion.</p>
            <a href="#enquire" className="btn btn--dark">Plan an event</a>
            <span className="hscroll__introimg">
              <Image src="/images/retreats-events/weddings-celebrations/wedding-ceremony-beachfront.avif" alt="Beachfront wedding ceremony set-up" fill sizes="(max-width: 900px) 100vw, 32vw" />
            </span>
          </div>
          {events.map((e, i) => (
            <a key={e.name} href="#enquire" className={`hcard hcard--${i}`}>
              <span className="hcard__img">
                <Image src={e.image} alt={e.name} fill sizes="(max-width: 900px) 100vw, 60vw" />
              </span>
              <span className="hcard__body">
                <strong>{e.name}</strong>
                <span>{e.line}</span>
              </span>
            </a>
          ))}
        </div>
        <div className="hscroll__shore">
          <WaveLines lines={2} height={40} />
          <span className="hscroll__bar" />
        </div>
      </div>
    </div>
  );
}
