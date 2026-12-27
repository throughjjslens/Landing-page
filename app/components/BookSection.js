import { BRAND } from "../../lib/siteContent";
import BookingForm from "./BookingForm";
import styles from "./BookSection.module.css";

export default function BookSection() {
  return (
    <section className={styles.book} id="book" aria-labelledby="book-title">
      <div className={styles.panel} data-motion="grow">
        <div className={styles.intro}>
          <h2 id="book-title">
            Tell us the date. <span>We will bring the cameras.</span>
          </h2>
          <p>
            Now booking 2027 and 2028.
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
          </p>
        </div>
        <BookingForm />
      </div>
    </section>
  );
}
