"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { getChosenPackage, subscribeChosenPackage } from "../../lib/chosenPackage";
import { BOOKING_YEARS, BRAND, EVENTS, OTHER_EVENT } from "../../lib/siteContent";
import styles from "./BookingForm.module.css";

const FIRST_DAY = `${BOOKING_YEARS[0]}-01-01`;
const LAST_DAY = `${BOOKING_YEARS[BOOKING_YEARS.length - 1]}-12-31`;

const longDate = (value) =>
  new Date(`${value}T12:00:00`).toLocaleDateString("en-US", { dateStyle: "long" });

const eventName = (form) =>
  form.event === OTHER_EVENT ? form.other.trim() || "Other event" : form.event;

function writeMessage(form, chosen) {
  const { name, date, place, notes } = form;
  const event = eventName(form);
  const details = [
    name.trim() && `Name: ${name.trim()}`,
    `Event: ${event}`,
    date && `Date: ${longDate(date)}`,
    place.trim() && `Location: ${place.trim()}`,
    chosen && `Package: ${chosen.summary}`,
    chosen?.total && `Estimate: ${chosen.total}`,
  ].filter(Boolean);
  return ["Hi JJ,", details.join("\n"), notes.trim(), "Are you available?"]
    .filter(Boolean)
    .join("\n\n");
}

// Nothing is sent from this page. The answers become a ready-to-send message in
// the visitor's own email app or Instagram.
export default function BookingForm() {
  const [form, setForm] = useState({ name: "", event: EVENTS[0], other: "", date: "", place: "", notes: "" });
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState("");
  const dialogRef = useRef(null);
  const messageRef = useRef(null);

  const chosen = useSyncExternalStore(subscribeChosenPackage, getChosenPackage, () => null);

  // Keep the event in step with the kind of package picked.
  useEffect(() => {
    if (!chosen) return;
    setForm((current) => {
      if (chosen.event) return { ...current, event: chosen.event };
      return ["Wedding", "Engagement or proposal"].includes(current.event)
        ? { ...current, event: "Birthday" }
        : current;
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
    const subject = `${eventName(form)}${form.date ? ` on ${longDate(form.date)}` : ""}`;
    window.location.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(writeMessage(form, chosen))}`;
    setStatus(`Your email app should open with the message. If not, write to ${BRAND.email}.`);
  };

  const openMessage = () => {
    if (form.event === OTHER_EVENT && !form.other.trim()) {
      setStatus("Please type what you are celebrating first.");
      return;
    }
    setMessage(writeMessage(form, chosen));
    setCopied("");
    dialogRef.current.showModal();
  };

  // Instagram links cannot carry a message, so it goes through the clipboard.
  const onInstagram = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied("Copied. Paste it in the chat and press send.");
    } catch {
      // Older and in-app browsers, such as the one inside Instagram.
      messageRef.current.select();
      setCopied(
        document.execCommand("copy")
          ? "Copied. Paste it in the chat and press send."
          : "Copy the selected message, then paste it in the chat."
      );
    }
  };

  return (
    <>
      <form className={styles.form} onSubmit={onSubmit}>
        {chosen ? (
          <p className={styles.chosen}>
            <span>{chosen.name}</span>
            {chosen.total ? <span>{chosen.total}</span> : null}
          </p>
        ) : null}
        <label>
          Your name
          <input type="text" autoComplete="name" {...bind("name")} />
        </label>
        <label className={styles.half}>
          Event
          <select {...bind("event")}>
            {EVENTS.map((event) => (
              <option key={event}>{event}</option>
            ))}
            <option>{OTHER_EVENT}</option>
          </select>
        </label>
        <label className={styles.half}>
          Date
          <input type="date" min={FIRST_DAY} max={LAST_DAY} {...bind("date")} />
        </label>
        {form.event === OTHER_EVENT ? (
          <label>
            What are you celebrating?
            <input
              type="text"
              required
              autoComplete="off"
              placeholder="For example: anniversary, retirement, naming ceremony"
              {...bind("other")}
            />
          </label>
        ) : null}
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
          <button type="button" className={styles.secondary} onClick={openMessage}>
            Send on Instagram
          </button>
        </div>
        <p className={styles.status} role="status">
          {status}
        </p>
      </form>

      <dialog ref={dialogRef} className={styles.message} aria-labelledby="message-title">
        <h3 id="message-title">Your message to JJ</h3>
        <p>Read it over and change anything you like. Then paste it in the chat and press send.</p>
        <textarea
          ref={messageRef}
          aria-label="Your message"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setCopied("");
          }}
        />
        <a
          className={styles.primary}
          href={BRAND.instagramDm}
          target="_blank"
          rel="noreferrer"
          onClick={onInstagram}
        >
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
