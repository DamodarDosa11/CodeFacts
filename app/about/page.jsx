"use client";
import { useEffect, useState, useRef } from "react";

const gmailComposeUrl = (to = "", subject = "", body = "") =>
  `https://mail.google.com/mail/?view=cm` +
  `&to=${encodeURIComponent(to)}` +
  `&su=${encodeURIComponent(subject)}` +
  `&body=${encodeURIComponent(body)}`;

const pad = "px-fluid-x";

/* Scroll-direction-aware Reveal */
const scrollDirRef = { current: "down", lastY: 0 };
if (typeof window !== "undefined" && !window.__cfScrollDirListenerAttached) {
  window.__cfScrollDirListenerAttached = true;
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      scrollDirRef.current = y > scrollDirRef.lastY ? "down" : "up";
      scrollDirRef.lastY = y;
    },
    { passive: true },
  );
}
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
      { threshold: 0.01, rootMargin: "0px 0px -40px 0px" },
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

/* ─── Data ─────────────────────────────────────────────── */
const pillars = [
  {
    icon: "🧠",
    title: "AI-native delivery",
    desc: "Every product we build is architected so AI capability slots in cleanly. We use AI internally to write code faster — and we pass that speed to you.",
  },
  {
    icon: "👋",
    title: "Direct engineer access",
    desc: "You talk to the people building your product, not account managers. Daily Slack channel, weekly demos, no buffers.",
  },
  {
    icon: "🔒",
    title: "Compliance-ready builds",
    desc: "GDPR, HIPAA, India's DPDP Act-aware code from day one. Healthcare and finance clients trust us to get it right.",
  },
  {
    icon: "💬",
    title: "Transparent, fixed pricing",
    desc: "Fixed-price projects, dedicated teams, or hourly engagement — your choice, no surprises. We share our estimates and our reasoning, so you always know what you're paying for.",
  },
];

const numbers = [
  { val: "6+", lbl: "years building production software" },
  { val: "50+", lbl: "businesses served across 3 continents" },
  { val: "20+", lbl: "engineers in-house" },
  { val: "4", lbl: "AI agents shipped in production" },
];

const leaders = [
  {
    initials: "G",
    name: "Guruswamy",
    role: "Chief Marketing Officer",
    bio: "Drives brand, demand generation, and partnerships. Builds the marketing engine that brings AI-native software to growing businesses.",
    grad: "from-amber-500 to-amber-600",
    link: "https://www.linkedin.com/in/code-facts/",
  },
  {
    initials: "SB",
    name: "Srujana B. V.",
    role: "Product Manager",
    bio: "Owns product vision and roadmap across web, mobile, and AI products. Translates client problems into shipped features.",
    grad: "from-teal-500 to-teal-600",
    link: "https://www.linkedin.com/in/srujana-bejavada-18344925b/",
  },
  {
    initials: "JB",
    name: "Jyothi Beldhari",
    role: "Technology Head",
    bio: "Architects our AI agent stack and engineering systems. Specializes in n8n, LangChain, and production LLM systems.",
    grad: "from-blue-500 to-blue-600",
    link: "https://www.linkedin.com/in/jyothi-beldhari/",
  },
  {
    initials: "NC",
    name: "Neha Chowdary",
    role: "Head of HR",
    bio: "Leads talent, culture, and people operations. Makes sure the team that builds your product is the best at what they do.",
    grad: "from-pink-500 to-pink-700",
    link: "https://www.linkedin.com/in/neha-chowdhary-8aba83227/",
  },
];

/* ─── Sections ─────────────────────────────────────────── */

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
        About CodeFacts
      </div>
      <h1 className="mt-5 text-fluid-h1 font-serif font-light text-white leading-[1.1] animate-[fade-up_0.7s_0.1s_ease-out_both]">
        Engineering software that{" "}
        <span className="relative inline-block italic font-medium text-fuchsia-300">
          ships, scales, and stays ahead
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
        </span>
      </h1>
      <p className="mt-5 sm:mt-6 text-fluid-body text-white/85 leading-relaxed max-w-2xl mx-auto animate-[fade-up_0.7s_0.25s_ease-out_both]">
        A software studio built by engineers who care about real outcomes — not
        just delivery dates.
      </p>
    </div>
  </section>
);

