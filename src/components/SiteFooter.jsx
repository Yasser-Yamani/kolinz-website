import Image from "next/image";
import Link from "next/link";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link href="/#accueil" aria-label="Kolinz Conseil — Accueil">
              <Image
                src="/images/kolinz-logo.png"
                alt="Kolinz Conseil"
                width={300}
                height={110}
                className={styles.logo}
              />
            </Link>

            <p>
              Comptabilité, fiscalité et conseil.
              <br />
              Aux côtés des entreprises à Tanger.
            </p>
          </div>

          <nav
            className={styles.column}
            aria-label="Navigation de pied de page"
          >
            <h2>Le cabinet</h2>
            <Link href="/a-propos">À propos</Link>
            <Link href="/services">Nos services</Link>
            <Link href="/notre-methode">Notre méthode</Link>
            <Link href="/contact">Contact</Link>
          </nav>

          <div className={styles.column}>
            <h2>Nous joindre</h2>
            <a href="tel:+212661063330">06 61 06 33 30</a>
            <a href="tel:+212808536707">08 08 53 67 07</a>
            <a href="mailto:contact@kolinz.ma">contact@kolinz.ma</a>
            <a href="mailto:r.koli@kolinz.ma">r.koli@kolinz.ma</a>
          </div>

          <div className={styles.column}>
            <h2>À Tanger</h2>

            <address>
              Rue Tanja Balia
              <br />
              Immeuble Offshore, 2e étage
              <br />
              N° 21, Tanger
            </address>

            <p className={styles.hours}>
              Lundi au vendredi
              <br />9 h – 18 h
            </p>
          </div>
        </div>

        <div className={styles.workspace}>
          <div>
            <span className={styles.workspaceLabel}>EN DÉVELOPPEMENT</span>
            <p>Un espace pour le suivi des pièces comptables.</p>
          </div>

          <a href="https://kolinz.siteformed.com">
            Découvrir la démonstration
            <svg
              viewBox="0 0 24 24"
              width="21"
              height="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M6 18 18 6M6 6h12v12" />
            </svg>
          </a>
        </div>

        <div className={styles.bottom}>
          <span>Kolinz Conseil</span>
          <p>
            Proposition de refonte · Informations à confirmer avec le cabinet
          </p>
          <a href="#main-content">Retour en haut ↑</a>
        </div>
      </div>
    </footer>
  );
}
