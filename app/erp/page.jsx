"use client";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { themes } from "@/components/themes/themes";
import CTA from "@/components/CTA";

const pad = "px-fluid-x";

const scrollDirRef = { current: "down", lastY: 0 };
if (typeof window !== "undefined" && !window.__cfScrollDirListenerAttached) {
  window.__cfScrollDirListenerAttached = true;
  window.addEventListener("scroll", () => { const y = window.scrollY; scrollDirRef.current = y > scrollDirRef.lastY ? "down" : "up"; scrollDirRef.lastY = y; }, { passive: true });
}
const Reveal = ({ children, delay = 0, className = "" }) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [enterDir, setEnterDir] = useState("down");
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const fallback = setTimeout(() => setInView(true), 1500);
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setEnterDir(scrollDirRef.current); setInView(true); obs.disconnect(); clearTimeout(fallback); } }, { threshold: 0.01, rootMargin: "0px 0px -40px 0px" });
    obs.observe(el);
    return () => { obs.disconnect(); clearTimeout(fallback); };
  }, []);
  const hidden = enterDir === "down" ? "translate-y-10" : "-translate-y-10";
  return <div ref={ref} style={{ transitionDelay: `${delay}ms`, transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }} className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : `opacity-0 ${hidden}`} ${className}`}>{children}</div>;
};

const HeroSection = () => (
  <section className={`relative ${pad} pt-fluid-hero-pt pb-fluid-hero-pb overflow-hidden bg-linear-to-br from-slate-800 via-zinc-700 to-cyan-700 animate-gradient-shift bg-size-[200%_200%]`}>
    <div aria-hidden className="absolute -top-24 -left-16 w-88 sm:w-md h-88 sm:h-112 bg-cyan-500/30 rounded-full blur-3xl animate-[blob_22s_ease-in-out_infinite]" />
    <div aria-hidden className="absolute top-1/2 -right-32 w-104 sm:w-lg h-104 sm:h-128 bg-sky-400/25 rounded-full blur-3xl animate-[blob_26s_ease-in-out_infinite_reverse]" />
    <div aria-hidden className="absolute bottom-0 left-1/3 w-64 sm:w-80 h-64 sm:h-80 bg-amber-300/20 rounded-full blur-3xl animate-[blob_30s_ease-in-out_infinite]" />
    <div aria-hidden className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

    <div className="relative z-10 grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-14 items-center">
      <div className="text-center lg:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-[10px] sm:text-xs uppercase tracking-widest text-white animate-[fade-up_0.6s_ease-out_both]">
          <span className="relative flex h-1.5 w-1.5"><span className="absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-75 animate-ping" /><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-300" /></span>
          CodeFacts · {" "} <span className="text-lg font-bold">ERP</span>
        </div>
        {/* H1 [FROM SOURCE]: "Code Facts ERP- Streamlining Business Operations with ERP" */}
        <h1 className="mt-5 text-fluid-h1 font-serif font-light text-white leading-[1.1] animate-[fade-up_0.7s_0.1s_ease-out_both]">
          Code Facts ERP-  {" "}
          <span className="relative inline-block italic font-medium text-cyan-300">
            Streamlining Business Operations with ERP
            <svg className="absolute left-0 -bottom-2 w-full" viewBox="0 0 300 12" fill="none" aria-hidden>
              <path d="M2 8 Q 75 2, 150 6 T 298 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-cyan-300/70" />
            </svg>
          </span>
        </h1>
        {/* Description [FROM SOURCE] verbatim */}
        <p className="mt-5 sm:mt-6 text-fluid-body text-white/85 leading-relaxed max-w-xl mx-auto lg:mx-0 animate-[fade-up_0.7s_0.25s_ease-out_both]">
          At CodeFacts IT Solutions, we understand the complexities of modern business operations. Our Enterprise Resource Planning (ERP) solution is designed to seamlessly integrate various business processes into one unified system, promoting efficiency, transparency, and growth.
        </p>
        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start animate-[fade-up_0.7s_0.4s_ease-out_both]">
          <a href="#contact" className="group relative inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 bg-cyan-300 text-slate-900 text-xs font-bold tracking-widest uppercase rounded-full overflow-hidden transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-cyan-400/50">
            <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            <span className="relative z-10">Get Started</span><span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </div>
        <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-white/15 grid grid-cols-3 gap-2 sm:gap-4 md:gap-6 xl:gap-8 animate-[fade-up_0.8s_0.55s_ease-out_both]">
          {[["Holistic", "Integration"], ["Scalable", "Architecture"], ["Data-Driven", "Decisions"]].map(([n, l]) => (
            <div key={l} className="text-center lg:text-left"><div className="font-serif text-fluid-h3 text-white leading-tight">{n}</div><div className="text-[9px] sm:text-[10px] md:text-xs text-white/60 tracking-wider mt-1">{l}</div></div>
          ))}
        </div>
      </div>

      <div className="relative flex items-center justify-center py-6 sm:py-8 animate-[fade-up_0.9s_0.3s_ease-out_both]">
        <div aria-hidden className="absolute inset-0 flex items-center justify-center pointer-events-none"><div className="w-64 sm:w-72 md:w-80 h-64 sm:h-72 md:h-80 bg-cyan-300/25 rounded-full blur-3xl animate-pulse" /></div>
        {/* ERP product image — replaces the old desktop-frame mockup composite */}
        <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl" style={{ animation: "float-y 7s ease-in-out infinite" }}>
          <Image
            src="/images/ERP.png"
            alt="CodeFacts ERP dashboard preview"
            width={400}
            height={400}
            className="w-full h-auto object-contain drop-shadow-2xl"/>
          <div aria-hidden className="absolute z-20 -top-3 sm:-top-5 -left-2 sm:-left-6 bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl p-2 sm:p-3 animate-[float-y_6s_ease-in-out_infinite] w-32 sm:w-40 md:w-44">
            <div className="flex items-center gap-2">
              <div className="text-[10px] sm:text-xs shrink-0">📦</div>
              <div className="text-left min-w-0">
                <div className="text-[9px] sm:text-[10px] font-semibold text-slate-800 truncate">Order shipped</div>
                <div className="text-[8px] sm:text-[9px] text-slate-500 truncate">PO #4821 · ₹2.4L</div>
              </div>
            </div>
          </div>
          <div aria-hidden className="absolute z-20 -bottom-3 sm:-bottom-5 -right-1 sm:-right-4 bg-cyan-300 rounded-xl shadow-2xl shadow-cyan-400/40 px-3 sm:px-4 py-2 sm:py-3 animate-[float-y_7s_ease-in-out_infinite_1s]">
            <div className="text-[9px] sm:text-[10px] font-bold text-slate-900 tracking-wider uppercase">Efficiency</div>
            <div className="font-serif text-lg sm:text-2xl text-slate-900 leading-none mt-0.5 sm:mt-1">+38%</div>
          </div>
        </div>
      </div>
    </div>

    <div className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 animate-[fade-up_1s_1s_ease-out_both] z-10">
      <span className="text-[10px] text-white/60 uppercase tracking-widest">Scroll</span>
      <div className="w-5 h-8 rounded-full border border-white/30 flex items-start justify-center p-1"><span className="w-1 h-2 bg-white/70 rounded-full animate-[scroll-dot_1.8s_ease-in-out_infinite]" /></div>
    </div>
  </section>
);

const BenefitsSection = () => {
  /* 6 benefits [FROM SOURCE] verbatim — Why Our ERP Solution Stands Out */
  const benefits = [
    { icon: "🔗", title: "Holistic Integration",     desc: "From finance and HR to production and sales, our ERP solution offers a comprehensive integration of all your business processes, ensuring smooth operations and real-time data access.", accent: "cyan"   },
    { icon: "📈", title: "Scalable Architecture",    desc: "Whether you're a startup or an established enterprise, our ERP system scales with your needs, ensuring you're always equipped to handle growth and expansion.",                       accent: "sky"    },
    { icon: "📊", title: "Data-Driven Decisions",    desc: "With real-time analytics and reporting, make informed decisions backed by data. Identify trends, forecast outcomes, and optimize operations.",                                          accent: "amber"  },
    { icon: "🤝", title: "Enhanced Collaboration",   desc: "Break down silos and enhance inter-departmental collaboration. Our ERP promotes a unified approach, fostering teamwork and synergy.",                                                    accent: "slate"  },
    { icon: "⚡", title: "Automated Workflows",      desc: "Eliminate manual and repetitive tasks. Our ERP automates workflows, boosting productivity and reducing errors.",                                                                          accent: "teal"   },
    { icon: "🛡️", title: "Robust Security",          desc: "Data integrity and security are our top priorities. Benefit from advanced encryption, regular backups, and stringent access controls.",                                                  accent: "indigo" },
  ];
  const accents = {
    cyan:   { from: "from-cyan-200",   via: "via-cyan-300",   to: "to-cyan-400",   glow: "bg-cyan-400/25",   border: "hover:border-cyan-300/40" },
    sky:    { from: "from-sky-200",    via: "via-sky-300",    to: "to-sky-400",    glow: "bg-sky-400/25",    border: "hover:border-sky-300/40" },
    amber:  { from: "from-amber-200",  via: "via-amber-300",  to: "to-amber-400",  glow: "bg-amber-400/25",  border: "hover:border-amber-300/40" },
    slate:  { from: "from-slate-200",  via: "via-slate-300",  to: "to-slate-400",  glow: "bg-slate-400/25",  border: "hover:border-slate-300/40" },
    teal:   { from: "from-teal-200",   via: "via-teal-300",   to: "to-teal-400",   glow: "bg-teal-400/25",   border: "hover:border-teal-300/40" },
    indigo: { from: "from-indigo-200", via: "via-indigo-300", to: "to-indigo-400", glow: "bg-indigo-400/25", border: "hover:border-indigo-300/40" },
  };
  return (
    <section className={`relative ${pad} py-fluid-y overflow-hidden`} style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e293b 40%, #164e63 100%)" }}>
      <div aria-hidden className="absolute -top-40 right-0 w-136 sm:w-176 h-136 sm:h-176 bg-cyan-500/20 rounded-full blur-3xl animate-[blob_28s_ease-in-out_infinite]" />
      <div aria-hidden className="absolute top-1/3 -left-32 w-lg sm:w-2xl h-128 sm:h-168 bg-slate-500/15 rounded-full blur-3xl animate-[blob_32s_ease-in-out_infinite_reverse]" />
      <div aria-hidden className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

      <div className="relative z-10">
        <Reveal>
          <div className="text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-[10px] sm:text-xs uppercase tracking-widest text-white mb-4">
              <span className="relative flex h-1.5 w-1.5"><span className="absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-75 animate-ping" /><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-300" /></span>
              Why Choose Us
            </div>
            {/* H2 [FROM SOURCE]: "Why Our ERP Solution Stands Out" */}
            <h2 className="font-serif text-fluid-h2 font-light text-white leading-tight">
              Why Our{" "}
              <span className="relative inline-block italic font-medium text-transparent bg-clip-text bg-linear-to-r from-cyan-200 via-sky-200 to-teal-200">
                ERP Solution Stands Out
                <svg className="absolute left-0 -bottom-2 w-full" viewBox="0 0 300 12" fill="none" aria-hidden>
                  <path d="M2 8 Q 75 2, 150 6 T 298 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-cyan-300/80" />
                </svg>
              </span>
            </h2>
            <p className="mt-4 text-white/70 text-fluid-body max-w-2xl mx-auto leading-relaxed">Six reasons businesses trust CodeFacts ERP to unify finance, sales, inventory, and operations under one roof.</p>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 xl:gap-7 max-w-7xl mx-auto">
          {benefits.map((b, i) => {
            const a = accents[b.accent];
            return (
              <Reveal key={b.title} delay={i * 100}>
                <div className={`relative flex flex-col gap-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 sm:p-6 md:p-7 hover:bg-white/10 ${a.border} hover:-translate-y-2 transition-all duration-500 group shadow-2xl overflow-hidden h-full`}>
                  <div aria-hidden className={`absolute -top-10 -right-10 w-32 h-32 ${a.glow} rounded-full blur-2xl opacity-40 group-hover:opacity-100 transition-opacity duration-500`} />
                  <div className="relative z-10 text-fluid-h1 mb-2">{b.icon}</div>
                  <h3 className={`relative z-10 font-serif text-fluid-h3 font-light text-transparent bg-clip-text bg-linear-to-br ${a.from} ${a.via} ${a.to} leading-snug`}>{b.title}</h3>
                  <p className="relative z-10 text-xs sm:text-sm text-white/70 leading-relaxed group-hover:text-white/90 transition-colors duration-300">{b.desc}</p>
                  <span className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const FeaturesSection = () => {
  /* 6 key features [FROM SOURCE] verbatim — Codefacts ERP key features */
  const features = [
    ["🧩", "Customizable Modules"],
    ["☁️", "Cloud-Based Accessibility"],
    ["✨", "User-Friendly Interface"],
    ["🚚", "Supply Chain Management"],
    ["📦", "Inventory Management"],
    ["📊", "Reporting & Analytics"],
  ];
  return (
    <section id="features" className={`relative ${pad} py-fluid-y overflow-hidden`} style={{ background: "linear-gradient(to bottom, #f8fafc 0%, #ecfeff 50%, #f1f5f9 100%)" }}>
      <div aria-hidden className="absolute -top-20 -left-20 w-md sm:w-xl h-112 sm:h-144 bg-cyan-200/40 rounded-full blur-3xl animate-blob" />
      <div aria-hidden className="absolute bottom-0 -right-20 w-104 sm:w-136 h-104 sm:h-136 bg-slate-200/50 rounded-full blur-3xl animate-[blob_30s_ease-in-out_infinite_reverse]" />

      <div className="relative z-10 grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
        <Reveal>
          <div className="relative">
            <div className="relative bg-white rounded-3xl p-5 sm:p-6 md:p-8 shadow-2xl shadow-cyan-500/15 border border-cyan-100 overflow-hidden" style={{ animation: "float-y 8s ease-in-out infinite" }}>
              <div aria-hidden className="absolute -top-12 -right-12 w-40 h-40 bg-linear-to-br from-cyan-200 to-sky-200 rounded-full blur-2xl opacity-60" />
              <div aria-hidden className="absolute -bottom-12 -left-12 w-40 h-40 bg-linear-to-br from-slate-200 to-zinc-200 rounded-full blur-2xl opacity-60" />
              <div className="relative z-10 space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <span className="text-[10px] sm:text-xs font-bold text-cyan-700 uppercase tracking-wider">Operations Overview</span>
                  <span className="flex gap-1"><span className="w-1.5 h-1.5 rounded-full bg-red-400" /><span className="w-1.5 h-1.5 rounded-full bg-amber-400" /><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /></span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[["Revenue", "₹4.2Cr", "bg-cyan-50 text-cyan-700"], ["Orders", "1,284", "bg-sky-50 text-sky-700"], ["Open PO", "47", "bg-amber-50 text-amber-700"]].map(([l, v, c]) => (
                    <div key={l} className={`${c} rounded-lg p-2 sm:p-3`}>
                      <div className="text-[8px] sm:text-[9px] uppercase tracking-wider opacity-75">{l}</div>
                      <div className="font-serif text-fluid-body font-semibold leading-none mt-1">{v}</div>
                    </div>
                  ))}
                </div>
                <div>
                  <div className="text-[9px] sm:text-[10px] text-slate-500 uppercase tracking-wider mb-2">Monthly revenue trend</div>
                  <div className="flex items-end gap-1 h-16 sm:h-20">
                    {[58, 64, 72, 68, 80, 86, 92, 95].map((h, i) => <div key={i} className="flex-1 bg-linear-to-t from-cyan-600 to-sky-400 rounded-t" style={{ height: `${h}%` }} />)}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                  {[["Finance", "Active"], ["Sales", "Active"], ["Inventory", "Active"], ["Procurement", "Active"]].map(([m, s]) => (
                    <div key={m} className="flex items-center justify-between text-[10px] sm:text-xs">
                      <span className="text-slate-600">{m}</span><span className="text-cyan-700 font-semibold">● {s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-cyan-100 border border-cyan-200 rounded-full text-[10px] sm:text-xs uppercase tracking-widest text-cyan-700 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
              Key Features
            </div>
            <h2 className="font-serif text-fluid-h2 font-light text-slate-800 leading-tight mb-4 sm:mb-5">
              Everything your business runs on,{" "}
              <em className="italic text-transparent bg-clip-text bg-linear-to-r from-slate-700 via-cyan-700 to-sky-700">in one platform</em>
            </h2>
            {/* Description [FROM SOURCE]: "Codefacts ERP System are comprehensive software solution that integrate various functions and processes within an organisation" */}
            <p className="text-slate-600 text-fluid-body leading-relaxed mb-6 sm:mb-8">
              <strong className="text-cyan-700">CodeFacts ERP</strong> is a comprehensive software solution that integrates various functions and processes within an organisation — from finance and inventory to supply chain and analytics, every module talks to every other module.
            </p>
            <ul className="grid sm:grid-cols-2 gap-3">
              {features.map(([icon, title], i) => (
                <li key={title} className="group flex items-center gap-3 bg-white border border-cyan-100 rounded-xl p-3 sm:p-4 hover:border-cyan-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:-translate-y-0.5 transition-all duration-300" style={{ animation: `fade-up 0.6s ${i * 0.07}s ease-out both` }}>
                  <span className="text-fluid-body shrink-0 group-hover:scale-110 transition-transform duration-300">{icon}</span>
                  <span className="text-xs sm:text-sm text-slate-700 font-medium leading-snug">{title}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

/* ═══ MODULES SECTION (NEW) ═══
   [FROM SOURCE] "A Detailed Look at the Modules That Make Up Codefacts ERP Solutions" */
const ModulesSection = () => {
  const modules = [
    { icon: "💰", name: "Finance" },
    { icon: "🛒", name: "Sales" },
    { icon: "🚚", name: "Procurement" },
    { icon: "📋", name: "Budget" },
    { icon: "📦", name: "Inventory" },
    { icon: "🏭", name: "Warehousing" },
    { icon: "🤝", name: "CRM" },
    { icon: "👥", name: "HCM" },
    { icon: "✅", name: "Quality Control" },
    { icon: "🏢", name: "Fixed Assets" },
    { icon: "🛍️", name: "Retail" },
    { icon: "🌐", name: "Customer/Vendor Portal" },
    { icon: "💳", name: "AR & AP" },
    { icon: "⚙️", name: "MRP II" },
  ];
  return (
    <section className={`relative ${pad} py-fluid-y overflow-hidden bg-white`}>
      <div className="relative z-10 max-w-6xl mx-auto">
        <Reveal>
          <div className="text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-cyan-100 border border-cyan-200 rounded-full text-[10px] sm:text-xs uppercase tracking-widest text-cyan-700 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
              The Full Suite
            </div>
            {/* H2 [FROM SOURCE]: "A Detailed Look at the Modules That Make Up Codefacts ERP Solutions" */}
            <h2 className="font-serif text-fluid-h2 font-light text-slate-800 leading-tight">
              A detailed look at the{" "}
              <em className="italic text-transparent bg-clip-text bg-linear-to-r from-slate-700 via-cyan-700 to-sky-700">modules that power CodeFacts ERP</em>
            </h2>
            <p className="mt-4 text-slate-600 text-fluid-body max-w-2xl mx-auto leading-relaxed">Pick the modules you need today, add the rest as you grow. Every module shares the same data model — no duplicate data entry, no integration headaches.</p>
          </div>
        </Reveal>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-2 sm:gap-3 xl:gap-4">
          {modules.map((m, i) => (
            <Reveal key={m.name} delay={i * 30}>
              <div className="group flex flex-col items-center justify-center gap-2 p-3 sm:p-4 bg-cyan-50 border border-cyan-100 rounded-xl hover:bg-cyan-100 hover:border-cyan-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cyan-500/15 transition-all duration-300 h-full text-center">
                <span className="text-xl sm:text-2xl group-hover:scale-110 transition-transform duration-300">{m.icon}</span>
                <span className="text-[10px] sm:text-xs text-slate-700 font-medium leading-snug">{m.name}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQSection = () => {
  /* 3 FAQs [FROM SOURCE] verbatim — codefacts.com/ERP.html */
  const faqs = [
    ["What industries does Code Facts IT Solution's ERP cater to?", "Our ERP solution is designed to be versatile and adaptable. We cater to a wide range of industries including manufacturing, healthcare, retail, finance, and more. With customizable modules, we ensure that our ERP aligns with the specific needs of your industry."],
    ["How secure is the data stored in the ERP system?", "Data security is one of our top priorities. We employ state-of-the-art encryption techniques, conduct regular security audits, and have stringent access controls in place. Additionally, we conduct regular backups to ensure data integrity and recovery."],
    ["How customizable is the ERP solution? Can it adapt to our specific business processes?", "Our ERP is built with flexibility in mind. We understand that every business has unique processes and needs. Hence, our solution offers customizable modules and workflows to align perfectly with your specific business requirements."],
  ];
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <section className={`${pad} py-fluid-y bg-white`}>
      <Reveal>
        <div className="text-center mb-6 sm:mb-10">
          <p className="text-[10px] sm:text-xs tracking-widest uppercase text-cyan-700 mb-3">Frequently asked</p>
          <h2 className="font-serif text-fluid-h2 font-light text-slate-800 leading-tight">Everything you might <em className="italic text-cyan-700">want to know</em></h2>
        </div>
      </Reveal>
      <div className="max-w-3xl mx-auto">
        {faqs.map(([q, a], i) => {
          const open = openIndex === i;
          return (
            <Reveal key={q} delay={i * 70}>
              <div className={`border-b border-slate-200 last:border-0 transition-colors duration-200 ${open ? "bg-cyan-50/40" : "hover:bg-slate-50/70"}`}>
                <button type="button" onClick={() => setOpenIndex(open ? -1 : i)} className="w-full flex items-start justify-between gap-3 sm:gap-4 py-4 sm:py-6 text-left cursor-pointer" aria-expanded={open}>
                  <span className="font-serif text-fluid-body text-slate-800 leading-snug pr-2">{q}</span>
                  <span className={`shrink-0 flex items-center justify-center text-sm font-bold transition-all duration-300 ${open ? "text-slate-900 rotate-45" : "text-cyan-700"}`} aria-hidden>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-400 ease-out ${open ? "max-h-96 opacity-100 pb-4 sm:pb-5 md:pb-6" : "max-h-0 opacity-0"}`}>
                  <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed max-w-2xl">{a}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

