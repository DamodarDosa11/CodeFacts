import { pad } from "./themes/pad";

const Features = ({ eyebrow, title, titleEm, items, theme }) => {
  return (
    <section
      id="features"
      className={`${theme.sectionBg} ${pad} py-fluid-y`}
    >
      <div className="text-center mb-8 sm:mb-12 md:mb-16">
        <p className={`text-[10px] sm:text-xs tracking-widest uppercase ${theme.text} mb-3 sm:mb-4`}>
          {eyebrow}
        </p>
        <h2 className="font-serif text-fluid-h1 md:text-fluid-stat font-light text-slate-800 leading-tight">
          {title}
          <br />
          <em className={`italic ${theme.textDark}`}>{titleEm}</em>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
        {items.map(([icon, itemTitle, desc]) => (
          <div
            key={itemTitle}
            className={`bg-white border ${theme.border} ${theme.borderHover} p-5 sm:p-6 md:p-8 rounded-xl hover:shadow-md hover:scale-104 transition-all duration-300 shadow-sm`}
          >
            <div
              className="text-lg sm:text-xl mb-4 sm:mb-6"
            >
              {icon}
            </div>
            <h3 className="font-serif text-lg sm:text-xl font-semibold text-slate-800 mb-2 sm:mb-3">
              {itemTitle}
            </h3>
            <p className="text-fluid-body leading-relaxed text-slate-500">
              {desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;