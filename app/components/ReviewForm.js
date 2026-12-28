"use client";

import { useRef, useState } from "react";
import { BRAND, EVENTS, OTHER_EVENT } from "../../lib/siteContent";
import styles from "./ReviewForm.module.css";

const write = (f) =>
  [
    "Hi JJ, here is my review.",
    `Stars: ${f.stars} out of 5`,
    `Name: ${f.name.trim()}`,
    `Celebration: ${f.event === OTHER_EVENT ? f.other.trim() || "Other" : f.event}`,
    f.handle.trim() && `Instagram: ${f.handle.trim()}`,
    "",
    f.text.trim(),
    "",
    f.share
      ? "You have my permission to share this review on your website and social media."
      : "Please keep this review private.",
  ]
    .filter((line) => line !== false && line !== "")
    .join("\n");

// Nothing is sent from this page. The review becomes a ready-to-send email or
// Instagram message, the same way the booking form works.
export default function ReviewForm() {
  const [f, setF] = useState({ stars: 5, name: "", event: EVENTS[0], other: "", handle: "", text: "", share: true });
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState("");
  const dialogRef = useRef(null);
  const messageRef = useRef(null);

  const set = (key, value) => {
    setF((current) => ({ ...current, [key]: value }));
    setStatus("");
  };

  const ready = () => {
    if (!f.name.trim() || !f.text.trim()) {
      setStatus("Please add your name and a few words first.");
      return false;
    }
    if (f.event === OTHER_EVENT && !f.other.trim()) {
      setStatus("Please type what you celebrated.");
      return false;
    }
    return true;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!ready()) return;
    window.location.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(
      `Review from ${f.name.trim()}`
    )}&body=${encodeURIComponent(write(f))}`;
    setStatus(`Your email app should open with your review. If not, write to ${BRAND.email}.`);
  };

  const openInstagram = () => {
    if (!ready()) return;
    setMessage(write(f));
    setCopied("");
    dialogRef.current.showModal();
  };

  const onCopy = async () => {
    const done = "Copied. Paste it in the chat and press send.";
    try {
      await navigator.clipboard.writeText(message);
      setCopied(done);
    } catch {
      messageRef.current.select();
      setCopied(document.execCommand("copy") ? done : "Copy the selected message, then paste it in the chat.");
    }
  };

  return (
    <>
      <form className={styles.form} onSubmit={onSubmit}>
        <fieldset className={styles.rating}>
          <legend>Your rating</legend>
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n}>
              <input
                type="radio"
                name="stars"
                value={n}
                checked={f.stars === n}
                onChange={() => set("stars", n)}
              />
              <span aria-hidden="true" data-on={n <= f.stars}>
                ★
              </span>
              <span className={styles.hidden}>{n} star{n === 1 ? "" : "s"}</span>
            </label>
          ))}
        </fieldset>
        <label>
          Your name
          <input type="text" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} />
        </label>
        <label>
          What did we celebrate?
          <select value={f.event} onChange={(e) => set("event", e.target.value)}>
            {EVENTS.map((event) => (
              <option key={event}>{event}</option>
            ))}
            <option>{OTHER_EVENT}</option>
          </select>
        </label>
        {f.event === OTHER_EVENT ? (
          <label>
            Type it in
            <input type="text" autoComplete="off" value={f.other} onChange={(e) => set("other", e.target.value)} />
          </label>
        ) : null}
        <label>
          Your review
          <textarea
            rows="5"
            placeholder="What was it like to work with JJ? How did you feel when you got your reels?"
            value={f.text}
            onChange={(e) => set("text", e.target.value)}
          />
        </label>
        <label>
          Instagram handle <small>(optional)</small>
          <input type="text" autoComplete="off" placeholder="@yourname" value={f.handle} onChange={(e) => set("handle", e.target.value)} />
        </label>
        <label className={styles.check}>
          <input type="checkbox" checked={f.share} onChange={(e) => set("share", e.target.checked)} />
          <span>JJ can share my review on her website and social media.</span>
        </label>
        <div className={styles.actions}>
          <button type="submit" className={styles.primary}>
            Send by email
          </button>
          <button type="button" className={styles.secondary} onClick={openInstagram}>
            Send on Instagram
          </button>
        </div>
        <p className={styles.status} role="status">
          {status}
        </p>
      </form>

      <dialog ref={dialogRef} className={styles.message} aria-labelledby="review-message-title">
        <h2 id="review-message-title">Your review for JJ</h2>
        <p>Read it over and change anything you like. Then paste it in the chat and press send.</p>
        <textarea
          ref={messageRef}
          aria-label="Your review"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setCopied("");
          }}
        />
        <a className={styles.primary} href={BRAND.instagramDm} target="_blank" rel="noreferrer" onClick={onCopy}>
          Copy and open Instagram
        </a>
        <button type="button" className={styles.back} onClick={() => dialogRef.current.close()}>
          Back to the form
        </button>
        <p className={styles.copied} role="status">
          {copied}
        </p>
      </dialog>
    </>
  );
}
