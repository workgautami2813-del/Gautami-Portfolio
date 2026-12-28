"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the phone menu with the Escape key.
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const close = () => setOpen(false);
  const links = [["Process", "/#process"], ["Work", "/#work"], ["Experience", "/#experience"], ["About", "/#about"]];

  return (
    <header className={`top${scrolled ? " scrolled" : ""}${open ? " open" : ""}`}>
      <div className="wrap">
        <Link className="brand" href="/" aria-label="Gautami Kharwar, home" onClick={close}>
          <span className="mark" aria-hidden="true">G</span>Gautami Kharwar
        </Link>
        <nav className="nav" aria-label="Main">
          {links.map(([name, href]) => (
            <Link key={name} href={href} className="hide-sm">{name}</Link>
          ))}
          <a className="btn" href="#contact" onClick={close}>Get in touch</a>
          <button type="button" className="burger" aria-expanded={open} aria-controls="phone-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            <i /><i />
          </button>
        </nav>
      </div>
      <nav id="phone-menu" className="menu" aria-label="Sections" hidden={!open}>
        {links.map(([name, href]) => (
          <Link key={name} href={href} onClick={close}>{name}</Link>
        ))}
        <a href="#contact" onClick={close}>Get in touch</a>
      </nav>
    </header>
  );
}