const StorySection = () => (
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

    <div className="relative z-10 max-w-3xl mx-auto">
      <Reveal>
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-[10px] sm:text-xs tracking-widest uppercase text-fuchsia-600 mb-3 font-medium">
            Our Story
          </p>
          <h2 className="font-serif text-fluid-h2 font-light text-indigo-950 leading-tight">
            Built for outcomes,{" "}
            <em className="italic text-transparent bg-clip-text bg-linear-to-r from-fuchsia-600 via-violet-700 to-indigo-700">
              not output
            </em>
          </h2>
        </div>
      </Reveal>

      <Reveal delay={120}>
        <div className="text-fluid-body text-slate-600 leading-loose space-y-4 sm:space-y-5">
          <p>
            At CodeFacts, we are not just a technology company, we are pioneers
            of innovation who believe in the transformative power of digital
            solutions. From our inception, we have strived to not only foresee
            the digital landscape&rsquo;s evolution but also to be integral in
            its shaping.
          </p>
          <p>
            We exist at the crossroads of creativity and technology to deliver
            robust, reliable, and futuristic solutions that propel businesses
            forward.
          </p>
          <p>
            In an era where technology sits at the heart of every business, our
            vision encapsulates the enhancement of our clients&rsquo; strategic
            goals through digital empowerment. We are dedicated to navigating
            the ever-evolving marketing trends to bring digital agility and
            acumen to your business doorstep.
          </p>
          <p>
            Our commitment to punctuality and unparalleled quality forms the
            cornerstone upon which we build our unique, tailor-made solutions.
            By streamlining our methodologies, we ensure an impeccable
            transition of your business into the digital domain, synchronizing
            your objectives with the market&rsquo;s pulse.
          </p>
        </div>
      </Reveal>
    </div>
  </section>
);

