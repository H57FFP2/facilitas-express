"use client";

import { useEffect, useState } from "react";
import styles from "./PrototypeNotice.module.css";

const KEY = "fe-prototype-ack";

export default function PrototypeNotice() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let shown = false;
    try {
      shown = sessionStorage.getItem(KEY) === "1";
    } catch {}
    if (!shown) {
      const t = setTimeout(() => setOpen(true), 450);
      return () => clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && dismiss();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  function dismiss() {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="proto-title"
      aria-describedby="proto-body"
      onClick={(e) => e.target === e.currentTarget && dismiss()}
    >
      <div className={styles.card}>
        <hr className={`kente-rule ${styles.rule}`} />
        <div className={styles.inner}>
          <span className={styles.badge}>
            <span className={styles.dot} aria-hidden="true" /> Prototype
          </span>

          <h2 id="proto-title" className={styles.title}>
            Ceci est une <span className={styles.it}>maquette</span>, pas un site final.
          </h2>

          <p id="proto-body" className={styles.body}>
            Vous consultez un prototype de travail conçu par <strong>VaultaWeb</strong> pour
            Facilitas Express. Le contenu, les visuels, les coordonnées et le design sont&nbsp;
            <strong>provisoires</strong> et peuvent évoluer à tout moment — jusqu’à une
            refonte complète. Rien ici n’est définitif ni contractuel.
          </p>

          <ul className={styles.points}>
            <li>Textes et chiffres : indicatifs</li>
            <li>Photos : libres de droits, temporaires</li>
            <li>Formulaire : démonstration, sans envoi réel</li>
          </ul>

          <button className={`btn btn--terra ${styles.cta}`} onClick={dismiss} autoFocus>
            J’ai compris, continuer <span className="arrow">→</span>
          </button>

          <p className={styles.maker}>
            Conçu et développé par{" "}
            <a href="https://vaultaweb.com" target="_blank" rel="noopener noreferrer">VaultaWeb</a>
          </p>
        </div>
      </div>
    </div>
  );
}
