import Link from "next/link";
import Logo from "../components/Logo";
import ReviewForm from "../components/ReviewForm";
import styles from "../components/ReviewForm.module.css";

export const metadata = {
  title: "Leave a review | Through JJ's Lens",
  description: "Celebrated with Through JJ's Lens? Tell JJ how it went.",
  alternates: { canonical: "/review" },
  robots: { index: false, follow: false },
};

export default function ReviewPage() {
  return (
    <main className={styles.page}>
      <Link href="/" className={styles.logo} aria-label="Through JJ's Lens home">
        <Logo className={styles.mark} />
      </Link>
      <p className="label">Your turn</p>
      <h1 className={styles.title}>
        How was <span>your day?</span>
      </h1>
      <p className={styles.lead}>
        Thank you for letting me be part of it. Your words help the next person feel sure about booking.
      </p>
      <ReviewForm />
    </main>
  );
}
