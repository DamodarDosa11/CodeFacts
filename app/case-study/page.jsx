/**
 * Case Study — GoBooze
 * Path: /case-study
 *
 * Notes:
 *   • metadataBase is set globally in app/layout.js — no need to repeat here.
 *   • canonical + openGraph.url match the served URL (/case-study). The old
 *     /case-studies path 301-redirects here via next.config.mjs.
 *   • SEO via Next.js App Router `metadata` export (server component) —
 *     no document.title hack, no useEffect, no hydration risk.
 */

import React from "react";

// ─── SEO Metadata (Next.js App Router) ───────────────────────────────────────

const SITE_URL = "https://codefacts-new.salesky.in";

export const metadata = {
  title: "GoBooze Case Study — Quick Commerce Liquor Delivery",
  description:
    "How CodeFacts built GoBooze — a fast, scalable, suburb-focused quick commerce liquor delivery platform for Melbourne, Australia. Web app + mobile app, 33-minute average delivery, real-time tracking, and full regulatory compliance.",
  keywords: [
    "GoBooze case study",
    "quick commerce platform",
    "liquor delivery app",
    "Melbourne delivery app",
    "React Native delivery app",
    "Node.js MongoDB",
    "delivery tracking platform",
    "CodeFacts case study",
    "software development case study",
    "full-stack delivery platform",
  ],
  alternates: {
    canonical: "/case-study",
  },
  openGraph: {
    type: "article",
    url: "/case-study",
    title: "GoBooze — Suburb-Focused Quick Commerce for Liquor Delivery",
    description:
      "Case study: how CodeFacts built a hyper-local liquor delivery platform fulfilling orders in under 33 minutes across Melbourne's suburbs.",
    siteName: "CodeFacts",
    images: [
      {
        url:    "/images/CodeFacts.png",  // TODO: replace with dedicated 1200x630 case-study PNG when designed
        width:  1200,
        height: 630,
        alt:    "GoBooze — Case Study by CodeFacts",
        type:   "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GoBooze Case Study — Quick Commerce Liquor Delivery",
    description:
      "How CodeFacts built a fast, scalable suburb-focused liquor delivery platform for Melbourne.",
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
    },
  },
};

// ─── JSON-LD: Article schema (helps Google understand this is a case-study article)
const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "GoBooze — Suburb-Focused Quick Commerce for Liquor Delivery in Melbourne",
  description:
    "How CodeFacts built a fast, scalable liquor delivery platform that fulfills orders in under 33 minutes across Melbourne's suburbs.",
  image: `${SITE_URL}/images/CodeFacts.png`,
  author: {
    "@type": "Organization",
    name: "CodeFacts",
    url: SITE_URL,
  },
  publisher: {
    "@type": "Organization",
    name: "CodeFacts",
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/CodeFacts.png`,
    },
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `${SITE_URL}/case-study`,
  },
};


// ─── Data ────────────────────────────────────────────────────────────────────

const META = [
  { label: "Industry",  value: "Quick Commerce / Liquor Retail" },
  { label: "Region",    value: "Melbourne, Australia" },
  { label: "Delivery",  value: "Web App + Mobile App" },
];

const CHALLENGES = [
  "No existing platform could handle suburb-level inventory and delivery zone management efficiently.",
  "Real-time order tracking and driver dispatch needed to work seamlessly across web and mobile.",
  "Age verification and compliance with Australian liquor delivery regulations had to be built in by design.",
  "The system needed to scale quickly as new suburbs were onboarded without re-engineering the core.",
];

const FEATURES = [
  { icon: "⏱",  name: "Real-time order tracking",     desc: "Live delivery status updates for customers from order placement to doorstep arrival." },
  { icon: "📍", name: "Suburb-based delivery zones",  desc: "Inventory, pricing, and ETAs managed independently per suburb for hyper-local accuracy." },
  { icon: "📱", name: "Driver mobile app",            desc: "Dedicated React Native app for delivery partners with route guidance and order confirmation." },
  { icon: "✅", name: "Age verification flow",        desc: "Built-in compliance for Australian liquor laws — ID check at checkout and on delivery." },
  { icon: "📦", name: "Inventory management",         desc: "Admin panel for managing stock across multiple suburb warehouses in real time." },
  { icon: "💳", name: "Integrated payments",          desc: "Seamless online payment processing with order history and digital receipts." },
];

const STACK_DATA = [
  { name: "React",                          color: "#61DAFB" },
  { name: "Node.js",                        color: "#68A063" },
  { name: "MongoDB",                        color: "#47A248" },
  { name: "AWS",                            color: "#FF9900" },
  { name: "React Native",                   color: "#61DAFB" },
  { name: "REST APIs",                      color: "#888888" },
  { name: "Firebase (Push Notifications)",  color: "#FFCA28" },
];

const RESULTS_DATA = [
  { number: "33 min",        label: "Average delivery time at launch" },
  { number: "iOS + Android", label: "Mobile app available on both platforms" },
  { number: "Multi-suburb",  label: "Scalable across Melbourne delivery zones" },
];

const QUOTE = {
  text: '"These guys are legends — heaps cheaper than the local bottle shop and delivery was lightning fast."',
  attr: "Customer review, ProductReview.com.au",
};

const CTA_HREF = "/contact";


// ─── Sub-components ──────────────────────────────────────────────────────────

const SectionLabel = ({ children, dark = false }) => (
  <div className="flex items-center gap-2.5 mb-3">
    <div className={`h-0.5 w-8 rounded-full ${dark ? "bg-linear-to-r from-[#EF9F27] to-[#FAEEDA]" : "bg-linear-to-r from-[#BA7517] to-[#EF9F27]"}`} />
    <p className={`text-[11px] font-semibold tracking-[0.14em] uppercase ${dark ? "text-[#EF9F27]" : "text-[#BA7517]"}`}>
      {children}
    </p>
  </div>
);

const SectionTitle = ({ children, dark = false }) => (
  <h2 className={`font-display text-[26px] sm:text-[28px] font-normal mb-5 leading-[1.2] ${dark ? "text-white" : "text-[#1a1a1a]"}`}>
    {children}
  </h2>
);

const FeatureCard = ({ icon, name, desc }) => (
  <div className="group border border-[#EADFCE] rounded-xl p-5 bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 hover:scale-[1.02] hover:border-[#EF9F27] transition-all duration-300 cursor-default">
    <div className="text-lg mb-3 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
      {icon}
    </div>
    <p className="text-[15px] font-semibold mb-1 text-[#1a1a1a]">{name}</p>
    <p className="text-[13px] text-[#666] leading-relaxed m-0">{desc}</p>
  </div>
);

const StackPill = ({ name, color }) => (
  <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-[13px] font-medium text-white/90 hover:bg-white/10 hover:scale-105 hover:border-white/30 transition-all duration-300 cursor-default">
    <span
      className="w-1.75 h-1.75 rounded-full inline-block"
      style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}80` }}
    />
    {name}
  </div>
);

