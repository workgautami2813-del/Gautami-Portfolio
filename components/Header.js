"use client";

import { profile } from "../data/content";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Header() {
  // Case study pages keep a short header, without the home section links.
  const inWork = usePathname().startsWith("/work/");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    // Highlight the menu link for the section on screen.
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      let current = "";
      for (const id of ["process", "work", "experience", "about", "contact"]) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = id;
      }
      setActive(current);
    };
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
  const tel = `tel:${profile.phone.replace(/\s/g, "")}`;
  const resume = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/Gautami-Kharwar-Resume.pdf?v=2`;
  const links = inWork ? [] : [["Process", "/#process"], ["Work", "/#work"], ["Experience", "/#experience"], ["About", "/#about"]];

  return (
    <header className={`top${scrolled ? " scrolled" : ""}${open ? " open" : ""}`}>
      <div className="wrap">
        <Link className="brand" href="/" aria-label="Gautami Kharwar, home" onClick={close}>
          <img className="logo" src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/g-logo.svg`} alt="" width="26" height="25" />
        </Link>
        <nav className="nav" aria-label="Main">
          {links.map(([name, href]) => (
            <Link key={name} href={href} className="hide-sm" aria-current={href === `/#${active}` ? "location" : undefined}>{name}</Link>
          ))}
          <a className="hide-sm" href={resume} target="_blank" rel="noopener noreferrer">Resume ↗</a>
          <a className="btn talk hide-sm" href="#contact">Let’s talk</a>
          <a className="btn call" href={tel} aria-label={`Call Gautami on ${profile.phone}`} onClick={close}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
            <span>{profile.phone}</span>
          </a>
          <button type="button" className="burger" aria-expanded={open} aria-controls="phone-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            <i /><i />
          </button>
        </nav>
      </div>
      <nav id="phone-menu" className="menu" aria-label="Sections" hidden={!open}>
        {links.map(([name, href]) => (
          <Link key={name} href={href} onClick={close}>{name}</Link>
        ))}
        <a href={resume} target="_blank" rel="noopener noreferrer" onClick={close}>Resume ↗</a>
        <a href="#contact" onClick={close}>Let’s talk</a>
      </nav>
    </header>
  );
}
