// The reel library. Each reel has a short web clip and a poster in public/gallery.
// JJ can hide, reorder and recategorize these from /admin/gallery. The saved layout
// is applied on top of this default list (see applyLayout).

export const CATEGORIES = [
  { id: "weddings", label: "Weddings" },
  { id: "getting-ready", label: "Getting ready" },
  { id: "traditional", label: "Traditional & cultural" },
  { id: "celebrations", label: "Celebrations" },
];

export const ITEMS = [
  { id: "r07", cat: "weddings" },
  { id: "r24", cat: "traditional" },
  { id: "r10", cat: "getting-ready" },
  { id: "r60", cat: "celebrations" },
  { id: "r13", cat: "weddings" },
  { id: "r22", cat: "traditional" },
  { id: "r09", cat: "getting-ready" },
  { id: "r80", cat: "celebrations" },
  { id: "r49", cat: "weddings" },
  { id: "r29", cat: "traditional" },
  { id: "r03", cat: "weddings" },
  { id: "r46", cat: "celebrations" },
  { id: "r41", cat: "weddings" },
  { id: "r58", cat: "weddings" },
  { id: "r84", cat: "weddings" },
  { id: "r82", cat: "weddings" },
  { id: "r06", cat: "weddings" },
  { id: "r51", cat: "weddings" },
  { id: "r57", cat: "weddings" },
  { id: "r36", cat: "weddings" },
  { id: "r28", cat: "weddings" },
  { id: "r15", cat: "weddings" },
  { id: "r19", cat: "weddings" },
  { id: "r42", cat: "weddings" },
  { id: "r17", cat: "weddings" },
  { id: "r21", cat: "weddings" },
  { id: "r32", cat: "weddings" },
  { id: "r34", cat: "weddings" },
  { id: "r38", cat: "weddings" },
  { id: "r39", cat: "weddings" },
  { id: "r48", cat: "weddings" },
  { id: "r61", cat: "weddings" },
  { id: "r63", cat: "weddings" },
  { id: "r65", cat: "weddings" },
  { id: "r71", cat: "weddings" },
  { id: "r73", cat: "weddings" },
  { id: "r74", cat: "weddings" },
  { id: "r76", cat: "weddings" },
  { id: "r78", cat: "weddings" },
  { id: "r81", cat: "weddings" },
  { id: "r85", cat: "weddings" },
  { id: "r86", cat: "weddings" },
  { id: "r87", cat: "weddings" },
  { id: "r01", cat: "getting-ready" },
  { id: "r08", cat: "getting-ready" },
  { id: "r88", cat: "getting-ready" },
  { id: "r62", cat: "getting-ready" },
  { id: "r72", cat: "getting-ready" },
  { id: "r75", cat: "getting-ready" },
  { id: "r77", cat: "getting-ready" },
  { id: "r02", cat: "getting-ready" },
  { id: "r14", cat: "getting-ready" },
  { id: "r20", cat: "getting-ready" },
  { id: "r37", cat: "getting-ready" },
  { id: "r68", cat: "getting-ready" },
  { id: "r69", cat: "getting-ready" },
  { id: "r89", cat: "getting-ready" },
  { id: "r33", cat: "traditional" },
  { id: "r47", cat: "traditional" },
  { id: "r45", cat: "traditional" },
  { id: "r64", cat: "traditional" },
  { id: "r59", cat: "traditional" },
  { id: "r53", cat: "traditional" },
  { id: "r70", cat: "traditional" },
  { id: "r11", cat: "traditional" },
  { id: "r12", cat: "traditional" },
  { id: "r27", cat: "traditional" },
  { id: "r30", cat: "traditional" },
  { id: "r44", cat: "traditional" },
  { id: "r50", cat: "traditional" },
  { id: "r25", cat: "celebrations" },
  { id: "r05", cat: "celebrations" },
  { id: "r55", cat: "celebrations" },
  { id: "r54", cat: "celebrations" },
  { id: "r79", cat: "celebrations" },
  { id: "r83", cat: "celebrations" },
  { id: "r23", cat: "celebrations" },
  { id: "r04", cat: "celebrations" },
  { id: "r16", cat: "celebrations" },
  { id: "r18", cat: "celebrations" },
  { id: "r26", cat: "celebrations" },
  { id: "r31", cat: "celebrations" },
  { id: "r35", cat: "celebrations" },
  { id: "r40", cat: "celebrations" },
  { id: "r43", cat: "celebrations" },
  { id: "r52", cat: "celebrations" },
  { id: "r56", cat: "celebrations" },
  { id: "r66", cat: "celebrations" },
  { id: "r67", cat: "celebrations" },
];

export const clipOf = (id) => `/gallery/${id}.mp4`;
export const posterOf = (id) => `/gallery/${id}.jpg`;

// layout: { order: [ids], hidden: [ids], cats: { id: category } } saved by JJ.
export function applyLayout(items, layout) {
  if (!layout) return items;
  const { order = [], hidden = [], cats = {} } = layout;
  const byId = new Map(items.map((item) => [item.id, item]));
  const placed = order.filter((id) => byId.has(id));
  const rest = items.map((item) => item.id).filter((id) => !placed.includes(id));
  return [...placed, ...rest]
    .filter((id) => !hidden.includes(id))
    .map((id) => ({ ...byId.get(id), cat: cats[id] || byId.get(id).cat }));
}

