
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Building2,
  Briefcase,
  CalendarDays,
  ChevronRight,
  ExternalLink,
  FileText,
  GraduationCap,
  Handshake,
  Image as ImageIcon,
  Landmark,
  Search,
  X,
} from "lucide-react";

import Header from "../../components/Header.jsx";
import { SCHOLARSHIPS } from "../../data/Scholarshipsdata.js";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
};

const scholarshipIcons = {
  "state-and-central-scholarship-notifications": Landmark,
  "state-government-scholarship": Landmark,
  "central-government-scholarship": Building2,
  "private-scholarship": Briefcase,
  "alumni-scholarships": Handshake,
  "grd-centenary-scholarship": Award,
  "scholarships-issued-2018-19": CalendarDays,
  "scholarship-gallery": ImageIcon,
};

const getScholarshipKey = (scholarship) =>
  scholarship.slug || scholarship.href || scholarship.link || scholarship.name;

const getListingLabel = (scholarship) => {
  const items = scholarship.items || [];
  const linkCount =
    items.filter((item) => item.href).length +
    (scholarship.href || scholarship.link ? 1 : 0);
  const detailCount = items.filter(
    (item) => !item.href && (item.label || item.description)
  ).length;
  const labels = [];

  if (linkCount > 0) {
    labels.push(`${linkCount} ${linkCount === 1 ? "link" : "links"}`);
  }
  if (detailCount > 0) {
    labels.push(`${detailCount} ${detailCount === 1 ? "detail" : "details"}`);
  }

  return labels.join(" · ") || "Information";
};

function ResourceLink({ item }) {
  const Icon = item.type === "pdf" ? FileText : ExternalLink;

  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group/resource flex items-center justify-between gap-3 rounded-xl border border-[#e2ebf1] bg-white px-3.5 py-3 text-sm transition-all hover:border-[#9bc9e5] hover:bg-[#f4faff]"
    >
      <span className="flex min-w-0 items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf6fc] text-[#2476a7]">
          <Icon size={16} />
        </span>
        <span className="min-w-0">
          <span className="block line-clamp-1 font-semibold text-[#163b56]">
            {item.label}
          </span>
          {item.description ? (
            <span className="mt-1 block line-clamp-2 text-xs leading-5 text-[#718795]">
              {item.description}
            </span>
          ) : (
            <span className="mt-0.5 block text-[11px] uppercase tracking-[0.12em] text-[#7b8b98]">
              {/* {item.type === "pdf" ? "PDF document" : "External resource"} */}
            </span>
          )}
        </span>
      </span>
      <ArrowUpRight
        size={17}
        className="shrink-0 text-[#4c829f] transition-transform group-hover/resource:-translate-y-0.5 group-hover/resource:translate-x-0.5"
      />
    </a>
  );
}

