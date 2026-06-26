import Link from "next/link";
import styles from "./PageHero.module.css";

export default function PageHero({ eyebrow, title, intro, image, imageAlt, accent = "terra" }) {
  return (
    <header className={`${styles.hero} ${styles[accent]}`}>
      <svg className={styles.topo} viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {Array.from({ length: 7 }).map((_, i) => (
          <path
            key={i}
            d={`M-50 ${100 + i * 80} C 300 ${50 + i * 80}, 560 ${190 + i * 80}, 860 ${120 + i * 80} S 1300 ${30 + i * 80}, 1490 ${130 + i * 80}`}
            fill="none" stroke="var(--ink)" strokeWidth="1" opacity={0.06}
          />
        ))}
      </svg>

      <div className={`shell ${styles.grid}`}>
        <div className={styles.copy}>
          <Link href="/" className={styles.back}>← Accueil</Link>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.intro}>{intro}</p>
          <div className={styles.actions}>
            <a href="#devis" className={`btn ${accent === "indigo" ? "btn--indigo" : "btn--terra"}`}>
              Demander un devis <span className="arrow">→</span>
            </a>
            <Link href={accent === "indigo" ? "/import-export" : "/demenagement"} className={styles.alt}>
              {accent === "indigo" ? "Voir l’import-export" : "Voir le déménagement"} →
            </Link>
          </div>
        </div>

        <figure className={styles.media}>
          <img src={image} alt={imageAlt} width={1024} height={680} fetchPriority="high" />
        </figure>
      </div>
    </header>
  );
}
