"use client";

import { useState } from "react";
import { BRAND } from "../../lib/siteContent";
import { ISSUES } from "../../lib/trends";
import styles from "./TrendsSection.module.css";

export default function TrendsSection() {
  const [index, setIndex] = useState(0);
  const issue = ISSUES[index];

  return (
    <section id="edit" className={styles.edit} aria-labelledby="edit-title">
      <div className={styles.head}>
        <p className={styles.kicker}>
          Monthly trend report <span aria-hidden="true">/</span> Issue {issue.number}
        </p>
        <h2 id="edit-title" data-motion="title">
          The Edit <span>{issue.month}</span>
        </h2>
        <p className={styles.headline}>{issue.headline}</p>
        <p className={styles.intro}>{issue.intro}</p>
        {ISSUES.length > 1 ? (
          <div className={styles.months} role="group" aria-label="Choose a month">
            {ISSUES.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
              >
                {item.month}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <ol className={styles.cards} data-motion="items">
        {issue.trends.map((trend, i) => (
          <li key={trend.title} className={styles.card}>
            <span className={styles.num} aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className={styles.tag}>{trend.tag}</p>
            <h3>{trend.title}</h3>
            <p className={styles.body}>{trend.body}</p>
            <p className={styles.jj}>
              <span>In JJ&rsquo;s lens</span>
              {trend.jj}
            </p>
            <p className={styles.source}>
              {trend.sources.map((source, s) => (
                <span key={source.url}>
                  {s > 0 ? " and " : "Source: "}
                  <a href={source.url} target="_blank" rel="noreferrer">
                    {source.name}
                  </a>
                </span>
              ))}
            </p>
          </li>
        ))}
      </ol>

      <div className={styles.quick}>
        <p className={styles.quickLabel}>Quick hits</p>
        <ul>
          {issue.quick.map((item) => (
            <li key={item.text}>
              <p>{item.text}</p>
              <a href={item.source.url} target="_blank" rel="noreferrer">
                {item.source.name}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p className={styles.cta}>
        <span>A new Edit lands every month.</span>
        <a href="#book">Book your date</a>
        <a href={BRAND.instagram}>See it as reels</a>
      </p>
    </section>
  );
}
