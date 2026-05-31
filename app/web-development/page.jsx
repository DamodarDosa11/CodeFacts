"use client";

/**
 * Web Development — page at /web-development
 *
 * Project conventions applied:
 *   • Strict JSX + Tailwind v4 only — no traditional CSS classes,
 *     no inline <style> blocks, no descendant selectors.
 *   • Inline <style>{`@keyframes …`}</style> block REMOVED — keyframes
 *     live globally in app/globals.css inside @theme.
 *   • useEffect document.title / meta-tag SEO hack REMOVED — replaced
 *     with `metadata` export in app/web-development/layout.jsx.
 *   • `font-serif` → `font-display` (DM Serif Display via next/font).
 *   • Static `style={{ animation: "float-y …" }}` → `animate-float-y`.
 *     Static `style={{ aspectRatio: "1536 / 1024" }}` →
 *     `aspect-[1536/1024]`. Inline `style` retained ONLY for
 *     runtime-computed values (per-step animation delays) and for
 *     calibrated desktop-frame cutout percentages.
 *   • Tech Stack section inserted above Features ("Web Development
 *     Services Built Around You") using the EXACT GoBooze dark
 *     gradient design. Title contains "Features". Web-relevant stack:
 *     React · Next.js · Node.js · TypeScript · Tailwind CSS ·
 *     PostgreSQL · REST APIs · Vercel.
 *   • All original copy preserved verbatim.
 */

import { useEffect, useState, useRef } from "react";
import { themes } from "@/components/themes/themes";
import LogoBar from "@/components/LogoBar";
import Problem from "@/components/Problem";
import Features from "@/components/Features";
import Mockup from "@/components/Mockup";
import Testimonials from "@/components/Testimonals";
import Ads from "@/components/Ads";
import CTA from "@/components/CTA";

const pad = "px-fluid-x";

