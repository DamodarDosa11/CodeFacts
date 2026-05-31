import Link from "next/link";
import { Breadcrumbs, LegalHero } from "@/components/legal/LegalPrimitives";

export const metadata = {
  title: "Sitemap",
  description:
    "Browse the complete site structure of CodeFacts — every page, service, product, and resource on our website, organized by category.",
  alternates: { canonical: "/sitemap" },
  openGraph: {
    title: "CodeFacts Sitemap",
    description: "Complete site structure of CodeFacts.",
    url: "/sitemap",
    type: "website",
  },
  twitter: {
    title: "CodeFacts Sitemap",
    description: "Complete site structure of CodeFacts.",
  },
};

const SITEMAP = [
  {
    id: "company",
    title: "Company",
    description: "Learn who we are, what we stand for, and where we&rsquo;re headed.",
    accent: "from-violet-500 to-fuchsia-500",
    links: [
      { label: "Home",          href: "/",            description: "The CodeFacts homepage" },
      { label: "About Us",      href: "/about",       description: "Our story, mission, and team" },
      { label: "Careers",       href: "/careers",     description: "Open roles and what it&rsquo;s like to work here" },
      { label: "Contact Us",    href: "/contact",     description: "Get in touch with our team" },
      { label: "Case Study",    href: "/case-study",  description: "Featured client success story" },
    ],
  },
  {
    id: "services",
    title: "Services",
    description: "End-to-end software, design, and growth services we offer.",
    accent: "from-fuchsia-500 to-rose-500",
    links: [
      { label: "Web Development",            href: "/web-development",                  description: "Modern web apps & responsive websites" },
      { label: "Mobile App Development",     href: "/mobile-app-development",           description: "Native iOS, Android, and cross-platform apps" },
      { label: "Internet of Things",         href: "/internet-of-things",               description: "IoT firmware, dashboards, and integrations" },
      { label: "UI / UX Design",             href: "/ui-ux-design",                     description: "Product design, design systems, prototypes" },
      { label: "Digital Marketing Services", href: "/digital-marketing-services",       description: "SEO, content, and performance marketing" },
      { label: "Software Development",       href: "/software-development-services",    description: "Custom software for your business" },
      { label: "AI Agents",                  href: "/ai-agents",                        description: "Autonomous AI workflows for your team" },
    ],
  },
  {
    id: "products",
    title: "Products",
    description: "Our suite of business products and ready-to-deploy platforms.",
    accent: "from-cyan-500 to-blue-500",
    links: [
      { label: "ERP",                href: "/erp",          description: "Enterprise resource planning" },
      { label: "CRM",                href: "/crm",          description: "Customer relationship management" },
      { label: "HRMS",               href: "/hrms",         description: "Human resources management" },
      { label: "FMS",                href: "/fms",          description: "Fleet / facility management" },
      { label: "POS",                href: "/pos",          description: "Point of sale system" },
      { label: "E-Commerce",         href: "/ecommerce",    description: "Storefront and commerce stack" },
      { label: "Payment Apps",       href: "/payment-apps", description: "Payment gateway integrations" },
      { label: "Commute App",        href: "/commute-app",  description: "Employee commute platform" },
      { label: "LiftTech",           href: "/liftech",      description: "Lift / elevator solutions" },
      { label: "VenueTech",          href: "/venuetech",    description: "Venue & event management" },
    ],
  },
  {
    id: "blog",
    title: "Blog & Resources",
    description: "Articles, deep-dives, and case write-ups from our team.",
    accent: "from-emerald-500 to-teal-500",
    links: [
      { label: "Blog Home",      href: "/blogs",          description: "All articles" },
      { label: "Featured",       href: "/blogs/featured", description: "Editor&rsquo;s picks" },
      { label: "AI ERP",         href: "/blogs/ai-erp",   description: "AI in enterprise resource planning" },
      { label: "Custom CRM",     href: "/blogs/custom-crm", description: "Building tailor-made CRMs" },
      { label: "Plant UX",       href: "/blogs/plant-ux", description: "UX for industrial &amp; plant systems" },
    ],
  },
  {
    id: "legal",
    title: "Legal & Policies",
    description: "The fine print, governance, and how we handle your data.",
    accent: "from-slate-500 to-indigo-500",
    links: [
      { label: "Terms & Conditions", href: "/terms-and-conditions", description: "Rules for using our services" },
      { label: "Privacy Policy",     href: "/privacy-policy",       description: "How we collect &amp; use data" },
      { label: "Sitemap",            href: "/sitemap",              description: "This page" },
    ],
  },
];

