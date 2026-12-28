import { BRAND } from "../../lib/siteContent";
import Logo from "./Logo";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div>
        <Logo className={styles.logo} />
        <p>Wedding and event content creation. Making events memorable.</p>
      </div>
      <nav aria-label="Social">
        <a href={BRAND.instagram}>Instagram</a>
        <a href={BRAND.tiktok}>TikTok</a>
        <a href="/review">Leave a review</a>
        <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
      </nav>
    </footer>
  );
}
