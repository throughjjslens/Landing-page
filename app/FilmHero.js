"use client";

import { useEffect, useRef, useState } from "react";
import { startFilmReel } from "../lib/filmreel";

const FRAMES = Array.from({ length: 10 }, (_, i) => `/frames/f${String(i + 1).padStart(2, "0")}.jpg`);
const CLIPS = Array.from({ length: 6 }, (_, i) => `/clips/clip${i + 1}.mp4`);

function readColors() {
  const cs = getComputedStyle(document.documentElement);
  const v = (n, d) => cs.getPropertyValue(n).trim() || d;
  return {
    bg: v("--bg", "#fffcf6"),
    film: v("--film", "#1a1712"),
    edge: v("--film-edge", "#3a3328"),
    hole: v("--bg", "#fffcf6"),
    gold: v("--gold", "#f2b33d"),
    goldDeep: v("--gold-deep", "#b8760a"),
  };
}

const pad = (n) => String(n).padStart(2, "0");

export default function FilmHero() {
  const canvasRef = useRef(null);
  const tcRef = useRef(null);
  const [theme, setTheme] = useState("light");
  const [mode, setMode] = useState("3d");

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
    let handle = null;
    let cancelled = false;

    (async () => {
      if (mode === "3d") {
        try {
          const { startThreeReel } = await import("../lib/threereel");
          if (cancelled) return;
          handle = startThreeReel(canvas, {
            clips: CLIPS,
            posters: FRAMES,
            getColors: readColors,
            reduceMotion: reduce,
          });
          return;
        } catch (e) {
          if (!cancelled) setMode("2d");
          return;
        }
      }
      handle = startFilmReel(canvas, { frames: FRAMES, getColors: readColors, reduceMotion: reduce });
    })();

    return () => {
      cancelled = true;
      if (handle) handle.stop();
    };
  }, [mode]);

  const toggle = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("jj-theme", next);
    } catch (e) {}
  };

  useEffect(() => {
    const target = new Date("2027-01-01T00:00:00-05:00").getTime();
    const tick = () => {
      if (!tcRef.current) return;
      let d = Math.max(0, target - Date.now());
      const days = Math.floor(d / 864e5);
      d %= 864e5;
      const hh = Math.floor(d / 36e5);
      d %= 36e5;
      const mm = Math.floor(d / 6e4);
      const ss = Math.floor((d % 6e4) / 1e3);
      tcRef.current.textContent = `${pad(days)}:${pad(hh)}:${pad(mm)}:${pad(ss)}`;
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <canvas key={mode} ref={canvasRef} className="reel" aria-hidden="true" />
      <div className="pill r0" aria-label="Opening January 1, 2027">
        <span>Coming soon</span>
        <i className="pill-dot" />
        <span ref={tcRef} className="pill-count">00:00:00:00</span>
      </div>
      <nav className="links r0">
        <a href="https://www.instagram.com/throughjjslens__/">instagram</a>
        <a href="https://www.tiktok.com/@throughjjslens__">tiktok</a>
        <button onClick={toggle} aria-label="Switch light and dark mode">{theme === "light" ? "dark" : "light"}</button>
      </nav>
    </>
  );
}
