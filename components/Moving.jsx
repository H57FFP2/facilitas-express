import Reveal from "./Reveal";
import styles from "./Moving.module.css";

const cards = [
  { k: "Emballage", t: "Emballage de niveau musée", d: "Caisses sur mesure, matériel de protection professionnel, inventaire photographié pièce par pièce." },
  { k: "Transport", t: "Le bon véhicule", d: "Camion dédié pour un déménagement local ou national, conteneur ou groupage pour l’international — on dimensionne au volume." },
  { k: "Formalités", t: "Douane (à l’international)", d: "Si vous passez une frontière : franchise de déménagement, carnet d’effets personnels, véhicules — on remplit, vous signez." },
  { k: "Livraison", t: "Porte-à-porte, déballé", d: "On ne s’arrête pas au camion : remontée jusqu’au domicile et remise en place du mobilier." },
];

export default function Moving() {
  return (
    <section className={`section ${styles.wrap}`} id="demenagement">
      <div className="shell">
        <div className={styles.head}>
          <Reveal>
            <h2 className={styles.title}>
              Emballer, transporter, <span className={styles.it}>réinstaller.</span>
            </h2>
          </Reveal>
          <Reveal delay={120} className={styles.headAside}>
            <p>
              Particuliers, familles, entreprises qui relocalisent une équipe. Local, national
              ou à l’international : on emballe, on transporte, on réinstalle — avec le soin
              qu’on réserve au fragile. Pas besoin d’un envoi vers l’Afrique pour faire appel
              à nous.
            </p>
            <a href="#devis" className="btn btn--ghost">Estimer mon déménagement <span className="arrow">→</span></a>
          </Reveal>
        </div>

        <Reveal delay={80} className={styles.banner}>
          <img
            src="/images/moving-van.webp"
            alt="Camionnette de déménagement en route"
            width={1024} height={680} loading="lazy"
          />
          <div className={styles.bannerTag}>
            <span>Local · National · International</span>
            Porte-à-porte, déballé.
          </div>
        </Reveal>

        <div className={styles.cards}>
          {cards.map((c, i) => (
            <Reveal key={c.k} delay={(i % 4) * 80} className={styles.card}>
              <span className={styles.step}>{String(i + 1).padStart(2, "0")}</span>
              <span className={styles.kicker}>{c.k}</span>
              <h3 className={styles.cardTitle}>{c.t}</h3>
              <p className={styles.cardDesc}>{c.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
