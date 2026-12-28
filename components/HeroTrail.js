"use client";
import { useEffect, useRef } from "react";

// A short trail of squares that follows the mouse across a maroon section. Mouse only.
// The canvas may be wider than its section, so the mouse is tracked against the canvas itself.
const CELL = 24;
const COLOURS = ["#FF5A1F", "#FF8A5C", "#F4F2EC", "#D4ADA9"];
const LIFE = 650;

// `skip` is a selector for something the squares must stay off.
export default function HeroTrail({ skip }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    const trail = [];
    let frame = 0;
    let count = 0;

    const size = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * scale;
      canvas.height = canvas.clientHeight * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
    };

    const draw = () => {
      const now = performance.now();
      while (trail.length && now - trail[0].at > LIFE) trail.shift();
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      for (const t of trail) {
        ctx.globalAlpha = 1 - (now - t.at) / LIFE;
        ctx.fillStyle = t.colour;
        ctx.fillRect(t.x * CELL, t.y * CELL, CELL - 2, CELL - 2);
      }
      frame = trail.length ? requestAnimationFrame(draw) : 0;
    };

    const move = (event) => {
      const box = canvas.getBoundingClientRect();
      const inside = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
      if (!inside) return;
      const off = skip && canvas.parentElement.querySelector(skip)?.getBoundingClientRect();
      const x = Math.floor((event.clientX - box.left) / CELL);
      const y = Math.floor((event.clientY - box.top) / CELL);
      if (off) {
        // Leave out any square that would touch the skipped area.
        const left = box.left + x * CELL;
        const top = box.top + y * CELL;
        if (left + CELL > off.left && left < off.right && top + CELL > off.top && top < off.bottom) return;
      }
      const last = trail[trail.length - 1];
      if (last && last.x === x && last.y === y) return;
      trail.push({ x, y, at: performance.now(), colour: COLOURS[count++ % COLOURS.length] });
      if (trail.length > 14) trail.shift();
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const observer = new ResizeObserver(size);
    observer.observe(canvas);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, [skip]);

  return <canvas ref={ref} className="hero-trail" aria-hidden="true" />;
}
