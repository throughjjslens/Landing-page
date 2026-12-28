import styles from "./MeetSection.module.css";

export default function MeetSection() {
  return (
    <section className={styles.meet} id="meet" aria-labelledby="meet-title">
      <div className={styles.card}>
        <p className="label">Meet JJ</p>
        <h2 id="meet-title" data-motion="slide">Hi, I&rsquo;m JJ.</h2>
        <div className={styles.copy} data-motion="items">
          <p className={styles.lead}>
            I&rsquo;m the founder and creative director of Through JJ&rsquo;s Lens, based in Maryland.
            A wedding, a birthday, a graduation, a baby on the way, a big yes. If it matters to you,
            it matters to me. Come as you are, bring your people, and let&rsquo;s make it unforgettable.
          </p>
          <p>
            I don&rsquo;t just film your day. I set the vibe, direct the fun and catch the laughs, the
            happy tears and the moments nobody plans. Then I turn them into reels you&rsquo;ll replay,
            share and feel for years.
          </p>
          <p>
            I grew up on music from across Africa, the Caribbean and the US, so your culture, your
            outfits and your playlist get the love they deserve.
          </p>
          <p>
            <strong>You live it. I&rsquo;ve got the content.</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
