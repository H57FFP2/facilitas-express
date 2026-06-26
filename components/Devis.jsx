"use client";

import { useState } from "react";
import styles from "./Devis.module.css";

const services = [
  { id: "import", label: "Import vers l’Afrique" },
  { id: "export", label: "Export depuis l’Afrique" },
  { id: "demenagement", label: "Déménagement international" },
  { id: "autre", label: "Autre / je ne sais pas encore" },
];

export default function Devis({ defaultService = "import" }) {
  const [service, setService] = useState(defaultService);
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section className={`section ${styles.wrap}`} id="devis">
      <div className="shell">
        <div className={styles.grid}>
          {/* Accroche */}
          <div className={styles.left}>
            <p className="eyebrow" style={{ color: "var(--ochre)" }}>Ouvrir un dossier</p>
            <h2 className={styles.title}>
              Dites-nous ce qui doit
              <span className={styles.it}> bouger.</span>
            </h2>
            <p className={styles.lead}>
              Un formulaire, pas un labyrinthe. Décrivez votre besoin : un chargé de
              dossier revient vers vous avec un devis ferme — en français ou en anglais.
            </p>
            <ul className={styles.contact}>
              <li><span>Téléphone</span><a href="tel:+15140000000">+1 (514) 000-0000</a></li>
              <li><span>Courriel</span><a href="mailto:dossier@facilitasexpress.ca">dossier@facilitasexpress.ca</a></li>
              <li><span>Bureau</span><address>Montréal (Québec), Canada</address></li>
            </ul>
          </div>

          {/* Formulaire */}
          <div className={styles.formCard}>
            {sent ? (
              <div className={styles.success} role="status">
                <span className={styles.check}>✓</span>
                <h3>Dossier reçu.</h3>
                <p>
                  Merci. Votre demande est entre nos mains — un chargé de dossier
                  Facilitas Express vous contacte sous 48&nbsp;heures ouvrables.
                </p>
                <button className="btn btn--ghost" onClick={() => setSent(false)}>
                  Nouvelle demande
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.form}>
                <fieldset className={styles.segment}>
                  <legend>Type de service</legend>
                  <div className={styles.segRow}>
                    {services.map((s) => (
                      <label key={s.id} className={`${styles.seg} ${service === s.id ? styles.segOn : ""}`}>
                        <input
                          type="radio" name="service" value={s.id}
                          checked={service === s.id}
                          onChange={() => setService(s.id)}
                        />
                        {s.label}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className={styles.row}>
                  <label className={styles.field}>
                    <span>Nom complet</span>
                    <input type="text" name="name" required placeholder="Aïssata Diallo" />
                  </label>
                  <label className={styles.field}>
                    <span>Courriel</span>
                    <input type="email" name="email" required placeholder="vous@exemple.com" />
                  </label>
                </div>

                <div className={styles.row}>
                  <label className={styles.field}>
                    <span>Origine</span>
                    <input type="text" name="from" placeholder="Montréal, Canada" />
                  </label>
                  <label className={styles.field}>
                    <span>Destination</span>
                    <input type="text" name="to" placeholder="Abidjan, Côte d’Ivoire" />
                  </label>
                </div>

                <label className={styles.field}>
                  <span>Votre marchandise / projet</span>
                  <textarea name="message" rows={3} placeholder="Ex. : un conteneur 40' de pièces automobiles, départ courant juillet…" />
                </label>

                <button type="submit" className="btn btn--terra" style={{ width: "100%", justifyContent: "center" }}>
                  Envoyer ma demande <span className="arrow">→</span>
                </button>
                <p className={styles.fine}>
                  Réponse sous 48&nbsp;h ouvrables. Aucune donnée transmise à des tiers.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
