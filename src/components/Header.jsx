import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { getHomepage } from "../api/client.js";

/**
 * Rebuilt around the same structure as your reference: a thin utility
 * topbar, a main nav row (brand + 75yr logo on the left, centered links,
 * 100yr logo on the right), and an optional jubilee banner underneath —
 * but reskinned in the site's navy/brass heritage theme (bg-paper,
 * text-ink, border-line, bg-gold, font-display/font-body) instead of the
 * blue/yellow reference colors.
 *
 * Deliberately simpler than the previous version:
 * - Dropdowns are native <details>/<summary> with a shared `name`
 *   attribute, so the browser closes any other open menu for free —
 *   no JS state, no dropdown bugs.
 * - No scrolling/centering flex tricks on the nav (that's what caused
 *   the clipped "About us" / "NIRF & ARIIA" text before). The nav just
 *   sits in a normal flex row; below `xl` it moves into the mobile
 *   drawer instead of trying to squeeze into one line.
 * - News headlines rotate every five seconds and pause on hover or focus.
 *
 * Usage: <Header news={...} banner={...} />
 * - `news`   optional CMS news item (the default headlines are also shown)
 * - `banner` optional strip under the nav: { title, cta, link }.
 *   Pass banner={null} to hide it entirely.
 *
 * CHANGE: "About us" now points at the dedicated /about page (see
 * pages/About.jsx) instead of homepage anchors — its sub-items link to
 * that page's in-page sections (#leadership, #academics, etc).
 *
 * CHANGE: "Academics" now also links to Scholarships
 * (/academics/scholarships) and Heads of the Department
 * (/academics/heads-of-department), alongside Departments and
 * Programmes.
 *
 * CHANGE: "Exams" is now a dropdown pointing at the dedicated /exams
 * pages (see pages/Exams/Exams.jsx): About COE, Notifications, Exam
 * Instructions, Semester Exam Time Table, Apply For and FAQ.
 *
 * FIX: The utility links (Mail, Students, Parents, ...) were accidentally
 * left inside `menuItems` and `utilityLinks` was never defined, which
 * crashed the Header. They now live in their own `utilityLinks` array.
 *
 * FIX: Restored every opening `<a` tag that had been stripped (leaving
 * bare `href=...` attributes and unmatched `</a>` closers), and removed
 * the duplicated `<a <a href="/"` on the brand link.
 */

const DEFAULT_NEWS = {
  items: [
    {
      text: "PSG Centenary Celebrations | Visit the official PSG Products Expo 2026 website.",
      link: "https://www.psgproducts.org/",
    },
    {
      text: "First-year B.E./B.Tech. semester timetable published.",
      link: "https://www.psgtech.ac.in/",
    },
  ],
};

const DEFAULT_BANNER = {
  title: "Platinum Jubilee Celebrations",
  cta: "Click here for more details",
  link: "https://platinum.psgtech.ac.in/",
};

