"use client";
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
            Lift Service Tech
          </div>
          <h1 className="mt-5 text-fluid-h1 font-serif font-light text-white leading-[1.1] animate-[fade-up_0.7s_0.1s_ease-out_both]">
            We Built{" "}
            <span className="relative inline-block italic font-medium text-yellow-300">
              AyPaSa Liftech
              <svg className="absolute left-0 -bottom-2 w-full" viewBox="0 0 300 12" fill="none" aria-hidden>
                <path d="M2 8 Q 75 2, 150 6 T 298 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-yellow-300/70" />
              </svg>
            </span>
            <br />A Smart Platform for Lift Service Companies
          </h1>
          <p className="mt-5 sm:mt-6 text-fluid-body text-white/80 leading-relaxed max-w-xl mx-auto lg:mx-0 animate-[fade-up_0.7s_0.25s_ease-out_both]">
            CodeFacts designed and developed a full-stack lift service management platform for AyPaSa Liftech — replacing paper job cards and missed AMC renewals with one intelligent system that tracks technicians, manages contracts, and digitises every service visit.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start animate-[fade-up_0.7s_0.4s_ease-out_both]">
            <a href="#contact" className="group relative inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 bg-yellow-300 text-slate-900 text-xs font-bold tracking-widest uppercase rounded-full overflow-hidden transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-yellow-400/50">
              <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="relative z-10">Build My Lift Service Platform</span>
              <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
          <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-white/15 grid grid-cols-3 gap-2 sm:gap-4 md:gap-6 xl:gap-8 animate-[fade-up_0.8s_0.55s_ease-out_both]">
            {[["500+", "Lifts Tracked"], ["1 Week", "Free Trial"], ["₹16/Day", "Per Technician"]].map(([n, l]) => (
              <div key={l} className="text-center lg:text-left">
                <div className="font-serif text-fluid-h3 text-white leading-tight">{n}</div>
                <div className="text-[9px] sm:text-[10px] md:text-xs text-white/60 tracking-wider mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — desktop frame with responsive sizing */}
        <div className="relative flex items-center justify-center py-6 sm:py-8 animate-[fade-up_0.9s_0.3s_ease-out_both]">
          <div aria-hidden className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-64 sm:w-72 md:w-80 h-64 sm:h-72 md:h-80 bg-yellow-300/25 rounded-full blur-3xl animate-pulse" />
          </div>

          <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl" style={{ aspectRatio: "1536 / 1024", animation: "float-y 7s ease-in-out infinite" }}>

            <div className="absolute overflow-hidden bg-white" style={{ top: "17.19%", left: "15.17%", width: "69.60%", height: "60.35%" }}>
              <div className="w-full h-full flex flex-col">
                <div className="bg-slate-100 px-1.5 sm:px-2 py-1 sm:py-1.5 flex items-center gap-1 border-b border-slate-200 shrink-0">
                  <span className="w-1 sm:w-1.5 h-1 sm:h-1.5 rounded-full bg-red-400" />
                  <span className="w-1 sm:w-1.5 h-1 sm:h-1.5 rounded-full bg-yellow-400" />
                  <span className="w-1 sm:w-1.5 h-1 sm:h-1.5 rounded-full bg-green-400" />
                  <span className="ml-1 bg-slate-200/70 rounded px-1 sm:px-1.5 py-0.5 text-[6px] sm:text-[7px] text-slate-500 font-mono truncate max-w-[70%]">liftech.aypasa.com/#/admin/dashboard</span>
                </div>

                <div className="flex flex-1 min-h-0">
                  <div className="w-14 sm:w-18 md:w-20 bg-violet-50 border-r border-violet-100 py-1.5 sm:py-2 shrink-0 overflow-hidden">
                    <div className="px-1.5 sm:px-2 pb-1 sm:pb-1.5 border-b border-violet-100 mb-1">
                      <span className="font-serif text-[7px] sm:text-[8px] text-violet-700 tracking-wider truncate block">LIFTECH</span>
                    </div>
                    {[["⊞", "Dashboard", true], ["👷", "Technicians", false], ["📋", "Job Cards", false], ["📅", "AMC", false], ["👤", "Customers", false], ["💰", "Billing", false], ["📍", "Tracker", false]].map(([ic, label, active]) => (
                      <div key={label} className={`flex items-center gap-1 px-1.5 sm:px-2 py-0.5 text-[6px] sm:text-[7px] ${active ? "bg-violet-100 text-violet-700" : "text-slate-500"}`}>
                        <span className="shrink-0">{ic}</span>
                        <span className="truncate">{label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex-1 p-1 sm:p-1.5 bg-white min-w-0 overflow-hidden">
                    <div className="grid grid-cols-2 gap-0.5 sm:gap-1 mb-1 sm:mb-1.5">
                      {[["TOTAL JOBS", "12"], ["PENDING", "06"], ["RENEWALS", "01"], ["ONLINE", "08"]].map(([l, v]) => (
                        <div key={l} className="bg-violet-50 border border-violet-100 rounded p-0.5 sm:p-1 overflow-hidden">
                          <div className="text-[5px] sm:text-[6px] text-slate-500 uppercase tracking-wider truncate">{l}</div>
                          <div className="font-serif text-[9px] sm:text-[10px] text-violet-700 leading-none mt-0.5 truncate">{v}</div>
                        </div>
                      ))}
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded overflow-hidden">
                      <div className="grid grid-cols-4 bg-violet-100 px-0.5 sm:px-1 py-0.5 gap-0.5">
                        <div className="text-[5px] sm:text-[6px] uppercase text-violet-700 truncate">Job ID</div>
                        <div className="text-[5px] sm:text-[6px] uppercase text-violet-700 truncate">Customer</div>
                        <div className="text-[5px] sm:text-[6px] uppercase text-violet-700 truncate">Technician</div>
                        <div className="text-[5px] sm:text-[6px] uppercase text-violet-700 truncate">Status</div>
                      </div>
                      {[
                        ["JC-1042", "Sunrise", "Ravi K.", "In Progress", "bg-amber-100 text-amber-700"],
                        ["JC-0057", "Pearl", "Priya S.", "Completed", "bg-green-100 text-green-700"],
                        ["JC-0103", "Garden", "Amit Y.", "Assigned", "bg-blue-100 text-blue-700"],
                      ].map(([j, c, t, s, col]) => (
                        <div key={j} className="grid grid-cols-4 px-0.5 sm:px-1 py-0.5 gap-0.5 border-t border-slate-200 text-[6px] sm:text-[7px] text-slate-600 items-center">
                          <div className="truncate">{j}</div>
                          <div className="truncate">{c}</div>
                          <div className="truncate">{t}</div>
                          <div><span className={`px-0.5 sm:px-1 rounded-full text-[4px] sm:text-[5px] font-semibold ${col} whitespace-nowrap`}>{s}</span></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <img src="/images/desktop-frame.png" alt="Desktop frame" className="absolute inset-0 w-full h-full object-fill pointer-events-none z-10" loading="lazy" decoding="async"/>

            {/* Tiles — responsive positioning, scale down on mobile */}
            <div aria-hidden className="absolute z-20 -top-3 sm:-top-5 -left-2 sm:-left-6 bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl p-2 sm:p-3 animate-[float-y_6s_ease-in-out_infinite] w-36 sm:w-44">
              <div className="flex items-center gap-2">
                <div className="text-[10px] sm:text-xs shrink-0">🔔</div>
                <div className="text-left min-w-0">
                  <div className="text-[9px] sm:text-[10px] font-semibold text-slate-800 truncate">New job card</div>
                  <div className="text-[8px] sm:text-[9px] text-slate-500 truncate">JC-1042 · now</div>
                </div>
              </div>
            </div>

            <div aria-hidden className="absolute z-20 -bottom-3 sm:-bottom-5 -right-1 sm:-right-4 bg-yellow-300 rounded-xl shadow-2xl shadow-yellow-400/40 px-3 sm:px-4 py-2 sm:py-3 animate-[float-y_7s_ease-in-out_infinite_1s]">
              <div className="text-[9px] sm:text-[10px] font-bold text-slate-900 tracking-wider uppercase">Lighthouse</div>
              <div className="font-serif text-lg sm:text-2xl text-slate-900 leading-none mt-0.5 sm:mt-1">98</div>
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
          <h2 className="font-serif text-fluid-h2 font-light text-white leading-tight">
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
                <div className="relative w-full h-full bg-linear-to-br from-yellow-300 to-amber-400 rounded-full flex items-center justify-center text-slate-900 font-serif text-lg sm:text-xl font-semibold shadow-lg shadow-yellow-500/20 transition-transform duration-300 group-hover:scale-110">{n}</div>
              </div>
              <h3 className="font-serif text-fluid-h3 md:text-xl text-white mb-2 sm:mb-3">{title}</h3>
              <p className="text-xs sm:text-sm text-white/60 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const logoBarItems = ["Lift Service Companies", "Building Maintenance", "Elevator Contractors", "AMC Service Providers", "Property Management"];
const problems = [["📋", "Paper job cards get lost no backup, no service history"], ["📍", "No visibility into where field technicians actually are"], ["📅", "Missed AMC renewals quietly leak yearly revenue"], ["📞", "Customer complaints fall through the cracks daily"], ["🧾", "Manual billing with GST calculations takes hours"]];
const solutions = ["Digital job cards updated in real time from the field", "Live GPS tracking of every technician on a single map", "Auto-reminders before every AMC contract expires", "Centralised complaint system with status tracking", "Encrypted customer & technician databases with PIN-protected access", "Mobile app for technicians + admin dashboard for owners", "One-click billing summaries with GST built in"];
const features = [
  ["🛠️", "Inspection Management", "Schedule, track and document every lift inspection digitally. Complete service history at your fingertips."],
  ["📍", "Technician Tracking", "Real-time GPS location of every field technician. See who's free, who's on-site, and response times."],
  ["📋", "Job Card Management", "Generate digital job cards for complaints and routine visits. Updates flow live from the technician's phone."],
  ["📅", "AMC Management", "Track every maintenance contract, lift specifications, visit frequency, and auto-remind before expiry."],
  ["👤", "Customer Management", "Single source of truth for customer records, lift inventory, contact details and service history."],
  ["💰", "Billing Management", "Auto-generate invoices with GST. Payment summaries, AMC charges, and one-off service billing in one place."],
];
const mockupSidebar = [["⊞", "Dashboard", true], ["👷", "Technicians", false], ["📋", "Job Cards", false], ["📅", "AMC Contracts", false], ["👤", "Customers", false], ["💰", "Billing", false], ["📍", "Live Tracker", false]];
const mockupStats = [["TOTAL JOB CARDS", "12"], ["PENDING TASKS", "06"], ["RENEWALS DUE", "01"], ["TECHNICIANS ONLINE", "08"]];
const mockupRows = [["JC-1042 · Sunrise Apartments", "Lift door sensor issue", "Ravi Kumar", "inprogress"], ["JC-0057 · Pearl Towers", "Quarterly inspection", "Priya Singh", "completed"], ["JC-0103 · Garden Residency", "Cabin light replacement", "Amit Yadav", "assigned"]];
const testimonials = [
  ["Mahesh Reddy", "Owner, Skyline Elevator Services — Hyderabad", "We used to lose two AMCs every quarter just because nobody tracked renewal dates. The auto-reminder system has plugged that leak completely. Onboarding took less than a week."],
  ["Anita Krishnan", "Operations Head, EliteLift Maintenance — Bangalore", "Live technician tracking changed how we run dispatch. We can see who is closest to a complaint and assign instantly. Customer response times are down by more than half."],
  ["Vikram Joshi", "Director, Apex Lift Solutions — Chennai", "Digital job cards mean every visit is documented with photos and signatures. No more arguments about what was serviced. Billing with GST is a one-click affair now."],
];
const ads = [
  ["FOR LIFT SERVICE COMPANIES", "Get a Digital Brain for Your Operations", "We build technician trackers, job card systems, and AMC management dashboards tailored to your business just like we did for AYPASA LIFTECH.", "Talk to CodeFacts →"],
  ["TRACK EVERY TECHNICIAN LIVE", "Real-Time GPS. Faster Response.", "CodeFacts can build you a live tracker showing every field technician on one map. Dispatch smarter, respond faster, customers happier.", "Request a Demo Build →"],
  ["NEVER MISS AN AMC RENEWAL", "Auto-Reminders. Recurring Revenue.", "We build auto-tracking AMC systems with expiry alerts, GST-ready billing, and contract dashboards. Stop leaving money on the table.", "Contact CodeFacts →"],
];
const footerLinks = [["Our Work", "#features"], ["Services", "#features"], ["Contact", "#contact"]];

export default function App() {
  // Note: SEO metadata for this page is now handled in app/liftech/layout.jsx
  // via Next.js native metadata API — no runtime DOM mutation needed.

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
          <Reveal><LogoBar label="CodeFacts builds for" items={logoBarItems} theme={themes.purple} /></Reveal>
          <Reveal><Problem eyebrow="The Problem We Solved" title="AyPaSa Liftech Was Running Lift Service the" titleEm="Manual Way" description="Every lost job card, missed AMC renewal, or untracked technician was money quietly walking out the door. CodeFacts stepped in to digitise it." problems={problems} solutionTitle="How CodeFacts Built the Solution" solutions={solutions} theme={themes.orange} /></Reveal>
          <Reveal><Features eyebrow="What We Delivered" title="Features CodeFacts Built" titleEm="Into AyPaSa Liftech" items={features} theme={themes.yellow} /></Reveal>
          <ProcessSection />
          <Reveal><Mockup eyebrow="Live Platform Preview" title="Clean. Powerful." titleEm="Effortless." description="Every detail is designed for lift service operators — not generic field-service software bent into shape for elevators." url="liftech.aypasa.com/#/admin/dashboard" brandName="AYPASA LIFTECH" sidebar={mockupSidebar} stats={mockupStats} tableHeaders={["Job Card", "Complaint", "Technician", "Status"]} tableRows={mockupRows} theme={themes.purple} /></Reveal>
          <Reveal><Testimonials eyebrow="What AYPASA LIFTECH's Clients Say" title="Lift Service Businesses That Loved the" titleEm="Platform We Built" items={testimonials} theme={themes.orange} /></Reveal>
          <Reveal><Ads eyebrow="We Do This For Your Business Too" title="Need a" titleEm="Custom Platform Like AyPaSa Liftech?" description="CodeFacts specialises in building smart management platforms for lift service companies, elevator contractors, and AMC providers. Here's what we can create for you." items={ads} theme={themes.yellow} /></Reveal>
        </main>
      </div>
    </>
  );
}