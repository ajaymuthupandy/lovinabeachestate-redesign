"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { combos, villas, type VillaId } from "@/lib/data";
import { wavePath } from "./Wave";

function useCount(target: number) {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 450);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(a + (target - a) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
      else from.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      from.current = target;
    };
  }, [target]);
  return value;
}

/** Where each villa sits on the drawn site plan: two on the shore, one on the hill. */
const plan: Record<VillaId, { x: number; y: number; s: number }> = {
  1: { x: 112, y: 166, s: 1 },
  2: { x: 288, y: 170, s: 0.82 },
  3: { x: 196, y: 78, s: 1.25 },
};

/** Pointer shortcut only; the buttons below are the accessible controls. */
function SitePlan({ picked, toggle }: { picked: VillaId[]; toggle: (id: VillaId) => void }) {
  return (
    <svg className="plan" viewBox="0 0 400 290" aria-hidden="true">
      <path className="plan__hill" d="M0 118 C70 52 170 28 260 42 C320 50 370 74 400 96 L400 0 L0 0 Z" />
      <path className="plan__path" d="M196 104 C190 130 150 140 132 158 M196 104 C220 130 260 140 280 160" />
      <rect className="plan__sand" x="0" y="190" width="400" height="22" />
      <rect className="plan__sea" x="0" y="212" width="400" height="78" />
      {[226, 242, 258].map((y, i) => (
        <path
          key={y}
          className="plan__wave"
          d={wavePath(800, 32 + i * 8, 4, y)}
          style={{ "--period": `${-(32 + i * 8) * 4}px`, "--dur": `${6 + i * 3}s` } as React.CSSProperties}
        />
      ))}
      <text className="plan__label" x="14" y="28">The hill</text>
      <text className="plan__label" x="14" y="282">The shore · the sea</text>
      {villas.map((v) => {
        const { x, y, s } = plan[v.id];
        const on = picked.includes(v.id);
        return (
          <g
            key={v.id}
            className={`plan__villa ${on ? "is-on" : ""}`}
            transform={`translate(${x} ${y}) scale(${s})`}
            onClick={() => toggle(v.id)}
          >
            <ellipse className="plan__halo" cx="0" cy="4" rx="46" ry="30" />
            <path className="plan__roof" d="M-38 0 L-14 -24 L14 -24 L38 0 Z" />
            <rect className="plan__body" x="-26" y="0" width="52" height="16" />
            <text className="plan__name" x="0" y={30 + 8 / s} textAnchor="middle" style={{ fontSize: `${12 / s}px` }}>
              Villa {v.id}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function EstateBuilder() {
  const [picked, setPicked] = useState<VillaId[]>([1, 3]);
  const key = [...picked].sort().join("");
  const combo = combos[key];
  const beds = useCount(combo.bedrooms);
  const guests = useCount(combo.guests);

  const toggle = (id: VillaId) =>
    setPicked((p) => (p.includes(id) ? (p.length > 1 ? p.filter((x) => x !== id) : p) : [...p, id]));

  const enquire = () => {
    window.dispatchEvent(new CustomEvent("lovina:choose", { detail: combo.name }));
  };

  return (
    <div className="builder">
      <div className="builder__side">
        <SitePlan picked={picked} toggle={toggle} />
        <div className="builder__picks" role="group" aria-label="Choose villas">
          {villas.map((v) => {
            const on = picked.includes(v.id);
            return (
              <button key={v.id} className={`pick ${on ? "is-on" : ""}`} aria-pressed={on} onClick={() => toggle(v.id)}>
                <span className="pick__img">
                  <Image src={v.image} alt="" fill sizes="(max-width: 720px) 30vw, 100px" />
                </span>
                <span className="pick__text">
                  <strong>{v.name.replace("The ", "")}</strong>
                  <span>{v.bedrooms} bedrooms</span>
                </span>
                <span className="pick__tick" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>

      <div className="builder__result" aria-live="polite">
        {Object.values(combos).map((c) => (
          <Image
            key={c.key}
            src={c.image}
            alt={c.key === key ? c.name : ""}
            fill
            sizes="(max-width: 900px) 100vw, 62vw"
            className={c.key === key ? "is-shown" : ""}
          />
        ))}
        <div className="builder__card">
          <h3>{combo.name}</h3>
          <p>{combo.line}</p>
          <dl className="builder__nums">
            <div>
              <dt>Bedrooms</dt>
              <dd>{beds}</dd>
            </div>
            <div>
              <dt>Guests</dt>
              <dd>{guests}</dd>
            </div>
            <div>
              <dt>Private pools</dt>
              <dd>{picked.length}</dd>
            </div>
          </dl>
          <a href="#enquire" className="btn btn--gold" onClick={enquire}>
            Enquire about this stay
          </a>
        </div>
      </div>
    </div>
  );
}
