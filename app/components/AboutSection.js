import { WORK_ITEMS } from "../../lib/siteContent";
import WorkClip from "./WorkClip";
import styles from "./AboutSection.module.css";

const BEHIND_THE_CAMERA = WORK_ITEMS.find((item) => item.id === "camera");

export default function AboutSection() {
  return (
    <section className={styles.about} id="about" aria-labelledby="about-title">
      <div className={styles.copy}>
        <h2 id="about-title">
          Close enough to feel it, <span>quiet enough to miss us.</span>
        </h2>
        <p>
          Through JJ&rsquo;s Lens films events across Washington DC, Maryland and Virginia. We work in the
          middle of the room, so what you get back feels like the night you had, even years later.
        </p>
      </div>
      <WorkClip item={BEHIND_THE_CAMERA} className={styles.clip} />
    </section>
  );
}
