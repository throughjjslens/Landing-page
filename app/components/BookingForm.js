"use client";

import { useState } from "react";
import { BOOKING_YEARS, BRAND, EVENTS } from "../../lib/siteContent";
import styles from "./BookingForm.module.css";

const FIRST_DAY = `${BOOKING_YEARS[0]}-01-01`;
const LAST_DAY = `${BOOKING_YEARS[BOOKING_YEARS.length - 1]}-12-31`;

const longDate = (value) =>
  new Date(`${value}T12:00:00`).toLocaleDateString("en-US", { dateStyle: "long" });

function writeMessage({ event, date, place, notes }) {
  const details = [
    `Event: ${event}`,
    date && `Date: ${longDate(date)}`,
    place.trim() && `Location: ${place.trim()}`,
  ].filter(Boolean);
  return ["Hi JJ,", details.join("\n"), notes.trim(), "Are you available?"]
    .filter(Boolean)
    .join("\n\n");
}

// Nothing is sent from this page. The answers become a ready-to-send message in
// the visitor's own email app or Instagram.
export default function BookingForm() {
  const [form, setForm] = useState({ event: EVENTS[0].single, date: "", place: "", notes: "" });
  const [status, setStatus] = useState("");

  const bind = (name) => ({
    name,
    value: form[name],
    onChange: (e) => {
      setForm((current) => ({ ...current, [name]: e.target.value }));
      setStatus("");
    },
  });

  const onSubmit = (e) => {
    e.preventDefault();
    const subject = `${form.event}${form.date ? ` on ${longDate(form.date)}` : ""}`;
    window.location.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(writeMessage(form))}`;
    setStatus(`Your email app should open with the message. If not, write to ${BRAND.email}.`);
  };

  const onInstagram = async () => {
    try {
      await navigator.clipboard.writeText(writeMessage(form));
      setStatus("Message copied. Paste it into the Instagram chat.");
    } catch (error) {
      console.error("Could not copy the booking message", error);
      setStatus("The message could not be copied. You can type it into the Instagram chat.");
    }
  };

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <label className={styles.half}>
        Event
        <select {...bind("event")}>
          {EVENTS.map(({ single }) => (
            <option key={single}>{single}</option>
          ))}
          <option>Something else</option>
        </select>
      </label>
      <label className={styles.half}>
        Date
        <input type="date" min={FIRST_DAY} max={LAST_DAY} {...bind("date")} />
      </label>
      <label>
        Venue or city
        <input type="text" autoComplete="off" {...bind("place")} />
      </label>
      <label>
        Anything we should know
        <textarea rows="3" {...bind("notes")} />
      </label>
      <div className={styles.actions}>
        <button type="submit" className={styles.primary}>
          Write the email
        </button>
        <a
          className={styles.secondary}
          href={BRAND.instagramDm}
          target="_blank"
          rel="noreferrer"
          onClick={onInstagram}
        >
          Copy and open Instagram
        </a>
      </div>
      <p className={styles.status} role="status">
        {status}
      </p>
    </form>
  );
}
