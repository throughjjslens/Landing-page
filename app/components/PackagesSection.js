"use client";

import { useState } from "react";
import { setChosenPackage } from "../../lib/chosenPackage";
import {
  ADDONS,
  ALWAYS_INCLUDED,
  EXTRA_REEL,
  MAX_EXTRA_REELS,
  MAX_HOURS,
  PACKAGES,
  PRICES_CONFIRMED,
  RATE_NOTE,
  count,
  estimate,
  money,
  tierPrice,
} from "../../lib/packages";
import styles from "./PackagesSection.module.css";

const startOf = (kind) => {
  const tier = PACKAGES[kind].tiers.find((t) => t.id === PACKAGES[kind].start);
  return { kind, tier, hours: tier.hours, extraReels: 0, addons: [] };
};

function Stepper({ label, note, value, min, max, onChange }) {
  return (
    <div className={styles.stepper} role="group" aria-label={label}>
      <p>
        <strong>{label}</strong>
        <span>{note}</span>
      </p>
      <button
        type="button"
        aria-label={`Fewer: ${label}`}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M5 12h14" />
        </svg>
      </button>
      <output aria-live="polite">{value}</output>
      <button
        type="button"
        aria-label={`More: ${label}`}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M5 12h14M12 5v14" />
        </svg>
      </button>
    </div>
  );
}

export default function PackagesSection() {
  const [state, setState] = useState(() => startOf("wedding"));
  const { kind, tier, hours, extraReels, addons } = state;
  const { tiers } = PACKAGES[kind];
  const result = estimate(state);
  const update = (change) => setState((current) => ({ ...current, ...change }));

  // Changing the hours moves you to the package that fits them.
  const onHours = (next) => {
    const fits = tiers.filter((t) => t.hours <= next && Boolean(t.luxury) === Boolean(tier.luxury));
    update({
      hours: next,
      tier: fits[fits.length - 1] || tiers.filter((t) => !t.luxury && t.hours <= next).pop() || tiers[0],
    });
  };

  const onAddon = (id) =>
    update({ addons: addons.includes(id) ? addons.filter((a) => a !== id) : [...addons, id] });

  const onChoose = () =>
    setChosenPackage({
      event: kind === "wedding" ? "Wedding" : null,
      name: tier.name,
      summary: `${tier.name}: ${result.lines.map((line) => line.label).join(", ")}`,
      total: money(result.total),
    });

  return (
    <section className={styles.packages} id="packages" aria-labelledby="packages-title">
      <div className={styles.head}>
        <h2 id="packages-title" data-motion="title">
          Clear coverage. <span>Clear pricing.</span>
        </h2>
        <div className={styles.kinds} role="group" aria-label="Type of event">
          {Object.entries(PACKAGES).map(([key, { label }]) => (
            <button
              key={key}
              type="button"
              aria-pressed={key === kind}
              onClick={() => setState(startOf(key))}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.builder} data-motion="items">
        <div>
          <fieldset className={styles.tiers}>
            <legend className={styles.hidden}>Package</legend>
            {tiers.map((t) => (
              <label key={t.id}>
                <input
                  type="radio"
                  name="package"
                  checked={t.id === tier.id}
                  onChange={() => update({ tier: t, hours: t.hours })}
                />
                <span className={styles.name}>{t.name}</span>
                <span className={styles.price}>{money(tierPrice(t))}</span>
                <span className={styles.blurb}>{t.blurb}</span>
                <span className={styles.hours}>Up to {count(t.hours, "hour")}</span>
              </label>
            ))}
          </fieldset>

          <Stepper
            label="Hours"
            note={RATE_NOTE}
            value={hours}
            min={1}
            max={MAX_HOURS}
            onChange={onHours}
          />
          <Stepper
            label="Extra edited reels"
            note={`${money(EXTRA_REEL)} each`}
            value={extraReels}
            min={0}
            max={MAX_EXTRA_REELS}
            onChange={(next) => update({ extraReels: next })}
          />

          <fieldset className={styles.addons}>
            <legend>Add what you want</legend>
            {ADDONS.map((addon) => {
              const included = Boolean(addon.includedFrom) && hours >= addon.includedFrom;
              return (
                <label key={addon.id}>
                  <input
                    type="checkbox"
                    checked={included || addons.includes(addon.id)}
                    disabled={included}
                    onChange={() => onAddon(addon.id)}
                  />
                  <span>{addon.name}</span>
                  <span>{included ? "Included" : money(addon.price)}</span>
                </label>
              );
            })}
          </fieldset>
        </div>

        <aside className={styles.summary} aria-label="Your estimate">
          <h3>{tier.name}</h3>
          <p className={styles.total} aria-live="polite">
            {money(result.total)}
          </p>
          <ul className={styles.lines}>
            {result.lines.map((line) => (
              <li key={line.label}>
                <span>{line.label}</span>
                <span>{money(line.price)}</span>
              </li>
            ))}
          </ul>
          <ul className={styles.included} aria-label="Included">
            {[...result.included, ...ALWAYS_INCLUDED].map((item) => (
              <li key={item}>
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
          <dl>
            <div>
              <dt>Retainer to hold your date</dt>
              <dd>{money(result.retainer)}</dd>
            </div>
            <div>
              <dt>Balance, one week before</dt>
              <dd>{money(result.balance)}</dd>
            </div>
          </dl>
          <a href="#book" onClick={onChoose}>
            Check my date
          </a>
          <p className={styles.note}>
            {PRICES_CONFIRMED ? "" : "Prices are samples until JJ confirms them. "}
            Your final quote comes after a free consultation. Travel beyond 20 miles from Maryland
            is quoted separately.
          </p>
        </aside>
      </div>
    </section>
  );
}
