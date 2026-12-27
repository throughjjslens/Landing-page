import { EVENTS, SERVICES } from "../../lib/siteContent";
import styles from "./ServicesSection.module.css";

export default function ServicesSection() {
  return (
    <section className={styles.services} id="services" aria-labelledby="services-title">
      <h2 id="services-title">
        If people are gathering, <span>we will film it.</span>
      </h2>
      <p className={styles.events}>
        We cover{" "}
        {EVENTS.map(({ plural }) => (
          <span key={plural}>
            <strong>{plural}</strong>,{" "}
          </span>
        ))}
        and whatever you are planning next.
      </p>
      <div className={styles.list}>
        {SERVICES.map((service) => (
          <article key={service.title}>
            <h3>{service.title}</h3>
            <p>{service.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
