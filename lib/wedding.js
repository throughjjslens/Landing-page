// Everything shown on the two wedding package cards, the "every wedding" list and
// the Build Your Own Experience builder. Change the words or numbers here.

export const MOMENTS = ["Getting ready", "Ceremony", "Reception"];

export const WEDDING_PACKAGES = [
  {
    id: "getting-ready",
    name: "The Getting Ready Experience",
    short: "Getting Ready",
    covers: [true, false, false],
    coversNote: "Preparations only",
    forWho: "For couples who want their preparations documented creatively.",
    intro:
      "From the first moments of preparation to the final reveals, we capture the transformation, the excitement and the friendships. Cinematic storytelling, creative transitions and fun bridal party moments.",
    lead: "Coverage includes",
    main: [
      "Bride and groom getting-ready moments: hair, makeup, grooming and wedding details",
      "Bridesmaids and groomsmen content, solo and together",
      "Before-and-after transformations and outfit reveals",
      "Creative direction, choreography and posing guidance",
    ],
    more: [
      "Cinematic, movie-inspired content and personalized transitions",
      "Candid conversations, funny moments, mini-interviews and interactive activities",
      "Family moments, cultural traditions and first-look reactions, when they happen within your hours",
    ],
    reelPlan:
      "Suggested split: 3 reels for the bride and bridesmaids, 3 for the groom and groomsmen. We can adjust it to your timeline and the moments we catch.",
    limit: "Covers your preparations. The ceremony and reception are part of The Full Wedding Experience.",
  },
  {
    id: "full-wedding",
    name: "The Full Wedding Experience",
    short: "Full Wedding",
    covers: [true, true, true],
    coversNote: "Preparations through the reception",
    forWho: "For couples who want the whole day, from preparations through the celebration.",
    intro:
      "Experience your wedding without worrying about content. We document the getting ready, the ceremony, the reception and the spontaneous moments that make your day yours, mixing planned concepts with real storytelling.",
    lead: "Everything in The Getting Ready Experience, plus",
    main: [
      "Ceremony highlights and emotional reactions",
      "Bridal party entrances and the couple’s grand entrance",
      "Reception highlights, dancing and candid celebrations",
      "Venue, décor and wedding setup details",
    ],
    more: [
      "Couple’s content and meaningful interactions",
      "Guest fashion, interviews, reactions and interactive activities",
      "Cultural traditions and special wedding moments",
      "An overall wedding recap",
    ],
    reelPlan:
      "Suggested split: 3 reels for the bride and bridesmaids, 3 for the groom and groomsmen, 3 for other wedding-day highlights and 1 overall recap. It is a guide, not a rigid shot list.",
    limit: "Up to 10 hours of coverage, not morning to midnight. More hours can be added.",
  },
];

export const EVERY_WEDDING = [
  "A free consultation before you book, to understand your vision",
  "Personalized content planning before the wedding",
  "Creative direction and guidance throughout your hours",
  "Coordination with your planner, photographer and videographer",
  "Your inspiration plus original Through JJ’s Lens concepts",
  "All usable raw videos within 24 hours",
  "First edited reels within 72 hours",
  "The rest of your agreed reels within 7 days",
  "Your approval before anything is shared on our social media",
];

export const EVERY_WEDDING_NOTE =
  "You never have to recreate a video you saw online. Send me your inspiration ahead of time and we will pick the ideas that fit you and your timeline. I also create original concepts and catch the spontaneous moments.";

// The builder. "price" is the fixed price. "custom" means it is quoted separately.
export const HOUR = { id: "hour", name: "Additional hour of coverage", price: 150, max: 8 };
export const REEL = { id: "reel", name: "Additional edited reel", price: 100, max: 20 };
export const TEASER = { id: "teaser", name: "Same-day edited teaser", price: 100 };

export const CUSTOM = [
  { id: "second", name: "Second content creator", note: "Custom quote" },
  { id: "recap", name: "Extended cinematic recap", note: "Custom quote" },
  {
    id: "events",
    name: "Additional wedding events",
    note: "Custom quote. Rehearsal dinners, traditional weddings, welcome parties and engagement celebrations",
  },
  { id: "keepsake", name: "Customized wedding keepsake gift", note: "Available upon request" },
  { id: "travel", name: "Travel and accommodation", note: "Quoted separately, based on location" },
];

export const SECOND_CREATOR_NOTE =
  "When the bride and groom get ready at the same time in different places, a second content creator may be needed to cover both.";
