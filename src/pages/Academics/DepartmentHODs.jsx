// HeadsOfDepartments.jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "../../components/Header.jsx";
import { HODS } from "../../data/Hoddata.js";
import { ArrowUpRight} from "lucide-react";
/**
 * HeadsOfDepartments.jsx — "Head of the Departments" index, reached
 * from the Academics dropdown at /academics/heads-of-department.
 * Grid of larger profile cards (photo, name, department) linking to
 * each HOD's detail page at /academics/heads-of-department/:slug.
 */

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
};

// Turns "Computer Science & Engineering" into "CS" for the small
// department-badge overlapping each photo — same monogram idea used
// on the Departments.jsx directory cards, just circular here.
function initials(department = "") {
  const words = department.replace(/&/g, " ").split(/\s+/).filter(Boolean);
  return (words[0]?.[0] || "") + (words[1]?.[0] || "");
}

export default function HeadsOfDepartments() {
  return (
    <div className="font-body text-ink bg-paper min-h-screen">
      <Header />
      <header className="mb-10 mt-8 text-center">
        <div className="mb-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#287C9E]">
          <span className="h-[2px] w-8 bg-[#287C9E]" />
            Our Institution
          <span className="h-[2px] w-8 bg-[#287C9E]" />
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-[#123B70] sm:text-4xl">
            Head of {" "}
            <span className="text-[#2563EB]">
              the Departments
            </span>
        </h1>

          {/* <p className="mt-3 text-sm text-slate-500">
            Access institutional websites and online resources.
          </p> */}

      </header>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8 lg:gap-10"
        >
          {HODS.map((h) => (
          <motion.div
            key={h.slug}
            variants={item}
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="group"
          >
            <Link
              to={'/facultyprofile'}
              className="relative flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300  hover:border-[#2475b8]/50 hover:shadow-[0_18px_40px_rgba(15,45,75,0.12)]"
            >
              <div className="relative overflow-hidden bg-slate-100">
                <img
                  src={h.photo}
                  alt={h.name}
                  loading="lazy"
                  className="h-[270px] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              {/* <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#102d49]/30 to-transparent" /> */}
              </div>
        
              <div className="flex flex-1 flex-col px-6 py-6">
                <h3 className="text-[17px] font-semibold leading-6 text-[#173957] transition-colors duration-300 group-hover:text-[#2475b8]">
                  {h.name}
                </h3>

                <div className="mt-5 flex items-center justify-between">
                  {/* <span className="text-[11px] font-bold uppercase tracking-widest text-[#2475b8]">
                    View Profile
                  </span> */}
                  <p className="mt-3 text-[11px] font-semibold capitalize leading-5 tracking-[0.09em] text-slate-500">
                  {h.department}
                  </p>
                    {/* <Link
                    to={'/facultyprofile'}
                  > */}
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-[#2475b8] transition-all duration-300 group-hover:border-[#2475b8] group-hover:bg-[#2475b8] group-hover:text-white">
                    <ArrowUpRight size={15} />
                  </span>
                  {/* </Link> */}
                </div>
              </div>
              <span className="absolute left-0 top-0 h-[3px] w-0 bg-[#2563EB] transition-all duration-300 group-hover:w-full" />

            </Link>
          </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}