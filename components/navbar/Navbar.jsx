"use client";
import Link from "next/link";
import React, { useEffect, useRef, useState, useCallback } from "react";
import { FiArrowUpRight, FiMenu, FiX, FiChevronDown } from "react-icons/fi";
import { SERVICES_ITEMS, PRODUCTS_ITEMS, AYPASA_ITEMS } from "./navItems";
import Image from "next/image";

/* ── CLOSE DELAY ──────────────────────────────────────────────────────────
   120 ms is enough time to let the cursor bridge the DROPDOWN_GAP between
   the trigger button and the floating panel without accidentally closing it,
   while still feeling instant to the user when they move away to the left,
   right, or below the dropdown.  The previous 2000 ms value kept the
   dropdown open for two full seconds after the cursor had left — this fixes
   that UX issue.                                                           */
const HOVER_CLOSE_DELAY = 120;
const DROPDOWN_GAP = 32; /* px below trigger */

/* ──────────────────────────────────────────────────────────────
   ANNOUNCEMENT STRIP — inline SVG icons (dependency-free)
   ────────────────────────────────────────────────────────────── */
const PhoneIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
const MailIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);
const MegaphoneIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
  </svg>
);

const STRIP_MESSAGES = [
  { msg: "Now building - AI Agents & Agentic AI Automation", cta: "Talk to our team →", href: "/ai-agents" },
  { msg: "USA + India delivery teams ·", cta: "See how we work →", href: "/about" },
  { msg: "We're hiring — Marketing & Mobile Developers", cta: "View openings →", href: "/careers" },
];
const STRIP_ROTATE_MS = 4500;
const STRIP_FADE_MS = 300;

/* ── Desktop DanceBtn (declared outside `Navbar` to avoid recreation) ── */
const DanceBtn = ({
  active,
  children,
  onClick,
  onMouseEnter,
  onMouseLeave,
  refEl,
  hasCaret,
  href,
  ...rest
}) => {
  const cls = `relative group flex items-center gap-1 px-3 py-2 text-[15px] font-medium tracking-wide cursor-pointer transition-all duration-300 hover:-translate-y-0.5 ${
    active ? "text-lime-700" : "text-[#4A3B2C] hover:text-lime-700"
  }`;
  const inner = (
    <>
      <span>{children}</span>
      {hasCaret && (
        <FiChevronDown
          size={14}
          className={`transition-transform duration-300 ${
            active ? "rotate-180 text-lime-600" : "group-hover:rotate-180"
          }`}
        />
      )}
      <span
        aria-hidden
        className={`absolute left-3 right-3 bottom-1 h-0.5 origin-left rounded-full bg-lime-600 transition-transform duration-300 ${
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        }`}
      />
      <span
        aria-hidden
        className={`absolute inset-0 -z-10 rounded-full bg-lime-300/0 blur-md transition-colors duration-300 ${
          active ? "bg-lime-300/10" : "group-hover:bg-lime-300/10"
        }`}
      />
    </>
  );
  if (href) {
    return (
      <Link href={href} legacyBehavior>
        <a
          ref={refEl}
          onClick={onClick}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          className={cls}
          {...rest}
        >
          {inner}
        </a>
      </Link>
    );
  }
  return (
    <button
      ref={refEl}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={cls}
      {...rest}
    >
      {inner}
    </button>
  );
};

