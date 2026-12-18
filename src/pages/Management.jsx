import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header.jsx";
import { ShieldCheck, Clock, ChevronRight } from "lucide-react";

/**
 * Management.jsx — "The Management" page, reached from the About us
 * dropdown. Transcribed from the college's existing Management /
 * Managing Trustee page: a portrait + caption, followed by the
 * Managing Trustee's message and signature/contact block.
 *
 * Styled to match About.jsx: same compact hero treatment, Fraunces
 * display type, gold accents, and one restrained scroll-reveal per
 * section rather than per-paragraph effects. Swap
 * `/assets/managing-trustee.jpg` for the real portrait.
 */

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
};

const MESSAGE_PARAGRAPHS = [
  `Ever since the wheel was invented, man has undergone phenomenal changes. His mobility has been vibrant. Along the path, his constant urge for making himself comfortable was realized with every new invention. It has now reached a stage where he could become a misfit without technology. Falling a prey to technology is not contended as long as it is used for the betterment of the society.`,
  `Being bestowed with the monumental responsibility of leading the rich heritage of the PSG & Sons' Charities Trust is a challenge by itself. I am proud that the rise to fame engendered not from its high rise concrete structures or from its technological knowhow, but from its intricately intertwined human resource, which has been through the thick and thin of its years of existence.`,
  `PSG College of Technology has made deep forays into the advancing world. It has helped to successfully shape the minds of our future people with elan. Similarly, it is noteworthy that every institution sheltered under the PSG & Sons' Charities umbrella has become one with the world community for the human values it inculcates in its people.`,
];

const CONTACT = [
  {
    label: "Address",
    value:
      "Post Box No. 1609, Avinashi Road, Coimbatore 641004, Tamil Nadu, India",
  },
  { label: "Phone", value: "+91 422 2572265" },
  { label: "Fax", value: "+91 422 2573833" },
  {
    label: "Email",
    value: "charity@psgtech.edu",
    href: "mailto:charity@psgtech.edu",
  },
];

export default function Management() {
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
              Management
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
              Shri. L. Gopalakrishnan
            </h1>

            <p className="text-lg leading-relaxed text-gray-600">
              <span className="block font-semibold text-[#287C9E]">
                Managing Trustee
              </span>
              <span className="block">
                PSG &amp; Son's Charities Trust
              </span>
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#popular"
                className="inline-flex items-center gap-2 rounded-xl border border-[#287C9E]/30 px-5 py-3 font-medium text-[#123B70] transition hover:bg-blue-50"
              >
                Message from the Managing Trustee
              </a>
            </div>

          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="relative mx-auto w-[350px] max-w-full overflow-hidden rounded-2xl border-4 border-white shadow-[0_12px_35px_rgba(18,59,112,0.18)]">
              <img
                src="/assets/patron1.jpg"
                alt="Managing Trustee"
                className="aspect-[5/4] h-auto w-full object-cover object-top"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Message from the Managing Trustee */}
      <section className="border-t border-line bg-white" id="popular">
        <div className="max-w-310 mx-auto px-4 lg:px-8 py-16 sm:py-20">
          <motion.div {...reveal}>
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
              Message
            </span>
            <h2 className="mt-3 font-display text-[28px] sm:text-[32px] font-semibold text-ink leading-tight">
              From the Managing Trustee
            </h2>
          </motion.div>

          <motion.div
            {...reveal}
            className="mt-10 grid lg:grid-cols-[3px_1fr] gap-6 sm:gap-10"
          >
            <div aria-hidden className="hidden lg:block bg-gold rounded-full" />
            <div className="max-w-[68ch] space-y-5 border-l-[3px] border-gold pl-6 lg:border-l-0 lg:pl-0">
              {MESSAGE_PARAGRAPHS.map((para, i) => (
                <p key={i} className="text-[16px] leading-[1.85] text-ink/80">
                  {para}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Signature + contact */}
          <motion.div {...reveal} className="mt-12 grid sm:grid-cols-2 gap-6">
            <div className="p-6 bg-white border border-line">
              <p className="font-display text-[17px] font-semibold text-ink">
                L. Gopalakrishnan
              </p>
              <p className="mt-1 text-[14px] text-ink/60">Managing Trustee</p>
              <p className="mt-1 text-[14px] text-ink/60">
                PSG &amp; Sons&rsquo; Charities Trust
              </p>
            </div>
            <div className="p-6 bg-white border border-line">
              <ul className="space-y-3">
                {CONTACT.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-start gap-3 text-[14px]"
                  >
                    <span className="flex-none w-16 uppercase tracking-[0.04em] text-[12px] font-semibold text-ink/45 pt-0.5">
                      {item.label}
                    </span>
                    {item.href ? (
                      <a href={item.href} className="text-gold hover:underline">
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-ink/75">{item.value}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
