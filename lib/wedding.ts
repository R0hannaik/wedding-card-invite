/**
 * All the words, dates and places on the site live here.
 * Edit this file to make the invitation yours — no other file needs to change.
 */

export type EventId = "sangeet" | "haldi" | "vivah";

export type WeddingEvent = {
  id: EventId;
  chapter: string;
  title: string;
  when: string; // shown on cards
  day: string; // short day label used in the RSVP form
  place: string;
  about: string;
  wear: string;
  palette: [colour: string, name: string][];
  theme: "night" | "sun" | "ivory";
};

export type ItineraryItem = {
  time: string;
  title: string;
  note?: string;
  place: string;
  highlight?: boolean;
};

export const wedding = {
  couple: {
    first: "Aarav",
    second: "Ishita",
    initials: ["A", "I"] as const,
  },
  families: "Malhotra & Deshpande",
  /** Countdown target, with the India time-zone offset */
  weddingAt: "2027-02-13T17:30:00+05:30",
  dateDigits: "13 · 02 · 2027",
  dateLine: "Saturday · Alibaug, Maharashtra",
  dateRange: "12 – 14 February 2027",
  venueLine: "Tamarind Grove Resort, Alibaug",
  rsvpBy: "15 January 2027",

  story: {
    subtitle: "From a college corridor in Pune to forever",
    badge: { place: "PUNE", note: "where it began" },
    chapters: [
      { caption: "It started in a college corridor in Pune, with a borrowed notebook that was never quite returned.", stampLabel: "PUNE · 2016" },
      { caption: "Endless cutting chai and late-night talks turned two friends into each other’s favourite person.", stampLabel: "CUTTING CHAI · ∞" },
      { caption: "Then one rainy monsoon evening came a question, a nervous smile and a very happy “yes.”", stampLabel: "THE YES · 2024" },
      { caption: "And now they’re ready to write the most beautiful chapter yet — “Their Forever.”", stampLabel: "SHUBH VIVAH · 2027" },
    ],
  },

  royals: {
    groom: { role: "the groom", lines: ["Architect, chai loyalist,", "terrible at goodbyes,", "brilliant at dad jokes."] },
    bride: { role: "the bride", lines: ["Doctor, playlist curator,", "keeper of every", "family recipe."] },
  },

  events: [
    {
      id: "sangeet",
      chapter: "Chapter one",
      title: "Sangeet Sandhya",
      when: "Fri, 12 Feb · 7:30 pm",
      day: "Fri evening",
      place: "Moonlight Lawn, Tamarind Grove",
      about: "An evening of music, dance and a little friendly family rivalry, followed by dinner under the stars.",
      wear: "Think jewel tones and sparkle — sequinned lehengas, shimmering sarees, velvet or brocade bandhgalas and Nehru jackets.",
      palette: [["#263070", "Midnight"], ["#0f6b5a", "Emerald"], ["#7a2a8c", "Plum"], ["#d8b46a", "Gold"]],
      theme: "night",
    },
    {
      id: "haldi",
      chapter: "Chapter two",
      title: "Haldi & Mehendi",
      when: "Sat, 13 Feb · 9:30 am",
      day: "Sat morning",
      place: "Banyan Courtyard, Tamarind Grove",
      about: "A sunny, messy, joyful morning of turmeric, henna, dhol and marigolds. Wear something you don’t mind getting a little yellow!",
      wear: "Breezy cottons and florals in sunshine shades — kurtas, sharara sets, light lehengas and comfortable footwear.",
      palette: [["#f2b632", "Marigold"], ["#f4d06f", "Haldi"], ["#e86f2c", "Tangerine"], ["#7da35a", "Leaf"]],
      theme: "sun",
    },
    {
      id: "vivah",
      chapter: "Chapter three",
      title: "Shubh Vivah",
      when: "Sat, 13 Feb · 5:30 pm",
      day: "Sat evening",
      place: "Lotus Pavilion, Tamarind Grove",
      about: "The pheras at sunset, as two families become one — followed by dinner, dancing and plenty of happy tears.",
      wear: "Traditional and timeless — silk sarees, rich lehengas, sherwanis and achkans in pastels, ivory or classic reds.",
      palette: [["#f6e6cc", "Ivory"], ["#e7a3a9", "Rose"], ["#b5303a", "Sindoor"], ["#c99b4c", "Antique gold"]],
      theme: "ivory",
    },
  ] as WeddingEvent[],

  itinerary: [
    {
      tab: "Fri 12",
      title: "Friday, 12 February",
      items: [
        { time: "12:00 pm onwards", title: "Welcome & check-in", note: "Followed by lunch", place: "Tamarind Grove (family) · Sea Breeze Villas (friends)" },
        { time: "4:30 pm", title: "Poolside high tea", note: "Relax, explore and catch up with everyone", place: "Tamarind Grove" },
        { time: "7:30 pm onwards", title: "Sangeet Sandhya", note: "Followed by dinner", place: "Moonlight Lawn, Tamarind Grove", highlight: true },
      ],
    },
    {
      tab: "Sat 13",
      title: "Saturday, 13 February",
      items: [
        { time: "8:00 am", title: "Breakfast", place: "Garden Café, Tamarind Grove" },
        { time: "9:30 am", title: "Haldi & Mehendi", note: "Followed by lunch", place: "Banyan Courtyard, Tamarind Grove", highlight: true },
        { time: "4:30 pm", title: "Baraat", note: "Join the groom’s procession — dancing shoes on", place: "Main gate, Tamarind Grove" },
        { time: "5:30 pm", title: "Shubh Vivah · the pheras", note: "Followed by dinner & dancing", place: "Lotus Pavilion, Tamarind Grove", highlight: true },
      ],
    },
    {
      tab: "Sun 14",
      title: "Sunday, 14 February",
      items: [
        { time: "9:00 am", title: "Farewell breakfast", note: "One last chai together", place: "Garden Café, Tamarind Grove" },
        { time: "11:00 am", title: "Check-out", note: "Safe travels home — thank you for coming!", place: "Tamarind Grove & Sea Breeze Villas" },
      ],
    },
  ] as { tab: string; title: string; items: ItineraryItem[] }[],

  venue: {
    intro: "Every celebration happens at Tamarind Grove. Here’s where everyone is staying.",
    places: [
      {
        tag: "All celebrations · Stay for family",
        name: "Tamarind Grove Resort",
        address: ["Nagaon Road, Alibaug,", "Raigad District, Maharashtra"],
        maps: "https://www.google.com/maps/search/?api=1&query=Nagaon%2C+Alibaug%2C+Maharashtra",
      },
      {
        tag: "Stay for friends · 6 min away",
        name: "Sea Breeze Villas",
        address: ["Varsoli Beach Road, Alibaug,", "Raigad District, Maharashtra"],
        maps: "https://www.google.com/maps/search/?api=1&query=Varsoli+Beach%2C+Alibaug%2C+Maharashtra",
      },
    ],
    facts: [
      { title: "Check-in", text: "From 12:00 pm, Fri 12 Feb, with lunch" },
      { title: "Check-out", text: "By 11:00 am, Sun 14 Feb, after breakfast" },
      { title: "Getting there", text: "By road from Mumbai, or ferry to Mandwa jetty and a short drive" },
      { title: "Parking", text: "Free parking at both properties" },
    ],
  },

  performanceOptions: ["Yes, book me a slot!", "Maybe — hype me up first", "I’ll cheer the loudest"],
  maxGuests: 12,
};

export const coupleNames = `${wedding.couple.first} & ${wedding.couple.second}`;
