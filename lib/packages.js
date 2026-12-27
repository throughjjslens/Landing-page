// Every price and package lives here. Set PRICES_CONFIRMED to true once JJ has
// signed the numbers off, and the sample-price notice disappears.
export const PRICES_CONFIRMED = false;

export const RETAINER = 0.4;
export const EXTRA_REEL = 75;
export const MAX_HOURS = 12;
export const MAX_EXTRA_REELS = 20;
const FULL_RATE_HOURS = 4;
const FULL_RATE = 200;
const LATER_RATE = 100;
const TEASER_HOURS = 6;
const REEL_WEEK_HOURS = 8;
const LUXURY = 600;

export const RATE_NOTE = `$${FULL_RATE} an hour for the first ${FULL_RATE_HOURS} hours, then $${LATER_RATE} an hour`;

export const ALWAYS_INCLUDED = [
  "Creative direction and choreography coaching",
  "Raw footage within 24 hours",
  "Edited reels starting within 72 hours",
];

export const ADDONS = [
  { id: "live", name: "Posted live on JJ’s story", price: 30 },
  { id: "games", name: "Guest interviews and games", price: 100 },
  { id: "rush", name: "Rush edit, first reel within 24 hours", price: 75 },
  { id: "teaser", name: "Same-day teaser reel", price: 100, includedFrom: TEASER_HOURS },
];

export const PACKAGES = {
  wedding: {
    label: "Weddings",
    start: "wedding",
    tiers: [
      {
        id: "grwm",
        hours: 4,
        name: "Get Ready With Me",
        blurb: "Just the getting-ready portion, from makeup to the final look.",
        list: [
          "Bride and groom preparation",
          "Bridesmaids and groomsmen content",
          "Candid moments and details",
        ],
      },
      {
        id: "wedding",
        hours: 6,
        name: "Wedding",
        blurb: "Getting ready through the key moments of the day.",
        list: ["Getting ready and the ceremony", "Bridesmaids and groomsmen content"],
      },
      {
        id: "full-day",
        hours: 8,
        name: "Full Day",
        blurb: "Getting ready through the reception.",
        list: [
          "Ceremony and reception",
          "Bride and groom entrance",
          "Interactive games and guest moments",
        ],
      },
      {
        id: "luxury",
        hours: 8,
        luxury: true,
        name: "Full Day Luxury",
        blurb: "Everything in Full Day, more reels and a keepsake.",
        list: [
          "Ceremony and reception",
          "Bride and groom entrance",
          "Interactive games and guest moments",
          "Personalized luxury keepsake",
        ],
      },
    ],
  },
  celebration: {
    label: "Celebrations",
    start: "party",
    tiers: [
      {
        id: "quick",
        hours: 2,
        name: "Quick Moment",
        blurb: "A short, fun window with the guest of honor.",
        list: ["Guest of honor moments", "Decor and details"],
      },
      {
        id: "party",
        hours: 4,
        name: "The Celebration",
        blurb: "The main event, from arrivals to the big moments.",
        list: ["Guest of honor moments", "Decor and details", "Guest reactions and candid moments"],
      },
      {
        id: "full-event",
        hours: 6,
        name: "Full Event",
        blurb: "Start to finish, with time for everything.",
        list: [
          "Guest of honor moments",
          "Decor and details",
          "Guest reactions and candid moments",
          "Interactive games and guest moments",
        ],
      },
    ],
  },
};

export const money = (n) => `$${Math.round(n).toLocaleString("en-US")}`;
export const count = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

const coverage = (hours) =>
  Math.min(hours, FULL_RATE_HOURS) * FULL_RATE + Math.max(0, hours - FULL_RATE_HOURS) * LATER_RATE;

export const tierPrice = (tier) => coverage(tier.hours) + (tier.luxury ? LUXURY : 0);

export function reelsIncluded(hours, luxury) {
  if (luxury) return 15;
  if (hours >= 8) return 10;
  if (hours >= 6) return 6;
  if (hours >= 4) return 4;
  return hours >= 2 ? 3 : 2;
}

export function estimate({ tier, hours, extraReels, addons }) {
  const luxury = Boolean(tier.luxury);
  const lines = [{ label: `${count(hours, "hour")} of coverage`, price: coverage(hours) }];
  if (luxury) lines.push({ label: "Luxury upgrade", price: LUXURY });
  if (extraReels) lines.push({ label: count(extraReels, "extra reel"), price: extraReels * EXTRA_REEL });
  const included = [count(reelsIncluded(hours, luxury), "edited reel"), ...tier.list];
  ADDONS.forEach((addon) => {
    if (addon.includedFrom && hours >= addon.includedFrom) included.push(addon.name);
    else if (addons.includes(addon.id)) lines.push({ label: addon.name, price: addon.price });
  });
  if (hours >= REEL_WEEK_HOURS) included.push("One week of back-to-back reels");
  const total = lines.reduce((sum, line) => sum + line.price, 0);
  return { lines, included, total, retainer: total * RETAINER, balance: total * (1 - RETAINER) };
}
