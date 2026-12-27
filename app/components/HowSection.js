import { POLICIES, STEPS } from "../../lib/siteContent";
import styles from "./HowSection.module.css";

export default function HowSection() {
  return (
    <section className={styles.how} id="how" aria-labelledby="how-title">
      <p className="label">How booking works</p>
      <h2 id="how-title" data-motion="title">
        Easy from hello <span>to footage.</span>
      </h2>
      <ol data-motion="items">
        {STEPS.map(({ title, body }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{body}</p>
          </li>
        ))}
      </ol>
      <dl data-motion="items">
        {POLICIES.map(({ title, body }) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
