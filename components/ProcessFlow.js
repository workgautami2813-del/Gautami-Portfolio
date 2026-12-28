"use client";

import { useEffect, useRef, useState } from "react";
import Wireframe from "./Wireframe";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const STEPS = ["Listen", "Think", "Design", "Ship", "Measure"];
const STARTS = [0, 0.2, 0.4, 0.63, 0.82];
const JUMPS = [0.18, 0.36, 0.48, 0.78, 0.97];
const LINES = [
  "Requests from the front desk to the founders. Only some of them help a guest book.",
  "Cut the noise. Keep what helps the staff act fast and trust the agent.",
  "One Inbox that answers all six, from layout to final screens.",
  "Notes for developers, build checked, released.",
  "Every need comes back as something on the screen.",
];

// scatter: [left %, top %] while listening. tilt in degrees.
// keep notes also have: side, row, the answer on screen, the part of the screenshot to outline
// [x, y, width, height] and an empty spot beside it for its number (screenshot units, 2576 x 1449).
const NOTES = [
  { who: "Front desk", text: "Who needs me right now?", at: [1, 8], tilt: -3, side: 0, row: 2, big: "Needs you", small: "sits at the top of the list", box: [120, 300, 175, 36], chip: [326, 318] },
  { who: "Founders", text: "Show every step the AI takes.", at: [27, 0], tilt: 3 },
  { who: "Sales", text: "Which guests are most likely to book?", at: [53, 7], tilt: -2, side: 0, row: 0, big: "Hot leads", small: "one tab shows them", box: [510, 147, 125, 45], chip: [657, 170] },
  { who: "Marketing", text: "Add a chart to the Inbox.", at: [76, 3], tilt: 2 },
  { who: "Hotel team", text: "Messages come from WhatsApp, the website and calls.", at: [6, 39], tilt: 2, side: 0, row: 1, big: "3 → 1", small: "channels in one list", box: [139, 222, 236, 45], chip: [412, 244] },
  { who: "Front desk", text: "Let me step in when a real person is needed.", at: [33, 30], tilt: -2, side: 1, row: 0, big: "1 click", small: "Take over pauses the agent", box: [1857, 140, 168, 59], chip: [2048, 170] },
  { who: "Developers", text: "Send a popup for every new message.", at: [61, 37], tilt: 4 },
  { who: "Hotel team", text: "Is the agent replying, or are we?", at: [75, 58], tilt: -3, side: 1, row: 1, big: "Always shown", small: "on every chat and message", box: [966, 140, 192, 30], chip: [1190, 155] },
  { who: "Hotel owner", text: "Let the agent offer any discount.", at: [2, 72], tilt: -2 },
  { who: "Hotel team", text: "Don't make us read the whole chat.", at: [28, 63], tilt: 3, side: 1, row: 2, big: "Summary", small: "beside every chat", box: [2098, 440, 138, 34], chip: [2266, 457] },
  { who: "Sales", text: "Add more filters. All of them.", at: [53, 75], tilt: -3 },
  { who: "Founders", text: "Make staff approve every reply.", at: [72, 84], tilt: 2 },
];

const SCREENS = [
  { tab: "Agent answers", src: "/screens/Inbox%20v3A%20%E2%80%93%20Monochrome.png", alt: "Apycue Inbox with the AI agent answering a guest's room question" },
  { tab: "Team takes over", src: "/screens/inbox-team.webp", alt: "Apycue Inbox after a staff member took over the conversation" },
  { tab: "Hot leads", src: "/screens/Inbox%20v3A%20%E2%80%93%20Hot%20leads.png", alt: "Apycue Inbox filtered to the guests most likely to book" },
];

const CHECKS = [["Design review", "me"], ["Developer notes", "written"], ["Built screens", "match the design"], ["UX and flow issues", "flagged"]];

const BAR = 44;

