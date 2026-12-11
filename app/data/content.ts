export type Step = {
  id: string;
  label: string;
  title: [string, string];
  body: string;
  points?: string[];
  quote?: string;
  tone?: "problem";
  glow: string;
};

export const steps: Step[] = [
  {
    id: "home",
    label: "Lock&Key",
    title: ["Your office door", "now knows who's in."],
    body: "Lock&Key turns a tablet at your door into face check-in, automatic unlock and a live headcount. No registers, no keys, no \"mark me present\" messages.",
    glow: "#F3E6DF",
  },
  {
    id: "problem",
    label: "The problem",
    title: ["Every morning starts with", "the same mess."],
    body: "Attendance lives in a paper register, doors run on keys anyone can copy, and the staff WhatsApp group is full of excuses. Nobody really knows who is inside.",
    points: [
      "Proxy attendance: \"mark me present, 10 min away\"",
      "Lost keys and shared door codes",
      "Registers nobody checks until month-end",
    ],
    tone: "problem",
    glow: "#F6E1DB",
  },
  {
    id: "setup",
    label: "Set up",
    title: ["Map your offices", "in minutes."],
    body: "Add your organisation, its offices and every door. Then put an Android tablet at the door and log it in as that door's device. No technician visit, no wiring.",
    points: [
      "Organisation, office, door and device in one tree",
      "Run many branches from one account",
      "Reset a door device's password in one tap",
    ],
    glow: "#E2ECF2",
  },
  {
    id: "team",
    label: "Your team",
    title: ["Enrol a face once.", "That's their key."],
    body: "Add a person with their name and employee code, then capture their face on the tablet. From then on, their face is the only key they need. Nothing to lose, nothing to share.",
    points: ["One face, one person: nobody checks in for a friend", "Enrol in under a minute, right at the door"],
    glow: "#F7EED3",
  },
  {
    id: "check-in",
    label: "Check in",
    title: ["Look at the door.", "It opens."],
    body: "The tablet recognises the face, checks it is a real person and records the time. With an electric lock connected, the door unlocks on its own and relocks a few seconds later.",
    points: ["Face match and liveness check on every entry", "First in and last out recorded automatically"],
    glow: "#E3EEDA",
  },
  {
    id: "live",
    label: "See it live",
    title: ["One number tells you", "everything."],
    body: "Open the app and see who's in, who stepped out and who hasn't arrived yet. Live, for every office. Calm control, without chasing anyone.",
    points: ["Live in, out and not-yet for every branch", "Every entry logged with time and door"],
    glow: "#EDE7DE",
  },
];

export type Faq = { q: string; a: string; group: "Getting started" | "Face check-in" | "Doors and devices" | "Data and privacy" };

export const faqs: Faq[] = [
  {
    group: "Getting started",
    q: "What hardware do I need?",
    a: "An Android tablet or phone at each door, running Lock&Key in device mode. If you want the door to unlock on its own, connect an electric lock through a relay. Attendance works even without a lock.",
  },
  {
    group: "Face check-in",
    q: "How does face check-in stop proxy attendance?",
    a: "Each person is enrolled with their own face. At the door the tablet matches the face and checks it is a live person, not a photo. Nobody can check in for a friend.",
  },
  {
    group: "Getting started",
    q: "Can I manage more than one office?",
    a: "Yes. Add as many offices, doors and devices as you need under one organisation and see every branch on one dashboard.",
  },
  {
    group: "Data and privacy",
    q: "How is face data stored?",
    a: "Lock&Key stores a face template, a set of numbers made from the face, linked only to your company's account. It is used to recognise people at your doors and for nothing else.",
  },
  {
    group: "Doors and devices",
    q: "What if a tablet is lost or someone leaves the company?",
    a: "An admin can reset any door device's password instantly and remove a person from the team in one tap. Their face stops opening doors straight away.",
  },
  {
    group: "Getting started",
    q: "How long does setup take?",
    a: "Most offices are running in under ten minutes: add the office and its doors, log a tablet in at each door, then enrol people. Enrolling a person takes under a minute.",
  },
  {
    group: "Face check-in",
    q: "Do employees need to install anything?",
    a: "No. Employees only look at the tablet at the door. The Lock&Key app is for the admins who set up offices and watch attendance.",
  },
  {
    group: "Face check-in",
    q: "Can a photo fool the tablet?",
    a: "Every check-in includes a liveness check that confirms a real person is standing at the door, so a printed photo held up to the camera is not accepted.",
  },
  {
    group: "Doors and devices",
    q: "Do I need an electric lock?",
    a: "No. Without a lock, Lock&Key still records attendance at the door. Add an electric lock and relay when you want the door to open on a face match.",
  },
  {
    group: "Doors and devices",
    q: "Which door does each check-in belong to?",
    a: "Every door has its own device, so each entry is logged with the exact door and the time it happened.",
  },
  {
    group: "Data and privacy",
    q: "Who can see attendance data?",
    a: "Only the admins of your organisation. Each company's people, faces and attendance stay inside its own account.",
  },
];

export const useCases = [
  { key: "offices", title: "Offices", body: "Know who's in across every floor and branch, without a front-desk register.", ends: "Ends: proxy attendance", tone: "powder" },
  { key: "coworking", title: "Co-working", body: "Members walk in with their face; you see live occupancy for every space.", ends: "Ends: shared door codes", tone: "blush" },
  { key: "clinics", title: "Clinics", body: "Shift staff check in with their face, so every shift start is on record.", ends: "Ends: late-shift guesswork", tone: "pista" },
  { key: "retail", title: "Retail branches", body: "One owner, many shops. Every branch's headcount on a single screen.", ends: "Ends: calling each store", tone: "lemon" },
] as const;

export const compareRows: [string, string, string][] = [
  ["Recording attendance", "Paper register", "Automatic at the door"],
  ["Opening the door", "Keys and shared codes", "Your face"],
  ["Proxy attendance", "Easy to fake", "One face, one person"],
  ["Someone loses a key", "Change the locks", "Nothing to lose"],
  ["Live headcount", "Not available", "Always on"],
  ["Multiple branches", "Separate registers", "One dashboard"],
];
