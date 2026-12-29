"use client";

import { useEffect, useState } from "react";
import { REVIEWS } from "../../lib/reviews";
import styles from "./ReviewsSection.module.css";

const FIRST = 3;

const Stars = ({ count = 5 }) => (
  <span className={styles.stars} role="img" aria-label={`${count} out of 5 stars`}>
    {"★".repeat(count)}
  </span>
);

export default function ReviewsSection() {
  // Approved reviews come from the reviews database. REVIEWS in lib/reviews.js are
  // any you add by hand.
  const [saved, setSaved] = useState([]);
  const [more, setMore] = useState(false);

  useEffect(() => {
    fetch("/api/reviews")
      .then((res) => (res.ok ? res.json() : { reviews: [] }))
      .then((data) => setSaved(data.reviews || []))
      .catch(() => {});
  }, []);

  const reviews = [...REVIEWS.map((r, i) => ({ ...r, id: `by-hand-${i}` })), ...saved];
  const has = reviews.length > 0;
  const shown = more ? reviews : reviews.slice(0, FIRST);
  const average = has ? reviews.reduce((sum, r) => sum + (r.stars || 5), 0) / reviews.length : 0;

  return (
    <section id="reviews" className={styles.reviews} aria-labelledby="reviews-title">
      <p className="label">Kind words</p>
      <h2 id="reviews-title" data-motion="title">
        What people say <span>after the party.</span>
      </h2>

      {has ? (
        <>
          <p className={styles.average}>
            <Stars count={Math.round(average)} /> {average.toFixed(1)} from {reviews.length} review
            {reviews.length === 1 ? "" : "s"}
          </p>
          <ul className={styles.cards}>
            {shown.map((review) => (
              <li key={review.id}>
                <Stars count={review.stars} />
                <blockquote>{review.text}</blockquote>
                <p>
                  <strong>{review.name}</strong>
                  <span>{review.event}</span>
                </p>
              </li>
            ))}
          </ul>
          {reviews.length > FIRST ? (
            <button type="button" className={styles.more} onClick={() => setMore(!more)}>
              {more ? "Show fewer" : `Read all ${reviews.length} reviews`}
            </button>
          ) : null}
        </>
      ) : (
        <div className={styles.invite}>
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
