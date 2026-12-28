import { REVIEWS } from "../../lib/reviews";
import styles from "./ReviewsSection.module.css";

const Stars = ({ count = 5 }) => (
  <span className={styles.stars} role="img" aria-label={`${count} out of 5 stars`}>
    {"★".repeat(count)}
  </span>
);

export default function ReviewsSection() {
  const has = REVIEWS.length > 0;

  return (
    <section id="reviews" className={styles.reviews} aria-labelledby="reviews-title">
      <p className="label">Kind words</p>
      <h2 id="reviews-title" data-motion="title">
        What people say <span>after the party.</span>
      </h2>

      {has ? (
        <ul className={styles.cards} data-motion="items">
          {REVIEWS.map((review) => (
            <li key={review.name + review.text.slice(0, 12)}>
              <Stars count={review.stars} />
              <blockquote>{review.text}</blockquote>
              <p>
                <strong>{review.name}</strong>
                <span>{review.event}</span>
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <div className={styles.invite} data-motion="items">
          <Stars />
          <p>Celebrated with JJ? Your words could be right here.</p>
        </div>
      )}

      <p className={styles.cta}>
        <a href="/review">Leave a review</a>
        <span>Takes about a minute.</span>
      </p>
    </section>
  );
}