const Reveal = ({ children, delay = 0, className = "" }) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fallback = setTimeout(() => setInView(true), 1500);
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); clearTimeout(fallback); } },
      { threshold: 0.01, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => { observer.disconnect(); clearTimeout(fallback); };
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`transition-all duration-700 ease-out ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}>
      {children}
    </div>
  );
};

const HeroSection = () => {
  return (
    <section className={`relative ${pad} pt-fluid-hero-pt pb-fluid-hero-pb overflow-hidden bg-linear-to-br from-blue-700 via-cyan-700 to-sky-700 animate-gradient-shift bg-size-[200%_200%]`}>
      <div aria-hidden className="absolute -top-24 -left-16 w-88 sm:w-md h-88 sm:h-112 bg-fuchsia-500/30 rounded-full blur-3xl animate-[blob_22s_ease-in-out_infinite]" />
      <div aria-hidden className="absolute top-1/2 -right-32 w-104 sm:w-lg h-104 sm:h-128 bg-cyan-400/25 rounded-full blur-3xl animate-[blob_26s_ease-in-out_infinite_reverse]" />
      <div aria-hidden className="absolute bottom-0 left-1/3 w-64 sm:w-80 h-64 sm:h-80 bg-yellow-300/20 rounded-full blur-3xl animate-[blob_30s_ease-in-out_infinite]" />

      <div className="relative z-10 grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-14 items-center">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-[10px] sm:text-xs uppercase tracking-widest text-white animate-[fade-up_0.6s_ease-out_both]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-yellow-300 opacity-75 animate-ping" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-yellow-300" />
            </span>
            CodeFacts · {" "} <span className="text-lg font-bold">Web Development</span>
          </div>
          <h1 className="mt-5 text-fluid-h1 font-display font-light text-white leading-[1.1] animate-[fade-up_0.7s_0.1s_ease-out_both]">
            Crafting{" "}
            <span className="relative inline-block italic font-medium text-yellow-300">
              Digital Experiences
              <svg className="absolute left-0 -bottom-2 w-full" viewBox="0 0 300 12" fill="none" aria-hidden>
                <path d="M2 8 Q 75 2, 150 6 T 298 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-yellow-300/70" />
              </svg>
            </span>
            <br />That Connect and Inspire
          </h1>
          <p className="mt-5 sm:mt-6 text-fluid-body text-white/80 leading-relaxed max-w-xl mx-auto lg:mx-0 animate-[fade-up_0.7s_0.25s_ease-out_both]">
            Discover innovative web solutions with CodeFacts, where creativity meets technology. Elevate your online presence with our custom, user-centric web development services.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start animate-[fade-up_0.7s_0.4s_ease-out_both]">
            <a href="#contact" className="group relative inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 bg-yellow-300 text-slate-900 text-xs font-bold tracking-widest uppercase rounded-full overflow-hidden transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-yellow-400/50">
              <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="relative z-10">Get Started</span>
              <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
          <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-white/15 grid grid-cols-3 gap-2 sm:gap-4 md:gap-6 xl:gap-8 animate-[fade-up_0.8s_0.55s_ease-out_both]">
            {[["200+", "Projects Delivered"], ["98%", "Client Satisfaction"], ["98", "Lighthouse Score"]].map(([n, l]) => (
              <div key={l} className="text-center lg:text-left">
                <div className="font-display text-fluid-h3 text-white leading-tight">{n}</div>
                <div className="text-[9px] sm:text-[10px] md:text-xs text-white/60 tracking-wider mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — floating web-development.jpeg with surrounding floating tiles */}
        <div className="relative flex items-center justify-center py-6 sm:py-8 animate-[fade-up_0.9s_0.3s_ease-out_both]">
          <div aria-hidden className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-64 sm:w-72 md:w-80 h-64 sm:h-72 md:h-80 bg-yellow-300/25 rounded-full blur-3xl animate-pulse" />
          </div>

          <div className="relative w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl animate-float-y">

            {/* Main floating image — replaces the previous desktop-frame mockup */}
            <img
              src="/images/web-development.jpeg"
              alt="Web development dashboard and analytics"
              className="relative z-10 w-full h-auto rounded-2xl shadow-2xl shadow-violet-900/40 border border-white/20 object-cover" loading="lazy" decoding="async"/>

            {/* Floating tiles — responsive positioning, scale down on mobile */}
            <div aria-hidden className="absolute z-20 -top-3 sm:-top-5 -left-2 sm:-left-6 bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl p-2 sm:p-3 animate-[float-y_6s_ease-in-out_infinite] w-36 sm:w-44">
              <div className="flex items-center gap-2">
                <div className="text-[10px] sm:text-xs shrink-0">🔔</div>
                <div className="text-left min-w-0">
                  <div className="text-[9px] sm:text-[10px] font-semibold text-slate-800 truncate">New visitor</div>
                  <div className="text-[8px] sm:text-[9px] text-slate-500 truncate">Homepage · now</div>
                </div>
              </div>
            </div>

            <div aria-hidden className="absolute z-20 -bottom-3 sm:-bottom-5 -right-1 sm:-right-4 bg-yellow-300 rounded-xl shadow-2xl shadow-yellow-400/40 px-3 sm:px-4 py-2 sm:py-3 animate-[float-y_7s_ease-in-out_infinite_1s]">
              <div className="text-[9px] sm:text-[10px] font-bold text-slate-900 tracking-wider uppercase">Lighthouse</div>
              <div className="font-display text-lg sm:text-2xl text-slate-900 leading-none mt-0.5 sm:mt-1">98</div>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 animate-[fade-up_1s_1s_ease-out_both] z-10">
        <span className="text-[10px] text-white/60 uppercase tracking-widest">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-white/30 flex items-start justify-center p-1">
          <span className="w-1 h-2 bg-white/70 rounded-full animate-[scroll-dot_1.8s_ease-in-out_infinite]" />
        </div>
      </div>
    </section>
  );
};

const ProcessSection = () => {
  const steps = [
    ["01", "Strategy",    "Gather insights on client objectives and design preferences."],
    ["02", "Development", "Craft custom, responsive designs and build user-friendly websites."],
    ["03", "Testing",     "Perform rigorous functionality and optimization checks."],
    ["04", "Launch",      "Deploy the website and provide continuous support."],
  ];
  return (
    <section id="process" className={`relative ${pad} py-fluid-y bg-linear-to-br from-slate-950 via-violet-950 to-indigo-950 overflow-hidden`}>
      <div aria-hidden className="absolute top-0 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-violet-500/10 rounded-full blur-3xl" />
      <div aria-hidden className="absolute bottom-0 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-fuchsia-500/10 rounded-full blur-3xl" />
      <div className="relative z-10">
        <div className="text-center mb-10 sm:mb-14 md:mb-20">
          <p className="text-[10px] sm:text-xs tracking-widest uppercase text-yellow-300 mb-3">How we work</p>
          <h2 className="font-display text-fluid-h2 font-light text-white leading-tight">
            A Streamlined Approach to <em className="italic text-yellow-300">Digital Success</em>
          </h2>
          <p className="text-white/60 text-fluid-body max-w-xl mx-auto mt-4 sm:mt-5 leading-relaxed">
            From first conversation to launch and beyond — a transparent, disciplined path to a website that ships on time and keeps earning its keep.
          </p>
        </div>
        <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div aria-hidden className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-linear-to-r from-transparent via-yellow-300/30 to-transparent" />
          {steps.map(([n, title, desc], i) => (
            <div key={n} className="group relative text-center sm:text-left" style={{ animation: `fade-up 0.7s ${i * 0.12}s ease-out both` }}>
              <div className="relative mx-auto sm:mx-0 w-14 h-14 sm:w-16 sm:h-16 mb-4 sm:mb-6">
                <div className="absolute inset-0 bg-yellow-300 rounded-full blur-xl opacity-40 group-hover:opacity-70 transition-opacity duration-500" />
                <div className="relative w-full h-full bg-linear-to-br from-yellow-300 to-amber-400 rounded-full flex items-center justify-center text-slate-900 font-display text-lg sm:text-xl font-semibold shadow-lg shadow-yellow-500/20 transition-transform duration-300 group-hover:scale-110">{n}</div>
              </div>
              <h3 className="font-display text-fluid-h3 md:text-xl text-white mb-2 sm:mb-3">{title}</h3>
              <p className="text-xs sm:text-sm text-white/60 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ── Tech Stack Section (inserted above Features) ──────────────────────────
   EXACT same styling as the GoBooze case-study Tech Stack section: dark
   gradient, decorative blur orbs, amber section label, serif title, pill
   tags with coloured-dot indicators.

   Title contains "Features" per project requirement.
   Web-relevant stack: React, Next.js, Node.js, TypeScript, Tailwind CSS,
   PostgreSQL, REST APIs, Vercel.
*/
const TechStackSection = () => {
  const items = [
    { name: "React",        color: "#61DAFB" },
    { name: "Angular",        color: "#61DAFB" },
    { name: "Next.js",      color: "#FFFFFF" },
    { name: "Node.js",      color: "#68A063" },
    // { name: "TypeScript",   color: "#3178C6" },
    { name: "Tailwind CSS", color: "#06B6D4" },
    { name: "PostgreSQL",   color: "#336791" },
    { name: "REST APIs",    color: "#888888" },
    { name: ".Net",       color: "#FFFFFF" },
  ];

  return (
    <section className={`relative ${pad} py-fluid-y overflow-hidden bg-linear-to-r from-[#1a1208] via-[#1a1a1a] to-[#2a1a08]`}>
      {/* Decorative glows */}
      <div aria-hidden className="absolute -top-32 -right-20 w-72 h-72 bg-[#EF9F27]/10 rounded-full blur-3xl pointer-events-none" />
      <div aria-hidden className="absolute -bottom-24 -left-20 w-64 h-64 bg-[#BA7517]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Section eyebrow */}
        <div className="flex items-center gap-2.5 mb-3">
          <div className="h-0.5 w-8 rounded-full bg-linear-to-r from-[#EF9F27] to-[#FAEEDA]" />
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#EF9F27]">
            Technology Stack
          </p>
        </div>

        {/* Title (contains "Features" per requirement) */}
        <h2 className="font-display text-fluid-h2 font-normal mb-3 leading-[1.2] text-white max-w-3xl">
          The Technology Powering These Features
        </h2>
        <p className="text-fluid-body text-white/65 leading-relaxed max-w-2xl mb-6">
          A modern, type-safe, performance-first stack chosen for fast delivery, long-term maintainability, and SEO from day one.
        </p>

        {/* Stack pills */}
        <div className="flex flex-wrap gap-2.5 mt-2">
          {items.map((s) => (
            <div
              key={s.name}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-[13px] font-medium text-white/90 hover:bg-white/10 hover:scale-105 hover:border-white/30 transition-all duration-300 cursor-default"
            >
              <span
                className="w-1.75 h-1.75 rounded-full inline-block"
                style={{ backgroundColor: s.color, boxShadow: `0 0 8px ${s.color}80` }}
              />
              {s.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* Data — preserved verbatim from upload */
const logoBarItems = ["E-Commerce", "Healthcare", "Education", "Real Estate", "SaaS Startups"];
const problems = [
  ["🐢", "Slow loading times kill conversions before users see your content"],
  ["📱", "Broken mobile layouts drive away the majority of your traffic"],
  ["🎨", "Generic templates fail to reflect your unique brand identity"],
  ["🔍", "Poor SEO foundations leave you invisible to search engines"],
  ["⚙️", "Outdated tech stacks make every update painful and expensive"],
];
const solutions = [
  "Lightning-fast performance with modern build pipelines",
  "Mobile-first responsive design tested on every device",
  "Custom UI tailored to your brand — never copy-pasted",
  "SEO-optimised structure baked in from day one",
  "Modern stacks: React, Next.js, Node, headless CMS",
  "Continuous monitoring and maintenance after launch",
  "Conversion-focused user flows backed by data",
];
const features = [
  ["🎨", "Innovative Web Strategies", "Tailor-made web solutions that resonate with your brand identity and align with business objectives — never templated."],
  ["📱", "Adaptive Design Solutions", "Mobile-first websites that look stunning and load fast on every device, from phones to ultra-wide displays."],
  ["✨", "UX/UI Design", "Visually appealing, user-friendly interfaces designed for seamless interaction and higher engagement."],
  ["🚀", "SEO & Optimization", "Built-in SEO best practices and aggressive performance tuning so search engines and users both love your site."],
  ["🛠️", "Modern Tech Stack", "React, Next.js, Node, Tailwind, headless CMS — we pick the right tools for your project, not the trendiest."],
  ["🔧", "Post-Launch Support", "Continuous monitoring, security patches, content updates, and feature additions long after go-live."],
];
const mockupSidebar = [["⊞", "Dashboard", true], ["👤", "Users", false], ["📄", "Pages", false], ["🔍", "SEO", false], ["📊", "Analytics", false], ["⚡", "Performance", false], ["📝", "Activity Log", false]];
const mockupStats = [["PAGE VIEWS", "24.8K"], ["CONVERSIONS", "612"], ["BOUNCE RATE", "32%"], ["PAGE SPEED", "98"]];
const mockupRows = [["/landing", "8,412", "4.2%", "live"], ["/products", "5,128", "3.8%", "live"], ["/about", "2,310", "1.1%", "followup"]];
const testimonials = [
  ["Rajesh Nair", "Founder, Lumina Apparel — Bangalore", "We replaced our outdated Shopify clone with a custom site by CodeFacts. Conversion rate doubled within the first quarter."],
  ["Priya Venkatesh", "CMO, Bright Path Education — Chennai", "The team understood our audience deeply. The new site loads instantly and our admissions inquiries have grown month after month."],
  ["Suresh Patel", "Director, Pearl Realty — Hyderabad", "Our old site was a liability. CodeFacts delivered a fast, beautifully designed property listing platform that finally feels premium."],
];
const ads = [
  ["FOR FOUNDERS", "Get a Website That Sells", "We build conversion-focused custom websites tailored to your brand and audience — not another templated drag-and-drop build.", "Talk to CodeFacts →"],
  ["GO MOBILE-FIRST", "Beautiful on Every Device", "From smartphones to widescreen monitors, your site loads fast and looks perfect everywhere your customers find you.", "Request a Demo Build →"],
  ["RANK HIGHER, FASTER", "SEO Built In From Day One", "We bake SEO best practices into every site so you start ranking from launch — not after months of expensive fixes.", "Contact CodeFacts →"],
];
const footerLinks = [["Our Work", "#features"], ["Services", "#features"], ["Contact", "#contact"]];

export default function App() {
  return (
    <div className="font-sans w-full overflow-x-hidden">
      <main className="w-full">
        <HeroSection />
        <Reveal><LogoBar label="Industries we build for" items={logoBarItems} theme={themes.purple} /></Reveal>
        <Reveal><Problem eyebrow="The Problems We Solve" title="Most Websites Are Built the" titleEm="Wrong Way" description="Slow load times, broken mobile layouts, and templated designs cost real revenue every day. CodeFacts builds the websites your business actually deserves." problems={problems} solutionTitle="How CodeFacts Builds It Right" solutions={solutions} theme={themes.orange} /></Reveal>

        {/* ▼▼▼ Tech Stack section (inserted above Features per requirement) ▼▼▼ */}
        <Reveal><TechStackSection /></Reveal>
        {/* ▲▲▲ End Tech Stack section ▲▲▲ */}

        <Reveal><Features eyebrow="What We Deliver" title="Web Development Services" titleEm="Built Around You" items={features} theme={themes.yellow} /></Reveal>
        <ProcessSection />
        <Reveal><Mockup eyebrow="Live Platform Preview" title="Clean. Powerful." titleEm="Effortless." description="Every detail is crafted for the people who actually run your business — not generic software adapted for the web." url="yourbrand.com/admin/dashboard" brandName="CODEFACTS" sidebar={mockupSidebar} stats={mockupStats} tableHeaders={["Page", "Visits", "Conversion", "Status"]} tableRows={mockupRows} theme={themes.purple} /></Reveal>
        <Reveal><Testimonials eyebrow="What CodeFacts' Clients Say" title="Brands That Loved Their" titleEm="New Web Presence" items={testimonials} theme={themes.orange} /></Reveal>
        <Reveal><Ads eyebrow="We Build For You Too" title="Need a" titleEm="Custom Website That Actually Converts?" description="CodeFacts builds tailored web platforms for businesses that have outgrown templates. Here's what we can build for you." items={ads} theme={themes.yellow} /></Reveal>
      </main>
    </div>
  );
}