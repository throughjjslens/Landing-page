export const BRAND = {
  url: "https://throughjjslens.com",
  // Shown under the title in search results, so keep it under about 155 characters.
  description:
    "Wedding and celebration content creator based in DC, Maryland and Virginia, open to events everywhere. Raw footage in 24 hours, edited reels in 72.",
  eyebrow: "Through",
  name: "JJ's Lens",
  email: "throughjjslens@gmail.com",
  instagram: "https://www.instagram.com/throughjjslens__/",
  instagramDm: "https://ig.me/m/throughjjslens__",
  tiktok: "https://www.tiktok.com/@throughjjslens__",
};

// Based in the first three, and open to everywhere.
export const AREAS = [
  { type: "City", name: "Washington, DC" },
  { type: "State", name: "Maryland" },
  { type: "State", name: "Virginia" },
  { type: "State", name: "Pennsylvania" },
  { type: "State", name: "Delaware" },
  { type: "State", name: "New Jersey" },
  { type: "City", name: "New York City" },
  { type: "State", name: "North Carolina" },
  { type: "State", name: "South Carolina" },
  { type: "City", name: "Atlanta" },
  { type: "State", name: "Texas" },
  { type: "Country", name: "United States" },
];

// "Check my date" already sits in the desktop bar, so Book is for the menu only.
export const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "The JJ’s Experience" },
  { href: "#packages", label: "Packages" },
  { href: "#edit", label: "The Edit" },
  { href: "#meet", label: "Meet JJ" },
  { href: "#faq", label: "FAQ" },
  { href: "#policies", label: "Policies", menuOnly: true },
  { href: "#book", label: "Book", menuOnly: true },
];

export const FRAMES = ["/frames/kiss.jpg", "/frames/walk.jpg", "/frames/trad.jpg", "/frames/bouquet.jpg", "/frames/groomsmen.jpg", "/frames/bridal.jpg", "/frames/entrance.jpg", "/frames/shower.jpg", "/frames/blue.jpg", "/frames/groom.jpg", "/frames/groom2.jpg", "/frames/red.jpg"];

export const CLIPS = ["/clips/kiss.mp4", "/clips/walk.mp4", "/clips/trad.mp4", "/clips/bouquet.mp4", "/clips/groomsmen.mp4", "/clips/bridal.mp4", "/clips/entrance.mp4", "/clips/shower.mp4"];

export const WORK_ITEMS = [
  {
    id: "kiss",
    title: "The first kiss",
    clip: "/clips/kiss.mp4",
    poster: "/posters/kiss.jpg",
    alt: "Couple sharing a kiss as the groom dips the bride at their wedding",
  },
  {
    id: "walk",
    title: "The walk in",
    clip: "/clips/walk.mp4",
    poster: "/posters/walk.jpg",
    alt: "Bride in a white gown walking in with her bridesmaids",
  },
  {
    id: "trad",
    title: "Traditional day",
    clip: "/clips/trad.mp4",
    poster: "/posters/trad.jpg",
    alt: "Bride in colorful kente walking with bridesmaids in orange",
  },
  {
    id: "bouquet",
    title: "The bouquet",
    clip: "/clips/bouquet.mp4",
    poster: "/posters/bouquet.jpg",
    alt: "Bride in a white coat holding a bouquet of calla lilies",
  },
  {
    id: "groomsmen",
    title: "The groom’s entrance",
    clip: "/clips/groomsmen.mp4",
    poster: "/posters/groomsmen.jpg",
    alt: "Groom in a white tuxedo stepping out of an elevator",
  },
  {
    id: "bridal",
    title: "The bridal party",
    clip: "/clips/bridal.mp4",
    poster: "/posters/bridal.jpg",
    alt: "Bridesmaids in sage green holding calla lily bouquets",
  },
  {
    id: "shower",
    title: "Baby shower",
    clip: "/clips/shower.mp4",
    poster: "/posters/shower.jpg",
    alt: "Expecting couple posing at a baby shower",
  },
  {
    id: "red",
    title: "Rose-red celebration",
    clip: "/clips/red.mp4",
    poster: "/posters/red.jpg",
    alt: "Couple on a stage of red roses at a celebration",
  },
];

// Shown only until Instagram is connected, or if it fails (see lib/instagram.js).
// These are the insights of one reel, so the note has to keep saying so.
export const VIEWS = {
  note: "From one Instagram reel, as of December 2026.",
  items: [
    { count: "9.5M", unit: "views" },
    { count: "6.5M", unit: "viewers" },
    { count: "1.1M", unit: "likes" },
  ],
};

export const CELEBRATIONS = [
  "White weddings",
  "traditional weddings",
  "engagements",
  "proposals",
  "birthdays",
  "graduations",
  "baby showers",
  "housewarmings",
  "anything else you’re celebrating",
];

// The choices in the booking form.
export const EVENTS = [
  "Wedding",
  "Engagement or proposal",
  "Birthday",
  "Graduation",
  "Baby shower or gender reveal",
  "Housewarming",
];

// Picked from the same list; the visitor then types their own event.
export const OTHER_EVENT = "Something else (type it in)";

export const EXPERIENCE = [
  {
    title: "We plan the fun",
    body: "A free chat about your vibe, your culture, your songs and the moments you cannot miss.",
  },
  {
    title: "I direct, you enjoy",
    body: "I bring the energy, plan the transitions and make everyone comfortable on camera. You just have fun.",
  },
  { title: "Raw footage in 24 hours", body: "Every clip, in your hands the next day." },
  {
    title: "Reels in 72 hours",
    body: "Fresh, edited reels ready to post. Book 8 hours or more and get a free week of back-to-back reels.",
  },
];