const totalLinks = SITEMAP.reduce((sum, c) => sum + c.links.length, 0);

export default function SitemapPage() {
  return (
    <main className="min-h-screen bg-white">
      <LegalHero
        eyebrow="Site Index"
        title="Site"
        accent="map"
        subtitle="Every page on CodeFacts, organized by category. Use this as a complete index of the site."
      />

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            trail={[
              { label: "Home", href: "/" },
              { label: "Sitemap", href: "/sitemap" },
            ]}
          />

          {/* Quick stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-10 sm:mb-14">
            {[
              { label: "Categories", value: SITEMAP.length },
              { label: "Total pages", value: totalLinks },
              { label: "Services",   value: SITEMAP.find((c) => c.id === "services").links.length },
              { label: "Products",   value: SITEMAP.find((c) => c.id === "products").links.length },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-4 sm:p-5 bg-linear-to-br from-violet-50 to-fuchsia-50 border border-violet-200 rounded-xl text-center"
              >
                <div className="text-2xl sm:text-3xl font-bold text-indigo-950 mb-1">
                  {stat.value}
                </div>
                <div className="text-[10px] sm:text-xs tracking-widest uppercase text-fuchsia-600 font-semibold">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Sticky category jump-nav (desktop) */}
          <div className="hidden lg:flex sticky top-20 z-30 mb-10 backdrop-blur-md bg-white/70 border border-violet-200 rounded-full px-2 py-1.5 shadow-sm w-fit mx-auto">
            {SITEMAP.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="text-xs font-semibold text-slate-600 hover:text-fuchsia-600 px-4 py-2 rounded-full hover:bg-violet-50 transition-all"
              >
                {c.title}
              </a>
            ))}
          </div>

          {/* Category cards */}
          <div className="space-y-12 sm:space-y-16">
            {SITEMAP.map((category) => (
              <section
                key={category.id}
                id={category.id}
                className="scroll-mt-28"
                aria-labelledby={`${category.id}-title`}
              >
                {/* Category header */}
                <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                  <div>
                    <div className={`inline-block w-12 h-1 rounded-full bg-linear-to-r ${category.accent} mb-4`} />
                    <h2
                      id={`${category.id}-title`}
                      className="font-serif text-3xl sm:text-4xl font-light text-indigo-950 leading-tight"
                    >
                      {category.title}
                    </h2>
                    <p
                      className="mt-2 text-slate-600 text-sm sm:text-base max-w-2xl"
                      dangerouslySetInnerHTML={{ __html: category.description }}
                    />
                  </div>
                  <span className="text-xs tracking-widest uppercase text-fuchsia-600 font-semibold sm:shrink-0">
                    {category.links.length} {category.links.length === 1 ? "page" : "pages"}
                  </span>
                </div>

                {/* Link grid */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  {category.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group block h-full p-5 bg-white border border-slate-200 rounded-xl hover:border-fuchsia-400 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
                      >
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <span className="font-semibold text-indigo-950 group-hover:text-fuchsia-600 transition-colors text-[15px] sm:text-base leading-tight">
                            {link.label}
                          </span>
                          <span
                            aria-hidden
                            className="text-fuchsia-400 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all shrink-0"
                          >
                            →
                          </span>
                        </div>
                        <p
                          className="text-xs sm:text-[13px] text-slate-500 leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: link.description }}
                        />
                        <code className="mt-3 inline-block text-[10px] sm:text-[11px] text-slate-400 bg-slate-50 px-2 py-0.5 rounded group-hover:text-fuchsia-500 group-hover:bg-fuchsia-50 transition-colors">
                          {link.href}
                        </code>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          {/* Footer note */}
          <div className="mt-16 sm:mt-20 p-6 sm:p-8 bg-linear-to-br from-violet-50 to-fuchsia-50 border border-violet-200 rounded-2xl text-center">
            <h3 className="font-serif text-xl sm:text-2xl text-indigo-950 mb-2">
              Can&rsquo;t find what you&rsquo;re looking for?
            </h3>
            <p className="text-slate-600 text-sm sm:text-base mb-5 max-w-xl mx-auto">
              Reach out to our team and we&rsquo;ll point you in the right direction.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-950 hover:bg-fuchsia-600 text-white text-sm font-semibold rounded-full transition-colors"
            >
              Contact us <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}