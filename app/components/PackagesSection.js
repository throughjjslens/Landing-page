"use client";

import { useEffect, useState } from "react";
import { onChooseKind, setChosenPackage } from "../../lib/chosenPackage";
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
  reelsIncluded,
  tierPrice,
} from "../../lib/packages";
import styles from "./PackagesSection.module.css";

const startOf = (kind, style = Object.keys(PACKAGES[kind].styles)[0]) => {
  const tier = PACKAGES[kind].styles[style].tiers.find((t) => t.popular);
  return { kind, style, tier, hours: tier.hours, extraReels: 0, addons: [] };
};

// "White wedding, Full Day", but not "White wedding, Wedding".
const fullName = (style, tier) =>
  !style.label || style.days === 2
    ? tier.name
    : style.label.toLowerCase().includes(tier.name.toLowerCase())
      ? style.label
      : `${style.label}, ${tier.name}`;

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
  const { kind, style: styleId, tier, hours, extraReels, addons } = state;
  const { styles: choices, addons: offered, note, event = null } = PACKAGES[kind];
  const style = choices[styleId];
  const { tiers, days = 1, minHours = 1 } = style;
  const name = fullName(style, tier);
  const result = estimate(state);
  useEffect(() => onChooseKind((next) => setState(startOf(next))), []);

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
      event,
      name,
      summary: `${name}: ${result.lines.map((line) => line.label).join(", ")}`,
      total: money(result.total),
    });

  return (
    <section className={styles.packages} id="packages" aria-labelledby="packages-title">
      <div className={styles.head}>
        <div>
          <p className="label">Packages</p>
          <h2 id="packages-title" data-motion="title">
            Clear coverage. <span>Clear prices.</span>
          </h2>
          <p>No guessing. Pick what fits, then change the hours to see your price.</p>
        </div>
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

      {style.label ? (
        <div className={styles.choices} role="group" aria-label="Which wedding?" data-motion="items">
          {Object.entries(choices).map(([key, choice]) => (
            <button
              key={key}
              type="button"
              aria-pressed={key === styleId}
              onClick={() => setState(startOf(kind, key))}
            >
              <strong>{choice.label}</strong>
              <span>{choice.blurb}</span>
            </button>
          ))}
        </div>
      ) : null}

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
                <span className={styles.name}>
                  {t.name}
                  {t.popular ? <em>Most popular</em> : null}
                </span>
                <span className={styles.price}>{money(tierPrice(t, days))}</span>
                <span className={styles.blurb}>{t.blurb}</span>
                <span className={styles.hours}>
                  {days === 2 ? `${t.hours} hours each day` : `Up to ${count(t.hours, "hour")}`}
                </span>
              </label>
            ))}
          </fieldset>

          <Stepper
            label={days === 2 ? "Hours on each day" : "Hours"}
            note={RATE_NOTE}
            value={hours}
            min={minHours}
            max={MAX_HOURS}
            onChange={onHours}
          />
          <Stepper
            label="Extra edited reels"
            note={`${reelsIncluded(hours, days, tier.luxury)} included, then ${money(EXTRA_REEL)} each`}
            value={extraReels}
            min={0}
            max={MAX_EXTRA_REELS}
            onChange={(next) => update({ extraReels: next })}
          />

          <fieldset className={styles.addons}>
            <legend>Add what you want</legend>
            {ADDONS.filter(({ id }) => offered.includes(id)).map((addon) => {
              const included = Boolean(addon.includedFrom) && hours >= addon.includedFrom;
              return (
                <label key={addon.id}>
                  <input
                    type="checkbox"
                    checked={included || addons.includes(addon.id)}
                    disabled={included}
                    onChange={() => onAddon(addon.id)}
                  />
                  <span>
                    {addon.name}
                    {addon.note ? <small>{addon.note}</small> : null}
                  </span>
                  <span>{included ? "Included" : money(addon.price)}</span>
                </label>
              );
            })}
          </fieldset>
        </div>

        <aside className={styles.summary} aria-label="Your estimate">
          <h3>{name}</h3>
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
              <dt>Retainer to secure your date (40%)</dt>
              <dd>{money(result.retainer)}</dd>
            </div>
            <div>
              <dt>Balance, due one week before</dt>
              <dd>{money(result.balance)}</dd>
            </div>
          </dl>
          <a href="#book" onClick={onChoose}>
            Send this to JJ
          </a>
          <p className={styles.note}>
            {PRICES_CONFIRMED ? "" : "Prices are samples until JJ confirms them. "}
            Your final quote comes after a free chat. {note}
          </p>
        </aside>
      </div>
    </section>
  );
}
