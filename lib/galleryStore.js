// JJ's saved gallery layout (order, hidden reels, categories) is one small JSON file
// in the same Blob store as the reviews.
import { list, put } from "@vercel/blob";

const PATH = "gallery/layout.json";

export async function getLayout() {
  const { blobs } = await list({ prefix: PATH });
  if (!blobs.length) return null;
  const res = await fetch(`${blobs[0].url}?t=${Date.now()}`, { cache: "no-store" });
  return res.ok ? res.json() : null;
}

export async function saveLayout(layout) {
  await put(PATH, JSON.stringify(layout), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 60,
  });
}
