'use client'
import { useState } from "react";

const offerings = [
  {
    id: "internet-of-things",
    label: "Internet of Things",
    title: "Internet of Things",
    description:
      'CodeFacts enables "smart" operations by bridging the gap between hardware and software. They assist businesses in collecting, storing, and analyzing sensor data to create connected ecosystems that improve operational visibility and automation.',
    services: [
      "IoT Consulting and Strategy",
      "Smart Operation Deployment",
      "Sensor Data Analytics",
      "Connected Device Integration",
      "Real-Time Monitoring Solutions",
    ],
  },
  {
    id: "web-development",
    label: "Web Development",
    title: "Web Development",
    description:
      "As a trusted partner for bespoke digital transformation, CodeFacts delivers robust, scalable, and intuitive web applications. They leverage cross-industry expertise to unlock high-level functionality, ensuring businesses thrive in a competitive digital frontier with performance-oriented architecture.",
    services: [
      "Custom Web Application Development",
      "Bespoke Business Logic Integration",
      "Scalable Architecture Design",
      "Cross-Industry Functional Solutions",
      "Enterprise-Grade Web Portals",
    ],
  },
  {
    id: "mobile-app-development",
    label: "Mobile App Development",
    title: "Mobile App Development",
    description:
      "CodeFacts helps brands navigate the mobile landscape by transforming complex ideas into powerful applications optimized for user experience. Their team utilizes deep technical acumen and design prowess to ensure a mobile presence that resonates with the target audience and excels in performance.",
    services: [
      "iOS and Android App Engineering",
      "Performance-Optimized Mobile Solutions",
      "User Experience (UX) Focused Design",
      "Cross-Platform Development",
      "App Store Optimization & Deployment",
    ],
  },
  {
    id: "saas-product",
    label: "SaaS Product",
    title: "SaaS Product",
    description:
      "Focused on unlocking unparalleled scalability and efficiency, CodeFacts engineers cutting-edge cloud-based Software-as-a-Service solutions. They blend innovation with reliability to deliver products that streamline internal operations, foster global collaboration, and propel long-term business growth.",
    services: [
      "Cloud-Native SaaS Architecture",
      "Multi-Tenant Solution Design",
      "SaaS Strategy and Roadmap Consulting",
      "Subscription & Payment Integration",
      "Continuous Reliability & Security Updates",
    ],
  },
  {
    id: "ui-ux-design",
    label: "UI/UX Design",
    title: "UI/UX Design",
    description:
      "CodeFacts transforms digital interfaces into standout experiences where aesthetic meets functionality. Their design philosophy centers on intuitive, user-centric solutions that captivate and retain users, driving measurable engagement through every click, swipe, and interaction.",
    services: [
      "User-Centric Interface Design",
      "Intuitive User Journey Mapping",
      "Interactive Prototyping",
      "Visual Identity & Branding Integration",
      "Usability Testing and Optimization",
    ],
  },
  {
    id: "digital-marketing",
    label: "Digital Marketing",
    title: "Digital Marketing",
    description:
      "To amplify online presence, CodeFacts provides comprehensive marketing solutions strategically engineered to capture and convert audiences. By fusing creativity with data analytics, they spawn measurable campaigns that ignite brand growth and establish a dominant digital footprint.",
    services: [
      "Data-Driven Campaign Strategy",
      "Search Engine Optimization (SEO)",
      "Brand Engagement & Growth Analytics",
      "Conversion Rate Optimization",
      "Target Audience Engagement Solutions",
    ],
  },
];

// Bullet
const Bullet = () => (
  <span
    className="mt-1.5 shrink-0 inline-block w-2 h-2 sm:w-2.5 sm:h-2.5 bg-linear-to-r from-violet-500 to-cyan-400"
    style={{ clipPath: "polygon(0 0, 0 100%, 100% 50%)" }}
  />
);