const menuItems = [
  { label: "Home", href: "/" },
  {
    label: "About us",
    // href: "/about",
    items: [
      ["About the College", "/about#overview"],
      ["Management", "/about/management"],
      ["Governing Council", "/assets/files/Updated_GCCT_MembersList_Aug2026.pdf"],
      ["PSG & Sons' Charities","/about/charities"],
      ["Managing Trustees","/about/trustees"],
      ["Secretary", "/about/secretary"],
      ["Principal", "/about/principal"],
      ["Professor of Practice", "/about/professor-of-practice"],
      ["Vice Principal (Women Welfare)", "/about/vice-principal-women-welfare"],
      ["Dean - Academic", "/about/dean-academic"],
      ["Dean - Administration", "/about/dean-administration"],
      ["Dean - Autonomous Functioning", "/about/dean-autonomous-functioning"],
    ],
  },
  {
    label: "Academics",
    items: [
      ["Programmes", "/academics/programmes"],
      ["Departments", "/departments"],
      ["Departments_app", "/academicdepartments"],
      ["Scholarships", "/academics/scholarships"],
      ["Placement","/"],
      ["Heads of the Department", "/academics/heads-of-department"],
      ["Academic Calendar", "/academics/calendar"],
      ["College Calendar", "/"],
      ["Our Websites","/"],
      ["Library","/"],
      ["Sports","/"]

    ],
  },
  {
    label: "Admissions",
    items: [
      ["Undergraduate", "/#admissions"],
      ["Postgraduate", "/#admissions"],
      ["International admissions", "/#admissions"],
    ],
  },
  {
    label: "Exams",
    href: "/exams",
    items: [
      ["About COE", "/exams"],
      ["Notifications", "/exams/notifications"],
      ["Exam Instructions", "/exams/instructions"],
      ["Semester Exam Time Table", "/exams/timetable"],
      ["Apply For", "/exams/apply"],
      ["FAQ", "/exams/faq"],
    ],
  },
  { label: "NAAC", href: "/#naac" },
  {
    label: "Research",
    items: [
      ["Research overview", "/#research"],
      ["Centres & labs", "/#research"],
    ],
  },
  {
    label: "Industry",
    items: [
      ["Industry collaboration", "/#industry"],
      ["Placements", "/#industry"],
    ],
  },
  { label: "InduTech", href: "/#indutech" },
  { label: "NIRF & ARIIA", href: "/#nirf" },
  { label: "Contact", href: "/contact" },
];

// Links shown in the thin utility topbar (desktop) and at the bottom of
// the mobile drawer. Each entry is [label, href].
const utilityLinks = [
  // ["Mail", "mailto:info@psgtech.ac.in"],
  ["Students", "#students"],
  ["Parents", "#parents"],
  ["Alumni", "#alumni"],
  ["Careers", "#careers"],
  ["IIC", "#iic"],
  // ["Help Desk", "#help-desk"],
];

const cx = (...classes) => classes.filter(Boolean).join(" ");

const HeaderStyles = () => (
  <style>{`
    .psg-nav-item > summary { list-style: none; }
    .psg-nav-item > summary::-webkit-details-marker { display: none; }
    .psg-nav-item > summary::marker { content: ""; }

    .psg-quicklinks-scrollbar {
      scrollbar-color: #d7b86c #123b5b;
      scrollbar-width: thin;
    }
    .psg-quicklinks-scrollbar::-webkit-scrollbar { height: 6px; }
    .psg-quicklinks-scrollbar::-webkit-scrollbar-track {
      border-radius: 9999px;
      background: #123b5b;
    }
    .psg-quicklinks-scrollbar::-webkit-scrollbar-thumb {
      border: 1px solid rgba(255, 255, 255, 0.18);
      border-radius: 9999px;
      background: linear-gradient(90deg, #f0d58f, #c49b49);
    }
    .psg-quicklinks-scrollbar::-webkit-scrollbar-thumb:hover {
      background: linear-gradient(90deg, #f7e4ad, #d7b86c);
    }

    /* Animated dropdown panel: override the browser's abrupt show/hide
       (native details content is display:none when closed, which can't
       transition) so the panel fades and slides in instead of popping. */
    .psg-nav-item .nav-panel {
      display: block;
      max-height: 0;
      opacity: 0;
      overflow: hidden;
      transform: translateY(-6px);
      pointer-events: none;
      transition: max-height .22s ease, opacity .16s ease, transform .18s ease;
    }
    .psg-nav-item[open] .nav-panel {
      max-height: 500px;
      opacity: 1;
      transform: translateY(0);
      pointer-events: auto;
      transition: max-height .22s ease, opacity .2s ease .04s, transform .2s ease .04s;
    }

    /* Sliding gold underline under each top-level desktop link */
    .psg-nav-underline           
    .psg-nav-item:hover .psg-nav-underline,
    .psg-nav-item[open] .psg-nav-underline,
    .psg-nav-link:hover .psg-nav-underline {
      transform: scaleX(1);
    }
  `}</style>   
);

/** Renders one nav entry as a plain link or a details/summary dropdown.
 *  `variant` controls desktop (centered, panel dropdown) vs mobile
 *  (stacked, inline expand) styling. Entries with both `href` and
 *  `items` (e.g. "About us") render as a dropdown whose summary label
 *  is itself a link to `href`. */
