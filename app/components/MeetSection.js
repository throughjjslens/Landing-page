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
            Couples, families, friends, graduates, new parents, birthday stars. Whoever you are and
            whatever you&rsquo;re celebrating, you&rsquo;re welcome here.
          </p>
          <p>
            I turn real moments into reels you&rsquo;ll replay and share for years. I grew up on music
            from across Africa, the Caribbean and the US, so your culture and your playlist are always
            in good hands.
          </p>
          <p>
            You stay in the moment. Dance, laugh, hug your people. I bring the energy and cover the
            content.
          </p>
        </div>
      </div>
    </section>
  );
}
