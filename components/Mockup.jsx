import { pad } from "./themes/pad";

const Mockup = ({
  eyebrow,
  title,
  titleEm,
  description,
  url,
  brandName,
  sidebar,
  stats,
  tableHeaders,
  tableRows,
  theme,
}) => {
  const statusClasses = (s) =>
    s === "confirmed"
      ? "bg-green-100 text-green-700"
      : s === "pending"
      ? `${theme.background} ${theme.textDark}`
      : "bg-red-100 text-red-600";

  const statusLabel = (s) =>
    s === "confirmed" ? "Confirmed" : s === "pending" ? "Pending" : "Follow-up";

  return (
    <section
      className={`${theme.sectionBg} ${pad} py-fluid-y text-center`}
    >
      <p className={`text-[10px] sm:text-xs tracking-widest uppercase ${theme.text} mb-3 sm:mb-4`}>
        {eyebrow}
      </p>
      <h2 className={`font-serif text-fluid-h1 md:text-fluid-stat font-light ${theme.textDark} mb-3 sm:mb-4`}>
        {title} <em className={`italic ${theme.textDark}`}>{titleEm}</em>
      </h2>
      <p className="text-slate-500 text-fluid-body max-w-lg mx-auto mb-8 sm:mb-10 md:mb-12 leading-relaxed">
        {description}
      </p>

      <div
        className={`max-w-3xl mx-auto bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-xl ${theme.shadow} border ${theme.border}`}
      >
        {/* Browser chrome */}
        <div className="bg-slate-100 px-3 sm:px-4 py-2.5 sm:py-3 flex items-center gap-1.5 sm:gap-2 border-b border-slate-200">
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-red-400" />
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-yellow-400" />
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-green-400" />
          <span className="ml-2 sm:ml-3 bg-slate-200/70 rounded px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs text-slate-500 font-mono truncate max-w-[70%]">
            {url}
          </span>
        </div>

        <div className="flex min-h-96">
          {/* Sidebar — hidden below md */}
          <div
            className={`w-40 lg:w-44 ${theme.backgroundLight} border-r ${theme.border} py-4 sm:py-5 hidden md:block shrink-0`}
          >
            <div className={`px-4 pb-4 border-b ${theme.border} mb-3`}>
              <span className={`font-serif text-sm text-gray-700 tracking-wider`}>
                {brandName}
              </span>
            </div>
            {sidebar.map(([ic, label, active]) => (
              <div
                key={label}
                className={`flex items-center gap-2.5 px-4 py-2 lg:py-2.5 text-xs cursor-pointer transition-all ${
                  active
                    ? `bg-slate-200 text-gray-700`
                    : "text-slate-700 hover:text-slate-700"
                }`}
              >
                <span>{ic}</span>
                {label}
              </div>
            ))}
          </div>

          {/* Main content */}
          <div className="flex-1 p-4 sm:p-5 md:p-6 bg-white min-w-0">
            {/* Stat cards */}
            <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-3 sm:mb-4">
              {stats.map(([l, v]) => (
                <div
                  key={l}
                  className={`${theme.backgroundLight} border ${theme.border} rounded-lg p-3 sm:p-4 text-left`}
                >
                  <div className="text-[9px] sm:text-xs text-slate-800 mb-1.5 sm:mb-2 tracking-wider leading-tight">
                    {l}
                  </div>
                  <div
                    className={`font-serif text-xl sm:text-fluid-h2 text-gray-700 leading-none`}
                  >
                    {v}
                  </div>
                </div>
              ))}
            </div>

            {/* Table (md+) */}
            <div className="hidden md:block bg-slate-50 border border-slate-200 rounded-lg overflow-hidden">
              <div className={`grid grid-cols-4 ${theme.background} px-3 py-2 gap-2`}>
                {tableHeaders.map((h) => (
                  <div
                    key={h}
                    className={`text-xs tracking-wider ${theme.text} uppercase text-left`}
                  >
                    {h}
                  </div>
                ))}
              </div>
              {tableRows.map(([g, e, v, s]) => (
                <div
                  key={g}
                  className="grid grid-cols-4 px-3 py-3 gap-2 border-t border-slate-200 text-xs text-slate-600 text-left"
                >
                  <div className="truncate">{g}</div>
                  <div className="truncate">{e}</div>
                  <div className="truncate">{v}</div>
                  <div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusClasses(s)}`}
                    >
                      {statusLabel(s)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Card stack (below md) */}
            <div className="md:hidden space-y-2">
              {tableRows.map(([g, e, v, s]) => (
                <div
                  key={g}
                  className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-left"
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="font-semibold text-slate-700 text-sm truncate">
                      {g}
                    </div>
                    <span
                      className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusClasses(s)}`}
                    >
                      {statusLabel(s)}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500">
                    {e} · {v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mockup;