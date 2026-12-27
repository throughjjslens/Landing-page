export const BRAND = {
  url: "https://throughjjslens.com",
  // Shown under the title in search results, so keep it under about 155 characters.
  description:
    "Event videography and social content in Washington DC, Maryland and Virginia. Birthdays, corporate events, weddings, concerts. Booking 2027 and 2028.",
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
];

export const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#faq", label: "FAQ" },
  { href: "#book", label: "Book" },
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

// What the page says you film. The booking form uses the same list.
export const EVENTS = [
  { plural: "birthdays", single: "Birthday" },
  { plural: "corporate events", single: "Corporate event" },
  { plural: "weddings", single: "Wedding" },
  { plural: "concerts", single: "Concert" },
  { plural: "baby showers", single: "Baby shower" },
  { plural: "graduations", single: "Graduation" },
  { plural: "brand launches", single: "Brand launch" },
  { plural: "engagements", single: "Engagement" },
  { plural: "christenings", single: "Christening" },
  { plural: "family reunions", single: "Family reunion" },
];

export const SERVICES = [
  {
    title: "Event videography",
    body: "We are there from the setup to the last song, filming the details, the people and the parts nobody planned.",
  },
  {
    title: "Event highlight films",
    body: "The whole event, cut down to the version you will want to watch again and send to everyone who missed it.",
  },
  {
    title: "Social media content",
    body: "Vertical clips made for Instagram and TikTok, ready to post as they are.",
  },
];

export const BOOKING_YEARS = [2027, 2028];

export const FAQS = [
  {
    question: "What kinds of events do you film?",
    answer:
      "All of them. Birthdays, corporate events, weddings, concerts, showers, graduations, launches and reunions. If yours is not on the list, ask us anyway.",
  },
  {
    question: "Where do you work?",
    answer:
      "Across Washington DC, Maryland and Virginia, including Baltimore, Silver Spring, Arlington and Alexandria. If your event is further out, send us the city and we will tell you whether we can make it.",
  },
  {
    question: "Which dates can I book?",
    answer:
      "We are booking 2027 and 2028 now. Send your date, even if it is not final, and we will reply with availability.",
  },
  {
    question: "How much does it cost?",
    answer:
      "It depends on the event, how long you need us there and what you want made from it. Tell us those three things and we will send you a price.",
  },
  {
    question: "What do I get afterwards?",
    answer:
      "A highlight film, social media clips, or both. We agree on what you are getting before the event, so there are no surprises.",
  },
  {
    question: "How do I book?",
    answer:
      "Fill in the form below or message us on Instagram with your date and location. We will take it from there.",
  },
];
