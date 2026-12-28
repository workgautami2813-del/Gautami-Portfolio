"use client";

import { useEffect, useRef, useState } from "react";
import Wireframe from "./Wireframe";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const INBOX = "/screens/Inbox%20v3A%20%E2%80%93%20Monochrome.png";

// One project from start to finish: the Apycue Inbox. Every step shows the same work.
const STEPS = [
  ["Ask", "I ask questions until the real problem shows up.", "questions from hotel teams"],
  ["Map", "I plan the user's path before I draw any screen.", "conversation flow"],
  ["Sketch", "I try ideas fast with simple wireframes, Claude and the Figma MCP.", "wireframe"],
  ["Design", "I turn the best idea into a clean screen that matches the rest.", "final UI"],
  ["Ship", "I stay with developers and fix problems before release.", "team takes over"],
];

const QUESTIONS = ["Who needs me right now?", "Is the agent replying, or are we?", "Can I step in when a real person is needed?", "Do I have to read the whole chat?", "Which guests are most likely to book?"];
// Everything heard before the shortlist. A number marks a question that makes the final five;
// each of the others is a smaller version of one of them.
const ASKED = [
  "Did the agent miss anyone?", 0, "Who is replying to this guest?",
  "Is this chat urgent?", 1, "What did the agent promise?",
  "Can I pause the agent?", 2, "Who handled this last?",
  "Did the guest get an answer?", 3, "What dates does the guest want?",
  "Has the guest asked about price?", 4, "Who is waiting the longest?",
  "Can I give the chat back?",
];
// Who is replying, and when. "team" marks the moment a person steps in.
const FLOW = [
  ["Guest", "Asks a question"],
  ["AI agent", "Answers right away"],
  ["AI agent", "Asks for help if it is stuck"],
  ["Hotel team", "Takes over and replies", "team"],
  ["AI agent", "Takes the chat back when done"],
];
// Phones and short screens: nothing is pinned, so nothing gets cut off. Tap a step instead of scrolling.
const COMPACT = "(max-width: 860px), (max-height: 760px)";

const CHECKS = ["Developer notes written", "Built screens match the design", "Problems flagged before release"];

