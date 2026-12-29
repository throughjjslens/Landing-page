"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import styles from "./WorkClip.module.css";

export default function WorkClip({ item, className = "" }) {
  const videoRef = useRef(null);
  const reduceMotion = usePrefersReducedMotion();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch((error) => {
            // Scrolling past before playback starts is not a fault.
            if (error.name !== "AbortError") {
              console.error("Could not play work clip", item.id, error);
            }
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [item.id, reduceMotion]);

  return (
    <div className={`${styles.clip} ${className}`}>
      {failed ? (
        <img src={item.poster} alt={item.alt} width="720" height="1280" />
      ) : (
        <video
          ref={videoRef}
          poster={item.poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={item.alt}
          onError={() => setFailed(true)}
        >
          <source src={item.clip} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
