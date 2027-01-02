import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/** Scripts, images and share cards stay open so pages and previews can be rendered. */
const ALLOW = ["/", "/_next/static/", "/_next/image", "/api/share-card"];
const DISALLOW = ["/api/", "/_next/"];

/** Assistants and AI search may read the same pages as everyone else. */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Google-Extended",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: ALLOW, disallow: DISALLOW },
      { userAgent: AI_CRAWLERS, allow: ALLOW, disallow: DISALLOW },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
