"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#apropos", label: "À propos" },
  { href: "#services", label: "Services" },
  { href: "#cas", label: "Projets" },
  { href: "#galerie", label: "Galerie" },
  { href: "#competences", label: "Compétences" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container header-inner">
        <a href="#accueil" className="logo" aria-label="Maria Bakekolo — retour à l’accueil">
          <span className="logo-mark" aria-hidden="true">M.</span>
          <span className="logo-text">
            Maria Bakekolo
            <small>Community Manager · Brazzaville &amp; à distance</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Navigation principale">
          {links.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
          <a href="#contact" className="btn btn-small btn-head">Parlons de votre projet</a>
        </nav>

        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="mobile-nav container" aria-label="Menu mobile">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}<span aria-hidden="true">→</span>
            </a>
          ))}
          <a href="#contact" className="btn btn-coral mobile-cta" onClick={() => setOpen(false)}>
            Parlons de votre projet
          </a>
        </nav>
      )}
    </header>
  );
}
