import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { assetUrl, getDepartment } from "../api/client.js";
import { Check, GraduationCap, X, Eye, Target } from "lucide-react";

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

const testimonials = [
  {
    id: 1,
    title: 'Department',
    review:
      `The Department of Applied Mathematics and Computational Sciences comprises of dedicated faculty members who are undoubtedly
      the assets worth of mention. The Department is known for its discipline and for the importance it gives to the overall development of students in nurturing them towards becoming good software professionals and research scientists.`,
  },
  {
    id: 2,
    title: 'Vision',
    review:
      "Stay ahead and be relevant",
  },
  {
    id: 3,
    title: 'Mission',
    review:
      ""
  },
];

const agencyFeatures = [
  "Stay ahead and be relevant"
];

const brandFeatures = [
  "The fundamental objective of the department is to develop quality professionals by providing concept oriented subject knowledge through high quality teaching supplemented with practical training. Apart from specialized knowledge and skills, the programmes conducted by the Department aim to develop the personality of students by inculcating values of honesty, sincerity, team spirit and work culture."
];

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
      <Header />
      <section className="relative overflow-hidden bg-white px-4 py-5 sm:px-6 lg:py-6">
        <img
          src="/assets/psgct.png"
          alt="Decorative background"
          className="absolute inset-0 h-full w-full object-fill opacity-[0.14]"
        />
        <div className="relative mx-auto max-w-6xl">

          {/* BLACK DECORATIVE RECTANGLE */}
          <div className="absolute left-0 top-0 h-20 w-36 bg-white sm:h-24 sm:w-48" />

          <div className="relative mb-8 max-w-4xl pt-8 sm:pt-10">
            <h2 className="font-montserrat text-xl font-bold leading-tight text-[#123B70] sm:text-2xl lg:text-3xl">
              <span className="text-[24px]">Department of</span> <br />  <span className="text-[#2563EB]"> {dept.name} </span>
            </h2>
            {/* <p className="mt-6 text-base leading-8 text-gray-600">
              Excepteur sint occaecat cupidatat non proident, sunt in culpa
              qui officia deserunt mollit anim id est laborum. Ut enim ad
              minim veniam, quis nostrud exercitation ullamco laboris nisi
              ut aliquip ex ea commodo consequat.
            </p> */}
          </div>

          {/* MAIN CONTENT */}
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">

            {/* LEFT CONTENT */}
            <div className="lg:col-span-6">
              {/* <div class="order-2 space-y-6 lg:order-1 lg:col-span-6">
                <h1 class="text-3xl font-bold tracking-tight text-[#123B70] sm:text-4xl lg:text-4xl">{dept.hod.name}</h1>
                <p class="text-lg leading-relaxed text-gray-600">
                  <span class="block font-semibold text-[#287C9E]">{dept.hod.designation}</span>
                  <span class="block"><span class="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-gold-bright">
                    <i class="h-1.5 w-1.5 rounded-full bg-gold-bright shadow-[0_0_0_4px_rgba(101,177,229,0.18)]"></i>2026 – Present
                  </span>
                  </span>
                </p>
              </div> */}
              <div className="space-y-6">
                <div className="flex items-center">
                  <GraduationCap
                    size={32}
                    strokeWidth={1.7}
                    className="text-[#123B70]"
                  />
                </div>
                <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-[#123B70] sm:text-3xl lg:text-3xl">                 
                  {dept.hod.name}
                </h1>

                <p className="text-base leading-relaxed text-gray-600">
                  <span className="block font-semibold text-[#287C9E]">
                    {dept.hod.designation}
                  </span>
                  <span className="mt-1 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-[#0097ffba]">
                   <i class="h-1.5 w-1.5 rounded-full bg-[#0097ffba] shadow-[0_0_0_4px_rgba(40,124,158,0.12)]"></i>
                    2026 – Present
                  </span>
                </p>
              </div>
              {/* <p className="mt-6 text-base leading-8 text-gray-600">
                Aligned to the vision of the department - Stay Ahead and Be Relevant, the Department of Applied Mathematics and Computational Sciences has introduced various programmes predicting the demands of this ever-changing world. It is also the largest department in PSG College of Technology and its breadth and scale bring unique advantage in terms of bridging the demand of industry ready professionals through state-of-the-art programmes run by the department. Graduate teaching provides a strong foundation in Mathematics and Computer science and also exposes students to the latest research and developments. The department offers 5 graduate programmes and one undergraduate programme.
                The five year integrated M.Sc Software Systems (erstwhile Software Engineering) programme, offered since 1997, caters to the human resource requirement of leading software industries across the globe. The programme has been designed to meet the challenging needs of the industry, by ensuring a good understanding of the software design process and to develop resilient applications using state-of-the art technologies.
                The five year integrated M.Sc Theoretical Computer Science is yet another innovative programme offered since 2007 has been well received by the R&D divisions of software industries and top notch research institutions for higher education across the globe.
                In the new era of Big Data, M.Sc Data Science was introduced during 2015 to solve the exponential growth and curse of dimensionality in giant databases accumulated by the industries. The programme has been designed to meet the current demands in the industry and to create pioneering experts in the field of data science.
                The five-year integrated M.Sc. Cyber Security programme was started in the year 2020, the first of its kind in India aims to prepare students with the technical knowledge and skills needed to protect and defend computer systems and networks. The programme has a strong and wide technical base and internship programs which are the most critical aspects to a good cyber security education.
                The M.Sc Applied Mathematics programme was offered by the department since 1975 to acquaint the students with various principles of Mathematics and apply to all relative fields of science, technology and management. This programme is also designed to expose the students to the development and applications of software, catering to the needs of the industries and R&D Sector.
                To meet the requirements of IT field, the department offers an undergraduate programme B.Sc Computer Systems & Design (erstwhile Computer Technology) since 1985. This programme emphasizes development of programming skills, understanding system design tools and technologies for effective problem solving.
                The Department has over 60 faculty members with a wide range of research specialties, spanning Mathematical Modelling, Topology, Epidemic Modelling, Graph Algorithms, Applied Machine learning to Cybersecurity. Their publications, fellowships and project funding strengthen the recognition of our department as a powerhouse of research as well as excellent teaching. 
              </p> */}

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a
                  href="#popular"
                  className="!bg-[#101e49] !text-white border border-[#287C9E] rounded-xl px-5 py-3 font-medium transition-all duration-300 hover:!bg-[#287C9E] hover:!text-white"
                >
                  HOD's Desk
                </a>
              </div>
            </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center lg:col-span-6 lg:justify-end">
            <div className="relative">
              <img
                src="/assets/Department/AMCS/C3028.png"
                alt="Head of Department"
                className="
                    h-52 w-52
                    rounded-full
                    object-cover
                    border border-[#a6bcff]
                    shadow-[0px_8px_18px_2px_rgba(0,0,0,0.12)]
                    sm:h-72 sm:w-72
                    lg:h-[300px] lg:w-[300px]
                    bg-white
                  "
              />
            </div>
          </div>

        </div>
      </div>
    </section >
      <section className="relative overflow-hidden bg-white px-5 py-6 text-white sm:px-6 lg:px-10 lg:py-2">

        <div className="mx-auto max-w-6xl">

          {/* SECTION HEADING */}
          <div className="mb-14 text-center">

            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-black/10 bg-black/[0.05] px-5 py-2">
              <span className="h-2 w-2 rounded-full bg-[#d48100]" />
              <span className="text-sm font-medium text-black">
                {dept.name}
              </span>
              <span className="h-2 w-2 rounded-full bg-[#d48100]" />
            </div>
          </div>

          {/* COMPARISON AREA */}
          <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-0">

            {/* LEFT - TYPICAL AGENCY */}
            <div className="rounded-2xl border border-white/10 bg-[#061338] p-7 sm:p-9 md:rounded-r-none">

              <h3 className="mb-8 text-center text-lg font-semibold text-white text-[20px]">
                Vision
              </h3>

              <div className="space-y-7">
                {agencyFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4"
                  >
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white">
                      <Check size={13} className="text-[#171718]" />
                    </span>


                    <p className="text-sm leading-7 text-white sm:text-base">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>

            </div>

            {/* RIGHT - OUR APPROACH */}
            <div className="rounded-2xl border border-white/10 bg-[#e3e6ff] p-7 sm:p-9 md:rounded-l-none">

              <div className="mb-8 flex justify-center text-black text-[20px]">
                Mission
              </div>

              <div className="space-y-7">
                {brandFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4"
                  >
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white">
                      <Check size={13} className="text-[#171718]" />
                    </span>

                    <p className="text-sm leading-7 text-black sm:text-base">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>

            </div>

                {/* VISION + MISSION SPLIT BADGE */}
            <div className="absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 md:flex">
              <div className="flex h-14 w-14 overflow-hidden rounded-full border-2 border-white shadow-xl">

                {/* Left - Vision */}
                <div className="flex flex-1 items-center justify-center bg-[#e3e6ff]">
                  <Eye
                    size={21}
                    strokeWidth={1.8}
                    className="text-black"
                  />
                </div>

                {/* Right - Mission */}
                <div className="flex flex-1 items-center justify-center bg-[#061338]">
                  <Target
                    size={21}
                    strokeWidth={1.8}
                    className="text-white"
                  />
                </div>

              </div>
            </div>

          </div>
          <div className="mt-16 grid grid-cols-1 items-center gap-8 border-t border-gray-200 pt-12 md:grid-cols-[0.8fr_1.5fr] lg:gap-16">

            {/* LEFT SIDE - HEADING */}
            <div className="flex flex-col items-start text-left">

              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#287C9E]">
                <span className="h-[2px] w-9 rounded-full bg-[#287C9E]" />
                About The Department
                <span className="h-[2px] w-9 rounded-full bg-[#287C9E]" />
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight text-[#123B70] sm:text-4xl lg:text-5xl">
                About
                <span className="block text-[#2563EB]">
                  The Department
                </span>
              </h2>

            </div>

            {/* RIGHT SIDE - DESCRIPTION */}
            <div>
              <p className="text-base leading-8 text-gray-600 sm:text-lg lg:text-xl">
                The Department of Applied Mathematics and Computational Sciences
                comprises dedicated faculty members who are undoubtedly valuable
                assets. The Department is known for its discipline and for the
                importance it gives to the overall development of students,
                nurturing them towards becoming good software professionals
                and research scientists.
              </p>
            </div>

          </div>

        </div>
      </section>

    </>

  );
}