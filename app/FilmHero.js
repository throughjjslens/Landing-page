"use client";

import { useEffect, useRef, useState } from "react";
import { startFilmReel } from "../lib/filmreel";

const FRAMES = Array.from({ length: 10 }, (_, i) => `/frames/f${String(i + 1).padStart(2, "0")}.jpg`);

export default function FilmHero() {
  const canvasRef = useRef(null);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    let saved = null;
    try {
      saved = localStorage.getItem("jj-theme");
    } catch (e) {}
    const t = saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setTheme(t);
    document.documentElement.dataset.theme = t;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const read = () => {
      const cs = getComputedStyle(document.documentElement);
      const v = (n, d) => cs.getPropertyValue(n).trim() || d;
      return {
        film: v("--film", "#1a1712"),
        edge: v("--film-edge", "#3a3328"),
        hole: v("--bg", "#fffcf6"),
        gold: v("--gold", "#f2b33d"),
        goldDark: v("--gold-deep", "#b8760a"),
      };
    };
    const reel = startFilmReel(canvas, { frames: FRAMES, getColors: read, reduceMotion: reduce });
    return () => reel.stop();
  }, []);

  const toggle = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("jj-theme", next);
    } catch (e) {}
  };

  return (
    <>
      <canvas ref={canvasRef} className="reel" aria-hidden="true" />
      <button className="theme" onClick={toggle} aria-label="Switch light and dark mode">
        {theme === "light" ? "Dark" : "Light"}
      </button>
    </>
  );
}
