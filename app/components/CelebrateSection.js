"use client";

import { chooseKind } from "../../lib/chosenPackage";
import { CELEBRATIONS, EXPERIENCES } from "../../lib/siteContent";
import styles from "./CelebrateSection.module.css";

export default function CelebrateSection() {
  return (
    <section className={styles.celebrate} id="celebrate" aria-labelledby="celebrate-title">
      <p className="label">Pick your experience</p>
      <h2 id="celebrate-title" data-motion="title">
        What are we <span>celebrating?</span>
      </h2>
      <p className={styles.events} data-motion="light">
        {CELEBRATIONS.map((event, i) => (
          <span key={event}>
            {i === CELEBRATIONS.length - 1 ? "and " : null}
            <strong>{event}</strong>
            {i < CELEBRATIONS.length - 1 ? ", " : "."}
          </span>
        ))}
      </p>
      <div className={styles.cards} data-motion="items">
        {EXPERIENCES.map(({ kind, label, title, body }) => (
          <a key={kind} href="#packages" onClick={() => chooseKind(kind)}>
            <span>{label}</span>
            <h3>{title}</h3>
            <p>{body}</p>
            <strong>
              See packages
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </strong>
          </a>
        ))}
      </div>
    </section>
  );
}
