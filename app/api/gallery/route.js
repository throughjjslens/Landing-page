import { NextResponse } from "next/server";
import { getLayout } from "../../../lib/galleryStore";
import { storeReady } from "../../../lib/reviewStore";

export const dynamic = "force-dynamic";

// The public gallery reads JJ's saved layout from here.
export async function GET() {
  let layout = null;
  if (storeReady()) {
    try {
      layout = await getLayout();
    } catch {}
  }
  return NextResponse.json(
    { layout },
    { headers: { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=120" } }
  );
}
