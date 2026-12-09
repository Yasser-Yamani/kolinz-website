import AnimatedDetails from "@/components/AnimatedDetails";
import styles from "./page.module.css";
import Link from "next/link";

function Arrow({ diagonal = false }) {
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
      {diagonal ? (
        <path d="M6 18 18 6M6 6h12v12" />
      ) : (
        <path d="M4 12h16m-6-6 6 6-6 6" />
      )}
    </svg>
  );
}

const services = [
  {
    number: "01",
    title: "Comptabilité",
    description:
      "Tenue des comptes, préparation des bilans et suivi de votre situation comptable.",
  },
  {
    number: "02",
    title: "Fiscalité",
    description:
      "Préparation des déclarations et accompagnement dans vos démarches fiscales.",
  },
  {
    number: "03",
    title: "Vie juridique",
    description:
      "Accompagnement à la création de société et dans les formalités qui suivent son évolution.",
  },
  {
    number: "04",
    title: "Conseil de gestion",
    description:
      "Tableaux de bord et analyse des résultats pour éclairer les décisions de votre entreprise.",
  },
];

export default function Home() {
  return (
    <>
      <main id="main-content" tabIndex={-1}>
        <section id="accueil" className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.heroContent}>
              <p className={`eyebrow ${styles.heroEyebrow}`}>
                Cabinet de comptabilité & conseil
                <span>Tanger, Maroc</span>
              </p>

              <h1 className={`editorial ${styles.title}`}>
                Vos comptes.
                <br />
                Vos décisions.
                <br />
                <em>Notre attention.</em>
              </h1>

              <p className={styles.heroDescription}>
                Comptabilité, fiscalité et vie de l’entreprise. Kolinz Conseil
                vous accompagne dans les obligations du quotidien comme dans les
                décisions qui engagent la suite.
              </p>

              <div className={styles.heroActions}>
                <a href="/contact" className="k-button">
                  Parlons de votre entreprise
                  <span className="k-button__arrow">
                    <Arrow />
                  </span>
                </a>

                <a href="#expertises" className={styles.secondaryLink}>
                  Découvrir nos expertises
                  <Arrow diagonal />
                </a>
              </div>
            </div>

            <div data-glow="" className={styles.heroArtwork} aria-hidden="true">
              <div className={styles.artFrame} />
              <div className={styles.artFrameInner} />

              <div className={styles.monogram}>
                <span className={styles.monogramC}>C</span>
                <span className={styles.monogramK}>K</span>
              </div>

              <span className={styles.artLineHorizontal} />
              <span className={styles.artLineVertical} />

              <div className={styles.artCaption}>
                <span>KOLINZ CONSEIL</span>
                <span>COMPTABILITÉ · FISCALITÉ · GESTION</span>
              </div>
            </div>

            <div className={styles.heroBottom}>
              <p>
                Un cabinet à Tanger.
                <span>Un interlocuteur pour votre entreprise.</span>
              </p>

              <a href="#cabinet" className={styles.scrollLink}>
                Le cabinet
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </section>

        <section
          id="expertises"
          className={styles.expertiseSection}
          aria-labelledby="expertises-heading"
        >
          <div className="container">
            <div data-reveal="" className={styles.sectionHeading}>
              <p className="eyebrow">NOS EXPERTISES</p>
              <h2 id="expertises-heading" className="editorial">
                À chaque sujet,
                <br />
                un accompagnement précis.
              </h2>
            </div>

            <div className={styles.serviceList}>
              {services.map((service) => (
                <AnimatedDetails data-reveal="" className={styles.service} key={service.number}>
                  <summary className={styles.serviceSummary}>
                    <span className={styles.serviceNumber}>
                      {service.number}
                    </span>

                    <h3>{service.title}</h3>

                    <span className={styles.serviceToggle} aria-hidden="true">
                      <span />
                      <span />
                    </span>
                  </summary>

                  <div className={styles.serviceBody}>
                    <p>{service.description}</p>

                    <a href="/contact">
                      Échanger avec le cabinet
                      <Arrow />
                    </a>
                  </div>
                </AnimatedDetails>
              ))}
            </div>
          </div>
        </section>

        <section id="cabinet" className={styles.aboutSection}>
          <div className={`container ${styles.aboutInner}`}>
            <div>
              <p className="eyebrow">LE CABINET</p>
              <h2 className={`editorial ${styles.aboutTitle}`}>
                Comprendre votre activité.
                <em>Suivre son évolution.</em>
              </h2>
            </div>

            <div data-reveal="" className={styles.aboutCopy}>
              <p>
                Installé à Tanger, Kolinz Conseil accompagne les entreprises et
                les entrepreneurs dans leur gestion comptable, fiscale et
                juridique.
              </p>

              <p>
                Le cabinet est dirigé par M. Rachid Koli, comptable agréé. Son
                rôle : vous aider à tenir vos obligations, comprendre vos
                comptes et préparer les prochaines étapes de votre activité.
              </p>

              <Link href="/a-propos" className={styles.aboutLink}>
                Faire connaissance
                <Arrow diagonal />
              </Link>
            </div>
          </div>
        </section>

        <section
          id="methode"
          className={styles.methodSection}
          aria-labelledby="method-heading"
        >
          <div className={`container ${styles.methodInner}`}>
            <div data-reveal="" className={styles.methodIntro}>
              <p className="eyebrow">NOTRE MÉTHODE</p>

              <h2 id="method-heading" className="editorial">
                Un premier échange.
                <br />
                Puis un suivi.
              </h2>

              <p className={styles.methodDescription}>
                Chaque entreprise arrive avec une situation différente. Notre
                accompagnement commence par la comprendre.
              </p>

              <a href="/contact" className={styles.aboutLink}>
                Présenter votre projet
                <Arrow diagonal />
              </a>
            </div>

            <ol className={styles.methodSteps}>
              {[
                {
                  number: "01",
                  title: "Comprendre votre situation",
                  text: "Votre activité, votre organisation et les questions à traiter : nous faisons le point avec vous.",
                },
                {
                  number: "02",
                  title: "Définir l’accompagnement",
                  text: "Nous précisons les démarches à engager et les documents nécessaires pour avancer.",
                },
                {
                  number: "03",
                  title: "Mettre en œuvre",
                  text: "Le cabinet prend en charge les travaux convenus et vous sollicite lorsque des informations sont nécessaires.",
                },
                {
                  number: "04",
                  title: "Suivre votre évolution",
                  text: "Nous échangeons sur votre situation et ajustons l’accompagnement lorsque vos besoins changent.",
                },
              ].map((step) => (
                <li data-reveal="" data-motion-card="" className={styles.methodStep} key={step.number}>
                  <span className={styles.methodNumber} aria-hidden="true">
                    {step.number}
                  </span>

                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className={styles.contactSection}>
          <div className={`container ${styles.contactInner}`}>
            <div>
              <p className="eyebrow">PREMIER ÉCHANGE</p>
              <h2 className="editorial">
                Où en est
                <br />
                votre entreprise ?
              </h2>
              <p className={styles.contactDescription}>
                Présentez-nous votre activité et les sujets sur lesquels vous
                souhaitez être accompagné.
              </p>
            </div>

            <div className={styles.contactOptions}>
              <a
                href="mailto:contact@kolinz.ma"
                data-motion-link="" className={styles.contactOption}
              >
                <span>ÉCRIVEZ-NOUS</span>
                <strong>contact@kolinz.ma</strong>
                <Arrow diagonal />
              </a>

              <a href="tel:+212661063330" data-motion-link="" className={styles.contactOption}>
                <span>APPELEZ LE CABINET</span>
                <strong>06 61 06 33 30</strong>
                <Arrow diagonal />
              </a>

              <p>Tanger, Maroc</p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
