"use client";

import { useRef, useState } from "react";

// Slight angles so the board looks like a real working session.
const TILT = [-3, 2, -1.5, 3, 1.5, -2.5, 2.5, -1];

export default function DoBoard({ title, groups }) {
  const [moved, setMoved] = useState({});
  const [tidy, setTidy] = useState(false);
  const drag = useRef(null);

  function down(e, id) {
    // Touch is left alone so the page still scrolls.
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const at = moved[id] || { x: 0, y: 0 };
    drag.current = { id, x: e.clientX - at.x, y: e.clientY - at.y };
    setTidy(false);
  }

  function move(e) {
    const d = drag.current;
    if (!d) return;
    setMoved((all) => ({ ...all, [d.id]: { x: e.clientX - d.x, y: e.clientY - d.y } }));
  }

  const up = () => (drag.current = null);

  function toggle() {
    setMoved({});
    setTidy(!tidy);
  }

  return (
    <article className={`kit-card board${tidy ? " tidy" : ""}`}>
      <header>
        <h3>{title}</h3>
        <p>Drag the notes around</p>
        <button type="button" onClick={toggle}>{tidy ? "Mess it up" : "Tidy up"}</button>
      </header>
      <div className="board-cols">
        {groups.map(([group, items], g) => (
          <section key={group}>
            <h4>{group}</h4>
            <ul>
              {items.map((item, i) => {
                const id = `${g}-${i}`;
                const at = moved[id];
                return (
                  <li
                    key={item}
                    className={at ? "moved" : ""}
                    style={{ "--tilt": `${TILT[(g * 3 + i) % TILT.length]}deg`, translate: at ? `${at.x}px ${at.y}px` : undefined }}
                    onPointerDown={(e) => down(e, id)}
                    onPointerMove={move}
                    onPointerUp={up}
                    onPointerCancel={up}
                  >
                    {item}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
      <span className="board-cursor" aria-hidden="true">
        <svg viewBox="0 0 16 16" width="18" height="18"><path d="M1 1l5 14 2.4-6L15 6.6z" /></svg>
        <b>Gautami</b>
      </span>
    </article>
  );
}
