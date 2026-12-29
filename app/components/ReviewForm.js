"use client";

import { useState } from "react";
import { BRAND, EVENTS, OTHER_EVENT } from "../../lib/siteContent";
import styles from "./ReviewForm.module.css";

// Reviews are saved to the reviews database (see lib/reviewStore.js) and wait for
// JJ to approve them before they show on the website.
export default function ReviewForm() {
  const [f, setF] = useState({ stars: 5, name: "", event: EVENTS[0], other: "", handle: "", text: "", share: true, website: "" });
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const set = (key, value) => {
    setF((current) => ({ ...current, [key]: value }));
    setStatus("");
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!f.name.trim() || f.text.trim().length < 10) {
      setStatus("Please add your name and a few words first.");
      return;
    }
    if (f.event === OTHER_EVENT && !f.other.trim()) {
      setStatus("Please type what you celebrated.");
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, event: f.event === OTHER_EVENT ? f.other.trim() : f.event }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) setDone(true);
      else setStatus(data.error || `Something went wrong. You can also email ${BRAND.email}.`);
    } catch {
      setStatus(`Something went wrong. You can also email ${BRAND.email}.`);
    }
    setSending(false);
  };

  if (done) {
    return (
      <div className={styles.thanks} role="status">
        <p className={styles.stars}>★★★★★</p>
        <h2>Thank you, {f.name.trim().split(" ")[0]}.</h2>
        <p>
          Your review is with JJ. {f.share ? "Once she approves it, it will show on the website." : "She will keep it private."}
        </p>
        <a href="/">Back to the website</a>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <fieldset className={styles.rating}>
        <legend>Your rating</legend>
        {[1, 2, 3, 4, 5].map((n) => (
          <label key={n}>
            <input type="radio" name="stars" value={n} checked={f.stars === n} onChange={() => set("stars", n)} />
            <span aria-hidden="true" data-on={n <= f.stars}>
              ★
            </span>
            <span className={styles.hidden}>
              {n} star{n === 1 ? "" : "s"}
            </span>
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
          maxLength={1500}
          placeholder="What was it like to work with JJ? How did you feel when you got your reels?"
          value={f.text}
          onChange={(e) => set("text", e.target.value)}
        />
      </label>
      <label>
        Instagram handle <small>(optional, never shown)</small>
        <input type="text" autoComplete="off" placeholder="@yourname" value={f.handle} onChange={(e) => set("handle", e.target.value)} />
      </label>
      {/* Hidden from people. Spam bots fill it in and get ignored. */}
      <label className={styles.hidden} aria-hidden="true">
        Website
        <input type="text" tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set("website", e.target.value)} />
      </label>
      <label className={styles.check}>
        <input type="checkbox" checked={f.share} onChange={(e) => set("share", e.target.checked)} />
        <span>JJ can share my review on her website.</span>
      </label>
      <div className={styles.actions}>
        <button type="submit" className={styles.primary} disabled={sending}>
          {sending ? "Sending…" : "Send my review"}
        </button>
      </div>
      <p className={styles.status} role="status">
        {status}
      </p>
    </form>
  );
}
