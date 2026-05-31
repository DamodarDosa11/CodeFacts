'use client'
import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

function App() {
  const router = useRouter();

  // ─────────────────────────────────────────────────────────────────
  // EXISTING DATA & LOGIC — zero changes
  // ─────────────────────────────────────────────────────────────────

  const DesktopSlides = [
    { url: '/images/Web-1.png' },
    { url: '/images/Web-2.png' },
    { url: '/images/Web-3.png' },
    { url: '/images/Web-4.png' },
  ];

  const services = [
    { name: 'Internet Of Things',  href: '/internet-of-things'            },
    { name: 'Web Development',     href: '/web-development'               },
    { name: 'Mobile Development',  href: '/mobile-app-development'        },
    { name: 'SaaS Product',        href: '/software-development-services' },
    { name: 'UI/UX Design',        href: '/ui-ux-design'                  },
    { name: 'Digital Marketing',   href: '/digital-marketing-services'    },
  ];

  const maxLen = DesktopSlides.length;

  // ─────────────────────────────────────────────────────────────────
  // SEAMLESS INFINITE CAROUSEL  — clone-first technique
  // ─────────────────────────────────────────────────────────────────
  //
  // Strip layout:  [0] [1] [2] [3] [CLONE-of-0]
  //                 ↑                    ↑
  //              real slides         fake "slide 4"
  //
  // • We display slide indices 0 → 3 normally.
  // • After slide 3 we show a pixel-perfect clone of slide 0.
  // • When the transition to the clone finishes we instantly (no
  //   transition) teleport back to the real slide 0.
  //   The user sees nothing — both frames are identical.
  //
  // Result: forward-only, no reverse, no jump, no flicker.
  //
  const SLIDE_COUNT  = maxLen;                      // 4
  const CLONE_INDEX  = SLIDE_COUNT;                 // 4  — clone of slide 0
  const TOTAL_ITEMS  = SLIDE_COUNT + 1;             // 5 items in the strip

  const [displayIndex, setDisplayIndex]   = useState(0);   // which item is visible
  const [transitioning, setTransitioning] = useState(true); // false = skip transition
  const isJumping = useRef(false);

  // Advance one step every 3 s
  useEffect(() => {
    const id = setInterval(() => {
      setTransitioning(true);
      setDisplayIndex((prev) => prev + 1);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  // When we land on the clone (index 4), silently jump to real slide 0
  useEffect(() => {
    if (displayIndex !== CLONE_INDEX) return;
    // Wait for the CSS transition to finish (must match transition duration)
    const id = setTimeout(() => {
      setTransitioning(false);          // disable transition for 1 frame
      setDisplayIndex(0);               // teleport to real slide 0
    }, 820);                            // ← must equal transition duration ms
    return () => clearTimeout(id);
  }, [displayIndex, CLONE_INDEX]);

  // Re-enable transition after the silent teleport frame
  useEffect(() => {
    if (transitioning) return;
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setTransitioning(true));
    });
    return () => cancelAnimationFrame(id);
  }, [transitioning]);

  // Strip: real slides + one clone of slide 0 appended at the end
  const stripSlides = [...DesktopSlides, DesktopSlides[0]];

  // ─────────────────────────────────────────────────────────────────
  // ANIMATION STATE  (added — no existing logic altered)
  // ─────────────────────────────────────────────────────────────────

  /**
   * SYSTEM 1 — LANDING
   * `ready` flips to true on the first animation frame after mount.
   * Every visible element reads `ready` through a helper and
   * transitions from its hidden state to its final state.
   * Using rAF avoids the SSR→hydration flash.
   */
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  /**
   * SYSTEM 3 — MOUSE PARALLAX (hover/cursor movement)
   * Normalised to -0.5 … +0.5 so it's easy to scale per element.
   * Window-level so the devices still respond when cursor is on the
   * left-text panel.
   */
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e) => {
      setMouse({
        x: e.clientX / window.innerWidth  - 0.5,
        y: e.clientY / window.innerHeight - 0.5,
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // ─────────────────────────────────────────────────────────────────
  // ANIMATION HELPERS
  // ─────────────────────────────────────────────────────────────────

  /**
   * fadeUp(delayMs, yPx, blurPx)
   * Returns an inline style object. Apply to a wrapper div so it
   * never shares an element with a CSS animation (avoids transform
   * conflicts).
   *
   * Curve: cubic-bezier(.22,1,.36,1)  — fast-out spring, no overshoot.
   * Each text element gets a different delay + y-travel → stagger.
   */
  const fadeUp = (delay, y = 22, blur = 4) => ({
    opacity:   ready ? 1 : 0,
    transform: ready ? 'translateY(0px)' : `translateY(${y}px)`,
    filter:    ready ? 'blur(0px)'       : `blur(${blur}px)`,
    transition: [
      `opacity   .78s ${delay}ms cubic-bezier(.22,1,.36,1)`,
      `transform .82s ${delay}ms cubic-bezier(.22,1,.36,1)`,
      `filter    .60s ${delay}ms ease-out`,
    ].join(', '),
  });

  /**
   * fadeRight(delayMs)
   * Right panel enters along the X axis — deliberately different from
   * the left-panel's Y-axis entrance → feels like a split-screen reveal.
   */
  const fadeRight = (delay) => ({
    opacity:   ready ? 1 : 0,
    transform: ready ? 'translateX(0px)' : 'translateX(46px)',
    transition: [
      `opacity   .88s ${delay}ms cubic-bezier(.22,1,.36,1)`,
      `transform .88s ${delay}ms cubic-bezier(.22,1,.36,1)`,
    ].join(', '),
  });

  /**
   * Mouse-parallax styles for the two device frames.
   *
   * Laptop (far depth layer):
   *   moves OPPOSITE to the cursor at a small amplitude.
   *   Gives the impression that it is further away.
   *
   * Phone (near depth layer):
   *   moves WITH the cursor at a larger amplitude.
   *   Gives the impression that it floats in front of the laptop.
   *
   * The float-y CSS animations live on the inner <Image> elements,
   * which are children of these wrappers → transforms compose
   * correctly with zero conflict.
   */
  const laptopStyle = {
    transform:  `translate(${mouse.x * -12}px, ${mouse.y * -7}px)`,
    transition: 'transform 0.45s cubic-bezier(.25,.46,.45,.94)',
    willChange: 'transform',
  };

  // ─────────────────────────────────────────────────────────────────
  // KEYFRAME INJECTION — client-only to avoid SSR hydration mismatch
  // ─────────────────────────────────────────────────────────────────
  useEffect(() => {
    const id = 'section-float-keyframes';
    if (document.getElementById(id)) return;
    const style = document.createElement('style');
    style.id = id;
    style.textContent = `
      @keyframes section-float {
        0%   { transform: translateY(0px)   scale(1);    }
        50%  { transform: translateY(-20px) scale(1.02); }
        100% { transform: translateY(0px)   scale(1);    }
      }
    `;
    document.head.appendChild(style);
    return () => { document.getElementById(id)?.remove(); };
  }, []);

  // ─────────────────────────────────────────────────────────────────
  // RENDER
  // ─────────────────────────────────────────────────────────────────

  return (
    <>
      <div
        className="flex flex-col lg:flex-row gap-8 lg:gap-6 xl:gap-10 py-6 sm:py-8 lg:py-12 xl:py-14"
        style={{ animation: 'section-float 2.5s ease-in-out infinite' }}
      >

      {/* ═══════════════════════════════════════════════════════════
          LEFT PANEL — text & service tiles
          LANDING stagger order:
            0 ms   → badge    (y 14px, blur 3px)
            130 ms → h1       (y 30px, blur 6px)  ← biggest travel
            265 ms → para     (y 18px, no blur)
            390 ms → grid     (y 14px, no blur)
          Each wrapper div is a separate element from the content,
          so entering transforms never conflict with hover classes.
      ═══════════════════════════════════════════════════════════ */}
      <div className="w-full lg:w-[42%] xl:w-2/5 flex flex-col justify-center gap-4 sm:gap-5 lg:gap-6">

        {/* Badge */}
        <div style={fadeUp(0, 14, 3)}>
          <div className="inline-flex items-center gap-2 bg-violet-100 border border-violet-300 px-3 sm:px-4 py-1.5 text-[10px] sm:text-[11px] md:text-xs tracking-[1.5px] sm:tracking-[2px] uppercase text-violet-600 rounded-full w-fit">
            <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-pulse" />
            Software Consulting &amp; Development
          </div>
        </div>

        {/* H1 — largest blur + travel for maximum cinematic impact */}
        <div style={fadeUp(130, 30, 6)}>
          <h1 className="font-serif text-fluid-h1 font-light text-slate-800 leading-tight">
            Delivering Project{' '}
            <em className="italic text-blue-500 bg-clip-text">
              Success
            </em>{' '}
            No Matter What
          </h1>
        </div>

        {/* Paragraph — no blur, gentle rise */}
        <div style={fadeUp(265, 18, 0)}>
          <p className="text-slate-500 text-fluid-body leading-relaxed max-w-lg">
            End-to-end digital solutions crafted to accelerate your growth and
            modernise your operations.
          </p>
        </div>

        {/* ── Service grid ────────────────────────────────────────────
            The outer div handles the LANDING entrance (fadeUp).
            Each button gets an extra per-index transitionDelay for
            a cascade effect (first button 0ms extra, last +275ms).

            HOVER microinteractions are Tailwind-only on the button
            element, which is a child of the fadeUp wrapper →
            no transform conflict at any point.
        ─────────────────────────────────────────────────────────── */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-2 sm:gap-2.5"
          style={fadeUp(390, 14, 0)}
        >
          {services.map((service, i) => (
            <button
              key={service.name}
              type="button"
              onClick={() => router.push(service.href)}
              aria-label={`Go to ${service.name} page`}
              style={{
                /* cascade: each button appears 55 ms after the previous */
                transitionDelay: `${i * 55}ms`,
              }}
              className="
                group relative rounded-lg overflow-hidden text-center
                px-2.5 sm:px-3 py-2 sm:py-2.5 cursor-pointer
                bg-slate-900 border border-slate-700 text-white
                text-[11px] sm:text-xs font-medium tracking-tight
                sm:tracking-wide leading-tight shadow-sm
                transition-all duration-300 ease-out
                hover:border-red-500
                hover:-translate-y-0.75
                hover:scale-[1.04]
                hover:shadow-lg hover:shadow-violet-500/30
                hover:bg-slate-800
              "
            >
              {/* Gradient sweep — existing, untouched */}
              <span className="absolute inset-0 bg-linear-to-r from-violet-600/40 via-indigo-500/30 to-cyan-400/40 scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100" />
              <span className="relative z-10 inline-flex items-center justify-center gap-1 whitespace-nowrap text-white font-semibold">
                {service.name}
                <span
                  aria-hidden
                  className="hidden sm:inline-block translate-x-0 opacity-0 group-hover:translate-x-0.5 group-hover:opacity-100 transition-all duration-200"
                >
                  →
                </span>
              </span>
            </button>
          ))}
        </div>

      </div>

      {/* ═══════════════════════════════════════════════════════════
          RIGHT PANEL — sliding Web-1 … Web-4 carousel
          Centered with p-5 padding. The strip of images translates
          on X so each slide glides in from the right smoothly.
      ═══════════════════════════════════════════════════════════ */}
      <div
        className="w-full lg:w-[58%] xl:w-3/5 flex items-center justify-center p-5"
        style={fadeRight(185)}
      >
        {/* ── Mobile + Tablet (< lg) ───────────────────────────────── */}
        <div className="lg:hidden w-full flex items-center justify-center">
          {/* 80% wide — 10% gap on each side keeps it centred */}
          <div className="relative w-[80%] aspect-video rounded-xl overflow-hidden shadow-2xl">
            <div
              className="absolute inset-0 flex h-full"
              style={{
                width: `${TOTAL_ITEMS * 100}%`,
                transform: `translateX(-${(displayIndex / TOTAL_ITEMS) * 100}%)`,
                transition: transitioning
                  ? 'transform 0.82s cubic-bezier(0.77, 0, 0.175, 1)'
                  : 'none',
              }}
            >
              {stripSlides.map((slide, i) => (
                <div
                  key={`m-${i}`}
                  className="relative h-full"
                  style={{ width: `${100 / TOTAL_ITEMS}%` }}
                >
                  <Image
                    src={slide.url}
                    fill
                    priority={i === 0}
                    sizes="72vw"
                    className="object-contain object-center"
                    alt={`Platform preview ${(i % SLIDE_COUNT) + 1}`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Desktop (lg+) ───────────────────────────────────────── */}
        <div className="hidden lg:flex w-full items-center justify-center" style={laptopStyle}>
          {/* 80% wide — 10% gap on each side keeps it centred */}
          <div className="relative w-[80%] aspect-video hover:scale-102 rounded-xl overflow-hidden shadow-2xl">
            <div
              className="absolute inset-0 flex h-full"
              style={{
                width: `${TOTAL_ITEMS * 100}%`,
                transform: `translateX(-${(displayIndex / TOTAL_ITEMS) * 100}%)`,
                transition: transitioning
                  ? 'transform 0.82s cubic-bezier(0.77, 0, 0.175, 1)'
                  : 'none',
              }}
            >
              {stripSlides.map((slide, i) => (
                <div
                  key={`d-${i}`}
                  className="relative h-full"
                  style={{ width: `${100 / TOTAL_ITEMS}%` }}
                >
                  <Image
                    src={slide.url}
                    fill
                    priority={i === 0}
                    sizes="46vw"
                    className="object-contain object-center"
                    alt={`Platform preview ${(i % SLIDE_COUNT) + 1}`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
    </>
  );
}

export default App;