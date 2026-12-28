import FilmStage from "./FilmStage";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} id="top" aria-label="Introduction">
      <div className={styles.top}>
        <p className={styles.booking}>
          <strong>Now booking 2027 | 2028</strong>
          <span>Based in the DMV, open to everywhere</span>
        </p>

        <h1 className={styles.title}>
          <span className={styles.line}>
            <span>Your big day,</span>
          </span>
          <span className={styles.line}>
            <span>filmed like a movie.</span>
          </span>
        </h1>

        <div className={styles.intro}>
          <p className={styles.lead}>
            Fun, fast reels of your wedding or celebration. Raw footage in 24 hours. Edited reels
            in 72 hours.
          </p>
          <div className={styles.actions}>
            <a className={styles.cta} href="#book">
              Check my date
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a className={styles.watch} href="#packages">
              See packages
            </a>
          </div>
        </div>
      </div>

      {/* The film lives here, centered under the buttons. */}
      <div className={styles.stage}>
        <FilmStage />
      </div>
    </section>
  );
}
