"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { getChosenPackage, subscribeChosenPackage } from "../../lib/chosenPackage";
import { BOOKING_YEARS, BRAND, EVENTS } from "../../lib/siteContent";
import styles from "./BookingForm.module.css";

const FIRST_DAY = `${BOOKING_YEARS[0]}-01-01`;
const LAST_DAY = `${BOOKING_YEARS[BOOKING_YEARS.length - 1]}-12-31`;

const longDate = (value) =>
  new Date(`${value}T12:00:00`).toLocaleDateString("en-US", { dateStyle: "long" });

function writeMessage({ name, event, date, place, notes }, chosen) {
  const details = [
    name.trim() && `Name: ${name.trim()}`,
    `Event: ${event}`,
    date && `Date: ${longDate(date)}`,
    place.trim() && `Location: ${place.trim()}`,
    chosen && `Package: ${chosen.summary}`,
    chosen && `Estimate: ${chosen.total}`,
  ].filter(Boolean);
  return ["Hi JJ,", details.join("\n"), notes.trim(), "Are you available?"]
    .filter(Boolean)
    .join("\n\n");
}

// Nothing is sent from this page. The answers become a ready-to-send message in
// the visitor's own email app or Instagram.
export default function BookingForm() {
  const [form, setForm] = useState({ name: "", event: EVENTS[0].single, date: "", place: "", notes: "" });
  const [status, setStatus] = useState("");

  const chosen = useSyncExternalStore(subscribeChosenPackage, getChosenPackage, () => null);

  // Keep the event in step with the kind of package picked.
  useEffect(() => {
    if (!chosen) return;
    setForm((current) => {
      if (chosen.event) return { ...current, event: chosen.event };
      return current.event === "Wedding" ? { ...current, event: EVENTS[0].single } : current;
    });
  }, [chosen]);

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
    )}&body=${encodeURIComponent(writeMessage(form, chosen))}`;
    setStatus(`Your email app should open with the message. If not, write to ${BRAND.email}.`);
  };

  const onInstagram = async () => {
    try {
      await navigator.clipboard.writeText(writeMessage(form, chosen));
      setStatus("Message copied. Paste it into the Instagram chat.");
    } catch (error) {
      console.error("Could not copy the booking message", error);
      setStatus("The message could not be copied. You can type it into the Instagram chat.");
    }
  };

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      {chosen ? (
        <p className={styles.chosen}>
          <span>{chosen.name}</span>
          <span>{chosen.total}</span>
        </p>
      ) : null}
      <label>
        Your name
        <input type="text" autoComplete="name" {...bind("name")} />
      </label>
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
        Your vision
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
