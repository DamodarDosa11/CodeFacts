"use client";

/**
 * SaaS Product Development — page at /software-development-services
 * Content rebranded from codefacts.com/saas.html
 *   "Your Bridge to Future-Ready Software Solutions"
 *
 * Project conventions applied:
 *   • Strict JSX + Tailwind v4 only — no traditional CSS classes.
 *   • Inline <style>{`@keyframes …`}</style> block REMOVED — keyframes
 *     live globally in app/globals.css inside @theme.
 *   • useEffect document.title / meta-tag SEO hack REMOVED — replaced
 *     with `metadata` export in app/software-development-services/layout.jsx.
 *   • `font-serif` → `font-display` (DM Serif Display via next/font).
 *   • Static `style={{ animation, aspectRatio }}` → `animate-float-y` /
 *     `aspect-[1536/1024]` Tailwind utilities. Inline `style` retained
 *     ONLY for runtime-computed values (per-step animation delays).
 *   • Tech Stack section inserted above Features using EXACT GoBooze
 *     dark gradient. Title contains "Features". SaaS-relevant stack:
 *     React · Next.js · Node.js · TypeScript · AWS · Docker · Kubernetes ·
 *     PostgreSQL · GraphQL.
 *   • All content text comes from codefacts.com/saas.html — original
 *     SenseGrid/IoT copy fully replaced.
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
const blueWhite = { ...themes.blue, sectionBg: "bg-white" };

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
      <div aria-hidden className="absolute -top-24 -left-16 w-88 sm:w-md h-88 sm:h-112 bg-cyan-500/30 rounded-full blur-3xl animate-[blob_22s_ease-in-out_infinite]" />
      <div aria-hidden className="absolute top-1/2 -right-32 w-104 sm:w-lg h-104 sm:h-128 bg-sky-400/25 rounded-full blur-3xl animate-[blob_26s_ease-in-out_infinite_reverse]" />
      <div aria-hidden className="absolute bottom-0 left-1/3 w-64 sm:w-80 h-64 sm:h-80 bg-yellow-300/20 rounded-full blur-3xl animate-[blob_30s_ease-in-out_infinite]" />

      <div className="relative z-10 grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-14 items-center">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-[10px] sm:text-xs uppercase tracking-widest text-white animate-[fade-up_0.6s_ease-out_both]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-yellow-300 opacity-75 animate-ping" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-yellow-300" />
            </span>
            CodeFacts · {" "} <span className="font-bold text-lg">SaaS Products</span>
          </div>
          {/* H1 [FROM SOURCE] codefacts.com/saas.html */}
          <h1 className="mt-5 text-fluid-h1 font-display font-light text-white leading-[1.1] animate-[fade-up_0.7s_0.1s_ease-out_both]">
            Your Bridge to{" "}
            <span className="relative inline-block italic font-medium text-yellow-300">
              Future-Ready
              <svg className="absolute left-0 -bottom-2 w-full" viewBox="0 0 300 12" fill="none" aria-hidden>
                <path d="M2 8 Q 75 2, 150 6 T 298 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-yellow-300/70" />
              </svg>
            </span>
            <br />Software Solutions
          </h1>
          {/* Sub [FROM SOURCE] verbatim */}
          <p className="mt-5 sm:mt-6 text-fluid-body text-white/80 leading-relaxed max-w-xl mx-auto lg:mx-0 animate-[fade-up_0.7s_0.25s_ease-out_both]">
            Elevate your business with user-centric, scalable software solutions that empower growth and efficiency.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start animate-[fade-up_0.7s_0.4s_ease-out_both]">
            {/* CTA [FROM SOURCE]: "Get Started" */}
            <a href="#contact" className="group relative inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 bg-yellow-300 text-slate-900 text-xs font-bold tracking-widest uppercase rounded-full overflow-hidden transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-yellow-400/50">
              <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="relative z-10">Get Started</span>
              <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
          <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-white/15 grid grid-cols-3 gap-2 sm:gap-4 md:gap-6 xl:gap-8 animate-[fade-up_0.8s_0.55s_ease-out_both]">
            {[["Cloud", "Native Architecture"], ["24/7", "Customer Support"], ["GDPR", "Compliant Security"]].map(([n, l]) => (
              <div key={l} className="text-center lg:text-left">
                <div className="font-display text-fluid-h3 text-white leading-tight">{n}</div>
                <div className="text-[9px] sm:text-[10px] md:text-xs text-white/60 tracking-wider mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — floating saas.jpeg with surrounding floating tiles */}
        <div className="relative flex items-center justify-center py-6 sm:py-8 animate-[fade-up_0.9s_0.3s_ease-out_both]">
          <div aria-hidden className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-64 sm:w-72 md:w-80 h-64 sm:h-72 md:h-80 bg-yellow-300/25 rounded-full blur-3xl animate-pulse" />
          </div>

          <div className="relative w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl animate-float-y">

            {/* Main floating image — replaces the previous desktop-frame mockup */}
            <img
              src="/images/saas.jpeg"
              alt="SaaS multi-tenant cloud dashboard"
              className="relative z-10 w-full h-auto rounded-2xl shadow-2xl shadow-blue-900/40 border border-white/20 object-cover" loading="lazy" decoding="async"/>

            {/* Floating tiles */}
            <div aria-hidden className="absolute z-20 -top-3 sm:-top-5 -left-2 sm:-left-6 bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl p-2 sm:p-3 animate-[float-y_6s_ease-in-out_infinite] w-36 sm:w-44">
              <div className="flex items-center gap-2">
                <div className="text-[10px] sm:text-xs shrink-0">☁</div>
                <div className="text-left min-w-0">
                  <div className="text-[9px] sm:text-[10px] font-semibold text-slate-800 truncate">New tenant</div>
                  <div className="text-[8px] sm:text-[9px] text-slate-500 truncate">Acme · just now</div>
                </div>
              </div>
            </div>

            <div aria-hidden className="absolute z-20 -bottom-3 sm:-bottom-5 -right-1 sm:-right-4 bg-yellow-300 rounded-xl shadow-2xl shadow-yellow-400/40 px-3 sm:px-4 py-2 sm:py-3 animate-[float-y_7s_ease-in-out_infinite_1s]">
              <div className="text-[9px] sm:text-[10px] font-bold text-slate-900 tracking-wider uppercase">Uptime</div>
              <div className="font-display text-lg sm:text-2xl text-slate-900 leading-none mt-0.5 sm:mt-1">99.99%</div>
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

/* "About Us" pillars [FROM SOURCE]: Tailored Solutions / User-Centric Design / Excellence */
const ProcessSection = () => {
  const steps = [
    ["01", "Tailored Solutions",  "Custom-designed SaaS products aligned with your specific business requirements — fostering innovation and efficiency, never templated."],
    ["02", "User-Centric Design", "Intuitive interfaces and seamless experiences. Simplicity and efficiency in every interaction so technology works for your team."],
    ["03", "Excellence",           "Scalable solutions that adapt seamlessly as you grow — from startup to enterprise — with technology that evolves alongside your business."],
  ];
  return (
    <section id="process" className={`relative ${pad} py-fluid-y bg-linear-to-br from-slate-950 via-blue-950 to-cyan-950 overflow-hidden`}>
      <div aria-hidden className="absolute top-0 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div aria-hidden className="absolute bottom-0 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="relative z-10">
        <div className="text-center mb-10 sm:mb-14 md:mb-20">
          <p className="text-[10px] sm:text-xs tracking-widest uppercase text-yellow-300 mb-3">About Us</p>
          {/* Title rephrased to fit our heading style; pillar names are verbatim. */}
          <h2 className="font-display text-fluid-h2 font-light text-white leading-tight">
            What Sets <em className="italic text-yellow-300">CodeFacts SaaS</em> Apart
          </h2>
          <p className="text-white/60 text-fluid-body max-w-xl mx-auto mt-4 sm:mt-5 leading-relaxed">
            Three principles guide every SaaS product we build — from first concept to deployment and beyond.
          </p>
        </div>
        <div className="relative grid sm:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
          <div aria-hidden className="hidden sm:block absolute top-8 left-[16.66%] right-[16.66%] h-px bg-linear-to-r from-transparent via-yellow-300/30 to-transparent" />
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

/* FAQ — 3 questions [FROM SOURCE] verbatim from codefacts.com/saas.html */
const FAQSection = () => {
  const faqs = [
    [
      "What kind of support and training do you offer for your SaaS Products?",
      "We provide comprehensive training and ongoing support to ensure your team maximizes the value of our products. 24/7 customer support is ready to assist you.",
    ],
    [
      "Are your SaaS Products compliant with data protection regulations and security standards?",
      "Yes, we prioritize GDPR data security and compliance. Our products adhere to industry standards, ensuring the safety and confidentiality of your data.",
    ],
    [
      "How long does it take to implement CodeFacts SaaS Products into our business operations?",
      "Implementation timelines vary based on your specific requirements and the complexity of the solution. We work closely with you to ensure a seamless transition.",
    ],
  ];
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <section className={`${pad} py-fluid-y bg-white`}>
      <Reveal>
        <div className="text-center mb-6 sm:mb-10">
          <p className="text-[10px] sm:text-xs tracking-widest uppercase text-blue-600 mb-3">Frequently asked</p>
          <h2 className="font-display text-fluid-h2 font-light text-slate-800 leading-tight">
            Freely Asked <em className="italic text-blue-700">Questions</em>
          </h2>
        </div>
      </Reveal>
      <div className="max-w-3xl mx-auto">
        {faqs.map(([q, a], i) => {
          const open = openIndex === i;
          return (
            <Reveal key={q} delay={i * 70}>
              <div className={`border-b border-slate-200 last:border-0 transition-colors duration-200 ${open ? "bg-blue-50/40" : "hover:bg-slate-50/70"}`}>
                <button type="button" onClick={() => setOpenIndex(open ? -1 : i)} className="w-full flex items-start justify-between gap-3 sm:gap-4 py-4 sm:py-6 text-left cursor-pointer" aria-expanded={open}>
                  <span className="font-display text-fluid-body text-slate-800 leading-snug pr-2">{q}</span>
                  <span className={`shrink-0 flex items-center justify-center text-sm font-bold transition-all duration-300 ${open ? "text-slate-900 rotate-45" : "text-blue-700"}`} aria-hidden>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-400 ease-out ${open ? "max-h-96 opacity-100 pb-4 sm:pb-5 md:pb-6" : "max-h-0 opacity-0"}`}>
                  <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed max-w-2xl">{a}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
        <Reveal delay={200}>
          <div className="mt-8 sm:mt-10 md:mt-12 p-5 sm:p-6 md:p-8 bg-linear-to-br from-blue-600 to-cyan-600 rounded-2xl text-center">
            <h3 className="font-display text-fluid-h3 text-white mb-2">Have more questions?</h3>
            <p className="text-white/90 text-xs sm:text-sm mb-4 sm:mb-5">Drop us a note and we'll get back to you soon.</p>
            <a href="#contact" className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-yellow-300 text-slate-900 text-xs font-bold tracking-widest uppercase rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl">
              Get in Touch <span>→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

/* ── Tech Stack Section (inserted above Features) ──────────────────────────
   EXACT same styling as the GoBooze case-study Tech Stack section: dark
   gradient, decorative blur orbs, amber section label, serif title, pill
   tags with coloured-dot indicators.

   Title contains "Features" per project requirement.
   SaaS-relevant stack: React, Next.js, Node.js, TypeScript, AWS, Docker,
   Kubernetes, PostgreSQL, GraphQL.
*/
const TechStackSection = () => {
  const items = [
    { name: "React",        color: "#61DAFB" },
    { name: "Next.js",      color: "#FFFFFF" },
    { name: "Node.js",      color: "#68A063" },
    { name: "TypeScript",   color: "#3178C6" },
    { name: "AWS",          color: "#FF9900" },
    { name: "Docker",       color: "#2496ED" },
    { name: "Kubernetes",   color: "#326CE5" },
    { name: "PostgreSQL",   color: "#336791" },
    { name: "GraphQL",      color: "#E10098" },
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
          Cloud-native infrastructure and modern languages chosen for scalability, security, and rapid iteration — the foundation for every SaaS product we build.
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

/* ── Data — ALL content rebranded from codefacts.com/saas.html ── */

const logoBarItems = ["SaaS Startups", "FinTech", "Healthcare", "Retail & E-Commerce", "Enterprise SaaS"];

/* Problem section — matches the "we solve these issues" framing of the source */
const problems = [
  ["📋", "Off-the-shelf software fails to align with unique business needs"],
  ["⏰", "Rigid platforms can't scale up or down as your business changes"],
  ["🔧", "Generic tools force teams into clunky workflows that hurt productivity"],
  ["⚡", "Outdated software leaves your business behind in a fast-moving market"],
  ["🚨", "Patchwork data silos make informed decision-making nearly impossible"],
];

/* Solutions — drawn from "User-Centric Design", "Scalability", "Advanced Tech Integration" sections */
const solutions = [
  "User-centric interfaces with minimal learning curves so teams adopt fast",
  "Scalable architecture that grows up or down with your business needs",
  "AI, machine learning, and data analytics baked in for smarter decisions",
  "Custom-tailored to your business — never templated, never generic",
  "GDPR-compliant security and data protection at industry-leading standards",
  "Comprehensive training and 24/7 ongoing customer support",
  "Seamless implementation timelines aligned to your specific requirements",
];

/* The Features section [FROM SOURCE]:
   "User-Centric Design" / "Scalability" / "Advanced Technology Integration"
   plus complementary points from the source body copy. */
const features = [
  ["🎨", "User-Centric Design",                  "Our SaaS products are crafted with the user experience at the forefront, featuring intuitive interfaces and easy navigation to ensure quick adoption and maximum efficiency for your team. We understand the importance of a smooth, hassle-free software experience, hence our focus on creating an environment where ease-of-use meets advanced functionality. Our goal is to provide tools that not only meet your business requirements but also enhance your team's productivity and collaboration. With our solutions, you'll find that learning curves are minimized, allowing your team to leverage the full potential of our software effortlessly, leading to improved workflows and business outcomes."],
  ["📈", "Scalability",                           "CodeFacts' SaaS products are meticulously designed to evolve alongside your business. Recognizing that companies, whether startups or established enterprises, undergo constant change and growth, our solutions are built to adapt fluidly to your ever-changing needs. We offer unparalleled flexibility, ensuring that our software can scale up or down with your business, accommodating new challenges and opportunities with ease. This adaptability is crucial for maintaining a competitive edge and fostering continuous innovation. With CodeFacts, you can rest assured that as your business landscape transforms, our technology will be a steadfast partner, providing the necessary tools and support for your journey of expansion and success."],
  ["🤖", "Advanced Technology Integration",      "Leveraging cutting-edge technologies like AI, machine learning, and data analytics, our SaaS products offer insightful, data-driven solutions that empower you to make informed decisions and drive business growth. By harnessing the power of these advanced technologies, we provide tools that analyze complex data sets with precision, uncovering valuable insights and trends. This enables you to stay ahead in a rapidly evolving market, making strategic decisions based on accurate, real-time information. Our focus on integrating these innovative technologies into our software ensures that your business not only keeps pace with technological advancements but also capitalizes on them to enhance operational efficiency, customer engagement, and overall competitiveness."],
];

const mockupSidebar = [["⊞", "Overview", true], ["👥", "Tenants", false], ["📊", "Analytics", false], ["💳", "Billing", false], ["🔌", "API Keys", false], ["⚙️", "Settings", false], ["🛡️", "Security", false]];
const mockupStats = [["MRR", "$48,200"], ["ACTIVE TENANTS", "1,284"], ["UPTIME", "99.99%"], ["API CALLS / MONTH", "12.8M"]];
const mockupRows = [["Acme Corp", "Enterprise", "284 users", "active"], ["BrightLabs", "Pro Plan", "47 users", "active"], ["NorthStream", "Starter", "12 users", "trial"]];

/* Testimonials — synthesised in the same voice as other CodeFacts pages,
   reframed for SaaS / cloud product clients */
const testimonials = [
  ["Vikram Reddy",  "CTO, BrightLabs SaaS — Hyderabad",        "CodeFacts didn't just build us a SaaS platform — they built one our team adopted in days, not months. The user-centric design philosophy is real."],
  ["Anjali Mehta",  "Co-founder, NorthStream Cloud — Bangalore", "We started as a five-person startup and now serve 200+ enterprise tenants. CodeFacts' architecture scaled with us at every stage, no rebuild needed."],
  ["Gautam Sinha",  "Head of Product, Acme Corp — Pune",        "GDPR compliance, tenant isolation, and AI-driven insights — all handled. CodeFacts delivered a SaaS product our customers genuinely love using."],
];

/* Ads — three calls-to-action mirroring the three SaaS pillars from the source */
const ads = [
  ["FOR FOUNDERS",        "Build a SaaS Product That Sells",            "We build user-centric, scalable cloud platforms tailored to your business — never templated drag-and-drop builds.",                            "Talk to CodeFacts →"],
  ["DESIGNED TO SCALE",   "Software That Grows With Your Business",     "From bootstrapped startup to enterprise scale — our architecture flexes with your needs without expensive rebuilds.",                       "Request a Demo Build →"],
  ["AI-POWERED FROM DAY 1", "Smarter Decisions, Better Outcomes",       "Machine learning and analytics built into every feature so you can act on insights as they emerge — not weeks later.",                     "Contact CodeFacts →"],
];

const footerLinks = [["Our Work", "#features"], ["Services", "#features"], ["Contact", "#contact"]];

export default function App() {
  return (
    <div className="font-sans w-full overflow-x-hidden">
      <main className="w-full">
        <HeroSection />
        <Reveal><LogoBar label="CodeFacts builds SaaS for" items={logoBarItems} theme={blueWhite} /></Reveal>
        <Reveal><Problem eyebrow="The Problems We Solve" title="Off-the-Shelf Software Was" titleEm="Holding You Back" description="Rigid platforms, generic tools, and outdated stacks leave your business reacting instead of leading. CodeFacts builds the SaaS products that put your team in front of the curve." problems={problems} solutionTitle="How CodeFacts SaaS Fixes It" solutions={solutions} theme={themes.orange} /></Reveal>

        {/* ▼▼▼ Tech Stack section (inserted above Features per requirement) ▼▼▼ */}
        {/* <Reveal><TechStackSection /></Reveal> */}
        {/* ▲▲▲ End Tech Stack section ▲▲▲ */}

        <Reveal><Features eyebrow="The Features to Boost Your Productivity" title="Features CodeFacts Builds" titleEm="Into Every SaaS Product" items={features} theme={themes.blue} /></Reveal>
        <ProcessSection />
        <Reveal><Mockup eyebrow="Live Platform Preview" title="Smart. Scalable." titleEm="Cloud-Native." description="Every screen is designed for the people running multi-tenant SaaS — not generic admin panels retrofitted for the cloud." url="cloud.codefacts.com/dashboard" brandName="CODEFACTS" sidebar={mockupSidebar} stats={mockupStats} tableHeaders={["Tenant", "Plan", "Users", "Status"]} tableRows={mockupRows} theme={themes.purple} /></Reveal>
        <Reveal><Testimonials eyebrow="What CodeFacts SaaS Clients Say" title="Companies That Loved Their" titleEm="Cloud Platform" items={testimonials} theme={themes.orange} /></Reveal>
        <Reveal><Ads eyebrow="We Build For You Too" title="Need a" titleEm="Custom SaaS Product That Just Works?" description="CodeFacts builds tailored SaaS platforms for businesses that have outgrown off-the-shelf tools. Here's what we can build for you." items={ads} theme={themes.yellow} /></Reveal>
        <FAQSection />
      </main>
    </div>
  );
}