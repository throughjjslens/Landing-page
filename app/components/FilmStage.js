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

    // Let the page become usable first; the film follows a moment later.
    const useIdle = "requestIdleCallback" in window;
    const wait = useIdle
      ? window.requestIdleCallback(start, { timeout: 1200 })
      : window.setTimeout(start, 200);

    return () => {
      cancelled = true;
      if (useIdle) window.cancelIdleCallback(wait);
      else window.clearTimeout(wait);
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
