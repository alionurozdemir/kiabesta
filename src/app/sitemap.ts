import type { MetadataRoute } from "next";
import { ARIZALAR } from "@/data/arizalar";
import { SITE_URL } from "@/data/site";

const LAST_MODIFIED = new Date("2026-12-08T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const now = LAST_MODIFIED;
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/ariza-bul`, lastModified: now, changeFrequency: "monthly", priority: 0.95 },
    { url: `${SITE_URL}/muadil-parcalar`, lastModified: now, changeFrequency: "monthly", priority: 0.95 },
    { url: `${SITE_URL}/bagaj-listesi`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/kendin-yap`, lastModified: now, changeFrequency: "monthly", priority: 0.95 },
    { url: `${SITE_URL}/yenileme`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/teknik-veriler`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/notlar`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
  ];

  const arizaRoutes: MetadataRoute.Sitemap = ARIZALAR.map((a) => ({
    url: `${SITE_URL}/ariza/${a.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...arizaRoutes];
}
