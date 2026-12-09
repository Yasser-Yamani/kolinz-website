"use client";

import { useState } from "react";
import styles from "./contact.module.css";
import RequestSelect from "./RequestSelect";

export default function ContactForm() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (name) => String(data.get(name) || "").trim();

    const name = read("name");
    const email = read("email");
    const phone = read("phone");
    const company = read("company");
    const request = read("request");
    const message = read("message");

    if (!name || !message) {
      setNotice("Merci de renseigner votre nom et votre message.");
      form.elements.namedItem(!name ? "name" : "message")?.focus();
      return;
    }

    const subject = `Demande de contact — ${request}`;
    const body = [
      "Bonjour,",
      "",
      message,
      "",
      "Mes coordonnées :",
      `Nom : ${name}`,
      `Email : ${email}`,
      ...(phone ? [`Téléphone : ${phone}`] : []),
      ...(company ? [`Société : ${company}`] : []),
      `Objet : ${request}`,
      "",
      "Cordialement,",
      name,
    ].join("\r\n");

    const emailLink =
      `mailto:contact@kolinz.ma?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    setNotice(
      "Votre application email est invitée à ouvrir le brouillon. " +
        "Vérifiez-le puis envoyez-le depuis cette application. " +
        "Si rien ne s’ouvre, écrivez directement à contact@kolinz.ma.",
    );

    window.location.href = emailLink;
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.fieldGrid}>
        <div className={styles.field}>
          <label htmlFor="contact-name">Nom et prénom *</label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            maxLength={100}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="contact-email">Adresse email *</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={150}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="contact-phone">
            Téléphone <span>(facultatif)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="contact-company">
            Société <span>(facultatif)</span>
          </label>
          <input
            id="contact-company"
            name="company"
            autoComplete="organization"
            maxLength={120}
          />
        </div>
      </div>

      <div className={styles.field}>
        <label id="request-label" htmlFor="contact-request">
          Objet de votre demande *
        </label>

        <RequestSelect />
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-message">Votre message *</label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          maxLength={1200}
          aria-describedby="message-help"
          required
        />
        <p id="message-help" className={styles.fieldHelp}>
          Présentez brièvement votre activité et votre besoin. Maximum 1 200
          caractères.
        </p>
      </div>

      <div className={styles.submitArea}>
        <button type="submit" className="k-button">
          Préparer mon email
          <span className="k-button__arrow">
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
          </span>
        </button>

        <p className={styles.deliveryNote}>
          Ce formulaire prépare un brouillon dans votre application email. Vous
          décidez ensuite de l’envoyer.
        </p>
      </div>

      <p
        className={notice ? styles.notice : styles.emptyNotice}
        role="status"
        aria-live="polite"
      >
        {notice}
      </p>
    </form>
  );
}
