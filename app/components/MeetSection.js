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
            I see ordinary moments differently, and I turn them into content couples relive and share
            for years.
          </p>
          <p>
            I grew up on music from across Africa, the Caribbean and the US, so I can plan around your
            culture and your playlist, whether that is Cameroonian, Nigerian, Ghanaian, Ivorian,
            Congolese, South African or something all your own.
          </p>
          <p>
            I show up energetic, welcoming and ready to make your people comfortable on camera.
          </p>
        </div>
      </div>
    </section>
  );
}
