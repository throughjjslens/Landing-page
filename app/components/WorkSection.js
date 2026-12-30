"use client";

import { BRAND } from "../../lib/siteContent";
import ReelGallery from "./ReelGallery";
import styles from "./WorkSection.module.css";

export default function WorkSection({ stats }) {
  return (
    <section id="work" className={styles.work} aria-labelledby="work-title">
      <p className="label">The work</p>
      <h2 id="work-title" data-motion="title">
        Real moments. <span>Real reactions.</span>
      </h2>
      <ul className={styles.views} data-motion="count">
        {stats.items.map(({ count, unit }) => (
          <li key={unit}>
            <strong>
              {count}
              <span> {unit}</span>
            </strong>
          </li>
        ))}
      </ul>
      <ReelGallery />
      <p className={styles.more}>
        <span>{stats.note}</span>
        <a href={BRAND.instagram}>Watch on Instagram</a>
        <a href={BRAND.tiktok}>Watch on TikTok</a>
      </p>
    </section>
  );
}
