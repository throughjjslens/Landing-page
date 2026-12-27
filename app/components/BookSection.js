import { BRAND } from "../../lib/siteContent";
import BookingForm from "./BookingForm";
import styles from "./BookSection.module.css";

export default function BookSection() {
  return (
    <section className={styles.book} id="book" aria-labelledby="book-title">
      <div className={styles.panel} data-motion="grow">
        <div className={styles.intro}>
          <div>
            <p className="label">Check your date</p>
            <h2 id="book-title">
              Tell me <span>about your day.</span>
            </h2>
          </div>
          <p>
            Fill in the form. It takes about two minutes.
            <br />
            Based in the DMV and open to everywhere: PA, DE, NYC, NJ, NC, SC, ATL, TX and beyond.
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
          </p>
        </div>
        <BookingForm />
      </div>
    </section>
  );
}
