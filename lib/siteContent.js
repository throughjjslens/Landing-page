export const BRAND = {
  url: "https://throughjjslens.com",
  // Shown under the title in search results, so keep it under about 155 characters.
  description:
    "Event content creator serving Washington DC, Maryland and Virginia. Raw footage in 24 hours, edited reels from 72. Birthdays, weddings, corporate events.",
  eyebrow: "Through",
  name: "JJ's Lens",
  email: "throughjjslens@gmail.com",
  instagram: "https://www.instagram.com/throughjjslens__/",
  instagramDm: "https://ig.me/m/throughjjslens__",
  tiktok: "https://www.tiktok.com/@throughjjslens__",
};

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
];

// "Book a date" already sits in the desktop bar, so Book is for the menu only.
export const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#packages", label: "Packages" },
  { href: "#how", label: "How it works" },
  { href: "#meet", label: "Meet JJ" },
  { href: "#faq", label: "FAQ" },
  { href: "#book", label: "Book", menuOnly: true },
];

export const FRAMES = Array.from(
  { length: 10 },
  (_, i) => `/frames/f${String(i + 1).padStart(2, "0")}.jpg`
);

export const CLIPS = Array.from({ length: 6 }, (_, i) => `/clips/clip${i + 1}.mp4`);

export const WORK_ITEMS = [
  {
    id: "ready",
    title: "Getting ready",
    clip: "/clips/clip1.mp4",
    poster: "/posters/clip1.jpg",
    alt: "Bridesmaids in pink robes smiling together on a bed",
  },
  {
    id: "room",
    title: "The room fills",
    clip: "/clips/clip2.mp4",
    poster: "/posters/clip2.jpg",
    alt: "Bridal party laughing and posing in matching robes",
  },
  {
    id: "camera",
    title: "Behind the camera",
    clip: "/clips/clip3.mp4",
    poster: "/posters/clip3.jpg",
    alt: "Content creator filming the bridal party from behind",
  },
  {
    id: "hands",
    title: "Hands and jewelry",
    clip: "/clips/clip4.mp4",
    poster: "/posters/clip4.jpg",
    alt: "Bridesmaids showing rings and smiling toward the camera",
  },
  {
    id: "laugh",
    title: "The laugh",
    clip: "/clips/clip5.mp4",
    poster: "/posters/clip5.jpg",
    alt: "Bridal party laughing together in the getting-ready suite",
  },
  {
    id: "looks",
    title: "Last looks",
    clip: "/clips/clip6.mp4",
    poster: "/posters/clip6.jpg",
    alt: "Bridesmaids cheering and posing before the ceremony",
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

// What the page says you cover. The booking form uses the same list.
export const EVENTS = [
  { plural: "birthdays", single: "Birthday" },
  { plural: "weddings", single: "Wedding" },
  { plural: "corporate events", single: "Corporate event" },
  { plural: "engagements", single: "Engagement" },
  { plural: "graduations", single: "Graduation" },
  { plural: "baby showers", single: "Baby shower" },
  { plural: "housewarmings", single: "Housewarming" },
];

export const SERVICES = [
  {
    title: "Creative direction",
    body: "Concepts, music choices and shot ideas planned with you before the day.",
  },
  {
    title: "Choreography and transitions",
    body: "Original transitions and group moments, demonstrated on the spot.",
  },
  {
    title: "Getting ready",
    body: "The build-up to the big moment, from makeup to the final look.",
  },
  {
    title: "Your people",
    body: "Family, friends and the whole crew, all on camera.",
  },
  {
    title: "Story and candid moments",
    body: "Reactions and the in-between moments nobody plans.",
  },
  {
    title: "Guests and games",
    body: "Guest interviews and interactive games that get everyone involved.",
  },
  {
    title: "Fashion and decor",
    body: "The outfits, the details and the room, shot to be remembered.",
  },
  {
    title: "First-person view",
    body: "Immersive footage with Meta glasses, where it fits and with your permission.",
  },
];

export const DELIVERY = [
  {
    time: "Same day",
    title: "Teaser reel",
    body: "A first look to post before the night ends. Included with 6 or more hours.",
  },
  { time: "24 hours", title: "Raw footage", body: "Every clip, in your hands." },
  { time: "72 hours", title: "Edited reels begin", body: "Your first edited reels arrive." },
  {
    time: "7 days",
    title: "Reel week",
    body: "A week of back-to-back reels, our courtesy on bookings of 8 hours or more.",
  },
];

export const STEPS = [
  { title: "Send your inquiry", body: "Share your date, location and vision." },
  {
    title: "Free consultation",
    body: "We talk about your personality, culture, timeline, music and the content you want.",
  },
  {
    title: "Proposal and contract",
    body: "You get a clear proposal with coverage, deliverables and policies.",
  },
  {
    title: "Secure your date",
    body: "A 40% retainer holds your date. The balance is due one week before.",
  },
  {
    title: "Plan the creative",
    body: "Concepts, songs, transitions and key moments, mapped out together.",
  },
  { title: "Celebrate", body: "You enjoy the day. Raw footage arrives within 24 hours." },
];

export const BOOKING_YEARS = [2027, 2028];

export const FAQS = [
  {
    question: "I already have a videographer. Do I need a content creator?",
    answer:
      "Keep your photographer and videographer. We add what a film and a photo gallery usually skip: short vertical reels of the reactions, the guests and the in-between moments, ready to post while you are still glowing.",
  },
  {
    question: "How fast do I get my content?",
    answer:
      "Raw footage arrives within 24 hours and edited reels start within 72 hours. Bookings of 6 or more hours also include a same-day teaser reel.",
  },
  {
    question: "What kinds of events do you cover?",
    answer:
      "Birthdays, weddings, corporate events, engagements, graduations, baby showers and housewarmings. If yours is not listed, tell us your idea.",
  },
  {
    question: "Where do you work?",
    answer:
      "We are based in Maryland and cover Washington DC, Maryland and Virginia. We also travel to Pennsylvania, Delaware, New Jersey, New York City, the Carolinas, Atlanta and Texas. A transportation fee applies beyond 20 miles from Maryland, and out-of-town bookings cover accommodation.",
  },
  {
    question: "How do I secure my date?",
    answer:
      "A 40% retainer holds it, and dates are only held once the retainer is paid. The balance is due one week before your event.",
  },
  {
    question: "Which dates are open?",
    answer: "We are booking 2027 and 2028 now. Send your date and we will check it for you.",
  },
];
