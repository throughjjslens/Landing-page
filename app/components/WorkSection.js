"use client";

import { useState } from "react";
import { WORK_ITEMS } from "../../lib/siteContent";
import WorkClip from "./WorkClip";
import styles from "./WorkSection.module.css";

export default function WorkSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="work" className={styles.work} aria-labelledby="work-title">
      <h2 id="work-title">
        Recent moments, <span>straight from the room.</span>
      </h2>
      <div className={styles.panels}>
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
    </section>
  );
}
