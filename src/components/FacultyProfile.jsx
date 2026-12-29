
import React from "react";
import {
  UserRound,
  BookOpen,
  BriefcaseBusiness,
  FileText,
  BookOpenCheck,
  GraduationCap,
  Settings,
  FlaskConical,
  FolderKanban,
  Trophy,
  CalendarCheck,
  CalendarPlus,
  Info,
  Mail,
  BadgeCheck,
} from "lucide-react";
import Header from "./Header";

const faculty = {
  name: "Dr.Poomagal S",
  designation: "Associate Professor",
  department: "Applied Mathematics & Computational Sciences",
  email: "spm.amcs@psgtech.ac.in",
  image: "/assets/Department/AMCS/C3329.jpg",

  bio: `S. Poomagal has 18 years of teaching experience.`,
};

const quickLinks = [
  { name: "Bio", id: "bio", icon: UserRound },
  { name: "Subjects Handled", id: "subjects", icon: BookOpen },
  { name: "Educational Qualifications", id: "qualifications", icon: GraduationCap  },
  { name: "Publications", id: "publications", icon: FileText },
  { name: "Book Chapters", id: "book-chapters", icon: BookOpenCheck },
  { name: "Books", id: "books", icon: BookOpen },
  { name: "Guided PhDs", id: "guided-phds", icon: GraduationCap },
  { name: "Patents", id: "patents", icon: Settings },
  { name: "Testing & Consultancy", id: "testing", icon: FlaskConical },
  { name: "Projects", id: "projects", icon: FolderKanban },
  { name: "Awards", id: "awards", icon: Trophy },
  { name: "Events Attended", id: "events-attended", icon: CalendarCheck },
  { name: "Events Organized", id: "events-organized", icon: CalendarPlus },
];

const subjects = [
  "C Programming",
  "Data Mining",
  "Information Retrieval",
  "Natural Language Processing",
  "Data Structures, Design and Analysis of Algorithms",  
];

const experience = [
    {
        designation: "Ph.D ( Computer Science )",
        organization: "PSG College of Technology, Supervisor: Dr. P. Visalakshi",
        period: "04/04/2014",
    },
    {
        designation: "M.Sc ( Computer Technology )",
        organization: "Bannari Amman Institute of Technology, Sathyamangalam",
        period: "2003",
    },
    {
        designation: "B.Sc ( Applied Sciences )",
        organization: "Bannari Amman Institute of Technology, Sathyamangalam",
        period: "2001",
    }
];

const publications = [
  {
    title: "DISCLOSURE STUDIES – A COMMENTARY ON THE METHODS AND MEASURES",
    journal: "INDIAN JOURNAL OF CORPORATE GOVERNANCE",
    year: "2011",
  },
  {
    title:
      "THE FAMILY’S INFLUENCE ON THE STRATEGIC PLANNING EFFECTIVENESS IN SMALL FAMILY-RUN FIRMS",
    journal: "LIFE SCIENCE JOURNAL",
    year: "2013",
  },
  {
    title: "CHANGING PERSPECTIVES OF CORPORATE GOVERNANCE IN INDIA",
    journal: "INTERNATIONAL JOURNAL OF INDIAN CULTURE AND BUSINESS MANAGEMENT",
    year: "2013",
  },
 
];

const bookChapters = [
  {
    title: "SUPER APPS: THE NATURAL PROGRESSION IN FIN-TECH",
    book: "FINTECH AND CRYPTOCURRENCY",
    publisher: "Wiley",
    date: "January 01, 2023",
  },
  {
    title:
      "HOW ARTIFICIAL INTELLIGENCE AND GENERATIVE AI IS REVOLUTIONIZING THE FASHION INDUSTRY",
    book:
      "GENERATIVE AI FOR BUSINESS ANALYTICS AND STRATEGIC DECISION MAKING IN SERVICE INDUSTRY",
    publisher: "IGI Global",
    date: "January 31, 2025",
  },
  {
    title:
      "SUPPLY CHAIN ANALYTICS TO PREDICT THE RISK OF LATE DELIVERY: A MACHINE LEARNING APPROACH",
    book: "DATA SCIENCE AND APPLICATIONS",
    publisher: "Springer Nature Singapore Pte Ltd",
    date: "June 07, 2025",
  },
];

const awards = [
  {
    title: "BEST CASE STUDY PRESENTATION AWARD",
    event: "19TH AIMS ANNUAL CONVENTION 2007",
    date: "August 23, 2007",
  },
  {
    title: "PSG TEACHER OF THE YEAR -2015",
    event: "TEACHER'S DAY",
    date: "September 01, 2015",
  },
  {
    title: "JL BATRA BEST RESEARCH PAPER AWARD",
    event: "30TH AIMS ANNUAL MANAGEMENT CONVENTION",
    date: "September 01, 2018",
  },
  {
    title: "BEST CASE AWARD",
    event: "33RD AIMS ANNUAL MANAGEMENT EDUCATION CONVENTION",
    date: "August 27, 2022",
  },
];

