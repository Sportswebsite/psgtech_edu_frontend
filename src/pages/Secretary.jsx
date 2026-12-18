import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header.jsx";
import { ShieldCheck, Clock, ChevronRight } from "lucide-react";

/**
 * Secretary.jsx — "The Secretary" page, reached from the About us
 * dropdown. Transcribed from the college's existing Secretary /
 * Secretary page: a portrait + caption, followed by the
 * Secretary's message and signature/contact block.
 *
 * Styled to match About.jsx: same compact hero treatment, Fraunces
 * display type, gold accents, and one restrained scroll-reveal per
 * section rather than per-paragraph effects. Swap
 * `/assets/secretary.jpg` for the real portrait.
 */

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
};

export default function Secretary() {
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
              Secretary
            </span>
          </h2>
        </div>
      </section>
      <section className="relative overflow-hidden">
        <img
          src="/assets/building.webp"
          alt="Decorative background"
          className="absolute inset-0 h-full w-full object-cover grayscale opacity-[0.14]"
        />
        <div className="absolute inset-0 -z-10">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-tr from-blue-900/10 to-transparent blur-3xl" />
          <div className="absolute -right-24 top-32 h-72 w-72 rounded-full bg-gradient-to-tr from-blue-400/20 to-transparent blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-6 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-10">

          {/* Title and Content */}
          <div className="order-2 space-y-6 lg:order-1 lg:col-span-6">

            <h1 className="text-3xl font-bold tracking-tight text-[#123B70] sm:text-4xl lg:text-4xl">
              Dr. G. Chandramohan
            </h1>

            <p className="text-lg leading-relaxed text-gray-600">
              <span className="block font-semibold text-[#287C9E]">
                Secretary
              </span>
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:secretary@psgtech.ac.in`}
                className="mt-4 inline-flex items-center gap-2 text-[13.5px] text-gold hover:underline"
              >
                <svg viewBox="0 0 16 16" className="h-4 w-4 flex-none fill-none stroke-current stroke-[1.4]">
                  <rect x="1.5" y="3" width="13" height="10" rx="1.4" />
                  <path d="M2 4.2l6 4.6 6-4.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                secretary@psgtech.ac.in
              </a>

            </div>


          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="relative mx-auto w-[300px] max-w-full overflow-hidden rounded-2xl border-4 border-white shadow-[0_12px_35px_rgba(18,59,112,0.18)]">
              <img
                src="/assets/PSG_Secretary.jpg"
                alt="Secretary"
                className="aspect-[3/4] h-auto w-full object-cover object-top"
              />
            </div>
          </div>

        </div>
      </section>


    </div>
  );
}
