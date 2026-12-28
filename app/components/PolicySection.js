import { POLICIES } from "../../lib/siteContent";
import styles from "./PolicySection.module.css";

export default function PolicySection() {
  return (
    <section className={styles.policies} id="policies" aria-labelledby="policies-title">
      <p className="label">Good to know</p>
      <h2 id="policies-title" data-motion="title">
        Simple policies. <span>No surprises.</span>
      </h2>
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
