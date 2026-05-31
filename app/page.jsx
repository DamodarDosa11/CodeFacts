"use client";
import Image from "next/image";
import Hero from "@/components/HeroSection";
import OfferingsSection from "@/components/OfferingsSection";
import Scroll from "@/components/Scroll";
import { useRouter } from "next/navigation";
import React, { useEffect, useState, useRef } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { themes } from "@/components/themes/themes";

const pagePad = "px-fluid-x";

// Content inner max-width wrapper — used inside sections that need capping at 1440px
const innerWrap = "max-w-screen-2xl mx-auto";

const sectionThemes = {
  whyUs: themes.purple,
  services: themes.blue,
  projects: themes.yellow,
  keyFacts: themes.orange,
  cta: themes.purple,
  industriesIntro: themes.blue,
  healthcare: themes.purple,
  finance: themes.blue,
  other: themes.yellow,
};

const Reveal = ({ children, delay = 0, className = "" }) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fallback = setTimeout(() => setInView(true), 1500);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
          clearTimeout(fallback);
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimeout(fallback);
    };
  }, []);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  );
};

const SectionTag = ({
  children,
  theme = themes.purple,
  dark = false,
  accentColor = "bg-yellow-300",
}) => (
  <span
    className={
      dark
        ? `inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-3 sm:px-4 py-1 sm:py-1.5 text-[10px] sm:text-[11px] tracking-[1.5px] sm:tracking-[2px] uppercase text-white rounded-full mb-3 sm:mb-4 w-fit`
        : `inline-flex items-center gap-2 ${theme.background} border ${theme.border} px-3 sm:px-4 py-1 sm:py-1.5 text-[10px] sm:text-[11px] tracking-[1.5px] sm:tracking-[2px] uppercase ${theme.text} rounded-full mb-3 sm:mb-4 w-fit`
    }
  >
    <span className="relative flex h-1.5 w-1.5">
      <span
        className={`absolute inline-flex h-full w-full rounded-full ${dark ? accentColor : `bg-linear-to-r ${theme.primary}`} opacity-75 animate-ping`}
      />
      <span
        className={`relative inline-flex h-1.5 w-1.5 rounded-full ${dark ? accentColor : `bg-linear-to-r ${theme.primary}`}`}
      />
    </span>
    {children}
  </span>
);