const projects = [
  {
    title:
      "MOTIVATIONAL FACTORS DRIVING SOCIAL START-UPS AND STRATEGIES FOR SUSTAINABILITY TO ENSURE SOCIO-ECONOMIC DEVELOPMENT: AN EMPIRICAL STUDY AMONGST SOCIAL ENTREPRENEURS",
    details:
      "GOVERNMENT - UGC - UGC Minor | Status: COMPLETED - July 26, 2017",
  },
];

const phds = [
  {
    title:
      "THE RELATIONSHIP BETWEEN EMOTIONAL INTELLIGENCE AND ACADEMIC PERFORMANCE OF ENGINEERING STUDENTS IN TAMIL NADU",
    student: "INDUMATHI N",
    id: "227RJPE01",
    date: "July 01, 2022",
  },
  {
    title: "VALUE INVESTING",
    student: "HARIHARAN K R",
    id: "231RJPE01",
    date: "January 02, 2023",
  },
  {
    title:
      "ENHANCING SMALL TEA GROWERS' ECONOMIC PROSPECTS AND MITIGATING EXPLOITATIVE PRACTICES IN THE VALUE CHAIN - A STUDY OF THE TEA INDUSTRY IN THE DISTRICT OF NILGRIS",
    student: "CHANDRAN P",
    id: "241RJFX01",
    date: "January 01, 2025",
  },
  {
    title:
      "A STUDY ON LEVERAGING PEOPLE ANALYTICS FOR DATA DRIVEN HUMAN RESOURCE MANAGEMENT: PREDICTIVE INSIGHTS AND STRATEGIC DECISION MAKING",
    student: "VENKATESH PRASANNA",
    id: "251RJPE01",
    date: "January 01, 2025",
  },
];

const eventsAttended = [
  {
    title: "International Confluence Conference on Start-ups and Innovation",
    date: "December 13, 2023 (CONFERENCE)",
  },
];

const eventsOrganized = [];

function SectionTitle({ icon: Icon, children }) {
  return (
    <div className="mb-5 flex items-center gap-3 border-b border-gray-200 pb-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#123B70]/[0.07] text-[#123B70]">
        <Icon size={19} />
      </div>
      <h2 className="text-lg font-semibold text-[#123B70] sm:text-xl">
        {children}
      </h2>
    </div>
  );
}

