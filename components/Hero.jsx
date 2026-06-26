import styles from "./Hero.module.css";

const ticker = [
  "Conteneur FCL · YUL → DKR",
  "Groupage LCL · Toronto → ABJ",
  "Déménagement intl. · Ottawa → Casablanca",
  "Dédouanement · Lagos",
  "Roulier RoRo · Halifax → Tema",
  "Aérien express · YUL → Nairobi",
];

export default function Hero() {
  return (
    <section className={styles.hero} id="top">
      {/* Lignes topographiques en fond */}
      <svg className={styles.topo} viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, i) => (
          <path
            key={i}
            d={`M-50 ${120 + i * 78} C 280 ${60 + i * 78}, 520 ${210 + i * 78}, 820 ${140 + i * 78} S 1300 ${40 + i * 78}, 1490 ${150 + i * 78}`}
            fill="none"
            stroke="var(--ink)"
            strokeWidth="1"
            opacity={0.06}
          />
        ))}
      </svg>

      <div className={`shell ${styles.grid}`}>
        {/* Colonne éditoriale */}
        <div className={styles.lead}>
          <h1 className={styles.title}>
            <span className={styles.l1}>La logistique sans friction,</span>
            <span className={styles.l3}>du Canada au reste du monde.</span>
          </h1>

          <p className={styles.deck}>
            Facilitas Express, entreprise canadienne, centralise l’import-export entre le
            Canada et l’Afrique. Et déménage particuliers comme entreprises — d’un quartier
            à l’autre ou d’un pays à l’autre. Deux métiers, une même exigence.
          </p>

          <div className={styles.services}>
            <span className={styles.servicesLabel}>Nos services</span>
            <div className={styles.actions}>
              <a href="/import-export" className="btn btn--terra">
                Import / Export <span className="arrow">→</span>
              </a>
              <a href="/demenagement" className="btn btn--indigo">
                Déménagement <span className="arrow">→</span>
              </a>
            </div>
          </div>

          <dl className={styles.facts}>
            <div>
              <dt>Origine</dt>
              <dd>Canada 🇨🇦</dd>
            </div>
            <div>
              <dt>Destinations</dt>
              <dd>30+ ports africains</dd>
            </div>
            <div>
              <dt>Interlocuteur</dt>
              <dd>Unique, bilingue</dd>
            </div>
          </dl>
        </div>

        {/* Composition photo : fret + déménagement */}
        <aside className={styles.media} aria-label="Conteneurs et déménagement Facilitas Express">
          <figure className={styles.shot}>
            <img
              src="/images/hero-port.webp"
              alt="Conteneurs maritimes sur un terminal portuaire, prêts à l’expédition"
              width={1024} height={576} fetchPriority="high"
            />
          </figure>

          <figure className={styles.inset}>
            <img
              src="/images/boxes-stack.webp"
              alt="Cartons d’emballage préparés pour un déménagement international"
              width={1024} height={683} loading="lazy"
            />
          </figure>

          <div className={styles.badge}>
            <strong>30+</strong>
            <span>ports africains<br />desservis</span>
          </div>
        </aside>
      </div>

      {/* Bandeau défilant — le corridor en mouvement */}
      <div className={styles.tickerWrap} aria-hidden="true">
        <div className={styles.ticker}>
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className={styles.tickItem}>
              {t}<i className={styles.tickStar}>✦</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
