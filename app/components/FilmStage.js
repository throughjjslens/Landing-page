"use client";

import { useEffect, useRef, useState } from "react";
import { startFilmReel } from "../../lib/filmreel";
import { CLIPS, FRAMES } from "../../lib/siteContent";
import styles from "./FilmStage.module.css";

function readColors() {
  const cs = getComputedStyle(document.documentElement);
  const value = (name, fallback) => cs.getPropertyValue(name).trim() || fallback;
  return {
    bg: value("--bg", "#f2eee6"),
    film: value("--film", "#1a1611"),
    edge: value("--film-edge", "#3a3328"),
    hole: value("--bg", "#f2eee6"),
    gold: value("--gold", "#c4a15a"),
    goldDeep: value("--gold-deep", "#8f6a32"),
  };
}

export default function FilmStage() {
  const canvasRef = useRef(null);
  const [mode, setMode] = useState("3d");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let handle = null;
    let cancelled = false;

    const start = async () => {
      if (mode === "3d") {
        try {
          const { startThreeReel } = await import("../../lib/threereel");
          if (cancelled) return;
          handle = startThreeReel(canvas, {
            clips: CLIPS,
            posters: FRAMES,
            getColors: readColors,
            reduceMotion: reduce,
          });
          return;
        } catch (error) {
          console.error("3D film reel failed, falling back to 2D", error);
          if (!cancelled) setMode("2d");
          return;
        }
      }
      handle = startFilmReel(canvas, {
        frames: FRAMES,
        getColors: readColors,
        reduceMotion: reduce,
      });
    };

    // The film sits below the fold now, so it starts rolling when it comes into view.
    let observer = null;
    let idle = null;
    let timer = null;
    const launch = () => {
      if ("requestIdleCallback" in window) {
        idle = window.requestIdleCallback(start, { timeout: 800 });
      } else {
        timer = window.setTimeout(start, 100);
      }
    };
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer.disconnect();
            launch();
          }
        },
        { rootMargin: "0px 0px 20% 0px", threshold: 0.05 }
      );
      observer.observe(canvas);
    } else {
      launch();
    }

    return () => {
      cancelled = true;
      if (observer) observer.disconnect();
      if (idle !== null) window.cancelIdleCallback(idle);
      if (timer !== null) window.clearTimeout(timer);
      if (handle) handle.stop();
    };
  }, [mode]);

  return (
    <canvas
      key={mode}
      ref={canvasRef}
      className={styles.reel}
      aria-hidden="true"
    />
  );
}
