"use client";

import { useEffect, useRef } from "react";

const GAP = 18; // space between dots
const REACH = 190; // how far the glow spreads

// A quiet grid of dots. An orange glow follows the pointer, and wanders by itself when nobody is pointing.
export default function DotGrid() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const box = canvas.parentElement;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, frame = 0, seen = false, last = -1e9;
    const at = { x: 0, y: 0 }, to = { x: 0, y: 0 };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          const t = still ? 0 : Math.max(0, 1 - Math.hypot(x - at.x, y - at.y) / REACH);
          ctx.fillStyle = t ? `rgba(${255}, ${Math.round(255 - 150 * Math.min(1, t * 2))}, ${Math.round(255 - 195 * Math.min(1, t * 2))}, ${0.13 + t * 0.87})` : "rgba(255,255,255,.13)";
          ctx.beginPath();
          ctx.arc(x, y, 1.1 + t * t * 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = (now) => {
      if (now - last > 2500) {
        to.x = w * (0.5 + 0.4 * Math.sin(now / 2300));
        to.y = h * (0.5 + 0.38 * Math.sin(now / 1500));
      }
      at.x += (to.x - at.x) * 0.09;
      at.y += (to.y - at.y) * 0.09;
      draw();
      frame = requestAnimationFrame(tick);
    };

    const size = () => {
      const dpr = window.devicePixelRatio || 1;
      w = box.clientWidth;
      h = box.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const move = (e) => {
      const r = box.getBoundingClientRect();
      to.x = e.clientX - r.left;
      to.y = e.clientY - r.top;
      last = performance.now();
    };

    size();
    const resize = new ResizeObserver(size);
    resize.observe(box);
    // Only animate while the panel is on screen.
    const view = new IntersectionObserver(([entry]) => {
      if (still || entry.isIntersecting === seen) return;
      seen = entry.isIntersecting;
      if (seen) frame = requestAnimationFrame(tick);
      else cancelAnimationFrame(frame);
    });
    view.observe(box);
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerdown", move);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      view.disconnect();
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerdown", move);
    };
  }, []);

  return <canvas ref={ref} className="dotgrid" aria-hidden="true" />;
}
