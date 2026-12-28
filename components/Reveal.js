"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Fades blocks up as they scroll into view. Content stays visible without JavaScript.
const TARGETS = ".hero > *, .proof > div, .head, .earlier, .row, .me > div, .me > figure, .kit > article, .kit-tools li, .lists > div, .foot-links, .case > .cover, .facts > div, .impact > div, .prose, .screen, .next";

export default function Reveal() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = document.querySelectorAll(TARGETS);
    const io = new IntersectionObserver((entries) => {
      let n = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.style.setProperty("--d", `${n++ * 90}ms`);
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }, { threshold: 0.08 });
    els.forEach((el) => {
      el.classList.add("rv");
      io.observe(el);
    });
    return () => {
      io.disconnect();
      els.forEach((el) => el.classList.remove("rv", "in"));
    };
  }, [path]);

  return null;
}
