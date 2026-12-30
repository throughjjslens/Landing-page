"use client";

import { useState } from "react";
import styles from "./AdminReviews.module.css";

const when = (iso) => new Date(iso).toLocaleDateString("en-US", { dateStyle: "medium" });

export default function AdminReviews() {
  const [code, setCode] = useState(() => {
    try {
      return sessionStorage.getItem("jjAdminCode") || "";
    } catch {
      return "";
    }
  });
  const [reviews, setReviews] = useState(null);
  const [message, setMessage] = useState("");
  const [filter, setFilter] = useState("pending");

  const call = async (method, body) => {
    const res = await fetch("/api/admin/reviews", {
      method,
      headers: { "Content-Type": "application/json", "x-admin-code": code },
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = await res.json().catch(() => ({}));
    return { res, data };
  };

  const load = async (e) => {
    e?.preventDefault();
    setMessage("");
    const { res, data } = await call("GET");
    if (res.ok) {
      try {
        sessionStorage.setItem("jjAdminCode", code);
      } catch {}
      return setReviews(data.reviews);
    }
    setMessage(
      data.error === "setup"
        ? "The admin code is not set yet. In Vercel, open the project, then Settings, Environment Variables, add REVIEW_ADMIN_CODE with a code only you know, and redeploy."
        : data.error === "wrong"
          ? "That code is not right."
          : "Reviews are not connected yet."
    );
  };

  const act = async (method, id, status) => {
    const { res } = await call(method, { id, status });
    if (res.ok) await load();
    else setMessage("That did not work. Please try again.");
  };

  if (!reviews) {
    return (
      <main className={styles.page}>
        <h1>Manage reviews</h1>
        <form onSubmit={load}>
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

  const shown = reviews.filter((r) => filter === "all" || r.status === filter);
  const count = (s) => reviews.filter((r) => r.status === s).length;

  return (
    <main className={styles.page}>
      <h1>Manage reviews</h1>
      <p>
        <a href="/admin/gallery">Manage the video gallery</a>
      </p>
      <div className={styles.tabs} role="group" aria-label="Show">
        {[
          ["pending", `Waiting (${count("pending")})`],
          ["approved", `Showing (${count("approved")})`],
          ["hidden", `Hidden (${count("hidden")})`],
          ["all", `All (${reviews.length})`],
        ].map(([key, label]) => (
          <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>
            {label}
          </button>
        ))}
      </div>
      <p role="status">{message}</p>
      {shown.length === 0 ? <p>Nothing here yet.</p> : null}
      <ul className={styles.list}>
        {shown.map((r) => (
          <li key={r.id}>
            <p className={styles.stars}>{"★".repeat(r.stars)}</p>
            <blockquote>{r.text}</blockquote>
            <p>
              <strong>{r.name}</strong> · {r.event} · {when(r.createdAt)}
              {r.handle ? ` · ${r.handle}` : ""}
            </p>
            <p className={styles.meta}>
              {r.share ? "OK to share publicly" : "Asked to keep this private"} · {r.status}
            </p>
            <div className={styles.actions}>
              {r.status !== "approved" && r.share ? (
                <button type="button" onClick={() => act("PATCH", r.id, "approved")}>
                  Show on website
                </button>
              ) : null}
              {r.status === "approved" ? (
                <button type="button" onClick={() => act("PATCH", r.id, "hidden")}>
                  Hide
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => window.confirm("Delete this review for good?") && act("DELETE", r.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
