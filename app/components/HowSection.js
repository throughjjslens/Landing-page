import { STEPS } from "../../lib/siteContent";
import styles from "./HowSection.module.css";

export default function HowSection() {
  return (
    <section className={styles.how} id="how" aria-labelledby="how-title">
      <h2 id="how-title" data-motion="title">
        Simple, from first message <span>to footage.</span>
      </h2>
      <ol data-motion="items">
        {STEPS.map(({ title, body }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
