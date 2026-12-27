"use client";

import { useEffect, useRef, useState } from "react";
import { BRAND, NAV_LINKS } from "../../lib/siteContent";
import { useTheme } from "../../hooks/useTheme";
import styles from "./SiteHeader.module.css";

function ThemeButton({ theme, onClick }) {
  return (
    <button
      type="button"
      className={styles.theme}
      onClick={onClick}
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        {theme === "light" ? (
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
          </>
        )}
      </svg>
    </button>
  );
}

function Brand({ onClick }) {
  return (
    <a className={styles.brand} href="#top" onClick={onClick}>
      <span className={styles.eyebrow}>{BRAND.eyebrow}</span>
      <span className={styles.name}>{BRAND.name}</span>
    </a>
  );
}

export default function SiteHeader() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mark the section crossing the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          const href = `#${entry.target.id}`;
          if (entry.isIntersecting) setActive(href);
          else setActive((current) => (current === href ? "" : current));
        }),
      { rootMargin: "-45% 0px -54% 0px" }
    );
    NAV_LINKS.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  // The menu is phone and tablet only, so close it if the window grows.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1021px)");
    const onChange = () => wide.matches && menuRef.current?.close();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  const closeMenu = () => menuRef.current?.close();

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.bar}>
        <Brand />

        <div className={styles.capsule}>
          <nav className={styles.links} aria-label="Primary">
            {NAV_LINKS.filter((link) => !link.menuOnly).map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={active === link.href ? "true" : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            className={styles.menuButton}
            aria-haspopup="dialog"
            onClick={() => menuRef.current?.showModal()}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M4 9h16M4 15h16" />
            </svg>
            Menu
          </button>
        </div>

        <div className={styles.actions}>
          <ThemeButton theme={theme} onClick={toggleTheme} />
          <a className={styles.book} href="#book">
            Book a date
          </a>
        </div>
      </div>

      <dialog ref={menuRef} className={styles.menu} aria-label="Menu">
        <div className={styles.menuTop}>
          <Brand onClick={closeMenu} />
          <button type="button" className={styles.close} onClick={closeMenu}>
            Close
          </button>
        </div>
        <nav className={styles.menuLinks} aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className={styles.menuFoot}>
          <a href={BRAND.instagram}>Instagram</a>
          <a href={BRAND.tiktok}>TikTok</a>
          <a href={`mailto:${BRAND.email}`}>Email</a>
          <ThemeButton theme={theme} onClick={toggleTheme} />
        </div>
      </dialog>
    </header>
  );
}