const HowWeWorkSection = () => (
  <section
    id="how-we-work"
    className={`relative ${pad} py-fluid-y overflow-hidden`}
    style={{
      background: "linear-gradient(to bottom, #f5f3ff 0%, #faf7ff 100%)",
    }}
  >
    <div
      aria-hidden
      className="absolute top-1/3 -right-20 w-[24rem] sm:w-lg h-96 sm:h-128 bg-violet-300/20 rounded-full blur-3xl animate-[blob_28s_ease-in-out_infinite]"
    />
    <div
      aria-hidden
      className="absolute bottom-0 -left-20 w-[20rem] sm:w-md h-80 sm:h-112 bg-fuchsia-200/30 rounded-full blur-3xl animate-[blob_30s_ease-in-out_infinite_reverse]"
    />

    <div className="relative z-10 max-w-6xl mx-auto">
      <Reveal>
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <p className="text-[10px] sm:text-xs tracking-widest uppercase text-fuchsia-600 mb-3 font-medium">
            How We Work
          </p>
          <h2 className="font-serif text-fluid-h2 font-light text-indigo-950 leading-tight mb-3">
            What <em className="italic text-fuchsia-600">sets us apart</em>
          </h2>
          <p className="text-slate-600 text-fluid-body max-w-2xl mx-auto leading-relaxed">
            No agency-speak. Here&rsquo;s what you actually get.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5">
        {pillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 80}>
            <div className="group h-full bg-white border border-violet-100 rounded-2xl p-5 sm:p-6 md:p-7 hover:border-fuchsia-300 hover:shadow-xl hover:shadow-fuchsia-500/10 hover:-translate-y-1 transition-all duration-300">
              <div className="text-violet-700 text-xl sm:text-2xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                {p.icon}
              </div>
              <h3 className="font-serif text-fluid-h3 font-medium text-indigo-950 mb-2 leading-snug">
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

const NumbersSection = () => (
  <section className={`relative ${pad} py-fluid-y overflow-hidden bg-white`}>
    <div className="relative z-10 max-w-6xl mx-auto">
      <Reveal>
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <p className="text-[10px] sm:text-xs tracking-widest uppercase text-fuchsia-600 mb-3 font-medium">
            By the Numbers
          </p>
          <h2 className="font-serif text-fluid-h2 font-light text-indigo-950 leading-tight">
            Six years of{" "}
            <em className="italic text-transparent bg-clip-text bg-linear-to-r from-fuchsia-600 via-violet-700 to-indigo-700">
              building, shipping, learning
            </em>
          </h2>
        </div>
      </Reveal>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-5 xl:gap-6">
        {numbers.map((n, i) => (
          <Reveal key={n.val} delay={i * 80}>
            <div className="h-full bg-linear-to-br from-violet-50 to-fuchsia-50 border border-violet-100 rounded-2xl p-5 sm:p-6 md:p-7 text-center hover:border-fuchsia-300 hover:shadow-lg hover:shadow-fuchsia-500/10 hover:-translate-y-1 transition-all duration-300">
              <p className="font-serif text-fluid-h1 text-transparent bg-clip-text bg-linear-to-br from-fuchsia-600 to-violet-700 leading-none mb-2 sm:mb-3">
                {n.val}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-snug">
                {n.lbl}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const LeadershipSection = () => (
  <section
    className={`relative ${pad} py-fluid-y overflow-hidden`}
    style={{
      background: "linear-gradient(to bottom, #f5f3ff 0%, #faf7ff 100%)",
    }}
  >
    <div
      aria-hidden
      className="absolute -top-20 left-1/4 w-md sm:w-xl h-112 sm:h-144 bg-fuchsia-200/30 rounded-full blur-3xl animate-[blob_28s_ease-in-out_infinite]"
    />

    <div className="relative z-10 max-w-5xl mx-auto">
      <Reveal>
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <p className="text-[10px] sm:text-xs tracking-widest uppercase text-fuchsia-600 mb-3 font-medium">
            Leadership
          </p>
          <h2 className="font-serif text-fluid-h2 font-light text-indigo-950 leading-tight mb-3">
            The people who{" "}
            <em className="italic text-fuchsia-600">lead the work</em>
          </h2>
          <p className="text-slate-600 text-fluid-body max-w-2xl mx-auto leading-relaxed">
            A close-knit founder + four department heads driving every project.
          </p>
        </div>
      </Reveal>

      {/* Founder */}
      <div className="max-w-sm mx-auto mb-4 sm:mb-5">
        <Reveal>
          <div className="bg-white border-2 border-fuchsia-300 rounded-2xl p-6 sm:p-7 text-center hover:shadow-2xl hover:shadow-fuchsia-500/15 hover:-translate-y-1 transition-all duration-300">
            <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-3 sm:mb-4 rounded-full bg-linear-to-br from-fuchsia-600 to-violet-700 flex items-center justify-center text-white text-2xl sm:text-3xl font-medium shadow-lg shadow-fuchsia-500/30">
              SR
            </div>
            <h3 className="font-serif text-fluid-h3 font-medium text-indigo-950 mb-1">
              Siva Rapolu
            </h3>
            <p className="text-xs sm:text-sm text-violet-700 font-medium mb-2 sm:mb-3">
              Founder &amp; CEO
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
              Engineer-turned-founder. Leads product direction and AI strategy.
              10+ years building software for clients across India, USA, and
              Australia.
            </p>
            <a
              href="https://www.linkedin.com/in/siva-rapolu-b21bb92b0/"
              className="inline-block text-xs sm:text-sm text-fuchsia-600 font-medium hover:underline"
            >
              Connect on LinkedIn ↗
            </a>
          </div>
        </Reveal>
      </div>

      {/* Other leaders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
        {leaders.map((m, i) => (
          <Reveal key={m.name} delay={i * 70}>
            <div className="h-full bg-white border border-violet-100 rounded-2xl p-5 sm:p-6 text-center hover:border-fuchsia-300 hover:shadow-xl hover:shadow-fuchsia-500/10 hover:-translate-y-1 transition-all duration-300">
              <div
                className={`w-16 h-16 sm:w-18 sm:h-18 mx-auto mb-3 rounded-full bg-linear-to-br ${m.grad} flex items-center justify-center text-white text-lg sm:text-xl font-medium shadow-md`}
              >
                {m.initials}
              </div>
              <h3 className="font-serif text-base sm:text-lg font-medium text-indigo-950 mb-1">
                {m.name}
              </h3>
              <p className="text-[11px] sm:text-xs text-violet-700 font-medium mb-2">
                {m.role}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed mb-2 sm:mb-3">
                {m.bio}
              </p>
              <a
                href={m.link}
                className="inline-block text-[11px] sm:text-xs text-fuchsia-600 font-medium hover:underline"
              >
                Connect on LinkedIn ↗
              </a>
            </div>
          </Reveal>
        ))}
      </div>

      <p className="text-center mt-6 sm:mt-8 text-xs sm:text-sm text-slate-500">
        Plus 15+ engineers, designers, and QA specialists across our teams
      </p>
    </div>
  </section>
);

const CTABand = () => (
  <section
    className={`relative ${pad} py-fluid-y overflow-hidden bg-linear-to-br from-indigo-950 via-indigo-900 to-violet-900`}
  >
    <div
      aria-hidden
      className="absolute -top-20 -left-16 w-[20rem] sm:w-104 h-80 sm:h-104 bg-fuchsia-500/20 rounded-full blur-3xl animate-[blob_24s_ease-in-out_infinite]"
    />
    <div
      aria-hidden
      className="absolute -bottom-16 -right-16 w-[18rem] sm:w-[24rem] h-72 sm:h-96 bg-violet-500/20 rounded-full blur-3xl animate-[blob_28s_ease-in-out_infinite_reverse]"
    />

    <Reveal>
      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <h2 className="font-serif text-fluid-h2 font-light text-white leading-tight mb-3">
          Let&rsquo;s build{" "}
          <em className="italic text-fuchsia-300">something together</em>
        </h2>
        <p className="text-fluid-body text-white/75 mb-6 sm:mb-7 leading-relaxed">
          Whether you need an AI agent, a mobile app, or a complete product
          suite — we&rsquo;d love to hear about it.
        </p>
        <div className="flex justify-center gap-3 flex-wrap">
          <a
            href={gmailComposeUrl(
              "codefactssolutions@gmail.com",
              "Enquiry from Website",
              "Hello CodeFacts team,",
            )}  
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 bg-white text-indigo-950 text-xs sm:text-sm font-bold tracking-widest uppercase rounded-full transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-fuchsia-400/40"
          >
            📧 Mail Us →
          </a>
          <a
            href="/venuetech"
            className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 bg-white/10 backdrop-blur-sm border border-white/30 text-white text-xs sm:text-sm font-bold tracking-widest uppercase rounded-full transition-colors duration-300 hover:bg-white/20"
          >
            View Our Work
          </a>
        </div>
      </div>
    </Reveal>
  </section>
);

/* ─── App ──────────────────────────────────────────────── */

export default function App() {
  useEffect(() => {
    document.title = "About | CodeFacts — Engineering Software that Ships";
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
      "CodeFacts — a Hyderabad-based software studio of 20+ engineers shipping AI agents, mobile apps, and SaaS products for clients across India, USA, and Australia.",
    );
    setMeta(
      "keywords",
      "CodeFacts, software studio, AI agents, mobile development, Hyderabad, custom software India",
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
          <StorySection />
          <HowWeWorkSection />
          <NumbersSection />
          <LeadershipSection />
          <CTABand />
        </main>
      </div>
    </>
  );
}