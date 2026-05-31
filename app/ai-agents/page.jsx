"use client";
import { useEffect, useState, useRef } from "react";

const pad = "px-fluid-x";

/* Scroll-direction-aware Reveal */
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

/* ─── Data ─────────────────────────────────────────────── */
const cards = [
  { icon: "🏥", iconBg: "bg-red-100 text-red-700",         title: "Domain-Specific AI Agents", tag: "Industry-aware agents that read, reason, act", items: ["Patient summary generation", "Database analysis", "Clinical decision support", "Webhook + API driven"] },
  { icon: "🎙", iconBg: "bg-blue-100 text-blue-900",       title: "Voice AI Agents",            tag: "Real-time voice with conversational memory",   items: ["Multi-turn conversations", "Inbound + outbound calls", "Multi-language ready", "CRM integration"] },
  { icon: "📇", iconBg: "bg-emerald-100 text-emerald-800", title: "Document & Data Capture",    tag: "Snap a document, capture data automatically",  items: ["OCR + LLM extraction", "Invoices, IDs, contracts", "Direct CRM write-back", "Google Sheets integration"] },
  { icon: "🔄", iconBg: "bg-amber-100 text-amber-700",     title: "Workflow Automation",        tag: "Connect tools, automate the boring 60%",       items: ["n8n + API workflows", "Always-on background agents", "CRM/ATS/ERP/EHR connectors", "Production-tested pipelines"] },
];

const cases = [
  { tag: "🏥 Healthcare",              title: "AI Patient Snapshot Workflow", desc: "Built an n8n + OpenAI workflow that pulls patient history, analyzes current symptoms, and generates structured summaries for clinicians in seconds.", tech: ["n8n", "OpenAI", "Webhooks"] },
  { tag: "🎙 Customer Communications", title: "Voice AI Agent with Memory",   desc: "Real-time voice agent processing user input, maintaining context across turns. Webhook-based responses, scalable for inbound qualification.",                tech: ["OpenAI", "n8n", "AI Memory"] },
  { tag: "📇 Sales & Operations",      title: "Visiting Card Capture Agent",  desc: "Snap a card, structured data lands in Google Sheets seconds later. OCR + LLM pipeline, extends to invoices, IDs, and any document with text.",            tech: ["OCR", "OpenAI Vision", "Google Sheets"] },
  { tag: "🏥 Healthcare",              title: "Postman API Validation",       desc: "Production-grade end-to-end testing of the patient snapshot pipeline. Verified the AI handles edge cases, returns structured output reliably.",              tech: ["Postman", "REST APIs", "Webhooks"] },
];

const steps = [
  { n: 1, title: "Discover",  desc: "Map the workflow, define success metrics.",    dur: "1 week"    },
  { n: 2, title: "Prototype", desc: "Working n8n + OpenAI prototype on real data.", dur: "1-2 weeks" },
  { n: 3, title: "Integrate", desc: "Connect CRM, ATS, EHR, ERP, custom APIs.",     dur: "1 week"    },
  { n: 4, title: "Operate",   desc: "Monitor, log, refine. We stay with you.",      dur: "Ongoing"   },
];

const faqs = [
  ["How long does it take to build an AI agent?", "Most clients see a working prototype within 2 weeks. A fully integrated, production-ready agent typically takes 3-5 weeks total — Discover (1 wk), Prototype (1-2 wks), Integrate (1 wk), and a tuning period after. Complex multi-system agents take longer; we'll give you a precise timeline after the discovery call."],
  ["Will it integrate with my existing CRM/ERP?", "Yes. We've already built integrations with HubSpot, Salesforce, Zoho, Pipedrive, SAP, NetSuite, custom internal CRMs, EHR systems, ATS platforms, and the full Google Workspace. If your system has a REST API or webhooks (almost all modern systems do), we can connect to it. For legacy systems without APIs, we use scheduled exports or scraping."],
  ["What happens if it makes a mistake?", "Every agent we ship has structured logging, confidence thresholds, and a human-in-the-loop fallback for low-confidence outputs. Critical actions — sending emails, charging cards, updating patient records — require explicit confirmation by default. We monitor in production and tune prompts and guardrails based on real edge cases, so mistakes get caught, logged, and prevented next time."],
  ["How much does it cost to run monthly?", "Operating cost depends on volume and which model you use. The biggest line item is usually LLM API charges (OpenAI / Anthropic), which scale with usage. On top of that you have workflow hosting (n8n cloud or self-hosted), monitoring, and any third-party APIs the agent calls. We give you a detailed cost model upfront and architect the agent to keep recurring costs predictable."],
  ["Can I start small and scale up?", "We recommend it. Pick one workflow with clear ROI — patient summaries, lead qualification, document capture — validate it for 2-4 weeks in production, then expand. The agents we build are modular, so adding new workflows or scaling to higher volume doesn't mean rebuilding from scratch."],
  ["Do I need technical staff to manage it?", "No. We handle hosting, monitoring, and updates as part of the engagement. You get a dashboard to view logs, audit decisions, and pause the agent if needed. Business users can edit prompts and rules through a friendly interface — no engineer required for day-to-day operations."],
];

