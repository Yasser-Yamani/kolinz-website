import AnimatedDetails from "@/components/AnimatedDetails";
import Link from "next/link";
import styles from "./method.module.css";

export const metadata = {
  title: "Notre méthode",
  description:
    "Découvrez les quatre étapes de l’accompagnement Kolinz Conseil : analyse, conseil, mise en œuvre et suivi.",
};

const steps = [
  {
    number: "01",
    label: "Comprendre",
    title: "Partir de votre réalité.",
    description:
      "Nous prenons le temps de comprendre votre activité, votre organisation et vos obligations comptables, fiscales et juridiques.",
    detail:
      "Cet échange permet de préciser vos besoins, les sujets prioritaires et les particularités de votre entreprise.",
    takeaway: "Une lecture partagée de votre situation.",
  },
  {
    number: "02",
    label: "Conseiller",
    title: "Définir la suite ensemble.",
    description:
      "À partir de cette analyse, nous vous proposons un accompagnement adapté à vos objectifs et aux enjeux de votre entreprise.",
    detail:
      "Les actions à mener sont expliquées pour vous permettre de comprendre les choix proposés et leur place dans votre gestion.",
    takeaway: "Des priorités claires et un accompagnement adapté.",
  },
  {
    number: "03",
    label: "Mettre en œuvre",
    title: "Avancer avec rigueur.",
    description:
      "Nous mettons en œuvre les actions convenues avec une attention particulière à la précision du travail, aux délais et aux obligations applicables.",
    detail:
      "Comptabilité, fiscalité ou formalités juridiques : chaque intervention s’inscrit dans le suivi de votre dossier.",
    takeaway: "Des actions organisées autour de vos obligations.",
  },
  {
    number: "04",
    label: "Suivre",
    title: "Garder le fil de votre activité.",
    description:
      "Le suivi se poursuit dans la durée. Nous faisons le point sur votre dossier et ajustons nos recommandations à l’évolution de votre entreprise.",
    detail:
      "Ces échanges permettent d’anticiper les prochains sujets et de vous accompagner dans vos décisions.",
    takeaway: "Un suivi qui évolue avec votre entreprise.",
  },
];

const commitments = [
  {
    title: "Rigueur",
    text: "Un travail attentif aux pièces, aux échéances et aux obligations de votre entreprise.",
  },
  {
    title: "Clarté",
    text: "Des échanges compréhensibles pour savoir où en est votre dossier.",
  },
  {
    title: "Confidentialité",
    text: "Une attention constante à la discrétion dans le traitement des informations confiées.",
  },
  {
    title: "Proximité",
    text: "Un accompagnement tenant compte de votre activité et de vos préoccupations.",
  },
];

const questions = [
  {
    question: "À qui s’adressent les services de Kolinz Conseil ?",
    answer:
      "Le cabinet accompagne les entreprises, les sociétés, les entrepreneurs, les indépendants et les porteurs de projets. Le premier échange permet de préciser les besoins propres à votre activité.",
  },
  {
    question: "Pourquoi faire appel à un comptable agréé ?",
    answer:
      "Pour bénéficier d’un accompagnement professionnel dans le suivi de vos comptes et de vos obligations. Le cabinet vous aide également à comprendre votre situation financière et à préparer vos décisions.",
  },
  {
    question: "Accompagnez-vous les entreprises en création ?",
    answer:
      "Oui. Les prestations du cabinet comprennent la création de sociétés, la rédaction des statuts et les formalités liées à la vie de l’entreprise. Nous étudions avec vous l’accompagnement nécessaire à votre projet.",
  },
  {
    question: "Quels services proposez-vous ?",
    answer:
      "Nos domaines d’intervention couvrent la comptabilité, le conseil fiscal, les actes juridiques, l’assistance à la gestion et l’accompagnement des dirigeants.",
  },
  {
    question: "Comment se déroule l’accompagnement ?",
    answer:
      "Nous commençons par analyser votre situation. Nous définissons ensuite les actions adaptées, assurons leur mise en œuvre et poursuivons le suivi de votre dossier dans la durée.",
  },
  {
    question: "Les informations transmises sont-elles confidentielles ?",
    answer:
      "La confidentialité fait partie des engagements du cabinet. Les informations confiées sont traitées avec discrétion dans le cadre de votre accompagnement.",
  },
  {
    question: "Prenez-vous en charge les déclarations fiscales ?",
    answer:
      "Oui. Les déclarations fiscales périodiques font partie des prestations proposées, ainsi que le conseil fiscal et l’assistance lors de contrôles. Le périmètre de la mission est défini selon votre situation.",
  },
  {
    question: "L’accompagnement est-il personnalisé ?",
    answer:
      "Oui. Nous tenons compte de la taille de votre entreprise, de son secteur d’activité, de son organisation et de ses objectifs pour définir les interventions utiles.",
  },
  {
    question: "Comment contacter le cabinet ?",
    answer:
      "Vous pouvez nous joindre au 06 61 06 33 30 ou au 08 08 53 67 07, ou nous écrire à contact@kolinz.ma. Les coordonnées figurent également en bas de chaque page.",
  },
  {
    question: "Comment demander un devis ?",
    answer:
      "Contactez le cabinet en présentant votre activité et les prestations recherchées. Cet échange permettra de préciser votre besoin et de discuter d’une proposition adaptée.",
  },
];