export default function Scholarships() {
  const [query, setQuery] = useState("");
  const [selectedKey, setSelectedKey] = useState(
    () => (SCHOLARSHIPS[0] ? getScholarshipKey(SCHOLARSHIPS[0]) : "")
  );

  const filteredScholarships = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    if (!searchTerm) return SCHOLARSHIPS;

    return SCHOLARSHIPS.filter((scholarship) =>
      [
        scholarship.name,
        scholarship.summary,
        ...(scholarship.items || []).flatMap((item) => [
          item.label,
          item.description,
        ]),
      ]
        .join(" ")
        .toLowerCase()
        .includes(searchTerm)
    );
  }, [query]);

  const listingCount = SCHOLARSHIPS.reduce(
    (total, scholarship) =>
      total +
      (scholarship.items?.length || 0) +
      (scholarship.href || scholarship.link ? 1 : 0),
    0
  );
  const selectedIndex = Math.max(
    0,
    filteredScholarships.findIndex(
      (scholarship) => getScholarshipKey(scholarship) === selectedKey
    )
  );
  const selectedScholarship = filteredScholarships[selectedIndex];
  const SelectedIcon = selectedScholarship
    ? scholarshipIcons[selectedScholarship.slug] || GraduationCap
    : GraduationCap;
  const selectedItems = selectedScholarship?.items || [];
  const selectedLinkItems = selectedItems.filter((item) => item.href);
  const selectedInfoItems = selectedItems.filter(
    (item) => !item.href && (item.label || item.description)
  );
  const selectedDirectHref =
    selectedScholarship?.href || selectedScholarship?.link;

  function handleTabKeyDown(event, currentIndex) {
    let nextIndex = currentIndex;

    if (event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % filteredScholarships.length;
    } else if (event.key === "ArrowUp") {
      nextIndex =
        (currentIndex - 1 + filteredScholarships.length) %
        filteredScholarships.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = filteredScholarships.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextScholarship = filteredScholarships[nextIndex];
    setSelectedKey(getScholarshipKey(nextScholarship));
    document.getElementById(`scholarship-tab-${nextIndex}`)?.focus();
  }

  return (
    <div className="min-h-screen bg-paper font-body text-ink">
      <Header />

      <section className="mx-auto max-w-7xl px-5 pt-9 md:px-8 md:pt-12">
        <div className="max-w-7xl">
          {/* <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#287bb5]">
            Student support
          </p> */}
          {/* <h1 className="mt-2 text-center font-display text-3xl font-semibold text-ink sm:text-4xl">
            Scholarships
          </h1> */}
          <h2 className="text-3xl font-extrabold text-center tracking-tight text-[#123B70] sm:text-4xl">
               Scholarships
              {/* <span className="text-[#2563EB]">
                The College
              </span> */}
            </h2>
          <p className="mt-3 text-sm leading-7 text-[#323336] sm:text-base">
            PSG Management acknowledges and thanks all who contribute toward
            scholarships for deserving students. Browse the available
            notifications, application forms, and scholarship links.
          </p>
        </div>
      </section>

      <section
        id="opportunities"
        className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14 lg:py-16"
      >
        <div className="mb-7 flex flex-col gap-5 rounded-2xl border border-[#d9e7ef] bg-white p-4 shadow-[0_8px_24px_rgba(6,40,68,0.04)] sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <label className="relative block w-full sm:max-w-md">
            <Search
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8195a3]"
            />
            <input
              type="search"
              aria-label="Search scholarships and documents"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search scholarships or documents"
              className="h-12 w-full rounded-xl border border-[#dce7ee] bg-[#f8fbfd] pl-11 pr-11 text-sm text-[#163b56] outline-none transition focus:border-[#65a9d0] focus:ring-4 focus:ring-[#65a9d0]/10"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#718795] transition hover:bg-[#eaf3f8] hover:text-[#163b56]"
              >
                <X size={16} />
              </button>
            )}
          </label>

          <div className="flex items-center gap-5 text-xs text-[#647b8a]">
            <span>
              <strong className="mr-1.5 text-base text-[#163b56]">
                {SCHOLARSHIPS.length}
              </strong>
              categories
            </span>
            <span className="h-7 w-px bg-[#dce7ee]" />
            <span>
              <strong className="mr-1.5 text-base text-[#163b56]">
                {listingCount}
              </strong>
              listings
            </span>
          </div>
        </div>

        {/* <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#153b56] sm:text-2xl">
              Scholarship directory
            </h2>
            <p className="mt-1 text-sm text-[#718795]">
              Select a category to view its links and documents.
            </p>
          </div>
          <span className="text-xs text-[#718795]">
            {filteredScholarships.length}{" "}
            {filteredScholarships.length === 1 ? "category" : "categories"}
          </span>
        </div> */}

        {filteredScholarships.length > 0 ? (
          <div className="grid items-start gap-5 lg:grid-cols-[minmax(260px,0.82fr)_minmax(0,1.65fr)]">
            <div
              role="tablist"
              aria-label="Scholarship categories"
              aria-orientation="vertical"
              className="flex flex-col gap-2"
            >
              {filteredScholarships.map((scholarship, index) => {
                const Icon =
                  scholarshipIcons[scholarship.slug] || GraduationCap;
                const key = getScholarshipKey(scholarship);
                const isSelected =
                  getScholarshipKey(selectedScholarship) === key;

                return (
                  <button
                    key={key}
                    id={`scholarship-tab-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="scholarship-panel"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setSelectedKey(key)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition-all sm:px-4 ${
                      isSelected
                        ? "border-[#10276e] bg-[#10276e] text-white shadow-[0_8px_20px_rgba(23,102,155,0.2)]"
                        : "border-[#dce7ee] bg-white text-[#163b56] hover:border-[#9bc9e5] hover:bg-[#f5faff]"
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                        isSelected
                          ? "bg-white/15 text-white"
                          : "bg-[#eaf4fb] text-[#10276e]"
                      }`}
                    >
                      <Icon size={19} strokeWidth={1.8} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold leading-snug">
                        {scholarship.name}
                      </span>
                      <span
                        className={`mt-1 block text-[11px] ${
                          isSelected ? "text-white/70" : "text-[#7b8b98]"
                        }`}
                      >
                        {getListingLabel(scholarship)}
                      </span>
                    </span>
                    <ChevronRight
                      size={17}
                      className={`shrink-0 transition-transform ${
                        isSelected
                          ? "translate-x-0.5 text-white"
                          : "text-[#8096a5]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {selectedScholarship && (
              <motion.section
                key={getScholarshipKey(selectedScholarship)}
                id="scholarship-panel"
                role="tabpanel"
                aria-labelledby={`scholarship-tab-${selectedIndex}`}
                tabIndex={0}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="min-w-0 overflow-hidden rounded-2xl border border-[#d8e4ed] bg-white shadow-[0_10px_30px_rgba(6,40,68,0.06)] focus:outline-none focus:ring-2 focus:ring-[#65a9d0]/40"
              >
                <div className="relative overflow-hidden border-b border-[#e5edf2] bg-[linear-gradient(120deg,#f7fbfd_0%,#edf6fb_100%)] p-5 sm:p-7">
                  <div
                    aria-hidden="true"
                    className="absolute -right-10 -top-20 h-48 w-48 rounded-full border border-[#d5e8f3]"
                  />
                  <div className="relative flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#10276e] shadow-sm">
                      <SelectedIcon size={22} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#53516b]">
                        Scholarship category
                      </p>
                      <h3 className="mt-1 font-display text-xl font-semibold leading-snug text-[#123b56] sm:text-2xl">
                        {selectedScholarship.name}
                      </h3>
                    </div>
                  </div>
                  {selectedScholarship.summary && (
                    <p className="relative mt-4 max-w-3xl text-sm leading-6 text-[#687d8b]">
                      {selectedScholarship.summary}
                    </p>
                  )}
                </div>

                <div className="p-5 sm:p-7">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h4 className="font-display text-lg font-semibold text-[#10276e]">
                      Scholarship information
                    </h4>
                    <span className="rounded-full bg-[#edf6fc] px-3 py-1 text-xs font-semibold text-[#10276e]">
                      {getListingLabel(selectedScholarship)}
                    </span>
                  </div>

                  {selectedLinkItems.length > 0 ||
                  selectedInfoItems.length > 0 ||
                  selectedDirectHref ? (
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {selectedLinkItems.map((item) => (
                        <ResourceLink
                          key={`${item.href}-${item.label}`}
                          item={item}
                        />
                      ))}
                      {selectedInfoItems.map((item) => (
                        <article
                          key={item.label}
                          className="rounded-xl border border-[#dce8ef] bg-[linear-gradient(145deg,#ffffff_0%,#f5fafd_100%)] p-4"
                        >
                          <div className="flex items-start gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf6fc] text-[#2476a7]">
                              <Award size={17} />
                            </span>
                            <div className="min-w-0">
                              {item.label && (
                                // <h5 className="font-semibold leading-snug text-[#163b56]">
                                <span className="block line-clamp-1 text-sm font-semibold text-[#163b56]">
                                  {item.label.trim()}
                                </span>
                              )}
                              {item.description && (
                                <p className="mt-2 text-sm leading-6 text-[#687d8b]">
                                  {item.description}
                                </p>
                              )}
                            </div>
                          </div>
                        </article>
                      ))}
                      {selectedDirectHref && (
                        <a
                          href={selectedDirectHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/resource flex items-center justify-between gap-3 rounded-xl border border-[#e2ebf1] bg-white px-3.5 py-3 text-sm transition-all hover:border-[#9bc9e5] hover:bg-[#f4faff]"
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf6fc] text-[#2476a7]">
                              <ExternalLink size={16} />
                            </span>
                            <span className="line-clamp-1 font-semibold text-[#163b56]">
                              {selectedScholarship.linkLabel ||
                                (selectedScholarship.href
                                  ? "Visit scholarship website"
                                  : "Open scholarship resource")}
                            </span>
                          </span>
                          <ArrowUpRight
                            size={17}
                            className="shrink-0 text-[#4c829f]"
                          />
                        </a>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-dashed border-[#cbdce7] bg-[#f8fbfd] px-5 py-8 text-center">
                      <p className="text-sm text-[#718795]">
                        No links have been published for this category yet.
                      </p>
                      {selectedScholarship.slug && (
                        <Link
                          to={`/academics/scholarships/${selectedScholarship.slug}`}
                          className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#10276e] hover:text-[#0f527f]"
                        >
                          View category details <ArrowUpRight size={16} />
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              </motion.section>
            )}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#cbdce7] bg-white px-6 py-14 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#edf6fc] text-[#2476a7]">
              <Search size={20} />
            </span>
            <h3 className="mt-4 font-display text-xl font-semibold text-[#153b56]">
              No matching scholarships
            </h3>
            <p className="mt-2 text-sm text-[#718795]">
              Try a different scholarship name or document title.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#10276e] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0f527f]"
            >
              Clear search <X size={15} />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}


// import React from "react";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import Header from "../../components/Header.jsx";
// import { SCHOLARSHIPS } from "../../data/Scholarshipsdata.js";

// /**
//  * Scholarships.jsx — "Scholarships" index, reached from the
//  * Academics dropdown at /academics/scholarships. Full-bleed banner
//  * (same treatment as ProgrammeDetail's banner, since this index needs
//  * a hero image too, not just the compact ink hero Programmes.jsx
//  * uses), an acknowledgement line, then each SCHOLARSHIPS entry
//  * (see scholarshipsData.js) as a link card to its detail page at
//  * /academics/scholarships/:slug.
//  *
//  * Styled to match the Programmes/ProgrammeDetail family: Fraunces
//  * display type, gold accents, flat bordered cards, one restrained
//  * scroll-reveal per section.
//  */

// const reveal = {
//   initial: { opacity: 0, y: 24 },
//   whileInView: { opacity: 1, y: 0 },
//   viewport: { once: true, margin: "-80px" },
//   transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
// };

// export default function Scholarships() {
//   return (
//     <div className="font-body text-ink bg-paper min-h-screen">
//       <Header />

//       {/* Banner — same full-bleed overlay layout as ProgrammeDetail */}
//       <section className="relative">
//         <div className="relative h-[38vh] min-h-20 max-h-100 w-full overflow-hidden bg-ink">
//           <motion.img
//             src={SCHOLARSHIPS[0]?.banner}
//             alt=""
//             className="absolute inset-0 h-full w-full object-cover"
//             initial={{ opacity: 0, scale: 1.05 }}
//             animate={{ opacity: 0.6, scale: 1 }}
//             transition={{ duration: 1, ease: "easeOut" }}
//           />
//           <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/70 to-ink/30" />
//           <div className="relative z-10 h-full max-w-250 mx-auto px-4 lg:px-8 flex flex-col justify-end pb-10">
//             <p className="text-[12px] uppercase tracking-widest text-white/55 mb-3">
//               <a href="/" className="hover:text-gold-bright transition-colors">
//                 Home
//               </a>
//               <span className="mx-2">/</span>
//               <span className="text-white/60">Academics</span>
//               <span className="mx-2">/</span>
//               <span className="text-white/85">Scholarships</span>
//             </p>
//             <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-gold-bright">
//               <i className="h-1.5 w-1.5 rounded-full bg-gold-bright shadow-[0_0_0_4px_rgba(101,177,229,0.18)]" />
//               Academics
//             </span>
//             <h1 className="mt-3 font-display text-[30px] sm:text-[40px] font-semibold text-white leading-[1.05]">
//               Scholarships
//             </h1>
//           </div>
//         </div>
//       </section>

//       {/* Body */}
//       <section className="max-w-250 mx-auto px-4 lg:px-8 py-16 sm:py-20">
//         <motion.p
//           {...reveal}
//           className="max-w-[72ch] text-[15.5px] leading-[1.85] text-ink/70 border-b border-line pb-10 mb-10"
//         >
//           PSG Management acknowledges and thanks all the noble hearts for
//           contributing towards scholarships to the needy and deserving
//           students.
//         </motion.p>

//         <motion.div {...reveal} className="grid sm:grid-cols-2 gap-3">
//           {SCHOLARSHIPS.map((s) => (
//             <Link
//               key={s.slug}
//               to={`/academics/scholarships/${s.slug}`}
//               className="group flex items-center justify-between gap-4 px-5 py-4 bg-white border border-line transition-colors duration-150 hover:border-gold hover:bg-cream"
//             >
//               <span className="text-[14.5px] font-semibold text-ink/85 group-hover:text-ink">
//                 {s.name}
//               </span>
//               <svg
//                 viewBox="0 0 16 16"
//                 className="h-4 w-4 flex-none fill-none stroke-current stroke-[1.5] text-gold opacity-0 -translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0"
//               >
//                 <path
//                   d="M3 8h10M9 4l4 4-4 4"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 />
//               </svg>
//             </Link>
//           ))}
//         </motion.div>
//       </section>
//     </div>
//   );
// }
