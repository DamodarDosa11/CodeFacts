import Link from "next/link";

export function Breadcrumbs({ trail }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm">
      <ol className="flex flex-wrap items-center gap-1.5 text-slate-500">
        {trail.map((item, i) => {
          const isLast = i === trail.length - 1;
          return (
            <li
              key={item.href + item.label}
              className="flex items-center gap-1.5"
            >
              {i > 0 && <span className="text-slate-300">/</span>}
              {isLast ? (
                <span className="text-indigo-950 font-medium">
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="hover:text-fuchsia-600 transition-colors"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function LegalHero({ eyebrow, title, accent, subtitle, lastUpdated }) {
  return (
    <section
      className="relative overflow-hidden border-b border-violet-100"
      style={{
        background:
          "linear-gradient(to bottom, #f5f3ff 0%, #faf7ff 50%, #ffffff 100%)",
      }}
    >
      <div
        aria-hidden
        className="absolute -top-32 -right-32 w-96 h-96 bg-fuchsia-300/20 rounded-full blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-20 -left-20 w-80 h-80 bg-violet-300/20 rounded-full blur-3xl"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-fluid-x py-fluid-y text-center">
        {eyebrow && (
          <p className="text-[10px] sm:text-xs tracking-widest uppercase text-fuchsia-600 mb-4 font-medium">
            {eyebrow}
          </p>
        )}
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-indigo-950 leading-tight mb-5">
          {title}{" "}
          {accent && (
            <em className="italic text-fuchsia-600 font-light">{accent}</em>
          )}
        </h1>
        {subtitle && (
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
        {lastUpdated && (
          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-sm border border-violet-200 rounded-full text-xs sm:text-sm text-slate-600">
            <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500" />
            Last updated{" "}
            <span className="font-semibold text-indigo-950">{lastUpdated}</span>
          </div>
        )}
      </div>
    </section>
  );
}

export function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-28 mb-10 sm:mb-12 group">
      <h2 className="font-serif text-2xl sm:text-3xl font-medium text-indigo-950 mb-4 leading-tight">
        {title}
      </h2>
      <div className="text-slate-700 leading-relaxed text-[15px] sm:text-base space-y-4">
        {children}
      </div>
    </section>
  );
}

export function List({ children }) {
  return (
    <ul className="space-y-2.5 pl-5 list-disc marker:text-fuchsia-500">
      {children}
    </ul>
  );
}

export function Callout({ children, tone = "neutral" }) {
  const tones = {
    neutral: "border-fuchsia-400 bg-violet-50 text-indigo-950",
    warning: "border-amber-400 bg-amber-50 text-amber-900",
  };
  return (
    <p
      className={`text-sm font-medium border-l-4 pl-4 py-3 rounded-r ${tones[tone]}`}
    >
      {children}
    </p>
  );
}

export function TableOfContents({ sections }) {
  return (
    <>
      <aside className="hidden lg:block lg:col-span-3">
        <div className="sticky top-24">
          <p className="text-[10px] tracking-widest uppercase text-fuchsia-600 mb-3 font-semibold">
            On this page
          </p>
          <nav className="max-h-[calc(100vh-8rem)] overflow-y-auto pr-2 -mr-2">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="block text-sm text-slate-600 hover:text-fuchsia-600 transition-colors py-1.5 border-l-2 border-transparent hover:border-fuchsia-400 pl-3"
              >
                {s.title}
              </a>
            ))}
          </nav>
        </div>
      </aside>

      <details className="lg:hidden mb-8 bg-violet-50 border border-violet-200 rounded-xl p-4 group">
        <summary className="cursor-pointer font-semibold text-indigo-950 text-sm flex items-center justify-between">
          <span>Jump to section</span>
          <span className="text-fuchsia-600 transition-transform group-open:rotate-180">
            ▼
          </span>
        </summary>
        <nav className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-sm text-slate-600 hover:text-fuchsia-600 transition-colors py-1"
            >
              {s.title}
            </a>
          ))}
        </nav>
      </details>
    </>
  );
}

export function ContactCallout({ email, phone, address, addressLines }) {
  return (
    <section id="contact" className="scroll-mt-28 mb-4">
      <h2 className="font-serif text-2xl sm:text-3xl font-medium text-indigo-950 mb-4 leading-tight">
        Contact Us
      </h2>
      <p className="text-slate-700 leading-relaxed text-[15px] sm:text-base mb-6">
        Don&rsquo;t hesitate to contact us if you have any questions.
      </p>

      <div className="grid sm:grid-cols-2 gap-4">
        <a
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Send email to ${email}`}
          className="group relative block overflow-hidden rounded-2xl border border-violet-200 bg-linear-to-br from-violet-50 via-white to-fuchsia-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-fuchsia-400 hover:shadow-xl hover:shadow-fuchsia-200/40"
        >
          {/* Glow Effect */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-linear-to-r from-fuchsia-100/40 to-violet-100/40" />

          <div className="relative z-10">
            <div className="mb-2 flex items-center gap-2 text-[10px] font-bold tracking-[0.25em] uppercase text-fuchsia-600">
              📧 Via Email
            </div>

            <div className="text-sm sm:text-base font-semibold text-indigo-950 break-all transition-colors duration-300 group-hover:text-fuchsia-600">
              {email}
            </div>
          </div>
        </a>

        <a
          href={`tel:${phone.replace(/\s/g, "")}`}
          className="group block p-5 bg-linear-to-br from-violet-50 to-fuchsia-50 border border-violet-200 rounded-xl hover:border-fuchsia-400 hover:shadow-md transition-all"
        >
          <div className="text-[10px] tracking-widest uppercase text-fuchsia-600 mb-2 font-semibold">
            Via Phone
          </div>
          <div className="text-indigo-950 font-semibold text-sm sm:text-base group-hover:text-fuchsia-600 transition-colors">
            {phone}
          </div>
        </a>
      </div>

      {addressLines && addressLines.length > 0 && (
        <div className="mt-6 p-5 bg-slate-50 border border-slate-200 rounded-xl">
          <div className="text-[10px] tracking-widest uppercase text-slate-500 mb-2 font-semibold">
            Registered Office
          </div>
          <div className="text-slate-700 text-sm leading-relaxed">
            {address && (
              <span className="font-semibold text-indigo-950 block mb-1">
                {address}
              </span>
            )}
            {addressLines.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
