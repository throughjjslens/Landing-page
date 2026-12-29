import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { allReviews, removeReview, setStatus, storeReady } from "../../../../lib/reviewStore";

export const dynamic = "force-dynamic";

// Only JJ can use this. The code is the REVIEW_ADMIN_CODE setting in Vercel.
function check(request) {
  const expected = process.env.REVIEW_ADMIN_CODE;
  if (!expected) return NextResponse.json({ error: "setup" }, { status: 503 });
  if (!storeReady()) return NextResponse.json({ error: "store" }, { status: 503 });
  const given = Buffer.from(request.headers.get("x-admin-code") || "");
  const want = Buffer.from(expected);
  if (given.length !== want.length || !timingSafeEqual(given, want)) {
    return NextResponse.json({ error: "wrong" }, { status: 401 });
  }
  return null;
}

export async function GET(request) {
  const denied = check(request);
  if (denied) return denied;
  return NextResponse.json({ reviews: await allReviews() });
}

export async function PATCH(request) {
  const denied = check(request);
  if (denied) return denied;
  const { id, status } = await request.json();
  if (!["approved", "hidden", "pending"].includes(status)) {
    return NextResponse.json({ error: "bad status" }, { status: 400 });
  }
  return NextResponse.json({ ok: await setStatus(String(id), status) });
}

export async function DELETE(request) {
  const denied = check(request);
  if (denied) return denied;
  const { id } = await request.json();
  return NextResponse.json({ ok: await removeReview(String(id)) });
}
