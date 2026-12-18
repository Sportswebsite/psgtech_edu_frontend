import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../components/Header.jsx";

/**
 * Principal.jsx — "Principal" page, reached from the About us dropdown.
 *
 * v2: replaces the plain hero + separate spotlight card with a single
 * split hero — the current Principal's portrait uses the same framed
 * "hero-image-frame" / "hero-image-note" treatment the homepage hero
 * already uses, so this page reads as native to the site rather than
 * a bolted-on layout.
 *
 * The nine past Principals are now a horizontal scrubber: a filled
 * progress line, one dot per era, and prev/next controls, with the
 * selected era crossfading in below. This replaces the plain button
 * row — the line communicates "this is a continuous succession"
 * rather than nine unrelated tabs.
 *
 * Swap the `/assets/principals/*.jpg` paths for the real photographs.
 */

const CURRENT_PRINCIPAL = {
  name: "Dr. G. Thilagavathi",
  title: "Principal (FAC)",
  years: "2026 – Present",
  photo: "/assets/Principals/principal_FAC.jpg",
};

const PAST_PRINCIPALS = [
  {
    era: "1951–70",
    name: "Dr. G R Damodaran",
    founder: true,
    note: "Founder Principal — led the college's growth from its 1951 beginnings.",
    photo: "/assets/Principals/g_r_damodaran.jpg",
  },
  {
    era: "1970–82",
    name: "Dr. R Subbayyan",
    note: "",
    photo: "/assets/Principals/princi_subbayyan.jpg",
  },
  {
    era: "1982–86",
    name: "Dr. K Venkataraman",
    note: "",
    photo: "/assets/Principals/princi_venkataraman-1.jpg",
  },
  {
    era: "1986–91",
    name: "Dr. A Shanmugasundaram",
    note: "",
    photo: "/assets/Principals/princi_shanmugam.jpg",
  },
  {
    era: "1991–94",
    name: "Dr. S Subramanyan",
    note: "",
    photo: "/assets/Principals/princi_subramanyan.jpg",
  },
  {
    era: "1994–2002",
    name: "Dr. P Radhakrishnan",
    note: "",
    photo: "/assets/Principals/princi_radhakrishnan.jpg",
  },
  {
    era: "2002–2005",
    name: "Dr. S Vijayarangan",
    note: "",
    photo: "/assets/Principals/principal_sv.jpg",
  },
  {
    era: "2005–2019",
    name: "Dr. R Rudramoorthy",
    note: "",
    photo: "/assets/Principals/principal_rud.jpg",
  },
  {
    era: "2019–2026",
    name: "Dr. K Prakasan",
    note: "",
    photo: "/assets/Principals/principal_vert.jpg",
  },
];

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
};

