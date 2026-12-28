"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import CardArt from "./CardArt";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Cards stick and pile up. The one underneath shrinks and dims while the next slides over it.
export default function WorkStack({ projects }) {
  const ref = useRef(null);

  // Each screenshot keeps its own shape, so hovering can show the whole screen.
  useEffect(() => {
    ref.current.querySelectorAll(".sc-art img").forEach((img) => {
      const set = () => img.naturalHeight && img.style.setProperty("--r", (img.naturalWidth / img.naturalHeight).toFixed(4));
      if (img.complete) set();
      else img.addEventListener("load", set, { once: true });
    });
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = [...ref.current.querySelectorAll(".sc")];
    const clamp = (v) => Math.min(1, Math.max(0, v));
    const update = () => {
      const vh = window.innerHeight;
      cards.forEach((card, i) => {
        const box = card.getBoundingClientRect();
        const next = cards[i + 1];
        const stacked = getComputedStyle(card).position === "sticky";
        const cover = next && stacked ? clamp((box.top + box.height - next.getBoundingClientRect().top) / box.height) : 0;
        card.style.setProperty("--cover", cover.toFixed(3));
        card.style.setProperty("--par", (clamp((vh - box.top) / vh) - 0.5).toFixed(3));
        if (box.top < vh * 0.8) card.classList.add("in");
      });
    };
    ref.current.classList.add("live");
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const count = String(projects.length).padStart(2, "0");

  return (
    <div className="stack" ref={ref}>
      {projects.map((p, i) => (
        <Link key={p.slug} className={`sc c-${p.color}`} style={{ "--i": i }} href={`/work/${p.slug}/`}>
          <div className="sc-text">
            <div className="sc-top"><span>{String(i + 1).padStart(2, "0")} / {count}</span><span>{p.period}</span></div>
            <div className="sc-mid">
              <h3>{p.cardTitle}</h3>
              <p>{p.cardText}</p>
              <div className="chips">{p.tags.split(" · ").map((t) => <span className="chip" key={t}>{t}</span>)}</div>
            </div>
            <span className="sc-go">Read case study →</span>
          </div>
          <div className={`sc-art${p.cardImage ? "" : " drawn"}`} aria-hidden={p.cardImage ? undefined : true}>
            <div className="sc-par">
              {p.cardImage ? <img src={`${base}${p.cardImage.src}`} alt={p.cardImage.alt} width="1280" height="720" /> : <CardArt type={p.art} />}
            </div>
          </div>
          <span className="sc-view" aria-hidden="true">View case →</span>
        </Link>
      ))}
    </div>
  );
}
