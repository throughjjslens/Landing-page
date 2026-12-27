"use client";

import { useEffect } from "react";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

// Sections opt in with a data-motion attribute; the movement is in motion.css.
//   title, rise   the element itself
//   items, wipe, bars, count   each child as it arrives
//   light, slide, grow   follow the scroll position
// The page is complete without this: things are only hidden once it runs, and
// only if they are still below the screen.
const STAGGER = 80;
const PER_CHILD = ["items", "wipe", "bars", "count"];
const clamp = (n) => Math.min(1, Math.max(0, n));

function countUp(item, delay) {
  const strong = item.querySelector("strong");
  const text = strong.firstChild;
  const final = text.nodeValue;
  const [, number, suffix] = final.match(/^([\d.]+)(.*)$/) || [];
  if (!number) return () => {};

  const decimals = (number.split(".")[1] || "").length;
  const begin = performance.now() + delay;
  let frame;
  const finish = () => {
    cancelAnimationFrame(frame);
    text.nodeValue = final;
    item.style.minWidth = "";
    delete item.dataset.counting;
  };
  const tick = (now) => {
    const t = clamp((now - begin) / 1500);
    if (t === 1) return finish();
    text.nodeValue = (number * (1 - (1 - t) ** 4)).toFixed(decimals) + suffix;
    frame = requestAnimationFrame(tick);
  };
  // Hold the width so the numbers beside it stay put.
  item.style.minWidth = `${item.offsetWidth}px`;
  item.dataset.counting = "";
  tick(performance.now());
  return finish;
}

function startReveals() {
  const waiting = new Set();
  const cleanups = [];

  document.querySelectorAll("[data-motion]").forEach((element) => {
    const kind = element.dataset.motion;
    if (["light", "slide", "grow"].includes(kind)) return;
    (PER_CHILD.includes(kind) ? [...element.children] : [element]).forEach((target) => {
      if (target.getBoundingClientRect().top < window.innerHeight) return;
      target.dataset.wait = kind;
      waiting.add(target);
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      const arrived = new Set();
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        // On phones most clips sit off to the side, so they all open together.
        const group = target.dataset.wait === "wipe" ? target.parentElement.children : [target];
        [...group].forEach((item) => waiting.has(item) && arrived.add(item));
      });
      [...arrived].forEach((target, order) => {
        const kind = target.dataset.wait;
        const delay = order * STAGGER;
        observer.unobserve(target);
        waiting.delete(target);
        target.style.setProperty("--delay", `${delay}ms`);
        delete target.dataset.wait;
        target.dataset.enter = kind;
        if (kind === "count") cleanups.push(countUp(target, delay));
        Promise.allSettled(target.getAnimations({ subtree: true }).map((a) => a.finished)).then(
          () => {
            delete target.dataset.enter;
            target.style.removeProperty("--delay");
          }
        );
      });
    },
    { rootMargin: "0px 0px -12% 0px" }
  );
  waiting.forEach((target) => observer.observe(target));

  return () => {
    observer.disconnect();
    waiting.forEach((target) => delete target.dataset.wait);
    cleanups.forEach((cleanup) => cleanup());
  };
}

function startScrubs() {
  const scrubs = [...document.querySelectorAll("[data-motion]")].filter((element) =>
    ["light", "slide", "grow"].includes(element.dataset.motion)
  );
  let frame = 0;

  const update = () => {
    frame = 0;
    const screen = window.innerHeight;
    // Read every position first, then write, so the browser lays out once.
    const tops = scrubs.map((element) => element.parentElement.getBoundingClientRect().top);
    const own = scrubs.map((element) => element.getBoundingClientRect().top);
    scrubs.forEach((element, i) => {
      if (element.dataset.motion === "light") {
        const words = element.querySelectorAll("strong");
        const progress = clamp((screen * 0.88 - own[i]) / (screen * 0.45));
        words.forEach((word, n) => word.toggleAttribute("data-dim", progress <= n / words.length));
      } else {
        element.style.setProperty("--progress", clamp((screen - tops[i]) / (screen * 0.75)).toFixed(3));
      }
    });
  };
  const request = () => {
    frame = frame || requestAnimationFrame(update);
  };

  update();
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", request);
    window.removeEventListener("resize", request);
    scrubs.forEach((element) => {
      element.style.removeProperty("--progress");
      element.querySelectorAll("[data-dim]").forEach((word) => word.removeAttribute("data-dim"));
    });
  };
}

export default function ScrollMotion() {
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reduceMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    const stopReveals = startReveals();
    const stopScrubs = startScrubs();
    return () => {
      stopReveals();
      stopScrubs();
    };
  }, [reduceMotion]);

  return null;
}
