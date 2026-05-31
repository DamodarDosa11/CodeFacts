"use client";
import { useEffect, useState, useRef } from "react";
import { themes } from "@/components/themes/themes";
import CTA from "@/components/CTA";

const pad = "px-fluid-x";

/* Reveal helper */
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
   Slate + zinc + cyan gradient (FMS palette).
   Right column shows /images/Ecommerce.jpeg with two floating cards
   (Added to cart · Orders Today) hugging the corners. */
const HeroSection = () => {
  return (
    <section className={`relative ${pad} pt-fluid-hero-pt pb-fluid-hero-pb overflow-hidden bg-linear-to-br from-slate-800 via-zinc-700 to-cyan-700 animate-gradient-shift bg-size-[200%_200%]`}>
      <div aria-hidden className="absolute -top-24 -left-16 w-88 sm:w-md h-88 sm:h-112 bg-cyan-500/30 rounded-full blur-3xl animate-[blob_22s_ease-in-out_infinite]" />
      <div aria-hidden className="absolute top-1/2 -right-32 w-104 sm:w-lg h-104 sm:h-128 bg-sky-400/25 rounded-full blur-3xl animate-[blob_26s_ease-in-out_infinite_reverse]" />
      <div aria-hidden className="absolute bottom-0 left-1/3 w-64 sm:w-80 h-64 sm:h-80 bg-amber-300/20 rounded-full blur-3xl animate-[blob_30s_ease-in-out_infinite]" />
      <div aria-hidden className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

      <div className="relative z-10 grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-14 items-center">
        {/* LEFT — copy */}
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-[10px] sm:text-xs uppercase tracking-widest text-white animate-[fade-up_0.6s_ease-out_both]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-75 animate-ping" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-300" />
            </span>
            CodeFacts · {" "} <span className="text-lg font-bold">E-Commerce</span>
          </div>
          {/* H1 [FROM SOURCE]: "Code Facts E-commerce - Streamlining Business Operations with E-commerce"
              Reworked to split at emphasis word (same pattern as other pages) */}
          <h1 className="mt-5 text-fluid-h1 font-serif font-light text-white leading-[1.1] animate-[fade-up_0.7s_0.1s_ease-out_both]">
            Code Facts E-commerce- Streamlining Business Operations with E-commerce
            <span className="relative inline-block italic font-medium text-cyan-300">
              
              <svg className="absolute left-0 -bottom-2 w-full" viewBox="0 0 300 12" fill="none" aria-hidden>
                <path d="M2 8 Q 75 2, 150 6 T 298 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-cyan-300/70" />
              </svg>
            </span>
          </h1>
          {/* Description [FROM SOURCE] verbatim */}
          <p className="mt-5 sm:mt-6 text-fluid-body text-white/85 leading-relaxed max-w-xl mx-auto lg:mx-0 animate-[fade-up_0.7s_0.25s_ease-out_both]">
            At Code Facts IT Solution, we don't just create solutions; we innovate the future of e-commerce. Dive into a world where shopping is not just convenient but also incredibly efficient and user-friendly.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start animate-[fade-up_0.7s_0.4s_ease-out_both]">
            {/* CTA [FROM SOURCE]: "Get Started" */}
            <a href="#contact" className="group relative inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 bg-cyan-300 text-slate-900 text-xs font-bold tracking-widest uppercase rounded-full overflow-hidden transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-cyan-400/50">
              <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="relative z-10">Get Started</span>
              <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
          {/* [PLACEHOLDER] hero stats row */}
          <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-white/15 grid grid-cols-3 gap-2 sm:gap-4 md:gap-6 xl:gap-8 animate-[fade-up_0.8s_0.55s_ease-out_both]">
            {[["Mobile-First", "Design"], ["AI-Powered", "Recommendations"], ["Multi-Currency", "Ready"]].map(([n, l]) => (
              <div key={l} className="text-center lg:text-left">
                <div className="font-serif text-fluid-h3 text-white leading-tight">{n}</div>
                <div className="text-[9px] sm:text-[10px] md:text-xs text-white/60 tracking-wider mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — Ecommerce.jpeg product image with floating notification + stat cards */}
        <div className="relative flex items-center justify-center py-6 sm:py-8 animate-[fade-up_0.9s_0.3s_ease-out_both]">
          <div aria-hidden className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-64 sm:w-72 md:w-80 h-64 sm:h-72 md:h-80 bg-cyan-300/25 rounded-full blur-3xl animate-pulse" />
          </div>

          {/* E-commerce product image — replaces the old mobile-frame mockup composite */}
          <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl" style={{ animation: "float-y 7s ease-in-out infinite" }}>
            <img
              src="/images/Ecommerce.jpeg"
              alt="CodeFacts E-Commerce platform preview"
              className="w-full h-auto object-contain drop-shadow-2xl" loading="lazy" decoding="async"/>
            <div aria-hidden className="absolute z-20 -top-3 sm:-top-5 -left-2 sm:-left-6 bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl p-2 sm:p-3 animate-[float-y_6s_ease-in-out_infinite] w-32 sm:w-40 md:w-44">
              <div className="flex items-center gap-2">
                <div className="text-[10px] sm:text-xs shrink-0">🛒</div>
                <div className="text-left min-w-0">
                  <div className="text-[9px] sm:text-[10px] font-semibold text-slate-800 truncate">Added to cart</div>
                  <div className="text-[8px] sm:text-[9px] text-slate-500 truncate">Premium Watch · ₹2,450</div>
                </div>
              </div>
            </div>
            <div aria-hidden className="absolute z-20 -bottom-3 sm:-bottom-5 -right-1 sm:-right-4 bg-cyan-300 rounded-xl shadow-2xl shadow-cyan-400/40 px-3 sm:px-4 py-2 sm:py-3 animate-[float-y_7s_ease-in-out_infinite_1s]">
              <div className="text-[9px] sm:text-[10px] font-bold text-slate-900 tracking-wider uppercase">Orders Today</div>
              <div className="font-serif text-lg sm:text-2xl text-slate-900 leading-none mt-0.5 sm:mt-1">1,284</div>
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

/* ═══ BENEFITS SECTION ═══
   "Why Choose Our E-Commerce Solution?" [FROM SOURCE]
   6 benefits verbatim */
const BenefitsSection = () => {
  const benefits = [
    { icon: "✨", title: "User-Centric Design",        desc: "Our platform is designed keeping the end-user in mind. With intuitive navigation and a clean interface, shopping becomes a delightful experience.", accent: "cyan" },
    { icon: "🔒", title: "Secure Transactions",        desc: "Security is paramount in the digital age. Our e-commerce platform employs state-of-the-art encryption and security measures to ensure every transaction is safe and confidential.", accent: "sky" },
    { icon: "📱", title: "Mobile Responsive",          desc: "In today's fast-paced world, shopping on the go is a necessity. Our platform is optimized for both desktop and mobile devices, ensuring a seamless shopping experience no matter the device.", accent: "amber" },
    { icon: "🤖", title: "AI-Driven Recommendations",   desc: "Leveraging the power of Artificial Intelligence, our platform offers personalized product recommendations, enhancing the shopping journey and increasing conversion rates.", accent: "slate" },
    { icon: "⚡", title: "Easy Checkout Process",      desc: "Simplified, streamlined checkout lowers cart abandonment, ensuring hassle-free customer purchases.", accent: "teal" },
    { icon: "💳", title: "Diverse Payment Options",    desc: "From credit cards to digital wallets, we offer a wide range of payment options, catering to the diverse needs of a global audience.", accent: "indigo" },
  ];

  const accentMap = {
    cyan:   { from: "from-cyan-200",   via: "via-cyan-300",   to: "to-cyan-400",   glow: "bg-cyan-400/25",   border: "hover:border-cyan-300/40" },
    sky:    { from: "from-sky-200",    via: "via-sky-300",    to: "to-sky-400",    glow: "bg-sky-400/25",    border: "hover:border-sky-300/40" },
    amber:  { from: "from-amber-200",  via: "via-amber-300",  to: "to-amber-400",  glow: "bg-amber-400/25",  border: "hover:border-amber-300/40" },
    slate:  { from: "from-slate-200",  via: "via-slate-300",  to: "to-slate-400",  glow: "bg-slate-400/25",  border: "hover:border-slate-300/40" },
    teal:   { from: "from-teal-200",   via: "via-teal-300",   to: "to-teal-400",   glow: "bg-teal-400/25",   border: "hover:border-teal-300/40" },
    indigo: { from: "from-indigo-200", via: "via-indigo-300", to: "to-indigo-400", glow: "bg-indigo-400/25", border: "hover:border-indigo-300/40" },
  };

  return (
    <section className={`relative ${pad} py-fluid-y overflow-hidden`}
      style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e293b 40%, #164e63 100%)" }}>
      <div aria-hidden className="absolute -top-40 right-0 w-136 sm:w-176 h-136 sm:h-176 bg-cyan-500/20 rounded-full blur-3xl animate-[blob_28s_ease-in-out_infinite]" />
      <div aria-hidden className="absolute top-1/3 -left-32 w-lg sm:w-2xl h-128 sm:h-168 bg-slate-500/15 rounded-full blur-3xl animate-[blob_32s_ease-in-out_infinite_reverse]" />
      <div aria-hidden className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 sm:w-lg h-96 sm:h-128 bg-sky-400/15 rounded-full blur-3xl animate-blob" />
      <div aria-hidden className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

      <div className="relative z-10">
        <Reveal>
          <div className="text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-[10px] sm:text-xs uppercase tracking-widest text-white mb-4">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-75 animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-300" />
              </span>
              Why Choose Us
            </div>
            {/* H2 [FROM SOURCE]: "Why Choose Our E-Commerce Solution?" */}
            <h2 className="font-serif text-fluid-h2 font-light text-white leading-tight">
              Why Choose Our{" "}
              <span className="relative inline-block italic font-medium text-transparent bg-clip-text bg-linear-to-r from-cyan-200 via-sky-200 to-teal-200">
                E-Commerce Solution?
                <svg className="absolute left-0 -bottom-2 w-full" viewBox="0 0 300 12" fill="none" aria-hidden>
                  <path d="M2 8 Q 75 2, 150 6 T 298 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-cyan-300/80" />
                </svg>
              </span>
            </h2>
            <p className="mt-4 text-white/70 text-fluid-body max-w-2xl mx-auto leading-relaxed">
              Six reasons merchants trust CodeFacts to build shopping experiences that actually convert.
            </p>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 xl:gap-7 max-w-7xl mx-auto">
          {benefits.map((b, i) => {
            const acc = accentMap[b.accent];
            return (
              <div
                key={b.title}
                className={`relative flex flex-col gap-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 sm:p-6 md:p-7 hover:bg-white/10 ${acc.border} hover:-translate-y-2 transition-all duration-500 group shadow-2xl overflow-hidden`}
                style={{ animation: `fade-up 0.7s ${i * 0.1}s ease-out both` }}
              >
                <div aria-hidden className={`absolute -top-10 -right-10 w-32 h-32 ${acc.glow} rounded-full blur-2xl opacity-40 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative z-10 text-fluid-h1 mb-2">
                  {b.icon}
                </div>
                <h3 className={`relative z-10 font-serif text-fluid-h3 font-light text-transparent bg-clip-text bg-linear-to-br ${acc.from} ${acc.via} ${acc.to} leading-snug`}>
                  {b.title}
                </h3>
                <p className="relative z-10 text-xs sm:text-sm text-white/70 leading-relaxed group-hover:text-white/90 transition-colors duration-300">
                  {b.desc}
                </p>
                <span className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ═══ ADVANCED FEATURES SECTION ═══
   "Advanced Features" [FROM SOURCE]
   5 features verbatim: Multi-Lingual Support / SEO Optimized / Integrated Analytics /
   Customizable Themes / 24/7 Customer Support */
const FeaturesSection = () => {
  const features = [
    ["🌍", "Multi-Lingual Support",    "Reach global audiences in their native language."],
    ["🔍", "SEO Optimized",             "Built-in SEO best practices for higher rankings."],
    ["📊", "Integrated Analytics",      "Real-time insights into sales, traffic and conversions."],
    ["🎨", "Customizable Themes",       "Tailor the look and feel to match your brand identity."],
    ["💬", "24/7 Customer Support",     "Round-the-clock assistance whenever your business needs it."],
  ];
  return (
    <section id="features" className={`relative ${pad} py-fluid-y overflow-hidden`}
      style={{ background: "linear-gradient(to bottom, #f8fafc 0%, #ecfeff 50%, #f1f5f9 100%)" }}>
      <div aria-hidden className="absolute -top-20 -left-20 w-md sm:w-xl h-112 sm:h-144 bg-cyan-200/40 rounded-full blur-3xl animate-blob" />
      <div aria-hidden className="absolute bottom-0 -right-20 w-104 sm:w-136 h-104 sm:h-136 bg-slate-200/50 rounded-full blur-3xl animate-[blob_30s_ease-in-out_infinite_reverse]" />
      <div aria-hidden className="absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-80 bg-sky-200/40 rounded-full blur-3xl animate-[blob_28s_ease-in-out_infinite]" />

      <div className="relative z-10">
        <Reveal>
          <div className="text-center mb-8 sm:mb-10 lg:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-cyan-100 border border-cyan-200 rounded-full text-[10px] sm:text-xs uppercase tracking-widest text-cyan-700 mb-4">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-500 opacity-75 animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-500" />
              </span>
              Advanced Features
            </div>
            {/* H2 [FROM SOURCE]: "Advanced Features" */}
            <h2 className="font-serif text-fluid-h2 font-light text-slate-800 leading-tight">
              Built to grow with{" "}
              <span className="relative inline-block">
                <em className="italic text-transparent bg-clip-text bg-linear-to-r from-slate-700 via-cyan-700 to-sky-700">
                  your business
                </em>
                <svg className="absolute left-0 -bottom-1 w-full" viewBox="0 0 300 12" fill="none" aria-hidden>
                  <path d="M2 8 Q 75 2, 150 6 T 298 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-cyan-400" />
                </svg>
              </span>
            </h2>
            <p className="mt-4 text-slate-600 text-fluid-body max-w-2xl mx-auto leading-relaxed">
              Five capabilities every serious e-commerce platform needs — baked in, not bolted on.
            </p>
          </div>
        </Reveal>

        {/* 5-card grid: 2-col mobile → 2-col sm → 3-col md → 5-col lg (single row on desktop) */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5 max-w-6xl mx-auto">
          {features.map(([icon, title, desc], i) => (
            <Reveal key={title} delay={i * 80}>
              <div className="group relative h-full bg-white border border-cyan-200 rounded-2xl p-4 sm:p-5 md:p-6 overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-300">
                <div aria-hidden className="absolute -top-8 -right-8 w-20 h-20 bg-linear-to-br from-cyan-200 to-sky-200 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="text-white text-lg sm:text-xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                    {icon}
                  </div>
                  <h3 className="font-serif text-fluid-body text-slate-800 mb-1.5 leading-snug">{title}</h3>
                  <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">{desc}</p>
                </div>
                <span className="absolute bottom-0 left-0 h-0.5 bg-linear-to-r from-cyan-500 via-sky-500 to-cyan-600 w-0 group-hover:w-full transition-all duration-500" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const footerLinks = [["Features", "#features"], ["Benefits", "#features"], ["Contact", "#contact"]];

export default function App() {
  // SEO metadata for this page is handled in app/ecommerce/layout.jsx
  // via Next.js native metadata API — no runtime DOM mutation.

  return (
    <>
      <style>{`
        @keyframes fade-up { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes float-y { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
        @keyframes blob { 0%, 100% { transform: translate(0, 0) scale(1); } 33% { transform: translate(40px, -30px) scale(1.1); } 66% { transform: translate(-30px, 20px) scale(0.95); } }
        @keyframes gradient-shift { 0%, 100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
        @keyframes scroll-dot { 0% { opacity: 1; transform: translateY(0); } 70% { opacity: 0; transform: translateY(10px); } 100% { opacity: 0; transform: translateY(10px); } }
      `}</style>

      <div className="font-sans w-full overflow-x-hidden">
        <main className="w-full">
          <HeroSection />
          <BenefitsSection />
          <FeaturesSection />
        </main>
      </div>
    </>
  );
}