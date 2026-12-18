import React from "react";
import { motion } from "framer-motion";
import Header from "./Header.jsx";

/**
 * LeaderContactPage.jsx — shared layout for a single-officer "About"
 * page that has no biography, just a name, title, and email: the
 * split hero (same hero-image-frame / hero-image-note portrait
 * treatment as Principal.jsx and ProfessorOfPractice.jsx) paired
 * with a compact contact card.
 *
 * Extracted out of VicePrincipalWomenWelfare.jsx so the Dean pages
 * (Autonomous Functioning, Administration, Academic) — which are the
 * same layout with different names/titles/emails — don't each carry
 * a duplicate copy of this markup.
 *
 * Props:
 * - crumb   breadcrumb label (e.g. "Dean - Administration")
 * - eyebrow small kicker above the h1 (defaults to the institution)
 * - title   h1 text; pass a string or JSX (e.g. with a <br/>)
 * - name    officer's name
 * - role    officer's title, shown under the hero-image-note and on
 *           the contact card
 * - email   officer's email address
 * - photo   path to the officer's photo
 */
export default function LeaderContactPage({
  crumb,
  eyebrow = "PSG College of Technology",
  title,
  name,
  role,
  email,
  photo,
}) {
  return (
    <div className="font-body text-ink bg-paper min-h-screen">
      <Header />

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
              {title}
            </span>
          </h2>
        </div>
      </section>

      {/* Split hero */}
      <section className="relative bg-[#f9f5d31c] overflow-hidden">
        <img
          src="/assets/psgct.png"
          alt="Decorative background"
          className="absolute inset-0 h-full w-full object-fill  opacity-[0.08]"
        />
        
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-90 w-90 rounded-full"
          style={{ border: "1px solid rgba(101,177,229,0.25)" }}
        />
        <div className="relative z-10 max-w-310 mx-auto px-4 lg:px-8 pt-16 pb-20 sm:pt-8 sm:pb-28 grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
              
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Name */}
          <h1 className="text-[32px] font-semibold
            leading-tight tracking-tight text-[#123B70]
            sm:text-[40px] lg:text-[44px]">
            {name}
          </h1>

          {/* Role */}
          <p className="text-lg leading-relaxed text-gray-600">
            <span className="block font-semibold text-[#287C9E]">
              {role}
            </span>
          </p>

          {/* Eyebrow */}
          <span className="mt-4 inline-flex items-center gap-2
            font-sans text-[11px] font-semibold uppercase
            tracking-[0.15em] text-gray-500">
            <i className="h-1.5 w-1.5 rounded-full
              bg-[#287C9E] shadow-[0_0_0_4px_rgba(40,124,158,0.12)]" />
            {eyebrow}
          </span>

          {/* Email */}
          <div className="mt-5">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2
              font-sans text-[14px] font-medium
              text-[#287C9E] transition-colors hover:text-[#123B70]"
            >
              <svg
                viewBox="0 0 16 16"
                className="h-4 w-4 flex-none fill-none stroke-current stroke-[1.4]"
              >
                <rect x="1.5" y="3" width="13" height="10" rx="1.4" />
                <path
                  d="M2 4.2l6 4.6 6-4.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {email}
            </a>
          </div>
        </motion.div>


          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="home-hero-visual relative w-full max-w-75 mx-auto lg:mx-0 lg:justify-self-end"
          >
            <div className="hero-image-frame">
              <img src={photo} alt={name} />
            </div>
            {/* <div className="hero-image-note">
              <strong>{name}</strong>
              <span>{role}</span>
            </div>            */}
          </motion.div>
        </div>
      </section>

    
    </div>
  );
}