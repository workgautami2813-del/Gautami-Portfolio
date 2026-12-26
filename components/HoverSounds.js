"use client";

import { useEffect, useRef, useState } from "react";

// Sounds are made in the browser, so there are no audio files.
// [start pitch, end pitch, length in seconds, volume]
const SOUNDS = {
  tick: [1500, 1100, 0.045, 0.035], // buttons and links
  pop: [520, 340, 0.11, 0.05], // cards
  note: [880, 990, 0.07, 0.03], // notes, chips and small items
};

const TARGETS = [
  ["pop", ".sc, .j-card, .earlier, .proof > div, .impact > div, .card, .screen a, .polaroid"],
  ["note", ".notes li, .row, .steps li, .kit li, .j-stages li, .facts > div"],
  ["tick", "a, button"],
];

export default function HoverSounds() {
  const [on, setOn] = useState(true);
  const enabled = useRef(true);
  const audio = useRef(null);

  useEffect(() => {
    try {
      if (localStorage.getItem("sound") === "off") {
        enabled.current = false;
        setOn(false);
      }
    } catch {}

    // Browsers only allow sound after the visitor has clicked, tapped or pressed a key.
    const unlock = () => {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audio.current ||= new Ctx();
      audio.current.resume();
    };

    let last = 0;
    const play = (name) => {
      const ctx = audio.current;
      if (!ctx || ctx.state !== "running" || !enabled.current) return;
      const now = ctx.currentTime;
      if (now - last < 0.07) return;
      last = now;
      const [from, to, length, volume] = SOUNDS[name];
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.setValueAtTime(from, now);
      osc.frequency.exponentialRampToValueAtTime(to, now + length);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + length);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + length);
    };

    const over = (e) => {
      if (e.pointerType !== "mouse") return;
      // Small controls win over the card around them.
      const hit = e.target.closest("a:not(.sc, .card, .screen a), button") || e.target.closest(TARGETS.map((t) => t[1]).join(","));
      if (!hit || (e.relatedTarget && hit.contains(e.relatedTarget))) return;
      const match = TARGETS.find(([, selector]) => hit.matches(selector));
      if (match) play(match[0]);
    };

    document.addEventListener("pointerdown", unlock);
    document.addEventListener("keydown", unlock);
    document.addEventListener("pointerover", over);
    return () => {
      document.removeEventListener("pointerdown", unlock);
      document.removeEventListener("keydown", unlock);
      document.removeEventListener("pointerover", over);
    };
  }, []);

  function toggle() {
    enabled.current = !on;
    setOn(!on);
    try {
      localStorage.setItem("sound", on ? "off" : "on");
    } catch {}
  }

  return (
    <button type="button" className={`sound${on ? " on" : ""}`} onClick={toggle} aria-pressed={on}>
      <span aria-hidden="true"><i /><i /><i /></span>
      {on ? "Sound on" : "Sound off"}
    </button>
  );
}
