"use client";

import { useEffect, useRef, useState } from "react";
import { onChooseKind, setChosenPackage } from "../../lib/chosenPackage";
import {
  ADDONS,
  ALWAYS_INCLUDED,
  PACKAGES,
  count,
  estimate,
  money,
  reelsIncluded,
  startingAt,
  startingAtStyle,
} from "../../lib/packages";
import WeddingPackages from "./WeddingPackages";
import styles from "./PackagesSection.module.css";

const firstStyle = (kind) => Object.keys(PACKAGES[kind].styles)[0];

export default function PackagesSection() {
  const [kind, setKind] = useState("wedding");
  const [styleId, setStyleId] = useState("all");
  const [jump, setJump] = useState(0);
  const panel = useRef(null);

  const { label, styles: choices, addons: offered, note, event = null } = PACKAGES[kind];
  const style = choices[styleId];
  const { tiers, days = 1 } = style;
  const title = style.label || label;
  const hasStyles = Boolean(style.label);

  useEffect(
    () =>
      onChooseKind((next) => {
        setKind(next);
        setStyleId(firstStyle(next));
      }),
    []
  );

  // Picking a style carries the visitor down to its own section.
  useEffect(() => {
    if (jump) panel.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [jump]);

  const pickKind = (next) => {
    setKind(next);
    setStyleId(firstStyle(next));
  };

  const pickStyle = (next) => {
    setStyleId(next);
    setJump((n) => n + 1);
  };

  const ask = (tier) => {
    const name = tier ? `${title}, ${tier.name}` : title;
    setChosenPackage({
      event,
      name,
      pkg: tier?.name,
      summary: tier
        ? `${name} (${days === 2 ? `${tier.hours} hours each day` : `up to ${count(tier.hours, "hour")}`})`
        : name,
      total: "",
    });
  };

  const extras = ADDONS.filter(({ id }) => offered.includes(id));

  return (
    <section className={styles.packages} id="packages" aria-labelledby="packages-title">
      <div className={styles.head}>
        <div>
          <p className="label">Packages</p>
          <h2 id="packages-title" data-motion="title">
            Built around <span>your day.</span>
          </h2>
          <p>
            {label} start at <strong>{money(startingAt(kind))}</strong>. See exactly what you get, then request a personalized quote.
          </p>
        </div>
        <div className={styles.kinds} role="group" aria-label="Type of event">
          {Object.entries(PACKAGES).map(([key, { label: text }]) => (
            <button key={key} type="button" aria-pressed={key === kind} onClick={() => pickKind(key)}>
              {text}
            </button>
          ))}
        </div>
      </div>

      {kind === "wedding" ? <WeddingPackages /> : null}

      {hasStyles && kind !== "wedding" ? (
        <div className={styles.choices} role="group" aria-label="Which wedding?" data-motion="items">
          {Object.entries(choices).map(([key, choice]) => (
            <button key={key} type="button" aria-pressed={key === styleId} onClick={() => pickStyle(key)}>
              <strong>{choice.label}</strong>
              <span>{choice.blurb}</span>
              <em>
                Starts at {money(startingAtStyle(kind, key))}
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path d="M12 5v14M6 13l6 6 6-6" />
                </svg>
              </em>
            </button>
          ))}
        </div>
      ) : null}

      {kind !== "wedding" ? (
      <div className={styles.panel} ref={panel}>
        <div className={styles.top}>
          <div>
            <p className={styles.eyebrow}>{hasStyles ? "Wedding packages" : "Packages"}</p>
            <h3>{title}</h3>
            {style.blurb ? <p>{style.blurb}</p> : null}
          </div>
          <p className={styles.from}>
            <small>Starts at</small>
            {money(startingAtStyle(kind, styleId))}
          </p>
        </div>

        <ul className={styles.tiers}>
          {tiers.map((tier) => {
            const { included } = estimate({
              kind,
              style: styleId,
              tier,
              hours: tier.hours,
              extraReels: 0,
              addons: [],
            });
            return (
              <li key={tier.id} className={tier.popular ? styles.popular : undefined}>
                {tier.popular ? <em>Most popular</em> : null}
                <h4>{tier.name}</h4>
                <p className={styles.blurb}>{tier.blurb}</p>
                <dl className={styles.stats}>
                  <div>
                    <dt>Hours</dt>
                    <dd>{days === 2 ? `${tier.hours} each day` : `Up to ${tier.hours}`}</dd>
                  </div>
                  <div>
                    <dt>Edited reels</dt>
                    <dd>{reelsIncluded(tier.hours, days, tier.luxury)}</dd>
                  </div>
                </dl>
                <ul className={styles.included}>
                  {included.slice(1).map((item) => (
                    <li key={item}>
                      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                        <path d="m5 12.5 4.5 4.5L19 7.5" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <a href="#book" onClick={() => ask(tier)}>
                  Ask about this one
                </a>
              </li>
            );
          })}
        </ul>

        <div className={styles.extras}>
          <div>
            <h4>With every package</h4>
            <ul>
              {ALWAYS_INCLUDED.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Add if you like</h4>
            <ul>
              {extras.map((addon) => (
                <li key={addon.id}>
                  {addon.name}
                  {addon.note ? <small>{addon.note}</small> : null}
                </li>
              ))}
              <li>Extra edited reels</li>
            </ul>
          </div>
        </div>

        <div className={styles.foot}>
          <a href="#book" className={styles.cta} onClick={() => ask(null)}>
            Get my exact quote
          </a>
          <p>
            Free chat first. A 40% retainer holds your date. {note} <a href="#policies">See the policies</a>
          </p>
        </div>
      </div>
      ) : null}
    </section>
  );
}
