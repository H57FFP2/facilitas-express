import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <hr className="kente-rule" />
      <div className={`shell ${styles.inner}`}>
        <div className={styles.brandCol}>
          <a href="/" className={styles.brand}>
            <span className={styles.mark} aria-hidden="true"><span /><span /></span>
            Facilitas<span className={styles.express}>Express</span>
          </a>
          <p className={styles.tag}>
            Le corridor logistique entre le Canada et l’Afrique.
            Import · Export · Déménagement.
          </p>
        </div>

        <nav className={styles.nav} aria-label="Pied de page">
          <div>
            <h4>Services</h4>
            <a href="/import-export">Import / Export</a>
            <a href="/import-export#corridor">Corridor Afrique</a>
            <a href="/demenagement">Déménagement</a>
            <a href="/#methode">Notre méthode</a>
          </div>
          <div>
            <h4>Contact</h4>
            <a href="tel:+15140000000">+1 (514) 000-0000</a>
            <a href="mailto:dossier@facilitasexpress.ca">dossier@facilitasexpress.ca</a>
            <span>Montréal (QC), Canada</span>
          </div>
          <div>
            <h4>Heures</h4>
            <span>Lun – Ven · 8 h – 18 h (HE)</span>
            <span>Support dossier 24/7</span>
          </div>
        </nav>
      </div>

      <div className={`shell ${styles.base}`}>
        <span>© {year} Facilitas Express inc. — Entreprise canadienne.</span>
        <span className={styles.maker}>
          Site web réalisé par{" "}
          <a href="https://vaultaweb.com" target="_blank" rel="noopener noreferrer">VaultaWeb</a>
        </span>
        <span className={styles.credits}>Photos : domaine public / CC0</span>
        <span className={styles.flags}>🇨🇦 ⟶ 🌍</span>
      </div>
    </footer>
  );
}