function NavItem({ item, variant }) {
  if (!item.items) {
    return (
      <a
        href={item.href}
        className={
          variant === "desktop"
            ? "psg-nav-link relative px-3 py-2 text-[15px] font-semibold tracking-wider text-ink rounded-md transition-colors duration-150 whitespace-nowrap"
            : "block py-3.5 text-[15px] font-semibold tracking-[0.06em] text-ink border-b border-line transition-colors duration-150 active:text-gold"
        }
      >
        {item.label}
        {variant === "desktop" && (
          <span className="psg-nav-underline bg-gold"/>
        )}
      </a>
    );
  }

  if (variant === "desktop") {
    return (
      <details name="psg-desktop-nav" className="psg-nav-item group relative">
        <summary className="relative flex cursor-pointer select-none items-center gap-1 whitespace-nowrap rounded-md px-3 py-2 text-[15px] font-semibold tracking-wider text-ink transition-colors duration-150 hover:bg-cream">
          {item.href ? (
            <a
              href={item.href}
              onClick={(e) => e.stopPropagation()}
            >
              {item.label}
            </a>
          ) : (
            item.label
          )}
          <svg
            viewBox="0 0 10 6"
            className="h-2 w-2 flex-none stroke-current stroke-[1.6] fill-none transition-transform duration-200 group-open:rotate-180"
          >
            <path
              d="M1 1l4 4 4-4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="psg-nav-underline bg-gold" />
        </summary>
        <div className="nav-panel absolute left-1/2 top-[calc(100%+10px)] z-20 w-56 -translate-x-1/2 rounded-lg border border-line bg-white py-2 shadow-[0_18px_40px_rgba(11,47,80,0.14)]">
          {item.items.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="block px-4 py-2.5 text-[12.5px] tracking-[0.02em] text-ink/75 hover:bg-cream hover:text-ink hover:pl-5 transition-all duration-150"
            >
              {label}
            </a>
          ))}
        </div>
      </details>
    );
  }

  return (
    <details
      name="psg-mobile-nav"
      className="psg-nav-item group border-b border-line"
    >
      <summary className="flex cursor-pointer select-none items-center justify-between py-3.5 text-[15px] font-semibold  tracking-[0.06em] text-ink">
        {item.label}
        <svg
          viewBox="0 0 10 6"
          className="h-3 w-3 flex-none stroke-ink stroke-[1.6] fill-none transition-transform duration-150 group-open:rotate-180"
        >
          <path d="M1 1l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <div className="flex flex-col pb-3 pl-3">
        {item.href && (
          <a
            href={item.href}
            className="py-2 text-[13.5px] font-semibold tracking-[0.03em] text-ink"
          >
            View all
          </a>
        )}  
        {item.items.map(([label, href]) => (
          <a
            key={label}
            href={href}
            className="py-2 text-[13.5px] tracking-[0.03em] text-ink/65"
          >
            {label}
          </a>
        ))}
      </div>
    </details>
  );
}

