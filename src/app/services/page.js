import DiagonalArrow from "@/components/DiagonalArrow";
import Link from "next/link";
import styles from "./services.module.css";

export const metadata = {
  title: "Nos services",
  description:
    "Les services de Kolinz Conseil à Tanger : comptabilité, fiscalité, actes juridiques, gestion et accompagnement des dirigeants.",
};

const services = [
  {
    id: "comptabilite",
    number: "01",
    shortTitle: "Comptabilité",
    title: "Comptabilité & suivi des comptes",
    introduction:
      "Organiser votre comptabilité et disposer des éléments nécessaires pour comprendre la situation de votre entreprise.",
    prestations: [
      "Tenue de la comptabilité générale et analytique",
      "Établissement des bilans et comptes annuels",
      "Suivi financier et reporting",
      "Conseil comptable",
    ],
  },
  {
    id: "fiscalite",
    number: "02",
    shortTitle: "Fiscalité",
    title: "Traitement & conseil fiscal",
    introduction:
      "Préparer vos déclarations et vous accompagner dans les questions fiscales liées à votre activité.",
    prestations: [
      "Déclarations fiscales périodiques",
      "Conseil et étude de votre situation fiscale",
      "Assistance lors de contrôles fiscaux",
      "Suivi des évolutions réglementaires",
    ],
  },
  {
    id: "juridique",
    number: "03",
    shortTitle: "Vie juridique",
    title: "Actes juridiques & formalités",
    introduction:
      "Vous accompagner dans les documents et démarches liés à la création de votre société et aux changements qui jalonnent sa vie.",
    prestations: [
      "Création de sociétés",
      "Rédaction des statuts",
      "Modifications juridiques",
      "Procès-verbaux et formalités légales",
    ],
  },
  {
    id: "gestion",
    number: "04",
    shortTitle: "Gestion",
    title: "Assistance à la gestion",
    introduction:
      "Mettre vos chiffres au service du suivi de l’entreprise, avec des outils adaptés à votre organisation.",
    prestations: [
      "Mise en place de tableaux de bord",
      "Analyse financière et suivi des performances",
      "Aide à la prise de décision",
      "Accompagnement opérationnel",
    ],
  },
  {
    id: "dirigeants",
    number: "05",
    shortTitle: "Dirigeants",
    title: "Accompagnement des dirigeants",
    introduction:
      "Prendre du recul sur votre activité, examiner vos projets et préparer les prochaines étapes avec le cabinet.",
    prestations: [
      "Conseil stratégique personnalisé",
      "Suivi régulier de l’activité",
      "Identification des risques à anticiper",
      "Accompagnement dans la durée",
    ],
  },
];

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

export default function ServicesPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className={styles.hero}>
        <div className="container">
          <nav className={styles.breadcrumb} aria-label="Fil d’Ariane">
            <Link href="/">Accueil</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Nos services</span>
          </nav>

          <div className={styles.heroContent}>
            <p className="eyebrow">LES EXPERTISES DU CABINET</p>

            <h1 className="editorial">
              Votre activité avance.
              <br />
              <em>Nous suivons ses enjeux.</em>
            </h1>

            <p className={styles.heroDescription}>
              De la tenue des comptes aux décisions de gestion, Kolinz Conseil
              accompagne les entreprises et leurs dirigeants à Tanger.
            </p>
          </div>

          <div className={styles.heroBottom}>
            <span>Comptabilité · Fiscalité · Conseil</span>
            <a href="#service-index">
              Explorer les prestations
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>

      <div className={`container ${styles.contentLayout}`}>
        <aside className={styles.sidebar}>
          <nav id="service-index" aria-label="Sommaire des services">
            <p className={styles.indexLabel}>VOTRE BESOIN</p>

            <ol className={styles.indexList}>
              {services.map((service) => (
                <li key={service.id}>
                  <a href={`#${service.id}`}>
                    <span>{service.number}</span>
                    {service.shortTitle}
                    <span className={styles.indexArrow} aria-hidden="true">
                      <DiagonalArrow />
                    </span>
                  </a>
                </li>
              ))}
            </ol>

            <div className={styles.sidebarNote}>
              <p>Vous ne savez pas par où commencer ?</p>
              <Link href="/contact">Échangeons sur votre situation.</Link>
            </div>
          </nav>
        </aside>

        <div className={styles.serviceSections}>
          {services.map((service) => (
            <section
              id={service.id}
              key={service.id}
              data-reveal="" data-service-section="" className={styles.serviceSection}
              aria-labelledby={`${service.id}-heading`}
            >
              <div className={styles.serviceHeading}>
                <span className={styles.largeNumber} aria-hidden="true">
                  {service.number}
                </span>

                <div>
                  <p className="eyebrow">KOLINZ CONSEIL</p>
                  <h2 id={`${service.id}-heading`} className="editorial">
                    {service.title}
                  </h2>
                </div>
              </div>

              <p className={styles.introduction}>{service.introduction}</p>

              <h3 className={styles.listHeading}>Les prestations</h3>

              <ul className={styles.prestations}>
                {service.prestations.map((prestation) => (
                  <li key={prestation}>
                    <span aria-hidden="true"><DiagonalArrow /></span>
                    {prestation}
                  </li>
                ))}
              </ul>

              <Link href="/contact" data-motion-link="" className={styles.serviceContact}>
                Discuter de ce besoin
                <Arrow />
              </Link>
            </section>
          ))}
        </div>
      </div>

      <section className={styles.closing}>
        <div className={`container ${styles.closingInner}`}>
          <div>
            <p className="eyebrow">UNE MISSION À DÉFINIR ENSEMBLE</p>
            <h2 className="editorial">
              Commençons par
              <br />
              votre besoin.
            </h2>
          </div>

          <div className={styles.closingCopy}>
            <p>
              Un premier échange permet de préciser votre situation, les travaux
              attendus et le périmètre de l’accompagnement.
            </p>

            <Link href="/contact" className="k-button">
              Contacter le cabinet
              <span className="k-button__arrow">
                <Arrow />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
