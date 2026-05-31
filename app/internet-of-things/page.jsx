"use client";

/**
 * Internet of Things — page at /internet-of-things
 *
 * Project conventions applied:
 *   • Strict JSX + Tailwind v4 only — no traditional CSS classes.
 *   • Inline <style> block with @keyframes REMOVED — the keyframes
 *     (fade-up, float-y, blob, gradient-shift, scroll-dot) are
 *     registered in app/globals.css inside the @theme block, so
 *     animate-* and animate-[name_…] arbitrary classes resolve
 *     against them globally.
 *   • useEffect-based document.title / meta-tag SEO hack REMOVED —
 *     replaced with a proper `metadata` export in
 *     app/internet-of-things/layout.jsx (Next.js App Router pattern).
 *   • `font-serif` → `font-display` so headings actually use
 *     DM Serif Display (registered as a project token via next/font).
 *   • Static `style={{ animation: "float-y 7s ..." }}` → `animate-float-y`
 *     class. Static `style={{ aspectRatio: "1536/1024" }}` →
 *     `aspect-[1536/1024]` Tailwind class. Inline `style` is kept
 *     ONLY where the value is runtime-computed (per-item animation
 *     delays, dynamic positioning).
 *   • Tech Stack section inserted above the Features section, using
 *     the EXACT GoBooze dark gradient design.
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
            CodeFacts · {" "} <span className="font-bold text-lg">Internet of Things</span>
          </div>
          <h1 className="mt-5 text-fluid-h1 font-display font-light text-white leading-[1.1] animate-[fade-up_0.7s_0.1s_ease-out_both]">
            Internet of Things{" "}
            <span className="relative inline-block italic font-medium text-yellow-300">
              (IoT) Solutions
              <svg className="absolute left-0 -bottom-2 w-full" viewBox="0 0 300 12" fill="none" aria-hidden>
                <path d="M2 8 Q 75 2, 150 6 T 298 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-yellow-300/70" />
              </svg>
            </span>
            <br />at CodeFacts
          </h1>
          <p className="mt-5 sm:mt-6 text-fluid-body text-white/80 leading-relaxed max-w-xl mx-auto lg:mx-0 animate-[fade-up_0.7s_0.25s_ease-out_both]">
            Empowering the Future, Today. 
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start animate-[fade-up_0.7s_0.4s_ease-out_both]">
            <a href="#contact" className="group relative inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 bg-yellow-300 text-slate-900 text-xs font-bold tracking-widest uppercase rounded-full overflow-hidden transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-yellow-400/50">
              <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="relative z-10">Build My IoT Platform</span>
              <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
          <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-white/15 grid grid-cols-3 gap-2 sm:gap-4 md:gap-6 xl:gap-8 animate-[fade-up_0.8s_0.55s_ease-out_both]">
            {[["10K+", "Sensors Connected"], ["99.9%", "Platform Uptime"], ["40%", "Downtime Reduced"]].map(([n, l]) => (
              <div key={l} className="text-center lg:text-left">
                <div className="font-display text-fluid-h3 text-white leading-tight">{n}</div>
                <div className="text-[9px] sm:text-[10px] md:text-xs text-white/60 tracking-wider mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — floating iot.jpeg image with surrounding floating tiles */}
        <div className="relative flex items-center justify-center py-6 sm:py-8 animate-[fade-up_0.9s_0.3s_ease-out_both]">
          <div aria-hidden className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-64 sm:w-72 md:w-80 h-64 sm:h-72 md:h-80 bg-yellow-300/25 rounded-full blur-3xl animate-pulse" />
          </div>

          {/* Wrapper — floats as a unit. No fixed aspect ratio now; the
              JPEG sets its own height. `animate-float-y` is the project's
              named animation utility (same gentle bob as before). */}
          <div className="relative w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl animate-float-y">

            {/* Main floating image — replaces the previous mobile-frame mockup */}
            <img
              src="/images/iot.jpeg"
              alt="IoT connected devices and sensors"
              className="relative z-10 w-full h-auto rounded-2xl shadow-2xl shadow-indigo-900/40 border border-white/20 object-cover" loading="lazy" decoding="async"/>

            {/* Tile — top-left — floats independently (faster bob) */}
            <div aria-hidden className="absolute z-20 -top-3 sm:-top-5 -left-2 sm:-left-6 bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl p-2 sm:p-3 animate-[float-y_6s_ease-in-out_infinite] w-36 sm:w-44">
              <div className="flex items-center gap-2">
                <div className="text-[10px] sm:text-xs shrink-0">🔔</div>
                <div className="text-left min-w-0">
                  <div className="text-[10px] font-semibold text-slate-800 truncate">New delivery</div>
                  <div className="text-[9px] text-slate-500 truncate">Koramangala · now</div>
                </div>
              </div>
            </div>

            {/* Tile — bottom-right — floats independently (slower bob, offset) */}
            <div aria-hidden className="absolute z-20 -bottom-3 sm:-bottom-5 -right-1 sm:-right-4 bg-yellow-300 rounded-xl shadow-2xl shadow-yellow-400/40 px-3 py-2 sm:py-2.5 animate-[float-y_7s_ease-in-out_infinite_1s]">
              <div className="text-[9px] font-bold text-slate-900 tracking-wider uppercase">On-Time</div>
              <div className="font-display text-lg sm:text-xl text-slate-900 leading-none mt-0.5">96%</div>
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

