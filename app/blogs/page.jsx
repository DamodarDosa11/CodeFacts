"use client";
import Link from "next/link";
import React, { useEffect, useState, useRef } from "react";
import { FiArrowUpRight, FiClock, FiUser } from "react-icons/fi";
import { themes } from "@/components/themes/themes";

const pagePad = "px-fluid-x";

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

const SectionTag = ({ children, theme = themes.blue, dark = false, accentColor = "bg-blue-500" }) => (
  <span
    className={
      dark
        ? `inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-1.5 text-[11px] tracking-[2px] uppercase text-white rounded-full mb-4 w-fit`
        : `inline-flex items-center gap-2 ${theme.background} border ${theme.border} px-4 py-1.5 text-[11px] tracking-[2px] uppercase ${theme.text} rounded-full mb-4 w-fit`
    }
  >
    <span className="relative flex h-1.5 w-1.5">
      <span className={`absolute inline-flex h-full w-full rounded-full ${dark ? accentColor : `bg-linear-to-r ${theme.primary}`} opacity-75 animate-ping`} />
      <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${dark ? accentColor : `bg-linear-to-r ${theme.primary}`}`} />
    </span>
    {children}
  </span>
);

const categories = ["All", "AI & ML", "IoT", "Industry"];

const featuredPost = {
  title: "Why Every Startup Should Build Their MVP on the Cloud — Not on a Server",
  excerpt: "Six things we learned scaling 30+ MVPs from idea to product-market fit, and why we never recommend dedicated servers for early-stage products anymore.",
  author: "Arun Reddy",
  date: "April 22, 2026",
  readTime: "8 min read",
  category: "Cloud",
  emoji: "☁️",
  gradient: "from-blue-500 via-cyan-500 to-sky-500",
  slug: "featured",
};

const posts = [
  { title: "How AI is Reshaping ERP — A 2026 Field Guide", excerpt: "Real examples from manufacturing and retail clients who replaced manual reporting with AI-driven dashboards.", author: "Kavita Menon", date: "April 18, 2026", readTime: "6 min read", category: "AI & ML", emoji: "🤖", gradient: "from-violet-500 via-fuchsia-500 to-rose-500", slug: "ai-erp" },
  { title: "The Real Cost of Custom CRM vs. Salesforce", excerpt: "An honest breakdown of when off-the-shelf wins, when custom wins, and why the answer is rarely what vendors tell you.", author: "Vikram Shah", date: "April 12, 2026", readTime: "7 min read", category: "Industry", emoji: "📊", gradient: "from-amber-500 via-orange-500 to-rose-500", slug: "custom-crm" },
  { title: "Designing for Plant Operators, Not Designers", excerpt: "What we learned building dashboards for factory floor staff that don't speak the language of typical SaaS UI.", author: "Priya Iyer", date: "April 8, 2026", readTime: "5 min read", category: "IoT", emoji: "🏭", gradient: "from-emerald-500 via-teal-500 to-cyan-500", slug: "plant-ux" },
];

const Page = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts = activeCategory === "All" ? posts : posts.filter(p => p.category === activeCategory);

  return (
    <>
      <style>{`
        @keyframes fade-up { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes blob { 0%, 100% { transform: translate(0, 0) scale(1); } 33% { transform: translate(40px, -30px) scale(1.1); } 66% { transform: translate(-30px, 20px) scale(0.95); } }
        @keyframes mesh { 0%, 100% { transform: translate(0, 0) scale(1) rotate(0deg); } 25% { transform: translate(30px, -20px) scale(1.05) rotate(2deg); } 50% { transform: translate(-10px, 40px) scale(0.95) rotate(-1deg); } 75% { transform: translate(-30px, -10px) scale(1.02) rotate(1deg); } }
        @keyframes gradient-shift { 0%, 100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
      `}</style>

      <div className="overflow-x-hidden bg-slate-50 min-h-screen font-sans">

        {/* ═══ HERO ═══ */}
        <section className={`relative ${pagePad} pt-fluid-hero-pt pb-fluid-hero-pb overflow-hidden`}
          style={{ background: "linear-gradient(135deg, #eff6ff 0%, #f0f9ff 50%, #ecfeff 100%)" }}>
          <div aria-hidden className="absolute -top-20 -right-20 w-120 h-120 bg-blue-300/40 rounded-full blur-3xl animate-[mesh_28s_ease-in-out_infinite]" />
          <div aria-hidden className="absolute top-1/3 -left-20 w-104 h-104 bg-cyan-300/35 rounded-full blur-3xl animate-[mesh_32s_ease-in-out_infinite_reverse]" />

          <div className="relative z-10 max-w-5xl mx-auto text-center">
            <SectionTag theme={themes.blue}>Insights & Updates</SectionTag>
            <h1 className="font-serif text-fluid-h1 font-light text-slate-800 leading-tight mb-6">
              The CodeFacts{" "}
              <span className="relative inline-block">
                <em className="italic text-transparent bg-clip-text bg-linear-to-r from-blue-600 via-cyan-600 to-sky-600">Blog</em>
                <svg className="absolute left-0 -bottom-1 w-full" viewBox="0 0 300 12" fill="none" aria-hidden>
                  <path d="M2 8 Q 75 2, 150 6 T 298 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-cyan-400" />
                </svg>
              </span>
            </h1>
            <p className="text-fluid-body text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Field notes, deep-dives, and honest takes from the team building software for startups, scale-ups and enterprises across India.
            </p>
          </div>
        </section>

        {/* ═══ FEATURED POST ═══ */}
        <Reveal>
          <section className={`${pagePad} -mt-8 sm:-mt-12 relative z-10`}>
            <div className="max-w-6xl mx-auto">
              <Link
                href={`/blogs/${featuredPost.slug}`}
                className="group block w-full text-left relative rounded-3xl overflow-hidden shadow-2xl shadow-blue-950/30 cursor-pointer"
                style={{ backgroundImage: `linear-gradient(135deg, #0a1128 0%, #0c2d55 50%, #0369a1 100%)` }}>
                <div aria-hidden className={`absolute -top-20 -right-20 w-96 h-96 bg-linear-to-br ${featuredPost.gradient} opacity-30 rounded-full blur-3xl animate-[blob_22s_ease-in-out_infinite]`} />
                <div aria-hidden className="absolute bottom-0 left-0 w-72 h-72 bg-amber-300/15 rounded-full blur-3xl animate-[blob_26s_ease-in-out_infinite_reverse]" />

                <div className="relative z-10 grid md:grid-cols-2 gap-8 p-8 sm:p-10 md:p-14 items-center">
                  <div>
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-[10px] uppercase tracking-widest text-amber-300 mb-5">
                      ⭐ Featured · {featuredPost.category}
                    </span>
                    <h2 className="font-serif text-fluid-h2 font-light text-white leading-tight mb-4 group-hover:text-amber-100 transition-colors">
                      {featuredPost.title}
                    </h2>
                    <p className="text-white/70 text-fluid-body leading-relaxed mb-6">{featuredPost.excerpt}</p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-white/60">
                      <span className="flex items-center gap-1.5"><FiUser size={12} />{featuredPost.author}</span>
                      <span className="flex items-center gap-1.5"><FiClock size={12} />{featuredPost.readTime}</span>
                      <span>{featuredPost.date}</span>
                    </div>
                    <div className="mt-6 inline-flex items-center gap-2 text-amber-300 text-sm font-bold tracking-wider uppercase group-hover:gap-3 transition-all">
                      Read full article
                      <FiArrowUpRight size={16} className="group-hover:rotate-45 transition-transform duration-300" />
                    </div>
                  </div>
                  <div className="relative aspect-square max-w-sm mx-auto w-full">
                    <div aria-hidden className={`absolute inset-0 bg-linear-to-br ${featuredPost.gradient} rounded-3xl blur-2xl opacity-50`} />
                    <div className={`relative h-full bg-linear-to-br ${featuredPost.gradient} rounded-3xl flex items-center justify-center text-9xl shadow-2xl`}>
                      {featuredPost.emoji}
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </section>
        </Reveal>

        {/* ═══ CATEGORY FILTER + POSTS GRID ═══ */}
        <Reveal>
          <section className={`relative ${pagePad} py-fluid-y overflow-hidden`}>
            <div aria-hidden className="absolute top-1/4 -right-20 w-96 h-96 bg-violet-100/50 rounded-full blur-3xl" />
            <div aria-hidden className="absolute bottom-0 -left-20 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-7xl mx-auto">
              <div className="flex flex-wrap gap-2 mb-10 justify-center">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                      activeCategory === cat
                        ? "bg-slate-900 text-white shadow-lg shadow-slate-900/30 -translate-y-0.5"
                        : "bg-white text-slate-600 border border-slate-200 hover:border-slate-400 hover:-translate-y-0.5"
                    }`}>
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
                {filteredPosts.map((post, i) => (
                  <Link
                    key={post.slug}
                    href={`/blogs/${post.slug}`}
                    className="group text-left bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col"
                    style={{ animation: `fade-up 0.6s ${i * 0.08}s ease-out both` }}>
                    <div className={`relative h-44 bg-linear-to-br ${post.gradient} flex items-center justify-center overflow-hidden`}>
                      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />
                      <span className="relative text-7xl group-hover:scale-110 transition-transform duration-500">{post.emoji}</span>
                      <span className="absolute top-3 right-3 px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-700">{post.category}</span>
                    </div>
                    <div className="p-5 sm:p-6 flex-1 flex flex-col">
                      <h3 className="font-serif text-lg sm:text-xl text-slate-800 leading-tight mb-2 group-hover:text-blue-600 transition-colors">{post.title}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-xs text-slate-400 pt-4 border-t border-slate-100">
                        <span className="flex items-center gap-1.5"><FiUser size={11} />{post.author}</span>
                        <span className="flex items-center gap-1.5"><FiClock size={11} />{post.readTime}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {filteredPosts.length === 0 && (
                <div className="text-center py-20 text-slate-400">
                  <div className="text-5xl mb-3">📭</div>
                  <p className="font-serif text-xl">No posts in this category yet.</p>
                </div>
              )}
            </div>
          </section>
        </Reveal>

        {/* ═══ NEWSLETTER CTA ═══ */}
        <Reveal>
          <section className={`${pagePad} py-fluid-y`}>
            <div className="relative rounded-3xl p-6 sm:p-10 md:p-14 overflow-hidden shadow-2xl shadow-blue-950/50 max-w-5xl mx-auto"
              style={{ backgroundImage: "linear-gradient(135deg, #0a1128 0%, #0c2d55 30%, #0369a1 65%, #0891b2 100%)" }}>
              <div aria-hidden className="absolute top-0 right-0 w-72 h-72 bg-cyan-400/25 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3 animate-[mesh_24s_ease-in-out_infinite]" />
              <div aria-hidden className="absolute bottom-0 left-0 w-64 h-64 bg-amber-300/15 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 animate-[mesh_28s_ease-in-out_infinite_reverse]" />

              <div className="relative z-10 text-center max-w-2xl mx-auto">
                <h2 className="font-serif text-fluid-h2 font-light text-white leading-tight mb-4">
                  Get One Solid Read{" "}
                  <span className="italic text-transparent bg-clip-text bg-linear-to-r from-amber-200 via-cyan-200 to-sky-200">Every Two Weeks</span>
                </h2>
                <p className="text-white/80 text-fluid-body leading-relaxed mb-7">
                  No spam, no marketing fluff. Just one technical deep-dive or industry breakdown sent every other Friday.
                </p>
                <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                  <input type="email" placeholder="you@company.com" required
                    className="flex-1 bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/50 px-5 py-3.5 rounded-full text-sm outline-none focus:border-amber-300 focus:ring-1 focus:ring-amber-300 transition" />
                  <button type="submit"
                    className="group relative inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-amber-300 text-slate-900 text-xs font-bold tracking-widest uppercase rounded-full overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-amber-300/50 cursor-pointer">
                    <span className="relative z-10">Subscribe</span>
                    <FiArrowUpRight size={14} className="relative z-10 group-hover:rotate-45 transition-transform duration-300" />
                  </button>
                </form>
              </div>
            </div>
          </section>
        </Reveal>

      </div>
    </>
  );
};

export default Page;