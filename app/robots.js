/**
 * Dynamic robots.txt — Next.js App Router
 * Served at /robots.txt
 *
 * Strategy:
 *   • Allow Googlebot / Bingbot / DuckDuckBot / generic *
 *   • Disallow internal API and Next.js infra routes
 *   • Surface sitemap.xml for crawler discovery
 */

const SITE_URL = "https://codefacts-new.salesky.in";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/_next/",
          "/admin/",
          "/private/",
        ],
      },
      // Block aggressive AI crawlers that don't drive traffic.
      // Comment these out if you actively want AI/training crawl access.
      { userAgent: "GPTBot",        disallow: "/" },
      { userAgent: "ClaudeBot",     disallow: "/" },
      { userAgent: "anthropic-ai",  disallow: "/" },
      { userAgent: "PerplexityBot", disallow: "/" },
      { userAgent: "Bytespider",    disallow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