export default function OfferingsSection() {
  const [activeId, setActiveId] = useState(offerings[0].id);

  const active = offerings.find((o) => o.id === activeId) || offerings[0];

  const mid = Math.ceil(active.services.length / 2);
  const col1 = active.services.slice(0, mid);
  const col2 = active.services.slice(mid);

  return (
    <section className="relative overflow-hidden bg-white border border-violet-200 rounded-2xl px-3 pt-8 pb-3 sm:px-6 sm:pt-12 sm:pb-6 lg:px-10 lg:pt-14 lg:pb-6 mt-6 sm:mt-10 shadow-sm">

      {/* Decorative arcs — hidden below sm to avoid noise on phones */}
      <div className="pointer-events-none absolute -right-28 -top-20 h-105 w-105 rounded-full border-17 border-violet-200/60 hidden sm:block" />
      <div className="pointer-events-none absolute right-0 top-8 h-115 w-115 rounded-full border-11 border-cyan-200/40 hidden sm:block" />

      <div className="relative z-10 mx-auto max-w-5xl">

        {/* MOBILE (< sm) — pill tabs above content card */}
        <div className="sm:hidden">
          <div className="mb-4 flex flex-wrap gap-1.5">
            {offerings.map((o) => (
              <button
                key={o.id}
                onClick={() => setActiveId(o.id)}
                className={`group relative overflow-hidden rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold tracking-wide transition-all duration-300 ${
                  activeId === o.id
                    ? "border-violet-500 bg-linear-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-300/30"
                    : "border-violet-200 text-violet-600 bg-violet-50 hover:border-violet-400 hover:text-violet-800 hover:bg-violet-100"
                }`}
              >
                <span className="absolute inset-0 bg-linear-to-r from-violet-100/60 to-cyan-50/40 scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100" />
                <span className="relative z-10">{o.label}</span>
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-violet-50/50 border border-violet-200 p-4">
            <h2 className="mb-2 font-serif text-fluid-h3 text-slate-800 font-light">{active.title}</h2>
            <p className="mb-3 text-fluid-small text-slate-500 leading-relaxed">{active.description}</p>
            <ul className="space-y-1.5">
              {active.services.map((s) => (
                <li key={s} className="flex gap-2 text-fluid-small text-slate-600">
                  <Bullet />
                  <p>{s}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* TABLET (sm – lg) */}
        <div className="hidden sm:block lg:hidden">
          <div className="mb-4 flex flex-wrap gap-2">
            {offerings.map((o) => (
              <button
                key={o.id}
                onClick={() => setActiveId(o.id)}
                className={`group relative overflow-hidden rounded-lg border px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-300 ${
                  activeId === o.id
                    ? "border-violet-500 bg-linear-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-300/30"
                    : "border-violet-200 text-violet-600 bg-violet-50 hover:border-violet-400 hover:text-violet-800 hover:bg-violet-100"
                }`}
              >
                <span className="absolute inset-0 bg-linear-to-r from-violet-100/60 to-cyan-50/40 scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100" />
                <span className="relative z-10">{o.label}</span>
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-violet-50/50 border border-violet-200 p-6">
            <h2 className="mb-3 font-serif text-fluid-h3 text-slate-800 font-light">{active.title}</h2>
            <p className="mb-5 text-fluid-body text-slate-500 leading-relaxed">{active.description}</p>
            <ul className="space-y-2">
              {active.services.map((s) => (
                <li key={s} className="flex gap-2 text-fluid-body text-slate-600">
                  <Bullet />
                  <p>{s}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* DESKTOP (lg+) — sidebar tabs */}
        <div className="hidden lg:flex rounded-xl bg-violet-50/40 border border-violet-200 overflow-hidden">
          <nav className="w-[22%] xl:w-[20%] min-w-40 max-w-55 border-r border-violet-200 shrink-0">
            {offerings.map((o) => (
              <button
                key={o.id}
                onClick={() => setActiveId(o.id)}
                className={`group relative overflow-hidden cursor-pointer block w-full px-5 py-3.5 text-left text-xs font-semibold tracking-wide transition-all duration-300 ${
                  activeId === o.id
                    ? "bg-linear-to-r from-violet-100 to-cyan-50 text-violet-700 border-r-2 border-violet-500"
                    : "text-slate-500 hover:text-violet-700 hover:bg-violet-50"
                }`}
              >
                <span className="absolute inset-0 bg-linear-to-r from-violet-100/60 to-cyan-50/30 scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100" />
                <span className="relative z-10">{o.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex-1 p-8 bg-white">
            <h2 className="mb-4 font-serif text-xl font-light text-slate-800">{active.title}</h2>
            <p className="mb-6 text-sm text-slate-500 leading-relaxed">{active.description}</p>

            <div className="grid grid-cols-2 gap-6">
              <ul>
                {col1.map((s) => (
                  <li key={s} className="flex gap-2 text-sm py-1.5 text-slate-600">
                    <Bullet />
                    <p>{s}</p>
                  </li>
                ))}
              </ul>
              <ul>
                {col2.map((s) => (
                  <li key={s} className="flex gap-2 text-sm py-1.5 text-slate-600">
                    <Bullet />
                    <p>{s}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
