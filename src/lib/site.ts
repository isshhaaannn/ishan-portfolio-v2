// Editable site copy and settings. Change these lines, not the components.

/** Header chip. Keep it short and true, e.g. "booking for January". Empty string hides it. */
export const AVAILABILITY = "open for new projects right now";

/** The line that sits over the helix on the home page. */
export const HERO = {
  line: "Brand & content for founders.",
  sub: "40M+ views for Steven Bartlett, Daily Mail, My First Million and the founders you follow. No cap.",
};

/** Proof ticker along the bottom of the home page. Real numbers and real clients only. */
export const PROOF = [
  "40M+ views from Instagram carousels",
  "Steven Bartlett · 5M+ views",
  "Metro Media House · 2M+ views",
  "Daily Mail",
  "My First Million",
  "The Hustle",
  "The Knowledge Project",
  "Arthur Brooks",
  "EUVC",
  "BYL Ventures",
  "Berribot",
  "Kelme India",
];

/** What a founder can tick in the brief builder before booking. */
export const BRIEF_OPTIONS = [
  "Carousels & social design",
  "Brand identity",
  "Video editing & motion",
  "Content repurposing",
  "Creative direction",
  "Website",
  "Social media management",
  "CRM setup",
];

/** Typing this anywhere (outside a text field) unlocks the wallpaper freebie. */
export const SECRET_WORD = "ishan";

/** Magazine framing for the riso edition. */
export const ISSUE = {
  number: "01",
  date: "December 2026",
  edition: "Night edition",
  role: "Art Direction & Creative Design",
};

/**
 * Heading face. "advercase" sets section heads in Advercase; "helvetica" uses
 * Helvetica Neue for everything. (Visitors can preview with ?heads=helvetica.)
 */
export const HEADING_FONT: "advercase" | "helvetica" = "advercase";

/** Turns a project name into a URL slug. */
export const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
