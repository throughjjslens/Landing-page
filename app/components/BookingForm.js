"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { getChosenPackage, subscribeChosenPackage } from "../../lib/chosenPackage";
import { PACKAGES } from "../../lib/packages";
import { BOOKING_YEARS, BRAND, EVENTS, OTHER_EVENT } from "../../lib/siteContent";
import { CUSTOM, HOUR, REEL, TEASER } from "../../lib/wedding";
import styles from "./BookingForm.module.css";

const FIRST_DAY = `${BOOKING_YEARS[0]}-01-01`;
const LAST_DAY = `${BOOKING_YEARS[BOOKING_YEARS.length - 1]}-12-31`;
const NOT_SURE = "Not sure yet";
const YES_NO = ["Not sure yet", "Yes", "No"];

const longDate = (value) =>
  new Date(`${value}T12:00:00`).toLocaleDateString("en-US", { dateStyle: "long" });

const eventName = (form) =>
  form.event === OTHER_EVENT ? form.other.trim() || "Other event" : form.event;

const kindOf = (event) =>
  event === "Wedding" ? "wedding" : event === "Engagement or proposal" ? "engagement" : "celebration";

const packageNames = (event) =>
  Object.values(PACKAGES[kindOf(event)].styles).flatMap((style) => style.tiers.map((t) => t.name));

const SERVICES = [HOUR.name, REEL.name, TEASER.name, ...CUSTOM.map((c) => c.name)];

function writeMessage(form, chosen) {
  const isWedding = form.event === "Wedding";
  const services = [...new Set([...form.services, ...(chosen?.services || [])])];
  const details = [
    form.name.trim() && `Name: ${form.name.trim()}`,
    form.partner.trim() && `Partner: ${form.partner.trim()}`,
    form.email.trim() && `Email: ${form.email.trim()}`,
    form.phone.trim() && `Phone: ${form.phone.trim()}`,
    form.handle.trim() && `Instagram: ${form.handle.trim()}`,
    `Event: ${eventName(form)}`,
    form.date && `Date: ${longDate(form.date)}`,
    form.venue.trim() && `Venue: ${form.venue.trim()}`,
    form.city.trim() && `City and state: ${form.city.trim()}`,
    form.pkg !== NOT_SURE && `Preferred package: ${form.pkg}`,
    chosen?.summary && chosen.summary !== form.pkg && `Selected: ${chosen.summary}`,
    chosen?.total && `Estimate: ${chosen.total}`,
    form.budget.trim() && `Content budget: ${form.budget.trim()}`,
    isWedding && `Coverage for both partners: ${form.both}`,
    isWedding && `Getting ready at separate locations: ${form.separate}`,
    services.length && `Requested services: ${services.join(", ")}`,
    form.availability.trim() && `Best times for a free consultation: ${form.availability.trim()}`,
    form.inspiration.trim() && `Inspiration: ${form.inspiration.trim()}`,
  ].filter(Boolean);
  return ["Hi JJ,", details.join("\n"), form.notes.trim() && `My vision: ${form.notes.trim()}`, "Are you available?"]
    .filter(Boolean)
    .join("\n\n");
}

const START = {
  name: "",
  partner: "",
  email: "",
  phone: "",
  handle: "",
  event: EVENTS[0],
  other: "",
  date: "",
  venue: "",
  city: "",
  pkg: NOT_SURE,
  budget: "",
  both: NOT_SURE,
  separate: NOT_SURE,
  services: [],
  inspiration: "",
  availability: "",
  notes: "",
};

