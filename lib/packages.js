// Every package lives here. The site shows only a "starts at" price for each kind of
// event (see startingAt). Exact quotes come after a free chat, so itemized prices
// are used only to work out that starting point and the retainer.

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
const LUXURY_REELS = 5;
const BOTH_DAYS_SAVINGS = 300;

export const RATE_NOTE = `$${FULL_RATE} an hour for the first ${FULL_RATE_HOURS} hours, then $${LATER_RATE} an hour`;

export const ALWAYS_INCLUDED = [
  "Creative direction and planning chat",
  "Raw footage within 24 hours",
  "Edited reels starting within 72 hours",
];

export const ADDONS = [
  { id: "live", name: "Posted live on JJ’s story", price: 30, note: "I post moments live while it happens" },
  { id: "games", name: "Guest interviews and interactive games", price: 100 },
  { id: "rush", name: "Rush edit", price: 75, note: "Your first edited reel within 24 hours" },
  {
    id: "teaser",
    name: "Same-day teaser reel",
    price: 100,
    note: `Included with ${TEASER_HOURS} or more hours`,
    includedFrom: TEASER_HOURS,
  },
];

const TRAVEL = "Travel beyond 20 miles from Maryland is quoted separately.";

const wedding = {
  grwm: { id: "grwm", hours: 4, name: "Get Ready With Me" },
  day: { id: "day", hours: 6, popular: true },
  full: { id: "full", hours: 8, name: "Full Day" },
  luxury: { id: "luxury", hours: 8, luxury: true, name: "Full Day Luxury" },
};
const WHITE_FULL = [
  "Ceremony and reception",
  "Bride and groom entrance",
  "Interactive games and guest moments",
];
const TRADITIONAL_FULL = [
  "Ceremony, entrances and the dances",
  "Family and guest moments",
  "Interactive games and guest moments",
];
const BOTH_FULL = [
  "Getting ready to the party on both days",
  "Both families, both looks",
  "Games and guest moments",
];
const KEEPSAKE = "Personalized luxury keepsake";

