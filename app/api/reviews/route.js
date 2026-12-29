import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { allReviews, saveReview, storeReady } from "../../../lib/reviewStore";

export const dynamic = "force-dynamic";

const clean = (value, max) =>
  String(value ?? "")
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .trim()
    .slice(0, max);

// Everyone can read the approved reviews.
export async function GET() {
  if (!storeReady()) return NextResponse.json({ reviews: [] });
  try {
    const reviews = (await allReviews())
      .filter((r) => r.status === "approved" && r.share)
      .map(({ id, stars, name, event, text, createdAt }) => ({ id, stars, name, event, text, createdAt }));
    return NextResponse.json(
      { reviews },
      { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } }
    );
  } catch {
    return NextResponse.json({ reviews: [] });
  }
}

// Anyone with the link can leave a review. It waits for JJ to approve it.
export async function POST(request) {
  if (!storeReady()) {
    return NextResponse.json({ error: "Reviews are not set up yet. Please email JJ instead." }, { status: 503 });
  }
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 400 });
  }

  // A hidden field that people never fill in, but spam bots often do.
  if (clean(body.website, 100)) return NextResponse.json({ ok: true });

  const stars = Number(body.stars);
  const name = clean(body.name, 80);
  const text = clean(body.text, 1500);
  if (!Number.isInteger(stars) || stars < 1 || stars > 5 || !name || text.length < 10) {
    return NextResponse.json(
      { error: "Please add your name, a rating and at least a sentence." },
      { status: 400 }
    );
  }
  if (/https?:\/\/|www\./i.test(text)) {
    return NextResponse.json({ error: "Please leave links out of your review." }, { status: 400 });
  }

  const id = `${Date.now()}-${randomBytes(6).toString("hex")}`;
  try {
    await saveReview({
      id,
      stars,
      name,
      event: clean(body.event, 80),
      handle: clean(body.handle, 60),
      text,
      share: body.share !== false,
      status: "pending",
      createdAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({ error: "We could not save your review. Please try again." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
