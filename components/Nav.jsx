"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./Nav.module.css";

const links = [
  { href: "/import-export", label: "Import-Export" },
  { href: "/demenagement", label: "Déménagement" },
  { href: "/#methode", label: "Méthode" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`shell ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label="Facilitas Express, accueil">
          <span className={styles.mark} aria-hidden="true">
            <span />
            <span />
          </span>
          <span className={styles.word}>
            Facilitas<span className={styles.express}>Express</span>
          </span>
        </Link>

        <nav className={styles.links} aria-label="Navigation principale">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </nav>

        <a href="#devis" className={`btn btn--terra ${styles.cta}`}>
          Demander un devis
        </a>

        <button
          className={styles.burger}
          aria-label="Ouvrir le menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span data-open={open} />
        </button>
      </div>

      {open && (
        <div className={styles.mobile}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
          <a href="#devis" className="btn btn--terra" onClick={() => setOpen(false)}>
            Demander un devis
          </a>
        </div>
      )}
    </header>
  );
}
