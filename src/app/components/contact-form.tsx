"use client";

import { useState } from "react";
import styles from "../site.module.css";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <form className={styles.form}>
        <div className={styles.sentBox}>
          <span className={styles.sentIcon}>
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B2A4A"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m5 12 5 5 9-11" />
            </svg>
          </span>
          <h3 className={styles.sentTitle}>¡Mensaje enviado!</h3>
          <p className={styles.sentText}>
            Gracias por contactarnos. Te responderemos a la brevedad.
          </p>
        </div>
      </form>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.formFields}>
        <div>
          <label className={styles.formLabel} htmlFor="cf-name">
            Nombre
          </label>
          <input
            id="cf-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tu nombre completo"
            required
            className={styles.input}
          />
        </div>
        <div>
          <label className={styles.formLabel} htmlFor="cf-phone">
            Teléfono
          </label>
          <input
            id="cf-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="09xx xxx xxx"
            required
            className={styles.input}
          />
        </div>
        <div>
          <label className={styles.formLabel} htmlFor="cf-message">
            Mensaje
          </label>
          <textarea
            id="cf-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Contanos brevemente tu consulta"
            rows={4}
            required
            className={styles.textarea}
          />
        </div>
        <button type="submit" className={styles.submit}>
          Enviar Consulta
        </button>
      </div>
    </form>
  );
}
