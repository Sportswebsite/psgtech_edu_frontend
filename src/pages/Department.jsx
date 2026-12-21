import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { assetUrl, getDepartment } from "../api/client.js";

/**
 * Department.jsx — restyled to match the Programmes / ProgrammeDetail
 * design language (ink/gold/cream/paper theme, Fraunces display type,
 * flat bordered cards, full-bleed banner with bottom-overlaid
 * breadcrumb + badge + title, restrained scroll-reveal motion).
 *
 * Same data flow, fallback logic and fields as before:
 * - getDepartment(slug) drives everything; loading/error states
 *   unchanged.
 * - Gallery keeps its slideshow (prev/next, dot indicators, onError
 *   auto-advance) and mount-time crossfade, now inside a full-bleed
 *   banner with the breadcrumb / "Department" badge / title overlaid
 *   at the bottom — the same layout ProgrammeDetail uses for its
 *   banner — instead of a separate boxed gallery + title section.
 * - Every other section (profile tabs, announcements, HOD's Desk,
 *   programmes, faculty, highlights, vision/mission, contact) keeps
 *   its scroll-reveal-once animation and consumes the same fields.
 */

const fallbackGallery = [
  "/assets/convention hall.jpg",
  "/assets/About3.jpg",
  "/assets/bridge.jpg",
];

const revealProps = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
};

function PageShell({ children }) {
  return (
    <div className="font-body text-ink bg-paper min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

function CenteredNotice({ title, body, action }) {
  return (
    <div className="max-w-250 mx-auto px-4 lg:px-8 py-24">
      <div className="mx-auto max-w-md border border-line bg-white p-8 text-center">
        <p className="font-display text-[20px] font-semibold text-ink">
          {title}
        </p>
        {body && <p className="mt-2 text-[14px] text-ink/55">{body}</p>}
        {action}
      </div>
    </div>
  );
}

function BarHeading({ children, className = "" }) {
  return (
    <h2
      className={`flex items-center gap-3.5 font-display text-[24px] sm:text-[28px] font-semibold text-ink ${className}`}
    >
      <span className="h-8 w-1 flex-none bg-gold" />
      {children}
    </h2>
  );
}

function PeopleIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="currentColor"
      {...props}
    >
      <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5C15 14.17 10.33 13 8 13zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
    </svg>
  );
}

function ChatIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="currentColor"
      {...props}
    >
      <path d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H8l-4.6 3.45A.5.5 0 0 1 2.6 20V5a1 1 0 0 1 1-1z" />
    </svg>
  );
}

function CalendarIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="currentColor"
      {...props}
    >
      <path d="M7 2v2H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7zm12 7v11H5V9h14z" />
    </svg>
  );
}

function CheckBoxIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      {...props}
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
      <path
        d="M7.5 12.5l2.7 2.7 6.3-6.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MailIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="currentColor"
      {...props}
    >
      <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 2v.01L12 12l8-5.99V6H4zm16 2.24-7.4 5.55a1 1 0 0 1-1.2 0L4 8.24V18h16V8.24z" />
    </svg>
  );
}

function PhoneIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="currentColor"
      {...props}
    >
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8z" />
    </svg>
  );
}

function DocumentIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      fill="currentColor"
      {...props}
    >
      <path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm8 1.5V8h4.5L14 3.5z" />
    </svg>
  );
}

