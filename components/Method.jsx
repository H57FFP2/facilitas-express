import Reveal from "./Reveal";
import styles from "./Method.module.css";

const steps = [
  { t: "Cadrage", d: "On qualifie la marchandise, l’origine, la destination et l’incoterm. Devis ferme sous 48 h." },
  { t: "Préparation", d: "Collecte, emballage, consolidation et constitution du dossier documentaire export." },
  { t: "Transit", d: "Acheminement maritime, aérien ou roulier, avec dédouanement piloté aux deux extrémités." },
  { t: "Livraison", d: "Remise au destinataire, preuve de livraison, et clôture du dossier en toute transparence." },
];

const stats = [
  { n: "30+", l: "ports africains desservis" },
  { n: "48 h", l: "pour un devis ferme" },
  { n: "1", l: "interlocuteur, du début à la fin" },
  { n: "100 %", l: "suivi de bout en bout" },
];

export default function Method() {
  return (
    <section className={`section ${styles.wrap}`} id="methode">
      <div className="shell">
        <Reveal className={styles.intro}>
          <p className="eyebrow">La méthode</p>
          <h2 className={styles.title}>Quatre étapes, zéro zone d’ombre.</h2>
        </Reveal>

        <ol className={styles.timeline}>
          {steps.map((s, i) => (
            <Reveal key={s.t} as="li" delay={i * 110} className={styles.step}>
              <span className={styles.dot} />
              <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className={styles.stepTitle}>{s.t}</h3>
              <p className={styles.stepDesc}>{s.d}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className={styles.stats}>
          {stats.map((s) => (
            <div key={s.l} className={styles.stat}>
              <span className={styles.statN}>{s.n}</span>
              <span className={styles.statL}>{s.l}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