// Nothing is sent from this page. The answers become a ready-to-send message in
// the visitor's own email app or Instagram.
export default function BookingForm() {
  const [form, setForm] = useState(START);
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState("");
  const dialogRef = useRef(null);
  const messageRef = useRef(null);

  const chosen = useSyncExternalStore(subscribeChosenPackage, getChosenPackage, () => null);

  // Keep the event and package in step with what was picked above.
  useEffect(() => {
    if (!chosen) return;
    setForm((current) => {
      const event = chosen.event
        ? chosen.event
        : ["Wedding", "Engagement or proposal"].includes(current.event)
          ? "Birthday"
          : current.event;
      return { ...current, event, pkg: chosen.pkg || NOT_SURE };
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

  const toggleService = (name) =>
    setForm((current) => ({
      ...current,
      services: current.services.includes(name)
        ? current.services.filter((s) => s !== name)
        : [...current.services, name],
    }));

  const isWedding = form.event === "Wedding";
  const options = packageNames(form.event);

  const onSubmit = (e) => {
    e.preventDefault();
    const subject = `Inquiry: ${eventName(form)}${form.date ? ` on ${longDate(form.date)}` : ""}`;
    window.location.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(writeMessage(form, chosen))}`;
    setStatus(
      `Your email app should open with your inquiry. Sending it does not reserve your date. I will check availability and reply with a personalized quote. If it does not open, write to ${BRAND.email}.`
    );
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
          Full name
          <input type="text" required autoComplete="name" {...bind("name")} />
        </label>
        {isWedding || form.event === "Engagement or proposal" ? (
          <label>
            Partner’s name
            <input type="text" autoComplete="off" {...bind("partner")} />
          </label>
        ) : null}
        <label className={styles.half}>
          Email address
          <input type="email" required autoComplete="email" {...bind("email")} />
        </label>
        <label className={styles.half}>
          Phone number
          <input type="tel" autoComplete="tel" {...bind("phone")} />
        </label>
        <label>
          Instagram handle <span className={styles.opt}>(optional)</span>
          <input type="text" autoComplete="off" placeholder="@yourname" {...bind("handle")} />
        </label>
        <label className={styles.half}>
          Type of celebration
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
        <label className={styles.half}>
          Venue
          <input type="text" autoComplete="off" {...bind("venue")} />
        </label>
        <label className={styles.half}>
          City and state
          <input type="text" autoComplete="off" {...bind("city")} />
        </label>
        <label className={styles.half}>
          Preferred package
          <select {...bind("pkg")}>
            <option>{NOT_SURE}</option>
            {options.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <label className={styles.half}>
          Content budget <span className={styles.opt}>(optional)</span>
          <input type="text" autoComplete="off" placeholder="For example: $1,500" {...bind("budget")} />
        </label>
        {isWedding ? (
          <>
            <label className={styles.half}>
              Coverage for both partners?
              <select {...bind("both")}>
                {YES_NO.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <label className={styles.half}>
              Getting ready at separate places?
              <select {...bind("separate")}>
                {YES_NO.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <fieldset className={styles.checks}>
              <legend>Extra services you are interested in</legend>
              {SERVICES.map((name) => (
                <label key={name}>
                  <input
                    type="checkbox"
                    checked={form.services.includes(name) || (chosen?.services || []).includes(name)}
                    onChange={() => toggleService(name)}
                  />
                  <span>{name}</span>
                </label>
              ))}
            </fieldset>
          </>
        ) : null}
        <label>
          Inspiration links or content ideas <span className={styles.opt}>(optional)</span>
          <textarea rows="2" {...bind("inspiration")} />
        </label>
        <label>
          Best days and times for a free consultation
          <input type="text" autoComplete="off" placeholder="For example: weekday evenings after 6" {...bind("availability")} />
        </label>
        <label>
          Tell me about your vision
          <textarea rows="3" {...bind("notes")} />
        </label>
        <div className={styles.actions}>
          <button type="submit" className={styles.primary}>
            Request a Personalized Quote
          </button>
          <button type="button" className={styles.secondary} onClick={openMessage}>
            Send on Instagram
          </button>
        </div>
        <p className={styles.status} role="status">
          {status ||
            "Sending an inquiry does not reserve your date. I will check availability and reply with a personalized quote."}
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