export default function Principal() {
  const [activeEra, setActiveEra] = useState(0);
  const active = PAST_PRINCIPALS[activeEra];
  const pct = (activeEra / (PAST_PRINCIPALS.length - 1)) * 100;

  const goTo = (i) =>
    setActiveEra(Math.max(0, Math.min(PAST_PRINCIPALS.length - 1, i)));

  return (
    <div className="font-body text-ink bg-paper min-h-screen">
      <Header />

      {/* Split hero — copy left, current Principal portrait right */}

      <section className="relative overflow-hidden">
        <div className="mt-12 flex flex-col items-center text-center">
          <div className="mb-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#287C9E]">
            <span className="h-[2px] w-9 rounded-full bg-[#287C9E]"></span>
            Explore &amp; Access
            <span className="h-[2px] w-9 rounded-full bg-[#287C9E]"></span>
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-[#123B70] sm:text-4xl">
            The{" "}
            <span className="text-[#2563EB]">
              Principal
            </span>
          </h2>
        </div>
      </section>
      <section className="relative overflow-hidden">

        <div className="absolute inset-0 -z-10">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-tr from-blue-900/10 to-transparent blur-3xl" />
          <div className="absolute -right-24 top-32 h-72 w-72 rounded-full bg-gradient-to-tr from-blue-400/20 to-transparent blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-6 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-10">

          {/* Title and Content */}
          <div className="order-2 space-y-6 lg:order-1 lg:col-span-6">

            <h1 className="text-3xl font-bold tracking-tight text-[#123B70] sm:text-4xl lg:text-4xl">
              {CURRENT_PRINCIPAL.name}
            </h1>

            <p className="text-lg leading-relaxed text-gray-600">
              <span className="block font-semibold text-[#287C9E]">
                {CURRENT_PRINCIPAL.title}
              </span>
              <span className="block">
                <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-gold-bright">
                  <i className="h-1.5 w-1.5 rounded-full bg-gold-bright shadow-[0_0_0_4px_rgba(101,177,229,0.18)]" />
                  {CURRENT_PRINCIPAL.years}
                </span>
              </span>
            </p>

            {/* <div className="flex flex-wrap items-center gap-3">
              <a
                href="#popular"
                className="inline-flex items-center gap-2 rounded-xl border border-[#287C9E]/30 px-5 py-3 font-medium text-[#123B70] transition hover:bg-blue-50"
              >
                Message from the Managing Trustee
              </a>
            </div> */}

          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="relative mx-auto w-[350px] max-w-full overflow-hidden rounded-2xl border-4 border-white shadow-[0_12px_35px_rgba(18,59,112,0.18)]">
              <img
                src={CURRENT_PRINCIPAL.photo}
                alt="Managing Trustee"
                className="aspect-[5/4] h-auto w-full object-cover object-top"
              />
            </div>
          </div>

        </div>
      </section>


      {/* Past Principals — scrubber timeline */}
      <section className="bg-[#424d5b]">
        <div className="max-w-250 mx-auto px-4 lg:px-8 py-16 sm:py-20">
          <motion.div
            {...reveal}
            className="flex items-end justify-between gap-6 flex-wrap"
          >
            {/* <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                Since 1951
              </span>
              <h2 className="mt-3 font-display text-[26px] sm:text-[28px] font-semibold text-ink leading-tight">
                Past Principals
              </h2>
            </div> */}
            <section className="relative overflow-hidden">
              <div className="mt-12 flex flex-col items-center text-center">
                <div className="mb-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#8ADDFF]">
                  <span className="h-[2px] w-9 rounded-full bg-[#287C9E]"></span>
                  Since &amp; 1951
                  <span className="h-[2px] w-9 rounded-full bg-[#287C9E]"></span>
                </div>

                <h2 className="text-3xl font-extrabold tracking-tight text-[#dfc746] sm:text-4xl">
                  Past{" "}
                  <span className="text-[#fff]">
                    Principals
                  </span>
                </h2>
              </div>
            </section>
            <p className="text-[13px] text-ink/45 font-semibold uppercase tracking-[0.04em]">
              {activeEra + 1} of {PAST_PRINCIPALS.length}
            </p>
          </motion.div>

          {/* Scrubber track */}
          <motion.div {...reveal} className="mt-10">
            <div className="relative px-2">
              <div className="absolute left-2 right-2 top-2.25 h-0.5 bg-line" />
              <motion.div
                className="absolute left-2 top-2.25 h-0.5 bg-gold"
                animate={{
                  width: `calc(${pct}% - ${pct === 100 ? "16px" : "0px"})`,
                }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />
              <div className="relative flex justify-between">
                {PAST_PRINCIPALS.map((p, i) => (
                  <button
                    key={p.era}
                    type="button"
                    onClick={() => setActiveEra(i)}
                    aria-current={activeEra === i}
                    className="group flex flex-col items-center gap-2.5 px-0.5"
                  >
                    <span
                      className={
                        "h-4.5 w-4.5 rounded-full border-2 transition-colors duration-150 " +
                        (i <= activeEra
                          ? "bg-gold border-gold"
                          : "bg-white border-line group-hover:border-[#04ff37]")
                      }
                    />
                    <span
                      className={
                        "hidden sm:block text-[12px] font-semibold whitespace-nowrap transition-colors duration-150 " +
                        (activeEra === i
                          ? "text-[#8ADDFF]"
                          : "text-[#fff] group-hover:text-[#04ff37]")
                      }
                    >
                      {p.era}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Selected era card */}
            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={() => goTo(activeEra - 1)}
                disabled={activeEra === 0}
                aria-label="Previous Principal"
                className="flex-none h-9 w-9 grid place-items-center border border-line text-[#fff] transition-colors duration-150 hover:border-gold hover:text-ink disabled:opacity-30 disabled:pointer-events-none"
              >
                <svg
                  viewBox="0 0 10 16"
                  className="h-3 w-3 fill-none stroke-white stroke-[1.6]"
                >
                  <path
                    d="M8 1 2 8l6 7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <div className="relative flex-1 min-h-44 overflow-hidden">
                {/* <AnimatePresence mode="wait"> */}
                  <motion.div
                    key={active.era}
                    // initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    // exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start sm:items-center p-6 sm:p-7 bg-[#0f2c41] border border-[#424d5b]"
                  >
                    <div className="relative flex-none">
                      <div
                        aria-hidden
                        className="absolute -inset-2 border border-none pointer-events-none"
                        style={{ zIndex: -1 }}
                      />
                      <img
                        src={active.photo}
                        alt={active.name}
                        className="w-27.5 h-34.5 object-cover"
                      />
                    </div>
                    <div>
                      {active.founder && (
                        <span className="inline-block mb-2 text-[10.5px] font-bold uppercase tracking-widest text-[#8ADDFF]">
                          Founder Principal
                        </span>
                      )}
                      <p className="font-display text-[22px] font-semibold text-[#2fff04]">
                        {active.name}
                      </p>
                      <p className="mt-1 text-[13.5px] text-[#fff]">
                        {active.era}
                      </p>
                      {active.note && (
                        <p className="mt-3 max-w-[50ch] text-[14px] leading-relaxed text-ink/7  0">
                          {active.note}
                        </p>
                      )}
                    </div>
                  </motion.div>
                {/* </AnimatePresence> */}
              </div>

              <button
                type="button"
                onClick={() => goTo(activeEra + 1)}
                disabled={activeEra === PAST_PRINCIPALS.length - 1}
                aria-label="Next Principal"
                className="flex-none h-9 w-9 grid place-items-center border border-line text-ink/60 transition-colors duration-150 hover:border-gold hover:text-ink disabled:opacity-30 disabled:pointer-events-none"
              >
                <svg
                  viewBox="0 0 10 16"
                  className="h-3 w-3 fill-none stroke-white stroke-[1.6]"
                >
                  <path
                    d="M2 1l6 7-6 7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
