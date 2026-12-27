import { BRAND } from "../../lib/siteContent";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <p>
        {BRAND.eyebrow} {BRAND.name}
      </p>
      <nav aria-label="Social">
        <a href={BRAND.instagram}>Instagram</a>
        <a href={BRAND.tiktok}>TikTok</a>
        <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
      </nav>
    </footer>
  );
}