const ResultCard = ({ number, label }) => (
  <div className="bg-white border border-[#EADFCE] rounded-xl p-5 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 hover:scale-[1.03] transition-all duration-300 cursor-default">
    <p className="font-display text-[26px] sm:text-[30px] bg-linear-to-r from-[#BA7517] to-[#854F0B] bg-clip-text text-transparent mb-1.5 leading-none">
      {number}
    </p>
    <p className="text-[12px] text-[#666] leading-snug m-0">{label}</p>
  </div>
);


// ─── Main Component ──────────────────────────────────────────────────────────

const Page = () => {
  return (
    <div className="bg-linear-to-b from-[#FBF7F1] via-white to-[#FBF7F1] min-h-screen py-fluid-y">
      {/* JSON-LD: Article schema for rich Google result eligibility */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <article className="font-body mx-auto px-fluid-x text-[#1a1a1a]">

        {/* ── Hero ── */}
        <div className="relative overflow-hidden bg-linear-to-r from-white via-[#FFFAF1] to-[#FAEEDA] border border-[#EADFCE] rounded-3xl p-7 sm:p-10 mb-6 shadow-sm hover:shadow-md transition-shadow duration-500">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#EF9F27]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-16 w-56 h-56 bg-[#BA7517]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase bg-white/70 backdrop-blur-sm text-[#854F0B] px-3.5 py-1.5 rounded-full border border-[#EADFCE] mb-5 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EF9F27] animate-pulse" />
              Case Study
            </span>

            <h1 className="font-display text-[32px] sm:text-[40px] font-normal leading-[1.15] mb-4 bg-linear-to-r from-[#1a1a1a] via-[#3a2510] to-[#854F0B] bg-clip-text text-transparent">
              GoBooze — Suburb-Focused Quick Commerce for Liquor Delivery in Melbourne
            </h1>

            <p className="text-[15px] sm:text-base text-[#555] leading-[1.75] mb-7 max-w-170">
              How CodeFacts built a fast, scalable liquor delivery platform that fulfills orders in under
              33 minutes across Melbourne&apos;s suburbs — combining real-time inventory, dispatch tracking,
              and regulatory compliance into one seamless system.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {META.map((m) => (
                <div
                  key={m.label}
                  className="bg-white/80 backdrop-blur-sm border border-[#EADFCE] rounded-xl px-4 py-3 hover:scale-[1.03] hover:border-[#EF9F27] hover:shadow-md transition-all duration-300"
                >
                  <p className="text-[10px] uppercase tracking-[0.12em] text-[#BA7517] mb-1 font-semibold">
                    {m.label}
                  </p>
                  <p className="text-[14px] font-medium text-[#1a1a1a] m-0">{m.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Challenge ── */}
        <section className="bg-linear-to-r from-[#FFF6EC] to-[#FDEBD3] border border-[#F1D9B0] rounded-3xl p-7 sm:p-10 mb-6 shadow-sm hover:shadow-md transition-all duration-500">
          <SectionLabel>The Challenge</SectionLabel>
          <SectionTitle>Delivering liquor fast in a fragmented, suburb-driven city</SectionTitle>

          <p className="text-[15px] text-[#5a4a3a] leading-[1.75] mb-4">
            Melbourne&apos;s liquor delivery market was dominated by large national players offering city-wide
            coverage but lacking the speed and local focus that suburban customers needed. GoBooze saw an
            opportunity to build a hyper-local model — owning specific suburbs deeply and delivering faster
            than anyone else.
          </p>
          <p className="text-[15px] text-[#5a4a3a] leading-[1.75] mb-6">
            The client needed a complete platform built from scratch: one that could handle real-time order
            management, suburb-level inventory, delivery tracking, and regulatory compliance — all at a
            pace competitors couldn&apos;t match.
          </p>

          <div className="flex flex-col gap-3">
            {CHALLENGES.map((c, i) => (
              <div
                key={i}
                className="group flex gap-3.5 items-start p-4 border border-[#F1D9B0] rounded-xl bg-white/70 backdrop-blur-sm hover:bg-white hover:scale-[1.01] hover:shadow-md hover:border-[#EF9F27] transition-all duration-300 cursor-default"
              >
                <div className="text-white text-xs font-bold flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {i + 1}
                </div>
                <p className="text-[14px] text-[#4a4a4a] leading-relaxed m-0">{c}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Solution ── */}
        <section className="bg-linear-to-r from-[#FFFCF6] to-[#FFF5E3] border border-[#EADFCE] rounded-3xl p-7 sm:p-10 mb-6 shadow-sm hover:shadow-md transition-all duration-500">
          <SectionLabel>The Solution</SectionLabel>
          <SectionTitle>A full-stack platform built for speed and suburb-level precision</SectionTitle>
          <p className="text-[15px] text-[#555] leading-[1.75] mb-4">
            CodeFacts designed and delivered a complete end-to-end solution — a customer-facing website,
            a mobile app for Android and iOS, and a backend system that powers order processing, inventory
            management, and delivery coordination in real time.
          </p>
          <p className="text-[15px] text-[#555] leading-[1.75] m-0">
            The platform was built around suburb-first logic: each delivery zone has its own inventory
            visibility, pricing, and estimated delivery time. This ensures customers always see accurate
            stock and realistic delivery windows, not generic city-wide estimates.
          </p>
        </section>

        {/* ── Features ── */}
        <section className="bg-white border border-[#EADFCE] rounded-3xl p-7 sm:p-10 mb-6 shadow-sm hover:shadow-md transition-all duration-500">
          <SectionLabel>Key Features</SectionLabel>
          <SectionTitle>Everything the platform needed to operate at quick commerce speed</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
            {FEATURES.map((f) => (
              <FeatureCard key={f.name} {...f} />
            ))}
          </div>
        </section>

        {/* ── Tech Stack (DARK section) ── */}
        <section className="relative overflow-hidden bg-linear-to-r from-[#1a1208] via-[#1a1a1a] to-[#2a1a08] border border-[#2a1a08] rounded-3xl p-7 sm:p-10 mb-6 shadow-lg hover:shadow-2xl transition-all duration-500">
          <div className="absolute -top-32 -right-20 w-72 h-72 bg-[#EF9F27]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-20 w-64 h-64 bg-[#BA7517]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative">
            <SectionLabel dark>Technology Stack</SectionLabel>
            <SectionTitle dark>Modern, scalable technologies chosen for speed and reliability</SectionTitle>
            <div className="flex flex-wrap gap-2.5 mt-2">
              {STACK_DATA.map((s) => (
                <StackPill key={s.name} {...s} />
              ))}
            </div>
          </div>
        </section>

        {/* ── Results ── */}
        <section className="bg-linear-to-r from-[#FAEEDA] via-[#FFF5E3] to-[#F5DFB8] border border-[#F1D9B0] rounded-3xl p-7 sm:p-10 mb-6 shadow-sm hover:shadow-md transition-all duration-500">
          <SectionLabel>Results</SectionLabel>
          <SectionTitle>A platform that customers trust and competitors can&apos;t easily replicate</SectionTitle>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            {RESULTS_DATA.map((r) => (
              <ResultCard key={r.number} {...r} />
            ))}
          </div>

          {/* Quote */}
          <div className="relative bg-white/70 backdrop-blur-sm border-l-4 border-[#EF9F27] rounded-r-2xl rounded-bl-md p-5 sm:p-6 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-300">
            <span className="absolute -top-2 left-5 text-[42px] leading-none font-display text-[#EF9F27]/40 select-none">&quot;</span>
            <p className="font-display text-[16px] sm:text-[17px] italic mb-2 leading-[1.65] text-[#3a2510] relative">
              {QUOTE.text}
            </p>
            <p className="text-[12px] text-[#888] m-0 font-medium">— {QUOTE.attr}</p>
          </div>
        </section>

        {/* ── CTA ── */}
        <div className="relative overflow-hidden mt-8 p-8 sm:p-10 border border-[#EF9F27] rounded-3xl bg-linear-to-r from-[#FAEEDA] via-[#F5DFB8] to-[#EF9F27]/30 text-center shadow-md hover:shadow-xl transition-all duration-500 group">
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#EF9F27]/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-[#BA7517]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative">
            <p className="font-display text-[22px] sm:text-[26px] text-[#633806] mb-2.5 leading-tight">
              Have a similar product idea?
            </p>
            <p className="text-[14px] sm:text-[15px] text-[#854F0B] mb-5 max-w-130 mx-auto leading-relaxed">
              We build quick commerce platforms, delivery apps, and full-stack digital products from the ground up.
            </p>
            <a
              href={CTA_HREF}
              className="inline-flex items-center gap-2 bg-linear-to-r from-[#BA7517] to-[#854F0B] text-[#FAEEDA] text-[14px] font-semibold px-7 py-3 rounded-full no-underline shadow-md hover:shadow-xl hover:scale-105 hover:gap-3 transition-all duration-300"
            >
              Talk to CodeFacts
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>

      </article>
    </div>
  );
};

export default Page;