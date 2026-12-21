
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Header from "../../components/Header.jsx";

import {
  LEVELS,
  PROGRAMME_CATEGORIES,
  programmesByCategory,
} from "../../data/Programmesdata.js";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
};

function ProgrammeGroup({ levelKey, isOpen, onToggle }) {
  const level = LEVELS[levelKey];

  if (!level) return null;

  const categories = (PROGRAMME_CATEGORIES[levelKey] || [])
    .map((category) => ({
      ...category,
      programmes: programmesByCategory(levelKey, category.key),
    }))
    .filter((category) => category.programmes.length > 0);
  const programmeCount = categories.reduce(
    (total, category) => total + category.programmes.length,
    0
  );
  const panelId = `programme-panel-${levelKey}`;

  return (
    <motion.div
      {...reveal}
      className="overflow-hidden rounded-2xl border border-white/80 bg-white/75 shadow-[0_12px_32px_rgba(35,48,80,0.08)] backdrop-blur-sm"
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors bg-[#f6f5f6] hover:bg-white/70 sm:px-7"
      >
        <span>
          <span className="block  text-xl font-semibold tracking-[0.02em] text-[#0e5288] sm:text-2xl">
            {level.label}
          </span>
          <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.05em] text-[#252c35]">
            {programmeCount} programmes
          </span>
        </span>
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={`h-5 w-5 flex-none text-[#287C9E] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-label={`${level.label} list`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="space-y-6 border-t border-slate-200/70 px-5 py-5 bg-[#f0fafa45] sm:px-7 sm:py-6">
              {categories.map((category) => (
                <div key={category.key} className="space-y-3">
                  <h3 className="border-l-4 border-[#7b6319] pl-3 text-lg font-bold text-[#011c19]">
                    {category.label}
                    <span className="ml-2 text-sm font-semibold text-slate-600">
                      ({category.degree})
                    </span>
                  </h3>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {category.programmes.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/academics/programmes/${p.slug}`}
                    className="group relative flex min-h-6 items-center justify-between gap-3 px-4 py-1
transition-all duration-200
after:absolute after:bottom-0 after:left-4 after:w-[80%] after:h-px after:bg-slate-200
hover:after:bg-[#287C9E]/40
hover:bg-sky-50 hover:shadow-sm"
                  >
                    <span className="text-sm font-semibold text-slate-700 transition-colors group-hover:text-[#123B70]">
                      {p.name}
                    </span>
                    <svg
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                      className="h-4 w-4 flex-none fill-none stroke-current stroke-[1.5] text-[#287C9E] opacity-0 -translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0"
                    >
                      <path
                        d="M3 8h10M9 4l4 4-4 4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                  
                ))}
              </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Programmes() {
  const [openLevel, setOpenLevel] = useState("ug");

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(ellipse_at_12%_10%,rgba(251,191,36,0.18),transparent_34%),radial-gradient(ellipse_at_88%_12%,rgba(99,102,241,0.13),transparent_38%),linear-gradient(135deg,#fffaf1_0%,#f4f5ff_52%,#effcf8_100%)] font-body text-slate-800">

      {/* Background Decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -right-36 -top-32 h-[34rem] w-[34rem] rounded-full bg-violet-300/25 blur-[110px]" />

        <div className="absolute -left-40 top-[42rem] h-[30rem] w-[30rem] rounded-full bg-amber-200/30 blur-[110px]" />

        <div
          className="absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(71, 85, 105, 0.2) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      <Header />

      {/* Page Heading */}
      <div className="relative z-10 mb-6 mt-8 flex flex-col items-center px-4 text-center sm:mb-8 sm:mt-10">
        <div className="mb-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#287C9E]">
          <span className="h-[2px] w-9 rounded-full bg-[#287C9E]" />
          Our Institution
          <span className="h-[2px] w-9 rounded-full bg-[#287C9E]" />
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-[#123B70] sm:text-4xl">
          Academic <span className="text-[#2563EB]">Programmes</span>
        </h1>
        <p className="mt-2 max-w-xl text-sm text-slate-600 sm:text-base">
          Explore undergraduate, postgraduate, and research opportunities.
        </p>
      </div>

      {/* Compact programme accordions */}
      <section className="relative z-10 mx-auto max-w-5xl space-y-4 px-4 pb-12 sm:pb-16 lg:px-8">
        {["ug", "pg", "research"].map((levelKey) => (
          <ProgrammeGroup
            key={levelKey}
            levelKey={levelKey}
            isOpen={openLevel === levelKey}
            onToggle={() => setOpenLevel(openLevel === levelKey ? null : levelKey)}
          />
        ))}
      </section>
    </div>
  );
}
