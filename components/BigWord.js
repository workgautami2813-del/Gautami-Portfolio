"use client";

import { useEffect, useRef } from "react";

// Colour blobs in the portfolio's colours: [colour, offset x, offset y, radius], in the drawing's 1000 x 290 units.
const BLOBS = [
  ["#BF471C", 0, 0, 260], // accent orange
  ["#FFFFFF", 150, -40, 150], // cream
  ["#6E6E73", -170, 20, 200], // muted grey
  ["#BF471C", -80, -30, 150],
];

const WORD = { x: 500, y: 214, textLength: 990, lengthAdjust: "spacingAndGlyphs", textAnchor: "middle" };

export default function BigWord({ text }) {
  const svg = useRef(null);
  const blobs = useRef([]);

  useEffect(() => {
    const el = svg.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const at = { x: 500, y: 145 };
    const to = { x: 500, y: 145 };
    let frame = 0;
    let active = false;

    const draw = (time) => {
      at.x += (to.x - at.x) * (still ? 1 : 0.09);
      at.y += (to.y - at.y) * (still ? 1 : 0.09);
      BLOBS.forEach(([, dx, dy], i) => {
        const drift = still ? 0 : 45;
        blobs.current[i].setAttribute("cx", at.x + dx + Math.sin(time / 700 + i * 2) * drift);
        blobs.current[i].setAttribute("cy", at.y + dy + Math.cos(time / 900 + i * 2) * drift);
      });
      frame = active ? requestAnimationFrame(draw) : 0;
    };

    const move = (e) => {
      const box = el.getBoundingClientRect();
      to.x = ((e.clientX - box.left) / box.width) * 1000;
      to.y = ((e.clientY - box.top) / box.height) * 290;
      if (!active) {
        active = true;
        at.x = to.x;
        at.y = to.y;
        el.classList.add("lit");
        frame = requestAnimationFrame(draw);
      }
    };
    const leave = () => {
      active = false;
      cancelAnimationFrame(frame);
      el.classList.remove("lit");
    };

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerdown", move);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointercancel", leave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerdown", move);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointercancel", leave);
    };
  }, []);

  return (
    <svg ref={svg} className="bigword" viewBox="0 0 1000 290" role="img" aria-label={text}>
      <defs>
        <clipPath id="bigword-clip"><text {...WORD}>{text}</text></clipPath>
        {BLOBS.map(([colour], i) => (
          <radialGradient key={i} id={`blob-${i}`}>
            <stop offset="0" stopColor={colour} />
            <stop offset=".45" stopColor={colour} stopOpacity=".9" />
            <stop offset="1" stopColor={colour} stopOpacity="0" />
          </radialGradient>
        ))}
      </defs>
      {/* Filled with the background, so only the outer outline of each letter shows. */}
      <text className="bigword-line" {...WORD}>{text}</text>
      <g className="bigword-colour" clipPath="url(#bigword-clip)">
        {BLOBS.map(([colour, , , r], i) => (
          <circle key={i} ref={(node) => { blobs.current[i] = node; }} r={r} cx="500" cy="145" fill={`url(#blob-${i})`} />
        ))}
      </g>
    </svg>
  );
}
