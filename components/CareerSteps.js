"use client";

import { useEffect, useRef } from "react";

// Experience as a staircase: oldest role at the bottom left, current role at the top right.
export default function CareerSteps({ items }) {
  const steps = [...items].reverse();
  const list = useRef(null);

  // Each step draws itself the first time it scrolls into view.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nodes = [...list.current.children];
    const seen = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove("wait");
          seen.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -15% 0px" }
    );
    nodes.forEach((li) => {
      li.classList.add("wait");
      seen.observe(li);
    });
    return () => seen.disconnect();
  }, []);

  return (
    <ol ref={list} className="steps" style={{ "--count": steps.length }}>
      {steps.map((x, i) => (
        <li key={x.when} className={x.current ? "on" : ""} style={{ "--down": steps.length - 1 - i, "--i": i }}>
          <i className="rise" aria-hidden="true" />
          <i className="tread" aria-hidden="true" />
          <p className="step-year">{x.when.split(" – ")[0].split(" ")[1]}</p>
          <h3>{x.company}</h3>
          <p className="step-role">{x.role}</p>
          <p className="step-when">{x.when}{x.current && <em>Current</em>}</p>
          <p className="step-text">{x.text}</p>
        </li>
      ))}
    </ol>
  );
}
