// Reads the account's numbers from Instagram's official API. Server only: the
// token must never reach the browser, so do not import this in a client file.
import { VIEWS } from "./siteContent";

const HOST = "https://graph.instagram.com";
const API = `${HOST}/v27.0`;
const REFRESH_EVERY = 6 * 60 * 60;
const RENEW_TOKEN_EVERY = 7 * 24 * 60 * 60;
const AT_ONCE = 10;
const MAX_PAGES = 40;

async function call(url, params, revalidate = REFRESH_EVERY) {
  const res = await fetch(`${url}?${new URLSearchParams(params)}`, {
    next: { revalidate },
    signal: AbortSignal.timeout(10000),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    // Never put the address in the message, because it holds the token.
    const error = new Error(`Instagram ${res.status}: ${body.error?.message || "no details"}`);
    error.code = body.error?.code;
    throw error;
  }
  return body;
}

// Tokens last 60 days, and renewing one gives it another 60.
async function renewedToken(token) {
  try {
    const params = { grant_type: "ig_refresh_token", access_token: token };
    return (await call(`${HOST}/refresh_access_token`, params, RENEW_TOKEN_EVERY)).access_token || token;
  } catch {
    return token; // Tokens less than a day old cannot be renewed yet.
  }
}

async function allPosts(access_token) {
  const posts = [];
  let after;
  for (let page = 0; page < MAX_PAGES; page++) {
    const { data = [], paging } = await call(`${API}/me/media`, {
      fields: "id,like_count,comments_count",
      limit: 100,
      access_token,
      ...(after && { after }),
    });
    posts.push(...data);
    after = paging?.cursors?.after;
    if (!data.length || !after) break;
  }
  return posts;
}

async function viewsOf(post, access_token) {
  try {
    const { data } = await call(`${API}/${post.id}/insights`, { metric: "views", access_token });
    return data?.[0]?.values?.[0]?.value ?? 0;
  } catch (error) {
    // Code 100: this post has no view count, such as one older than the
    // professional account. Anything else would make the total wrong.
    if (error.code === 100) return 0;
    throw error;
  }
}

const compact = (n) =>
  new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n);

async function readStats(savedToken) {
  const token = await renewedToken(savedToken);
  const [profile, posts] = await Promise.all([
    call(`${API}/me`, { fields: "media_count", access_token: token }),
    allPosts(token),
  ]);

  const counted = [];
  for (let i = 0; i < posts.length; i += AT_ONCE) {
    const batch = posts.slice(i, i + AT_ONCE);
    counted.push(
      ...(await Promise.all(batch.map(async (p) => ({ ...p, views: await viewsOf(p, token) }))))
    );
  }

  const sum = (key) => counted.reduce((total, post) => total + (post[key] || 0), 0);
  const views = sum("views");
  if (!views) throw new Error("Instagram returned no views");

  const updated = new Date().toLocaleDateString("en-US", {
    dateStyle: "long",
    timeZone: "America/New_York",
  });
  return {
    note: `Approximate totals across ${profile.media_count} Instagram posts, updated ${updated}.`,
    items: [
      { count: compact(views), unit: "views" },
      { count: compact(sum("like_count")), unit: "likes" },
      { count: compact(sum("comments_count")), unit: "comments" },
    ],
  };
}

export async function getStats() {
  const token = process.env.INSTAGRAM_TOKEN;
  if (!token) return VIEWS;
  try {
    return await readStats(token);
  } catch (error) {
    console.error(error.message);
    // On the live site, failing here makes Next keep the last good page.
    const live =
      process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build";
    if (live) throw new Error("Instagram numbers could not be refreshed");
    return VIEWS;
  }
}
