import { BRAND } from "../../lib/siteContent";
import FilmStage from "./FilmStage";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} id="top" aria-label="Introduction">
      {/* The headline sits under the canvas, so the film rolls over the words. */}
      <h1 className={styles.title}>
        <span className={styles.lineOne}>
          <span>Unroll the</span>
        </span>{" "}
        <span className={styles.lineTwo}>
          <span>moment.</span>
        </span>
      </h1>

      <FilmStage />

      <p className={styles.booking}>
        <strong>Now booking 2027 and 2028</strong>
        <span>DC, Maryland and Virginia</span>
      </p>

      <div className={styles.intro}>
        <p className={styles.lead}>
          Event videography and social content across the DMV, made to feel like being in the room.
        </p>
        <div className={styles.actions}>
          <a className={styles.cta} href={BRAND.instagramDm}>
            Book your date
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <a className={styles.watch} href="#work">
            Watch the films
          </a>
        </div>
      </div>
    </section>
  );
}
