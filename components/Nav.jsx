import { pad } from "./themes/pad";

const Hero = ({
  title,
  titleEm,
  subtitle,
  description,
  ctaText,
  stats,
  imageSrc,
  frameSrc,
  theme,
}) => {
  return (
    <section
      className={`min-h-screen bg-linear-to-br ${theme.light} flex items-start ${pad} pt-12 pb-20 relative overflow-hidden`}
    >
      <div className="relative z-10 w-full flex flex-col md:flex-row items-center gap-10 md:gap-6">
        {/* LEFT — text content */}
        <div className="w-full md:w-2/5 shrink-0">
          <h1 className="font-serif text-fluid-h2 lg:text-5xl font-light leading-tight text-slate-800 mb-6">
            {title} <em className={`italic ${theme.textDark}`}>{titleEm}</em>
          </h1>

          {subtitle && (
            <h2 className="font-serif text-xl md:text-3xl font-light leading-tight text-slate-800 mb-6">
              {subtitle}
            </h2>
          )}

          <p className="text-slate-500 text-base lg:text-lg leading-relaxed mb-10">
            {description}
          </p>

          <a
            href="#contact"
            className={`inline-block ${theme.primary} ${theme.primaryHover} text-white px-8 py-4 text-xs font-bold tracking-widest uppercase rounded hover:opacity-90 transition-all shadow-xl ${theme.shadow}`}
          >
            {ctaText}
          </a>
        </div>

        {/* RIGHT — device frame with screenshot */}
        <div className="w-full md:w-3/5 relative flex flex-col items-center justify-center">
          <div
            className="relative w-4/5"
            style={{ aspectRatio: "1536 / 1024" }}
          >
            <div
              className="absolute overflow-hidden"
              style={{
                top: "17.19%",
                left: "15.17%",
                width: "69.60%",
                height: "60.35%",
              }}
            >
              <img
                src={imageSrc}
                alt="Platform preview"
                className="w-full h-full object-cover object-top" loading="lazy" decoding="async"/>
            </div>
            <img
              src={frameSrc}
              alt="Desktop frame"
              className="absolute inset-0 w-full h-full object-fill pointer-events-none z-10" loading="lazy" decoding="async"/>
          </div>

          <div
            className={`flex gap-12 mt-14 pt-10 border-t ${theme.border} flex-wrap`}
          >
            {stats.map(([n, l]) => (
              <div key={l}>
                <div
                  className={`font-serif text-4xl ${theme.textDark} leading-none`}
                >
                  {n}
                </div>
                <div className="text-xs text-slate-500 tracking-wider mt-1">
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
