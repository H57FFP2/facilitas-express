import Reveal from "./Reveal";
import styles from "./Services.module.css";

const pillars = [
  {
    num: "01",
    tag: "Sortant",
    title: "Importer vers l’Afrique",
    body:
      "Vous expédiez du Canada vers le continent : machines, pièces, biens de consommation, matériaux. Nous prenons la main au départ et livrons au point d’arrivée.",
    points: ["Sourcing & consolidation au Canada", "Conteneur complet (FCL) ou groupage (LCL)", "Documentation export & certificats"],
    accent: "terra",
  },
  {
    num: "02",
    tag: "Entrant",
    title: "Exporter depuis l’Afrique",
    body:
      "Produits agricoles, textiles, artisanat, matières premières : nous structurons vos flux africains vers le Canada avec une conformité douanière sans angle mort.",
    points: ["Collecte multi-pays & contrôle qualité", "Conformité ACIA / douanes canadiennes", "Traçabilité du lot jusqu’au destinataire"],
    accent: "savane",
  },
];

const caps = [
  { icon: "▤", title: "Fret maritime", desc: "FCL & LCL sur l’axe Atlantique, départs réguliers depuis Montréal et Halifax." },
  { icon: "✈", title: "Fret aérien express", desc: "Pour l’urgent et le périssable : YUL vers les principaux hubs africains." },
  { icon: "▦", title: "Dédouanement & transit", desc: "Courtage en douane des deux côtés du corridor, un seul dossier." },
  { icon: "◫", title: "Entreposage & groupage", desc: "Consolidation, cross-dock et stockage tampon avant départ." },
  { icon: "⛟", title: "Roulier (RoRo)", desc: "Véhicules, engins de chantier et matériel roulant, embarqués clé en main." },
  { icon: "◇", title: "Assurance cargo", desc: "Couverture porte-à-porte adaptée à la valeur et à la nature du fret." },
];

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="shell">
        <Reveal className={styles.intro}>
          <p className="eyebrow">Ce que nous opérons</p>
          <h2 className={styles.heading}>
            Importer, exporter — <span className={styles.italic}>centralisés sur l’Afrique.</span>
          </h2>
          <p className={styles.lede}>
            Facilitas Express n’est pas un courtier de plus dans la chaîne. Nous tenons
            le fil d’un bout à l’autre — pour que l’import et l’export entre le Canada et
            l’Afrique cessent d’être un casse-tête à plusieurs intermédiaires.
          </p>
        </Reveal>

        <div className={styles.pillars}>
          {pillars.map((p, i) => (
            <Reveal key={p.num} delay={i * 120} className={`${styles.pillar} ${styles[p.accent]}`}>
              <div className={styles.pillarTop}>
                <span className="index-num">{p.num}</span>
                <span className={styles.pillarTag}>{p.tag}</span>
              </div>
              <h3 className={styles.pillarTitle}>{p.title}</h3>
              <p className={styles.pillarBody}>{p.body}</p>
              <ul className={styles.pillarList}>
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal delay={60} className={styles.feature}>
          <img
            src="/images/terminal.webp"
            alt="Porte-conteneurs à quai dans un terminal portuaire"
            width={1024} height={683} loading="lazy"
          />
          <div className={styles.featureText}>
            <span className="eyebrow" style={{ color: "var(--ochre)" }}>Multimodal</span>
            <p>Maritime, aérien ou roulier : nous choisissons le mode le plus juste pour
            votre marchandise — pas le plus cher, pas le plus lent.</p>
          </div>
        </Reveal>

        <div className={styles.capHead}>
          <hr className="kente-rule" />
          <span>Capacités logistiques</span>
        </div>

        <div className={styles.caps}>
          {caps.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 90} className={styles.cap}>
              <span className={styles.capIcon} aria-hidden="true">{c.icon}</span>
              <h4 className={styles.capTitle}>{c.title}</h4>
              <p className={styles.capDesc}>{c.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