const Navbar = () => {

  /* ── announcement strip state ── */
  const [stripIdx, setStripIdx] = useState(0);
  const [stripVisible, setStripVisible] = useState(true);

  /* ── desktop dropdown state ── */
  const [activeMenu, setActiveMenu] = useState(null);
  const [isPinned, setIsPinned] = useState(false);
  const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0 });

  /* ── mobile state ── */
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);

  const servicesRef = useRef(null);
  const productsRef = useRef(null);
  const aypasaRef = useRef(null);
  const dropdownRef = useRef(null);
  const timerRef = useRef(null);
  /* Ref on the OUTER fixed nav wrapper. A ResizeObserver reads this
     element's height on every layout change and writes it to
     body { padding-top } — the single source of truth for where
     page content starts. app/layout.js must NOT add its own pt-*. */
  const navWrapperRef = useRef(null);

  const isOpen = activeMenu !== null;

  const activeItems =
    activeMenu === "products"
      ? PRODUCTS_ITEMS
      : activeMenu === "aypasa"
      ? AYPASA_ITEMS
      : SERVICES_ITEMS;
  const activeTitle =
    activeMenu === "products"
      ? "Products"
      : activeMenu === "aypasa"
      ? "Aypasa"
      : "Services";
  const getTriggerRef = (menu) =>
    menu === "products" ? productsRef : menu === "aypasa" ? aypasaRef : servicesRef;

  const clearCloseTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    timerRef.current = setTimeout(() => {
      setActiveMenu(null);
      setIsPinned(false);
    }, HOVER_CLOSE_DELAY);
  }, [clearCloseTimer]);

  /* ── Measure navbar height → body padding-top ── */
  useEffect(() => {
    const el = navWrapperRef.current;
    if (!el || typeof window === "undefined") return;

    const apply = () => {
      const h = el.getBoundingClientRect().height;
      document.body.style.paddingTop = `${h}px`;
    };

    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    window.addEventListener("resize", apply);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", apply);
      document.body.style.paddingTop = "";
    };
  }, []);

  /* ── strip rotation ── */
  useEffect(() => {
    let swapTimeout;
    const interval = setInterval(() => {
      setStripVisible(false);
      swapTimeout = setTimeout(() => {
        setStripIdx((cur) => (cur + 1) % STRIP_MESSAGES.length);
        setStripVisible(true);
      }, STRIP_FADE_MS);
    }, STRIP_ROTATE_MS);
    return () => {
      clearInterval(interval);
      clearTimeout(swapTimeout);
    };
  }, []);

  /* ── reposition dropdown on open + on window resize/scroll ── */
  useEffect(() => {
    if (!activeMenu) return;
    const updatePosition = () => {
      const ref = getTriggerRef(activeMenu);
      if (ref?.current) {
        const rect = ref.current.getBoundingClientRect();
        setDropdownPos({
          top: rect.bottom + DROPDOWN_GAP,
          left: rect.left + rect.width / 2,
        });
      }
    };
    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [activeMenu, scheduleClose, clearCloseTimer]);

  /* ── GLOBAL mousemove safety net ──────────────────────────────────────
     Clears the close timer while cursor is inside either the trigger
     button or the dropdown panel.  The moment both rects are vacated,
     scheduleClose() starts a HOVER_CLOSE_DELAY (120 ms) countdown.
     Because 120 ms is very short, moving to the left / right / below
     the dropdown now causes an almost-immediate close.                  */
  useEffect(() => {
    if (!activeMenu) return;
    const isInsideRect = (e, rect) =>
      rect &&
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom;
    const handleMouseMove = (e) => {
      const triggerRef = getTriggerRef(activeMenu);
      const triggerRect = triggerRef.current?.getBoundingClientRect();
      const dropdownRect = dropdownRef.current?.getBoundingClientRect();
      const inTrigger = isInsideRect(e, triggerRect);
      const inDropdown = isInsideRect(e, dropdownRect);
      if (inTrigger || inDropdown) {
        clearCloseTimer();
      } else {
        scheduleClose();
      }
    };
    /* Small initial grace period so the dropdown can open before the
       global handler starts checking — prevents a race on first paint. */
    const startImmediately = setTimeout(() => {
      scheduleClose();
    }, 100);
    document.addEventListener("mousemove", handleMouseMove);
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      clearTimeout(startImmediately);
    };
  }, [activeMenu, clearCloseTimer, scheduleClose]);

  /* ── close on outside click ── */
  useEffect(() => {
    const handleOutsideClick = (e) => {
      const inServices = servicesRef.current?.contains(e.target);
      const inProducts = productsRef.current?.contains(e.target);
      const inAypasa = aypasaRef.current?.contains(e.target);
      const inDropdown = dropdownRef.current?.contains(e.target);
      if (!inServices && !inProducts && !inAypasa && !inDropdown) {
        clearCloseTimer();
        setActiveMenu(null);
        setIsPinned(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [clearCloseTimer]);

  /* ── close everything if resizing crosses breakpoint ── */
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
        setMobileSection(null);
      } else {
        setActiveMenu(null);
        setIsPinned(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* ── lock body scroll when mobile drawer is open ── */
  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  /* ── cleanup timer on unmount ── */
  useEffect(() => {
    return () => clearCloseTimer();
  }, [clearCloseTimer]);

  /* ── desktop handlers ── */
  const handleTriggerEnter = (menu) => {
    clearCloseTimer();
    setActiveMenu(menu);
  };
  const handleTriggerLeave = () => {
    scheduleClose();
  };
  const handleDropdownEnter = () => {
    clearCloseTimer();
  };
  const handleDropdownLeave = () => {
    scheduleClose();
  };
  const handleTriggerClick = (e, menu) => {
    e.stopPropagation();
    clearCloseTimer();
    if (activeMenu === menu) setActiveMenu(null);
    else setActiveMenu(menu);
  };

  /* ── mobile handlers ── */
  const toggleMobileSection = (section) => {
    setMobileSection((cur) => (cur === section ? null : section));
  };

  const mid = Math.ceil(activeItems.length / 2);
  const col1 = activeItems.slice(0, mid);
  const col2 = activeItems.slice(mid);

  

  const currentStrip = STRIP_MESSAGES[stripIdx];

  return (
    <>
      <div ref={navWrapperRef} className="fixed top-0 left-0 right-0 z-50">

        {/* ═══ 1. ANNOUNCEMENT STRIP ═══ */}
        <div
          className="
            bg-blue-900 text-white font-sans
            min-h-9
            flex flex-col md:flex-row items-center md:justify-between
            gap-1 sm:gap-2 md:gap-3 lg:gap-4
            px-2.5 sm:px-3.5 md:px-5 lg:px-7
            py-1.5
            text-[10px] sm:text-[11px] md:text-xs lg:text-[13px]
          "
        >
          {/* Invisible left mirror — keeps centered message visually centred */}
          <div className="hidden md:flex invisible items-center gap-x-3 lg:gap-x-3.5 shrink-0 text-xs">
            <span className="inline-flex items-center gap-1.5">
              <PhoneIcon className="w-3.5 h-3.5 shrink-0" />
              +91 74163 82164
            </span>
            <span className="hidden lg:inline-block w-px h-3.5 bg-white/25" />
            <span className="hidden lg:inline-flex items-center gap-1.5">codefactssolutions@gmail.com</span>
          </div>

          {/* Center: rotating message */}
          <div className="flex items-center justify-center min-w-0 w-full md:flex-1">
            <span
              className={`
                inline-flex flex-wrap items-center justify-center
                gap-x-1.5 sm:gap-x-2 gap-y-0.5
                max-w-full text-center leading-snug
                transition-opacity duration-300
                ${stripVisible ? "opacity-100" : "opacity-0"}
              `}
            >
              <MegaphoneIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="shrink-0">{currentStrip.msg}</span>
              <Link
                href={currentStrip.href}
                className="text-amber-400 font-medium whitespace-nowrap hover:underline"
              >
                {currentStrip.cta}
              </Link>
            </span>
          </div>

          {/* Right: persistent contact links */}
          <div className="flex items-center justify-center flex-wrap gap-x-2.5 sm:gap-x-3 md:gap-x-3.5 gap-y-1 shrink-0">
            <a
              href="tel:+917416382164"
              aria-label="Call us"
              className="text-white inline-flex items-center gap-1.5 hover:text-amber-400 transition-colors"
            >
              <PhoneIcon className="w-3.5 h-3.5 shrink-0" />
              <span className="whitespace-nowrap">+91 74163 82164</span>
            </a>
            <span className="hidden lg:inline-block w-px h-3.5 bg-white/25" />
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=codefactssolutions@gmail.com`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email us"
              className="text-white inline-flex items-center gap-1.5 hover:text-amber-400 transition-colors"
            >
              <MailIcon className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden lg:inline whitespace-nowrap">codefactssolutions@gmail.com</span>
            </a>
          </div>
        </div>

        {/* ═══ 2. NAVBAR HEADER ═══ */}
        <header className="w-full bg-[#FBF7F0] backdrop-blur-md border-b border-[#EDE4D3] shadow-lg shadow-slate-900/10">
          {/* py-2.5 + logo h-11 (44 px) = ~69 px header — matches screenshot.
              px is fluid up to lg, then locked at 32 px (px-8) so the header
              never feels wider or narrower across xl / 2xl screens.          */}
          <div className="flex items-center justify-between w-full gap-3 px-3 sm:px-4 md:px-6 lg:px-8 py-2 sm:py-2.5">

            {/* Logo — locked at h-11 (44 px) from lg upward, matching screenshot */}
            <Link href="/" aria-label="CodeFacts home" className="shrink-0">
              <Image
                src="/images/CodeFacts.png"
                className="h-9 sm:h-10 md:h-11 lg:h-11 w-auto cursor-pointer transition-transform duration-300 hover:scale-105 drop-shadow-[0_2px_8px_rgba(0,0,0,0.25)]"
                alt="CodeFacts"
                width={176}
                height={44}
              />
            </Link>

            {/* ── Desktop nav links (lg+) — gap-1 locked, no xl/2xl overrides ── */}
                        <nav className="hidden lg:flex items-center gap-1">
              <DanceBtn href="/">Home</DanceBtn>
              <DanceBtn href="/about">About Us</DanceBtn>

              <div
                ref={servicesRef}
                className="relative"
                onMouseEnter={() => handleTriggerEnter("services")}
                onMouseLeave={handleTriggerLeave}
              >
                <DanceBtn
                  active={activeMenu === "services"}
                  onClick={(e) => handleTriggerClick(e, "services")}
                  hasCaret
                  aria-haspopup="menu"
                  aria-expanded={activeMenu === "services"}
                  aria-controls="nav-dropdown-panel"
                >
                  Services
                </DanceBtn>
              </div>

              <div
                ref={productsRef}
                className="relative"
                onMouseEnter={() => handleTriggerEnter("products")}
                onMouseLeave={handleTriggerLeave}
              >
                <DanceBtn
                  active={activeMenu === "products"}
                  onClick={(e) => handleTriggerClick(e, "products")}
                  hasCaret
                  aria-haspopup="menu"
                  aria-expanded={activeMenu === "products"}
                  aria-controls="nav-dropdown-panel"
                >
                  Products
                </DanceBtn>
              </div>

              <div
                ref={aypasaRef}
                className="relative"
                onMouseEnter={() => handleTriggerEnter("aypasa")}
                onMouseLeave={handleTriggerLeave}
              >
                <DanceBtn
                  active={activeMenu === "aypasa"}
                  onClick={(e) => handleTriggerClick(e, "aypasa")}
                  hasCaret
                  aria-haspopup="menu"
                  aria-expanded={activeMenu === "aypasa"}
                  aria-controls="nav-dropdown-panel"
                >
                  Aypasa
                </DanceBtn>
              </div>

              <DanceBtn href="/case-study">Case Study</DanceBtn>
              <DanceBtn href="/blogs">Blogs</DanceBtn>
            </nav>

            {/* ── Right side: Contact + Hamburger ── */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <Link
                href="/contact"
                className="hidden sm:flex group relative overflow-hidden items-center gap-2 bg-blue-900 text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-bold text-sm lg:text-[15px] tracking-wide shadow-lg shadow-blue-900/30 hover:shadow-xl hover:shadow-blue-900/50 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer whitespace-nowrap"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 group-hover:animate-nav-shimmer"
                />
                <span className="relative z-10">Contact Us</span>
                <FiArrowUpRight
                  className="relative z-10 w-3.5 h-3.5 group-hover:rotate-45 transition-transform duration-300"
                />
              </Link>

              {/* Hamburger — visible below lg */}
              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="lg:hidden p-1.5 sm:p-2 rounded-lg text-slate-900 hover:bg-slate-100 transition-colors"
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
              >
                <span
                  className={`inline-block transition-transform duration-300 ${mobileOpen ? "rotate-90" : "rotate-0"}`}
                >
                  {mobileOpen
                    ? <FiX className="w-5 h-5 sm:w-6 sm:h-6" />
                    : <FiMenu className="w-5 h-5 sm:w-6 sm:h-6" />}
                </span>
              </button>
            </div>
          </div>

          {/* Dance gradient strip at bottom of header */}
          <div
            aria-hidden
            className="h-0.5 w-full bg-position-[200%_100%] animate-nav-strip-medium"
            style={{
              backgroundImage:
                "linear-gradient(90deg, transparent 0%, #d9f99d 25%, #fafaf9 50%, #d9f99d 75%, transparent 100%)",
            }}
          />
        </header>

      </div>
      {/* ───── end fixed wrapper ───── */}

      {/* ── Desktop dropdown (lg+ only) — floats 32px below its trigger ── */}
      <div
        ref={dropdownRef}
        className={`hidden lg:block bg-[#FFFDF8]/30 backdrop-blur-2xl rounded-2xl shadow-2xl shadow-amber-950/15 border border-white/40 transition-all duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto scale-100"
            : "opacity-0 pointer-events-none scale-95"
        }`}
        style={{
          position: "fixed",
          top: dropdownPos.top,
          left: dropdownPos.left,
          transform: `translateX(-50%) ${isOpen ? "translateY(0)" : "translateY(-8px)"}`,
          zIndex: 9999,
          maxWidth: "calc(100vw - 2rem)",
        }}
        onMouseEnter={handleDropdownEnter}
        onMouseLeave={handleDropdownLeave}
      >
        {/* Upward-pointing connector arrow */}
        <span
          aria-hidden
          className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rotate-45 bg-[#FFFDF8]/40 backdrop-blur-2xl border-l border-t border-white/40"
        />
        {/* Lime accent bar */}
        <div
          aria-hidden
          className="h-0.5 w-full rounded-t-2xl overflow-hidden bg-size-[200%_100%] animate-nav-strip-fast"
          style={{
            backgroundImage:
              "linear-gradient(90deg, transparent, #65a30d 50%, transparent)",
          }}
        />

        <div className="px-5 pt-4 pb-2 border-b border-white/30">
          <span className="text-[11px] tracking-[3px] uppercase text-lime-700 font-bold">
            {activeTitle}
          </span>
        </div>

        <div id="nav-dropdown-panel" className="p-3 grid grid-cols-2 gap-x-4 xl:gap-x-6 gap-y-1 min-w-88 xl:min-w-104">
          {[...col1, ...col2].map((item, i) => (
            <Link
              key={item.name}
              href={item.link}
              onClick={() => { clearCloseTimer(); setActiveMenu(null); }}
              className="group flex items-center justify-between gap-3 px-3 py-2 text-sm text-[#4A3B2C] bg-[#FFFDF8]/70 hover:bg-lime-200/80 hover:text-lime-800 rounded-lg cursor-pointer text-left whitespace-nowrap transition-colors duration-200"
              style={{
                animation: isOpen
                  ? `nav-drop 0.35s ${i * 45}ms cubic-bezier(0.22, 1, 0.36, 1) both`
                  : "none",
              }}
            >
              <span>{item.name}</span>
              <FiArrowUpRight
                size={14}
                className="shrink-0 text-[#B8A98F] group-hover:text-lime-700 group-hover:rotate-45 transition-all duration-300"
              />
            </Link>
          ))}
        </div>
      </div>

      {/* ── Mobile drawer overlay ── */}
      <div
        className={`lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        style={{ zIndex: 60 }}
        onClick={() => setMobileOpen(false)}
      />

      {/* ── Mobile drawer panel ── */}
      <aside
        className={`lg:hidden fixed top-0 right-0 h-full w-[85%] max-w-sm bg-[#FBF7F0] shadow-2xl transition-transform duration-300 overflow-y-auto border-l border-[#EDE4D3] ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ zIndex: 70 }}
      >
        {/* Top lime strip */}
        <div
          aria-hidden
          className="h-0.5 w-full bg-position-[200%_100%] animate-nav-strip"
          style={{
            backgroundImage:
              "linear-gradient(90deg, transparent, #65a30d 50%, transparent)",
          }}
        />

        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
          <Link
            href="/"
            aria-label="CodeFacts home"
            onClick={() => setMobileOpen(false)}
          >
            <Image
              src="/images/CodeFacts.png"
              alt="CodeFacts"
              className="h-10 sm:h-11 w-auto cursor-pointer transition-transform duration-300 hover:scale-105 drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)]"
              width={160}
              height={44}
            />
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Close menu"
          >
            <FiX size={22} />
          </button>
        </div>

        <nav className="px-4 py-4 flex flex-col gap-1">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="text-left px-4 py-3 rounded-lg text-[#4A3B2C] hover:bg-lime-50 hover:text-lime-700 font-medium transition-colors"
          >
            Home
          </Link>

          <Link
            href="/about"
            onClick={() => setMobileOpen(false)}
            className="text-left px-4 py-3 rounded-lg text-[#4A3B2C] hover:bg-lime-50 hover:text-lime-700 font-medium transition-colors"
          >
            About Us
          </Link>

          {/* Services accordion */}
          <div>
            <button
              onClick={() => toggleMobileSection("services")}
              className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-[#4A3B2C] hover:bg-lime-50 hover:text-lime-700 font-medium transition-colors"
              aria-expanded={mobileSection === "services"}
            >
              Services
              <FiChevronDown
                size={18}
                className={`transition-transform duration-300 ${
                  mobileSection === "services" ? "rotate-180 text-lime-600" : ""
                }`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                mobileSection === "services" ? "max-h-96" : "max-h-0"
              }`}
            >
              <div className="flex flex-col pl-4 pt-1 pb-2 gap-0.5">
                {SERVICES_ITEMS.map((item, i) => (
                  <Link
                    key={item.name}
                    href={item.link}
                    onClick={() => { setMobileOpen(false); setMobileSection(null); }}
                    className="group flex items-center justify-between px-4 py-2 text-sm text-slate-600 hover:bg-lime-50 hover:text-lime-600 rounded transition-colors"
                    style={{
                      animation:
                        mobileSection === "services"
                          ? `nav-drop 0.3s ${i * 40}ms cubic-bezier(0.22, 1, 0.36, 1) both`
                          : "none",
                    }}
                  >
                    <span>{item.name}</span>
                    <FiArrowUpRight
                      size={12}
                      className="text-slate-300 group-hover:text-lime-600 group-hover:rotate-45 transition-all duration-300"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Products accordion */}
          <div>
            <button
              onClick={() => toggleMobileSection("products")}
              className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-[#4A3B2C] hover:bg-lime-50 hover:text-lime-700 font-medium transition-colors"
              aria-expanded={mobileSection === "products"}
            >
              Products
              <FiChevronDown
                size={18}
                className={`transition-transform duration-300 ${
                  mobileSection === "products" ? "rotate-180 text-lime-600" : ""
                }`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                mobileSection === "products" ? "max-h-150" : "max-h-0"
              }`}
            >
              <div className="flex flex-col pl-4 pt-1 pb-2 gap-0.5">
                {PRODUCTS_ITEMS.map((item, i) => (
                  <Link
                    key={item.name}
                    href={item.link}
                    onClick={() => { setMobileOpen(false); setMobileSection(null); }}
                    className="group flex items-center justify-between px-4 py-2 text-sm text-slate-600 hover:bg-lime-50 hover:text-lime-600 rounded transition-colors"
                    style={{
                      animation:
                        mobileSection === "products"
                          ? `nav-drop 0.3s ${i * 40}ms cubic-bezier(0.22, 1, 0.36, 1) both`
                          : "none",
                    }}
                  >
                    <span>{item.name}</span>
                    <FiArrowUpRight
                      size={12}
                      className="text-slate-300 group-hover:text-lime-600 group-hover:rotate-45 transition-all duration-300"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Aypasa accordion */}
          <div>
            <button
              onClick={() => toggleMobileSection("aypasa")}
              className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-[#4A3B2C] hover:bg-lime-50 hover:text-lime-700 font-medium transition-colors"
              aria-expanded={mobileSection === "aypasa"}
            >
              Aypasa
              <FiChevronDown
                size={18}
                className={`transition-transform duration-300 ${
                  mobileSection === "aypasa" ? "rotate-180 text-lime-600" : ""
                }`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                mobileSection === "aypasa" ? "max-h-150" : "max-h-0"
              }`}
            >
              <div className="flex flex-col pl-4 pt-1 pb-2 gap-0.5">
                {AYPASA_ITEMS.map((item, i) => (
                  <Link
                    key={item.name}
                    href={item.link}
                    onClick={() => { setMobileOpen(false); setMobileSection(null); }}
                    className="group flex items-center justify-between px-4 py-2 text-sm text-slate-600 hover:bg-lime-50 hover:text-lime-600 rounded transition-colors"
                    style={{
                      animation:
                        mobileSection === "aypasa"
                          ? `nav-drop 0.3s ${i * 40}ms cubic-bezier(0.22, 1, 0.36, 1) both`
                          : "none",
                    }}
                  >
                    <span>{item.name}</span>
                    <FiArrowUpRight
                      size={12}
                      className="text-slate-300 group-hover:text-lime-600 group-hover:rotate-45 transition-all duration-300"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/case-study"
            onClick={() => setMobileOpen(false)}
            className="text-left px-4 py-3 rounded-lg text-[#4A3B2C] hover:bg-lime-50 hover:text-lime-700 font-medium transition-colors"
          >
            Case Study
          </Link>

          <Link
            href="/blogs"
            onClick={() => setMobileOpen(false)}
            className="text-left px-4 py-3 rounded-lg text-[#4A3B2C] hover:bg-lime-50 hover:text-lime-700 font-medium transition-colors"
          >
            Blogs
          </Link>

          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 flex items-center justify-center gap-2 bg-lime-300 hover:bg-lime-200 text-black px-5 py-3 rounded-full font-bold tracking-wide shadow-lg shadow-lime-300/30 transition-all duration-300 hover:-translate-y-0.5"
          >
            Contact Us
            <FiArrowUpRight size={16} />
          </Link>
        </nav>
      </aside>
    </>
  );
};

export default Navbar;