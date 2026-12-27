import { BRAND, FAQS } from "../../lib/siteContent";
import styles from "./FaqSection.module.css";

export default function FaqSection() {
  return (
    <section className={styles.faq} id="faq" aria-labelledby="faq-title">
      <div className={styles.intro}>
        <p className="label">Quick answers</p>
        <h2 id="faq-title" data-motion="title">
          Good <span>questions.</span>
        </h2>
        <p>
          Something else on your mind? <a href={`mailto:${BRAND.email}`}>Send me an email</a>
        </p>
      </div>
      <div className={styles.list} data-motion="items">
        {FAQS.map(({ question, answer }) => (
          <details key={question} name="faq">
            <summary>
              {question}
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="M12 5v14" />
              </svg>
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
