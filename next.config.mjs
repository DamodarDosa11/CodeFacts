/** @type {import('next').NextConfig} */
const nextConfig = {
  /* ─── Performance ───────────────────────────────────────────────────── */
  reactStrictMode: true,
  poweredByHeader: false,            // hide X-Powered-By: Next.js (security)
  compress: true,
  productionBrowserSourceMaps: false,

  /* ─── Image optimization ────────────────────────────────────────────── */
  images: {
    formats: ["image/avif", "image/webp"],   // serve modern formats when supported
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [],                      // add domains here if you ever load remote images
    minimumCacheTTL: 60 * 60 * 24 * 30,      // 30 days
    // We have a small number of SVG icons rendered via <Image>. Allow them
    // and apply a strict Content Security Policy on the served output.
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  /* ─── Redirects ─────────────────────────────────────────────────────── *
   *  • /products/<slug> → /<slug>     (canonical product URLs are at root)
   *  • /case-studies    → /case-study (the 404 → real page fix)
   *  • /case-studies/*  → /case-study (catch any deep-link guesses)
   *  ──────────────────────────────────────────────────────────────────── */
  async redirects() {
    const productSlugs = [
      "erp", "crm", "hrms", "fms", "pos",
      "ecommerce", "payment-apps", "commute-app",
    ];

    return [
      // Products: /products/<slug> → /<slug>
      ...productSlugs.map((slug) => ({
        source: `/products/${slug}`,
        destination: `/${slug}`,
        permanent: true,
      })),

      // Case studies: /case-studies (and any sub-paths) → /case-study
      { source: "/case-studies",        destination: "/case-study", permanent: true },
      { source: "/case-studies/:path*", destination: "/case-study", permanent: true },
    ];
  },

  /* ─── Security headers ──────────────────────────────────────────────── *
   *  Standard hardening, won't break anything functional.
   *  ──────────────────────────────────────────────────────────────────── */
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options",        value: "SAMEORIGIN" },
          { key: "Referrer-Policy",        value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy",     value: "camera=(), microphone=(), geolocation=()" },
          {
            key:   "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