function Timeline({ items, renderItem }) {
  if (!items?.length) {
    return <p className="ml-7 text-sm text-gray-400">No records available.</p>;
  }

  return (
    <div className="relative ml-2">
      <div className="absolute bottom-2 left-[5px] top-2 border-l-2 border-dashed border-gray-300" />

      <ul className="space-y-6">
        {items.map((item, index) => (
          <li key={index} className="relative pl-8">
            <span className="absolute left-0 top-1 h-3 w-3 rounded-full border-2 border-white bg-[#287C9E] ring-2 ring-[#287C9E]/20" />
            {renderItem(item)}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function FacultyProfile() {
  return (
    <>
        <Header />
    <div className="min-h-screen bg-[#fff] px-3 py-6 sm:px-5 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-xl bg-[#fff]">

        {/* Faculty Header */}
        <header className="bg-[#273356] px-5 py-8 text-white/80 sm:px-8">
          <div className="flex flex-col items-center gap-5 sm:flex-row">
            <img
              src={faculty.image}
              alt="Faculty Picture"
              className="h-50 w-50 shrink-0 rounded-full border-4 border-[#2f468a] object-cover shadow-lg"
            />

            <div className="text-center sm:text-left">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <h1 className="text-2xl font-bold tracking-wide sm:text-3xl lg:text-4xl">
                  {faculty.name}
                </h1>
              </div>

              <p className="mt-2 text-sm font-medium tracking-wide text-white/80 sm:text-base">
                {faculty.designation} <span className="mx-1">|</span>{" "}
                {faculty.department}
              </p>

              <span
                // href={`mailto:${faculty.email}`}
                className="mt-3 inline-flex items-center gap-2 text-sm text-white/70 hover:text-white"
              >
                <Mail size={15} />
                {faculty.email}
              </span>
            </div>
          </div>
        </header>

        {/* Main Layout */}
        <div className="grid grid-cols-1 gap-6 p-4 sm:p-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-8 lg:p-8">

          {/* Sidebar */}
          <aside className="h-fit rounded-xl border border-gray-200 bg-gray-50 p-4 lg:sticky lg:top-6">
            <h2 className="mb-4 text-lg font-bold text-[#123B70]">
              Quick Links
            </h2>

            <nav className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-1">
              {quickLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    className="flex items-center gap-2 rounded-lg px-2 py-2.5 text-xs text-gray-600 transition hover:bg-[#123B70]/[0.07] hover:text-[#123B70] sm:text-sm"
                  >
                    <Icon size={16} className="shrink-0" />
                    <span>{link.name}</span>
                  </a>
                );
              })}
            </nav>
          </aside>

          {/* Profile Content */}
          <main className="min-w-0 space-y-10">

            {/* Bio */}
            <section id="bio" className="scroll-mt-8">
              <SectionTitle icon={Info}>Profile Summary</SectionTitle>

              <p className="text-justify text-sm leading-7 text-gray-600 sm:text-base">
                {faculty.bio}
              </p>
            </section>

            {/* Subjects */}
            <section id="subjects" className="scroll-mt-8">
              <SectionTitle icon={BookOpen}>Subjects Handled</SectionTitle>

              <div className="flex flex-wrap gap-2">
                {subjects.map((subject) => (
                  <span
                    key={subject}
                    className="rounded-full border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-medium text-[#123B70] sm:text-sm"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </section>

            {/* Experience */}
            <section id="experience" className="scroll-mt-8">
              <SectionTitle icon={GraduationCap}>Educational Qualifications</SectionTitle>

              <Timeline
                items={experience}
                renderItem={(item) => (
                  <>
                    <h3 className="text-sm font-semibold text-gray-800 sm:text-base">
                      {item.designation}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-gray-500">
                      {item.organization}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#287C9E]">
                      {item.period}
                    </p>
                  </>
                )}
              />
            </section>

            {/* Publications */}
            <section id="publications" className="scroll-mt-8">
              <SectionTitle icon={FileText}>Publications</SectionTitle>

              <Timeline
                items={publications}
                renderItem={(item) => (
                  <>
                    <h3 className="text-sm font-semibold leading-6 text-gray-800">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-gray-500 sm:text-sm">
                      {item.journal}
                    </p>
                    <span className="mt-1 inline-block text-xs font-semibold text-[#287C9E]">
                      {item.year}
                    </span>
                  </>
                )}
              />
            </section>

            {/* Book Chapters */}
            <section id="book-chapters" className="scroll-mt-8">
              <SectionTitle icon={BookOpenCheck}>Book Chapters</SectionTitle>

              <Timeline
                items={bookChapters}
                renderItem={(item) => (
                  <>
                    <h3 className="text-sm font-semibold leading-6 text-gray-800">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-gray-500 sm:text-sm">
                      {item.book}
                    </p>
                    <p className="mt-1 text-xs text-[#287C9E]">
                      {item.publisher} | {item.date}
                    </p>
                  </>
                )}
              />
            </section>

            {/* Books */}
            <section id="books" className="scroll-mt-8">
              <SectionTitle icon={BookOpen}>Books</SectionTitle>
              <p className="ml-2 text-sm text-gray-400">
                No records available.
              </p>
            </section>

            {/* Patents */}
            <section id="patents" className="scroll-mt-8">
              <SectionTitle icon={Settings}>Patents</SectionTitle>
              <p className="ml-2 text-sm text-gray-400">
                No records available.
              </p>
            </section>

            {/* Testing & Consultancy */}
            <section id="testing" className="scroll-mt-8">
              <SectionTitle icon={FlaskConical}>
                Testing & Consultancy Projects
              </SectionTitle>
              <p className="ml-2 text-sm text-gray-400">
                No records available.
              </p>
            </section>

            {/* Awards */}
            <section id="awards" className="scroll-mt-8">
              <SectionTitle icon={Trophy}>Awards</SectionTitle>

              <Timeline
                items={awards}
                renderItem={(item) => (
                  <>
                    <h3 className="text-sm font-semibold text-gray-800">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-gray-500 sm:text-sm">
                      {item.event}
                    </p>
                    <p className="mt-1 text-xs text-[#287C9E]">
                      {item.date}
                    </p>
                  </>
                )}
              />
            </section>

            {/* Projects */}
            <section id="projects" className="scroll-mt-8">
              <SectionTitle icon={FolderKanban}>Projects</SectionTitle>

              <Timeline
                items={projects}
                renderItem={(item) => (
                  <>
                    <h3 className="text-sm font-semibold leading-6 text-gray-800">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-gray-500 sm:text-sm">
                      {item.details}
                    </p>
                  </>
                )}
              />
            </section>

            {/* Guided PhDs */}
            <section id="guided-phds" className="scroll-mt-8">
              <SectionTitle icon={GraduationCap}>Guided PhDs</SectionTitle>

              <Timeline
                items={phds}
                renderItem={(item) => (
                  <>
                    <h3 className="text-sm font-semibold leading-6 text-gray-800">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-gray-500 sm:text-sm">
                      {item.student} - {item.id}
                    </p>
                    <p className="mt-1 text-xs text-[#287C9E]">
                      {item.date}
                    </p>
                  </>
                )}
              />
            </section>

            {/* Events Attended */}
            <section id="events-attended" className="scroll-mt-8">
              <SectionTitle icon={CalendarCheck}>Events Attended</SectionTitle>

              <Timeline
                items={eventsAttended}
                renderItem={(item) => (
                  <>
                    <h3 className="text-sm font-semibold text-gray-800">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      {item.date}
                    </p>
                  </>
                )}
              />
            </section>

            {/* Events Organized */}
            <section id="events-organized" className="scroll-mt-8">
              <SectionTitle icon={CalendarPlus}>Events Organized</SectionTitle>

              <p className="ml-2 text-sm text-gray-400">
                No records available.
              </p>
            </section>

          </main>
        </div>
      </div>
    </div>
    </>
  );
}