const footerLinks = [["Features", "#features"], ["Benefits", "#features"], ["Contact", "#contact"]];

export default function App() {
  useEffect(() => {
    document.title = "ERP | CodeFacts Enterprise Resource Planning";
    const setMeta = (n, c) => { let t = document.querySelector(`meta[name="${n}"]`); if (!t) { t = document.createElement("meta"); t.setAttribute("name", n); document.head.appendChild(t); } t.setAttribute("content", c); };
    setMeta("description", "CodeFacts ERP — streamline business operations by integrating finance, sales, inventory, supply chain, and more into one unified system. Promote efficiency, transparency, and growth.");
    setMeta("keywords", "CodeFacts ERP, enterprise resource planning, finance, inventory, supply chain, procurement, MRP II, business management software");
    let link = document.querySelector("link[rel~='icon']"); if (!link) { link = document.createElement("link"); link.rel = "icon"; document.head.appendChild(link); } link.href = "/images/codefactslogo.png";
  }, []);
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
          <ModulesSection />
          <FAQSection />
          {/* <Reveal>
            <CTA eyebrow="Start Your Project with Us" title="Ready to unify your business operations?" description="Whatever your goal or project size — we'll handle it. From finance to fulfilment, we'll help you scope, migrate, and launch an ERP that runs your whole business under one roof. Get in touch for a free consultation — no strings attached." theme={themes.blue} />
          </Reveal> */}
        </main>
      </div>
    </>
  );
}