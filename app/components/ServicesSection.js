import { EVENTS, SERVICES } from "../../lib/siteContent";
import styles from "./ServicesSection.module.css";

export default function ServicesSection() {
  return (
    <section className={styles.services} id="services" aria-labelledby="services-title">
      <h2 id="services-title" data-motion="title">
        Your videographer films the day. <span>We film the feeling around it.</span>
      </h2>
      <p className={styles.events} data-motion="light">
        Content creation for{" "}
        {EVENTS.map(({ plural }) => (
          <span key={plural}>
            <strong>{plural}</strong>,{" "}
          </span>
        ))}
        and every celebration in between.
      </p>
      <div className={styles.list} data-motion="items">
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
