import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

const inter = Inter({
  subsets: ["latin"],
  // Reduced from 5 weights (400-800) to 3 — saves ~40% font payload.
  // 400 = body, 600 = bold UI text, 700 = headings.
  // If you genuinely use 500 or 800 anywhere visible above the fold, add back.
  weight: ["400", "600", "700"],
  display: "swap",
  // preload only the latin subset (default) for faster First Contentful Paint
  preload: true,
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"],
  adjustFontFallback: true,
});

/* ─────────────────────────────────────────────────────────────────────
   Site-wide metadata (Next.js App Router).

   Per-page page.jsx / layout.jsx files override these values for their
   own routes; whatever is NOT overridden falls back to what's here.

   metadataBase is essential — without it, any relative image URL (e.g.
   "/images/og.png") in an OG/Twitter tag resolves to http://localhost:3000
   when Next.js renders the meta tags. Setting it once here fixes that
   for every page on the site.
   ───────────────────────────────────────────────────────────────────── */

const SITE_URL  = "https://codefacts-new.salesky.in";
const SITE_NAME = "CodeFacts";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:  "CodeFacts | AI-Native Software Development & IT Services",
    template: "%s | CodeFacts",
  },
  description:
    "CodeFacts is an AI-native software studio in Hyderabad building production AI agents, mobile apps, web platforms, and ERP/CRM products for healthcare, retail, and finance clients across India, USA, and Australia.",
  keywords: [
    "software development company",
    "AI agents",
    "agentic AI automation",
    "Hyderabad software company",
    "custom software development",
    "ERP software",
    "CRM software",
    "mobile app development",
    "web development",
    "IoT solutions",
    "digital marketing services",
    "Next.js development",
    "React Native development",
    "n8n AI automation",
  ],
  authors: [{ name: "CodeFacts IT Solutions Pvt Ltd" }],
  creator: "CodeFacts",
  publisher: "CodeFacts IT Solutions Pvt Ltd",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: SITE_NAME,
    title: "CodeFacts | AI-Native Software Development & IT Services",
    description:
      "CodeFacts builds production AI agents, mobile apps, web platforms, and ERP/CRM products for healthcare, retail, and finance clients across India, USA, and Australia.",
    images: [
      {
        url:    "/images/CodeFacts.png",
        width:  1200,
        height: 630,
        alt:    "CodeFacts — AI-Native Software Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@CODEFACTSIT",
    creator: "@CODEFACTSIT",
    title: "CodeFacts | AI-Native Software Development & IT Services",
    description:
      "AI-native software studio building production AI agents, mobile apps, and ERP/CRM products.",
    images: ["/images/CodeFacts.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/images/loder.png",
    shortcut: "/images/loder.png",
    apple: "/images/loder.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0c1a3d",
};

/* ─────────────────────────────────────────────────────────────────────
   JSON-LD Organization schema — appears once at the site root and helps
   Google build the brand's knowledge-graph entry (Sitelinks, Panel).
   ───────────────────────────────────────────────────────────────────── */
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "CodeFacts",
  legalName: "Code Facts IT Solutions Pvt Ltd",
  url: SITE_URL,
  logo: `${SITE_URL}/images/CodeFacts.png`,
  description:
    "CodeFacts is an AI-native software studio building production AI agents, mobile apps, web platforms, and ERP/CRM products.",
  foundingDate: "2020",
  email: "codefactssolutions@gmail.com",
  telephone: "+91-8121007159",
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "Kakatiya's Golden Crystal, Manikonda",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500089",
      addressCountry: "IN",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "30 N Gould St Ste R",
      addressLocality: "Sheridan",
      addressRegion: "WY",
      postalCode: "82801",
      addressCountry: "US",
    },
  ],
  sameAs: [
    "https://www.facebook.com/codefacts",
    "https://www.linkedin.com/company/codefacts/",
    "https://www.instagram.com/code_facts__/",
    "https://twitter.com/CODEFACTSIT",
  ],
  areaServed: ["IN", "US", "AU"],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="scroll-smooth overflow-x-hidden max-w-[100vw]"
      suppressHydrationWarning
    >
      <head>
        {/* JSON-LD structured data: Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        
      </head>
      <body
        className={`${inter.className} bg-white text-slate-900 text-fluid-body overflow-x-hidden max-w-[100vw] antialiased`}
        suppressHydrationWarning
      >
        {/*
          Navbar manages its own fixed positioning + measures its height
          and writes the value to document.body.style.paddingTop so page
          content never hides behind it. Don't add padding-top here.

          Footer renders globally for every page — including blog posts
          and case studies that previously had no footer (BUG-14).
          Individual pages should NOT import or render <Footer /> anymore.
        */}
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
