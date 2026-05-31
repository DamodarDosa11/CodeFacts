"use client";

/**
 * UI/UX Design — page at /ui-ux-design
 *
 * Project conventions applied:
 *   • Strict JSX + Tailwind v4 only — no traditional CSS classes,
 *     no inline <style> blocks, no descendant selectors.
 *   • Inline <style>{`@keyframes …`}</style> block REMOVED — keyframes
 *     live in app/globals.css inside @theme.
 *   • useEffect document.title / meta-tag SEO hack REMOVED — replaced
 *     with `metadata` export in app/ui-ux-design/layout.jsx.
 *   • `font-serif` → `font-display` (DM Serif Display via next/font).
 *   • Static `style={{ animation: "float-y …" }}` → `animate-float-y`.
 *     Static `style={{ aspectRatio: "1536 / 1024" }}` →
 *     `aspect-[1536/1024]`. Inline `style` retained ONLY for
 *     runtime-computed values (per-step animation delays) and for
 *     the calibrated Figma-canvas cutout percentages on the desktop
 *     frame.
 *   • ProcessSection's inline `style={{ background: "linear-gradient(...)" }}`
 *     and `style={{ backgroundImage: "radial-gradient(...)", backgroundSize }}`
 *     → Tailwind arbitrary-value classes
 *     (`bg-[linear-gradient(...)]`, `bg-[radial-gradient(...)]`,
 *     `bg-[length:32px_32px]`).
 *   • Tech Stack section inserted above Features section ("Design
 *     Services That Move People") using EXACT GoBooze dark gradient.
 *     Title contains "Features". UI/UX-relevant tech: Figma · Adobe
 *     XD · Sketch · Framer · Adobe Illustrator · Adobe Photoshop ·
 *     Principle · Webflow.
 *   • All original copy preserved verbatim.
 */

import { useEffect, useState, useRef } from "react";
import { themes } from "@/components/themes/themes";
import Features from "@/components/Features";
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

/* ═══ HERO ═══
   Deep indigo + teal + emerald gradient. NO pink, NO rose, NO fuchsia, NO magenta.
   Desktop frame with Figma-style design canvas inside (teal/emerald/indigo swatches, not pink). */
