import Image from "next/image";
import { pad } from "./themes/pad";
import { defaultTheme } from "./themes/themes";

/**
 * Hero component.
 *
 * The device frame on the right can render ONE of two things:
 *
 *   1. A live HTML dashboard — pass `dashboard` prop with sidebar /
 *      stats / tableHeaders / tableRows / brandName / url. Renders
 *      inside the frame's inner screen area, fitted responsively.
 *
 *   2. A screenshot image — pass `imageSrc` (and `frameSrc`).
 *      Fallback for pages that want a static image, or for any
 *      existing usages that haven't switched to dashboard mode yet.
 *
 *   If `dashboard` is provided, it wins and the image is ignored.
 *   If neither is provided, nothing renders in the frame.
 *
 * Optional `tiles` prop is still supported — decorative floating
 * tiles anchored to the frame's corners. Unchanged from before.
 *
 * The frame floats on a 7s ease-in-out loop via the `hero-float`
 * keyframe scoped inside this component.
 */
const Hero = ({
  title = "",
  titleEm = "",
  subtitle = "",
  description = "",
  ctaText = "Get Started",
  stats = [],
  imageSrc = "",
  frameSrc = "",
  theme = defaultTheme,
  tiles = null,
  dashboard = null,
}) => {
  const hasDashboard = dashboard && frameSrc;
  const hasImage     = imageSrc && frameSrc;
  const showFrame    = hasDashboard || hasImage;

  return (
    <section
      className={`${theme.light} ${pad} pb-12 sm:pb-16 md:pb-20 relative overflow-hidden`}
    >
      {/*
        @keyframes hero-float was previously declared in an inline
        <style>{...}</style> block here. Moved to app/globals.css and
        registered as a Tailwind animation utility (animate-hero-float).
      */}

      <div className="relative z-10 w-full flex flex-col lg:flex-row items-center gap-8 sm:gap-10 lg:gap-12 xl:gap-16">
        {/* LEFT — text */}
        <div className="w-full lg:w-[42%] xl:w-2/5 shrink-0 text-center lg:text-left">
          <h1 className="font-serif text-fluid-h1 font-light leading-tight text-slate-800 mb-4 sm:mb-5 md:mb-6">
            {title} <em className={`italic ${theme.textDark}`}>{titleEm}</em>
          </h1>

          {subtitle && (
            <h2 className="font-serif text-fluid-h3 lg:text-xl xl:text-2xl 2xl:text-3xl font-light leading-snug text-slate-800 mb-4 sm:mb-5 md:mb-6">
              {subtitle}
            </h2>
          )}

          <p className="text-slate-500 text-fluid-body leading-relaxed mb-6 sm:mb-8 md:mb-10 max-w-xl mx-auto lg:mx-0">
            {description}
          </p>

          <a
            href="#contact"
            className={`inline-block ${theme.primary} text-white px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 text-[11px] sm:text-xs font-bold tracking-widest uppercase rounded transition-all shadow-xl ${theme.shadow} whitespace-nowrap`}
          >
            {ctaText}
          </a>
        </div>

        {/* RIGHT — device frame */}
        <div className="w-full lg:w-[58%] xl:w-3/5 relative flex flex-col items-center justify-center">
          {showFrame && (
            <div
              className="relative w-full max-w-xl lg:max-w-none aspect-1536/1024 animate-hero-float"
            >
              {/* INNER SCREEN AREA — same % box the image used.
                  Container query lets the dashboard scale to the
                  frame's actual rendered size instead of guessing. */}
              <div
                className="absolute overflow-hidden @container"
                style={{
                  top: "17.19%",
                  left: "15.17%",
                  width: "69.60%",
                  height: "60.35%",
                }}
              >
                {hasDashboard ? (
                  <FrameDashboard dashboard={dashboard} theme={theme} />
                ) : (
                  <Image
                    src={imageSrc}
                    alt="Platform preview"
                    fill
                    className="w-full h-full object-cover object-top"
                    loading="lazy"/>
                )}
              </div>

              {/* Frame overlay */}
              <Image
                src={frameSrc}
                alt="Desktop frame"
                fill
                className="absolute inset-0 w-full h-full object-fill pointer-events-none z-10"
                loading="lazy"/>

              {/* Tile slots — anchored to frame corners */}
              {tiles?.topLeft && (
                <div className="absolute top-0 left-0 -translate-x-1/4 -translate-y-1/3 z-20 hidden lg:block">
                  {tiles.topLeft}
                </div>
              )}
              {tiles?.topRight && (
                <div className="absolute top-0 right-0 translate-x-1/4 -translate-y-1/3 z-20 hidden lg:block">
                  {tiles.topRight}
                </div>
              )}
              {tiles?.bottomLeft && (
                <div className="absolute bottom-0 left-0 -translate-x-1/4 translate-y-1/3 z-20 hidden lg:block">
                  {tiles.bottomLeft}
                </div>
              )}
              {tiles?.bottomRight && (
                <div className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/3 z-20 hidden lg:block">
                  {tiles.bottomRight}
                </div>
              )}
            </div>
          )}

          {stats.length > 0 && (
            <div
              className={`flex justify-center lg:justify-start gap-6 sm:gap-8 md:gap-12 mt-8 sm:mt-10 md:mt-14 pt-6 sm:pt-8 md:pt-10 border-t ${theme.border} flex-wrap w-full`}
            >
              {stats.map(([n, l]) => (
                <div key={l} className="text-center lg:text-left">
                  <div
                    className={`font-serif text-fluid-stat ${theme.textDark} leading-none`}
                  >
                    {n}
                  </div>
                  <div className="text-[10px] sm:text-xs text-slate-500 tracking-wider mt-1">
                    {l}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;

/* ────────────────────────────────────────────────────────────────
   FrameDashboard — fits inside the frame's 69.60% × 60.35% box.
   Mirrors the Mockup component's structure (sidebar + stats +
   table) but compressed for the smaller canvas.

   Uses @container queries so text/padding adapt to the frame's
   actual rendered width, not the viewport width. This is what
   makes it responsive across Hero sizes on all screens.
   ──────────────────────────────────────────────────────────────── */
const FrameDashboard = ({ dashboard, theme }) => {
  const {
    url         = "",
    brandName   = "",
    sidebar     = [],
    stats       = [],
    tableHeaders = [],
    tableRows   = [],
  } = dashboard;

  const statusClasses = (s) =>
    s === "confirmed" || s === "normal"
      ? "bg-green-100 text-green-700"
      : s === "pending" || s === "warning"
      ? "bg-amber-100 text-amber-700"
      : "bg-red-100 text-red-600";

  const statusLabel = (s) =>
    s === "confirmed" ? "Confirmed"
    : s === "pending"  ? "Pending"
    : s === "normal"   ? "Normal"
    : s === "warning"  ? "Warning"
    : s === "critical" ? "Critical"
    : "Follow-up";

  return (
    <div className="w-full h-full bg-white flex flex-col">
      {/* Browser chrome */}
      <div className="bg-slate-100 px-2 @md:px-3 py-1.5 @md:py-2 flex items-center gap-1 @md:gap-1.5 border-b border-slate-200 shrink-0">
        <span className="w-1.5 h-1.5 @md:w-2 @md:h-2 rounded-full bg-red-400" />
        <span className="w-1.5 h-1.5 @md:w-2 @md:h-2 rounded-full bg-yellow-400" />
        <span className="w-1.5 h-1.5 @md:w-2 @md:h-2 rounded-full bg-green-400" />
        <span className="ml-1 @md:ml-2 bg-slate-200/70 rounded px-1.5 @md:px-2 py-0.5 text-[7px] @md:text-[9px] text-slate-500 font-mono truncate max-w-[70%]">
          {url}
        </span>
      </div>

      {/* Body: sidebar + main */}
      <div className="flex flex-1 min-h-0">
        {/* Sidebar */}
        <div className={`w-20 @md:w-24 ${theme.backgroundLight} border-r ${theme.border} py-2 @md:py-2.5 shrink-0 overflow-hidden`}>
          <div className={`px-2 @md:px-2.5 pb-2 border-b ${theme.border} mb-1.5`}>
            <span className={`font-serif text-[8px] @md:text-[10px] ${theme.textDark} tracking-wider truncate block`}>
              {brandName}
            </span>
          </div>
          {sidebar.map(([ic, label, active]) => (
            <div
              key={label}
              className={`flex items-center gap-1 @md:gap-1.5 px-2 @md:px-2.5 py-1 text-[7px] @md:text-[9px] truncate ${
                active
                  ? `${theme.background} ${theme.textDark}`
                  : "text-slate-500"
              }`}
            >
              <span className="text-[8px] @md:text-[10px] shrink-0">{ic}</span>
              <span className="truncate">{label}</span>
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="flex-1 p-1.5 @md:p-2.5 bg-white min-w-0 overflow-hidden">
          {/* Stat cards — 2x2 grid */}
          <div className="grid grid-cols-2 gap-1 @md:gap-1.5 mb-1.5 @md:mb-2">
            {stats.slice(0, 4).map(([l, v]) => (
              <div
                key={l}
                className={`${theme.backgroundLight} border ${theme.border} rounded p-1 @md:p-1.5 text-left overflow-hidden`}
              >
                <div className="text-[6px] @md:text-[8px] text-slate-500 tracking-wider leading-tight truncate">
                  {l}
                </div>
                <div className={`font-serif text-[10px] @md:text-sm ${theme.textDark} leading-none mt-0.5 truncate`}>
                  {v}
                </div>
              </div>
            ))}
          </div>

          {/* Table */}
          <div className="bg-slate-50 border border-slate-200 rounded overflow-hidden">
            <div className={`grid grid-cols-4 ${theme.background} px-1 @md:px-1.5 py-0.5 @md:py-1 gap-1`}>
              {tableHeaders.map((h) => (
                <div
                  key={h}
                  className={`text-[6px] @md:text-[7px] tracking-wider ${theme.text} uppercase text-left truncate`}
                >
                  {h}
                </div>
              ))}
            </div>
            {tableRows.map(([g, e, v, s]) => (
              <div
                key={g}
                className="grid grid-cols-4 px-1 @md:px-1.5 py-0.5 @md:py-1 gap-1 border-t border-slate-200 text-[7px] @md:text-[8px] text-slate-600 text-left items-center"
              >
                <div className="truncate">{g}</div>
                <div className="truncate">{e}</div>
                <div className="truncate">{v}</div>
                <div>
                  <span
                    className={`px-1 py-0 rounded-full text-[5px] @md:text-[7px] font-semibold ${statusClasses(s)} whitespace-nowrap`}
                  >
                    {statusLabel(s)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};