const IndustryCard = ({ card, theme = themes.purple }) => (
  <div
    className={`relative flex flex-col items-center justify-center gap-2 sm:gap-3 p-3 sm:p-5 md:p-6 border ${theme.border} bg-white group cursor-pointer overflow-hidden rounded-xl ${theme.borderHover} hover:${theme.backgroundLight} transition-all duration-300 shadow-sm hover:shadow-md`}
  >
    <div
      className={`absolute inset-0 bg-linear-to-br ${theme.light} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
    />
    <div
      className={`absolute top-2 right-2 sm:top-3 sm:right-3 text-slate-300 group-hover:${theme.text} transition-all duration-300 group-hover:rotate-45 z-10`}
    >
      <FiArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-4.5 md:h-4.5" />
    </div>
    <Image
      src={card.pic}
      alt={card.name}
      width={72}
      height={72}
      className="relative z-10 h-10 w-10 sm:h-14 sm:w-14 md:h-16 md:w-16 lg:h-18 lg:w-18 group-hover:scale-110 transition-transform duration-300"/>
    <h3 className="relative z-10 text-[11px] sm:text-xs md:text-sm lg:text-[15px] text-slate-500 text-center font-medium group-hover:text-slate-800 transition-colors duration-300 leading-snug">
      {card.name}
    </h3>
    <span
      className={`absolute bottom-0 left-0 h-0.75 bg-linear-to-r ${theme.primary} w-0 group-hover:w-full transition-all duration-300 rounded-b-xl`}
    />
  </div>
);

const Page = () => {
  const router = useRouter();

  // ─── Hero animation state ──────────────────────────────────────────
  const heroRef  = useRef(null);
  const [hMouse,  setHMouse]  = useState({ x: 0, y: 0 });   // mouse parallax (-1 → 1)
  const [hScroll, setHScroll] = useState(0);                  // scroll progress (0 → 1)

  const values = [
    { value: "6", name: "Years of expertise" },
    { value: "50+", name: "IT professionals" },
    { value: "30+", name: "Success stories" },
    { value: "5+", name: "Industries covered" },
  ];

  const healthcards = [
    { name: "Healthcare providers", pic: "/images/healthcare-providers.svg" },
    {
      name: "Medical devices & diagnostics",
      pic: "/images/medical-device-diagnostics.svg",
    },
    { name: "Medical Laboratories", pic: "/images/medical-labs.svg" },
    { name: "Biotech & Pharma", pic: "/images/biotech-pharma.svg" },
    { name: "Healthcare payers", pic: "/images/healthcare-payers.svg" },
  ];

  const financecards = [
    { name: "Banking", pic: "/images/bank.svg" },
    { name: "Insurance", pic: "/images/insurance-blue.svg" },
    { name: "Lending", pic: "/images/loan.svg" },
    { name: "Investment", pic: "/images/investment-blue.svg" },
    { name: "Payments", pic: "/images/payment-blue.svg" },
  ];

  const othercards = [
    { name: "Real estate", pic: "/images/real-estate-yellow.svg" },
    {
      name: "Engineering & Construction",
      pic: "/images/construction-green.svg",
    },
    { name: "Retail", pic: "/images/retail-red.svg" },
    { name: "Manufacturing", pic: "/images/manufacturing-blue.svg" },
    {
      name: "Logistics & Transportation",
      pic: "/images/transportation-green.svg",
    },
    { name: "Oil and Gas", pic: "/images/oil-and-gas-red.svg" },
    { name: "Energy & Utilities", pic: "/images/energy-yellow.svg" },
    {
      name: "Professional Services",
      pic: "/images/professional-services-blue.svg",
    },
    { name: "Telecoms", pic: "/images/telecom_green.svg" },
    { name: "Travel", pic: "/images/travel-yellow.svg" },
  ];

  useEffect(() => {
    document.title = "CodeFacts | Software Development Company";
  }, []);

  // ─── SCROLL animation: rAF-throttled, tracks hero exit progress ───
  useEffect(() => {
    let raf;
    const tick = () => {
      if (!heroRef.current) return;
      const r = heroRef.current.getBoundingClientRect();
      const h = heroRef.current.offsetHeight || 1;
      setHScroll(Math.max(0, Math.min(1, -r.top / h)));
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  // ─── MOUSE animation: cursor position relative to hero centre ─────
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const move  = (e) => {
      const r = el.getBoundingClientRect();
      setHMouse({
        x: (e.clientX - r.left  - r.width  / 2) / r.width,
        y: (e.clientY - r.top   - r.height / 2) / r.height,
      });
    };
    const leave = () => setHMouse({ x: 0, y: 0 });
    el.addEventListener("mousemove",  move,  { passive: true });
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove",  move);
      el.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <>
      {/*
        cf-* keyframes are now defined in globals.css — see globals-css-additions.css.
        No inline <style> block needed; all animations use Tailwind's
        animate-[name_duration_delay_easing_fill-mode] arbitrary-value syntax.
        Multi-animation elements (notif tile, uptime tile, scroll caret) keep a
        minimal inline `style` only for the `animation` property since Tailwind
        cannot express multiple comma-separated animations in a single utility.
      */}

      <div className="overflow-x-hidden bg-slate-100 min-h-screen font-sans">

        {/* ═══════════════════════════════════════════════════════════════
            HERO SECTION
            Layer A : animated ambient background (responsive orbs)
            Layer B : <Hero /> with landing entrance
            Layer C : decorative tiles (lg+ only, parallax)
            Layer D : scroll indicator (md+ only)
        ═══════════════════════════════════════════════════════════════ */}
        <section
          ref={heroRef}
          className={`${pagePad} relative overflow-hidden`}
        >

          {/* ── Layer A: Ambient animated background ──────────────────────
               Three radial-gradient orbs. All sizes are now responsive via
               Tailwind breakpoints so the hero looks great on every screen.
               CSS ambient drift loops stay on the INNER div; scroll parallax
               stays on the OUTER div — no transform conflict.              */}
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none select-none overflow-hidden"
          >
            {/* Base gradient canvas — fades in on load via Tailwind arbitrary animation */}
            <div
              className="absolute inset-0 animate-[cf-bg-reveal_1.2s_0.05s_ease-out_both]"
              style={{
                background: "linear-gradient(148deg,#f4f3ff 0%,#eef2ff 42%,#f0fdf9 100%)",
              }}
            />

            {/* Orb 1 — violet/indigo — scrolls slowest (nearest feel)
                 Responsive: tiny on mobile → full-size on xl+             */}
            <div
              className="absolute -top-16 sm:-top-20 md:-top-24 lg:-top-28 left-1/4"
              style={{
                transform: `translateY(${-hScroll * 22}px)`,
                willChange: "transform",
              }}
            >
              <div
                className="
                  w-40 h-40
                  sm:w-64 sm:h-64
                  md:w-80 md:h-80
                  lg:w-105 lg:h-105
                  xl:w-135 xl:h-135
                  rounded-full opacity-50
                  animate-[cf-orb-1_26s_ease-in-out_infinite]
                "
                style={{
                  background: "radial-gradient(circle,rgba(139,92,246,.19) 0%,transparent 68%)",
                }}
              />
            </div>

            {/* Orb 2 — sky/blue — medium scroll speed */}
            <div
              className="absolute top-1/2 -right-12 sm:-right-16 md:-right-20 lg:-right-24"
              style={{
                transform: `translateY(${-hScroll * 38}px)`,
                willChange: "transform",
              }}
            >
              <div
                className="
                  w-28 h-28
                  sm:w-48 sm:h-48
                  md:w-64 md:h-64
                  lg:w-80 lg:h-80
                  xl:w-100 xl:h-100
                  rounded-full opacity-40
                  animate-[cf-orb-2_19s_ease-in-out_infinite_3s]
                "
                style={{
                  background: "radial-gradient(circle,rgba(56,130,246,.15) 0%,transparent 68%)",
                }}
              />
            </div>

            {/* Orb 3 — rose/pink — fastest scroll (smallest, furthest back) */}
            <div
              className="absolute -bottom-8 sm:-bottom-12 md:-bottom-16 left-4"
              style={{
                transform: `translateY(${-hScroll * 55}px)`,
                willChange: "transform",
              }}
            >
              <div
                className="
                  w-20 h-20
                  sm:w-36 sm:h-36
                  md:w-48 md:h-48
                  lg:w-64 lg:h-64
                  xl:w-75 xl:h-75
                  rounded-full opacity-35
                  animate-[cf-orb-3_33s_ease-in-out_infinite_7s]
                "
                style={{
                  background: "radial-gradient(circle,rgba(236,72,153,.10) 0%,transparent 68%)",
                }}
              />
            </div>

            {/* Dot grid overlay */}
            <div
              className="absolute inset-0 opacity-45"
              style={{
                backgroundImage: "radial-gradient(circle,rgba(100,116,139,.15) 1px,transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />
          </div>

          {/* ── Layer B: <Hero /> with LANDING entrance animation ─────────
               One-shot: opacity 0→1, translateY 30→0, blur 7→0.          */}
          <div className="animate-[cf-hero-rise_0.9s_0.08s_cubic-bezier(0.22,1,0.36,1)_both]">
            <Hero />
          </div>

          {/* ── Layer C: Decorative tiles ─────────────────────────────────
               Hidden below lg — they'd overlap content on small screens.
               Each tile has THREE nested divs:
                 1. Parallax outer  — inline style: SCROLL + MOUSE transform
                 2. Animate inner   — compound CSS animation (inline style):
                                      entrance + ambient float
                 3. Visual card     — Tailwind hover: utilities
          ──────────────────────────────────────────────────────────── */}

          {/* Notification tile */}
          <div
            aria-hidden
            className="hidden lg:block absolute z-20 lg:top-14 lg:right-8 xl:right-12"
            style={{
              transform: `translate(${hMouse.x * -18}px, ${hMouse.y * -12 + hScroll * -44}px)`,
              transition: "transform 0.28s ease-out",
              willChange: "transform",
            }}
          >
            {/* Compound animation: entrance spring from right → ambient float A */}
            <div
              style={{
                animation:
                  "cf-notif-enter 0.72s 0.68s cubic-bezier(0.34,1.56,0.64,1) both," +
                  "cf-float-a     5.5s  1.40s ease-in-out infinite",
              }}
            >
              <div
                className="
                  bg-white/88 backdrop-blur-xl rounded-2xl
                  border border-white/60
                  shadow-xl shadow-slate-900/8
                  p-3 w-44 xl:w-48
                  cursor-default
                  transition-all duration-300 ease-out
                  hover:scale-[1.05] hover:-translate-y-1.5
                  hover:bg-white/97
                  hover:shadow-2xl hover:shadow-violet-500/18
                  hover:border-violet-200/50
                "
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-xl flex items-center justify-center text-xs shrink-0 shadow-md transition-transform duration-300"
                    style={{
                      background: "linear-gradient(135deg,#7c3aed,#d946ef)",
                      boxShadow: "0 3px 12px rgba(124,58,237,.32)",
                    }}
                  >
                    ✨
                  </div>
                  <div className="text-left min-w-0">
                    <div className="text-[10px] font-semibold text-slate-800 truncate">
                      New project
                    </div>
                    <div className="text-[9px] text-slate-500 truncate">
                      VenueTech · now
                    </div>
                  </div>
                  <span className="ml-auto w-2 h-2 rounded-full bg-emerald-400 shrink-0 animate-pulse" />
                </div>
              </div>
            </div>
          </div>

          {/* Uptime tile */}
          <div
            aria-hidden
            className="hidden lg:block absolute z-20 lg:bottom-24 lg:left-[46%]"
            style={{
              transform: `translate(${hMouse.x * 14}px, ${hMouse.y * 9 + hScroll * -24}px)`,
              transition: "transform 0.28s ease-out",
              willChange: "transform",
            }}
          >
            {/* Compound animation: entrance spring from below → ambient float B */}
            <div
              style={{
                animation:
                  "cf-uptime-enter 0.72s 0.90s cubic-bezier(0.34,1.56,0.64,1) both," +
                  "cf-float-b      7.8s  1.62s ease-in-out infinite",
              }}
            >
              <div
                className="
                  bg-amber-300/95 backdrop-blur-xl rounded-2xl
                  border border-amber-200/75
                  shadow-xl shadow-amber-400/35
                  px-4 py-3
                  cursor-default
                  transition-all duration-300 ease-out
                  hover:scale-[1.05] hover:-translate-y-1.5
                  hover:shadow-2xl hover:shadow-amber-400/55
                  hover:bg-amber-300
                  hover:border-amber-300
                "
              >
                <div className="text-[10px] font-bold text-slate-900/70 tracking-wider uppercase">
                  Uptime
                </div>
                <div className="font-serif text-2xl text-slate-900 leading-none mt-1">
                  99.9%
                </div>
              </div>
            </div>
          </div>

          {/* ── Layer D: Scroll indicator ─────────────────────────────────
               Appears last (1.8s delay). Hidden on mobile.               */}
          <div
            className="absolute bottom-5 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5 z-10 select-none animate-[cf-scroll-appear_0.7s_1.8s_ease-out_both]"
          >
            <span className="text-[9px] text-slate-400/80 tracking-[2.5px] uppercase font-medium">
              Scroll
            </span>
            <div className="w-5 h-8 rounded-full border border-slate-300/50 bg-white/25 backdrop-blur-sm flex items-start justify-center pt-1.5">
              <div
                className="w-1 h-1.5 rounded-full bg-slate-400"
                style={{ animation: "cf-caret 1.7s ease-in-out infinite" }}
              />
            </div>
          </div>

        </section>

        {/* ═══ 2. WHY US (LIGHT — violet/fuchsia/rose) ═══ */}
        <Reveal>
          <section
            className={`relative ${pagePad} py-fluid-y mt-fluid-gap-lg sm:mt-fluid-gap-lg overflow-hidden`}
            style={{
              background:
                "linear-gradient(to bottom, #faf5ff 0%, #fdf4ff 50%, #fef3f2 100%)",
            }}
          >
            <div
              aria-hidden
              className="absolute -top-20 -right-20 w-120 sm:w-160 h-120 sm:h-160 bg-violet-300/50 rounded-full blur-3xl animate-[mesh_28s_ease-in-out_infinite]"
            />
            <div
              aria-hidden
              className="absolute top-1/3 -left-20 w-104 sm:w-xl h-104 sm:h-144 bg-fuchsia-300/40 rounded-full blur-3xl animate-[mesh_32s_ease-in-out_infinite_reverse]"
            />
            <div
              aria-hidden
              className="absolute bottom-0 right-1/3 w-80 sm:w-96 h-80 sm:h-96 bg-rose-300/30 rounded-full blur-3xl animate-blob"
            />

            <div className="relative z-10 max-w-6xl mx-auto">
              <div className="text-center mb-10 sm:mb-14">
                <SectionTag theme={sectionThemes.whyUs}>Why Us</SectionTag>
              </div>

              <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-6 sm:p-10 md:p-14 overflow-hidden border border-violet-200/60 shadow-2xl shadow-violet-500/15">
                <div
                  aria-hidden
                  className="absolute -top-24 -right-24 w-64 sm:w-80 h-64 sm:h-80 bg-linear-to-br from-violet-400 to-fuchsia-400 opacity-20 rounded-full blur-3xl animate-[blob_22s_ease-in-out_infinite]"
                />
                <div
                  aria-hidden
                  className="absolute -bottom-24 -left-10 w-72 sm:w-96 h-72 sm:h-96 bg-linear-to-br from-fuchsia-300 to-rose-300 opacity-20 rounded-full blur-3xl animate-[blob_26s_ease-in-out_infinite_reverse]"
                />

                <div className="relative z-10">
                  <h2 className="font-serif text-fluid-h2 font-light text-slate-800 mb-8 sm:mb-12 leading-tight text-center">
                    Why Businesses Choose{" "}
                    <span className="relative inline-block">
                      <em className="italic text-transparent bg-clip-text bg-linear-to-r from-violet-600 via-fuchsia-600 to-rose-500">
                        CodeFacts
                      </em>
                      <svg
                        className="absolute left-0 -bottom-1 w-full"
                        viewBox="0 0 300 12"
                        fill="none"
                        aria-hidden
                      >
                        <path
                          d="M2 8 Q 75 2, 150 6 T 298 4"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          className="text-fuchsia-400"
                        />
                      </svg>
                    </span>
                  </h2>

                  <ul className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
                    {[
                      {
                        icon: "🚀",
                        text: "State-of-the-art, customized software solutions crafted by our team of tech experts committed to your success.",
                        accent: "from-violet-100 to-fuchsia-100",
                        border: "border-violet-200",
                      },
                      {
                        icon: "🌐",
                        text: "Unparalleled quality and innovation, backed by transparent practices and world-class customer support.",
                        accent: "from-fuchsia-100 to-rose-100",
                        border: "border-fuchsia-200",
                      },
                      {
                        icon: "🎯",
                        text: "Cost-effective, ethical, and tailored strategies that transform your digital landscape and make your business goals a reality.",
                        accent: "from-rose-100 to-pink-100",
                        border: "border-rose-200",
                      },
                      {
                        icon: "🤝",
                        text: "After-sales excellence and a reliable partnership that goes well beyond project delivery.",
                        accent: "from-purple-100 to-violet-100",
                        border: "border-purple-200",
                      },
                      {
                        icon: "🔒",
                        text: "Customer-centric, innovation-driven approach with a quality commitment and transparent processes throughout.",
                        accent: "from-indigo-100 to-violet-100",
                        border: "border-indigo-200",
                      },
                    ].map((item, i) => (
                      <li
                        key={i}
                        className={`group relative flex items-start gap-3 rounded-2xl p-4 sm:p-5 hover:-translate-y-1 transition-all duration-300 overflow-hidden`}
                        style={{
                          animation: `fade-up 0.6s ${0.1 + i * 0.08}s ease-out both`,
                        }}
                      >
                        <div
                          aria-hidden
                          className={`absolute inset-0 bg-linear-to-br ${item.accent} opacity-0 group-hover:opacity-60 transition-opacity duration-500`}
                        />
                        <span className="relative text-fluid-h1 shrink-0 group-hover:scale-110 transition-transform duration-300">
                          {item.icon}
                        </span>
                        <span className="relative text-fluid-body text-slate-700 leading-relaxed">
                          {item.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {/* ═══ 3. SERVICES (LIGHT — background swapped with footer) ═══ */}
        <Reveal>
          <section
            id="services"
            className={`relative ${pagePad} py-fluid-y overflow-hidden`}
            style={{
              background:
                "linear-gradient(135deg, #eff6ff 0%, #f0f9ff 40%, #ecfeff 100%)",
            }}
          >
            <div
              aria-hidden
              className="absolute -top-40 -left-20 w-136 sm:w-176 h-136 sm:h-176 bg-blue-200/40 rounded-full blur-3xl animate-mesh"
            />
            <div
              aria-hidden
              className="absolute top-1/4 -right-32 w-lg sm:w-2xl h-128 sm:h-168 bg-cyan-200/35 rounded-full blur-3xl animate-[mesh_34s_ease-in-out_infinite_reverse]"
            />
            <div
              aria-hidden
              className="absolute bottom-0 left-1/3 w-96 sm:w-lg h-96 sm:h-128 bg-sky-200/30 rounded-full blur-3xl animate-blob"
            />
            <div
              aria-hidden
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 sm:w-80 h-64 sm:h-80 bg-indigo-200/25 rounded-full blur-3xl animate-[blob_30s_ease-in-out_infinite_reverse]"
            />
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #0ea5e9 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />

            <div className="relative z-10 max-w-7xl mx-auto">
              <div className="mb-10 sm:mb-12 md:mb-14">
                <SectionTag accentColor="bg-blue-500">Services</SectionTag>
                <h2 className="font-serif text-fluid-h2 font-light text-slate-800 mb-3 sm:mb-4 leading-tight">
                  Explore Our{" "}
                  <span className="relative inline-block italic font-medium text-transparent bg-clip-text bg-linear-to-r from-blue-600 via-cyan-600 to-sky-600">
                    Offerings
                    <svg
                      className="absolute left-0 -bottom-2 w-full"
                      viewBox="0 0 300 12"
                      fill="none"
                      aria-hidden
                    >
                      <path
                        d="M2 8 Q 75 2, 150 6 T 298 4"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        className="text-blue-400/80"
                      />
                    </svg>
                  </span>
                </h2>
                <p className="text-slate-600 text-fluid-body max-w-xl leading-relaxed">
                  We offer a diverse range of IT services, including web
                  development, mobile app creation, software solutions, and IT
                  consulting. Elevate your digital presence with us.
                </p>
              </div>
              <div className="relative bg-white/70 backdrop-blur-xl rounded-3xl p-4 sm:p-6 md:p-8 border border-blue-100 shadow-xl shadow-blue-500/10">
                <div
                  aria-hidden
                  className="absolute -inset-0.5 rounded-3xl bg-linear-to-br from-blue-200/30 via-transparent to-cyan-200/30 blur-sm -z-10"
                />
                <OfferingsSection />
              </div>
            </div>
          </section>
        </Reveal>

        {/* ═══ 4. PROJECTS (LIGHT — sunset amber/coral) ═══ */}
        <Reveal>
          <section
            className={`relative ${pagePad} py-fluid-y overflow-hidden`}
            style={{
              background:
                "linear-gradient(to bottom, #fff7ed 0%, #fef3c7 40%, #ffe4e6 100%)",
            }}
          >
            <div
              aria-hidden
              className="absolute -top-20 -left-20 w-120 sm:w-160 h-120 sm:h-160 bg-amber-300/50 rounded-full blur-3xl animate-[mesh_28s_ease-in-out_infinite]"
            />
            <div
              aria-hidden
              className="absolute top-1/4 -right-20 w-104 sm:w-xl h-104 sm:h-144 bg-orange-300/40 rounded-full blur-3xl animate-[mesh_32s_ease-in-out_infinite_reverse]"
            />
            <div
              aria-hidden
              className="absolute bottom-10 left-1/3 w-80 sm:w-96 h-80 sm:h-96 bg-rose-300/40 rounded-full blur-3xl animate-blob"
            />

            <div className="relative z-10">
              <div className="text-center mb-8 sm:mb-10 lg:mb-12">
                <SectionTag theme={sectionThemes.projects}>
                  Portfolio
                </SectionTag>
                <h2 className="font-serif text-fluid-h2 font-light text-slate-800 leading-tight">
                  Our{" "}
                  <span className="relative inline-block">
                    <em className="italic text-transparent bg-clip-text bg-linear-to-r from-amber-500 via-orange-500 to-rose-500">
                      Projects
                    </em>
                    <svg
                      className="absolute left-0 -bottom-1 w-full"
                      viewBox="0 0 300 12"
                      fill="none"
                      aria-hidden
                    >
                      <path
                        d="M2 8 Q 75 2, 150 6 T 298 4"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        className="text-orange-400"
                      />
                    </svg>
                  </span>
                </h2>
                <h2 className="mt-4 font-bold text-slate-600">
                  TRUSTED BY GROWING BUSINESSES
                </h2>
                <p className="mt-4 text-slate-600 text-fluid-body max-w-xl mx-auto leading-relaxed">
                  A glimpse of the work we&apos;ve shipped — real products for real
                  businesses.
                </p>
              </div>
              <Scroll />
            </div>
          </section>
        </Reveal>

        {/* ═══ 5. KEY FACTS (DARK — emerald/teal/gold) ═══ */}
        <Reveal>
          <section
            className={`relative ${pagePad} py-fluid-y overflow-hidden`}
            style={{
              background:
                "linear-gradient(135deg, #042f2e 0%, #064e3b 40%, #0f172a 100%)",
            }}
          >
            <div
              aria-hidden
              className="absolute -top-40 right-0 w-136 sm:w-176 h-136 sm:h-176 bg-emerald-500/20 rounded-full blur-3xl animate-mesh"
            />
            <div
              aria-hidden
              className="absolute top-1/3 -left-32 w-lg sm:w-2xl h-128 sm:h-168 bg-teal-400/15 rounded-full blur-3xl animate-[mesh_34s_ease-in-out_infinite_reverse]"
            />
            <div
              aria-hidden
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 sm:w-lg h-96 sm:h-128 bg-amber-400/15 rounded-full blur-3xl animate-blob"
            />
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.05]"
              style={{
                backgroundImage:
                  "radial-gradient(circle, white 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />

            <div className="relative z-10">
              <div className="text-center mb-12 sm:mb-16">
                <SectionTag dark accentColor="bg-amber-300">
                  Numbers
                </SectionTag>
                <h2 className="font-serif text-fluid-h2 font-light text-white leading-tight">
                  Key Facts About{" "}
                  <span className="relative inline-block italic font-medium text-transparent bg-clip-text bg-linear-to-r from-amber-200 via-yellow-300 to-emerald-300">
                    CodeFacts
                    <svg
                      className="absolute left-0 -bottom-2 w-full"
                      viewBox="0 0 300 12"
                      fill="none"
                      aria-hidden
                    >
                      <path
                        d="M2 8 Q 75 2, 150 6 T 298 4"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        className="text-amber-300/80"
                      />
                    </svg>
                  </span>
                </h2>
                <p className="mt-4 text-white/70 text-fluid-body max-w-xl mx-auto leading-relaxed">
                  Numbers that reflect six years of deliberate, client-first
                  work.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-5 xl:gap-6 max-w-6xl mx-auto">
                {values.map((v, i) => {
                  const accents = [
                    {
                      from: "from-amber-200",
                      via: "via-yellow-300",
                      to: "to-amber-400",
                      glow: "bg-amber-400/30",
                      border: "hover:border-amber-300/40",
                    },
                    {
                      from: "from-emerald-200",
                      via: "via-teal-300",
                      to: "to-emerald-400",
                      glow: "bg-emerald-400/30",
                      border: "hover:border-emerald-300/40",
                    },
                    {
                      from: "from-rose-200",
                      via: "via-pink-300",
                      to: "to-rose-400",
                      glow: "bg-rose-400/30",
                      border: "hover:border-rose-300/40",
                    },
                    {
                      from: "from-cyan-200",
                      via: "via-sky-300",
                      to: "to-cyan-400",
                      glow: "bg-cyan-400/30",
                      border: "hover:border-cyan-300/40",
                    },
                  ][i % 4];
                  return (
                    <div
                      key={i}
                      className={`relative flex flex-col gap-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 sm:p-6 md:p-8 hover:bg-white/10 ${accents.border} hover:-translate-y-2 transition-all duration-500 group shadow-2xl overflow-hidden`}
                      style={{
                        animation: `fade-up 0.7s ${i * 0.1}s ease-out both`,
                      }}
                    >
                      <div
                        aria-hidden
                        className={`absolute -top-10 -right-10 w-32 h-32 ${accents.glow} rounded-full blur-2xl opacity-40 group-hover:opacity-100 transition-opacity duration-500`}
                      />
                      <span className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse" />
                      <p
                        className={`relative z-10 font-serif text-fluid-h1 font-light text-transparent bg-clip-text bg-linear-to-br ${accents.from} ${accents.via} ${accents.to} group-hover:scale-110 transition-transform duration-500 origin-left leading-none`}
                      >
                        {v.value}
                      </p>
                      <p className="relative z-10 text-xs sm:text-sm text-white/60 font-medium leading-tight group-hover:text-white/90 transition-colors duration-300 uppercase tracking-wider">
                        {v.name}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </Reveal>

        {/* ═══ 6. CTA — text-only ═══ */}
        <Reveal>
          <section className={`${pagePad} py-fluid-y`}>
            <div
              className="relative rounded-3xl p-6 sm:p-10 md:p-12 lg:p-14 overflow-hidden shadow-2xl shadow-blue-950/50 animate-gradient-shift bg-size-[200%_200%]"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #0a1128 0%, #0c2d55 30%, #0369a1 65%, #0891b2 100%)",
              }}
            >
              <div
                aria-hidden
                className="absolute top-0 right-0 w-72 sm:w-md h-72 sm:h-112 bg-cyan-400/25 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3 animate-[mesh_24s_ease-in-out_infinite]"
              />
              <div
                aria-hidden
                className="absolute bottom-0 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-amber-300/15 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 animate-[mesh_28s_ease-in-out_infinite_reverse]"
              />
              <div
                aria-hidden
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-sky-400/15 rounded-full blur-3xl animate-[blob_30s_ease-in-out_infinite]"
              />
              <div
                aria-hidden
                className="absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, white 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />

              <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6 md:gap-10">
                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full text-[10px] sm:text-xs uppercase tracking-widest text-white mb-4 sm:mb-5">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-75 animate-ping" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-300" />
                    </span>
                    Get Started
                  </div>
                  <h2 className="font-serif text-fluid-h2 font-light text-white leading-tight">
                    Discuss Your Project{" "}
                    <span className="relative inline-block italic font-medium text-transparent bg-clip-text bg-linear-to-r from-amber-200 via-cyan-200 to-sky-200">
                      with Our Team
                      <svg
                        className="absolute left-0 -bottom-2 w-full"
                        viewBox="0 0 300 12"
                        fill="none"
                        aria-hidden
                      >
                        <path
                          d="M2 8 Q 75 2, 150 6 T 298 4"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          className="text-amber-300/80"
                        />
                      </svg>
                    </span>
                  </h2>
                  <p className="mt-4 sm:mt-5 text-fluid-body text-white/85 leading-relaxed">
                    Have a project in mind? We&apos;ll help you clarify requirements,
                    assess feasibility, and outline the next steps — no strings
                    attached.
                  </p>
                </div>
                <div className="shrink-0">
                  <button
                    onClick={() => router.push("/contact")}
                    className="group relative inline-flex items-center justify-center gap-2 px-5 sm:px-7 md:px-8 py-3 sm:py-3.5 md:py-4 bg-amber-300 text-slate-900 text-[11px] sm:text-xs font-bold tracking-widest uppercase rounded-full overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-amber-300/50 cursor-pointer whitespace-nowrap"
                  >
                    <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    <span className="relative z-10">Book a Discovery Call</span>
                    <FiArrowUpRight
                      size={16}
                      className="relative z-10 transition-transform duration-300 group-hover:rotate-45"
                    />
                  </button>
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {/* ═══ 9. FOOTER — unified contact footer */}
      </div>
    </>
  );
};

export default Page;