export default function HowIWork() {
  const ref = useRef(null);
  const [p, setP] = useState(0);
  const view = useRef(null);
  const auto = useRef(0);

  // Phones and short screens don't scroll through the steps, so the shortlist plays once when seen.
  useEffect(() => {
    if (!window.matchMedia(COMPACT).matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setP(0.16);
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      let at = 0;
      auto.current = setInterval(() => {
        at += 0.01;
        setP(at);
        if (at >= 0.16) clearInterval(auto.current);
      }, 260);
    }, { threshold: 0.6 });
    seen.observe(view.current);
    return () => {
      seen.disconnect();
      clearInterval(auto.current);
    };
  }, []);

  useEffect(() => {
    const small = window.matchMedia(COMPACT);
    const onScroll = () => {
      if (small.matches) return;
      const box = ref.current.getBoundingClientRect();
      const at = Math.min(1, Math.max(0, -box.top / (box.height - window.innerHeight)));
      setP(Math.round(at * 250) / 250);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const step = Math.min(STEPS.length - 1, Math.floor(p * STEPS.length));
  // During the Design step the wireframe wipes away to show the finished screen.
  const wipe = Math.min(1, Math.max(0, (p * STEPS.length - 3) / 0.7));

  // Ship shows two more states of the same screen.
  const hot = p >= 0.9;
  // Inside Ask: the extra questions drop away one by one, then the five that matter stay.
  const ask = p * STEPS.length;
  const picked = ask >= 0.72;
  const dropped = Math.max(0, Math.floor((ask - 0.18) / 0.05) + 1);
  const label = step === 0 && !picked ? `${ASKED.length - Math.min(dropped, ASKED.length - QUESTIONS.length)} questions, shortlisting` : step === 3 && wipe < 1 ? "wireframe → final UI" : step === 4 && hot ? "hot leads" : STEPS[step][2];

  function go(i) {
    clearInterval(auto.current);
    // Show the finished state of the chosen step straight away.
    if (window.matchMedia(COMPACT).matches) return setP((i + 0.8) / STEPS.length);
    const el = ref.current;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const at = (i + (i === 3 || i === 0 ? 0.8 : 0.4)) / STEPS.length;
    window.scrollTo({ top: top + (el.offsetHeight - window.innerHeight) * at });
  }

  const scene = (i) => `how-scene${step === i || (i === 2 && step === 3) ? " on" : ""}`;

  return (
    <section className="how" id="process" ref={ref} aria-labelledby="how-title">
      <div className="how-stage">
        <div className="how-head">
          <h2 id="how-title">How I work: <span>ask first, draw later.</span></h2>
          <p>Follow one real project: the Apycue Inbox, where hotel teams and an AI agent reply to guests.</p>
        </div>

        <ol className="how-steps">
          {STEPS.map(([name, text], i) => (
            <li key={name} className={i === step ? "on" : i < step ? "done" : ""}>
              <button type="button" aria-current={i === step ? "step" : undefined} onClick={() => go(i)}>
                <small>0{i + 1}</small>{name}
              </button>
              <p>{text}</p>
            </li>
          ))}
        </ol>

        <div className="how-win">
          <div className="how-bar"><i /><i /><i /><span>Apycue Inbox · {label}</span></div>
          <div className="how-view" ref={view}>
            <ul className={`how-scene how-cloud${step === 0 && !picked ? " on" : ""}`} aria-hidden="true">
              {ASKED.map((q, i) => {
                const keep = typeof q === "number";
                const nth = ASKED.slice(0, i).filter((x) => typeof x !== "number").length;
                const cls = keep ? (ask >= 0.18 ? "keep" : "") : nth < dropped ? "out" : "";
                return <li key={i} className={cls}>{keep ? QUESTIONS[q] : q}</li>;
              })}
            </ul>
            <div className={`${scene(0)} how-notes${picked ? " picked" : ""}`}>
              {QUESTIONS.map((q, i) => <span key={q} style={{ "--i": i }}>{q}</span>)}
            </div>
            <ol className={`${scene(1)} how-flow`}>
              {FLOW.map(([who, what, who2], i) => <li key={what} className={who2} style={{ "--i": i }}><b>{i + 1}</b><small>{who}</small><span>{what}</span></li>)}
            </ol>
            <div className={`${scene(2)} how-screen`}>
              <img src={`${base}${INBOX}`} alt="Apycue Inbox with the AI agent answering a guest's question" />
              <div className="flowx-wire how-wire" style={{ clipPath: `inset(0 0 0 ${wipe * 100}%)` }}><Wireframe /></div>
              {wipe > 0 && wipe < 1 && <div className="flowx-scan" style={{ left: `${wipe * 100}%` }} aria-hidden="true" />}
            </div>
            <div className={`${scene(4)} how-ship`}>
              <div className="how-shots">
                <img className={hot ? "" : "on"} src={`${base}/screens/inbox-team.webp`} alt="Apycue Inbox after a staff member took over the conversation" />
                <img className={hot ? "on" : ""} src={`${base}/screens/Inbox%20v3A%20%E2%80%93%20Hot%20leads.png`} alt="Apycue Inbox filtered to the guests most likely to book" />
              </div>
              <ul>
                {CHECKS.map((c, i) => <li key={c} style={{ "--i": i }}><b>✓</b>{c}</li>)}
              </ul>
            </div>
          </div>
        </div>

        <p className="how-caption" aria-live="polite">{STEPS[step][1]}</p>
        <button type="button" className="how-next" onClick={() => go((step + 1) % STEPS.length)}>
          {step === STEPS.length - 1 ? "Start again" : `Next: ${STEPS[step + 1][0]}`} <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}