const HeroSection = () => {
  return (
    <section className={`relative ${pad} pt-fluid-hero-pt pb-fluid-hero-pb overflow-hidden bg-linear-to-br from-indigo-700 via-teal-700 to-emerald-700 animate-gradient-shift bg-size-[200%_200%]`}>
      <div aria-hidden className="absolute -top-24 -left-16 w-88 sm:w-md h-88 sm:h-112 bg-teal-400/35 rounded-full blur-3xl animate-[blob_22s_ease-in-out_infinite]" />
      <div aria-hidden className="absolute top-1/2 -right-32 w-104 sm:w-lg h-104 sm:h-128 bg-emerald-400/30 rounded-full blur-3xl animate-[blob_26s_ease-in-out_infinite_reverse]" />
      <div aria-hidden className="absolute bottom-0 left-1/3 w-64 sm:w-80 h-64 sm:h-80 bg-amber-300/25 rounded-full blur-3xl animate-[blob_30s_ease-in-out_infinite]" />

      <div className="relative z-10 grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-14 items-center">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-[10px] sm:text-xs uppercase tracking-widest text-white animate-[fade-up_0.6s_ease-out_both]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-75 animate-ping" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-300" />
            </span>
            CodeFacts · {" "} <span className="text-lg font-bold">UI/UX Design</span>
          </div>
          {/* H1 [FROM SOURCE] verbatim */}
          <h1 className="mt-5 text-fluid-h1 font-display font-light text-white leading-[1.1] animate-[fade-up_0.7s_0.1s_ease-out_both]">
            Elevate User Experiences with{" "}
            <span className="relative inline-block italic font-medium text-amber-300">
              Intuitive Design
              <svg className="absolute left-0 -bottom-2 w-full" viewBox="0 0 300 12" fill="none" aria-hidden>
                <path d="M2 8 Q 75 2, 150 6 T 298 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-amber-300/70" />
              </svg>
            </span>
          </h1>
          {/* Description [FROM SOURCE] verbatim */}
          <p className="mt-5 sm:mt-6 text-fluid-body text-white/85 leading-relaxed max-w-xl mx-auto lg:mx-0 animate-[fade-up_0.7s_0.25s_ease-out_both]">
            CodeFacts excels in UI/UX design, crafting visually appealing and intuitive digital experiences that engage users and drive business success.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start animate-[fade-up_0.7s_0.4s_ease-out_both]">
            {/* CTA [FROM SOURCE]: "Get Started" */}
            <a href="#contact" className="group relative inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 bg-amber-300 text-slate-900 text-xs font-bold tracking-widest uppercase rounded-full overflow-hidden transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-amber-400/50">
              <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="relative z-10">Get Started</span>
              <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
          <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-white/15 grid grid-cols-3 gap-2 sm:gap-4 md:gap-6 xl:gap-8 animate-[fade-up_0.8s_0.55s_ease-out_both]">
            {[["User-First", "Design Philosophy"], ["WCAG AA", "Accessibility"], ["End-to-End", "Research to Launch"]].map(([n, l]) => (
              <div key={l} className="text-center lg:text-left">
                <div className="font-display text-fluid-h3 text-white leading-tight">{n}</div>
                <div className="text-[9px] sm:text-[10px] md:text-xs text-white/60 tracking-wider mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — floating ui-ux.jpeg with surrounding floating tiles */}
        <div className="relative flex items-center justify-center py-6 sm:py-8 animate-[fade-up_0.9s_0.3s_ease-out_both]">
          <div aria-hidden className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-64 sm:w-72 md:w-80 h-64 sm:h-72 md:h-80 bg-amber-300/25 rounded-full blur-3xl animate-pulse" />
          </div>

          <div className="relative w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl animate-float-y">

            {/* Main floating image — replaces the previous Figma canvas mockup */}
            <img
              src="/images/ui-ux.jpeg"
              alt="UI/UX design canvas and prototypes"
              className="relative z-10 w-full h-auto rounded-2xl shadow-2xl shadow-teal-900/40 border border-white/20 object-cover" loading="lazy" decoding="async"/>

            {/* Floating tile — palette */}
            <div aria-hidden className="absolute z-20 -top-3 sm:-top-5 -left-2 sm:-left-6 bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl p-2 sm:p-3 animate-[float-y_6s_ease-in-out_infinite] w-36 sm:w-44">
              <div className="text-[8px] sm:text-[9px] font-bold text-slate-600 tracking-wider uppercase mb-1.5 sm:mb-2">Brand Palette</div>
              <div className="flex gap-1 sm:gap-1.5">
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-indigo-500 shadow-sm ring-2 ring-white" />
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-teal-500 shadow-sm ring-2 ring-white" />
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-500 shadow-sm ring-2 ring-white" />
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-amber-400 shadow-sm ring-2 ring-white" />
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-slate-800 shadow-sm ring-2 ring-white" />
              </div>
            </div>

            <div aria-hidden className="absolute z-20 -bottom-3 sm:-bottom-5 -right-1 sm:-right-4 bg-amber-300 rounded-xl shadow-2xl shadow-amber-400/40 px-3 sm:px-4 py-2 sm:py-3 animate-[float-y_7s_ease-in-out_infinite_1s]">
              <div className="text-[9px] sm:text-[10px] font-bold text-slate-900 tracking-wider uppercase">Design Score</div>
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

/* PROCESS [FROM SOURCE] — "Transforming Ideas into Engaging Experiences"
   Background gradient and dot-grid pattern moved from inline `style`
   into Tailwind arbitrary-value classes. */
const ProcessSection = () => {
  const steps = [
    ["01", "Research & Understand", "We deeply understand your audience and goals through research."],
    ["02", "Design & Craft",         "Our designers create visually appealing and user-centric interfaces."],
    ["03", "Optimize & Improve",     "Rigorous testing and iterative improvements ensure an exceptional user experience."],
  ];
  return (
    <section
      id="process"
      className={`relative ${pad} py-fluid-y overflow-hidden bg-[linear-gradient(135deg,#0f172a_0%,#042f2e_40%,#0c4a6e_100%)]`}
    >
      <div aria-hidden className="absolute top-0 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-teal-500/15 rounded-full blur-3xl animate-blob" />
      <div aria-hidden className="absolute bottom-0 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-emerald-500/15 rounded-full blur-3xl animate-[blob_30s_ease-in-out_infinite_reverse]" />
      <div aria-hidden className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-size-[32px_32px]" />
      <div className="relative z-10">
        <div className="text-center mb-10 sm:mb-14 md:mb-20">
          <p className="text-[10px] sm:text-xs tracking-widest uppercase text-amber-300 mb-3">Our Process</p>
          <h2 className="font-display text-fluid-h2 font-light text-white leading-tight">
            Transforming Ideas into{" "}
            <em className="italic text-amber-300">Engaging Experiences</em>
          </h2>
          <p className="text-white/60 text-fluid-body max-w-xl mx-auto mt-4 sm:mt-5 leading-relaxed">
            From first research conversation to polished, tested interface — a transparent path to designs that look beautiful and work beautifully.
          </p>
        </div>
        <div className="relative grid sm:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
          <div aria-hidden className="hidden sm:block absolute top-8 left-[16.66%] right-[16.66%] h-px bg-linear-to-r from-transparent via-amber-300/30 to-transparent" />
          {steps.map(([n, title, desc], i) => (
            <div key={n} className="group relative text-center sm:text-left" style={{ animation: `fade-up 0.7s ${i * 0.12}s ease-out both` }}>
              <div className="relative mx-auto sm:mx-0 w-14 h-14 sm:w-16 sm:h-16 mb-4 sm:mb-6">
                <div className="absolute inset-0 bg-amber-300 rounded-full blur-xl opacity-40 group-hover:opacity-70 transition-opacity duration-500" />
                <div className="relative w-full h-full bg-linear-to-br from-amber-300 to-amber-400 rounded-full flex items-center justify-center text-slate-900 font-display text-lg sm:text-xl font-semibold shadow-lg shadow-amber-500/20 transition-transform duration-300 group-hover:scale-110">{n}</div>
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

/* FAQ [FROM SOURCE] verbatim — 3 unique questions */
const FAQSection = () => {
  const faqs = [
    [
      "How does good UI/UX design benefit my business?",
      "Good UI/UX design enhances user satisfaction by improving the usability, accessibility, and pleasure provided in the interaction with your product. This leads to higher user engagement, increased customer loyalty, and ultimately drives business growth through improved conversion rates and customer retention.",
    ],
    [
      "What is your process for developing a UI/UX design?",
      "Our process begins with understanding your business goals and user needs. We conduct research, create personas, and map user journeys. Then we move to wireframing and prototyping, followed by usability testing. We iterate based on feedback, ensuring the final design is both visually appealing and functionally seamless.",
    ],
    [
      "Can you redesign the UI/UX of my existing product?",
      "Absolutely! We specialize in revamping existing interfaces to improve user experience. Our team will conduct an in-depth analysis of your current product, identify areas for improvement, and redesign it to enhance usability, accessibility, and engagement while aligning with your brand identity.",
    ],
  ];
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <section className={`${pad} py-fluid-y bg-white`}>
      <Reveal>
        <div className="text-center mb-6 sm:mb-10">
          <p className="text-[10px] sm:text-xs tracking-widest uppercase text-teal-600 mb-3">Frequently asked</p>
          <h2 className="font-display text-fluid-h2 font-light text-slate-800 leading-tight">
            Everything you might <em className="italic text-teal-700">want to know</em>
          </h2>
        </div>
      </Reveal>
      <div className="max-w-3xl mx-auto">
        {faqs.map(([q, a], i) => {
          const open = openIndex === i;
          return (
            <Reveal key={q} delay={i * 70}>
              <div className={`border-b border-slate-200 last:border-0 transition-colors duration-200 ${open ? "bg-teal-50/40" : "hover:bg-slate-50/70"}`}>
                <button type="button" onClick={() => setOpenIndex(open ? -1 : i)} className="w-full flex items-start justify-between gap-3 sm:gap-4 py-4 sm:py-6 text-left cursor-pointer" aria-expanded={open}>
                  <span className="font-display text-fluid-body text-slate-800 leading-snug pr-2">{q}</span>
                  <span className={`shrink-0 flex items-center justify-center text-sm font-bold transition-all duration-300 ${open ? "text-slate-900 rotate-45" : "text-teal-700"}`} aria-hidden>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-400 ease-out ${open ? "max-h-96 opacity-100 pb-4 sm:pb-5 md:pb-6" : "max-h-0 opacity-0"}`}>
                  <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed max-w-2xl">{a}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
        <Reveal delay={200}>
          <div className="mt-8 sm:mt-10 md:mt-12 p-5 sm:p-6 md:p-8 bg-linear-to-br from-indigo-600 via-teal-600 to-emerald-600 rounded-2xl text-center">
            <h3 className="font-display text-fluid-h3 text-white mb-2">Have more questions?</h3>
            <p className="text-white/90 text-xs sm:text-sm mb-4 sm:mb-5">Drop us a note and we'll get back to you soon.</p>
            <a href="#contact" className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-amber-300 text-slate-900 text-xs font-bold tracking-widest uppercase rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl">
              Get in Touch <span>→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

/* ── Tech Stack Section (inserted above "Design Services" Features) ─────────
   EXACT same styling as the GoBooze case-study Tech Stack section: dark
   gradient, decorative blur orbs, amber section label, serif title, pill
   tags with coloured-dot indicators.

   Title contains "Features" per project requirement.
   UI/UX-relevant stack: Figma, Adobe XD, Sketch, Framer, Adobe Illustrator,
   Adobe Photoshop, Principle, Webflow.
*/
const TechStackSection = () => {
  const items = [
    { name: "Figma",             color: "#F24E1E" },
    { name: "React",             color: "#F24E1E" },
    { name: "React Native",             color: "#F24E1E" },
    { name: "Angular",             color: "#F24E1E" },
    { name: "Next.js",             color: "#F24E1E" },
    { name: "Node.js",             color: "#F24E1E" },
    { name: ".Net",             color: "#F24E1E" },
    // { name: "Adobe XD",          color: "#FF61F6" },
    // { name: "Sketch",            color: "#F7B500" },
    // { name: "Framer",            color: "#0055FF" },
    // { name: "Adobe Illustrator", color: "#FF9A00" },
    // { name: "Adobe Photoshop",   color: "#31A8FF" },
    // { name: "Principle",         color: "#963CB6" },
    // { name: "Webflow",           color: "#4353FF" },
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
          Industry-standard design and prototyping tools we use to take ideas from sketch through high-fidelity prototypes to production-ready handoff.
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

/* 6 features [FROM SOURCE] verbatim */
const features = [
  ["🔍", "User Research and Analysis",         "In-depth user research to understand your target audience, their behaviors, needs, and preferences, ensuring designs are user-centric."],
  ["✏️", "Wireframing and Prototyping",        "Creation of wireframes and interactive prototypes to visualize the user journey, test concepts, and refine designs before development."],
  ["🎨", "Visual Design",                       "Crafting visually appealing interfaces, including color schemes, typography, and imagery, to create a memorable and cohesive user experience."],
  ["🧪", "Usability Testing",                   "Rigorous testing to identify usability issues, gather user feedback, and make iterative improvements to enhance the overall user experience."],
  ["♿", "Accessibility Design",                "Ensuring that designs meet accessibility standards to make digital products inclusive and usable by all, regardless of disabilities."],
  ["🏆", "UI/UX Consultation & Optimization",   "Expert guidance and recommendations to optimize existing interfaces or improve UX design strategies for better user engagement and satisfaction."],
];
const footerLinks = [["Our Work", "#features"], ["Services", "#features"], ["Contact", "#contact"]];

export default function App() {
  return (
    <div className="font-sans w-full overflow-x-hidden">
      <main className="w-full">
        <HeroSection />

        {/* ▼▼▼ Tech Stack section (inserted above "Design Services" Features) ▼▼▼ */}
        <Reveal><TechStackSection /></Reveal>
        {/* ▲▲▲ End Tech Stack section ▲▲▲ */}

        <Reveal><Features eyebrow="We Are Provide Best Service For Your Business" title="Design Services" titleEm="That Move People" items={features} theme={themes.teal} /></Reveal>
        <ProcessSection />
        <FAQSection />
      </main>
    </div>
  );
}