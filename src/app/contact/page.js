import DiagonalArrow from "@/components/DiagonalArrow";
import Link from "next/link";
import ContactForm from "./ContactForm";
import styles from "./contact.module.css";

export const metadata = {
  title: "Contact",
  description:
    "Contactez Kolinz Conseil à Tanger pour échanger sur votre activité, demander un rendez-vous ou un devis.",
};

export default function ContactPage() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <nav className={styles.breadcrumb} aria-label="Fil d’Ariane">
            <Link href="/">Accueil</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Contact</span>
          </nav>

          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>Contact · Tanger</p>
            <h1>
              Prenons le temps
              <br />
              <em>d’en parler.</em>
            </h1>
            <p className={styles.introduction}>
              Une entreprise à créer, des comptes à suivre, une décision à
              préparer. Présentez-nous votre situation.
            </p>
          </div>
        </div>
      </section>

      <section
        className={styles.contactSection}
        aria-label="Contacter le cabinet"
      >
        <div className={`container ${styles.contactGrid}`}>
          <aside data-glow="" className={styles.information}>
            <p className={styles.eyebrow}>Votre interlocuteur à Tanger</p>
            <h2>
              Le cabinet
              <br />
              vous écoute.
            </h2>

            <div className={styles.contactGroup}>
              <h3>Par téléphone</h3>
              <a className={styles.phone} href="tel:+212661063330">
                06 61 06 33 30
                <span aria-hidden="true"><DiagonalArrow /></span>
              </a>
              <a className={styles.phone} href="tel:+212808536707">
                08 08 53 67 07
                <span aria-hidden="true"><DiagonalArrow /></span>
              </a>
            </div>

            <div className={styles.contactGroup}>
              <h3>Par email</h3>
              <a href="mailto:contact@kolinz.ma">contact@kolinz.ma</a>
              <a href="mailto:r.koli@kolinz.ma">r.koli@kolinz.ma</a>
            </div>

            <div className={styles.contactGroup}>
              <h3>Au cabinet</h3>
              <address>
                Rue Tanja Balia
                <br />
                Immeuble Offshore, 2e étage, N° 21
                <br />
                Tanger, Maroc
              </address>
            </div>

            <div className={styles.hours}>
              <span className={styles.hoursMark} aria-hidden="true" />
              <div>
                <h3>Horaires du cabinet</h3>
                <p>
                  Du lundi au vendredi
                  <br />9 h — 18 h
                </p>
              </div>
            </div>
          </aside>

          <div data-reveal="" className={styles.formPanel}>
            <p className={styles.eyebrow}>Votre demande</p>
            <h2>Qu’avez-vous en tête ?</h2>
            <p className={styles.formIntro}>
              Indiquez vos coordonnées et quelques mots sur votre besoin. Les
              champs marqués d’un astérisque sont obligatoires.
            </p>

            <ContactForm />
          </div>
        </div>
      </section>

      <section className={styles.bottomNote}>
        <div className={`container ${styles.bottomInner}`}>
          <p>
            <span className={styles.eyebrow}>Avant notre échange</span>
            Découvrez comment nous accompagnons votre entreprise.
          </p>
          <Link href="/notre-methode" className={styles.methodLink}>
            Notre méthode
            <span aria-hidden="true"><DiagonalArrow /></span>
          </Link>
        </div>
      </section>
    </main>
  );
}
