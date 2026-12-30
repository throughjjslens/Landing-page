"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, clipOf, ITEMS, posterOf } from "../../lib/gallery";
import styles from "./AdminGallery.module.css";

const DEFAULT_ORDER = ITEMS.map((i) => i.id);
const DEFAULT_CAT = Object.fromEntries(ITEMS.map((i) => [i.id, i.cat]));

export default function AdminGallery() {
  const [code, setCode] = useState(() => {
    try {
      return sessionStorage.getItem("jjAdminCode") || "";
    } catch {
      return "";
    }
  });
  const [ready, setReady] = useState(false);
  const [order, setOrder] = useState(DEFAULT_ORDER);
  const [hidden, setHidden] = useState([]);
  const [cats, setCats] = useState({});
  const [dirty, setDirty] = useState(false);
  const [message, setMessage] = useState("");
  const [filter, setFilter] = useState("all");
  const [dragging, setDragging] = useState("");

  const call = (method, body) =>
    fetch("/api/admin/gallery", {
      method,
      headers: { "Content-Type": "application/json", "x-admin-code": code },
      body: body ? JSON.stringify(body) : undefined,
    });

  const open = async (e) => {
    e?.preventDefault();
    setMessage("");
    const res = await call("GET");
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setMessage(
        data.error === "setup"
          ? "The admin code is not set yet. In Vercel, open the project, then Settings, Environment Variables, add REVIEW_ADMIN_CODE with a code only you know, and redeploy."
          : data.error === "wrong"
            ? "That code is not right."
            : "The database is not connected yet."
      );
      return;
    }
    try {
      sessionStorage.setItem("jjAdminCode", code);
    } catch {}
    const layout = data.layout;
    if (layout) {
      const placed = (layout.order || []).filter((id) => DEFAULT_ORDER.includes(id));
      setOrder([...placed, ...DEFAULT_ORDER.filter((id) => !placed.includes(id))]);
      setHidden(layout.hidden || []);
      setCats(layout.cats || {});
    }
    setReady(true);
  };

  const catOf = (id) => cats[id] || DEFAULT_CAT[id];
  const isHidden = (id) => hidden.includes(id);
  const change = (fn) => {
    fn();
    setDirty(true);
    setMessage("");
  };

  const move = (id, to) =>
    change(() =>
      setOrder((current) => {
        const from = current.indexOf(id);
        const next = current.filter((x) => x !== id);
        next.splice(Math.max(0, Math.min(next.length, to)), 0, id);
        return from === -1 ? current : next;
      })
    );

  const shown = useMemo(
    () =>
      order.filter((id) =>
        filter === "all"
          ? true
          : filter === "showing"
            ? !hidden.includes(id)
            : filter === "hidden"
              ? hidden.includes(id)
              : (cats[id] || DEFAULT_CAT[id]) === filter
      ),
    [order, hidden, cats, filter]
  );

  const save = async () => {
    setMessage("Saving…");
    const res = await call("PUT", { order, hidden, cats });
    if (res.ok) {
      setDirty(false);
      setMessage("Saved. Your changes show on the website within a minute.");
    } else setMessage("That did not save. Please try again.");
  };

  const reset = () => {
    if (!window.confirm("Put everything back the way I first set it up?")) return;
    change(() => {
      setOrder(DEFAULT_ORDER);
      setHidden([]);
      setCats({});
    });
  };

  if (!ready) {
    return (
      <main className={styles.page}>
        <h1>Manage gallery</h1>
        <form onSubmit={open} className={styles.login}>
          <label>
            Your admin code
            <input type="password" value={code} onChange={(e) => setCode(e.target.value)} autoComplete="off" />
          </label>
          <button type="submit">Open</button>
        </form>
        <p role="status">{message}</p>
      </main>
    );
  }

  const count = order.filter((id) => !hidden.includes(id)).length;

  return (
    <main className={styles.page}>
      <h1>Manage gallery</h1>
      <p className={styles.help}>
        {count} of {order.length} reels are showing on your website. Drag a reel (or use the arrows) to move it.
        Tap Hide to take it off the site. The top reel is the big one on All.
      </p>
      <div className={styles.filters} role="group" aria-label="Show">
        {[
          ["all", `All (${order.length})`],
          ["showing", `Showing (${count})`],
          ["hidden", `Hidden (${hidden.length})`],
          ...CATEGORIES.map((c) => [c.id, c.label]),
        ].map(([key, label]) => (
          <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>
            {label}
          </button>
        ))}
      </div>

      <ul className={styles.list}>
        {shown.map((id) => (
          <li
            key={id}
            draggable={filter === "all"}
            data-hidden={isHidden(id)}
            data-dragging={dragging === id}
            onDragStart={() => setDragging(id)}
            onDragEnd={() => setDragging("")}
            onDragOver={(e) => filter === "all" && e.preventDefault()}
            onDrop={() => dragging && dragging !== id && move(dragging, order.indexOf(id))}
          >
            <img src={posterOf(id)} alt="" width="54" height="96" loading="lazy" />
            <div className={styles.info}>
              <strong>Reel {Number(id.slice(1))}</strong>
              <select
                aria-label={`Category for reel ${Number(id.slice(1))}`}
                value={catOf(id)}
                onChange={(e) => change(() => setCats((c) => ({ ...c, [id]: e.target.value })))}
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
              <a href={clipOf(id)} target="_blank" rel="noreferrer">
                Watch
              </a>
            </div>
            <div className={styles.buttons}>
              <button type="button" aria-label="Move up" onClick={() => move(id, order.indexOf(id) - 1)}>
                ↑
              </button>
              <button type="button" aria-label="Move down" onClick={() => move(id, order.indexOf(id) + 1)}>
                ↓
              </button>
              <button type="button" onClick={() => move(id, 0)}>
                Top
              </button>
              <button
                type="button"
                className={isHidden(id) ? styles.off : styles.on}
                onClick={() =>
                  change(() => setHidden((h) => (h.includes(id) ? h.filter((x) => x !== id) : [...h, id])))
                }
              >
                {isHidden(id) ? "Hidden" : "Hide"}
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className={styles.bar}>
        <p role="status">{message || (dirty ? "You have changes that are not saved." : "")}</p>
        <button type="button" onClick={reset}>
          Start over
        </button>
        <button type="button" className={styles.save} onClick={save} disabled={!dirty}>
          Save changes
        </button>
      </div>
    </main>
  );
}
