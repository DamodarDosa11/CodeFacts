import { pad } from "./themes/pad";

const Ads = ({ eyebrow, title, titleEm, description, items, theme }) => {
  return (
    <section className={`${theme.sectionBg} ${pad} py-fluid-y`}>
      <p className={`text-[10px] sm:text-xs tracking-widest uppercase ${theme.text} mb-3 sm:mb-4`}>
        {eyebrow}
      </p>
      <h2 className="font-serif text-fluid-h1 md:text-fluid-stat font-light text-slate-800 leading-tight mb-3 sm:mb-4">
        {title} <em className={`italic ${theme.textDark}`}>{titleEm}</em>
      </h2>
      <p className="text-slate-500 text-fluid-body max-w-lg leading-relaxed mb-8 sm:mb-10 md:mb-14">
        {description}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
        {items.map(([sub, headline, body, cta]) => (
          <div
            key={sub}
            className={`bg-white border ${theme.border} ${theme.borderHover} p-5 sm:p-6 md:p-8 rounded-xl transition-all hover:scale-105 duration-300 flex flex-col shadow-sm hover:shadow-md`}
          >
            <div className={`text-[10px] sm:text-xs tracking-widest uppercase ${theme.text} mb-2 sm:mb-3`}>
              {sub}
            </div>
            <h3 className="font-serif text-lg sm:text-xl text-slate-800 leading-snug mb-3 sm:mb-4">
              {headline}
            </h3>
            <p className="text-fluid-body text-slate-500 leading-relaxed mb-5 sm:mb-6 flex-1">
              {body}
            </p>
            <a
              href="#contact"
              className={`block w-full bg-linear-to-r ${theme.gradient} text-white py-2.5 text-xs font-bold tracking-widest uppercase rounded hover:opacity-90 transition-all text-center`}
            >
              {cta}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Ads;