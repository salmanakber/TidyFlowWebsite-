/**
 * Sitemap lists English clean apex URLs only (indexable, 200, self-canonical).
 * Excluded by design (these inflate GSC "indexed" vs sitemap counts):
 * - ?lang= UI variants (noindex; not multilingual SEO / not hreflang targets)
 * - www host duplicates (nginx should 301 → apex)
 * - trailing-slash variants (Next 308 → non-slash)
 * - junk/bot paths (numbered slug suffixes, /$ , /& , etc.)
 * - old blog slug redirects (308/301 → current slugs)
 */

import type { MetadataRoute } from "next";
import { NEW_FEATURE_SLUGS } from "@/src/content/newFeatures";
import { SEO_LANDING_SLUGS } from "@/src/content/seoLandings/registry";
import { getAllPosts } from "@/src/content/blogPosts";
import { canonicalUrl } from "@/src/utils/seo";

function entry(
  path: string,
  priority: number,
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
  lastModified?: Date
): MetadataRoute.Sitemap[number] {
  return {
    url: canonicalUrl(path),
    lastModified: lastModified ?? new Date(),
    changeFrequency,
    priority,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const corePaths: {
    path: string;
    priority: number;
    freq: MetadataRoute.Sitemap[number]["changeFrequency"];
  }[] = [
    { path: "/", priority: 1.0, freq: "weekly" },
    { path: "/features", priority: 0.9, freq: "monthly" },
    { path: "/ai-workforce", priority: 0.88, freq: "weekly" },
    { path: "/mcp", priority: 0.87, freq: "weekly" },
    { path: "/whats-new", priority: 0.9, freq: "weekly" },
    ...NEW_FEATURE_SLUGS.map((slug) => ({
      path: `/whats-new/${slug}`,
      priority: 0.8,
      freq: "monthly" as const,
    })),
    { path: "/pricing", priority: 0.9, freq: "weekly" },
    { path: "/integrations", priority: 0.8, freq: "monthly" },
    { path: "/how-it-works", priority: 0.8, freq: "monthly" },
    { path: "/personas", priority: 0.7, freq: "monthly" },
    { path: "/contact", priority: 0.8, freq: "monthly" },
    { path: "/documentation", priority: 0.9, freq: "weekly" },
    { path: "/careers", priority: 0.7, freq: "weekly" },
    { path: "/download", priority: 0.85, freq: "weekly" },
    { path: "/blog", priority: 0.8, freq: "weekly" },
    ...SEO_LANDING_SLUGS.map((slug) => ({
      path: `/${slug}`,
      priority:
        slug === "cleaning-company-software"
          ? 0.85
          : slug === "online-cleaning-booking" || slug === "cleaning-team-chat"
            ? 0.8
            : 0.75,
      freq: "monthly" as const,
    })),
  ];

  const core: MetadataRoute.Sitemap = corePaths.map(({ path, priority, freq }) =>
    entry(
      path,
      priority,
      freq,
      path === "/online-cleaning-booking" || path === "/cleaning-team-chat"
        ? new Date("2026-12-10")
        : undefined
    )
  );

  const posts: MetadataRoute.Sitemap = getAllPosts().map((post) =>
    entry(`/blog/${post.slug}`, 0.7, "monthly")
  );

  const englishOnlyGuides: MetadataRoute.Sitemap = [
    entry("/best-commercial-cleaning-software", 0.85, "monthly", new Date("2026-11-28")),
  ];

  return [...core, ...posts, ...englishOnlyGuides];
}
