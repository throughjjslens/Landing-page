import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { storeReady } from "./reviewStore";

// Guards JJ's admin pages. The code is the REVIEW_ADMIN_CODE setting in Vercel.
// Returns a response when access is denied, or null when it is allowed.
export function checkAdmin(request) {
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