/* ─── Sections ─────────────────────────────────────────── */

const HeroSection = () => (
  <section className={`relative ${pad} pt-fluid-hero-pt pb-fluid-hero-pb overflow-hidden bg-linear-to-b from-indigo-950 via-indigo-900 to-indigo-950 animate-gradient-shift bg-size-[200%_200%]`}>
    <div aria-hidden className="absolute -top-24 -left-16 w-88 sm:w-md h-88 sm:h-112 bg-fuchsia-500/25 rounded-full blur-3xl animate-[blob_22s_ease-in-out_infinite]" />
    <div aria-hidden className="absolute top-1/2 -right-32 w-104 sm:w-lg h-104 sm:h-128 bg-violet-500/25 rounded-full blur-3xl animate-[blob_26s_ease-in-out_infinite_reverse]" />
    <div aria-hidden className="absolute bottom-0 left-1/3 w-64 sm:w-80 h-64 sm:h-80 bg-fuchsia-300/15 rounded-full blur-3xl animate-[blob_30s_ease-in-out_infinite]" />
    <div aria-hidden className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

    <div className="relative z-10 text-center max-w-4xl mx-auto">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-[10px] sm:text-xs uppercase tracking-widest text-white animate-[fade-up_0.6s_ease-out_both]">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full rounded-full bg-fuchsia-300 opacity-75 animate-ping" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-fuchsia-300" />
        </span>
        AI &amp; Automation
      </div>
      <h1 className="mt-5 text-fluid-h1 font-serif font-light text-white leading-[1.1] animate-[fade-up_0.7s_0.1s_ease-out_both]">
        AI Agents that{" "}
        <span className="relative inline-block italic font-medium text-fuchsia-300">
          actually do the work
          <svg className="absolute left-0 -bottom-2 w-full" viewBox="0 0 300 12" fill="none" aria-hidden>
            <path d="M2 8 Q 75 2, 150 6 T 298 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-fuchsia-300/70" />
          </svg>
        </span>
      </h1>
      <p className="mt-5 sm:mt-6 text-fluid-body text-white/85 leading-relaxed max-w-2xl mx-auto animate-[fade-up_0.7s_0.25s_ease-out_both]">
        We build production AI agents that read data, reason about it, take action, and report back — for healthcare, sales operations, and customer communications. Real systems, built and ready to deploy.
      </p>
      <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-white/15 grid grid-cols-3 gap-2 sm:gap-4 md:gap-6 xl:gap-8 max-w-2xl mx-auto animate-[fade-up_0.8s_0.4s_ease-out_both]">
        {[["4+", "AGENTS BUILT"], ["3", "INDUSTRIES"], ["2 wks", "TYPICAL DEPLOY"]].map(([n, l]) => (
          <div key={l} className="text-center">
            <div className="font-serif text-fluid-h3 text-fuchsia-300 leading-tight">{n}</div>
            <div className="text-[9px] sm:text-[10px] md:text-xs text-white/60 tracking-wider mt-1">{l}</div>
          </div>
        ))}
      </div>
      <p className="mt-6 sm:mt-8 text-[11px] sm:text-xs text-white/60 tracking-wider animate-[fade-up_0.9s_0.55s_ease-out_both]">
        Healthcare · Sales &amp; Operations · Customer Communications
      </p>
    </div>
  </section>
);

