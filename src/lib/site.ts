export const site = {
  name: "Lock&Key",
  shortName: "Lock&Key",
  // Set NEXT_PUBLIC_SITE_URL to the live domain before deploying (used for canonical URLs, sitemap and social cards).
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  title: "Lock&Key: Face recognition door access and attendance for offices",
  tagline: "Your office door now knows who's in.",
  description:
    "Lock&Key turns an Android tablet at your office door into face-recognition check-in, automatic door unlock and live attendance. Proxy-proof and set up in minutes.",
  keywords: [
    "face recognition attendance",
    "door access control",
    "attendance app India",
    "face attendance system",
    "contactless attendance",
    "office attendance system",
    "proxy attendance prevention",
    "smart door lock attendance",
    "employee check-in app",
    "multi branch attendance",
  ],
  locale: "en_IN",
  // Replace with the real sales inbox before going live.
  email: "hello@example.com",
};
