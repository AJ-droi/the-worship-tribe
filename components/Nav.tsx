"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { nav, site } from "@/content/site";

export default function Nav({ solid = false }: { solid?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`nav${solid || scrolled || open ? " nav-solid" : ""}`}>
      <div className="container nav-inner">
        <a href="/" className="brand" aria-label={`${site.name} — home`} onClick={() => setOpen(false)}>
          <Image src="/logo-mark.png" alt="" width={44} height={43} priority />
          <span>The Worship <strong>Tribe</strong></span>
        </a>
        <nav aria-label="Main" className={`nav-links${open ? " open" : ""}`} id="main-menu">
          {nav.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="/#prayer" className="btn btn-light nav-cta" onClick={() => setOpen(false)}>Prayer request</a>
        </nav>
        <button
          className={`burger${open ? " open" : ""}`}
          aria-expanded={open}
          aria-controls="main-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
