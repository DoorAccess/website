import type { MetadataRoute } from "next";
import { solutions } from "@/lib/pages";
import { site } from "@/lib/site";

const updated = new Date("2026-12-08");

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/how-it-works", priority: 0.9 },
    { path: "/features", priority: 0.9 },
    { path: "/solutions", priority: 0.8 },
    ...solutions.map((s) => ({ path: `/solutions/${s.slug}`, priority: 0.7 })),
    { path: "/compare", priority: 0.7 },
    { path: "/faq", priority: 0.6 },
    { path: "/contact", priority: 0.6 },
  ];
  return pages.map((p) => ({
    url: `${site.url}${p.path}`,
    lastModified: updated,
    changeFrequency: "monthly",
    priority: p.priority,
  }));
}