const WhatWeBuildSection = () => (
  <section className={`relative ${pad} py-fluid-y overflow-hidden`} style={{ background: "linear-gradient(to bottom, #faf7ff 0%, #ffffff 100%)" }}>
    <div aria-hidden className="absolute -top-20 -left-20 w-[24rem] sm:w-lg h-96 sm:h-128 bg-violet-200/30 rounded-full blur-3xl animate-[blob_28s_ease-in-out_infinite]" />
    <div aria-hidden className="absolute bottom-0 -right-20 w-[20rem] sm:w-md h-80 sm:h-112 bg-fuchsia-200/30 rounded-full blur-3xl animate-[blob_30s_ease-in-out_infinite_reverse]" />

    <div className="relative z-10 max-w-6xl mx-auto">
      <Reveal>
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <p className="text-[10px] sm:text-xs tracking-widest uppercase text-fuchsia-600 mb-3 font-medium">What We Build</p>
          <h2 className="font-serif text-fluid-h2 font-light text-indigo-950 leading-tight mb-3">
            Four core{" "}
            <em className="italic text-transparent bg-clip-text bg-linear-to-r from-fuchsia-600 via-violet-700 to-indigo-700">AI agent types</em>
          </h2>
          <p className="text-slate-600 text-fluid-body max-w-2xl mx-auto leading-relaxed">
            Every business has repetitive cognitive work that humans currently do — reading, classifying, drafting, deciding. We build agents that do it instead.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 80}>
            <div className="group h-full bg-white border border-violet-100 rounded-2xl p-5 sm:p-6 hover:border-fuchsia-300 hover:shadow-xl hover:shadow-fuchsia-500/10 hover:-translate-y-1 transition-all duration-300">
              <div className="text-lg sm:text-xl mb-3 group-hover:scale-110 transition-transform duration-300">{c.icon}</div>
              <h3 className="font-serif text-fluid-h3 font-medium text-indigo-950 mb-1.5 leading-snug">{c.title}</h3>
              <p className="text-xs sm:text-[13px] text-violet-700 font-medium mb-3">{c.tag}</p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {c.items.map((it) => (
                  <li key={it} className="flex gap-2"><span className="text-fuchsia-600 font-medium shrink-0">·</span><span>{it}</span></li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const CaseStudiesSection = () => (
  <section className={`relative ${pad} py-fluid-y overflow-hidden`} style={{ background: "linear-gradient(to bottom, #f5f3ff 0%, #faf7ff 100%)" }}>
    <div aria-hidden className="absolute top-1/3 -right-20 w-[24rem] sm:w-lg h-96 sm:h-128 bg-violet-300/20 rounded-full blur-3xl animate-[blob_28s_ease-in-out_infinite]" />

    <div className="relative z-10 max-w-6xl mx-auto">
      <Reveal>
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-[10px] sm:text-xs tracking-widest uppercase text-fuchsia-600 mb-3 font-medium">Case Studies</p>
          <h2 className="font-serif text-fluid-h2 font-light text-indigo-950 leading-tight">
            AI agents <em className="italic text-fuchsia-600">we&rsquo;ve built</em>
          </h2>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5">
        {cases.map((c, i) => (
          <Reveal key={c.title} delay={i * 90}>
            <div className="group h-full bg-white border border-violet-100 rounded-2xl p-5 sm:p-6 hover:border-fuchsia-300 hover:shadow-xl hover:shadow-fuchsia-500/10 hover:-translate-y-1 transition-all duration-300">
              <span className="inline-block bg-violet-100 text-violet-700 text-[10px] sm:text-xs px-2.5 py-1 rounded-full font-medium mb-3">{c.tag}</span>
              <h3 className="font-serif text-fluid-h3 font-medium text-indigo-950 mb-2 leading-snug">{c.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">{c.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {c.tech.map((t) => (
                  <span key={t} className="bg-violet-50 text-violet-700 text-[10px] sm:text-xs px-2 py-0.5 rounded font-medium">{t}</span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const ProcessSection = () => (
  <section className={`relative ${pad} py-fluid-y overflow-hidden bg-white`}>
    <div className="relative z-10 max-w-6xl mx-auto">
      <Reveal>
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <p className="text-[10px] sm:text-xs tracking-widest uppercase text-fuchsia-600 mb-3 font-medium">How We Build</p>
          <h2 className="font-serif text-fluid-h2 font-light text-indigo-950 leading-tight mb-3">
            Our <em className="italic text-fuchsia-600">4-step process</em>
          </h2>
          <p className="text-slate-600 text-fluid-body max-w-2xl mx-auto leading-relaxed">Most AI projects fail at integration, not the model. Our approach prevents that.</p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 70}>
            <div className="h-full bg-white border border-violet-100 rounded-2xl p-5 sm:p-6 text-center hover:border-fuchsia-300 hover:shadow-lg hover:shadow-fuchsia-500/10 hover:-translate-y-1 transition-all duration-300">
              <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 bg-linear-to-br from-fuchsia-600 to-violet-700 text-white rounded-full text-sm font-medium mb-3 shadow-md shadow-fuchsia-500/30">{s.n}</span>
              <h3 className="font-serif text-fluid-h3 font-medium text-indigo-950 mb-1.5">{s.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{s.desc} <strong className="text-indigo-950">{s.dur}</strong></p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <section className={`${pad} py-fluid-y bg-violet-50`}>
      <Reveal>
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-[10px] sm:text-xs tracking-widest uppercase text-fuchsia-600 mb-3 font-medium">Frequently Asked</p>
          <h2 className="font-serif text-fluid-h2 font-light text-indigo-950 leading-tight">
            Common <em className="italic text-fuchsia-600">questions</em>
          </h2>
        </div>
      </Reveal>
      <div className="max-w-3xl mx-auto">
        {faqs.map(([q, a], i) => {
          const open = openIndex === i;
          return (
            <Reveal key={q} delay={i * 60}>
              <div className={`border-b border-violet-200 last:border-0 transition-colors duration-200 ${open ? "bg-white/60 backdrop-blur-sm" : "hover:bg-white/30"} rounded-lg`}>
                <button type="button" onClick={() => setOpenIndex(open ? -1 : i)} className="w-full flex items-start justify-between gap-3 sm:gap-4 py-4 sm:py-5 px-3 sm:px-4 text-left cursor-pointer" aria-expanded={open}>
                  <span className="font-serif text-fluid-body text-indigo-950 leading-snug pr-2">{q}</span>
                  <span className={`shrink-0 flex items-center justify-center text-sm font-bold transition-all duration-300 ${open ? "text-white rotate-45" : "text-fuchsia-600"}`} aria-hidden>+</span>
                </button>
                <div className={`grid transition-all duration-400 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed max-w-2xl px-3 sm:px-4 pb-4 sm:pb-5">{a}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

const CTABand = () => (
  <section className={`relative ${pad} py-fluid-y overflow-hidden bg-linear-to-br from-indigo-950 via-indigo-900 to-violet-900`}>
    <div aria-hidden className="absolute -top-20 -left-16 w-[20rem] sm:w-104 h-80 sm:h-104 bg-fuchsia-500/20 rounded-full blur-3xl animate-[blob_24s_ease-in-out_infinite]" />
    <div aria-hidden className="absolute -bottom-16 -right-16 w-[18rem] sm:w-[24rem] h-72 sm:h-96 bg-violet-500/20 rounded-full blur-3xl animate-[blob_28s_ease-in-out_infinite_reverse]" />

    <Reveal>
      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <h2 className="font-serif text-fluid-h2 font-light text-white leading-tight mb-3">
          Ready to ship your{" "}
          <em className="italic text-fuchsia-300">first AI agent?</em>
        </h2>
        <p className="text-fluid-body text-white/75 mb-6 sm:mb-7 leading-relaxed">
          Most clients have a working prototype within 2 weeks. Give us a quick call — we&rsquo;ll map your workflow and tell you exactly what an AI agent can do for your business.
        </p>
        <a href="tel:+917416382164" className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 bg-white text-indigo-950 text-xs sm:text-sm font-bold tracking-widest uppercase rounded-full transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-fuchsia-400/40">
          <span>📞</span><span>+91 74163 82164</span>
        </a>
      </div>
    </Reveal>
  </section>
);


/* ─── App ──────────────────────────────────────────────── */

export default function App() {
  useEffect(() => {
    document.title = "AI Agents | CodeFacts Production AI Solutions";
    const setMeta = (n, c) => { let t = document.querySelector(`meta[name="${n}"]`); if (!t) { t = document.createElement("meta"); t.setAttribute("name", n); document.head.appendChild(t); } t.setAttribute("content", c); };
    setMeta("description", "CodeFacts AI Agents — production AI agents for healthcare, sales, and customer communications. n8n + OpenAI workflows, voice agents, document capture, automation pipelines.");
    setMeta("keywords", "CodeFacts AI agents, n8n, OpenAI, voice AI, healthcare AI, document capture, workflow automation");
    let link = document.querySelector("link[rel~='icon']"); if (!link) { link = document.createElement("link"); link.rel = "icon"; document.head.appendChild(link); } link.href = "/images/CodeFacts.png";
  }, []);
  return (
    <>
      <style>{`
        @keyframes fade-up { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes float-y { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
        @keyframes blob { 0%, 100% { transform: translate(0, 0) scale(1); } 33% { transform: translate(40px, -30px) scale(1.1); } 66% { transform: translate(-30px, 20px) scale(0.95); } }
        @keyframes gradient-shift { 0%, 100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
      `}</style>
      <div className="font-sans w-full overflow-x-hidden">
        <main className="w-full">
          <HeroSection />
          <WhatWeBuildSection />
          <CaseStudiesSection />
          <ProcessSection />
          <FAQSection />
          <CTABand />
        </main>
      </div>
    </>
  );
}