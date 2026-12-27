import { REASONS } from "../../lib/siteContent";
import styles from "./WhySection.module.css";

export default function WhySection() {
  return (
    <section className={styles.why} id="why" aria-labelledby="why-title">
      <p className="label">Why couples pick JJ</p>
      <h2 id="why-title" data-motion="title">
        Simple, fast <span>and fun.</span>
      </h2>
      <div className={styles.list} data-motion="items">
        {REASONS.map(({ title, body }) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