export default function Header({
  overlay = false,
  news,
  banner = DEFAULT_BANNER,
  staffLoginHref = "/staff-login",
}) {
  const [ticker, setTicker] = useState(news || DEFAULT_NEWS);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeNewsIndex, setActiveNewsIndex] = useState(0);
  const [newsPaused, setNewsPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const navRef = useRef(null);

  useEffect(() => {
    if (news) setTicker(news);
  }, [news]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (news) return undefined;
    getHomepage()
      .then((data) => data.newsTicker && setTicker(data.newsTicker))
      .catch(() => {});
    return undefined;
  }, [news]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close any open desktop dropdown when clicking outside the nav, or on Escape.
  useEffect(() => {
    const closeOpenDetails = (root) => {
      root
        .querySelectorAll("details[open]")
        .forEach((d) => d.removeAttribute("open"));
    };
    const onClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target))
        closeOpenDetails(navRef.current);
    };
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      if (mobileOpen) setMobileOpen(false);
      if (navRef.current) closeOpenDetails(navRef.current);
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const activeTickerItems = Array.isArray(ticker)
    ? ticker.filter((item) => typeof item?.text === "string" && item.text.trim())
    : Array.isArray(ticker?.items)
      ? ticker.items.filter((item) => typeof item?.text === "string" && item.text.trim())
      : typeof ticker?.text === "string" && ticker.text.trim()
        ? [ticker]
        : [];
  const activeNewsTexts = new Set(
    activeTickerItems.map((item) => item.text.trim().toLowerCase()),
  );
  const tickerItems = [
    ...activeTickerItems,
    ...DEFAULT_NEWS.items.filter(
      (item) => !activeNewsTexts.has(item.text.trim().toLowerCase()),
    ),
  ];
  const activeNewsItem =
    tickerItems.length > 0
      ? tickerItems[activeNewsIndex % tickerItems.length]
      : null;

  useEffect(() => {
    setActiveNewsIndex(0);
  }, [tickerItems.length]);

  useEffect(() => {
    if (newsPaused || tickerItems.length < 2) return undefined;
    const intervalId = window.setInterval(() => {
      setActiveNewsIndex((index) => (index + 1) % tickerItems.length);
    }, 8000);
    return () => window.clearInterval(intervalId);
  }, [newsPaused, tickerItems.length]);

  return (
    <div
      className={cx(
        "font-body text-ink relative z-50 w-full transition-shadow duration-300",
        scrolled && "shadow-[0_10px_28px_rgba(11,47,80,0.14)]",
      )}
    >
      <HeaderStyles />

      {/* Utility topbar */}
      <div className="top-bg text-white/80">
        <div className="psg-quicklinks-scrollbar max-w-[1600px] mx-auto flex min-h-[44px] items-center justify-start overflow-x-auto px-4 py-2 lg:px-8">
          <nav
            aria-label="Quick links"
            className="mr-auto flex min-w-max items-center gap-3 text-[12px] tracking-[0.06em] text-white sm:gap-5 sm:text-[14px] sm:tracking-[0.08em]"
          >          
            {utilityLinks.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="hover:text-gold transition-colors duration-150 whitespace-nowrap"
              >
                {label}
              </a>
            ))}
          </nav>
          {/* <a
            href="/#admissions"
            className="ml-auto flex-none whitespace-nowrap rounded-full border border-[#7dd3fc] bg-[#bae6fd] px-5 py-2.5 text-[14px] font-bold tracking-[0.04em] text-[#102f48] shadow-[0_3px_10px_rgba(56,189,248,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#a5f3fc] hover:shadow-[0_5px_15px_rgba(56,189,248,0.35)] active:scale-95"
          >
            Faculty Details
          </a> */}

<a
  href="/#admissions"
  className="ml-auto inline-flex flex-none items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-sky-700 to-blue-600  px-6 py-2 text-sm font-semibold tracking-wide text-white shadow-lg shadow-blue-900/20 transition-all duration-300 hover:-translate-y-1 hover:from-sky-800 hover:to-blue-700 hover:shadow-xl hover:shadow-blue-900/30 active:translate-y-0 active:scale-95 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
>
  Faculty Details
  {/* <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
  </svg> */}
