import { pad } from "./themes/pad";

const Testimonials = ({ eyebrow, title, titleEm, items, theme }) => {
  return (
    <section className={`bg-white ${pad} py-fluid-y`}>
      <p className={`text-[10px] sm:text-xs tracking-widest uppercase ${theme.text} mb-3 sm:mb-4`}>
        {eyebrow}
      </p>
      <h2 className="font-serif text-fluid-h1 md:text-fluid-stat font-light text-slate-800 leading-tight mb-8 sm:mb-10 md:mb-14">
        {title} <em className={`italic ${theme.textDark}`}>{titleEm}</em>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
        {items.map(([name, role, quote]) => (
          <div
            key={name}
            className={`${theme.backgroundLight} border ${theme.border} ${theme.borderHover}  hover:scale-104 p-5 sm:p-6 md:p-8 lg:p-9 rounded-xl transition-all shadow-sm hover:shadow-md`}
          >
            <div className={`${theme.textDark} tracking-widest mb-3 sm:mb-4 md:mb-5 text-sm`}>
              ★★★★★
            </div>
            <p className="font-serif text-fluid-h3 italic leading-relaxed text-slate-600 mb-4 sm:mb-6">
              "{quote}"
            </p>
            <div className={`text-sm font-semibold ${theme.text}`}>{name}</div>
            <div className="text-xs text-slate-500 mt-1 leading-snug">{role}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;