/* Process — 4 steps [FROM SOURCE] codefacts.com/mobdev.html */
const ProcessSection = () => {
  const steps = [
    ["01", "Conceptualization",        "Understand objectives, users, and the outcomes that matter most."],
    ["02", "Design & Development",     "Craft engaging interfaces and build robust, scalable mobile applications."],
    ["03", "Testing & QA",              "Rigorous testing across devices, networks, and edge cases before launch."],
    ["04", "Deployment & Support",     "Launch on App Store and Play Store, then provide ongoing updates and support."],
  ];
  return (
    <section id="process" className={`relative ${pad} py-fluid-y bg-linear-to-br from-slate-950 via-violet-950 to-indigo-950 overflow-hidden`}>
      <div aria-hidden className="absolute top-0 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-violet-500/10 rounded-full blur-3xl" />
      <div aria-hidden className="absolute bottom-0 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-fuchsia-500/10 rounded-full blur-3xl" />
      <div className="relative z-10">
        <div className="text-center mb-10 sm:mb-14 md:mb-20">
          <p className="text-[10px] sm:text-xs tracking-widest uppercase text-yellow-300 mb-3">Instant setup</p>
          <h2 className="font-display text-fluid-h2 font-light text-white leading-tight">
            A Simple &amp; <em className="italic text-yellow-300">Effortless Process</em>
          </h2>
          <p className="text-white/60 text-fluid-body max-w-xl mx-auto mt-4 sm:mt-5 leading-relaxed">
            From first concept to App Store launch and beyond — a transparent path to a mobile app that ships on time and keeps earning its keep.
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

/* FAQ — 6 items [FROM SOURCE] verbatim */
const FAQSection = () => {
  const faqs = [
    ["What platforms can CodeFacts develop mobile apps for?", "CodeFacts specializes in developing apps for both iOS and Android platforms, ensuring a wide reach for your app."],
    ["Do you provide ongoing support and maintenance after the app is launched?", "Yes, we offer ongoing support, updates, and maintenance services to ensure your app remains current and responsive to user feedback."],
    ["How can I ensure the security of my mobile app and user data?", "CodeFacts prioritizes app security, implementing data encryption, secure authentication, and compliance with data protection regulations to protect user data."],
    ["Can my existing business systems be integrated with the mobile app you develop?", "Absolutely! CodeFacts specializes in seamless system integration to ensure your app works harmoniously with your current digital infrastructure."],
    ["What sets CodeFacts' mobile development apart from others?", "CodeFacts combines innovation, advanced technology integration, and a commitment to user experience, ensuring your app stands out and delivers a superior mobile experience."],
    ["How long does it take to build a mobile app?", "The timeline varies depending on the complexity of the app and its features. Simple apps may take a few months, while more complex ones can take six months or longer."],
  ];
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <section className={`${pad} py-fluid-y bg-white`}>
      <Reveal>
        <div className="text-center mb-6 sm:mb-10">
          <p className="text-[10px] sm:text-xs tracking-widest uppercase text-violet-600 mb-3">Frequently asked</p>
          <h2 className="font-display text-fluid-h2 font-light text-slate-800 leading-tight">
            Everything you might <em className="italic text-violet-700">want to know</em>
          </h2>
        </div>
      </Reveal>
      <div className="max-w-3xl mx-auto">
        {faqs.map(([q, a], i) => {
          const open = openIndex === i;
          return (
            <Reveal key={q} delay={i * 70}>
              <div className={`border-b border-slate-200 last:border-0 transition-colors duration-200 ${open ? "bg-violet-50/40" : "hover:bg-slate-50/70"}`}>
                <button type="button" onClick={() => setOpenIndex(open ? -1 : i)} className="w-full flex items-start justify-between gap-3 sm:gap-4 py-4 sm:py-6 text-left cursor-pointer" aria-expanded={open}>
                  <span className="font-display text-fluid-body text-slate-800 leading-snug pr-2">{q}</span>
                  <span className={`shrink-0 flex items-center justify-center text-sm font-bold transition-all duration-300 ${open ? "text-slate-900 rotate-45" : "text-violet-700"}`} aria-hidden>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-400 ease-out ${open ? "max-h-96 opacity-100 pb-4 sm:pb-5 md:pb-6" : "max-h-0 opacity-0"}`}>
                  <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed max-w-2xl">{a}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
        <Reveal delay={200}>
          <div className="mt-8 sm:mt-10 md:mt-12 p-5 sm:p-6 md:p-8 bg-linear-to-br from-violet-600 to-indigo-600 rounded-2xl text-center">
            <h3 className="font-display text-fluid-h3 text-white mb-2">Have more questions?</h3>
            <p className="text-white/80 text-xs sm:text-sm mb-4 sm:mb-5">Drop us a note and we'll get back to you soon.</p>
            <a href="#contact" className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-yellow-300 text-slate-900 text-xs font-bold tracking-widest uppercase rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl">
              Get in Touch <span>→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

/* ── Features Tab Section — "Unlocking Digital Potential" ──────────────────
   Mirrors the tabbed features section on codefacts.com/IOT.html:
   eyebrow "Features", headline "Unlocking Digital Potential", subtitle line,
   and three tabs: Connectivity | Data Collection and Analysis | Automation and Control.
   Uses the project's yellow/amber accent + dark-to-white gradient styling.
*/
const FeaturesTabSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      label: "Connectivity",
      body: "At its core, IoT is about connecting devices over the internet, allowing them to talk to us, to applications, and to each other. The wide-ranging connectivity is what makes new business models possible and can streamline business processes. This connectivity is not limited to traditional devices like computers and smartphones but extends to a wide array of devices such as sensors, vehicles, machinery, and home appliances.",
      image: "/images/widget-12.png",
    },
    {
      label: "Data Collection and Analysis",
      body: "IoT devices collect data from the environment through sensors and act upon it through actuators based on analytical insights. This data can be incredibly varied, from simple temperature monitoring to complex video analytics. Advanced analytics can be applied to this data to extract meaningful patterns, make predictions, and inform decision-making. This feature enables significant efficiency improvements, economic benefits, and reduced human exertions.",
      image: "/images/widget-8.png",
    },
    {
      label: "Automation and Control",
      body: "Through the data collected and analyzed, IoT facilitates a vast degree of automation and control. Tasks that once required human intervention can now be automated through smart devices. This automation can range from simple tasks like controlling your home lights via a smartphone to complex industrial processes. Automation not only increases convenience but also improves efficiency and safety, often resulting in cost savings and reduced risk of errors.",
      image: "/images/widget-11.png",
    },
  ];

  return (
    <section className={`relative ${pad} py-fluid-y overflow-hidden bg-white`}>
      {/* Subtle background grid texture */}
      <div aria-hidden className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{ backgroundImage: "radial-gradient(circle, #1e293b 1px, transparent 1px)", backgroundSize: "28px 28px" }} />

      <div className="relative max-w-6xl mx-auto">
        {/* Eyebrow */}
        <Reveal>
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-[10px] sm:text-xs tracking-widest uppercase text-yellow-500 font-semibold mb-3">Features</p>
            <h2 className="font-display text-fluid-h2 font-light text-slate-800 leading-tight">
              Unlocking <em className="italic text-yellow-500">Digital Potential</em>
            </h2>
            <p className="mt-3 text-fluid-body text-slate-500 max-w-xl mx-auto leading-relaxed">
              Connectivity, Data Intelligence, and Automation in IoT
            </p>
          </div>
        </Reveal>

        {/* Tab bar */}
        <Reveal delay={80}>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12">
            {tabs.map((t, i) => (
              <button
                key={t.label}
                type="button"
                onClick={() => setActiveTab(i)}
                className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 border
                  ${activeTab === i
                    ? "bg-yellow-400 text-slate-900 border-yellow-400 shadow-md shadow-yellow-300/40"
                    : "bg-white text-slate-600 border-slate-200 hover:border-yellow-300 hover:text-yellow-600"
                  }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Tab content */}
        <Reveal delay={120}>
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            {/* Text */}
            <div>
              <h3 className="font-display text-fluid-h3 text-slate-800 mb-4">{tabs[activeTab].label}</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{tabs[activeTab].body}</p>
            </div>

            {/* Image */}
            <div className="relative flex items-center justify-center">
              <div className="relative w-full max-w-md">
                {/* Glow behind image */}
                <div aria-hidden className="absolute inset-0 bg-yellow-300/20 rounded-3xl blur-2xl scale-95 pointer-events-none" />
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-100 bg-slate-50">
                  <img
                    key={tabs[activeTab].image}
                    src={tabs[activeTab].image}
                    alt={tabs[activeTab].label}
                    className="w-full h-auto object-contain p-4 transition-opacity duration-300"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

/* ── Tech Stack Section (inserted above Features) ──────────────────────────
   EXACT same styling as the GoBooze case-study Tech Stack section:
   dark gradient background, decorative blur orbs, amber section label,
   serif title, and pill-shaped tech tags with coloured-dot indicators.

   Title contains "Features" per project requirement.
   IoT-relevant tech list: Arduino, Raspberry Pi, MQTT, AWS IoT Core,
   Node.js, Python, LoRaWAN, Edge Computing.
*/
const TechStackSection = () => {
  const items = [
    { name: "Arduino",        color: "#00979D" },
    { name: "Raspberry Pi",   color: "#A22846" },
    { name: "MQTT",           color: "#660066" },
    { name: "AWS IoT Core",   color: "#FF9900" },
    { name: "Node.js",        color: "#68A063" },
    { name: "Python",         color: "#3776AB" },
    { name: "LoRaWAN",        color: "#00A2E8" },
    { name: "Edge Computing", color: "#888888" },
  ];

  return (
    <section className={`relative ${pad} py-fluid-y overflow-hidden bg-linear-to-r from-[#1a1208] via-[#1a1a1a] to-[#2a1a08]`}>
      {/* Decorative glows */}
      <div aria-hidden className="absolute -top-32 -right-20 w-72 h-72 bg-[#EF9F27]/10 rounded-full blur-3xl pointer-events-none" />
      <div aria-hidden className="absolute -bottom-24 -left-20 w-64 h-64 bg-[#BA7517]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        Section eyebrow
        <div className="flex items-center gap-2.5 mb-3">
          <div className="h-0.5 w-8 rounded-full bg-linear-to-r from-[#EF9F27] to-[#FAEEDA]" />
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#EF9F27]">
            Technology Stack
          </p>
        </div>

        Title (contains "Features" per requirement)
        <h2 className="font-display text-fluid-h2 font-normal mb-3 leading-[1.2] text-white max-w-3xl">
          The Technology Powering These Features
        </h2>
        <p className="text-fluid-body text-white/65 leading-relaxed max-w-2xl mb-6">
          Hardware-aware platforms, real-time data pipelines, and cloud services chosen for reliability at the edge.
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
const logoBarItems = ["Delivery & Logistics", "Field Services", "On-Demand Platforms", "Healthcare Apps", "E-Commerce"];
const problems = [
  ["📋", "Paper route sheets get lost and slow down drivers every shift"],
  ["📞", "Dispatch-driver calls clog the line instead of routing through the app"],
  ["🗺️", "No real-time location means supervisors can't answer ETA questions"],
  ["📊", "Daily delivery stats take hours to compile from scattered sources"],
  ["⏳", "Proof of delivery via photos + signatures still done manually on paper"],
];
const solutions = [
  "Live route and task feed pushed to each driver's phone in real time",
  "In-app dispatcher chat replaces phone calls and keeps history",
  "GPS tracking with ETAs visible to dispatch and customers",
  "One-tap proof of delivery with photo, signature, and timestamp",
  "Offline mode so drivers keep working even in weak signal zones",
  "Automated daily delivery reports sent to supervisors by 8pm",
  "Role-based access for drivers, dispatchers, supervisors and admins",
];
const features = [
  ["🎨", "Revolutionizing Industry Standards", "CodeFacts pioneers in the IoT industry by utilizing state-of-the-art applications, harnessing machine learning, sophisticated analytics, and instant data to evolve operations into intelligent, automated processes."],
  ["📱", "Seamless Integration of Physical and Digital Realms", "Our expertise establishing connected ecosystems for enhanced living and industry efficiency. This strategy improves human experiences and Efficiency"],
  ["⚡", "Tailored IOT Solutions", "CodeFacts designs tailor-made IoT solutions for various sectors like healthcare, manufacturing, and retail. Our flexible and scalable architectures meet specific industry needs and adapt to future changes"],
];
const mockupSidebar = [["⊞", "Dashboard", true], ["🚚", "Routes", false], ["📦", "Orders", false], ["👥", "Drivers", false], ["🗺️", "Live Map", false], ["📊", "Reports", false], ["⚙️", "Settings", false]];
const mockupStats = [["ACTIVE DRIVERS", "25"], ["DELIVERIES TODAY", "55"], ["AVG DELIVERY TIME", "1 hr"], ["ON-TIME RATE", "96%"]];
const mockupRows = [
  ["Order #DL-1842", "Koramangala", "Alex M.", "confirmed"],
  ["Order #DL-1847", "Indira Nagar", "Priya S.", "pending"],
  ["Order #DL-1851", "BTM Layout", "Ramesh K.", "followup"],
];
const testimonials = [
  ["Harish Rao", "Operations Head, QuickShip Logistics — Bangalore", "FleetPilot replaced three separate tools we used to run our fleet. Our drivers onboarded in a single shift — the UX is that obvious. Supervisor hours saved per week: at least ten."],
  ["Meera Iyer", "Founder, FreshRoute Deliveries — Chennai", "CodeFacts built us an app our drivers actually want to use. Offline mode was a dealbreaker for our hill routes, and they handled it properly. On-time rate went from 78% to 96% in two months."],
  ["Rajiv Bhandari", "Fleet Manager, CityCourier — Hyderabad", "The proof-of-delivery flow alone paid back the build. No more customer disputes about missed deliveries — photo, signature, timestamp, done. Dispatch side is just as clean."],
];
const ads = [
  ["FOR LOGISTICS TEAMS", "Build a Driver App Like FleetPilot", "We build full-stack delivery and dispatch mobile apps with live routing, offline mode, and proof of delivery — just like we did for FleetPilot.", "Talk to CodeFacts →"],
  ["CROSS-PLATFORM FROM DAY 1", "One App, iOS and Android — Native Feel", "CodeFacts builds with the same native performance across both platforms, so your customers get the full experience regardless of their device.", "Request a Demo Build →"],
  ["SEAMLESS INTEGRATION", "Plug Into Your Existing Stack", "Maps APIs, payment gateways, CRM, ERP, SMS providers — we connect your new mobile app to the tools you already rely on, without the duplicate-entry mess.", "Contact CodeFacts →"],
];
const footerLinks = [["Our Work", "#features"], ["Services", "#features"], ["Contact", "#contact"]];

export default function App() {
  return (
    <div className="font-sans w-full overflow-x-hidden">
      <main className="w-full">
        <HeroSection />
        <Reveal><LogoBar label="CodeFacts builds for" items={logoBarItems} theme={themes.purple} /></Reveal>
        <Reveal><Problem eyebrow="The Problem We Solved" title="FleetPilot Was Running the Fleet the" titleEm="Manual Way" description="Every lost route sheet, missed phone call, or misplaced proof of delivery was time, trust, and money walking out the door. CodeFacts stepped in to fix it." problems={problems} solutionTitle="How CodeFacts Built the Solution" solutions={solutions} theme={themes.orange} /></Reveal>

        {/* ▼▼▼ Tech Stack section (inserted above Features per requirement) ▼▼▼ */}
        {/* <Reveal><TechStackSection /></Reveal> */}
        {/* ▲▲▲ End Tech Stack section ▲▲▲ */}

        <Reveal><Features eyebrow="" title="CodeFacts Trailblazing" titleEm="Approach in IoT Innovation" items={features} theme={themes.yellow} /></Reveal>
        <FeaturesTabSection />
        <ProcessSection />
        <Reveal><Mockup eyebrow="Live Platform Preview" title="Smart. Fast." titleEm="Effortless." description="Every screen is designed for drivers and dispatchers — not generic mobile apps retrofitted for logistics." url="fleetpilot.app/dashboard" brandName="FLEETPILOT" sidebar={mockupSidebar} stats={mockupStats} tableHeaders={["Order", "Location", "Driver", "Status"]} tableRows={mockupRows} theme={themes.purple} /></Reveal>
        <Reveal><Testimonials eyebrow="What FleetPilot's Clients Say" title="Fleets That Loved the" titleEm="App We Built" items={testimonials} theme={themes.orange} /></Reveal>
        <Reveal><Ads eyebrow="We Do This For Your Fleet Too" title="Need a" titleEm="Custom Mobile App Like FleetPilot?" description="CodeFacts specialises in building mobile apps for logistics, field services, and on-demand platforms. Here's what we can create for you." items={ads} theme={themes.yellow} /></Reveal>
        <FAQSection />
      </main>
    </div>
  );
}