</a>

        </div>
      </div>

      {/* Main nav row */}
      <div className="bg-paper border-b border-line">
        <div className="max-w-[1600px] mx-auto px-4 lg:px-8 py-3.5 flex items-center gap-5">
          <a
            href="/"
            aria-label="PSG College of Technology home"
            className="group flex flex-none items-center gap-3"
          >
            <div className="flex flex-none flex-col items-start gap-1">
              <img
                src="/assets/logo1"
                alt="PSG College of Technology"
                className="h-14 w-auto transition-transform duration-200 group-hover:scale-[1.04]"
              />
              <span className="whitespace-nowrap text-[13px] font-bold leading-none tracking-wide text-ink">
                ISO Certified 9001:2015
              </span>
            </div>
            <img
              src="/assets/75yearsLogo_PSGCollegeofTech.png"
              alt="75 years of PSG College of Technology"
              className="h-16 w-16 flex-none object-contain transition-transform duration-200 group-hover:rotate-[8deg]"
            />
          </a>

          <nav
            ref={navRef}
            aria-label="Primary navigation"
            className="hidden xl:flex flex-1 items-center justify-center gap-0.5 flex-wrap text-primary"
          >
            {menuItems.map((item) => (
              <NavItem key={item.label} item={item} variant="desktop" />
            ))}
          </nav>

          {/* <a
            href="/#admissions"
            className="hidden xl:inline-flex flex-none items-center rounded-full bg-gold px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-all duration-150 whitespace-nowrap hover:bg-ink hover:-translate-y-px hover:shadow-[0_6px_16px_rgba(11,47,80,0.25)]"
          >
            Apply Now
          </a> */}

          <img
            src="/assets/100yearsLogo_PsgSonsCharities.png"
            alt="100 years of PSG & Sons' Charities"
            className="hidden md:block h-auto w-22 flex-none object-contain ml-auto xl:ml-0 transition-transform duration-200 hover:rotate-[-8deg] hover:scale-[1.04]"
          />

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
            className="xl:hidden flex flex-none flex-col justify-center gap-1.5 w-9 h-9 text-ink"
          >
            <span className="h-[1.5px] bg-current" />
            <span className="h-[1.5px] bg-current" />
            <span className="h-[1.5px] bg-current w-2/3" />
          </button>
        </div>
      </div>

      {/* News ticker */}
      <div
        role="region"
        aria-label="News updates"
        className="border-t border-white/10 bg-[#2b4bab] text-white/80"
      >
        <div className="mx-auto flex min-h-[48px] max-w-[1600px] flex-wrap items-center gap-3 px-4 py-2 lg:px-8">
          <span className="flex-none rounded border border-gold/50 bg-[#f0f8ff] px-2 py-1 text-[14px] font-bold tracking-[0.16em] text-[#000086] sm:text-[14px]">
            NEWS
          </span>
          <div
            className="psg-news-window flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-white/10 bg-[#f9f5d3] px-3 py-1.5 text-[#051f60]"
            onMouseEnter={() => setNewsPaused(true)}
            onMouseLeave={() => setNewsPaused(false)}
            onFocus={() => setNewsPaused(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setNewsPaused(false);
              }
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {activeNewsItem && (
                <motion.a
                  key={activeNewsItem.text}
                  href={activeNewsItem.link || "#announcements"}
                  title={activeNewsItem.text}
                  className="block min-w-0 flex-1 whitespace-normal break-words text-[15px] font-semibold leading-5 text-white sm:text-[15px]"
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                  transition={{ duration: reduceMotion ? 0 : 0.25 }}
                >
                  {activeNewsItem.text}
                </motion.a>
              )}
            </AnimatePresence>
            {tickerItems.length > 1 && (
              <div className="flex flex-none items-center gap-1">
                <button
                  type="button"
                  aria-label="Previous news"
                  onClick={() =>
                    setActiveNewsIndex(
                      (index) => (index - 1 + tickerItems.length) % tickerItems.length,
                    )
                  }
                  className="rounded-full p-1 text-[#091064] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
                >
                  <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 fill-none stroke-current stroke-[1.7]">
                    <path d="m10 3-5 5 5 5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Next news"
                  onClick={() =>
                    setActiveNewsIndex((index) => (index + 1) % tickerItems.length)
                  }
                  className="rounded-full p-1 text-[#091064] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
                >
                  <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 fill-none stroke-current stroke-[1.7]">
                    <path d="m6 3 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            )}

          </div>
           {banner && (
              <a
                href={banner.link || "#"}
                className="group flex-none whitespace-nowrap rounded-lg border border-[#93c5fd]/70 bg-gradient-to-r from-[#1e40af] via-[#2563eb] to-[#3b82f6] px-3 py-1.5 text-white shadow-[0_4px_12px_rgba(37,99,235,0.3)] ring-1 ring-white/10 transition-all duration-200 hover:-translate-y-px hover:brightness-110 hover:shadow-[0_6px_16px_rgba(37,99,235,0.45)]"
              >
                <span className="flex items-center gap-2">
                  <span className="flex flex-col leading-tight">
                    <strong className="text-[14px] font-bold tracking-[0.04em] text-[#e0f2fe]">
                      {banner.title}
                    </strong>
                    {banner.cta && (
                      <span className="text-[11px] font-medium text-white/85">
                        {banner.cta}
                      </span>
                    )}
                  </span>
                  <svg
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                    className="h-3.5 w-3.5 flex-none fill-none stroke-current stroke-[1.6] transition-transform group-hover:translate-x-0.5"
                  >
                    <path
                      d="M3 8h10M9 4l4 4-4 4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>
            )}
          {/* {banner && (
            <a
              href={banner.link || "#"}
              className="group inline-flex basis-full items-center justify-center gap-2 rounded-lg border border-[#93c5fd] bg-gradient-to-br from-[#60a5fa] via-[#2563eb] to-[#173b77] px-4 py-2 text-center text-white shadow-[0_6px_18px_rgba(37,99,235,0.32)] ring-1 ring-white/10 transition-all duration-200 hover:-translate-y-px hover:brightness-110 hover:shadow-[0_8px_22px_rgba(37,99,235,0.45)] sm:ml-auto sm:basis-auto"
            >
              <span className="flex flex-col items-start leading-tight">
                <strong className="text-[11px] font-bold tracking-[0.03em] sm:text-xs">
                  {banner.title}
                </strong>
                {banner.cta && (
                  <span className="mt-0.5 text-[10px] font-medium sm:text-[11px]">
                    {banner.cta}
                  </span>
                )}
              </span>
              <svg
                viewBox="0 0 16 16"
                aria-hidden="true"
                className="h-4 w-4 flex-none fill-none stroke-current stroke-[1.6] transition-transform group-hover:translate-x-0.5"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          )} */}
        </div>
      </div>

     
      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="xl:hidden fixed inset-0 bg-paper z-50 flex flex-col text-ink"
          >
            <div className="flex items-center justify-between px-5 h-16 border-b border-line flex-none">
              <div className="flex items-center gap-2">
                <img
                  src="/assets/logo1"
                  alt="PSG College of Technology"
                  className="h-9 w-auto"
                />
                <img
                  src="/assets/75yearsLogo_PSGCollegeofTech.png"
                  alt="75 years"
                  className="h-7 w-7 object-contain"
                />
                <img
                  src="/assets/100yearsLogo_PsgSonsCharities.png"
                  alt="100 years"
                  className="h-7 w-7 object-contain"
                />
              </div>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
                className="w-9 h-9 relative flex-none"
              >
                <span className="absolute inset-0 m-auto w-5 h-[1.5px] bg-ink rotate-45" />
                <span className="absolute inset-0 m-auto w-5 h-[1.5px] bg-ink -rotate-45" />
              </button>
            </div>

            <nav
              className="flex-1 overflow-y-auto px-5 py-4"
              aria-label="Primary navigation, mobile"
            >
              {menuItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03, duration: 0.2 }}
                >
                  <NavItem item={item} variant="mobile" />
                </motion.div>
              ))}
            </nav>

            <div className="flex-none border-t border-line px-5 py-4 space-y-4">
              {/* <a
                href="/#admissions"
                className="block w-full text-center rounded-full bg-gold px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-transform duration-150 active:scale-95"
              >
                Faculty Details
              </a> */}
              {/* <a
                href="/cms/login"
                className="flex items-center justify-center gap-1.5 text-[12px] font-semibold tracking-[0.06em] text-ink/70"
              >
                <svg
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5 flex-none fill-none stroke-current stroke-[1.4]"
                >
                  <circle cx="8" cy="5.2" r="2.6" />
                  <path
                    d="M2.8 13.4c.8-2.6 2.9-4 5.2-4s4.4 1.4 5.2 4"
                    strokeLinecap="round"
                  />
                </svg>
                Staff Login
              </a> */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[12.5px] tracking-wider text-ink/55">
                {utilityLinks.map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    className="hover:text-gold transition-colors duration-150"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}