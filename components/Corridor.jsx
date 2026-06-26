import Reveal from "./Reveal";
import styles from "./Corridor.module.css";

const regions = [
  { zone: "Afrique de l’Ouest", places: "Dakar · Abidjan · Lagos · Tema · Conakry" },
  { zone: "Afrique centrale", places: "Douala · Pointe-Noire · Libreville" },
  { zone: "Maghreb", places: "Casablanca · Tunis · Alger" },
  { zone: "Afrique de l’Est", places: "Mombasa · Dar es Salaam · Djibouti" },
];

export default function Corridor() {
  return (
    <section className={`section ${styles.wrap}`} id="corridor">
      <div className="shell">
        <div className={styles.grid}>
          {/* Récit */}
          <div className={styles.copy}>
            <Reveal>
              <p className="eyebrow" style={{ color: "var(--ochre)" }}>Le corridor</p>
              <h2 className={styles.title}>
                Un point d’entrée canadien,
                <span className={styles.glow}> tout un continent</span> en sortie.
              </h2>
              <p className={styles.body}>
                Faire affaire avec l’Afrique depuis le Canada, c’est trop souvent jongler
                avec des transitaires, des courtiers et des transporteurs qui ne se parlent
                pas. Nous avons bâti l’inverse : <strong>une plaque tournante unique</strong>,
                où vos flux import-export africains convergent et sont pilotés d’un seul
                tableau de bord.
              </p>
              <ul className={styles.benefits}>
                <li><b>Centralisé</b> — un dossier, un responsable, une facturation.</li>
                <li><b>Bilingue</b> — opérations en français et en anglais, des deux rives.</li>
                <li><b>Conforme</b> — douanes canadiennes et réglementations locales maîtrisées.</li>
              </ul>
            </Reveal>
          </div>

          {/* Visuels du corridor */}
          <Reveal delay={120} className={styles.mapCard}>
            <div className={styles.mapHead}>
              <span>Ports desservis</span>
              <span className={styles.axis}>Axe Atlantique</span>
            </div>

            <figure className={styles.photo}>
              <img
                src="/images/cargo-ship.webp"
                alt="Porte-conteneurs et terminal portuaire en route vers les ports africains"
                width={1024} height={576} loading="lazy"
              />
            </figure>

            <figure className={styles.photo}>
              <img
                src="/images/terminal.webp"
                alt="Grues de manutention déchargeant un porte-conteneurs à quai"
                width={1024} height={576} loading="lazy"
              />
            </figure>

            <div className={styles.regions}>
              {regions.map((r) => (
                <div key={r.zone} className={styles.region}>
                  <span className={styles.zone}>{r.zone}</span>
                  <span className={styles.places}>{r.places}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
