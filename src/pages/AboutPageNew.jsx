
import React from "react";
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
  Network,
  BriefcaseBusiness,
  Globe2,
  Lightbulb,
  FlaskConical,
  Cpu,
  Factory,
  Plane,
  TrainFront,
  Trophy,
  Handshake,
  ArrowUpRight,
  ShieldCheck,
  History,
  LibraryBig,
  Target,
} from "lucide-react";

const AboutProfile = () => {
  const leaders = [
    "Sri G R Govindarajulu",
    "Dr G R Damodaran",
    "Sri G Varadaraj",
    "Sri G R Karthikeyan",
    "Sri V. Rajan",
    "Sri G. Rangaswamy",
    "Sri L Gopalakrishnan",
  ];

  const principals = [
    "Dr G R Damodaran",
    "Dr R Subbayyan",
    "Dr K Venkataraman",
    "Dr A Shanmugasundaram",
    "Dr S Subramanyan",
    "Dr P Radhakrishnan",
    "Dr S Vijayarangan",
    "Dr R Rudramoorthy",
    "Dr K Prakasan",
  ];

  const centres = [
    "CAD / CAM / CIM Centre",
    "Virtual Reality Centre",
    "Virtual Instrumentation Centre",
    "Educational Technology Centre",
    "Centre for Non-Formal and Continuing Education",
    "PROJECT IMPACT Centre",
    "UNDP Jute Project Centre",
    "TIFAC - CORE",
    "Rapid Prototyping and Manufacturing Centre",
    "Festo-PSG Centre for Pneumatic and Control Engineering",
    "Metals Testing and Research Centre",
    "Industry Institute Partnership Cell",
    "CII - TDB TNET Centre",
  ];

  const industries = [
    { name: "Automotive", icon: Factory },
    { name: "Aerospace", icon: Plane },
    { name: "Defence", icon: ShieldCheck },
    { name: "Textile", icon: Network },
    { name: "Machine Tools", icon: Cpu },
    { name: "Software Development", icon: BriefcaseBusiness },
    { name: "Consumer Durables", icon: Building2 },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">

      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        {/* 01. INSTITUTIONAL INTRODUCTION */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">

          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-blue-700" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-blue-700">
                About the Institution
              </span>
            </div>

            <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              A Legacy of Excellence,
              <span className="block text-blue-800">
                A Vision for the Future
              </span>
            </h2>

            <p className="mt-7 text-base leading-8 text-slate-600">
              PSG College of Technology is a Government-aided, autonomous
              institution affiliated to Anna University and ISO 9001:2015
              certified. One of the foremost institutions founded by the
              PSG & Sons' Charities Trust in 1926, the college was established
              in 1951. The founders wisely chose to locate it on the same
              campus as PSG Industrial Institute to encourage effective
              industry-institute interaction.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "Government Aided",
                "Autonomous",
                "Anna University Affiliated",
                "ISO 9001:2015",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-800"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl bg-[#12365A] p-8 text-white sm:p-10">
              <div className="mb-8 flex items-center justify-between">
                <div className="rounded-xl bg-white/10 p-3">
                  <Landmark size={30} />
                </div>
                <span className="text-xs font-semibold uppercase tracking-widest text-blue-200">
                  Our Foundation
                </span>
              </div>

              <div className="border-b border-white/15 pb-7">
                <p className="text-sm text-blue-200">Established in</p>
                <h3 className="mt-1 text-6xl font-bold tracking-tight">
                  1951
                </h3>
                <p className="mt-3 text-sm leading-6 text-blue-100">
                  A journey of academic excellence and technological
                  advancement.
                </p>
              </div>

              <div className="mt-7">
                <p className="text-xs font-semibold uppercase tracking-widest text-blue-200">
                  Founded by
                </p>
                <h4 className="mt-2 text-xl font-semibold">
                  PSG & Sons' Charities Trust
                </h4>
                <p className="mt-1 text-sm text-blue-200">
                  Established in 1926
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-xl sm:block">
              <CalendarDays className="mb-2 text-blue-700" size={25} />
              <p className="text-2xl font-bold text-slate-900">75+</p>
              <p className="text-xs text-slate-500">Years of Excellence</p>
            </div>
          </div>
        </div>

        {/* 02. CAMPUS AND LOCATION */}
        <div className="mt-24 grid overflow-hidden rounded-3xl bg-slate-50 lg:grid-cols-2">

          <div className="relative min-h-[300px] overflow-hidden bg-slate-200">
            <img
              src="/assets/About3.jpg"
              alt="PSG College of Technology campus"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102E50]/70 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 text-white">
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-100">
                Our Campus
              </span>
              <h3 className="mt-2 text-3xl font-bold">
                A Campus for Excellence
              </h3>
            </div>
          </div>

          <div className="flex flex-col justify-center p-8 sm:p-12">
            <div className="mb-5 flex items-center gap-3">
              <MapPin className="text-blue-700" size={25} />
              <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
                Location & Infrastructure
              </span>
            </div>

            <h3 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              A Well-connected Learning Environment
            </h3>

            <p className="mt-5 text-sm leading-7 text-slate-600">
              PSG College of Technology is situated approximately 8 km from
              Coimbatore Railway Station and 5 km from the airport. The
              campus is spread over 45 acres, accommodating the college,
              hostels, staff quarters, playgrounds and gardens.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <TrainFront className="mb-3 text-blue-700" size={25} />
                <p className="text-2xl font-bold text-slate-900">8 km</p>
                <p className="mt-1 text-xs text-slate-500">
                  From Railway Station
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <Plane className="mb-3 text-blue-700" size={25} />
                <p className="text-2xl font-bold text-slate-900">5 km</p>
                <p className="mt-1 text-xs text-slate-500">
                  From Airport
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-xl bg-blue-50 p-4">
              <Building2 className="shrink-0 text-blue-800" size={25} />
              <div>
                <p className="font-bold text-blue-900">45 Acres</p>
                <p className="text-xs text-slate-600">
                  Spacious and integrated campus
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 03. LEADERSHIP AND LEGACY */}
        <div className="mt-24">

          <div className="mb-10 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Leadership & Legacy
            </span>
            <h3 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              Guided by Vision. Driven by Excellence.
            </h3>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              The institution has progressed through the vision and
              commitment of distinguished Managing Trustees and successive
              Principals, shaping its growth into a renowned technological
              institution.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">

            <div className="rounded-2xl border border-slate-200 p-7 sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-800">
                  <Landmark size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">
                    Managing Trustees
                  </h4>
                  <p className="text-xs text-slate-500">
                    Institutional leadership
                  </p>
                </div>
              </div>

              <div className="relative ml-2 border-l-2 border-blue-100 pl-6">
                {leaders.map((leader, index) => (
                  <div key={leader} className="relative pb-5 last:pb-0">
                    <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-[3px] border-blue-700 bg-white" />
                    <p className="text-sm font-medium text-slate-700">
                      {leader}
                    </p>
                    {index === leaders.length - 1 && (
                      <span className="mt-1 inline-block text-xs font-semibold text-blue-700">
                        Present Managing Trustee
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#12365A] p-7 text-white sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-white/10 p-3">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h4 className="font-bold">Principals of the Institution</h4>
                  <p className="text-xs text-blue-200">
                    A legacy of academic leadership
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-5 gap-y-4">
                {principals.map((principal, index) => (
                  <div key={principal} className="flex gap-2 text-sm">
                    <span className="text-blue-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-blue-50">{principal}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-t border-white/15 pt-6">
                <p className="text-xs uppercase tracking-widest text-blue-200">
                  Present Principal (FAC)
                </p>
                <h4 className="mt-2 text-xl font-bold">
                  Dr. G. Thilagavathi
                </h4>
              </div>
            </div>
          </div>
        </div>

        {/* 04. ACADEMIC EXCELLENCE */}
        <div className="mt-24 overflow-hidden rounded-3xl border border-blue-100 bg-[#F3F7FC] p-7 sm:p-10 lg:p-12">

          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">

            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                Academic Excellence
              </span>

              <h3 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                Inspiring Learning Across Disciplines
              </h3>

              <p className="mt-5 text-sm leading-7 text-slate-600">
                The college has 15 engineering and technology departments,
                along with computer applications, management sciences, basic
                sciences and humanities departments. Its academic environment
                is enriched by visiting faculty, conferences, seminars,
                workshops and short-term programmes.
              </p>

              <div className="mt-7 flex items-center gap-3">
                <div className="rounded-xl bg-white p-3 text-blue-800 shadow-sm">
                  <Users size={24} />
                </div>
                <div>
                  <p className="text-xl font-bold text-slate-900">8,518</p>
                  <p className="text-xs text-slate-500">Student strength</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">

              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <GraduationCap className="mb-5 text-blue-700" size={30} />
                <p className="text-4xl font-bold text-blue-800">21</p>
                <h4 className="mt-2 font-bold text-slate-900">
                  Undergraduate
                </h4>
                <p className="mt-2 text-xs leading-5 text-slate-500">
                  BE / BTech / BSc programmes
                </p>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <BookOpen className="mb-5 text-indigo-700" size={30} />
                <p className="text-4xl font-bold text-indigo-800">24</p>
                <h4 className="mt-2 font-bold text-slate-900">
                  Postgraduate
                </h4>
                <p className="mt-2 text-xs leading-5 text-slate-500">
                  ME / MTech / MSc / MBA / MCA
                </p>
              </div>

              <div className="col-span-2 rounded-2xl bg-[#12365A] p-6 text-white">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-blue-200">
                      Visiting Faculty
                    </p>
                    <p className="mt-2 text-3xl font-bold">15+</p>
                    <p className="mt-1 text-xs text-blue-100">
                      Experts from renowned institutions and industries
                    </p>
                  </div>
                  <Users size={38} className="text-blue-200" />
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* 05. RESEARCH AND INNOVATION */}
        <div className="mt-24 grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">

          <div className="rounded-3xl bg-[#102E50] p-8 text-white sm:p-10">
            <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
              <Microscope size={30} />
            </div>

            <p className="text-xs font-semibold uppercase tracking-widest text-blue-200">
              Research & Development
            </p>

            <h3 className="mt-4 text-5xl font-bold">505+</h3>
            <p className="mt-2 text-lg font-semibold">
              Research Scholars
            </p>

            <p className="mt-5 text-sm leading-7 text-blue-100">
              Pursuing research programmes leading to PhD, MS and MTech
              degrees.
            </p>

            <div className="mt-8 border-t border-white/15 pt-6">
              <div className="flex items-center gap-3">
                <Award className="text-blue-200" size={26} />
                <div>
                  <p className="font-semibold">Recognized QIP Centre</p>
                  <p className="mt-1 text-xs text-blue-200">
                    Postgraduate and PhD programmes
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Advancing Knowledge
            </span>
            <h3 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              Research that Creates Impact
            </h3>
            <p className="mt-5 text-sm leading-7 text-slate-600">
              More than 505 research scholars are pursuing research
              programmes leading to PhD, MS and MTech degrees. The college
              is a recognized QIP centre for postgraduate and PhD programmes.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="flex gap-3 rounded-xl border border-slate-200 p-4">
                <FlaskConical className="shrink-0 text-blue-700" size={25} />
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Advanced Research
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Research-driven academic environment
                  </p>
                </div>
              </div>

              <div className="flex gap-3 rounded-xl border border-slate-200 p-4">
                <Lightbulb className="shrink-0 text-blue-700" size={25} />
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Innovation
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Technology development and innovation
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 06. ALUMNI */}
        <div className="relative mt-24 overflow-hidden rounded-3xl bg-[#EEF4FA] p-8 sm:p-12">

          <div className="absolute -right-10 -top-10 opacity-[0.06]">
            <Trophy size={220} />
          </div>

          <div className="relative grid items-center gap-8 lg:grid-cols-[0.65fr_1.35fr]">
            <div>
              <div className="mb-5 inline-flex rounded-2xl bg-white p-4 text-blue-800 shadow-sm">
                <Trophy size={32} />
              </div>
              <span className="block text-xs font-bold uppercase tracking-widest text-blue-700">
                Our Pride
              </span>
              <h3 className="mt-3 text-3xl font-bold text-slate-900">
                A Distinguished Alumni Network
              </h3>
            </div>

            <div>
              <p className="text-base leading-8 text-slate-600">
                The college takes immense pride in its alumni, many of whom
                have become entrepreneurs, senior executives, Chief
                Executives and Managing Directors in industries in India
                and abroad. Several alumni have also served as Vice
                Chancellors of reputed universities and established
                educational institutions.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {[
                  "Entrepreneurs",
                  "Industry Leaders",
                  "Academic Leaders",
                ].map((item) => (
                  <div
                    key={item}
                    className="border-l-2 border-blue-700 pl-3"
                  >
                    <p className="text-sm font-bold text-slate-800">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 07. CENTRES OF EXCELLENCE */}
        <div className="mt-24">

          <div className="mb-10 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Infrastructure & Innovation
            </span>
            <h3 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              Centres of Excellence
            </h3>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Several advanced centres have been established with financial
              support from the Ministry of Human Resources Development,
              DST and other agencies, strengthening research and
              technological capabilities.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {centres.map((centre, index) => (
              <div
                key={centre}
                className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:border-blue-200 hover:bg-blue-50/50 hover:shadow-md"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-800 transition-colors group-hover:bg-blue-800 group-hover:text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-sm font-semibold leading-6 text-slate-700">
                  {centre}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 08. INDUSTRY COLLABORATION */}
        <div className="mt-24 rounded-3xl bg-slate-50 p-8 sm:p-12">

          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">

            <div>
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-800">
                <Globe2 size={29} />
              </div>

              <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
                Global Recognition
              </span>

              <h3 className="mt-4 text-3xl font-bold leading-tight text-slate-900">
                Connecting Knowledge with Industry
              </h3>

              <p className="mt-5 text-sm leading-7 text-slate-600">
                The programmes of the college are recognized across India
                and abroad. The institution maintains close relationships
                with R&D institutions and higher education institutions
                through academic networks and collaborative research
                programmes.
              </p>
            </div>

            <div>
              <h4 className="mb-5 text-sm font-bold uppercase tracking-widest text-slate-500">
                Key Industry Sectors
              </h4>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {industries.map((industry) => {
                  const Icon = industry.icon;

                  return (
                    <div
                      key={industry.name}
                      className="rounded-xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-1 hover:shadow-md"
                    >
                      <Icon className="mb-4 text-blue-800" size={26} />
                      <p className="text-sm font-bold text-slate-800">
                        {industry.name}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>

        {/* 09. AUTONOMOUS STATUS */}
        <div className="mt-24 grid items-center gap-8 rounded-3xl border border-blue-100 bg-white p-8 shadow-sm sm:p-12 lg:grid-cols-[0.65fr_1.35fr]">

          <div className="relative">
            <div className="flex h-48 w-48 flex-col items-center justify-center rounded-full border-[10px] border-blue-50 bg-[#12365A] text-white">
              <History size={30} className="mb-2 text-blue-200" />
              <span className="text-4xl font-bold">1978</span>
              <span className="mt-1 text-xs text-blue-200">
                1978–79
              </span>
            </div>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
              A Significant Milestone
            </span>

            <h3 className="mt-3 text-3xl font-bold text-slate-900">
              The Journey of Autonomy
            </h3>

            <p className="mt-5 text-sm leading-7 text-slate-600">
              The college was conferred autonomous status by the University
              of Madras in the academic year 1978–79. This status was
              continued by Bharathiar University and subsequently by Anna
              University.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="flex gap-3 rounded-xl bg-blue-50 p-4">
                <BookOpen className="shrink-0 text-blue-800" size={24} />
                <p className="text-sm font-medium text-slate-700">
                  Freedom to frame curricula and update syllabi
                </p>
              </div>

              <div className="flex gap-3 rounded-xl bg-blue-50 p-4">
                <Target className="shrink-0 text-blue-800" size={24} />
                <p className="text-sm font-medium text-slate-700">
                  Authority to administer its own evaluation system
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 10. MOUs AND PARTNERSHIPS */}
        <div className="relative mt-24 overflow-hidden rounded-3xl bg-[#12365A] p-8 text-white sm:p-12">

          <div className="absolute -right-12 -top-12 opacity-[0.07]">
            <Handshake size={260} />
          </div>

          <div className="relative max-w-3xl">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
              <Handshake size={30} />
            </div>

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
              Building Strong Partnerships
            </span>

            <h3 className="mt-4 text-3xl font-bold sm:text-4xl">
              Collaboration for a Better Tomorrow
            </h3>

            <p className="mt-5 text-sm leading-8 text-blue-100">
              The college has signed Memoranda of Understanding (MoUs)
              with research organizations and industries to promote closer
              interaction with other institutions in technology development,
              student training, curriculum updating and the development of
              state-of-the-art centres.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "Technology Development",
                "Student Training",
                "Curriculum Development",
                "Research Collaboration",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutProfile;
