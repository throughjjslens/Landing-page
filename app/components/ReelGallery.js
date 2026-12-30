"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { applyLayout, CATEGORIES, clipOf, ITEMS, posterOf } from "../../lib/gallery";
import styles from "./ReelGallery.module.css";

const FIRST = { all: 12, other: 8 };
const MORE = 12;

const labelOf = (id) => CATEGORIES.find((c) => c.id === id)?.label || "";

export default function ReelGallery() {
  const [layout, setLayout] = useState(null);
  const [cat, setCat] = useState("all");
  const [shown, setShown] = useState(FIRST.all);
  const [open, setOpen] = useState(-1);
  const [hover, setHover] = useState("");
  const opener = useRef(null);

  // JJ's saved order and hidden reels, if she has changed anything.
  useEffect(() => {
    fetch("/api/gallery")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => data?.layout && setLayout(data.layout))
      .catch(() => {});
  }, []);

  const items = useMemo(() => applyLayout(ITEMS, layout), [layout]);
  const counts = useMemo(() => {
    const out = { all: items.length };
    for (const c of CATEGORIES) out[c.id] = items.filter((i) => i.cat === c.id).length;
    return out;
  }, [items]);
  const list = useMemo(() => (cat === "all" ? items : items.filter((i) => i.cat === cat)), [items, cat]);
  const visible = list.slice(0, shown);

  const pick = (id) => {
    setCat(id);
    setShown(id === "all" ? FIRST.all : FIRST.other);
  };

  const close = useCallback(() => {
    setOpen(-1);
    opener.current?.focus();
  }, []);

  return (
    <div className={styles.gallery}>
      <div className={styles.tabs} role="group" aria-label="Choose a kind of celebration" data-motion="items">
        {[{ id: "all", label: "All" }, ...CATEGORIES].map((c) =>
          counts[c.id] ? (
            <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => pick(c.id)}>
              {c.label}
              <span>{counts[c.id]}</span>
            </button>
          ) : null
        )}
      </div>

      <ul className={`${styles.grid} ${cat === "all" ? styles.featured : ""}`}>
        {visible.map((item, index) => (
          <li key={item.id}>
            <button
              type="button"
              className={styles.card}
              aria-label={`Watch reel ${index + 1}, ${labelOf(item.cat)}`}
              onClick={(e) => {
                opener.current = e.currentTarget;
                setOpen(index);
              }}
              onPointerEnter={(e) => e.pointerType === "mouse" && setHover(item.id)}
              onPointerLeave={() => setHover("")}
            >
              <img src={posterOf(item.id)} alt="" loading="lazy" decoding="async" width="540" height="960" />
              {hover === item.id ? (
                <video src={clipOf(item.id)} poster={posterOf(item.id)} muted loop autoPlay playsInline />
              ) : null}
              <span className={styles.tag}>{labelOf(item.cat)}</span>
              <svg className={styles.play} viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
            </button>
          </li>
        ))}
      </ul>

      {list.length > shown ? (
        <button type="button" className={styles.more} onClick={() => setShown(shown + MORE)}>
          Show more <span>{list.length - shown} left</span>
        </button>
      ) : null}

      {open >= 0 ? <Viewer list={list.slice(0, Math.max(shown, open + 1))} start={open} onClose={close} /> : null}
    </div>
  );
}

function Viewer({ list, start, onClose }) {
  const [index, setIndex] = useState(start);
  const videoRef = useRef(null);
  const touch = useRef(null);
  const item = list[index];

  const go = useCallback(
    (step) => setIndex((i) => (i + step + list.length) % list.length),
    [list.length]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [go, onClose]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.play().catch(() => {});
  }, [index]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div
      className={styles.viewer}
      role="dialog"
      aria-modal="true"
      aria-label="Reel viewer"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current == null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        touch.current = null;
        if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
      }}
    >
      <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
      <button type="button" className={`${styles.nav} ${styles.prev}`} onClick={() => go(-1)} aria-label="Previous reel">
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path d="m15 5-7 7 7 7" />
        </svg>
      </button>
      <div className={styles.stage}>
        <video
          key={item.id}
          ref={videoRef}
          src={clipOf(item.id)}
          poster={posterOf(item.id)}
          autoPlay
          loop
          playsInline
          onClick={toggle}
        />
        <p className={styles.meta}>
          <span>{labelOf(item.cat)}</span>
          <span>
            {index + 1} / {list.length}
          </span>
        </p>
        <a href="#book" className={styles.book} onClick={onClose}>
          Book your date
        </a>
      </div>
      <button type="button" className={`${styles.nav} ${styles.next}`} onClick={() => go(1)} aria-label="Next reel">
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path d="m9 5 7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
