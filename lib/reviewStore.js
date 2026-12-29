// The reviews database. Every review is one small JSON file in a Vercel Blob store
// (the store is connected to this project and gives BLOB_READ_WRITE_TOKEN).
// status: "pending" (waiting for JJ), "approved" (shown on the site) or "hidden".
import { del, list, put } from "@vercel/blob";

const PREFIX = "reviews/";

export const storeReady = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

export async function saveReview(review) {
  await put(`${PREFIX}${review.id}.json`, JSON.stringify(review), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 60,
  });
}

export async function allReviews() {
  const blobs = [];
  let cursor;
  do {
    const page = await list({ prefix: PREFIX, cursor, limit: 1000 });
    blobs.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);

  const reviews = await Promise.all(
    blobs.map(async (blob) => {
      try {
        const res = await fetch(`${blob.url}?t=${Date.now()}`, { cache: "no-store" });
        return res.ok ? await res.json() : null;
      } catch {
        return null;
      }
    })
  );
  return reviews.filter(Boolean).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function setStatus(id, status) {
  const review = (await allReviews()).find((r) => r.id === id);
  if (!review) return false;
  await saveReview({ ...review, status });
  return true;
}

export async function removeReview(id) {
  const { blobs } = await list({ prefix: `${PREFIX}${id}.json` });
  if (blobs.length) await del(blobs.map((b) => b.url));
  return blobs.length > 0;
}
