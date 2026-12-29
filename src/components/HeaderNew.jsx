import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { getHomepage } from "../api/client.js";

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
    items: [
      ["About the College", "/about#overview"],
      ["Management", "/about/management"],
      ["Governing Council", "/assets/files/Updated_GCCT_MembersList_Aug2026.pdf"],
      ["PSG & Sons' Charities", "/about/charities"],
      ["Managing Trustees", "/about/trustees"],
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
      ["Placement", "/"],
      ["Heads of the Department", "/academics/heads-of-department"],
      ["Academic Calendar", "/academics/calendar"],
      ["College Calendar", "/"],
      ["Our Websites", "/"],
      ["Library", "/"],
      ["Sports", "/"],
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

const utilityLinks = [
  ["Students", "#students"],
  ["Parents", "#parents"],
  ["Alumni", "#alumni"],
  ["Careers", "#careers"],
  ["IIC", "#iic"],
];

const cx = (...classes) => classes.filter(Boolean).join(" ");

function Chevron({ className = "" }) {
  return (
    <svg
      viewBox="0 0 12 8"
      aria-hidden="true"
      className={cx("h-2.5 w-2.5 fill-none stroke-current stroke-[1.7]", className)}
    >
      <path d="m1 1.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4 fill-none stroke-current stroke-[1.6]">
      <path d="M3.5 10h12m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HeaderStyles() {
  return (
    <style>{`
      .psg-nav-dropdown > summary { list-style: none; }
      .psg-nav-dropdown > summary::-webkit-details-marker { display: none; }
      .psg-nav-dropdown > summary::marker { content: ""; }
      .psg-nav-dropdown .psg-dropdown-panel {
        visibility: hidden;
        opacity: 0;
        transform: translate(-50%, 9px);
        transition: opacity .18s ease, transform .18s ease, visibility .18s;
      }
      .psg-nav-dropdown[open] .psg-dropdown-panel {
        visibility: visible;
        opacity: 1;
        transform: translate(-50%, 0);
      }
      .psg-nav-link::after {
        content: "";
        position: absolute;
        left: 13px;
        right: 13px;
        bottom: 3px;
        height: 2px;
        border-radius: 99px;
        background: #b89551;
        transform: scaleX(0);
        transform-origin: center;
        transition: transform .2s ease;
      }
      .psg-nav-link:hover::after,
      .psg-nav-dropdown[open] .psg-nav-link::after { transform: scaleX(1); }
      .psg-news-scroll { scrollbar-width: none; }
      .psg-news-scroll::-webkit-scrollbar { display: none; }
      @media (prefers-reduced-motion: reduce) {
        .psg-nav-dropdown .psg-dropdown-panel,
        .psg-nav-link::after { transition: none; }
      }
    `}</style>
  );
}

function NavItem({ item, mobile = false, onNavigate }) {
  if (!item.items) {
    return (
      <a
        href={item.href}
        onClick={onNavigate}
        className={mobile
          ? "block border-b border-slate-200/80 py-3.5 text-[15px] font-semibold text-[#173b5e] transition-colors hover:text-[#a9823e]"
          : "psg-nav-link relative whitespace-nowrap rounded-md px-2.5 py-3 text-[13px] font-semibold tracking-[.015em] text-white transition-colors hover:bg-white/10 hover:text-[#e4c783] 2xl:px-3 2xl:text-[13.5px]"}
      >
        {item.label}
      </a>
    );
  }

  if (mobile) {
    return (
      <details className="psg-nav-dropdown group border-b border-slate-200/80">
        <summary className="flex cursor-pointer items-center justify-between py-3.5 text-[15px] font-semibold text-[#173b5e]">
          {item.label}
          <Chevron className="transition-transform duration-200 group-open:rotate-180" />
        </summary>
        <div className="flex flex-col gap-0.5 pb-3 pl-3">
          {item.href && (
            <a href={item.href} onClick={onNavigate} className="py-2 text-[13px] font-semibold text-[#173b5e]">
              View all
            </a>
          )}
          {item.items.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={onNavigate}
              className="rounded-md py-2 text-[13px] text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#173b5e]"
            >
              {label}
            </a>
          ))}
        </div>
      </details>
    );
  }

  return (
    <details name="psg-desktop-nav" className="psg-nav-dropdown group relative">
      <summary className="flex cursor-pointer select-none items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-3 text-[13px] font-semibold tracking-[.015em] text-white transition-colors hover:bg-white/10 hover:text-[#e4c783] 2xl:px-3 2xl:text-[13.5px]">
        {item.label}
        <Chevron className="transition-transform duration-200 group-open:rotate-180" />
      </summary>
      <div className="psg-dropdown-panel absolute left-1/2 top-[calc(100%+5px)] z-40 w-[260px] rounded-xl border border-slate-200 bg-white p-2 shadow-[0_18px_45px_rgba(15,45,75,.16)]">
        {item.href && (
          <a href={item.href} className="mb-1 block rounded-lg border-b border-slate-100 px-3 py-2.5 text-[12px] font-bold uppercase tracking-wider text-[#9a7435] hover:bg-slate-50">
            View all {item.label}
          </a>
        )}
        {item.items.map(([label, href]) => (
          <a
            key={label}
            href={href}
            className="block rounded-lg px-3 py-2.5 text-[13px] leading-snug text-slate-600 transition-colors hover:bg-[#f1f6fa] hover:pl-4 hover:text-[#173b5e]"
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
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (news) return undefined;
    let cancelled = false;
    getHomepage()
      .then((data) => {
        if (!cancelled && data?.newsTicker) setTicker(data.newsTicker);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [news]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => {
    const closeMenus = () => {
      navRef.current?.querySelectorAll("details[open]").forEach((node) => {
        node.removeAttribute("open");
      });
    };
    const handlePointer = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) closeMenus();
    };
    const handleKey = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        closeMenus();
      }
    };
    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const tickerItems = useMemo(() => {
    const supplied = Array.isArray(ticker)
      ? ticker
      : Array.isArray(ticker?.items)
        ? ticker.items
        : ticker?.text
          ? [ticker]
          : [];
    const valid = supplied.filter((item) => typeof item?.text === "string" && item.text.trim());
    const existing = new Set(valid.map((item) => item.text.trim().toLowerCase()));
    return [
      ...valid,
      ...DEFAULT_NEWS.items.filter((item) => !existing.has(item.text.toLowerCase())),
    ];
  }, [ticker]);

  const activeNewsItem = tickerItems.length
    ? tickerItems[activeNewsIndex % tickerItems.length]
    : null;

  useEffect(() => setActiveNewsIndex(0), [tickerItems.length]);

  useEffect(() => {
    if (newsPaused || tickerItems.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setActiveNewsIndex((index) => (index + 1) % tickerItems.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [newsPaused, tickerItems.length]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className={cx(
        "relative z-50 w-full font-body text-[#163b5b] transition-shadow duration-300",
        scrolled && "shadow-[0_12px_30px_rgba(12,42,66,.14)]",
      )}
    >
      <HeaderStyles />

      {/* 1. Compact utility links */}
      <div className="bg-[#102f49] text-white">
        <div className="mx-auto flex min-h-[36px] max-w-[1600px] items-center justify-between gap-4 px-4 lg:px-8">
          <nav aria-label="Quick links" className="psg-news-scroll flex min-w-0 items-center gap-5 overflow-x-auto whitespace-nowrap text-[11px] font-medium tracking-[.04em] text-white/85 sm:gap-7 sm:text-[12px]">
            {utilityLinks.map(([label, href]) => (
              <a key={label} href={href} className="py-2 transition-colors hover:text-[#e4c783]">{label}</a>
            ))}
          </nav>
        </div>
      </div>

      {/* 2. Institutional identity row */}
      <div className="relative overflow-hidden border-b border-[#e3eaf0] bg-white">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[38%] bg-gradient-to-l from-[#f1f6fa] to-transparent" />
        <div className="relative mx-auto grid min-h-[76px] max-w-[1600px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 px-3 py-1.5 sm:px-4 lg:px-8">
          <div className="hidden min-w-0 items-center gap-2 justify-self-start xl:flex">
            {banner && (
              <a href={banner.link || "#"} className="group flex h-10 max-w-[185px] flex-none items-center gap-2 rounded-md border border-[#d8c18e] bg-[#fffdf8] px-2 shadow-[0_2px_7px_rgba(40,55,70,.05)] transition-all hover:-translate-y-0.5 hover:border-[#b89551] hover:shadow-md">
                <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#173f60] font-display text-[10px] font-bold text-[#e4c783]">75</span>
                <span className="flex min-w-0 flex-1 flex-col leading-tight">
                  <strong className="truncate text-[9px] font-bold text-[#173b5e]">{banner.title}</strong>
                  {banner.cta && <span className="truncate text-[8px] text-slate-500">{banner.cta}</span>}
                </span>
                <span className="flex-none text-[#a17d3e] transition-transform group-hover:translate-x-0.5"><ArrowIcon /></span>
              </a>
            )}
            <a href="/#admissions" className="inline-flex h-9 flex-none items-center gap-1 rounded-full bg-[#d8b66d] px-2.5 text-[9px] font-bold tracking-[.01em] text-[#142f46] shadow-sm transition-all hover:-translate-y-px hover:bg-[#ebd08f]">
              Faculty Details <ArrowIcon />
            </a>
          </div>

          <a href="/" aria-label="PSG College of Technology home" className="group col-start-2 flex items-center justify-center gap-2.5 sm:gap-3">
            <img src="/assets/logo1" alt="PSG College of Technology" className="h-10 w-10 object-contain transition-transform duration-200 group-hover:scale-[1.04] sm:h-11 sm:w-11" />
            <span className="h-8 w-px bg-[#dce5ec]" />
            <img src="/assets/75yearsLogo_PSGCollegeofTech.png" alt="75 years of PSG College of Technology" className="h-10 w-10 flex-none object-contain sm:h-11 sm:w-11" />
            <img src="/assets/100yearsLogo_PsgSonsCharities.png" alt="100 years of PSG & Sons' Charities" className="h-10 w-10 flex-none object-contain sm:h-11 sm:w-11" />
          </a>

          <div className="hidden items-center justify-self-end gap-1.5 xl:flex">
            <div role="img" aria-label="NAAC A plus grade" className="flex h-10 w-[52px] flex-none flex-col items-center justify-center rounded border border-[#dce5ec] bg-[#f7fafc] leading-none">
              <span className="text-[7px] font-bold uppercase tracking-[.1em] text-[#526b7f]">NAAC</span>
              <span className="mt-0.5 font-display text-[16px] font-bold text-[#173f60]">A+</span>
            </div>
            <div role="img" aria-label="ISO 9001:2015 certified" className="flex h-10 w-[70px] flex-none flex-col items-center justify-center rounded border border-[#dce5ec] bg-white leading-tight">
              <span className="text-[7px] font-bold uppercase tracking-[.12em] text-[#9a783e]">ISO</span>
              <span className="text-[8px] font-semibold text-[#526b7f]">9001:2015</span>
              <span className="text-[7px] text-[#526b7f]">Certified</span>
            </div>
          </div>

          <button type="button" aria-label="Open navigation menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen(true)} className="col-start-3 flex h-9 w-9 flex-none flex-col items-center justify-center gap-[5px] justify-self-end rounded-lg border border-[#dce5ec] bg-[#f7fafc] text-[#173b5e] shadow-sm transition-colors hover:border-[#b89551] hover:bg-white xl:hidden">
            <span className="h-[1.5px] w-[19px] bg-current" />
            <span className="h-[1.5px] w-[19px] bg-current" />
            <span className="ml-[6px] h-[1.5px] w-[13px] bg-current" />
          </button>
        </div>
      </div>

      {/* 3. Primary navigation as a separate, high-contrast band */}
      <div className="border-b border-[#0b2940] bg-[#173f60]">
        <nav ref={navRef} aria-label="Primary navigation" className="psg-news-scroll mx-auto hidden max-w-[1600px] items-center justify-between gap-1 overflow-x-auto px-4 xl:flex lg:px-8">
          {menuItems.map((item) => (
            <NavItem key={item.label} item={item} />
          ))}
        </nav>
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-2 xl:hidden lg:px-8">
          <span className="text-[10px] font-semibold uppercase tracking-[.18em] text-white/65">Explore PSG Tech</span>
          <span className="text-[10px] font-medium text-[#e4c783]">Menu <span aria-hidden="true">↗</span></span>
        </div>
      </div>

      {/* 4. News and jubilee updates */}
      <div className="border-b border-[#dce6ee] bg-[#f4f7fa]">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-2.5 px-4 py-3 sm:flex-row sm:items-center lg:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span className="flex-none text-[10px] font-extrabold uppercase tracking-[.18em] text-[#9a783e]">Latest</span>
            <span className="h-5 w-px flex-none bg-[#cbd8e2]" />
            <div className="flex min-h-[34px] min-w-0 flex-1 items-center gap-2 rounded-md bg-white px-3 py-1.5 shadow-[0_1px_5px_rgba(20,50,75,.06)] ring-1 ring-[#e4ebf0]" onMouseEnter={() => setNewsPaused(true)} onMouseLeave={() => setNewsPaused(false)} onFocus={() => setNewsPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setNewsPaused(false); }}>
              <span className="h-1.5 w-1.5 flex-none rounded-full bg-[#b89551]" />
              <div className="min-w-0 flex-1 overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  {activeNewsItem && (
                    <motion.a key={activeNewsItem.text} href={activeNewsItem.link || "#announcements"} title={activeNewsItem.text} className="block truncate text-[12px] font-medium text-[#294c68] transition-colors hover:text-[#9a7435] sm:text-[12.5px]" initial={reduceMotion ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -5 }} transition={{ duration: reduceMotion ? 0 : 0.2 }}>
                      {activeNewsItem.text}
                    </motion.a>
                  )}
                </AnimatePresence>
              </div>
              {tickerItems.length > 1 && (
                <div className="flex flex-none items-center gap-1 border-l border-slate-200 pl-2">
                  <button type="button" aria-label="Previous news" onClick={() => setActiveNewsIndex((index) => (index - 1 + tickerItems.length) % tickerItems.length)} className="rounded-md p-1 text-[#345773] transition-colors hover:bg-[#edf3f7] hover:text-[#9a7435]">
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-none stroke-current stroke-[1.7]"><path d="m10 3-5 5 5 5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </button>
                  <button type="button" aria-label="Next news" onClick={() => setActiveNewsIndex((index) => (index + 1) % tickerItems.length)} className="rounded-md p-1 text-[#345773] transition-colors hover:bg-[#edf3f7] hover:text-[#9a7435]">
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-none stroke-current stroke-[1.7]"><path d="m6 3 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.button type="button" aria-label="Close navigation overlay" className="fixed inset-0 z-[60] bg-[#0c2235]/50 backdrop-blur-[2px] xl:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeMobile} />
            <motion.aside role="dialog" aria-modal="true" aria-label="Mobile navigation" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }} className="fixed inset-y-0 right-0 z-[70] flex w-[min(88vw,390px)] flex-col bg-white text-[#173b5e] shadow-2xl xl:hidden">
              <div className="flex flex-none items-center justify-between border-b border-slate-200 px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <img src="/assets/logo1" alt="PSG College of Technology" className="h-9 w-auto max-w-[105px] object-contain" />
                  <img src="/assets/75yearsLogo_PSGCollegeofTech.png" alt="75 years" className="h-9 w-9 object-contain" />
                  <img src="/assets/100yearsLogo_PsgSonsCharities.png" alt="100 years" className="h-9 w-9 object-contain" />
                </div>
                <button type="button" aria-label="Close navigation menu" onClick={closeMobile} className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-[#173b5e] transition-colors hover:bg-slate-50">
                  <svg viewBox="0 0 20 20" className="h-4 w-4 fill-none stroke-current stroke-[1.7]"><path d="m4 4 12 12M16 4 4 16" strokeLinecap="round" /></svg>
                </button>
              </div>
              <nav aria-label="Mobile primary navigation" className="flex-1 overflow-y-auto px-5 py-3">
                {menuItems.map((item, index) => (
                  <motion.div key={item.label} initial={reduceMotion ? false : { opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: reduceMotion ? 0 : index * 0.025 }}>
                    <NavItem item={item} mobile onNavigate={closeMobile} />
                  </motion.div>
                ))}
              </nav>
              <div className="flex-none border-t border-slate-200 bg-[#f7f9fb] px-5 py-4">
                <div className="mb-3 grid grid-cols-2 gap-2">
                  <a href="/#admissions" onClick={closeMobile} className="flex min-h-10 items-center justify-center rounded-md bg-[#d8b66d] px-2 text-center text-[10px] font-bold text-[#142f46] transition-colors hover:bg-[#ebd08f]">Faculty Details</a>
                  {banner && <a href={banner.link || "#"} onClick={closeMobile} className="flex min-h-10 items-center justify-center rounded-md border border-[#d8c18e] bg-white px-2 text-center text-[10px] font-semibold text-[#173b5e] transition-colors hover:bg-[#fff8e9]">{banner.title}</a>}
                </div>
                <div className="mb-3 flex items-center justify-center gap-2">
                  <span className="rounded border border-[#dce5ec] bg-white px-2 py-1 text-[9px] font-semibold text-[#173f60]">NAAC A+</span>
                  <span className="rounded border border-[#dce5ec] bg-white px-2 py-1 text-[9px] font-semibold text-[#173f60]">ISO 9001:2015</span>
                </div>
                <a href={staffLoginHref} onClick={closeMobile} className="mb-3 flex items-center justify-center rounded-lg bg-[#173f61] px-4 py-2.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#102f49]">Staff Login</a>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[12px] text-slate-500">
                  {utilityLinks.map(([label, href]) => <a key={label} href={href} onClick={closeMobile} className="transition-colors hover:text-[#9a7435]">{label}</a>)}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