// `home` uses the home page heading, lined up on the left.
export default function ProcessFlow({ home }) {
  const ref = useRef(null);
  const canvas = useRef(null);
  const [p, setP] = useState(0);
  const [seen, setSeen] = useState(false);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    // Both can still fire while leaving the page, when the element is already gone.
    const onScroll = () => {
      if (!ref.current) return;
      const box = ref.current.getBoundingClientRect();
      if (box.top < window.innerHeight * 0.6) setSeen(true);
      const at = Math.min(1, Math.max(0, -box.top / (box.height - window.innerHeight)));
      setP(Math.round(at * 250) / 250);
    };
    const measure = () => canvas.current && setSize({ w: canvas.current.clientWidth, h: canvas.current.clientHeight });
    const ro = new ResizeObserver(measure);
    ro.observe(canvas.current);
    measure();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function go(i) {
    const el = ref.current;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (el.offsetHeight - window.innerHeight) * JUMPS[i] });
  }

  const step = STARTS.reduce((s, from, i) => (p >= from ? i : s), 0);
  const struck = p >= 0.22;
  const dropped = p >= 0.28;
  const sorted = p >= 0.33;
  // Design: the wipe turns the wireframe into the finished screen, then the other screens follow.
  const wipe = step < 2 ? 0 : Math.min(1, Math.max(0, (p - 0.42) / 0.13));
  const wire = wipe < 1;
  const screen = step === 2 ? (p >= 0.6 ? 2 : p >= 0.565 ? 1 : 0) : 0;
  const shipping = step === 3 && p >= 0.68;
  const measuring = step === 4;
  const shown = !seen ? 0 : Math.min(NOTES.length, 3 + Math.floor(p / 0.015));

  // Layout in pixels, so the notes and the dashed lines always meet.
  const { w, h } = size;
  const narrow = w < 720;
  const winW = narrow ? w : Math.min(w * 0.64, ((h - BAR) * 16) / 9);
  const winH = (winW * 9) / 16 + BAR;
  const winX = (w - winW) / 2;
  const winY = narrow ? 0 : (h - winH) / 2;
  const noteW = narrow ? (w - 8) / 2 : Math.min(215, winX - 12);

  const place = (n, i) => {
    if (!sorted || n.side === undefined) {
      if (narrow) return { x: (i % 2) * (noteW + 8), y: Math.floor(i / 2) * (h / 6), tilt: n.tilt / 2 };
      return { x: (n.at[0] / 100) * w, y: (n.at[1] / 100) * h, tilt: n.tilt };
    }
    if (narrow) return { x: n.side * (noteW + 8), y: winH + 8 + n.row * ((h - winH - 8) / 3), tilt: 0 };
    return { x: n.side ? w - noteW : 0, y: Math.max(0, h / 2 - 255) + n.row * Math.min(175, h / 3), tilt: n.tilt / 2 };
  };

  const badge = step === 0 ? `${shown} new requests` : step === 1 ? (sorted ? "6 that matter" : `${NOTES.length} requests`) : step === 2 ? (wipe === 0 ? "Wireframe" : wire ? "Wireframe → final UI" : SCREENS[screen].tab) : step === 3 ? (p >= 0.74 ? "0 open · shipped ✓" : "6 that matter") : "10+ hotels in year one";

  return (
    <section className={`flowx${home ? " home-flow" : ""}`} id="process" ref={ref} aria-labelledby="process-title">
      <div className="flowx-stage">
        {home
          ? <h2 id="process-title">How I work: <span>ask first, draw later.</span></h2>
          : <h2 id="process-title">One designer, <span>one job:</span> an inbox hotel staff can trust.</h2>}
        {home && <p className="flowx-sub">Follow one real project: the Apycue Inbox, where hotel teams and an AI agent reply to guests.</p>}
        <ol className="flowx-steps">
          {STEPS.map((name, i) => (
            <li key={name} className={i <= step ? "passed" : ""}>
              <button type="button" className={i === step ? "on" : i < step ? "done" : ""} aria-current={i === step ? "step" : undefined} onClick={() => go(i)}>{name}</button>
            </li>
          ))}
        </ol>

        <div className="flowx-canvas" ref={canvas}>
          {w > 0 && (
            <>
              <div className="flowx-win" style={{ left: winX, top: winY, width: winW, height: winH }}>
                <div className="flowx-bar"><i /><i /><i /><span>Apycue · Inbox · sample requests</span><b>{badge}</b></div>
                <div className="flowx-screen">
                  {SCREENS.map((s, i) => (
                    <img key={s.src} src={`${base}${s.src}`} alt={s.alt} className={i === screen ? "on" : ""} aria-hidden={i !== screen} />
                  ))}
                  {wire && (
                    <div className={`flowx-wire${step < 2 ? " ghost" : ""}`} style={{ clipPath: `inset(0 0 0 ${wipe * 100}%)` }}>
                      <Wireframe />
                    </div>
                  )}
                  {wipe > 0 && wire && <div className="flowx-scan" style={{ left: `${wipe * 100}%` }} aria-hidden="true" />}
                </div>
              </div>

              <div className={`tally ${step === 1 && sorted ? "on" : ""}`} style={{ top: winY + winH / 2 }} aria-hidden={!(step === 1 && sorted)}>
                <b>6 <span>/ {NOTES.length}</span></b>requests that matter
              </div>

              <ul className="notes">
                {NOTES.map((n, i) => {
                  const keep = n.side !== undefined;
                  const at = place(n, i);
                  const visible = i < shown && !(dropped && !keep) && step !== 3 && !(narrow && step === 2);
                  return (
                    <li
                      key={n.text}
                      className={`${struck && !keep ? "struck" : ""} ${dropped && !keep ? "fall" : ""}`}
                      style={{ width: noteW, translate: `${at.x}px ${at.y}px`, rotate: `${at.tilt}deg`, opacity: visible ? (step === 2 ? 0.25 : 1) : 0, transitionDelay: `${sorted && keep ? n.row * 70 : 0}ms` }}
                    >
                      <small>{measuring && keep && !narrow && <em>{n.side * 3 + n.row + 1}</em>}{n.who}</small>
                      {!(narrow && measuring) && n.text}
                      {measuring && keep && <span className="answer pop" style={{ "--d": `${n.row * 160}ms` }}><b>{n.big}</b>{n.small}</span>}
                    </li>
                  );
                })}
              </ul>

              {measuring && !narrow && (
                <svg className="wires" width={w} height={h} aria-hidden="true">
                  {NOTES.filter((n) => n.side !== undefined).map((n, i) => {
                    // The dotted line stops at the window edge, so it never covers the screen.
                    const scale = winW / 2576;
                    const [bx, by, bw, bh] = n.box;
                    const from = place(n);
                    const x1 = n.side ? from.x : from.x + noteW;
                    const y1 = from.y + 30;
                    const x2 = n.side ? winX + winW : winX;
                    // Two targets on the right share a height, so the second end sits a little lower.
                    const y2 = winY + BAR + (by + bh / 2) * scale + (n.side && n.row === 1 ? 26 : 0);
                    return (
                      <g key={n.text} className="pop" style={{ "--d": `${500 + i * 130}ms` }}>
                        <line x1={x1} y1={y1} x2={x2} y2={y2} />
                        <circle cx={x2} cy={y2} r="5" />
                        <rect x={winX + bx * scale} y={winY + BAR + by * scale} width={bw * scale} height={bh * scale} rx="4" />
                        <circle cx={winX + n.chip[0] * scale} cy={winY + BAR + n.chip[1] * scale} r="8" />
                        <text x={winX + n.chip[0] * scale} y={winY + BAR + n.chip[1] * scale}>{n.side * 3 + n.row + 1}</text>
                      </g>
                    );
                  })}
                </svg>
              )}

              {shipping && (
                <div className="ship pop" style={{ top: winY + BAR + 16 }}>
                  <small>Apycue · Inbox</small>
                  <h3>Group chats, take over, hot leads</h3>
                  <ul>
                    {CHECKS.map(([name, state], i) => (
                      <li key={name} className="pop" style={{ "--d": `${200 + i * 220}ms` }}><b>✓</b>{name}<span>{state}</span></li>
                    ))}
                  </ul>
                  <p className="pop" style={{ "--d": "1150ms" }}>Released ✓</p>
                </div>
              )}
            </>
          )}
        </div>
        <p className="flowx-caption" aria-live="polite"><strong>{STEPS[step]}.</strong> {LINES[step]}</p>
      </div>
    </section>
  );
}
