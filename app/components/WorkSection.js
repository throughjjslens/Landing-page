"use client";

import { useState } from "react";
import { BRAND, WORK_ITEMS } from "../../lib/siteContent";
import WorkClip from "./WorkClip";
import styles from "./WorkSection.module.css";

export default function WorkSection({ stats }) {
  const [active, setActive] = useState(0);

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
      <div className={styles.panels} data-motion="wipe">
        {WORK_ITEMS.map((item, index) => (
          <div
            key={item.id}
            className={`${styles.panel} ${index === active ? styles.active : ""}`}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(index)}
          >
            <WorkClip item={item} className={styles.clip} />
            <button
              type="button"
              aria-pressed={index === active}
              onClick={() => setActive(index)}
              onFocus={() => setActive(index)}
            >
              <span>{item.title}</span>
            </button>
          </div>
        ))}
      </div>
      <p className={styles.more}>
        <span>{stats.note}</span>
        <a href={BRAND.instagram}>Watch on Instagram</a>
        <a href={BRAND.tiktok}>Watch on TikTok</a>
      </p>
    </section>
  );
}
