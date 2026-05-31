export const metadata = {
  title: "Designing for Plant Operators, Not Designers",
  description:
    "What we learned building dashboards for factory floor staff that don't speak the language of typical SaaS UI.",
  alternates: { canonical: "/blogs/plant-ux" },
  openGraph: {
    type: "article",
    title: "Designing for Plant Operators, Not Designers",
    description:
      "Building dashboards for factory floor staff — UX lessons from the field.",
    url: "/blogs/plant-ux",
    images: [{ url: "/images/CodeFacts.png", width: 1200, height: 630 }],
    authors: ["Priya Iyer"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Designing for Plant Operators, Not Designers",
    description: "UX lessons from building factory floor dashboards.",
  },
};

export default function PlantUxPost() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans overflow-x-hidden">

      {/* ═══ HERO ═══ */}
      <section className="relative overflow-hidden bg-linear-to-br from-emerald-500 via-teal-500 to-cyan-500 px-3 sm:px-6 lg:px-12 py-6 sm:py-8 lg:py-10">
        <div aria-hidden className="absolute -top-20 -right-20 w-96 h-96 bg-white/15 rounded-full blur-3xl animate-pulse" />
        <div aria-hidden className="absolute top-1/3 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        <div aria-hidden className="absolute inset-0 bg-slate-950/25" />

        <div className="relative z-10 max-w-3xl space-x-2 mx-auto">
          <a href="/blogs" className="inline-flex items-center gap-2 text-white/85 hover:text-white text-xs sm:text-sm tracking-wider mb-6 transition-colors">
            ← Back to All Blogs
          </a><br />

          <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-1.5 text-[11px] tracking-[2px] uppercase text-white rounded-full mb-5">
            <span className="text-base">🏭</span> IoT
          </span>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-[1.15] mb-5">
            Designing for Plant Operators, Not Designers
          </h1>

          <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl mb-7">
            What we learned building dashboards for factory floor staff that don&rsquo;t speak the language of typical SaaS UI.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-white/85">
            <span className="inline-flex items-center gap-1.5">👤 Priya Iyer</span>
            <span className="inline-flex items-center gap-1.5">⏱ 5 min read</span>
            <span>April 8, 2026</span>
          </div>
        </div>
      </section>

      {/* ═══ BODY ═══ */}
      <section className="bg-white px-5 sm:px-8 lg:px-16 py-12 sm:py-16 lg:py-20">
        <article className="max-w-3xl mx-auto">

          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-6">
            The first time I watched a plant operator use the dashboard we&rsquo;d shipped, he tapped the same button six times before I realised the screen had registered every press and the &ldquo;saved&rdquo; toast was just too small for him to see through his safety glasses, in fluorescent overhead light, while wearing nitrile gloves.
          </p>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-8">
            That afternoon was a complete rewrite of how our team thinks about UI. Plant operators are not your design portfolio&rsquo;s target audience. Here&rsquo;s what we got wrong, and what we now do differently.
          </p>

          <h2 className="font-serif text-2xl sm:text-3xl font-light text-slate-900 mt-10 mb-4 leading-tight">
            The audience is not who you think
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-6">
            SaaS UI conventions evolved for a specific user: someone sitting at a desk, with two monitors, a mouse, good lighting, no time pressure, no protective equipment, and a working memory of every product update from the last quarter.
          </p>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-6">
            Plant operators don&rsquo;t match any of those assumptions. They&rsquo;re standing. They&rsquo;re wearing gloves. The light is harsh and inconsistent. There&rsquo;s ambient noise loud enough that audio cues don&rsquo;t exist. They&rsquo;re running a process that won&rsquo;t pause while they figure out your menu structure. And they may not have used the dashboard since their last shift three days ago.
          </p>

          <h2 className="font-serif text-2xl sm:text-3xl font-light text-slate-900 mt-10 mb-4 leading-tight">
            What we changed, in order of impact
          </h2>

          <h3 className="font-serif text-xl sm:text-2xl font-normal text-slate-900 mt-8 mb-3 leading-snug">
            1. Tap targets got brutal
          </h3>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-6">
            Material Design recommends 48dp minimum touch targets. We doubled that. Every primary action is now at least <code className="font-mono text-[0.9em] bg-slate-100 px-1.5 py-0.5 rounded text-teal-700">96px</code> on the main display. With gloves on, anything smaller is unusable. And we made sure no two buttons sit closer than 24px — the gap matters more than the icon.
          </p>

          <h3 className="font-serif text-xl sm:text-2xl font-normal text-slate-900 mt-8 mb-3 leading-snug">
            2. Contrast is non-negotiable
          </h3>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-6">
            WCAG AA contrast ratios are the floor, not the ceiling. The factory floor we were designing for hit 1,400 lux from overhead industrial lights, and the operators were often glancing at the screen from a meter away. We standardised on dark backgrounds with near-white text, accent colours saturated past what a designer would call &ldquo;tasteful,&rdquo; and zero use of grey-on-grey for state indicators.
          </p>

          <h3 className="font-serif text-xl sm:text-2xl font-normal text-slate-900 mt-8 mb-3 leading-snug">
            3. Status before everything
          </h3>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-6">
            The single most important question on every screen is: <em className="italic text-slate-900">is the line running OK?</em> So that became the largest visible element on every screen, top-left, never below the fold. Green/amber/red, full-width, with a single short word — RUNNING / WARN / STOPPED — readable from the other side of a workstation.
          </p>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-6">
            Everything else gets smaller in inverse proportion to how often you actually need it.
          </p>

          <h3 className="font-serif text-xl sm:text-2xl font-normal text-slate-900 mt-8 mb-3 leading-snug">
            4. Numbers, not labels
          </h3>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-6">
            SaaS UIs label things: &ldquo;Throughput,&rdquo; &ldquo;Yield rate,&rdquo; &ldquo;Cycle time.&rdquo; Plant operators care about the number. We flipped the hierarchy: <strong className="text-slate-900 font-semibold">big number, tiny label</strong>. The number is what they came for; the label is for the new hire who hasn&rsquo;t memorised the layout yet.
          </p>

          <h3 className="font-serif text-xl sm:text-2xl font-normal text-slate-900 mt-8 mb-3 leading-snug">
            5. No jargon — theirs or ours
          </h3>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-6">
            We had buttons labelled &ldquo;Acknowledge alarm&rdquo; because that&rsquo;s the term in the alarm management standard. The operators called it &ldquo;clearing the beep.&rdquo; We changed the button to <em className="italic text-slate-900">Clear alert</em>. Argue with the standard later; ship the language that lives on the floor.
          </p>

          <h3 className="font-serif text-xl sm:text-2xl font-normal text-slate-900 mt-8 mb-3 leading-snug">
            6. Recoverable, always
          </h3>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-6">
            Every destructive action has an undo. Every form auto-saves. Every wrong tap is forgivable within at least 30 seconds. The cost of accidentally pressing the wrong button on a dashboard should never be more than the cost of pressing one extra button to undo it.
          </p>

          <h3 className="font-serif text-xl sm:text-2xl font-normal text-slate-900 mt-8 mb-3 leading-snug">
            7. One screen, one job
          </h3>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-6">
            Tabs and sub-menus are a desk-worker affordance. On the floor, every screen is a single, complete task. If something needs another screen, it&rsquo;s a different task — and we make sure the operator can get back to where they were in one tap, no matter how many screens deep they go.
          </p>

          <h2 className="font-serif text-2xl sm:text-3xl font-light text-slate-900 mt-10 mb-4 leading-tight">
            What surprised us most
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-4">
            Three things consistently caught us off guard:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2 text-base sm:text-lg text-slate-600 leading-[1.7]">
            <li><strong className="text-slate-900 font-semibold">Operators love sound, but only the right sound.</strong> Subtle clicks for confirmation are useless on a noisy floor. A short, distinctive chime that cuts through machine noise is gold. We use exactly two: one for &ldquo;you did the thing,&rdquo; one for &ldquo;something needs your attention.&rdquo;</li>
            <li><strong className="text-slate-900 font-semibold">The dashboard is a shared object, not personal.</strong> Multiple operators rotate through the same display across shifts. There&rsquo;s no concept of &ldquo;your view&rdquo; or &ldquo;your settings.&rdquo; We had to strip out personalisation we&rsquo;d built thoughtlessly.</li>
            <li><strong className="text-slate-900 font-semibold">The best feedback comes from watching, not asking.</strong> Operators are polite. They&rsquo;ll tell you the dashboard is fine while quietly working around six things that frustrate them. We learned to bring a notebook and stay quiet.</li>
          </ul>

          <blockquote className="border-l-[3px] border-teal-400 bg-teal-50 rounded-r-lg pl-5 pr-4 py-4 my-8 italic text-slate-700 text-base sm:text-lg leading-relaxed">
            Designing for the floor isn&rsquo;t about making things uglier or simpler — it&rsquo;s about removing every assumption your design system smuggles in from the world of SaaS at a desk. Test it on the floor. With gloves. In bad light. Then ship.
          </blockquote>

          <hr className="border-t border-slate-200 my-10" />

          <p className="text-base sm:text-lg text-slate-600 leading-[1.85] mb-6">
            If you&rsquo;re building anything that will run on a factory floor, a warehouse, a kitchen, a hospital ward, or any environment that isn&rsquo;t a quiet office — go visit before you wireframe. Half the design decisions you&rsquo;d make in a Figma file evaporate the moment you&rsquo;re standing where the user stands.
          </p>

          {/* Author footer */}
          <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-linear-to-br from-emerald-500 via-teal-500 to-cyan-500 flex items-center justify-center text-white text-lg font-medium shadow-md">PI</div>
              <div>
                <p className="text-sm font-semibold text-slate-800">Priya Iyer</p>
                <p className="text-xs text-slate-500">CodeFacts engineering team</p>
              </div>
            </div>
            <a href="/blogs" className="inline-flex items-center gap-2 text-sm font-medium text-teal-700 hover:text-teal-800 transition-colors">
              ← All posts
            </a>
          </div>
        </article>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="relative overflow-hidden bg-linear-to-br from-slate-900 via-slate-800 to-teal-900 px-5 sm:px-8 lg:px-16 py-16 sm:py-20">
        <div aria-hidden className="absolute -top-20 -right-20 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl" />
        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light text-white leading-tight mb-3">
            Building for the floor? <em className="italic text-teal-300">We can help.</em>
          </h2>
          <p className="text-base sm:text-lg text-white/75 mb-6 leading-relaxed">
            We design and ship dashboards for factories, warehouses, and field teams. First call is free.
          </p>
          <a href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-slate-900 text-xs sm:text-sm font-bold tracking-widest uppercase rounded-full hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-teal-400/30 transition-all duration-300">
            Get in Touch →
          </a>
        </div>
      </section>
    </div>
  );
}