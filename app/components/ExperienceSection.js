import { EXPERIENCE } from "../../lib/siteContent";
import styles from "./ExperienceSection.module.css";

export default function ExperienceSection() {
  return (
    <section className={styles.experience} id="experience" aria-labelledby="experience-title">
      <p className="label">The JJ’s Experience</p>
      <h2 id="experience-title" data-motion="title">
        You party. <span>I make it unforgettable.</span>
      </h2>
      <p className={styles.lead}>
        Four simple steps, from your first message to the reels you will watch for years.
      </p>
      <ol data-motion="bars">
        {EXPERIENCE.map(({ title, body }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
