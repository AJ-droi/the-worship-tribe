"use client";

import { useRef } from "react";
import Photo from "./Photo";
import { Arrow, ArrowLeft } from "./Icons";
import { ministries } from "@/content/site";

export default function Ministries() {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".m-card");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 320) + 24), behavior: "smooth" });
  };

  return (
    <section className="section" id="ministries">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <p className="eyebrow">{ministries.eyebrow}</p>
            <h2>{ministries.title}</h2>
          </div>
          <div className="slider-arrows">
            <button type="button" onClick={() => scroll(-1)} aria-label="Previous ministries"><ArrowLeft /></button>
            <button type="button" onClick={() => scroll(1)} aria-label="Next ministries"><Arrow /></button>
          </div>
        </div>
      </div>
      <div className="m-track" ref={track} tabIndex={0} aria-label="Ministries">
        {ministries.items.map((m, i) => (
          <article key={m.name} className="m-card">
            <Photo name={m.image} className="ratio-4x3" sizes="(max-width: 768px) 85vw, 420px" />
            <div className="m-body">
              <span className="m-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{m.name}</h3>
              <p>{m.text}</p>
              <a href="#involved" className="text-link">Get involved <Arrow /></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