// Each kind of event has one or more styles, and each style has its packages.
// The one marked popular is open first.
export const PACKAGES = {
  wedding: {
    label: "Weddings",
    event: "Wedding",
    note: `${TRAVEL} Accommodation is not included.`,
    addons: ["live", "games", "rush", "teaser"],
    styles: {
      white: {
        label: "White wedding",
        blurb: "Ceremony, reception and the first dance",
        tiers: [
          {
            ...wedding.grwm,
            blurb: "Just the getting-ready, from makeup to the final look.",
            list: ["Bride and groom preparation", "Bridal party content", "Candid moments and details"],
          },
          {
            ...wedding.day,
            name: "Wedding",
            blurb: "Getting ready through the key moments of the day.",
            list: ["Getting ready and the ceremony", "Bridesmaids and groomsmen content"],
          },
          {
            ...wedding.full,
            blurb: "Getting ready through the reception.",
            list: WHITE_FULL,
          },
          {
            ...wedding.luxury,
            blurb: `Everything in Full Day, ${LUXURY_REELS} bonus reels and a keepsake.`,
            list: [...WHITE_FULL, KEEPSAKE],
          },
        ],
      },
      traditional: {
        label: "Traditional wedding",
        blurb: "Culture, outfits, family and the dances",
        tiers: [
          {
            ...wedding.grwm,
            blurb: "Just the getting-ready, from makeup to the final look.",
            list: [
              "Outfits, beads, headwear and details",
              "Bridal party content",
              "Candid moments and details",
            ],
          },
          {
            ...wedding.day,
            name: "Traditional",
            blurb: "Getting ready through the key traditions of the day.",
            list: ["Getting ready and the traditional ceremony", "Family, elders and the entrances"],
          },
          {
            ...wedding.full,
            blurb: "Getting ready through the dances and the celebration.",
            list: TRADITIONAL_FULL,
          },
          {
            ...wedding.luxury,
            blurb: `Everything in Full Day, ${LUXURY_REELS} bonus reels and a keepsake.`,
            list: [...TRADITIONAL_FULL, KEEPSAKE],
          },
        ],
      },
      both: {
        label: "Both days",
        blurb: `White and traditional together. Save $${BOTH_DAYS_SAVINGS}.`,
        days: 2,
        // The savings are for the packages below, so hours stop at the smallest.
        minHours: 6,
        tiers: [
          {
            id: "both-essentials",
            hours: 6,
            name: "Both Days Essentials",
            blurb: "Six hours on each day.",
            list: ["Getting ready and key moments on both days", "Both families, both looks"],
          },
          {
            id: "both-full",
            hours: 8,
            popular: true,
            name: "Both Days Full",
            blurb: "Eight hours on each day, from getting ready to the party.",
            list: BOTH_FULL,
          },
          {
            id: "both-luxury",
            hours: 8,
            luxury: true,
            name: "Both Days Luxury",
            blurb: `Everything in Both Days Full, ${LUXURY_REELS} bonus reels and a keepsake.`,
            list: [...BOTH_FULL, KEEPSAKE],
          },
        ],
      },
    },
  },
  engagement: {
    label: "Engagements",
    event: "Engagement or proposal",
    note: `Planning a surprise? Say so in the form and I will keep it private. ${TRAVEL}`,
    addons: ["live", "rush", "teaser"],
    styles: {
      all: {
        tiers: [
          {
            id: "yes",
            hours: 2,
            name: "The Yes",
            blurb: "The proposal moment, planned and captured.",
            list: [
              "Hidden-camera planning with you",
              "The reaction and the first hug",
              "Quick celebration moments",
            ],
          },
          {
            id: "proposal-party",
            hours: 4,
            popular: true,
            name: "Proposal and Party",
            blurb: "The proposal plus the celebration after.",
            list: ["The proposal moment", "Friends and family reactions", "Decor and details"],
          },
          {
            id: "engagement-party",
            hours: 6,
            name: "Engagement Party",
            blurb: "Start to finish, with time for everything.",
            list: [
              "The proposal moment",
              "Friends and family reactions",
              "Decor and details",
              "Interactive games and guest moments",
            ],
          },
        ],
      },
    },
  },
  celebration: {
    label: "Celebrations",
    note: `Birthdays, graduations, baby showers, housewarmings, or anything else you’re celebrating. ${TRAVEL}`,
    addons: ["live", "games", "rush", "teaser"],
    styles: {
      all: {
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
            popular: true,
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
    },
  },
};

export const money = (n) => `${n < 0 ? "−" : ""}$${Math.round(Math.abs(n)).toLocaleString("en-US")}`;
export const count = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

const coverage = (hours) =>
  Math.min(hours, FULL_RATE_HOURS) * FULL_RATE + Math.max(0, hours - FULL_RATE_HOURS) * LATER_RATE;

export const tierPrice = (tier, days = 1) =>
  coverage(tier.hours) * days -
  (days === 2 ? BOTH_DAYS_SAVINGS : 0) +
  (tier.luxury ? LUXURY : 0);

export function reelsIncluded(hours, days = 1, luxury = false) {
  const each = hours >= 8 ? 10 : hours >= 6 ? 6 : hours >= 4 ? 4 : hours >= 2 ? 3 : 2;
  return each * days + (luxury ? LUXURY_REELS : 0);
}

export function estimate({ kind, style, tier, hours, extraReels, addons }) {
  const { days = 1 } = PACKAGES[kind].styles[style];
  const both = days === 2;
  const lines = [
    {
      label: both ? `2 days, ${count(hours, "hour")} each` : `${count(hours, "hour")} of coverage`,
      price: coverage(hours) * days,
    },
  ];
  if (both) lines.push({ label: "Both-days savings", price: -BOTH_DAYS_SAVINGS });
  if (tier.luxury) lines.push({ label: "Luxury upgrade", price: LUXURY });
  if (extraReels) lines.push({ label: count(extraReels, "extra reel"), price: extraReels * EXTRA_REEL });

  const included = [count(reelsIncluded(hours, days, tier.luxury), "edited reel"), ...tier.list];
  ADDONS.filter(({ id }) => PACKAGES[kind].addons.includes(id)).forEach((addon) => {
    if (addon.includedFrom && hours >= addon.includedFrom) {
      included.push(both ? `${addon.name} each day` : addon.name);
    } else if (addons.includes(addon.id)) {
      lines.push({ label: addon.name, price: addon.price });
    }
  });
  if (hours >= REEL_WEEK_HOURS) included.push("One week of back-to-back reels");

  const total = lines.reduce((sum, line) => sum + line.price, 0);
  return { lines, included, total, retainer: total * RETAINER, balance: total * (1 - RETAINER) };
}

// The lowest price for a kind of event, shown as "starts at".
export const startingAt = (kind) =>
  Math.min(
    ...Object.values(PACKAGES[kind].styles)
      .filter((style) => style.days !== 2)
      .flatMap((style) => style.tiers.map((t) => tierPrice(t, 1)))
  );

// The lowest price for one style of event (both days counts two days).
export const startingAtStyle = (kind, styleId) => {
  const { tiers, days = 1 } = PACKAGES[kind].styles[styleId];
  return Math.min(...tiers.map((t) => tierPrice(t, days)));
};
