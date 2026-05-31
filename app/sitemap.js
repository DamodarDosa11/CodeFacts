/**
 * Dynamic sitemap.xml — Next.js App Router
 * Served at /sitemap.xml (NOT to be confused with the /sitemap HTML page).
 *
 * Submit this URL to Google Search Console after deploying:
 *   https://codefacts-new.salesky.in/sitemap.xml
 *
 * Convention used:
 *   priority 1.0 → home
 *   priority 0.9 → top conversion pages (AI agents)
 *   priority 0.8 → core company pages (about, contact)
 *   priority 0.7 → services / products / case studies
 *   priority 0.6 → blog posts, careers
 *   priority 0.3 → legal
 */

const SITE_URL = "https://codefacts-new.salesky.in";

export default function sitemap() {
  const lastModified = new Date();

  // ─── Routes ────────────────────────────────────────────────────────────
  const routes = [
    // Home
    { path: "/",                                priority: 1.0, changeFrequency: "weekly" },

    // Company
    { path: "/about",                           priority: 0.8, changeFrequency: "monthly" },
    { path: "/contact",                         priority: 0.8, changeFrequency: "monthly" },
    { path: "/careers",                         priority: 0.6, changeFrequency: "weekly" },
    { path: "/case-study",                      priority: 0.7, changeFrequency: "monthly" },

    // Services
    { path: "/ai-agents",                       priority: 0.9, changeFrequency: "weekly" },
    { path: "/web-development",                 priority: 0.7, changeFrequency: "monthly" },
    { path: "/mobile-app-development",          priority: 0.7, changeFrequency: "monthly" },
    { path: "/internet-of-things",              priority: 0.7, changeFrequency: "monthly" },
    { path: "/ui-ux-design",                    priority: 0.7, changeFrequency: "monthly" },
    { path: "/digital-marketing-services",      priority: 0.7, changeFrequency: "monthly" },
    { path: "/software-development-services",   priority: 0.7, changeFrequency: "monthly" },

    // Products (canonical at top-level — /products/* paths 301 to these)
    { path: "/erp",                             priority: 0.7, changeFrequency: "monthly" },
    { path: "/crm",                             priority: 0.7, changeFrequency: "monthly" },
    { path: "/hrms",                            priority: 0.7, changeFrequency: "monthly" },
    { path: "/fms",                             priority: 0.7, changeFrequency: "monthly" },
    { path: "/pos",                             priority: 0.7, changeFrequency: "monthly" },
    { path: "/ecommerce",                       priority: 0.7, changeFrequency: "monthly" },
    { path: "/payment-apps",                    priority: 0.7, changeFrequency: "monthly" },
    { path: "/commute-app",                     priority: 0.7, changeFrequency: "monthly" },
    { path: "/liftech",                         priority: 0.7, changeFrequency: "monthly" },
    { path: "/venuetech",                       priority: 0.7, changeFrequency: "monthly" },

    // Blog
    { path: "/blogs",                           priority: 0.7, changeFrequency: "weekly" },
    { path: "/blogs/featured",                  priority: 0.6, changeFrequency: "monthly" },
    { path: "/blogs/ai-erp",                    priority: 0.6, changeFrequency: "monthly" },
    { path: "/blogs/custom-crm",                priority: 0.6, changeFrequency: "monthly" },
    { path: "/blogs/plant-ux",                  priority: 0.6, changeFrequency: "monthly" },

    // Legal
    { path: "/privacy-policy",                  priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms-and-conditions",            priority: 0.3, changeFrequency: "yearly" },
    { path: "/sitemap",                         priority: 0.3, changeFrequency: "monthly" },
  ];

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
