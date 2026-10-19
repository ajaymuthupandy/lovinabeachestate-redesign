"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { gallery } from "@/lib/data";

export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + gallery.length) % gallery.length)), []);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [index, close, step]);

  return (
    <>
      <div className="bento">
        {gallery.map((g, i) => (
          <button key={g.src} className={`bento__item bento__item--${i}`} onClick={() => setIndex(i)} data-reveal style={{ "--d": `${(i % 5) * 70}ms` } as React.CSSProperties}>
            <Image src={g.src} alt={g.alt} fill sizes="(max-width: 720px) 50vw, 25vw" />
          </button>
        ))}
      </div>
      {index !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={gallery[index].alt} onClick={close}>
          <div className="lightbox__img" onClick={(e) => e.stopPropagation()}>
            <Image src={gallery[index].src} alt={gallery[index].alt} fill sizes="100vw" />
          </div>
          <button className="lightbox__btn lightbox__prev" onClick={(e) => (e.stopPropagation(), step(-1))} aria-label="Previous photo">
            ‹
          </button>
          <button className="lightbox__btn lightbox__next" onClick={(e) => (e.stopPropagation(), step(1))} aria-label="Next photo">
            ›
          </button>
          <button className="lightbox__btn lightbox__close" onClick={close} aria-label="Close">
            ×
          </button>
          <p className="lightbox__cap">
            {gallery[index].alt} · {index + 1} / {gallery.length}
          </p>
        </div>
      )}
    </>
  );
}
