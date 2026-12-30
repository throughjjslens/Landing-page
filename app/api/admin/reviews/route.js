import { NextResponse } from "next/server";
import { checkAdmin as check } from "../../../../lib/adminAuth";
import { allReviews, removeReview, setStatus } from "../../../../lib/reviewStore";

export const dynamic = "force-dynamic";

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
