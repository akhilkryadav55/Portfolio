import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { notes } from "@/data/notes";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://www.akhilkumaryadav.com";
  const now = new Date();
  return [
    { url: base, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/projects`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...projects.map((project) => ({ url: `${base}/projects/${project.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${base}/notes`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    ...notes.map((note) => ({ url: `${base}/notes/${note.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
