"use client";

import { useEffect, useRef, useState } from "react";

const ABOUT = {
  "Discover": "I learn who the users are and what problem is worth solving.",
  "Define": "I agree on the goal, the user's path and how we will know it worked.",
  "Design and test": "I sketch ideas, test them with people and fix what confuses them.",
  "Visual design and systems": "I make it look consistent and easy to use on every screen size.",
  "Deliver and improve": "I work with developers until it ships, then improve it with real feedback.",
};

// Each skill group is a big line. The one in view gets "selected", like a layer on a design canvas.
export default function WhatIDo({ groups }) {
  const list = useRef(null);
  const [on, setOn] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!list.current) return; // leaving the page
      const rows = [...list.current.children];
      const middle = window.innerHeight * 0.5;
      let best = 0;
      rows.forEach((row, i) => {
        if (row.getBoundingClientRect().top < middle) best = i;
      });
      setOn(best);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
    <ol className="do" ref={list}>
      {groups.map(([group, items], i) => (
        <li key={group} data-on={i === on} onPointerEnter={() => setOn(i)}>
          <span className="do-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          <h3>
            <span className="do-frame">
              {group}
              <i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" />
              <span className="do-cursor" aria-hidden="true">
                <svg viewBox="0 0 16 16" width="18" height="18"><path d="M1 1l5 14 2.4-6L15 6.6z" /></svg>
                <b>Gautami</b>
              </span>
            </span>
          </h3>
          <div className="do-detail">
            <p>{ABOUT[group]}</p>
            <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </li>
      ))}
    </ol>
    <p className="do-along">All along the way: stakeholder management, mentoring designers and AI-assisted design.</p>
    </>
  );
}