function Arrow() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 12h15m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function MethodPage() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <nav aria-label="Fil d’Ariane" className={styles.breadcrumb}>
            <Link href="/">Accueil</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Notre méthode</span>
          </nav>

          <div className={styles.heroGrid}>
            <div>
              <p className={styles.eyebrow}>Notre méthode</p>
              <h1 className={styles.title}>
                Tout commence
                <br />
                par <em>vous comprendre.</em>
              </h1>
            </div>

            <div className={styles.heroCopy}>
              <p>
                Votre organisation, vos obligations, vos projets. Nous partons
                de votre situation pour construire un accompagnement qui vous
                correspond.
              </p>
              <a href="#parcours" className={styles.textLink}>
                Découvrir les quatre étapes
                <Arrow />
              </a>
            </div>
          </div>

          <ol className={styles.overview} aria-label="Les étapes">
            {steps.map((step) => (
              <li key={step.number}>
                <a href={`#etape-${step.number}`}>
                  <span>{step.number}</span>
                  {step.label}
                  <Arrow />
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="parcours"
        className={styles.journey}
        aria-labelledby="journey-title"
      >
        <div className={`container ${styles.journeyGrid}`}>
          <div className={styles.journeyIntro}>
            <p className={styles.eyebrow}>Du premier échange au suivi</p>
            <h2 id="journey-title" className={styles.sectionTitle}>
              Une méthode claire.
              <br />
              <em>À chaque étape.</em>
            </h2>
            <p>
              Écouter, analyser, agir et suivre : quatre temps pour organiser
              notre travail et vous donner de la visibilité.
            </p>
            <Link href="/services" className={styles.textLink}>
              Explorer nos services
              <Arrow />
            </Link>
          </div>

          <ol className={styles.timeline}>
            {steps.map((step) => (
              <li
                key={step.number}
                id={`etape-${step.number}`}
                data-timeline-step="" className={styles.step}
              >
                <span className={styles.marker} aria-hidden="true">
                  {step.number}
                </span>

                <div data-reveal="" className={styles.stepContent}>
                  <p className={styles.eyebrow}>
                    Étape {step.number} · {step.label}
                  </p>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <p>{step.detail}</p>

                  <div className={styles.takeaway}>
                    <span aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 4v11h14m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
                    {step.takeaway}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className={styles.commitments}
        aria-labelledby="commitments-title"
      >
        <div className="container">
          <div className={styles.commitmentHeading}>
            <div>
              <p className={styles.eyebrow}>Nos engagements</p>
              <h2 id="commitments-title" className={styles.sectionTitle}>
                La façon de travailler
                <br />
                compte aussi.
              </h2>
            </div>
            <p>
              Votre entreprise a ses propres contraintes. Notre accompagnement
              tient compte de sa taille, de son secteur et des sujets qui
              demandent votre attention.
            </p>
          </div>

          <div className={styles.commitmentGrid}>
            {commitments.map((item, index) => (
              <article key={item.title} data-reveal="" data-motion-card="" data-glow="" className={styles.commitment}>
                <span className={styles.commitmentNumber} aria-hidden="true">
                  0{index + 1}
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.faq} aria-labelledby="faq-title">
        <div className={`container ${styles.faqGrid}`}>
          <div>
            <p className={styles.eyebrow}>Avant de commencer</p>
            <h2 id="faq-title" className={styles.sectionTitle}>
              Vos premières
              <br />
              <em>questions.</em>
            </h2>
            <p className={styles.faqIntro}>
              Un point à préciser ? Le cabinet peut vous renseigner sur votre
              situation et les prestations adaptées.
            </p>
            <a href="mailto:contact@kolinz.ma" className={styles.textLink}>
              Nous écrire
              <Arrow />
            </a>
          </div>

          <div className={styles.questions}>
            {questions.map((item) => (
              <AnimatedDetails key={item.question} data-reveal="" className={styles.question}>
                <summary>
                  <span>{item.question}</span>
                  <span className={styles.plus} aria-hidden="true" />
                </summary>
                <div className={styles.answer}>
                  <p>{item.answer}</p>
                </div>
              </AnimatedDetails>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="closing-title">
        <div className={`container ${styles.closingInner}`}>
          <div>
            <p className={styles.eyebrow}>Le premier échange</p>
            <h2 id="closing-title" className={styles.sectionTitle}>
              Parlons de votre situation.
            </h2>
            <p>
              Présentez-nous votre activité et les sujets sur lesquels vous
              souhaitez être accompagné.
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
