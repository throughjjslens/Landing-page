import { NextResponse } from "next/server";
import { checkAdmin } from "../../../../lib/adminAuth";
import { getLayout, saveLayout } from "../../../../lib/galleryStore";
import { CATEGORIES, ITEMS } from "../../../../lib/gallery";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const denied = checkAdmin(request);
  if (denied) return denied;
  return NextResponse.json({ layout: await getLayout() });
}

export async function PUT(request) {
  const denied = checkAdmin(request);
  if (denied) return denied;
  const body = await request.json();
  const ids = new Set(ITEMS.map((item) => item.id));
  const cats = new Set(CATEGORIES.map((c) => c.id));
  const layout = {
    order: (body.order || []).filter((id) => ids.has(id)),
    hidden: (body.hidden || []).filter((id) => ids.has(id)),
    cats: Object.fromEntries(
      Object.entries(body.cats || {}).filter(([id, cat]) => ids.has(id) && cats.has(cat))
    ),
    savedAt: new Date().toISOString(),
  };
  await saveLayout(layout);
  return NextResponse.json({ ok: true });
}
