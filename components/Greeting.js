"use client";

import { useEffect, useState } from "react";

// The greeting follows the visitor's own clock.
function greetingFor(hour) {
  if (hour >= 5 && hour < 12) return "Good Morning";
  if (hour >= 12 && hour < 17) return "Good Afternoon";
  return "Good Evening";
}

// Small pixel cup: [x, y, width, height]
const CUP = [[2, 6, 10, 2], [2, 8, 2, 5], [10, 8, 2, 5], [4, 12, 6, 2], [12, 8, 3, 1], [14, 9, 1, 2], [12, 11, 2, 1], [0, 15, 14, 1]];
const STEAM = [[4, 1], [5, 2], [4, 3], [8, 0], [9, 1], [8, 2]];

export default function Greeting() {
  const [greeting, setGreeting] = useState("Hello");

  useEffect(() => {
    const update = () => setGreeting(greetingFor(new Date().getHours()));
    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <p className="hello">
      <svg viewBox="0 0 16 16" width="24" height="24" aria-hidden="true" shapeRendering="crispEdges">
        <g className="hello-steam">{STEAM.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />)}</g>
        {CUP.map(([x, y, w, h]) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} />)}
      </svg>
      <span><b>{greeting}</b> from Surat</span>
    </p>
  );
}