// "kind" matches a group in lib/packages.js.
export const EXPERIENCES = [
  {
    kind: "wedding",
    label: "Weddings",
    title: "The Wedding Experience",
    body: "White wedding, traditional wedding, or both days.",
  },
  {
    kind: "engagement",
    label: "Engagements",
    title: "The Yes Experience",
    body: "Surprise proposals, engagement parties and shoots.",
  },
  {
    kind: "celebration",
    label: "Celebrations",
    title: "The Celebration Experience",
    body: "Birthdays, graduations, baby showers, housewarmings and more.",
  },
];

export const SERVICES = [
  {
    title: "Creative direction",
    body: "Concepts, music and shot ideas planned with you before the day.",
  },
  {
    title: "Transitions and choreography",
    body: "Original transitions and group moments, shown to you on the spot.",
  },
  { title: "Getting ready", body: "Makeup, outfits and the final look." },
  { title: "Your people", body: "Bridesmaids, groomsmen, family and friends, all on camera." },
  {
    title: "Real moments",
    body: "Happy tears, reactions and the in-between moments nobody plans.",
  },
  { title: "Guests and games", body: "Guest interviews and games that get everyone involved." },
  { title: "Culture and style", body: "Your outfits, dances and traditions, shot with care." },
  {
    title: "First-person view",
    body: "Immersive footage with Meta glasses where it fits, with your permission.",
  },
];

export const STEPS = [
  {
    title: "Explore the packages",
    body: "See what is included, the starting prices and the optional add-ons. No pressure.",
  },
  { title: "Send an inquiry", body: "Tell me your date, venue and vision. It takes a few minutes." },
  {
    title: "Get your quote",
    body: "I check your date and send a personalized quote.",
  },
  {
    title: "Free consultation",
    body: "We talk about your vision, timeline and content preferences.",
  },
  {
    title: "Secure your date",
    body: "Your booking deposit (a 40% retainer) holds the date.",
  },
  {
    title: "Plan the content",
    body: "Songs, transitions and must-have moments, planned together.",
  },
  { title: "Enjoy your day", body: "You celebrate. I handle the content." },
];

export const POLICIES = [
  {
    title: "Retainer",
    body: "A 40% retainer holds your date. It is yours once the retainer is paid.",
  },
  { title: "Balance", body: "The rest is due one week before your event." },
  {
    title: "Travel",
    body: "I am open to everywhere. A transportation fee applies beyond 20 miles from Maryland.",
  },
  {
    title: "Accommodation",
    body: "Not included. For out-of-town bookings, the stay is covered by you.",
  },
  {
    title: "Your content",
    body: "Usable raw footage within 24 hours, first edited reels within 72 hours and the rest within 7 days.",
  },
  {
    title: "Extra reels",
    body: "Reels beyond your package are an add-on. I sometimes add a bonus reel as a surprise, at my discretion.",
  },
  {
    title: "Your approval",
    body: "Nothing is posted on our social media until you approve it.",
  },
  {
    title: "Free reel week",
    body: "Book 8 hours or more and your reels keep coming for a week, free.",
  },
];

export const REASONS = [
  {
    title: "Creative direction",
    body: "I do more than record. I plan concepts, direct transitions, guide poses and help you and your people feel confident on camera.",
  },
  {
    title: "Real stories",
    body: "Spontaneous moments, meaningful conversations, laughter and happy tears that cannot be planned.",
  },
  {
    title: "Every culture welcome",
    body: "I love different cultures, music and traditions, and I work them into your content with respect.",
  },
  {
    title: "Fast delivery",
    body: "Usable raw footage in 24 hours and edited reels from 72 hours. No waiting weeks to relive your day.",
  },
  {
    title: "A stress-free day",
    body: "Enjoy your celebration while I handle the content, coordinate the planned reels and catch the rest naturally.",
  },
  {
    title: "Made for you",
    body: "No two celebrations are the same. Your concepts are tailored to you, not copied from the latest trend.",
  },
];

export const PROOF = {
  numbers: [
    { value: "9M+", label: "views" },
    { value: "1M+", label: "likes" },
  ],
  note: "on our wedding content on Instagram. These are past results, not a promise for your content.",
};

export const BOOKING_YEARS = [2027, 2028];

export const FAQS = [
  {
    question: "Do I still need a photographer and videographer?",
    answer:
      "Yes, keep them. They give you the classic photos and film. I add the fun, fast, behind-the-scenes reels you can post right away.",
  },
  {
    question: "Can I book both a white wedding and a traditional wedding?",
    answer:
      "Yes. Choose your main package, then add the second event in Build your own experience. Extra wedding events, like a traditional wedding, are quoted separately.",
  },
  {
    question: "How fast do I get my content?",
    answer:
      "Raw footage within 24 hours. Your first edited reels start arriving within 72 hours.",
  },
  {
    question: "How do I secure my date?",
    answer:
      "After our free chat, you sign the contract and pay a 40% retainer. The balance is due one week before your event.",
  },
  {
    question: "Do you travel?",
    answer:
      "Yes, everywhere. I am based in the DMV: DC, Maryland and Virginia. A transportation fee applies beyond 20 miles from Maryland, and accommodation is not included.",
  },
  {
    question: "Can we choose the songs and style?",
    answer:
      "Absolutely. We plan the music, transitions and must-have moments together before the day.",
  },
];
