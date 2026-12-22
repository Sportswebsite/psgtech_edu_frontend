
import React from "react";
import { motion } from "framer-motion";
import {
  Landmark,
  CalendarDays,
  MapPin,
  Building2,
  GraduationCap,
  Users,
  BookOpen,
  Microscope,
  Award,
  BriefcaseBusiness,
  Globe2,
  Network,
  FlaskConical,
  Cpu,
  Cog,
  Factory,
  Plane,
  ShieldCheck,
  Laptop,
  Handshake,
  Trophy,
  LibraryBig,
  ArrowUpRight,
  ChevronRight,
  Building,
  Lightbulb,
  ChartNoAxesCombined,
} from "lucide-react";

const AboutOverview = () => {
  const centres = [
    { name: "CAD/CAM/CIM Centre", icon: Cog },
    { name: "Virtual Reality Centre", icon: Globe2 },
    { name: "Virtual Instrumentation Centre", icon: Cpu },
    { name: "Educational Technology Centre", icon: Laptop },
    { name: "TIFAC - CORE", icon: Lightbulb },
    { name: "Rapid Prototyping and Manufacturing Centre", icon: Factory },
    { name: "Festo-PSG Centre", icon: FlaskConical },
    { name: "Metals Testing and Research Centre", icon: Microscope },
    { name: "Industry Institute Partnership Cell", icon: Handshake },
    { name: "CII - TDB TNET Centre", icon: Network },
  ];

  const industries = [
    { name: "Automotive", icon: Cog },
    { name: "Aerospace", icon: Plane },
    { name: "Defence", icon: ShieldCheck },
    { name: "Textile", icon: Building2 },
    { name: "Machine Tools", icon: Factory },
    { name: "Software Development", icon: Laptop },
    { name: "Consumer Durables", icon: BriefcaseBusiness },
  ];

  const leaders = [
    "Dr. G. R. Damodaran",
    "Dr. R. Subbayyan",
    "Dr. K. Venkataraman",
    "Dr. A. Shanmugasundaram",
    "Dr. S. Subramanyan",
    "Dr. P. Radhakrishnan",
    "Dr. S. Vijayarangan",
    "Dr. R. Rudramoorthy",
    "Dr. K. Prakasan",
  ];

  const trustees = [
    "Sri G. R. Govindarajulu",
    "Dr. G. R. Damodaran",
    "Sri G. Varadaraj",
    "Sri G. R. Karthikeyan",
    "Sri V. Rajan",
    "Sri G. Rangaswamy",
    "Sri L. Gopalakrishnan",
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0 },
  };

  const reveal = {
    initial: "hidden",
    whileInView: "visible",
    viewport: { once: true, amount: 0.15 },
    variants: fadeUp,
    transition: { duration: 0.6 },
  };

  return (
    <main className="overflow-hidden bg-white text-slate-800">

      {/* 01. INSTITUTIONAL INTRODUCTION */}
      <section className="relative bg-[#102F50] py-20 text-white lg:py-28">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border border-white/10" />
        <div className="absolute -right-8 -top-12 h-56 w-56 rounded-full border border-white/10" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">

          <motion.div {...reveal} className="lg:col-span-8">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-sky-300">
              About the Institution
            </span>

            <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              A Legacy of Excellence.
              <span className="mt-2 block text-sky-300">
                A Vision for the Future.
              </span>
            </h1>

            <p className="mt-7 max-w-3xl text-base leading-8 text-slate-200 sm:text-lg">
              PSG College of Technology is a Government-aided, autonomous
              institution affiliated to Anna University and ISO 9001:2015
              certified. Founded by PSG & Sons' Charities Trust (1926), the
              college was established in 1951. Its location alongside PSG
              Industrial Institute was envisioned to promote meaningful
              industry-institute interaction.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {["Government Aided", "Autonomous", "Anna University Affiliated", "ISO 9001:2015"].map((item) => (
                <span key={item} className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            {...reveal}
            className="relative flex min-h-[260px] items-center justify-center lg:col-span-4"
          >
            <div className="absolute h-64 w-64 rounded-full border border-sky-300/20" />
            <div className="absolute h-48 w-48 rounded-full border border-sky-300/30" />

            <div className="relative text-center">
              <span className="block text-sm font-medium uppercase tracking-[0.3em] text-sky-300">
                Established
              </span>
              <span className="mt-2 block text-7xl font-bold tracking-tighter sm:text-8xl">
                1951
              </span>
              <span className="mt-3 block text-sm text-slate-300">
                More than seven decades of excellence
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 02. CAMPUS AND LOCATION */}
      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">

          <motion.div {...reveal}>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Our Campus
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
              A Campus Designed for Learning and Growth
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600">
              PSG College of Technology is situated approximately 8 km from
              Coimbatore Railway Station and 5 km from the airport. The
              campus is spread over 45 acres of land, thoughtfully utilized
              for academic buildings, hostels, staff quarters, playgrounds
              and gardens.
            </p>

            <div className="mt-8 flex items-start gap-3">
              <div className="rounded-xl bg-blue-100 p-3 text-blue-800">
                <MapPin size={23} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">
                  Strategically Located
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Well connected to Coimbatore city, railway station and airport.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div {...reveal} className="relative">
            <div className="rounded-3xl bg-[#E6EEF7] p-5 sm:p-8">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 rounded-2xl bg-[#173E65] p-7 text-white">
                  <MapPin size={28} className="text-sky-300" />
                  <p className="mt-5 text-5xl font-bold">45</p>
                  <p className="mt-1 text-sm text-slate-200">
                    Acres of Campus
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-5">
                  <Building2 className="text-blue-700" size={25} />
                  <p className="mt-4 text-3xl font-bold text-slate-900">8 km</p>
                  <p className="mt-1 text-xs text-slate-500">
                    From Railway Station
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-5">
                  <Plane className="text-blue-700" size={25} />
                  <p className="mt-4 text-3xl font-bold text-slate-900">5 km</p>
                  <p className="mt-1 text-xs text-slate-500">
                    From Airport
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 03. LEADERSHIP AND LEGACY */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <motion.div {...reveal} className="mb-12 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Leadership & Legacy
            </span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              Guided by Vision. Driven by Excellence.
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Under the guidance of distinguished Managing Trustees and
              successive Principals, PSG College of Technology has been at
              the forefront of innovation in technical education.
            </p>
          </motion.div>

          <div className="grid gap-10 lg:grid-cols-2">

            <motion.div {...reveal} className="rounded-3xl bg-[#F0F5FA] p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <Landmark className="text-blue-800" size={27} />
                <h3 className="text-xl font-bold text-slate-900">
                  Managing Trustees
                </h3>
              </div>

              <div className="mt-7 space-y-4">
                {trustees.map((name, index) => (
                  <div key={name} className="flex items-center gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-blue-800">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-medium text-slate-700">
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div {...reveal} className="relative rounded-3xl border border-slate-200 p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <GraduationCap className="text-blue-800" size={27} />
                <h3 className="text-xl font-bold text-slate-900">
                  Principals Through the Years
                </h3>
              </div>

              <div className="relative mt-7 space-y-0">
                <div className="absolute bottom-4 left-[13px] top-4 w-px bg-blue-200" />

                {leaders.map((name, index) => (
                  <div key={name} className="relative flex items-center gap-4 py-2.5">
                    <span className="relative z-10 h-3 w-3 shrink-0 rounded-full border-2 border-blue-700 bg-white" />
                    <span className="text-sm text-slate-700">
                      {name}
                    </span>
                  </div>
                ))}

                <div className="mt-5 rounded-xl bg-[#173E65] p-5 text-white">
                  <span className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                    Present Principal (FAC)
                  </span>
                  <h4 className="mt-2 text-lg font-bold">
                    Dr. G. Thilagavathi
                  </h4>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 04. ACADEMIC EXCELLENCE */}
      <section className="bg-[#F3F7FB] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <motion.div {...reveal} className="mx-auto mb-14 max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Academic Excellence
            </span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              Learning Across Disciplines
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              The college offers diverse undergraduate and postgraduate
              programmes supported by experienced faculty, academic
              activities and interdisciplinary learning.
            </p>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-2">

            <motion.div {...reveal} className="relative overflow-hidden rounded-3xl bg-[#173E65] p-8 text-white sm:p-10">
              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/10" />
              <GraduationCap size={35} className="text-sky-300" />

              <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-sky-300">
                Undergraduate
              </p>
              <h3 className="mt-2 text-3xl font-bold">UG Programmes</h3>
              <p className="mt-5 text-6xl font-bold">21</p>
              <p className="mt-2 text-sm text-slate-200">
                BE / BTech / BSc programmes
              </p>

              <div className="mt-8 h-px bg-white/20" />
              <p className="mt-5 text-sm leading-7 text-slate-200">
                Building strong foundations in engineering, technology
                and undergraduate sciences.
              </p>
            </motion.div>

            <motion.div {...reveal} className="relative overflow-hidden rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200 sm:p-10">
              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-blue-100" />
              <BookOpen size={35} className="text-blue-800" />

              <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                Postgraduate
              </p>
              <h3 className="mt-2 text-3xl font-bold text-slate-900">
                PG Programmes
              </h3>
              <p className="mt-5 text-6xl font-bold text-blue-800">24</p>
              <p className="mt-2 text-sm text-slate-500">
                ME / MTech / MSc / MBA / MCA
              </p>

              <div className="mt-8 h-px bg-slate-200" />
              <p className="mt-5 text-sm leading-7 text-slate-600">
                Advancing specialized knowledge, professional expertise
                and research-oriented learning.
              </p>
            </motion.div>

          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {[
              {
                value: "8,518",
                label: "Student Strength",
                icon: Users,
              },
              {
                value: "15",
                label: "Engineering & Technology Departments",
                icon: Building2,
              },
              {
                value: "18",
                label: "Programmes Accredited in 1997",
                icon: Award,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-4 rounded-2xl bg-white p-6 ring-1 ring-slate-200">
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-800">
                    <Icon size={25} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-900">{item.value}</p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">{item.label}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mx-auto mt-8 max-w-4xl text-center text-sm leading-7 text-slate-500">
            The departments benefit from visiting faculty from renowned
            institutions and industries. Academic conferences, seminars,
            workshops and short-term programmes facilitate the exchange
            of knowledge and research findings.
          </p>
        </div>
      </section>

      {/* 05. RESEARCH AND INNOVATION */}
      <section className="relative overflow-hidden bg-white py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">

          <motion.div {...reveal} className="lg:col-span-5">
            <div className="inline-flex rounded-2xl bg-blue-50 p-4 text-blue-800">
              <Microscope size={35} />
            </div>

            <span className="mt-7 block text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Research & Development
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
              Creating Knowledge.
              <span className="block text-blue-800">
                Inspiring Innovation.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              More than 505 research scholars are pursuing programmes
              leading to PhD, MS and MTech degrees. The college is also
              a recognized QIP centre for postgraduate and PhD programmes.
            </p>
          </motion.div>

          <motion.div {...reveal} className="lg:col-span-7">
            <div className="rounded-3xl bg-[#102F50] p-8 text-white sm:p-10">
              <div className="flex flex-wrap items-end justify-between gap-5">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
                    Research Community
                  </span>
                  <p className="mt-4 text-6xl font-bold">505+</p>
                  <p className="mt-2 text-sm text-slate-300">
                    Research Scholars
                  </p>
                </div>
                <Microscope size={85} strokeWidth={1} className="text-sky-300/70" />
              </div>

              <div className="mt-9 grid grid-cols-3 gap-3">
                {["PhD", "MS", "MTech"].map((degree) => (
                  <div key={degree} className="rounded-xl border border-white/15 bg-white/10 p-4 text-center">
                    <p className="font-bold">{degree}</p>
                    <p className="mt-1 text-xs text-slate-300">Research</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 06. ALUMNI */}
      <section className="bg-[#F1F5F9] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <motion.div {...reveal} className="grid items-center gap-10 lg:grid-cols-12">

            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                Our Alumni
              </span>

              <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
                A Legacy That Extends Beyond the Campus
              </h2>

              <p className="mt-6 leading-8 text-slate-600">
                PSG College of Technology takes immense pride in its alumni,
                many of whom have emerged as successful entrepreneurs,
                senior executives and leaders in industries in India and
                abroad. Several alumni have served as Chief Executives,
                Managing Directors and Vice Chancellors, while others have
                established educational institutions.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {["Entrepreneurs", "Industry Leaders", "Academic Leaders", "Global Professionals"].map((item) => (
                  <span key={item} className="rounded-lg border border-blue-200 bg-white px-4 py-2 text-xs font-semibold text-blue-800">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative lg:col-span-5">
              <div className="rounded-3xl bg-[#173E65] p-9 text-white">
                <Trophy size={38} className="text-sky-300" />
                <h3 className="mt-7 text-2xl font-bold">
                  Alumni Excellence
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-200">
                  Inspiring generations through leadership, entrepreneurship,
                  professional achievements and contributions to society.
                </p>
                <div className="mt-7 h-px bg-white/20" />
                <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-sky-300">
                  Pride of PSG Tech
                </p>
              </div>
            </div>

          </motion.div>
        </div>
      </section>

      {/* 07. ADVANCED CENTRES */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <motion.div {...reveal} className="mb-12 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Centres of Excellence
            </span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              Advanced Facilities. Transformative Ideas.
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Several advanced centres have been established with financial
              support from government ministries, research agencies and
              international funding organizations.
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {centres.map((centre, index) => {
              const Icon = centre.icon;
              return (
                <motion.div
                  key={centre.name}
                  {...reveal}
                  transition={{ duration: 0.5, delay: index * 0.04 }}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-800 transition-colors group-hover:bg-blue-800 group-hover:text-white">
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-5 text-sm font-semibold leading-6 text-slate-800">
                    {centre.name}
                  </h3>
                  <span className="mt-4 block text-xs font-semibold text-blue-700">
                    Centre {String(index + 1).padStart(2, "0")}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 08. INDUSTRY AND GLOBAL COLLABORATION */}
      <section className="bg-[#102F50] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <motion.div {...reveal} className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">
                Global Connections
              </span>
              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                Connecting Academia with Industry and Research
              </h2>
              <p className="mt-6 leading-8 text-slate-300">
                The college maintains close interaction with R&D institutions
                and higher learning institutions in India and abroad through
                institutional networks and collaborative research programmes.
              </p>
              <p className="mt-5 leading-8 text-slate-300">
                Its programmes are recognized nationally and internationally,
                supported by collaborations across diverse industrial sectors.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {industries.map((industry) => {
                  const Icon = industry.icon;
                  return (
                    <div key={industry.name} className="rounded-2xl border border-white/10 bg-white/[0.07] p-5 transition-colors hover:bg-white/[0.13]">
                      <Icon size={27} className="text-sky-300" />
                      <h3 className="mt-5 text-sm font-semibold">
                        {industry.name}
                      </h3>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 09. AUTONOMOUS STATUS */}
      <section className="bg-[#F4F7FA] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <motion.div {...reveal} className="grid items-center gap-12 lg:grid-cols-12">

            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                Academic Autonomy
              </span>
              <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                Empowered to Shape the Future of Education
              </h2>
              <p className="mt-6 leading-8 text-slate-600">
                PSG College of Technology was conferred autonomous status
                by the University of Madras in the academic year 1978–79.
                This status was subsequently continued by Bharathiar
                University and Anna University.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200 sm:p-9">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-blue-100 p-3 text-blue-800">
                    <Landmark size={30} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
                      Since Academic Year
                    </p>
                    <h3 className="mt-1 text-3xl font-bold text-slate-900">
                      1978–79
                    </h3>
                  </div>
                </div>

                <div className="my-8 h-px bg-slate-200" />

                <div className="grid gap-5 sm:grid-cols-2">
                  {[
                    "Frame its own curricula",
                    "Update academic syllabi",
                    "Introduce new courses",
                    "Administer its own evaluation system",
                  ].map((item, index) => (
                    <div key={item} className="flex items-start gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-800">
                        <ChevronRight size={17} />
                      </span>
                      <p className="text-sm font-medium leading-6 text-slate-700">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      </section>

      {/* 10. MOU AND PARTNERSHIPS */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <motion.div
            {...reveal}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#153B61] to-[#245C8C] p-8 text-white sm:p-12 lg:p-16"
          >
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
            <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full border border-white/10" />

            <div className="relative grid items-center gap-10 lg:grid-cols-12">

              <div className="lg:col-span-8">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">
                  Partnerships & Collaboration
                </span>

                <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                  Building Strong Partnerships for Tomorrow
                </h2>

                <p className="mt-6 max-w-3xl leading-8 text-slate-200">
                  The college has signed Memoranda of Understanding (MoUs)
                  with research organizations and industries to promote
                  closer interaction in technology development, student
                  training, curriculum updating and the development of
                  state-of-the-art centres.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {[
                    "Technology Development",
                    "Student Training",
                    "Curriculum Enhancement",
                    "Research Centres",
                  ].map((item) => (
                    <span key={item} className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex justify-center lg:col-span-4">
                <div className="flex h-40 w-40 items-center justify-center rounded-full border border-white/20 bg-white/10">
                  <Handshake size={75} strokeWidth={1.1} className="text-sky-200" />
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </section>

    </main>
  );
};

export default AboutOverview;
