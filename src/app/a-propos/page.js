import Link from "next/link";
import styles from "./about.module.css";

export const metadata = {
  title: "À propos du cabinet",
  description:
    "Découvrez Kolinz Conseil, cabinet de comptabilité et de conseil à Tanger dirigé par M. Rachid Koli, comptable agréé.",
};

function Arrow() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12h16m-6-6 6 6-6 6" />
    </svg>
  );
}

const principles = [
  {
    number: "01",
    title: "Rigueur",
    text: "Examiner les pièces, vérifier les informations et suivre les échéances propres à votre dossier.",
  },
  {
    number: "02",
    title: "Transparence",
    text: "Expliquer les démarches, les documents attendus et les points qui demandent votre attention.",
  },
  {
    number: "03",
    title: "Confidentialité",
    text: "Traiter les informations confiées au cabinet avec discrétion et dans le cadre de la mission.",
  },
  {
    number: "04",
    title: "Proximité",
    text: "Prendre le temps de connaître votre activité et maintenir le dialogue au fil de son évolution.",
  },
];

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className={styles.hero}>
        <div className="container">
          <nav className={styles.breadcrumb} aria-label="Fil d’Ariane">
            <Link href="/">Accueil</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">À propos</span>
          </nav>

          <div className={styles.heroGrid}>
            <div>
              <p className="eyebrow">LE CABINET · TANGER</p>

              <h1 className="editorial">
                Des comptes suivis.
                <br />
                <em>Une relation qui compte.</em>
              </h1>
            </div>

            <p className={styles.heroDescription}>
              Kolinz Conseil accompagne les entreprises et les entrepreneurs
              dans leur gestion comptable, fiscale, juridique et financière.
            </p>
          </div>

          <div className={styles.heroRule} aria-hidden="true">
            <span />
          </div>
        </div>
      </section>

      <section
        className={styles.presentation}
        aria-labelledby="presentation-heading"
      >
        <div className={`container ${styles.presentationGrid}`}>
          <div data-reveal="" data-glow="" className={styles.profilePanel}>
            <p className="eyebrow">DIRECTION DU CABINET</p>

            <div className={styles.initials} aria-hidden="true">
              RK
            </div>

            <div className={styles.profileIdentity}>
              <h2>M. Rachid Koli</h2>
              <p>Comptable agréé</p>
            </div>

            <span className={styles.profileLocation}>
              Kolinz Conseil · Tanger
            </span>
          </div>

          <div data-reveal="" className={styles.presentationCopy}>
            <p className="eyebrow">QUI SOMMES-NOUS ?</p>

            <h2 id="presentation-heading" className="editorial">
              Un cabinet attentif
              <br />à votre entreprise.
            </h2>

            <p>
              Dirigé par M. Rachid Koli, comptable agréé, Kolinz Conseil
              intervient auprès des sociétés et des entrepreneurs pour organiser
              leur comptabilité et les accompagner dans leurs obligations.
            </p>

            <p>
              Le cabinet vous aide également à comprendre votre situation
              financière et à préparer les décisions liées à votre activité.
              L’accompagnement se construit à partir de vos besoins et des
              travaux convenus ensemble.
            </p>

            <Link href="/services" className={styles.textLink}>
              Explorer nos services
              <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.mission} aria-labelledby="mission-heading">
        <div className={`container ${styles.missionGrid}`}>
          <p className="eyebrow">NOTRE MISSION</p>

          <div>
            <h2 id="mission-heading" className="editorial">
              Vous donner une lecture claire de votre situation.
            </h2>

            <p>
              Une déclaration à préparer, des comptes à examiner, une société à
              faire évoluer : nous vous accompagnons dans ces démarches et vous
              aidons à en comprendre les implications pour votre entreprise.
            </p>
          </div>
        </div>
      </section>

      <section
        className={styles.principles}
        aria-labelledby="principles-heading"
      >
        <div className="container">
          <div data-reveal="" className={styles.sectionHeading}>
            <p className="eyebrow">NOS PRINCIPES DE TRAVAIL</p>

            <h2 id="principles-heading" className="editorial">
              La confiance se construit
              <br />
              dans le suivi.
            </h2>
          </div>

          <div className={styles.principlesGrid}>
            {principles.map((principle) => (
              <article
                data-reveal=""
                data-motion-card=""
                className={styles.principle}
                key={principle.number}
              >
                <span className={styles.principleNumber}>
                  {principle.number}
                </span>

                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.closing}>
        <div className={`container ${styles.closingInner}`}>
          <div>
            <p className="eyebrow">FAISONS CONNAISSANCE</p>
            <h2 className="editorial">Parlons de votre situation.</h2>
            <p className={styles.closingDescription}>
              Expliquez-nous votre activité et ce que vous attendez de votre
              accompagnement comptable.
            </p>
          </div>

          <Link href="/contact" className="k-button">
            Contacter le cabinet
            <span className="k-button__arrow">
              <Arrow />
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
