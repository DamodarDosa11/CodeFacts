"use client";
import { pad } from "./themes/pad";

/**
 * LogoBar — strip of pills used two ways:
 *   1) industries served    (items are clickable, scroll to #features)
 *   2) tech stack / tooling (items are static but show tooltip on hover)
 *
 * Items can be:
 *   - a plain string: "Healthcare"                           (backward compatible)
 *   - an object:      { label, icon?, href?, tooltip? }      (enables new behaviour)
 *
 * Behaviour:
 *   - href starting with "#" smooth-scrolls to that element
 *   - tooltip appears on hover via native title attribute
 *   - icon (emoji or character) renders to the left of the label
 *   - non-clickable pills stay static (no hover lift) so they don't
 *     promise interactivity they can't deliver
 */
const LogoBar = ({ label, items, theme }) => {
  // Accept both shapes
  const normalized = items.map((item) =>
    typeof item === "string" ? { label: item } : item
  );

  const scrollToAnchor = (e, href) => {
    if (!href || !href.startsWith("#")) return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className={`relative bg-white border-b ${theme.border} ${pad} py-6 sm:py-8 overflow-hidden`}>
      {/* Top gradient accent line — subtle cue that this strip is branded */}
      <div
        aria-hidden
        className={`absolute top-0 inset-x-0 h-0.5 bg-linear-to-r ${theme.gradient} opacity-40`}
      />

      <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
        {/* Label with pulsing dot — signals "this is live content" */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="relative flex h-2 w-2" aria-hidden>
            <span className={`absolute inline-flex h-full w-full rounded-full ${theme.dot} opacity-75 animate-ping`} />
            <span className={`relative inline-flex h-2 w-2 rounded-full ${theme.dot}`} />
          </span>
          <span className="text-[10px] sm:text-xs tracking-widest uppercase font-semibold text-slate-700 whitespace-nowrap">
            {label}
          </span>
        </div>

        {/* Pills — horizontal scroll on mobile, wraps on larger screens */}
        <div className="flex gap-2 sm:gap-3 overflow-x-auto sm:flex-wrap pb-2 sm:pb-0 -mx-2 px-2 sm:mx-0 sm:px-0">
          {normalized.map((item) => {
            const clickable = Boolean(item.href);

            const pillCls = `group relative inline-flex items-center gap-2 shrink-0 px-3.5 sm:px-4 py-2 sm:py-2.5 bg-white border ${theme.border} text-[11px] sm:text-xs tracking-wide text-slate-600 rounded-full whitespace-nowrap shadow-sm overflow-hidden transition-all duration-300 ease-out ${
              clickable
                ? `cursor-pointer hover:-translate-y-0.5 hover:shadow-lg ${theme.borderHover}`
                : "cursor-default"
            }`;

            const inner = (
              <>
                {/* Gradient fill revealed on hover */}
                {clickable && (
                  <span
                    aria-hidden
                    className={`absolute inset-0 bg-linear-to-r ${theme.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />
                )}

                {/* Icon (optional) */}
                {item.icon && (
                  <span
                    className={`relative z-10 text-base leading-none ${
                      clickable ? "transition-transform duration-300 group-hover:scale-110" : ""
                    }`}
                  >
                    {item.icon}
                  </span>
                )}

                {/* Label */}
                <span
                  className={`relative z-10 ${
                    clickable ? "transition-colors duration-300 group-hover:text-white" : ""
                  }`}
                >
                  {item.label}
                </span>

                {/* Arrow cue — appears on hover for clickable pills */}
                {clickable && (
                  <span
                    aria-hidden
                    className="relative z-10 text-white text-sm -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    →
                  </span>
                )}
              </>
            );

            return clickable ? (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => scrollToAnchor(e, item.href)}
                title={item.tooltip || ""}
                className={pillCls}
              >
                {inner}
              </a>
            ) : (
              <span
                key={item.label}
                title={item.tooltip || ""}
                className={pillCls}
              >
                {inner}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LogoBar;