import type { Metadata } from "next";
import type { IconName } from "@/components/Icon";
import { site } from "./site";

/* ---------- navigation ---------- */
export const navLinks = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/features", label: "Features" },
  { href: "/solutions", label: "Solutions" },
  { href: "/compare", label: "Why switch" },
  { href: "/faq", label: "FAQ" },
] as const;

/* ---------- metadata helper: canonical, Open Graph and Twitter per page ---------- */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      title: `${title} | ${site.name}`,
      description,
      locale: site.locale,
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description },
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path === "/" ? "/" : it.path}`,
    })),
  };
}

/* ---------- how it works ---------- */
export type HowStep = {
  n: string;
  title: [string, string];
  body: string;
  points: string[];
  screen: number;
  glow: string;
  time: string;
};

export const howSteps: HowStep[] = [
  {
    n: "01",
    title: ["Map your", "offices and doors."],
    body: "Create your organisation, add each office, then add every door that people walk through. Run one branch or twenty from the same account.",
    points: ["Organisation, office, door and device in one tree", "Add a new branch any time", "See which door tablets are online"],
    screen: 2,
    glow: "#E2ECF2",
    time: "About 5 minutes",
  },
  {
    n: "02",
    title: ["Put a tablet", "at the door."],
    body: "Mount an Android tablet next to the door and log it in as that door's device. If you want the door to open on its own, connect an electric lock through a relay.",
    points: ["Any Android tablet or phone works", "Attendance works even without a lock", "Reset a device's password in one tap"],
    screen: 4,
    glow: "#E3EEDA",
    time: "About 3 minutes",
  },
  {
    n: "03",
    title: ["Enrol each face", "once."],
    body: "Add a person with their name and employee code, then capture their face on the door tablet. That face is now their key, for attendance and for the door.",
    points: ["Under a minute per person", "One face, one person: no proxy check-ins", "Remove someone and their access stops at once"],
    screen: 3,
    glow: "#F7EED3",
    time: "Under 1 minute each",
  },
  {
    n: "04",
    title: ["Watch it", "run itself."],
    body: "From the next morning, people just look at the tablet. The time is recorded, the door unlocks, and your dashboard shows who is in, who stepped out and who has not arrived.",
    points: ["Live in, out and not-yet for every office", "First in and last out recorded automatically", "Every entry logged with time and door"],
    screen: 5,
    glow: "#EDE7DE",
    time: "Every day, on its own",
  },
];

export const hardware: { icon: IconName; title: string; body: string; optional?: boolean }[] = [
  { icon: "tablet", title: "Android tablet or phone", body: "One per door, mounted at face height, running Lock&Key in device mode." },
  { icon: "unlock", title: "Electric lock + relay", body: "Lets the door unlock on a face match and relock a few seconds later.", optional: true },
  { icon: "sliders", title: "The Lock&Key app", body: "For admins: set up offices, enrol people and watch live attendance." },
];

/* ---------- features ---------- */
export const featureGroups: { key: string; title: string; lead: string; tone: string; icon: IconName; items: { t: string; d: string }[] }[] = [
  {
    key: "attendance",
    title: "Attendance",
    lead: "Accurate, automatic and impossible to fake.",
    tone: "pista",
    icon: "users",
    items: [
      { t: "Face check-in", d: "People look at the door tablet and their time is recorded. Nothing to carry, nothing to forget." },
      { t: "Liveness check", d: "Every entry checks that it is a real person, not a photo held up to the camera." },
      { t: "First in, last out", d: "Arrival and departure are captured automatically for every person, every day." },
      { t: "Proxy-proof", d: "One face, one person. Nobody can check in for a friend who is still on the way." },
    ],
  },
  {
    key: "door",
    title: "Door access",
    lead: "Your face is the key. There is nothing to lose.",
    tone: "blush",
    icon: "door",
    items: [
      { t: "Automatic unlock", d: "With an electric lock connected, the door opens on a face match and relocks a few seconds later." },
      { t: "No keys or codes", d: "Stop cutting keys and changing shared codes every time someone leaves." },
      { t: "Instant removal", d: "Remove a person and their face stops opening doors straight away." },
      { t: "Per-door devices", d: "Every door has its own tablet, so you always know which door was used." },
    ],
  },
  {
    key: "dashboard",
    title: "Live dashboard",
    lead: "One number tells you who is in, right now.",
    tone: "powder",
    icon: "home",
    items: [
      { t: "Live headcount", d: "See how many people are in each office the moment they walk in." },
      { t: "In, out and not yet", d: "Know who stepped out and who has not arrived, without asking anyone." },
      { t: "Entry log", d: "Every entry is logged with the time and the door it happened at." },
      { t: "Check-in alerts", d: "See arrivals pop up as they happen on the dashboard." },
    ],
  },
  {
    key: "admin",
    title: "Multi-branch admin",
    lead: "Built for owners who run more than one place.",
    tone: "lemon",
    icon: "org",
    items: [
      { t: "One organisation tree", d: "Organisation, offices, doors and devices, laid out the way your business really is." },
      { t: "Unlimited branches", d: "Add offices as you grow and see all of them from one account." },
      { t: "Device control", d: "Reset any door device's password instantly if a tablet goes missing." },
      { t: "Ten-minute setup", d: "No technician visit. Most offices are running in under ten minutes." },
    ],
  },
];

/* ---------- solutions ---------- */
export type Solution = {
  slug: string;
  name: string;
  title: [string, string];
  metaTitle: string;
  description: string;
  intro: string;
  icon: IconName;
  tone: string;
  glow: string;
  screen: number;
  pains: string[];
  gains: { t: string; d: string }[];
  scene: string;
};

export const solutions: Solution[] = [
  {
    slug: "offices",
    name: "Offices",
    title: ["Know who's in,", "on every floor."],
    metaTitle: "Face attendance and door access for offices",
    description: "Replace the front-desk register and office keys with face check-in at the door. Live attendance for every floor and branch, with no proxy check-ins.",
    intro: "Lock&Key replaces the register at reception and the keys in everyone's pocket with a tablet at the door. Staff look at it, the door opens, and you see the headcount live.",
    icon: "desk",
    tone: "powder",
    glow: "#E2ECF2",
    screen: 0,
    pains: ["\"Mark me present\" messages every morning", "A register nobody checks until month-end", "Spare keys you can no longer account for"],
    gains: [
      { t: "Attendance you can trust", d: "Every check-in is a real, live face. Proxy attendance simply stops." },
      { t: "No keys to manage", d: "When someone leaves, remove them and their access ends the same second." },
      { t: "Every branch on one screen", d: "Head office sees live numbers for each location without a single call." },
    ],
    scene: "9:12 am. Riya looks at the main door tablet. The door clicks open, her time is recorded, and the manager's dashboard moves from 7 to 8.",
  },
  {
    slug: "coworking",
    name: "Co-working",
    title: ["Members walk in", "with their face."],
    metaTitle: "Face access control for co-working spaces",
    description: "Give co-working members face access instead of shared door codes, and see live occupancy for every space from one dashboard.",
    intro: "Shared codes travel fast and never get changed. With Lock&Key each member's face is their pass, and you see how full every space is right now.",
    icon: "users",
    tone: "blush",
    glow: "#F6E1DB",
    screen: 4,
    pains: ["Door codes shared far beyond your members", "No idea how many people are inside", "Access cards that get lost or lent out"],
    gains: [
      { t: "One member, one face", d: "Access can't be passed on to a friend, because the key is the member." },
      { t: "Live occupancy", d: "See how many people are in each space, live, from your phone." },
      { t: "Instant offboarding", d: "When a membership ends, remove the person and the door stops opening for them." },
    ],
    scene: "A new member is enrolled at the door in under a minute. Next morning, they walk straight in. No card, no code, no front-desk wait.",
  },
  {
    slug: "clinics",
    name: "Clinics",
    title: ["Every shift start", "on record."],
    metaTitle: "Shift attendance for clinics and hospitals",
    description: "Contactless face check-in for clinic and hospital staff. Every shift start recorded automatically at the staff door, with live headcount by branch.",
    intro: "Shift staff arrive at all hours. Lock&Key records every arrival with a glance at the staff door, so you always know who is on duty, without a register to sign.",
    icon: "heart",
    tone: "pista",
    glow: "#E3EEDA",
    screen: 5,
    pains: ["Late-shift arrivals nobody can confirm", "Registers left open at the night desk", "Shared surfaces touched by every shift"],
    gains: [
      { t: "Contactless check-in", d: "Staff just look at the tablet. Nothing to touch, nothing to sign." },
      { t: "Who's on duty, live", d: "See who has arrived for the shift and who has not, at any hour." },
      { t: "Restricted staff doors", d: "Only enrolled staff can open the staff entrance." },
    ],
    scene: "11:00 pm. The night nurse arrives, looks at the staff door tablet, and the shift start is on record before she has taken her coat off.",
  },
  {
    slug: "retail",
    name: "Retail branches",
    title: ["One owner.", "Every shop on one screen."],
    metaTitle: "Staff attendance for retail chains and branches",
    description: "See every retail branch's staff headcount on one screen. Face check-in at each shop door, with no registers and no calls to store managers.",
    intro: "When you run several shops, knowing who opened each one usually means a round of phone calls. With Lock&Key, every branch's headcount sits on one screen.",
    icon: "store",
    tone: "lemon",
    glow: "#F7EED3",
    screen: 2,
    pains: ["Calling every store to check who turned up", "Shop keys with too many people", "Registers filled in at the end of the week"],
    gains: [
      { t: "Every branch, live", d: "Open the app and see staff numbers for every shop at once." },
      { t: "Who opened the shop", d: "The first check-in of the day is recorded with the time and the door." },
      { t: "Add branches as you grow", d: "A new shop is one more office and one more tablet." },
    ],
    scene: "8:55 am. Before you have finished your tea, the app shows that all four shops are open and staffed.",
  },
];

export function getSolution(slug: string) {
  return solutions.find((s) => s.slug === slug);
}

/* ---------- comparison page ---------- */
export const oldWayCosts: { icon: IconName; t: string; d: string }[] = [
  { icon: "users", t: "Paid hours nobody worked", d: "Every proxy check-in is a salary paid for time that was never spent at work." },
  { icon: "door", t: "Locks and keys", d: "Lost keys mean new locks. Shared codes mean nobody knows who opened the door." },
  { icon: "sliders", t: "Admin time", d: "Someone has to collect registers, read handwriting and type it all up every month." },
];

export const switchSteps = [
  { t: "Book a demo", d: "We walk you through the app and help you plan your doors." },
  { t: "Set up in ten minutes", d: "Add your offices and doors, then log a tablet in at each door." },
  { t: "Enrol your team", d: "Each person looks at the tablet once. From tomorrow, the register can go." },
];