function ArrowIcon(props) {
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-4 w-4 flex-none fill-none stroke-current stroke-[1.5] text-gold"
      {...props}
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ItemAttachments({ item }) {
  if (!item?.image?.url && !item?.document?.url) return null;
  return (
    <div className="mt-3 flex items-center gap-4">
      {item.image?.url && (
        <img
          src={assetUrl(item.image.url)}
          alt=""
          className="h-24 w-24 flex-none border border-line object-cover"
        />
      )}
      {item.document?.url && (
        <a
          href={assetUrl(item.document.url)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-gold hover:text-gold-bright transition-colors duration-150"
        >
          <DocumentIcon />
          {item.document.label || "View PDF"}
        </a>
      )}
    </div>
  );
}

export default function Department() {
  const { slug } = useParams();
  const [dept, setDept] = useState(null);
  const [error, setError] = useState(null);
  const [slide, setSlide] = useState(0);
  const [tab, setTab] = useState(0);
  const [hodImageFailed, setHodImageFailed] = useState(false);

  useEffect(() => {
    setDept(null);
    setError(null);
    setSlide(0);
    setTab(0);
    setHodImageFailed(false);
    getDepartment(slug)
      .then(setDept)
      .catch((err) => setError(err.message));
  }, [slug]);

  if (error) {
    return (
      <PageShell>
        <CenteredNotice
          title="Couldn't load this department"
          body={error}
          action={
            <a
              href="/departments"
              className="mt-5 inline-flex items-center border border-gold px-5 py-2.5 text-[13.5px] font-semibold text-ink transition-colors duration-150 hover:bg-gold hover:text-white"
            >
              Back to departments
            </a>
          }
        />
      </PageShell>
    );
  }

  if (!dept) {
    return (
      <PageShell>
        <div className="max-w-250 mx-auto px-4 lg:px-8 py-20">
          <div className="animate-pulse space-y-6">
            <div className="h-[46vh] min-h-20 max-h-120 w-full bg-cream" />
            <div className="h-6 w-64 bg-cream" />
            <div className="h-40 bg-cream" />
          </div>
        </div>
      </PageShell>
    );
  }

  const gallery = dept.gallery?.length
    ? dept.gallery
    : fallbackGallery.map((url) => ({ url, label: "Department event" }));
  const sections = dept.profileSections?.length
    ? dept.profileSections
    : [{ title: "About", content: dept.aboutBody }];
  const current = gallery[slide % gallery.length];
  const programmes = dept.programmes || [];
  const announcements = dept.announcements || [];
  const faculty = dept.faculty || [];
  const highlights = dept.highlights || [];
  const activeSection = sections[tab];

  return (
    <>
    <Header/>
      <section className="relative overflow-hidden bg-white px-5 py-16 sm:px-8 lg:py-24">
        <div className="relative mx-auto max-w-7xl">

          {/* BLACK DECORATIVE RECTANGLE */}
          <div className="absolute left-0 top-0 h-20 w-36 bg-white sm:h-24 sm:w-48" />

          {/* SECTION HEADING */}
          <div className="relative mb-12 max-w-4xl pt-10 sm:pt-12">
            <h2 className="font-montserrat text-3xl font-bold leading-tight text-[#123B70] sm:text-4xl lg:text-5xl">
              Department of {dept.name}
            </h2>

            {/* <p className="mt-6 text-base leading-8 text-gray-600">
              Excepteur sint occaecat cupidatat non proident, sunt in culpa
              qui officia deserunt mollit anim id est laborum. Ut enim ad
              minim veniam, quis nostrud exercitation ullamco laboris nisi
              ut aliquip ex ea commodo consequat.
            </p> */}
          </div>

          {/* MAIN CONTENT */}
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">

            {/* LEFT CONTENT */}
            <div className="lg:col-span-6">
              <h3 className="font-montserrat text-2xl font-bold leading-snug text-gray-900 sm:text-3xl lg:text-4xl">
                Aligned to the vision of the department - Stay Ahead and Be Relevant, the Department of Applied Mathematics and Computational Sciences has introduced 
              </h3>

              <p className="mt-6 text-base leading-8 text-gray-600">
                Sample text. Click to select the Text Element.
              </p>

              <p className="mt-8 font-montserrat text-sm text-gray-500">
                Image from{" "}
                <a
                  href="https://www.freepik.com"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#123B70] underline underline-offset-4 hover:text-[#287C9E]"
                >
                  Freepik
                </a>
              </p>
            </div>

            {/* RIGHT IMAGE */}
            <div className="flex justify-center lg:col-span-6 lg:justify-end">
              <div className="relative">
              <img
                src="/assets/Department/AMCS/C3028.png"
                alt="Professional woman smiling"
                className="
                  h-56 w-56
                  rounded-full
                  object-cover
                  border border-[#a6bcff]
                  shadow-[0px_8px_18px_2px_rgba(0,0,0,0.12)]
                  sm:h-96 sm:w-96
                  lg:h-[380px] lg:w-[350px]
                "
              />
              </div>
            </div>

          </div>
        </div>
      </section>
   </>

  );
}