"use client";

import { useState } from "react";
import { setChosenPackage } from "../../lib/chosenPackage";
import { money, PACKAGES } from "../../lib/packages";
import {
  CUSTOM,
  EVERY_WEDDING,
  EVERY_WEDDING_NOTE,
  HOUR,
  MOMENTS,
  REEL,
  SECOND_CREATOR_NOTE,
  TEASER,
  WEDDING_PACKAGES,
} from "../../lib/wedding";
import styles from "./WeddingPackages.module.css";

const priceOf = (id) => PACKAGES.wedding.styles.all.tiers.find((t) => t.id === id);

const Check = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

function Stepper({ label, note, value, max, onChange }) {
  return (
    <div className={styles.stepper} role="group" aria-label={label}>
      <p>
        <strong>{label}</strong>
        <span>{note}</span>
      </p>
      <button type="button" aria-label={`Fewer: ${label}`} disabled={value <= 0} onClick={() => onChange(value - 1)}>
        −
      </button>
      <output aria-live="polite">{value}</output>
      <button type="button" aria-label={`More: ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  );
}

export default function WeddingPackages() {
  const [base, setBase] = useState("full-wedding");
  const [hours, setHours] = useState(0);
  const [reels, setReels] = useState(0);
  const [teaser, setTeaser] = useState(false);
  const [custom, setCustom] = useState([]);

  const pkg = WEDDING_PACKAGES.find((p) => p.id === base);
  const tier = priceOf(base);
  const total = tier.price + hours * HOUR.price + reels * REEL.price + (teaser ? TEASER.price : 0);
  const customNames = CUSTOM.filter((c) => custom.includes(c.id)).map((c) => c.name);
  const toggle = (id) => setCustom((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));

  const choose = (id) => {
    const p = WEDDING_PACKAGES.find((x) => x.id === id);
    setChosenPackage({ event: "Wedding", name: p.name, pkg: p.name, summary: p.name, total: "", services: [] });
  };

  const sendBuild = () => {
    const picks = [
      hours && `${hours} additional hour${hours === 1 ? "" : "s"}`,
      reels && `${reels} additional edited reel${reels === 1 ? "" : "s"}`,
      teaser && "Same-day edited teaser",
    ].filter(Boolean);
    setChosenPackage({
      event: "Wedding",
      name: `${pkg.name} + your add-ons`,
      pkg: pkg.name,
      summary: [pkg.name, ...picks].join(", "),
      total: `${money(total)}${customNames.length ? " plus custom quote items" : ""}`,
      services: [...picks, ...customNames],
    });
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.cards}>
        {WEDDING_PACKAGES.map((p) => {
          const t = priceOf(p.id);
          return (
            <article key={p.id} className={`${styles.card} ${t.popular ? styles.popular : ""}`}>
              {t.popular ? <em className={styles.badge}>Most complete</em> : null}
              <p className={styles.num}>{p.id === "getting-ready" ? "Package 01" : "Package 02"}</p>
              <h3>{p.name}</h3>
              <p className={styles.who}>{p.forWho}</p>

              <ul className={styles.moments} aria-label={`Covers: ${p.coversNote}`}>
                {MOMENTS.map((m, i) => (
                  <li key={m} data-on={p.covers[i]}>
                    {p.covers[i] ? <Check /> : null}
                    {m}
                  </li>
                ))}
              </ul>

              <p className={styles.price}>
                <small>Starting at</small>
                {money(t.price)}
              </p>
              <dl className={styles.stats}>
                <div>
                  <dt>Coverage</dt>
                  <dd>Up to {t.hours} hours</dd>
                </div>
                <div>
                  <dt>Edited reels</dt>
                  <dd>{t.reels}</dd>
                </div>
              </dl>

              <p className={styles.intro}>{p.intro}</p>
              <h4>{p.lead}</h4>
              <ul className={styles.list}>
                {p.main.map((item) => (
                  <li key={item}>
                    <Check />
                    {item}
                  </li>
                ))}
              </ul>
              <details>
                <summary>
                  More details
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <path d="M5 12h14M12 5v14" />
                  </svg>
                </summary>
                <ul className={styles.list}>
                  {p.more.map((item) => (
                    <li key={item}>
                      <Check />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className={styles.fine}>{p.reelPlan}</p>
              </details>
              <p className={styles.limit}>{p.limit}</p>
              <a href="#book" className={styles.cta} onClick={() => choose(p.id)}>
                Request a Personalized Quote
              </a>
            </article>
          );
        })}
      </div>

      <div className={styles.every}>
        <div>
          <h3>Included in every wedding experience</h3>
          <p>{EVERY_WEDDING_NOTE}</p>
        </div>
        <ul className={styles.list}>
          {EVERY_WEDDING.map((item) => (
            <li key={item}>
              <Check />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.build} id="build">
        <div className={styles.buildHead}>
          <p className="label">Optional</p>
          <h3>
            Build your own <em>experience.</em>
          </h3>
          <p>Pick a package, add what you need and see an estimate.</p>
        </div>

        <div className={styles.buildBody}>
          <div>
            <fieldset className={styles.bases}>
              <legend>Start with</legend>
              {WEDDING_PACKAGES.map((p) => (
                <label key={p.id}>
                  <input type="radio" name="base" checked={base === p.id} onChange={() => setBase(p.id)} />
                  <span>{p.name}</span>
                  <span>{money(priceOf(p.id).price)}</span>
                </label>
              ))}
            </fieldset>

            <Stepper
              label={HOUR.name}
              note={`${money(HOUR.price)} each`}
              value={hours}
              max={HOUR.max}
              onChange={setHours}
            />
            <Stepper
              label={REEL.name}
              note={`${money(REEL.price)} each`}
              value={reels}
              max={REEL.max}
              onChange={setReels}
            />
            <label className={styles.check}>
              <input type="checkbox" checked={teaser} onChange={(e) => setTeaser(e.target.checked)} />
              <span>
                {TEASER.name}
                <small>{money(TEASER.price)}</small>
              </span>
            </label>

            <fieldset className={styles.customs}>
              <legend>Needs a custom quote</legend>
              {CUSTOM.map((c) => (
                <label key={c.id} className={styles.check}>
                  <input type="checkbox" checked={custom.includes(c.id)} onChange={() => toggle(c.id)} />
                  <span>
                    {c.name}
                    <small>{c.note}</small>
                  </span>
                </label>
              ))}
            </fieldset>
            <p className={styles.fine}>{SECOND_CREATOR_NOTE}</p>
          </div>

          <aside className={styles.sum} aria-label="Your estimate">
            <p>Your estimate</p>
            <output className={styles.total} aria-live="polite">
              {money(total)}
            </output>
            {customNames.length ? (
              <p className={styles.plus}>
                Plus a custom quote for: {customNames.join(", ")}
              </p>
            ) : null}
            <p className={styles.fine}>
              This is an estimate, not a confirmed booking price. Travel and accommodation are quoted separately
              when they apply. Your personalized quote comes after I check your date.
            </p>
            <a href="#book" className={styles.cta} onClick={sendBuild}>
              Request a Personalized Quote
            </a>
          </aside>
        </div>
      </div>
    </div>
  );
}
