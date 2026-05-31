export const metadata = {
  title: "How AI is Reshaping ERP — A 2026 Field Guide",
  description:
    "Real examples from manufacturing and retail clients who replaced manual reporting with AI-driven dashboards. What's actually working in production ERP+AI deployments.",
  alternates: { canonical: "/blogs/ai-erp" },
  openGraph: {
    type: "article",
    title: "How AI is Reshaping ERP — A 2026 Field Guide",
    description:
      "Real examples from manufacturing and retail ERP+AI deployments.",
    url: "/blogs/ai-erp",
    images: [{ url: "/images/CodeFacts.png", width: 1200, height: 630 }],
    authors: ["Kavita Menon"],
  },
  twitter: {
    card: "summary_large_image",
    title: "How AI is Reshaping ERP",
    description: "Real production AI+ERP examples from CodeFacts clients.",
  },
};

export default function AiErpPost() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans overflow-x-hidden">

      {/* ═══ HERO ═══ */}
      <section className="relative overflow-hidden bg-linear-to-br from-violet-500 via-fuchsia-500 to-rose-500 px-3 sm:px-6 lg:px-12 py-6 sm:py-8 lg:py-10">
        {/* Decorative glows */}
        <div aria-hidden className="absolute -top-20 -right-20 w-96 h-96 bg-white/15 rounded-full blur-3xl animate-pulse" />
        <div aria-hidden className="absolute top-1/3 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        <div aria-hidden className="absolute inset-0 bg-slate-950/25" />

        <div className="relative z-10 max-w-3xl mx-auto space-x-2 space-y-5">
  
          <a
            href="/blogs"
            className="inline-flex items-center gap-6 text-white/85 hover:text-white text-xs sm:text-sm tracking-wider transition-colors"
          >
            ← Back to All Blogs
          </a><br />

          <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-1.5 text-[11px] tracking-[2px] uppercase text-white rounded-full">
              <span className="text-base">🤖</span> AI &amp; ML
          </span>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-[1.15] mb-5">
            How AI is Reshaping ERP — A 2026 Field Guide
          </h1>

          <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl mb-7">
            Real examples from manufacturing and retail clients who replaced manual reporting with AI-driven dashboards.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-white/85">
            <span className="inline-flex items-center gap-1.5">👤 Kavita Menon</span>
            <span className="inline-flex items-center gap-1.5">⏱ 6 min read</span>
            <span>April 18, 2026</span>
          </div>
        </div>
      </section>

      {/* ═══ BODY ═══ */}
      <section className="bg-white px-5 sm:px-8 lg:px-16 py-12 sm:py-16 lg:py-20">
        <article className="max-w-3xl mx-auto">

          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-6">
            For most of the last decade, ERP and AI lived on different floors. Finance ran on rigid Oracle and SAP installs; AI was a research lab toy. In the last 18 months, that wall fell down. Our clients aren&rsquo;t buying &ldquo;AI features&rdquo; — they&rsquo;re replacing weekly reporting cycles with dashboards that update themselves and answer questions in plain English.
          </p>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-8">
            Here&rsquo;s what that actually looks like in 2026, with three real-world examples and the patterns we&rsquo;re seeing.
          </p>

          <h2 className="font-serif text-2xl sm:text-3xl font-light text-slate-900 mt-10 mb-4 leading-tight">
            The before picture: ERP as a database with menus
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-6">
            Traditional ERP gave you transactions and reports. Want to know why margins dipped last quarter? Open three modules, export to Excel, build a pivot table, ask a question, get an answer 48 hours later. Every business decision was bottlenecked by someone&rsquo;s ability to write the right SQL or click the right path through the system.
          </p>

          <h2 className="font-serif text-2xl sm:text-3xl font-light text-slate-900 mt-10 mb-4 leading-tight">
            Example 1 — A mid-sized manufacturer cut closing time from 9 days to 2
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-6">
            A 400-employee components manufacturer we worked with had a month-end close that took nine business days. Their finance team spent most of that time chasing exceptions: invoices that didn&rsquo;t match POs, journal entries posted to the wrong cost centre, suppliers who&rsquo;d quietly changed terms.
          </p>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-4">
            We layered a small set of AI agents on top of their existing ERP:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2 text-base sm:text-lg text-slate-600 leading-[1.7]">
            <li>An <strong className="text-slate-900 font-semibold">anomaly detector</strong> flagging line items that fell outside expected variance against the last six months.</li>
            <li>A <strong className="text-slate-900 font-semibold">matcher</strong> pairing invoices to POs even when descriptions or formatting drifted.</li>
            <li>A <strong className="text-slate-900 font-semibold">summariser</strong> that wrote a plain-English narrative of the variance for each cost centre.</li>
          </ul>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-6">
            Close time dropped to two days. The finance team didn&rsquo;t shrink — they started doing actual analysis instead of reconciliation.
          </p>

          <h2 className="font-serif text-2xl sm:text-3xl font-light text-slate-900 mt-10 mb-4 leading-tight">
            Example 2 — A retail chain forecasts demand at SKU + store level
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-6">
            A 32-store retail chain was running inventory the old way: regional forecasts, central buying, lots of stockouts in some stores and dead stock in others. Their ERP had the data; nobody had the cycles to use it well.
          </p>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-6">
            We built a forecasting model that ran nightly against the ERP&rsquo;s sales and inventory tables, and a simple dashboard that gave each store manager three numbers per SKU: what they&rsquo;ll sell next week, what they have on hand, and what to order today. The model wasn&rsquo;t exotic — gradient-boosted trees with seasonality features — but the integration into the daily ERP workflow was the unlock.
          </p>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-6">
            Stockouts on top SKUs fell by 40% in the first quarter. Dead stock fell by about 25%.
          </p>

          <h2 className="font-serif text-2xl sm:text-3xl font-light text-slate-900 mt-10 mb-4 leading-tight">
            Example 3 — Plain-English reports for the CEO
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-6">
            A founder we work with simply said: <em className="italic text-slate-900">&ldquo;I want to ask my ERP a question and get an answer.&rdquo;</em> So we built a thin natural-language layer on top of the data warehouse that the ERP feeds. He types <code className="font-mono text-[0.9em] bg-slate-100 px-1.5 py-0.5 rounded text-fuchsia-700">&ldquo;why was margin down in March?&rdquo;</code> and gets a paragraph back, with the underlying numbers as a chart.
          </p>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-4">
            Two surprises from this project:
          </p>
          <ol className="list-decimal pl-6 mb-6 space-y-2 text-base sm:text-lg text-slate-600 leading-[1.7]">
            <li>The CEO uses it about four times a day. He never used the old ERP dashboards.</li>
            <li>The CFO uses it more than the CEO does — partly to check what the system told the CEO before getting in the room.</li>
          </ol>

          <h2 className="font-serif text-2xl sm:text-3xl font-light text-slate-900 mt-10 mb-4 leading-tight">
            The patterns we keep seeing
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-4">
            Across these projects, a few things consistently work:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2 text-base sm:text-lg text-slate-600 leading-[1.7]">
            <li><strong className="text-slate-900 font-semibold">Don&rsquo;t replace the ERP.</strong> Layer AI on top of it. The data is already there; the workflow is already there. Replacing core systems is a multi-year, low-ROI exercise.</li>
            <li><strong className="text-slate-900 font-semibold">Pick one painful loop and close it end-to-end</strong> — not ten loops half-closed. Reconciliation, forecasting, variance analysis, and reporting are good first targets.</li>
            <li><strong className="text-slate-900 font-semibold">Put the AI in the existing tool</strong>, not a new portal. People won&rsquo;t open a fifth tab. They&rsquo;ll use what&rsquo;s already in front of them.</li>
            <li><strong className="text-slate-900 font-semibold">Measure the business metric</strong>, not the model metric. &ldquo;Forecast accuracy went from 71% to 84%&rdquo; is a vanity number. &ldquo;Stockouts fell 40%&rdquo; is real.</li>
          </ul>

          <blockquote className="border-l-[3px] border-fuchsia-400 bg-fuchsia-50 rounded-r-lg pl-5 pr-4 py-4 my-8 italic text-slate-700 text-base sm:text-lg leading-relaxed">
            ERP without AI in 2026 is a system that asks questions of its operators. ERP with AI is a system that proposes answers and asks for approval. The shift is small in lines of code and large in how the business runs.
          </blockquote>

          <h2 className="font-serif text-2xl sm:text-3xl font-light text-slate-900 mt-10 mb-4 leading-tight">
            Where to start
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-4">
            If you&rsquo;re running a real ERP today and want to know whether any of this applies to you, the answer is almost certainly yes. The cheapest first step we&rsquo;ve found:
          </p>
          <ol className="list-decimal pl-6 mb-6 space-y-2 text-base sm:text-lg text-slate-600 leading-[1.7]">
            <li>Pick the report your finance or ops team produces most often.</li>
            <li>Ask the person who builds it what questions <em className="italic text-slate-900">they</em> get asked when they hand it over.</li>
            <li>Build something that answers those questions automatically. That&rsquo;s your first AI feature.</li>
          </ol>

          <hr className="border-t border-slate-200 my-10" />

          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-6">
            Most of the AI work we&rsquo;re doing in ERP this year wouldn&rsquo;t have looked like AI five years ago — it&rsquo;s automation, anomaly detection, and good summarisation. The breakthrough isn&rsquo;t the model. It&rsquo;s that the integration finally got cheap enough to be worth doing.
          </p>

          Author footer
          <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-linear-to-br from-violet-500 via-fuchsia-500 to-rose-500 flex items-center justify-center text-white text-lg font-medium shadow-md">KM</div>
              <div>
                <p className="text-sm font-semibold text-slate-800">Kavita Menon</p>
                <p className="text-xs text-slate-500">CodeFacts engineering team</p>
              </div>
            </div>
            <a href="/blogs" className="inline-flex items-center gap-2 text-sm font-medium text-fuchsia-700 hover:text-fuchsia-800 transition-colors">
              ← All posts
            </a>
          </div>
        </article>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="relative overflow-hidden bg-linear-to-br from-slate-900 via-slate-800 to-fuchsia-900 px-5 sm:px-8 lg:px-16 py-16 sm:py-20">
        <div aria-hidden className="absolute -top-20 -right-20 w-96 h-96 bg-fuchsia-500/20 rounded-full blur-3xl" />
        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light text-white leading-tight mb-3">
            Want to talk about <em className="italic text-fuchsia-300">your ERP?</em>
          </h2>
          <p className="text-base sm:text-lg text-white/75 mb-6 leading-relaxed">
            We help businesses layer AI onto the systems they already run. Drop us a line — first call is free.
          </p>
          <a href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-slate-900 text-xs sm:text-sm font-bold tracking-widest uppercase rounded-full hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-fuchsia-400/30 transition-all duration-300">
            Get in Touch →
          </a>
        </div>
      </section>
    </div>
  );
}