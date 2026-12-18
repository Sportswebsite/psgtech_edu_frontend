import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "../../components/Header.jsx";
import { LEVELS, programmesByLevel } from "./Programmesdata.js";

/**
 * Programmes.jsx — "Programmes" index, reached from the Academics
 * dropdown at /academics/programmes. Groups PROGRAMMES (see
 * programmesData.js) by level and renders each as a link card to its
 * detail page at /academics/programmes/:slug.
 *
 * Styled to match the About/Principal family: compact hero, Fraunces
 * display type, gold accents, one restrained scroll-reveal per
 * section.
 */

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
};

function ProgrammeGroup({ levelKey }) {
  const { label, degree } = LEVELS[levelKey];
  const items = programmesByLevel(levelKey);
  if (items.length === 0) return null;

  return (
    <motion.div {...reveal}>
      <div className="flex items-baseline justify-between gap-4 flex-wrap mb-6">
        <h2 className="font-display text-[24px] font-semibold leading-tight text-slate-800">
          {label}
        </h2>
        <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-slate-500">
          {degree}
        </span>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {items.map((p) => (
          <Link
            key={p.slug}
            to={`/academics/programmes/${p.slug}`}
            className="group flex items-center justify-between gap-4 rounded-xl border border-white/70 bg-white/95 px-5 py-4 shadow-[0_8px_24px_rgba(2,12,27,0.12)] backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-200 hover:bg-sky-50 hover:shadow-[0_14px_30px_rgba(2,12,27,0.2)]"
          >
            <span className="text-[14.5px] font-semibold text-ink/85 group-hover:text-ink">
              {p.name}
            </span>
            <svg
              viewBox="0 0 16 16"
              className="h-4 w-4 flex-none fill-none stroke-current stroke-[1.5] text-gold opacity-0 -translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0"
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
    </motion.div>
  );
}

export default function Programmes() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(ellipse_at_12%_10%,rgba(251,191,36,0.18),transparent_34%),radial-gradient(ellipse_at_88%_12%,rgba(99,102,241,0.13),transparent_38%),linear-gradient(135deg,#fffaf1_0%,#f4f5ff_52%,#effcf8_100%)] font-body text-slate-800">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-36 -top-32 h-[34rem] w-[34rem] rounded-full bg-violet-300/25 blur-[110px]" />
        <div className="absolute -left-40 top-[42rem] h-[30rem] w-[30rem] rounded-full bg-amber-200/30 blur-[110px]" />
        <div
          className="absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage: "radial-gradient(rgba(71, 85, 105, 0.2) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />
      </div>
      <Header />

      {/* Compact hero */}
      {/* <section className="relative bg-ink overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-24 h-75 w-75 rounded-full"
          style={{ border: "1px solid rgba(101,177,229,0.25)" }}
        />
        <div className="relative z-10 max-w-310 mx-auto px-4 lg:px-8 py-16 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[12px] uppercase tracking-widest text-white/55 mb-3">
              <a href="/" className="hover:text-gold-bright transition-colors">
                Home
              </a>
              <span className="mx-2">/</span>
              <span className="text-white/60">Academics</span>
              <span className="mx-2">/</span>
              <span className="text-white/85">Programmes</span>
            </p>
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-gold-bright">
              <i className="h-1.5 w-1.5 rounded-full bg-gold-bright shadow-[0_0_0_4px_rgba(101,177,229,0.18)]" />
              Academics
            </span>
            <h1 className="mt-4 font-display text-[34px] sm:text-[46px] font-semibold text-white leading-[1.05]">
              Programmes
            </h1>
            <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed text-white/70">
              Undergraduate and postgraduate programmes offered at PSG College
              of Technology.
            </p>
          </motion.div>
        </div>
      </section> */}
      
      <div className="mt-12 mb-9 flex flex-col items-center text-center">
        <div className="mb-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#287C9E]">
          <span className="h-[2px] w-9 rounded-full bg-[#287C9E]"></span>
            Our Institution
          <span className="h-[2px] w-9 rounded-full bg-[#287C9E]"></span>
        </div>

        <h2 className="text-3xl font-extrabold tracking-tight text-[#123B70] sm:text-4xl">
          The{" "}
          <span className="text-[#2563EB]">
            Programmes
          </span>
        </h2>
      </div>

      {/* Programme groups */}
      <section className="relative z-10 mx-auto max-w-250 space-y-16 px-4 py-16 sm:py-16 lg:px-8">
        <ProgrammeGroup levelKey="ug" />
        <ProgrammeGroup levelKey="pg" />
        <ProgrammeGroup levelKey="pgscience" />
      </section>
    </div>
  );
}
