"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// Stages and decisions come from the booking engine case study. The chart is a picture of the idea, not measured data.
const STAGES = [
  ["Search", "“Are rooms free on my dates?”"],
  ["Choose a room", "“Which room is right for us?”"],
  ["Add extras", "“What will it cost in total?”"],
  ["Pay", "“Can I pay at the hotel?”"],
  ["Confirm", "“Is my booking done?”"],
];

// Points in a 1000 x 200 box, one per stage column.
const DOTS = [[0, 30], [200, 44], [400, 58], [600, 70], [800, 80]];

const CARDS = [
  ["Keep it short", "Search, pick a room, add extras and details, then confirm. Four steps from the home page.", "steps"],
  ["Always show the price", "A summary on desktop and a total bar on mobile keep the price in view. A small timer shows how long it is held.", "price"],
  ["Make offers easy", "Each coupon is a ticket with a clear Apply button. When applied, it turns green and shows what the guest saves.", "coupon"],
  ["Plan for the no", "If no rooms are free, the page says so and suggests nearby dates, so the guest does not start again.", "dates"],
];

function Art({ type }) {
  if (type === "steps")
    return <div className="j-art j-steps">{[1, 2, 3, 4].map((n) => <span key={n} style={{ "--i": n - 1 }}>{n}</span>)}</div>;
  if (type === "price")
    return <div className="j-art"><span className="j-pill dark">Total stays in view</span><span className="j-pill j-timer">Price held<i /></span></div>;
  if (type === "coupon")
    return <div className="j-art"><span className="j-pill j-was">Coupon · Apply</span><span className="j-pill good">✓ Applied, you save</span></div>;
  return <div className="j-art"><span className="j-pill j-none">No rooms on your dates</span><div className="j-dates">{["Day before", "Next day", "+2 days"].map((d, i) => <span key={d} style={{ "--i": i }}>{d}</span>)}</div></div>;
}

export default function Journey({ inCaseStudy }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setOn(true), { threshold: 0.15 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const line = "M0 30 C100 36 120 40 200 44 S320 54 400 58 S520 66 600 70 S720 78 800 80 S940 82 1000 82";

  return (
    <section className={`journey${on ? " play" : ""}`} ref={ref} aria-labelledby="journey-title">
      <div className="j-head">
        <h2 id="journey-title">Direct booking, <span>end to end.</span></h2>
        <p>On the booking engine I designed the whole path, from picking dates to the confirmation, on desktop and mobile. At each stage the page has to answer one guest question.</p>
      </div>

      <div className="j-chart">
        <div className="j-plot">
          <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
            <path className="j-fill" d={`${line} L1000 200 L0 200 Z`} />
            <path className="j-leaky" d="M0 30 C100 34 140 36 200 44 C290 70 340 130 460 148 S700 160 1000 168" />
            <path className="j-line" d={line} />
          </svg>
          {DOTS.map(([x, y], i) => <i key={x} className="j-dot" style={{ left: `${x / 10}%`, top: `${y / 2}%`, "--i": i }} />)}
          <i className="j-drop" style={{ left: "29%", top: "46%" }} />
          <span className="j-flag">↗ guests leave for a travel site</span>
          <span className="j-key clear">clear flow</span>
          <span className="j-key leaky">confusing flow</span>
        </div>
        <ol className="j-stages">
          {STAGES.map(([name, q], i) => (
            <li key={name} style={{ "--i": i }}><small>0{i + 1} · {name}</small>{q}</li>
          ))}
        </ol>
      </div>
      <p className="j-note">Illustration of the idea, not measured data.</p>

      <div className="j-cards">
        {CARDS.map(([title, text, art], i) => (
          <div className="j-card" key={title} style={{ "--i": i }}>
            <Art type={art} />
            <b className="j-num">0{i + 1}</b>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
      {!inCaseStudy && <Link className="btn" href="/work/booking-engine/">See the booking engine case study</Link>}
    </section>
  );
}
