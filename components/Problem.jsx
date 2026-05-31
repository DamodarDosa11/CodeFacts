import { pad } from "./themes/pad";

const Problem = ({
  eyebrow,
  title,
  titleEm,
  description,
  problems,
  solutionTitle,
  solutions,
  theme,
}) => {
  return (
    <section className={`${theme.sectionBg} ${pad} py-fluid-y`}>
      <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-start lg:items-center">
        {/* Problems column */}
        <div>
          <p className={`text-[10px] sm:text-xs tracking-widest uppercase ${theme.text} mb-3 sm:mb-4`}>
            {eyebrow}
          </p>
          <h2 className="font-serif text-fluid-h1 md:text-fluid-h1 font-light text-slate-800 leading-tight mb-4 sm:mb-5">
            {title} <em className={`italic ${theme.textDark}`}>{titleEm}</em>
          </h2>
          <p className="text-slate-500 text-fluid-body leading-relaxed mb-6 sm:mb-8">
            {description}
          </p>

          <ul>
            {problems.map(([icon, text]) => (
              <li
                key={text}
                className="flex items-start gap-3 sm:gap-4 py-3 sm:py-4 border-b border-slate-200 last:border-0 text-slate-600 text-fluid-body"
              >
                <span
                  className="shrink-0 text-xs mt-0.5"
                >
                  {icon}
                </span>
                <span className="leading-relaxed">{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Solutions column */}
        <div
          className={`${theme.light} border ${theme.border} p-6 sm:p-8 md:p-10 rounded-xl shadow-sm`}
        >
          <h3 className={`font-serif text-xl sm:text-2xl ${theme.textDark} mb-4 sm:mb-6`}>
            {solutionTitle}
          </h3>
          {solutions.map((f) => (
            <div
              key={f}
              className={`flex items-start sm:items-center gap-3 py-2.5 sm:py-3 border-b ${theme.border} last:border-0 text-slate-600 text-fluid-body`}
            >
              <span
                className="shrink-0 text-white text-xs font-bold mt-0.5 sm:mt-0"
              >
                ✓
              </span>
              <span className="leading-relaxed">{f}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Problem;