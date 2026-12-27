import { SERVICES } from "../../lib/siteContent";
import styles from "./ServicesSection.module.css";

export default function ServicesSection() {
  return (
    <section className={styles.services} id="services" aria-labelledby="services-title">
      <p className="label">What I create</p>
      <h2 id="services-title" data-motion="title">
        More than recording. <span>I direct the fun.</span>
      </h2>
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
