"use client";

import { useEffect, useState, useRef } from "react";
const pad = "px-fluid-x";
const APPLY_ENDPOINT = "/api/apply";
const scrollDirRef = {
  current: "down",
  lastY: 0,
};
if (typeof window !== "undefined" && !window.__cfScrollDirListenerAttached) {
  window.__cfScrollDirListenerAttached = true;
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      scrollDirRef.current = y > scrollDirRef.lastY ? "down" : "up";
      scrollDirRef.lastY = y;
    },
    {
      passive: true,
    },
  );
}
const gmailComposeUrl = (to = "codefactsitsolutions@gmail.com", subject = "", body = "") => {
  const base = "https://mail.google.com/mail/?view=cm";
  const params = new URLSearchParams({ to, su: subject, body });
  return `${base}&${params.toString()}`;
};
const Reveal = ({ children, delay = 0, className = "" }) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [enterDir, setEnterDir] = useState("down");
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fallback = setTimeout(() => setInView(true), 1500);
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setEnterDir(scrollDirRef.current);
          setInView(true);
          obs.disconnect();
          clearTimeout(fallback);
        }
      },
      {
        threshold: 0.01,
        rootMargin: "0px 0px -40px 0px",
      },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      clearTimeout(fallback);
    };
  }, []);
  const hidden = enterDir === "down" ? "translate-y-10" : "-translate-y-10";
  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : `opacity-0 ${hidden}`} ${className}`}
    >
      {children}
    </div>
  );
};
const perks = [
  {
    icon: "🤖",
    title: "Real AI work",
    desc: "You'll ship production AI agents, not prototypes. Healthcare, recruitment, voice — real domains, real impact.",
  },
  {
    icon: "🎯",
    title: "Direct ownership",
    desc: "No bureaucracy, no managers between you and the product. Your name is on what you build.",
  },
  {
    icon: "🏠",
    title: "Hybrid flexibility",
    desc: "Hyderabad office 2-3 days a week, remote the rest. Most of the team prefers Tuesday-Thursday in office.",
  },
  {
    icon: "📚",
    title: "₹25,000 learning budget",
    desc: "Annual budget for courses, books, conferences. We've sent team to PyCon, Voice AI Summit, AI Engineer Summit.",
  },
  {
    icon: "⚙️",
    title: "Modern tools, no friction",
    desc: "Latest hardware, premium AI subscriptions (Claude Max, GPT Pro, Cursor), high-bandwidth internet.",
  },
  {
    icon: "💰",
    title: "Transparent pay",
    desc: "Salary bands shared during interviews. Annual reviews tied to skill growth, not seniority politics.",
  },
];
const roles = [
  {
    id: "marketing",
    title: "Marketing Executive — B2B SaaS & AI",
    summary: "Drive growth for our AI agent service line",
    location: "Hybrid · Hyderabad",
    exp: "2-4 yrs exp",
    do: [
      "LinkedIn content + thought leadership",
      "Cold outbound campaigns (Apollo, Instantly)",
      "SEO blog content for AI/SaaS keywords",
      "Lead generation funnel ownership",
      "Field travel for client meetings (own two-wheeler required)",
    ],
    want: [
      "Strong English writing & copy skills",
      "Comfort with B2B tech buyer journey",
      "Genuine interest in AI/SaaS space",
      "Hands-on with HubSpot, Apollo, or similar",
      "Two-wheeler license (field meetings)",
    ],
    cta: "Apply for Marketing Executive →",
  },
  {
    id: "mobile",
    title: "Senior Mobile Developer — Flutter / React Native",
    summary:
      "Ship mobile apps for healthcare, e-commerce, and mobility clients",
    location: "Hybrid · Hyderabad",
    exp: "3-6 yrs exp",
    do: [
      "Build cross-platform mobile apps (Flutter + RN)",
      "Integrate REST APIs and third-party SDKs",
      "App Store + Play Store deployment",
      "Code reviews + mentor 1-2 junior devs",
      "Direct client communication on technical decisions",
    ],
    want: [
      "3+ years Flutter or React Native production",
      "Strong REST API, Firebase, push notifications",
      "Published apps in production stores",
      "Clean code habits, Git fluency",
      "Comfort with English client calls",
    ],
    cta: "Apply for Mobile Developer →",
  },
];
const hiringSteps = [
  {
    n: 1,
    h: "Apply",
    p: "Form below or email us",
  },
  {
    n: 2,
    h: "Screen",
    p: "30-min intro call within 3 days",
  },
  {
    n: 3,
    h: "Skills",
    p: "Take-home or live problem (1-2 hrs)",
  },
  {
    n: 4,
    h: "Culture",
    p: "Conversation with founders",
  },
  {
    n: 5,
    h: "Offer",
    p: "Within 48 hrs of final round",
  },
];
const HeroSection = () => (
  <section
    className={`relative ${pad} pt-fluid-hero-pt pb-fluid-hero-pb overflow-hidden bg-linear-to-b from-indigo-950 via-indigo-900 to-indigo-950 animate-gradient-shift bg-size-[200%_200%]`}
  >
    <div
      aria-hidden
      className="absolute -top-24 -left-16 w-88 sm:w-md h-88 sm:h-112 bg-fuchsia-500/25 rounded-full blur-3xl animate-[blob_22s_ease-in-out_infinite]"
    />
    <div
      aria-hidden
      className="absolute top-1/2 -right-32 w-104 sm:w-lg h-104 sm:h-128 bg-violet-500/25 rounded-full blur-3xl animate-[blob_26s_ease-in-out_infinite_reverse]"
    />
    <div
      aria-hidden
      className="absolute bottom-0 left-1/3 w-64 sm:w-80 h-64 sm:h-80 bg-fuchsia-300/15 rounded-full blur-3xl animate-[blob_30s_ease-in-out_infinite]"
    />
    <div
      aria-hidden
      className="absolute inset-0 opacity-[0.05]"
      style={{
        backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }}
    />

    <div className="relative z-10 text-center max-w-4xl mx-auto">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-[10px] sm:text-xs uppercase tracking-widest text-white animate-[fade-up_0.6s_ease-out_both]">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full rounded-full bg-fuchsia-300 opacity-75 animate-ping" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-fuchsia-300" />
        </span>
        Join the Team
      </div>
      <h1 className="mt-5 text-fluid-h1 font-serif font-light text-white leading-[1.1] animate-[fade-up_0.7s_0.1s_ease-out_both]">
        Build the future of{" "}
        <span className="relative inline-block italic font-medium text-fuchsia-300">
          AI-native software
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
              className="text-fuchsia-300/70"
            />
          </svg>
        </span>{" "}
        with us
      </h1>
      <p className="mt-5 sm:mt-6 text-fluid-body text-white/85 leading-relaxed max-w-2xl mx-auto animate-[fade-up_0.7s_0.25s_ease-out_both]">
        We&rsquo;re hiring engineers, marketers, and designers who want to work
        on real AI problems for real businesses — not slide decks.
      </p>
      <div className="mt-7 sm:mt-9 flex justify-center gap-3 flex-wrap animate-[fade-up_0.8s_0.4s_ease-out_both]">
        <span className="bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full text-xs sm:text-sm text-fuchsia-300 font-medium">
          2 open roles
        </span>
        <span className="bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full text-xs sm:text-sm text-fuchsia-300 font-medium">
          Hyderabad · Hybrid
        </span>
      </div>
    </div>
  </section>
);
const PerksSection = () => (
  <section
    className={`relative ${pad} py-fluid-y overflow-hidden`}
    style={{
      background: "linear-gradient(to bottom, #faf7ff 0%, #ffffff 100%)",
    }}
  >
    <div
      aria-hidden
      className="absolute -top-20 -left-20 w-[24rem] sm:w-lg h-96 sm:h-128 bg-violet-200/30 rounded-full blur-3xl animate-[blob_28s_ease-in-out_infinite]"
    />
    <div
      aria-hidden
      className="absolute bottom-0 -right-20 w-[20rem] sm:w-md h-80 sm:h-112 bg-fuchsia-200/30 rounded-full blur-3xl animate-[blob_30s_ease-in-out_infinite_reverse]"
    />

    <div className="relative z-10 max-w-6xl mx-auto">
      <Reveal>
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <p className="text-[10px] sm:text-xs tracking-widest uppercase text-fuchsia-600 mb-3 font-medium">
            Why CodeFacts
          </p>
          <h2 className="font-serif text-fluid-h2 font-light text-indigo-950 leading-tight mb-3">
            Why people stay{" "}
            <em className="italic text-transparent bg-clip-text bg-linear-to-r from-fuchsia-600 via-violet-700 to-indigo-700">
              (and why they join)
            </em>
          </h2>
          <p className="text-slate-600 text-fluid-body max-w-2xl mx-auto leading-relaxed">
            Small team. Real ownership. AI-first work that actually ships.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-3 sm:gap-4 md:gap-5 xl:gap-6">
        {perks.map((p, i) => (
          <Reveal key={p.title} delay={i * 70}>
            <div className="group h-full bg-white border border-violet-100 rounded-2xl p-5 sm:p-6 hover:border-fuchsia-300 hover:shadow-xl hover:shadow-fuchsia-500/10 hover:-translate-y-1 transition-all duration-300">
              <div className="text-violet-700 text-lg sm:text-xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {p.icon}
              </div>
              <h3 className="font-serif text-fluid-h3 font-medium text-indigo-950 mb-1.5 leading-snug">
                {p.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {p.desc}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
const RolesSection = ({ onApply }) => (
  <section
    id="open-roles"
    className={`relative ${pad} py-fluid-y overflow-hidden`}
    style={{
      background: "linear-gradient(to bottom, #f5f3ff 0%, #faf7ff 100%)",
    }}
  >
    <div
      aria-hidden
      className="absolute top-1/3 -right-20 w-[24rem] sm:w-lg h-96 sm:h-128 bg-violet-300/20 rounded-full blur-3xl animate-[blob_28s_ease-in-out_infinite]"
    />

    <div className="relative z-10 max-w-5xl mx-auto">
      <Reveal>
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-[10px] sm:text-xs tracking-widest uppercase text-fuchsia-600 mb-3 font-medium">
            Open Roles
          </p>
          <h2 className="font-serif text-fluid-h2 font-light text-indigo-950 leading-tight mb-3">
            Two positions{" "}
            <em className="italic text-fuchsia-600">open right now</em>
          </h2>
          <p className="text-slate-600 text-fluid-body max-w-2xl mx-auto leading-relaxed">
            Click any role for the full description, or scroll to apply at the
            bottom.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-4 sm:gap-5">
        {roles.map((r, i) => (
          <Reveal key={r.id} delay={i * 100}>
            <article className="bg-white border border-violet-100 rounded-2xl p-5 sm:p-6 md:p-7 hover:border-fuchsia-300 hover:shadow-xl hover:shadow-fuchsia-500/10 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-3 md:gap-6 mb-4 sm:mb-5">
                <div className="flex-1">
                  <h3 className="font-serif text-fluid-h3 font-medium text-indigo-950 mb-1.5 leading-snug">
                    {r.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-violet-700 font-medium">
                    {r.summary}
                  </p>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <span className="bg-blue-100 text-blue-900 text-[11px] sm:text-xs px-3 py-1 rounded-full font-medium">
                    {r.location}
                  </span>
                  <span className="bg-violet-100 text-violet-700 text-[11px] sm:text-xs px-3 py-1 rounded-full font-medium">
                    {r.exp}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-5">
                <div>
                  <h5 className="text-[11px] sm:text-xs font-semibold text-slate-500 tracking-wider mb-2 uppercase">
                    What You&rsquo;ll Do
                  </h5>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {r.do.map((d) => (
                      <li key={d} className="flex gap-2">
                        <span className="text-fuchsia-600 font-medium shrink-0">
                          ·
                        </span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h5 className="text-[11px] sm:text-xs font-semibold text-slate-500 tracking-wider mb-2 uppercase">
                    What We Want
                  </h5>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {r.want.map((w) => (
                      <li key={w} className="flex gap-2">
                        <span className="text-fuchsia-600 font-medium shrink-0">
                          ·
                        </span>
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onApply(r.title)}
                className="w-full bg-linear-to-r from-indigo-950 to-violet-900 text-white px-6 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-bold tracking-widest uppercase transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-fuchsia-500/30"
              >
                {r.cta}
              </button>
            </article>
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
          <p className="text-[10px] sm:text-xs tracking-widest uppercase text-fuchsia-600 mb-3 font-medium">
            How Hiring Works
          </p>
          <h2 className="font-serif text-fluid-h2 font-light text-indigo-950 leading-tight mb-3">
            5 steps ·{" "}
            <em className="italic text-fuchsia-600">about 2-3 weeks total</em>
          </h2>
        </div>
      </Reveal>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5">
        {hiringSteps.map((s, i) => (
          <Reveal key={s.n} delay={i * 70}>
            <div className="h-full bg-white border border-violet-100 rounded-2xl p-4 sm:p-5 text-center hover:border-fuchsia-300 hover:shadow-lg hover:shadow-fuchsia-500/10 hover:-translate-y-1 transition-all duration-300">
              <span className="text-white text-xs sm:text-sm font-medium mb-2.5">
                {s.n}
              </span>
              <h3 className="font-serif text-sm sm:text-base font-medium text-indigo-950 mb-1">
                {s.h}
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
                {s.p}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
const ApplyForm = ({ form, setForm }) => {
  const [resumeFile, setResumeFile] = useState(null);
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const fileInputRef = useRef(null);
  const onChange = (k) => (e) =>
    setForm({
      ...form,
      [k]: e.target.value,
    });
  const onFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setResumeFile(null);
      return;
    }
    if (
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      setErrorMsg("Resume must be a PDF file.");
      setStatus("error");
      e.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg("Resume must be under 5 MB.");
      setStatus("error");
      e.target.value = "";
      return;
    }
    setResumeFile(file);
    setErrorMsg("");
    if (status === "error") setStatus("idle");
  };
  const removeFile = () => {
    setResumeFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };
  const onSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    if (!form.name.trim()) {
      setStatus("error");
      setErrorMsg("Please enter your name.");
      return;
    }
    if (!form.email.trim() || !form.email.includes("@")) {
      setStatus("error");
      setErrorMsg("Please enter a valid email.");
      return;
    }
    if (!form.role) {
      setStatus("error");
      setErrorMsg("Please select a role.");
      return;
    }
    if (!resumeFile) {
      setStatus("error");
      setErrorMsg("Please attach your resume (PDF).");
      return;
    }
    setStatus("submitting");
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    fd.append("resume", resumeFile);
    try {
      const res = await fetch(APPLY_ENDPOINT, {
        method: "POST",
        body: fd,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok)
        throw new Error(data.error || `Request failed (${res.status})`);
      setStatus("success");
      setForm({
        name: "",
        email: "",
        phone: "",
        linkedin: "",
        role: "",
        message: "",
      });
      removeFile();
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err.message ||
          "Something went wrong. Please try again or email us directly.",
      );
    }
  };
  const inputCls =
    "w-full px-3.5 py-2.5 sm:py-3 rounded-lg border border-violet-200 bg-white text-xs sm:text-sm text-indigo-950 placeholder:text-slate-400 focus:outline-none focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-200 transition-all disabled:opacity-60 disabled:cursor-not-allowed";
  const submitting = status === "submitting";
  return (
    <section
      id="apply-form"
      className={`relative ${pad} py-fluid-y overflow-hidden`}
      style={{
        background: "linear-gradient(to bottom, #f5f3ff 0%, #faf7ff 100%)",
      }}
    >
      <div className="relative z-10 max-w-2xl mx-auto">
        <Reveal>
          <div className="text-center mb-8 sm:mb-10">
            <p className="text-[10px] sm:text-xs tracking-widest uppercase text-fuchsia-600 mb-3 font-medium">
              Apply Now
            </p>
            <h2 className="font-serif text-fluid-h2 font-light text-indigo-950 leading-tight mb-3">
              Tell us{" "}
              <em className="italic text-fuchsia-600">about yourself</em>
            </h2>
            <p className="text-slate-600 text-fluid-body leading-relaxed">
              All applications reviewed within 3 business days.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <form
            onSubmit={onSubmit}
            className="bg-white border border-violet-100 rounded-2xl p-5 sm:p-6 md:p-7 shadow-lg shadow-fuchsia-500/5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <input
                type="text"
                className={inputCls}
                placeholder="Full name *"
                value={form.name}
                onChange={onChange("name")}
                disabled={submitting}
                required
              />
              <input
                type="email"
                className={inputCls}
                placeholder="Email address *"
                value={form.email}
                onChange={onChange("email")}
                disabled={submitting}
                required
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <input
                type="tel"
                className={inputCls}
                placeholder="Phone number"
                value={form.phone}
                onChange={onChange("phone")}
                disabled={submitting}
              />
              <input
                type="url"
                className={inputCls}
                placeholder="LinkedIn URL"
                value={form.linkedin}
                onChange={onChange("linkedin")}
                disabled={submitting}
              />
            </div>
            <select
              className={`${inputCls} mb-3`}
              value={form.role}
              onChange={onChange("role")}
              disabled={submitting}
              required
            >
              <option value="">Select role you&rsquo;re applying for… *</option>
              <option>Marketing Executive — B2B SaaS &amp; AI</option>
              <option>Senior Mobile Developer — Flutter / React Native</option>
              <option>Other (tell us in message)</option>
            </select>
            <textarea
              className={`${inputCls} min-h-25 sm:min-h-30 resize-y mb-3`}
              placeholder="Why CodeFacts? What excites you about this role?"
              value={form.message}
              onChange={onChange("message")}
              disabled={submitting}
            />

            {}
            <label
              className={`flex items-center gap-3 mb-4 sm:mb-5 px-3.5 py-3 rounded-lg cursor-pointer transition-all
                ${resumeFile ? "bg-fuchsia-50 border border-fuchsia-300" : "bg-violet-50 border border-dashed border-violet-300 hover:border-fuchsia-400 hover:bg-fuchsia-50/50"}
                ${submitting ? "opacity-60 cursor-not-allowed" : ""}`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,application/pdf"
                onChange={onFileChange}
                disabled={submitting}
                className="hidden"
              />
              <span className="text-base sm:text-lg shrink-0">📎</span>
              <span className="text-xs sm:text-sm flex-1 min-w-0 truncate text-violet-700">
                {resumeFile ? (
                  <>
                    <span className="font-medium text-fuchsia-700">
                      {resumeFile.name}
                    </span>
                    <span className="text-violet-600 ml-2">
                      ({(resumeFile.size / 1024 / 1024).toFixed(2)} MB)
                    </span>
                  </>
                ) : (
                  "Click to attach resume (PDF, max 5 MB) *"
                )}
              </span>
              {resumeFile && !submitting && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    removeFile();
                  }}
                  className="shrink-0 text-fuchsia-700 text-sm font-bold flex items-center justify-center transition-colors"
                  aria-label="Remove file"
                >
                  ×
                </button>
              )}
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-linear-to-r from-indigo-950 to-violet-900 text-white px-6 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-bold tracking-widest uppercase transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-fuchsia-500/30 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
            >
              {submitting ? "Submitting…" : "Submit Application →"}
            </button>

            {}
            {status === "success" && (
              <div className="mt-4 p-3 sm:p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs sm:text-sm">
                ✓ Application sent. We&rsquo;ll review and reply within 3
                business days.
              </div>
            )}
            {status === "error" && errorMsg && (
              <div className="mt-4 p-3 sm:p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm">
                ⚠ {errorMsg}
              </div>
            )}

            <p className="text-[11px] sm:text-xs text-slate-500 text-center mt-3 sm:mt-4">
              By applying, you agree to our privacy policy. We never share your
              data.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
};
const CTABand = () => (
  <section
    className={`relative ${pad} py-fluid-y overflow-hidden bg-linear-to-br from-violet-500 via-fuchsia-500 to-rose-400`}
  >
    <div
      aria-hidden
      className="absolute -top-20 -left-16 w-[20rem] sm:w-104 h-80 sm:h-104 bg-white/30 rounded-full blur-3xl animate-[blob_24s_ease-in-out_infinite]"
    />
    <div
      aria-hidden
      className="absolute -bottom-16 -right-16 w-[18rem] sm:w-[24rem] h-72 sm:h-96 bg-amber-300/30 rounded-full blur-3xl animate-[blob_28s_ease-in-out_infinite_reverse]"
    />

    <Reveal>
      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <h2 className="font-serif text-fluid-h2 font-light text-white leading-tight mb-3 drop-shadow-md">
          Don&rsquo;t see <em className="italic text-amber-200">your role?</em>
        </h2>
        <p className="text-fluid-body text-white/95 mb-6 sm:mb-7 leading-relaxed drop-shadow-sm">
          We&rsquo;re always interested in talented engineers, designers, and
          operators. Drop us a line — if there&rsquo;s a fit, we&rsquo;ll create
          the role.
        </p>
        <a
          href={gmailComposeUrl(
            "codefactssolutions@gmail.com",
            "Enquiry from Website",
            "Hello CodeFacts team,",
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 bg-white text-indigo-950 text-xs sm:text-sm font-bold tracking-widest uppercase rounded-full transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-fuchsia-700/40"
        >
          📧 Email Us Directly →
        </a>
      </div>
    </Reveal>
  </section>
);
export default function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    linkedin: "",
    role: "",
    message: "",
  });
  const handleApply = (roleTitle) => {
    setForm((prev) => ({
      ...prev,
      role: roleTitle,
    }));
    document.getElementById("apply-form")?.scrollIntoView({
      behavior: "smooth",
    });
  };
  useEffect(() => {
    document.title = "Careers | CodeFacts — Build AI-Native Software";
    const setMeta = (n, c) => {
      let t = document.querySelector(`meta[name="${n}"]`);
      if (!t) {
        t = document.createElement("meta");
        t.setAttribute("name", n);
        document.head.appendChild(t);
      }
      t.setAttribute("content", c);
    };
    setMeta(
      "description",
      "Join CodeFacts — we're hiring engineers, marketers, and designers to build production AI agents and software for healthcare, recruitment, and customer communications.",
    );
    setMeta(
      "keywords",
      "CodeFacts careers, AI jobs Hyderabad, mobile developer jobs, marketing executive, B2B SaaS jobs India",
    );
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = "/images/CodeFacts.png";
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
          <PerksSection />
          <RolesSection onApply={handleApply} />
          <ProcessSection />
          <ApplyForm form={form} setForm={setForm} />
          <CTABand />
        </main>
      </div>
    </>
  );
}