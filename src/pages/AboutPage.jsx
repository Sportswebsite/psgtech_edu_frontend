import React, { useEffect, useRef, useState } from "react";
import {
  Landmark,
  GraduationCap,
  Users,
  BookOpen,
  Award,
  UserRoundCheck,
  Presentation,
  CalendarDays,
  Building2,
  ArrowUpRight,
  MapPin ,
   ShieldCheck,
  TrainFront,
  Plane
 
} from "lucide-react";
import Header from "../components/Header.jsx";

const stats = [
  {
    value: 8518,
    suffix: "+",
    label: "Student Strength",
    icon: Users,
    description: "Students pursuing their academic goals",
  },
  {
    value: 15,
    suffix: "",
    label: "Engineering & Technology Departments",
    icon: Building2,
    description: "Along with other academic departments",
  },
  {
    value: 21,
    suffix: "",
    label: "Undergraduate Programmes",
    icon: GraduationCap,
    description: "BE, BTech and BSc programmes",
  },
  {
    value: 24,
    suffix: "",
    label: "Postgraduate Programmes",
    icon: BookOpen,
    description: "ME, MTech, MSc, MBA and MCA programmes",
  },
  {
    value: 18,
    suffix: "",
    label: "Accredited Programmes",
    icon: Award,
    description: "Accredited by NBA in 1997",
  },
  {
    value: 15,
    suffix: "+",
    label: "Visiting Faculty",
    icon: UserRoundCheck,
    description: "Experts from institutions and industries",
  },
  {
    value: 5,
    suffix: "",
    label: "Short-term Programmes",
    icon: CalendarDays,
    description: "Conducted annually for faculty from other colleges",
  },
];

const statThemes = [
  { icon: "bg-blue-50 text-blue-700 group-hover:bg-blue-700", value: "text-blue-800", accent: "bg-blue-500" },
  { icon: "bg-violet-50 text-violet-700 group-hover:bg-violet-700", value: "text-violet-800", accent: "bg-violet-500" },
  { icon: "bg-emerald-50 text-emerald-700 group-hover:bg-emerald-700", value: "text-emerald-800", accent: "bg-emerald-500" },
  { icon: "bg-amber-50 text-amber-700 group-hover:bg-amber-600", value: "text-amber-800", accent: "bg-amber-500" },
  { icon: "bg-cyan-50 text-cyan-700 group-hover:bg-cyan-700", value: "text-cyan-800", accent: "bg-cyan-500" },
  { icon: "bg-rose-50 text-rose-700 group-hover:bg-rose-700", value: "text-rose-800", accent: "bg-rose-500" },
];

function CountUp({ target, suffix = "", duration = 1800 }) {
  const [count, setCount] = useState(0);
  const numberRef = useRef(null);

  useEffect(() => {
    const element = numberRef.current;
    if (!element) return;

    let frame;
    let started = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;

        started = true;
        observer.disconnect();

        const startTime = performance.now();

        const animate = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);

          // Smooth ease-out animation
          const eased = 1 - Math.pow(1 - progress, 4);

          setCount(Math.floor(eased * target));

          if (progress < 1) {
            frame = requestAnimationFrame(animate);
          } else {
            setCount(target);
          }
        };

        frame = requestAnimationFrame(animate);
      },
      { threshold: 0.3 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, duration]);

  return (
    <span ref={numberRef} className="tabular-nums">
      {count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

const AboutPage = () => {
  const aboutParagraphs = [
    "PSG College of Technology, is a Govt. Aided, Autonomous, Affiliated to Anna University and ISO 9001:2015 certified Institution. This is one of the foremost institutions founded by the PSG & Sons' Charities Trust (1926). The College was established in the year 1951 and the Founders wisely decided to locate it in the same campus as the PSG Industrial Institute for effective industry-institute interaction.",

    "The PSG College of Technology is situated at about 8 km from Coimbatore Railway Station and 5 km from Airport. The campus is spread over 45 acres of land, economically utilized for the College, Hostels, Staff Quarters, Play Fields and Gardens.",

    "PSG College of Technology, under the guidance of illustrious Managing Trustees Sri G R Govindarajulu, Dr G R Damodaran, Sri G Varadaraj, Sri G R Karthikeyan, Sri V. Rajan, Sri G.Rangaswamy and presently under Sri L Gopalakrishnan, all with foresight and far reaching vision, has been in the forefront of innovation in technical education. The founder Principal Dr G R Damodaran was instrumental in the planned growth of the institution from the humble beginnings in 1951 to the present status of a world-renowned technological institution. Dr G R Damodaran was succeeded by Dr R Subbayyan, Dr K Venkataraman, Dr A Shanmugasundaram, Dr S Subramanyan, Dr P Radhakrishnan, Dr S Vijayarangan, Dr R Rudramoorthy and Dr K Prakasan as Principal's. Presently Dr. G. Thilagavathi is Principal (FAC).",

    "The College today has a student strength of about 8518 with 15 engineering and technology departments besides the computer applications, management sciences, basic sciences and humanities departments. The college offers 21 Undergraduate programmes including BE/BTech/BSc and 24 Postgraduate programmes including ME/MTech/MSc (5 year Integrated)/MSc (2 year)/MBA/MCA. Among the various Undergraduate and Postgraduate programmes offered by the college, as many as 18 programmes were accredited in the year 1997 itself by the National Board of Accreditation of AICTE. The departments are greatly benefited by the expertise of more than 15 visiting faculty from renowned institutions and industries. Each department conducts annually at least one National / International Conference / Seminar / Workshop for effective dissemination of state-of-art technologies and research findings for the benefit of teaching faculty and industries. On an average every year, five short term programmes on current topics of interest are conducted for the teaching faculty from other colleges with funding from AICTE / ISTE and other agencies.",

    "More than 505 research scholars are pursuing research programmes leading to Ph D / MS / M Tech degrees and the college is a recognized QIP centre for Postgraduate and Ph D programmes.",

    "The college is extremely proud of its alumni, a considerable number of them being entrepreneurs or senior executives in industries both within India and abroad. Some of them are holding prestigious positions like Chief Executive and Managing Director and also as Chairmen of various disciplines in universities abroad. A good number of our alumni occupied the position of Vice Chancellor in various reputed universities in India. A few educational institutions have also been established by our alumni.",

    "Several advanced centres are set up with financial support from the Ministry of Human Resources Development, DST and other agencies. These include: the CAD/CAM/CIM Centre, Virtual Reality Centre, Virtual Instrumentation Centre, Educational Technology Centre, Centre for Non-Formal and Continuing Education, PROJECT IMPACT Centre (a project funded by the World Bank, Swiss Development Corporation and the Government of India), UNDP Jute Project Centre, TIFAC - CORE, Rapid Prototyping and Manufacturing Centre, Festo-PSG Centre for Pneumatic and Control Engineering, Metals Testing and Research Centre, Industry Institute Partnership Cell and CII - TDB TNET Centre.",

    "The programmes of the college are recognized all over India and abroad. The college maintains close interaction with several R&D Institutions and institutions of higher learning in India and abroad, through institutional network programmes and collaborative research programmes. It also has close collaborative links with industries in the fields of Automotive, Aerospace, Defence, Textile, Machine Tools, Software Development and Consumer durables.",

    "The college has been the recipient of several prestigious projects and International funding support. The college was conferred the AUTONOMOUS STATUS by the University of Madras in the academic year 1978-79, which is continued by the Bharathiar University and subsequently by Anna University. This enables the college to frame its own curricula, update syllabi and introduce new courses as and when needed. The college is empowered to administer its own evaluation system.",

    "The college has signed MoU with research organizations and industries in order to promote closer interaction with other institutions in the areas of technology development, training of students, curriculum updating and development of state-of-art centres."
  ];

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


  const vision =
    "PSG College of Technology aspires to be recognised as one of the leaders in engineering education, research and application of knowledge to benefit society.";

  const mission = `Our mission as an institution is to:

Provide world-class Engineering Education, foster Research and Development, evolve Innovative applications of Technology, encourage Entrepreneurship, ultimately mould young men and women capable of assuming Leadership of the society for the betterment of the country.`;

  return (
    <div className="min-h-screen bg-[#F5F8FC]">
      <Header />

      {/* ABOUT CONTENT */}

{/* <section className="relative overflow-hidden bg-gradient-to-r from-[#0B3765] via-[#164D7A] to-[#287C9E] px-5 py-10 md:px-10 md:py-12">


  <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border-[35px] border-white/[0.06]" />
  <div className="pointer-events-none absolute -bottom-28 left-[35%] h-56 w-56 rounded-full border-[30px] border-white/[0.05]" />

  <div className="relative mx-auto max-w-7xl">

    <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">


      <div>
        <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
          <span className="h-[2px] w-7 bg-blue-200" />
          Discover PSG Tech
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
          About the College
        </h1>

        <p className="mt-4 max-w-3xl text-sm leading-7 text-blue-100 md:text-base">
          Established in 1951 by PSG & Sons' Charities Trust, PSG College
          of Technology is a Government-aided, Autonomous Institution
          affiliated to Anna University, committed to excellence in
          engineering education, research and innovation.
        </p>
      </div>


      <div className="grid grid-cols-3 gap-2 sm:gap-3 md:w-[340px]">

        {[
          { value: "1951", label: "Established" },
          { value: "45", label: "Acres Campus" },
          { value: "ISO", label: "9001:2015" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-white/15 bg-white/10 px-2 py-4 text-center backdrop-blur-sm sm:px-4"
          >
            <p className="text-xl font-extrabold text-white md:text-2xl">
              {item.value}
            </p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-blue-100 sm:text-xs">
              {item.label}
            </p>
          </div>
        ))}

      </div>

    </div>
  </div>
</section> */}

{/* <section className="bg-white px-5 py-10 md:px-10 md:py-14">
  <div className="mx-auto max-w-7xl">

    <div className="grid gap-8 md:grid-cols-2 md:gap-12">

      <div>
        <h2 className="text-xl font-bold text-[#123B70]">
          Our Heritage
        </h2>
        <p className="mt-4 text-sm leading-8 text-slate-600 md:text-base">
          Founded by PSG & Sons' Charities Trust in 1926, the College
          was established in 1951. Located alongside PSG Industrial
          Institute, the institution has a strong foundation in
          industry-institute interaction and technical education.
        </p>
      </div>

      <div className="border-t border-slate-200 pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0">
        <h2 className="text-xl font-bold text-[#123B70]">
          Our Campus
        </h2>
        <p className="mt-4 text-sm leading-8 text-slate-600 md:text-base">
          Spread across 45 acres in Coimbatore, the campus provides
          facilities for academic activities, hostels, staff quarters,
          playgrounds and gardens. It is situated approximately 8 km
          from the railway station and 5 km from the airport.
        </p>
      </div>

    </div>
  </div>
</section> */}

<section className="relative isolate overflow-hidden bg-gradient-to-br from-[#F3F8FF] via-[#FBFAFF] to-[#EFFCF8] px-5 py-12 md:px-8 md:py-16">

  {/* Background decoration */}
  <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-blue-200/35 blur-3xl" />
  <div className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-violet-200/30 blur-3xl" />
  <div className="pointer-events-none absolute left-1/3 top-1/2 h-56 w-56 rounded-full bg-emerald-100/35 blur-3xl" />
  
  <div className="relative mx-auto max-w-7xl">


    {/* <div className="mb-8 text-center">
      <div className="mb-3 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-violet-700">
        <span className="h-px w-8 bg-gradient-to-r from-blue-600 to-violet-600" />
        Our Institution
        <span className="h-px w-8 bg-gradient-to-r from-violet-600 to-emerald-500" />
      </div>
      <h2 className="text-3xl font-extrabold tracking-tight text-[#123B70] sm:text-4xl md:text-5xl">
        About the{" "}
        <span className="bg-gradient-to-r from-blue-700 via-violet-700 to-emerald-700 bg-clip-text text-transparent">
          College
        </span>
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 md:text-base">
        A legacy of technical education, academic excellence and industry collaboration since 1951.
      </p>
    </div> */}

    <div className="mt-12 mb-9 flex flex-col items-center text-center">
            <div className="mb-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#287C9E]">
              <span className="h-[2px] w-9 rounded-full bg-[#287C9E]"></span>
               Our Institution
              <span className="h-[2px] w-9 rounded-full bg-[#287C9E]"></span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-[#123B70] sm:text-4xl">
              About  {" "}
              <span className="text-[#2563EB]">
                the College
              </span>
            </h2>
          </div>

    {/* Colourful Information Cards */}
    <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">

      {/* NAAC */}
      <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#123B70] to-[#2866A5] p-4 text-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg">
        <div className="absolute -right-5 -top-5 h-20 w-20 rounded-full border-[12px] border-white/10" />
        <div className="relative">
          <Award size={22} className="mb-3 text-blue-200" />
          <p className="text-2xl font-extrabold">A+</p>
          <p className="mt-1 text-xs font-semibold text-blue-100">
            NAAC Grade
          </p>
        </div>
      </div>

      {/* Established */}
      <div className="rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
        <CalendarDays size={22} className="mb-3 text-violet-600" />
        <p className="text-2xl font-extrabold text-violet-800">1951</p>
        <p className="mt-1 text-xs font-semibold text-slate-500">
          Year Established
        </p>
      </div>

      {/* ISO */}
      <div className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
        <ShieldCheck size={22} className="mb-3 text-emerald-600" />
        <p className="text-lg font-extrabold text-emerald-800">
          ISO 9001:2015
        </p>
        <p className="mt-1 text-xs font-semibold text-slate-500">
          Certified Institution
        </p>
      </div>

      {/* Autonomous */}
      <div className="rounded-2xl border border-amber-100 bg-gradient-to-br from-amber-50 to-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
        <Landmark size={22} className="mb-3 text-amber-600" />
        <p className="text-lg font-extrabold text-amber-800">
          Autonomous
        </p>
        <p className="mt-1 text-xs font-semibold text-slate-500">
          Institutional Status
        </p>
      </div>

    </div>

{/* College Introduction */}
<div className="relative overflow-hidden p-5 shadow-[0_16px_40px_rgba(38,63,112,0.08)] backdrop-blur md:p-7">

  <div
    aria-hidden="true"
    className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-violet-100/60 blur-2xl"
  />

  {/* <div
    aria-hidden="true"
    className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-blue-600 via-violet-500 to-emerald-500"
  /> */}

  <div className="relative flex items-start gap-3">
    {/* <div className="mt-1 h-8 w-1 shrink-0 rounded-full bg-gradient-to-b from-blue-600 to-violet-500" /> */}

    <div>
      {/* <h3 className="text-lg font-bold text-[#123B70] md:text-xl">
        An Institution with a Distinguished Heritage
      </h3> */}

      <p className="mt-3 text-sm leading-7 text-slate-600 md:text-[15px]">
       PSG College of Technology, is a Govt. Aided, Autonomous, Affiliated to Anna University and ISO 9001:2015 certified Institution. This is one of the foremost institutions founded by the PSG &amp; Sons' Charities Trust (1926). The College was established in the year 1951 and the Founders wisely decided to locate it in the same campus as the PSG Industrial Institute for effective industry-institute interaction.
      </p>

      <p className="mt-3 text-sm leading-7 text-slate-600 md:text-[15px]">
        Located on the same campus as the PSG Industrial Institute,
        the College promotes strong industry-institute interaction
        and provides an environment for academic and professional growth.
      </p>
    </div>
  </div>
</div>

{/* Campus Information - Without Card */}
<div className="mt-8 px-1 md:mt-10">

  {/* Campus Heading */}
  <div className="mb-6 flex items-center gap-3">
    {/* <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-[#123B70]">
      <MapPin size={21} />
    </div>

    <div>
      <h3 className="text-lg font-bold text-[#123B70]">
        Our Campus
      </h3>
      <p className="text-xs text-slate-500 md:text-sm">
        Strategically located in Coimbatore, Tamil Nadu.
      </p>
    </div> */}
  </div>

  {/* Animated Campus Statistics */}
  <div className="grid grid-cols-3 divide-x divide-slate-200 border-y border-slate-200 py-5">

    {/* Campus Area */}
    <div className="px-2 text-center sm:px-5">
      <Building2
        size={23}
        className="mx-auto mb-3 text-blue-600"
      />

     <p className="text-2xl font-extrabold tracking-tight text-[#123B70] sm:text-3xl">
  <CountUp target={45} />
  <span className="ml-1 text-sm font-semibold sm:text-base">
    Acres
  </span>
</p>

      <p className="mt-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500 sm:text-xs">
        Campus Area
      </p>
    </div>

    {/* Railway Station */}
    <div className="px-2 text-center sm:px-5">
      <TrainFront
        size={23}
        className="mx-auto mb-3 text-violet-600"
      />


     <p className="text-2xl font-extrabold tracking-tight text-[#123B70] sm:text-3xl">
  <CountUp target={8} suffix=" km" />
</p>
    </div>

    {/* Airport */}
    <div className="px-2 text-center sm:px-5">
      <Plane
        size={23}
        className="mx-auto mb-3 text-emerald-600"
      />

     <p className="text-2xl font-extrabold tracking-tight text-[#123B70] sm:text-3xl">
  <CountUp target={5} suffix=" km" />
</p>
    </div>

  </div>
</div>
{/* 
    <div className="grid items-stretch gap-4 lg:grid-cols-[1.1fr_0.9fr]">


    <div className="relative h-full overflow-hidden rounded-2xl border border-white/90 bg-white/90 p-5 shadow-[0_16px_40px_rgba(38,63,112,0.08)] backdrop-blur md:p-7">
      <div aria-hidden="true" className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-violet-100/60 blur-2xl" />
      <div aria-hidden="true" className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-blue-600 via-violet-500 to-emerald-500" />

      <div className="relative flex items-start gap-3">
        <div className="mt-1 h-8 w-1 shrink-0 rounded-full bg-gradient-to-b from-blue-600 to-violet-500" />

        <div>
          <h3 className="text-lg font-bold text-[#123B70] md:text-xl">
            An Institution with a Distinguished Heritage
          </h3>

          <p className="mt-3 text-sm leading-7 text-slate-600 md:text-[15px]">
            PSG College of Technology is a Government-aided, Autonomous
            Institution affiliated to Anna University and an ISO 9001:2015
            certified institution. Founded by the PSG &amp; Sons' Charities
            Trust (1926), the College was established in 1951.
          </p>

          <p className="mt-3 text-sm leading-7 text-slate-600 md:text-[15px]">
            Located on the same campus as the PSG Industrial Institute,
            the College promotes strong industry-institute interaction
            and provides an environment for academic and professional growth.
          </p>
        </div>
      </div>
    </div>

   
    <div className="relative h-full overflow-hidden rounded-2xl bg-[linear-gradient(145deg,#123b70_0%,#3b3b91_55%,#087e8b_100%)] p-5 text-white shadow-[0_16px_40px_rgba(31,50,112,0.18)] md:p-7">

      <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border-[28px] border-white/10" />

      <div className="relative flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-cyan-100">
          <MapPin size={21} />
        </div>

        <div>
          <h3 className="text-lg font-bold text-white">
            Our Campus
          </h3>
          <p className="text-xs text-blue-100/80">
            Strategically located in Coimbatore, Tamil Nadu.
          </p>
        </div>
      </div>

      <div className="relative mt-5 grid grid-cols-1 gap-4 border-t border-white/15 pt-5 sm:grid-cols-3 lg:grid-cols-1">

        <div className="flex items-center gap-3">
          <Building2 size={20} className="shrink-0 text-cyan-200" />
          <div>
            <p className="text-lg font-bold text-white">45 Acres</p>
            <p className="text-xs text-blue-100/75">Campus Area</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <TrainFront size={20} className="shrink-0 text-violet-200" />
          <div>
            <p className="text-lg font-bold text-white">8 km</p>
            <p className="text-xs text-blue-100/75">From Railway Station</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Plane size={20} className="shrink-0 text-emerald-200" />
          <div>
            <p className="text-lg font-bold text-white">5 km</p>
            <p className="text-xs text-blue-100/75">From Coimbatore Airport</p>
          </div>
        </div>

      </div>
    </div>
    </div> */}

  </div>
</section>

{/* <section className="relative isolate overflow-hidden bg-[linear-gradient(120deg,#f3f8ff_0%,#f8f6ff_55%,#effcf9_100%)] px-5 py-8 md:px-8 md:py-10">


  <div className="pointer-events-none absolute -left-24 top-0 h-56 w-56 rounded-full bg-blue-200/40 blur-3xl" />
  <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-emerald-200/35 blur-3xl" />

  <div className="relative mx-auto max-w-7xl">


    <div className="mb-6">
      <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-violet-700">
        <span className="h-[2px] w-7 bg-gradient-to-r from-blue-600 to-violet-600" />
        Discover PSG Tech
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[#123B70] sm:text-3xl md:text-4xl">
            About the
            <span className="bg-gradient-to-r from-blue-700 via-violet-700 to-emerald-700 bg-clip-text text-transparent">
              {" "}College
            </span>
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 md:text-[15px]">
            A legacy of technical education, academic excellence and
            industry collaboration since 1951.
          </p>
        </div>

        <div className="hidden h-px flex-1 bg-gradient-to-r from-blue-200 to-transparent md:mb-3 md:ml-10 md:block" />
      </div>
    </div>


    <div className="grid gap-4 lg:grid-cols-[1.5fr_0.8fr]">

      <div className="rounded-2xl border border-white bg-white/85 p-5 shadow-[0_10px_30px_rgba(38,63,112,0.07)] backdrop-blur md:p-6">

        <div className="mb-3 flex items-center gap-3">
          <span className="h-8 w-1 rounded-full bg-gradient-to-b from-blue-600 to-violet-500" />
          <h3 className="text-lg font-bold text-[#123B70]">
            An Institution with a Distinguished Heritage
          </h3>
        </div>

        <p className="text-sm leading-7 text-slate-600 md:text-[15px]">
          PSG College of Technology is a Government-aided, Autonomous
          Institution affiliated to Anna University and an ISO 9001:2015
          certified institution. Founded by the PSG &amp; Sons' Charities
          Trust (1926), the College was established in 1951.
        </p>

        <p className="mt-3 text-sm leading-7 text-slate-600 md:text-[15px]">
          Located on the same campus as the PSG Industrial Institute,
          the College promotes strong industry-institute interaction
          and provides an environment for academic and professional growth.
        </p>


        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">

          {[
            {
              value: "1951",
              label: "Established",
              color: "bg-blue-50 text-blue-800 border-blue-100",
            },
            {
              value: "ISO 9001:2015",
              label: "Certified",
              color: "bg-violet-50 text-violet-800 border-violet-100",
            },
            {
              value: "Autonomous",
              label: "Institution",
              color: "bg-emerald-50 text-emerald-800 border-emerald-100",
            },
          ].map((item) => (
            <div
              key={item.label}
              className={`rounded-xl border p-3 ${item.color}`}
            >
              <p className="text-sm font-extrabold sm:text-base">
                {item.value}
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500 sm:text-[11px]">
                {item.label}
              </p>
            </div>
          ))}

        </div>
      </div>


      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#123B70] via-[#303E83] to-[#087E8B] p-5 text-white shadow-[0_12px_30px_rgba(31,50,112,0.16)] md:p-6">

        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border-[25px] border-white/[0.06]" />

        <div className="relative">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue-200">
            Our Campus
          </p>

          <h3 className="mt-2 text-xl font-bold">
            Located in Coimbatore
          </h3>

          <p className="mt-2 text-sm leading-6 text-blue-100/90">
            A welcoming campus that supports learning, innovation
            and holistic development.
          </p>

          <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/15 pt-5">

            <div>
              <Building2 size={19} className="mb-2 text-blue-200" />
              <p className="text-lg font-bold">45</p>
              <p className="text-[10px] text-blue-200">Acres</p>
            </div>

            <div>
              <MapPin size={19} className="mb-2 text-blue-200" />
              <p className="text-lg font-bold">8 km</p>
              <p className="text-[10px] leading-4 text-blue-200">
                Railway Station
              </p>
            </div>

            <div>
              <MapPin size={19} className="mb-2 text-blue-200" />
              <p className="text-lg font-bold">5 km</p>
              <p className="text-[10px] leading-4 text-blue-200">
                Airport
              </p>
            </div>

          </div>
        </div>
      </div>

    </div>
  </div>
</section> */}

{/* <section className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#f3f8ff_0%,#f8f6ff_52%,#effcf9_100%)] px-5 py-16 md:px-8 md:py-20">


  <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl" />
  <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-emerald-200/35 blur-3xl" />
  <div className="pointer-events-none absolute right-1/3 top-1/4 h-72 w-72 rounded-full bg-violet-200/30 blur-3xl" />

  <div className="relative mx-auto max-w-7xl">


    <div className="mb-12">
      <div className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-violet-700">
        <span className="h-[2px] w-9 bg-gradient-to-r from-blue-600 to-violet-600" />
        Discover PSG Tech
      </div>

      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#123B70] sm:text-4xl md:text-5xl">
            About the
            <span className="bg-gradient-to-r from-blue-700 via-violet-700 to-emerald-700 bg-clip-text text-transparent"> College</span>
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-8 text-slate-500">
            A legacy of technical education, academic excellence and
            industry collaboration since 1951.
          </p>
        </div>

        <div className="hidden h-px flex-1 bg-gradient-to-r from-blue-200 to-transparent md:mb-5 md:ml-12 md:block" />
      </div>
    </div>


    <div className="grid gap-7 lg:grid-cols-[1.35fr_0.65fr]">

      <div className="relative overflow-hidden rounded-3xl border border-white/90 bg-white/90 p-7 shadow-[0_18px_48px_rgba(38,63,112,0.10)] backdrop-blur md:p-10">

        <div className="absolute right-0 top-0 h-40 w-40 rounded-bl-full bg-gradient-to-bl from-violet-100/80 to-blue-50/20" />
        <div aria-hidden="true" className="absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-emerald-100/40 blur-2xl" />

        <div className="relative">
          <div className="mb-7 flex items-center gap-3">
            <div className="h-10 w-1 rounded-full bg-gradient-to-b from-blue-600 via-violet-500 to-emerald-500" />
            <h3 className="text-xl font-bold text-[#123B70]">
              An Institution with a Distinguished Heritage
            </h3>
          </div>

          <p className="text-[15px] leading-8 text-slate-600 md:text-base">
            PSG College of Technology is a Government-aided, Autonomous
            Institution affiliated to Anna University and an ISO 9001:2015
            certified institution. It is one of the foremost institutions
            founded by the PSG & Sons' Charities Trust (1926).
          </p>

          <p className="mt-5 border-t border-slate-100 pt-5 text-[15px] leading-8 text-slate-600 md:text-base">
            Established in 1951, the College was strategically located on
            the same campus as the PSG Industrial Institute to promote
            effective industry-institute interaction.
          </p>


          <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-3">

            {[
              {
                value: "1951",
                label: "Year Established",
                color: "border-blue-100 bg-gradient-to-br from-blue-50 to-white",
                valueColor: "text-blue-800",
              },
              {
                value: "ISO 9001:2015",
                label: "Certified Institution",
                color: "border-violet-100 bg-gradient-to-br from-violet-50 to-white",
                valueColor: "text-violet-800",
              },
              {
                value: "Autonomous",
                label: "Institutional Status",
                color: "border-emerald-100 bg-gradient-to-br from-emerald-50 to-white",
                valueColor: "text-emerald-800",
              },
            ].map((item) => (
              <div
                key={item.label}
                className={`rounded-xl border px-4 py-5 ${item.color}`}
              >
                <p className={`text-lg font-extrabold ${item.valueColor}`}>
                  {item.value}
                </p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {item.label}
                </p>
              </div>
            ))}

          </div>
        </div>
      </div>


      <div className="relative flex flex-col overflow-hidden rounded-3xl bg-[linear-gradient(145deg,#123b70_0%,#3b3b91_55%,#087e8b_100%)] p-7 text-white shadow-[0_18px_48px_rgba(31,50,112,0.22)] md:p-9">

        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[35px] border-white/[0.06]" />
        <div className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full border-[35px] border-white/[0.06]" />

        <div className="relative">
          <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-blue-200">
            <Building2 size={25} />
          </div>

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
            Our Campus
          </p>

          <h3 className="mt-3 text-2xl font-bold leading-snug">
            A Campus Designed for Learning and Growth
          </h3>

          <p className="mt-4 text-sm leading-7 text-blue-100/90">
            Located in Coimbatore, the campus provides a conducive
            environment for academic activities, residential facilities,
            recreation and institutional development.
          </p>

          <div className="mt-9 space-y-6">

            <div className="flex items-center gap-4 border-b border-white/15 pb-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                <Building2 size={21} className="text-blue-200" />
              </div>
              <div>
                <p className="text-2xl font-bold">45 Acres</p>
                <p className="mt-1 text-xs text-blue-200">
                  Campus Area
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 border-b border-white/15 pb-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                <MapPin size={21} className="text-blue-200" />
              </div>
              <div>
                <p className="text-xl font-bold">8 km</p>
                <p className="mt-1 text-xs text-blue-200">
                  From Coimbatore Railway Station
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                <MapPin size={21} className="text-blue-200" />
              </div>
              <div>
                <p className="text-xl font-bold">5 km</p>
                <p className="mt-1 text-xs text-blue-200">
                  From Coimbatore Airport
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  </div>
</section> */}

      {/* <section className="relative overflow-hidden bg-[image:radial-gradient(circle_at_5%_15%,rgba(36,117,184,0.10),transparent_35%),radial-gradient(circle_at_95%_85%,rgba(64,145,170,0.08),transparent_35%),linear-gradient(120deg,#EAF3FA_0%,#F7FAFC_48%,#E8F1F8_100%)] px-5 py-16 md:px-8 md:py-20">
        <div className="pointer-events-none absolute -left-24 top-28 h-72 w-72 rounded-full border-[48px] border-white/40" />
        <div className="pointer-events-none absolute -right-20 bottom-10 h-64 w-64 rounded-full border-[40px] border-[#287C9E]/5" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mt-12 mb-9 flex flex-col items-center text-center">
            <div className="mb-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#287C9E]">
              <span className="h-[2px] w-9 rounded-full bg-[#287C9E]"></span>
              Our Institution
              <span className="h-[2px] w-9 rounded-full bg-[#287C9E]"></span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-[#123B70] sm:text-4xl">
              About{" "}
              <span className="text-[#2563EB]">
                The College
              </span>
            </h2>
          </div>

  
          <div className="mx-auto mb-8 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3 md:gap-5">
            {[
              ["1951", "Established"],
              ["ISO 9001:2015", "Certified"],
              ["A+", "NAAC Grade"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="flex flex-col items-center justify-center rounded-2xl border border-white/80 bg-white/80 px-5 py-6 text-center shadow-[0_10px_30px_rgba(15,45,80,0.06)] backdrop-blur-sm"
              >
                <span className="text-xl font-extrabold text-[#123B70] md:text-2xl">{value}</span>
                <span className="mt-2 text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{label}</span>
              </div>
            ))}
          </div>

         

           <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[#123B70] sm:text-3xl md:text-4xl">
            About the
            <span className="bg-gradient-to-r from-blue-700 via-violet-700 to-emerald-700 bg-clip-text text-transparent">
              {" "}College
            </span>
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 md:text-[15px]">
            A legacy of technical education, academic excellence and
            industry collaboration since 1951.
          </p>
        </div>

        <div className="hidden h-px flex-1 bg-gradient-to-r from-blue-200 to-transparent md:mb-3 md:ml-10 md:block" />
      </div>
    </div>


    <div className="grid gap-4 lg:grid-cols-[1.5fr_0.8fr]">


      <div className="rounded-2xl border border-white bg-white/85 p-5 shadow-[0_10px_30px_rgba(38,63,112,0.07)] backdrop-blur md:p-6">

        <div className="mb-3 flex items-center gap-3">
          <span className="h-8 w-1 rounded-full bg-gradient-to-b from-blue-600 to-violet-500" />
          <h3 className="text-lg font-bold text-[#123B70]">
            An Institution with a Distinguished Heritage
          </h3>
        </div>

        <p className="text-sm leading-7 text-slate-600 md:text-[15px]">
          PSG College of Technology is a Government-aided, Autonomous
          Institution affiliated to Anna University and an ISO 9001:2015
          certified institution. Founded by the PSG &amp; Sons' Charities
          Trust (1926), the College was established in 1951.
        </p>

        <p className="mt-3 text-sm leading-7 text-slate-600 md:text-[15px]">
          Located on the same campus as the PSG Industrial Institute,
          the College promotes strong industry-institute interaction
          and provides an environment for academic and professional growth.
        </p>


        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">

          {[
            {
              value: "1951",
              label: "Established",
              color: "bg-blue-50 text-blue-800 border-blue-100",
            },
            {
              value: "ISO 9001:2015",
              label: "Certified",
              color: "bg-violet-50 text-violet-800 border-violet-100",
            },
            {
              value: "Autonomous",
              label: "Institution",
              color: "bg-emerald-50 text-emerald-800 border-emerald-100",
            },
          ].map((item) => (
            <div
              key={item.label}
              className={`rounded-xl border p-3 ${item.color}`}
            >
              <p className="text-sm font-extrabold sm:text-base">
                {item.value}
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500 sm:text-[11px]">
                {item.label}
              </p>
            </div>
          ))}

        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#123B70] via-[#303E83] to-[#087E8B] p-5 text-white shadow-[0_12px_30px_rgba(31,50,112,0.16)] md:p-6">

        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border-[25px] border-white/[0.06]" />

        <div className="relative">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue-200">
            Our Campus
          </p>

          <h3 className="mt-2 text-xl font-bold">
            Located in Coimbatore
          </h3>

          <p className="mt-2 text-sm leading-6 text-blue-100/90">
            A welcoming campus that supports learning, innovation
            and holistic development.
          </p>

          <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/15 pt-5">

            <div>
              <Building2 size={19} className="mb-2 text-blue-200" />
              <p className="text-lg font-bold">45</p>
              <p className="text-[10px] text-blue-200">Acres</p>
            </div>

            <div>
              <MapPin size={19} className="mb-2 text-blue-200" />
              <p className="text-lg font-bold">8 km</p>
              <p className="text-[10px] leading-4 text-blue-200">
                Railway Station
              </p>
            </div>

            <div>
              <MapPin size={19} className="mb-2 text-blue-200" />
              <p className="text-lg font-bold">5 km</p>
              <p className="text-[10px] leading-4 text-blue-200">
                Airport
              </p>
            </div>

          </div>
        </div>
      </div>
          
        </div>
      </section> */}
      {/* <section className="relative overflow-hidden bg-[radial-gradient(circle_at_92%_12%,rgba(37,99,235,0.07),transparent_24%),linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)] px-5 py-16 md:px-8 md:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-20 h-64 w-64 rounded-full border-[40px] border-blue-100/50" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-12 h-72 w-72 rounded-full border-[44px] border-sky-100/40" />
        <div className="relative z-10 mx-auto max-w-7xl">

           <div className="mt-12 mb-9 flex flex-col items-center text-center">
            <div className="mb-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#287C9E]">
              <span className="h-[2px] w-9 rounded-full bg-[#287C9E]"></span>
              Leadership & Legacy
              <span className="h-[2px] w-9 rounded-full bg-[#287C9E]"></span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-[#123B70] sm:text-4xl">
              Trustees {" "}
              <span className="text-[#2563EB]">
                & Principals
              </span>
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">

            <div className="relative overflow-hidden rounded-2xl border border-blue-100 bg-[linear-gradient(135deg,#ffffff_0%,#f5f9ff_58%,#eaf3ff_100%)] p-7 shadow-[0_16px_38px_rgba(15,45,80,0.08)] sm:p-8">
              <span aria-hidden="true" className="pointer-events-none absolute -right-12 -top-14 h-44 w-44 rounded-full bg-sky-200/40 blur-3xl" />
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-800">
                  <Landmark size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">
                    Managing Trustees
                  </h4>
                </div>


              </div>
                <p className="mt-4 max-w-2xl border-l-2 border-blue-200 pl-4 text-sm leading-7 text-slate-600">
             The College has been guided, in succession, by the following Managing Trustees:
            </p>

              <div className="grid gap-x-5 sm:grid-cols-2">
                {leaders.map((leader, index) => {
                  const isCurrent = index === leaders.length - 1;
                  return (
                    <div
                      key={leader}
                      className={`flex items-center gap-3 border-b py-3 ${
                        isCurrent
                          ? "border-blue-200 sm:col-span-2"
                          : "border-slate-100"
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          isCurrent
                            ? "bg-blue-700 text-white"
                            : "bg-blue-50 text-blue-700"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-slate-700">
                          {leader}
                        </p>
                        {isCurrent && (
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                            Present Managing Trustee
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-[linear-gradient(135deg,#102d5c_0%,#173f7a_52%,#071b46_100%)] p-7 text-white shadow-[0_18px_42px_rgba(12,37,77,0.24)] sm:p-8">
              <span aria-hidden="true" className="pointer-events-none absolute -right-14 -top-16 h-48 w-48 rounded-full bg-cyan-300/15 blur-3xl" />
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-white/10 p-3">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h4 className="font-bold">Principals of the Institution</h4>
                 
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-6 sm:grid-cols-3">
                {principals.map((principal, index) => (
                  <div
                    key={principal}
                    className="flex items-start gap-2 border-b border-white/10 py-3"
                  >
                    <span className="shrink-0 text-[10px] font-bold tracking-widest text-sky-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-xs leading-5 text-blue-50">
                      {principal}
                    </p>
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
        </section> */}

        <section className="relative overflow-hidden bg-[linear-gradient(135deg,#f3f8ff_0%,#f8f6ff_52%,#effcf9_100%)] py-14 md:py-16">

      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-blue-200/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-violet-200/40 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 rounded-full bg-emerald-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">

        {/* Section Heading */}


          {/* <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-gradient-to-r from-blue-600 to-violet-500" />
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-700">
                Academic Excellence
              </span>
            </div>

            <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">
              Learning that inspires
              <span className="block bg-gradient-to-r from-blue-700 via-violet-700 to-emerald-700 bg-clip-text text-transparent">
                future innovation
              </span>
            </h2>
          </div> */}
           <div className="mt-12 mb-9 flex flex-col items-center text-center">
            <div className="mb-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#287C9E]">
              <span className="h-[2px] w-9 rounded-full bg-[#287C9E]"></span>
              Academic Excellence
              <span className="h-[2px] w-9 rounded-full bg-[#287C9E]"></span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-[#123B70] sm:text-4xl">
              Academic  {" "}
              <span className="text-[#2563EB]">
                Excellence
              </span>
            </h2>
          </div>

          <p className=" text-sm leading-7 text-slate-600 md:pb-1">
            Programmes, research and industry engagement create opportunities
            for learning, innovation and professional growth.
          </p>


        {/* Main Highlight */}
        <div className="mb-5 overflow-hidden rounded-2xl bg-[linear-gradient(115deg,#123b70_0%,#3944a4_58%,#087e8b_100%)] px-5 py-5 text-white shadow-lg shadow-blue-900/10 md:px-7">
          <div className="grid gap-5 md:grid-cols-[auto_1fr] md:items-center">
            <div className="flex items-center gap-4">
              <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">
                Our Academic Community
              </p>

              <h3 className="mt-1 text-3xl font-bold">
                <CountUp target={8518} suffix="+" />
              </h3>

              <p className="text-sm text-blue-100">
                Students across diverse disciplines
              </p>
            </div>
            </div>

            <div className="border-t border-white/15 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-200">
                Academic departments
              </p>
              <p className="mt-1 text-sm leading-6 text-blue-50">
                15 engineering and technology departments, alongside Computer
                Applications, Management Sciences, Basic Sciences and Humanities.
              </p>
            </div>
          </div>
        </div>

        {/* Statistics Grid */}
        <div className="flex flex-wrap justify-center gap-6">

          {stats.slice(2).map((item, index) => {
            const Icon = item.icon;
            const theme = statThemes[index % statThemes.length];

            return (
              <div
                key={item.label}
                className="group relative w-full overflow-hidden rounded-xl border border-white/80 bg-white/90 p-4 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:w-[calc((100%_-_1.5rem)/2)] lg:w-[calc((100%_-_3rem)/3)] xl:w-[calc((100%_-_6rem)/5)]"
              >
                <div className="flex items-start justify-between">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${theme.icon} transition-colors duration-300 group-hover:text-white`}>
                    <Icon size={19} strokeWidth={1.8} />
                  </div>

                  <span className="text-xs font-semibold text-slate-300">
                    0{index + 1}
                  </span>
                </div>

                <div className={`mt-4 text-3xl font-bold tracking-tight ${theme.value}`}>
                  <CountUp
                    target={item.value}
                    suffix={item.suffix}
                    duration={1600 + index * 100}
                  />
                </div>

                <h3 className="mt-2 text-sm font-bold leading-5 text-slate-900">
                  {item.label}
                </h3>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {item.description}
                </p>

                <div className={`absolute bottom-0 left-0 h-1 w-0 ${theme.accent} transition-all duration-500 group-hover:w-full`} />
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex flex-col gap-3 rounded-xl border border-violet-100 bg-gradient-to-r from-violet-50 via-white to-blue-50 p-4 sm:flex-row sm:items-center">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
            <BookOpen size={21} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-violet-900">
              Research & Postgraduate Programmes
            </h3>
            <p className="mt-1 text-xs leading-5 text-slate-600 sm:text-sm">
              {aboutParagraphs[4]}
            </p>
          </div>
        </div>

        {/* Academic Activities */}
        <div className="mt-6 grid gap-4 md:grid-cols-2">

          <div className="rounded-xl border border-indigo-100 bg-gradient-to-br from-white to-indigo-50/80 p-5 md:p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                <Presentation size={23} />
              </div>

              <h3 className="text-lg font-bold text-slate-900">
                Academic Activities
              </h3>
            </div>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              Each department hosts an annual national or international
              conference, seminar or workshop to share new research and
              technology with educators and industry.
            </p>
          </div>

          <div className="rounded-xl border border-emerald-100 bg-gradient-to-br from-white to-emerald-50/80 p-5 md:p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <GraduationCap size={23} />
              </div>

              <h3 className="text-lg font-bold text-slate-900">
                Faculty Development
              </h3>
            </div>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              Short-term programmes help faculty from other colleges explore
              current topics, supported by AICTE, ISTE and other agencies.
            </p>
          </div>
        </div>

      </div>
    </section>
      {/* VISION & MISSION */}
      <section className="relative overflow-hidden bg-white px-5 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-6xl">

          <div className="mb-12 text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#287C9E]">
              Our Purpose
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#123B70] md:text-4xl">
              Vision <span class="text-[#2563EB]">& Mission</span>
            </h2>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#287C9E]" />
          </div>

          <div className="grid gap-8 md:grid-cols-2">

            {/* VISION CARD */}
            <div className="group relative overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-sky-50 p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl md:p-10">

              <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-blue-100/60 transition-transform duration-500 group-hover:scale-150" />

              <div className="relative">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#123B70] text-white shadow-lg shadow-blue-900/20">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-8 w-8"
                  >
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </div>

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#287C9E]">
                  Our Direction
                </span>

                <h3 className="mb-5 mt-2 text-2xl font-extrabold text-[#123B70]">
                  Our Vision
                </h3>

                <p className="text-justify text-base leading-8 text-slate-600">
                  {vision}
                </p>
              </div>
            </div>

            {/* MISSION CARD */}
            <div className="group relative overflow-hidden rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl md:p-10">

              <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-emerald-100/60 transition-transform duration-500 group-hover:scale-150" />

              <div className="relative">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-700 text-white shadow-lg shadow-emerald-900/20">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-8 w-8"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="5" />
                    <circle cx="12" cy="12" r="1.5" />
                  </svg>
                </div>

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
                  Our Commitment
                </span>

                <h3 className="mb-5 mt-2 text-2xl font-extrabold text-[#123B70]">
                  Our Mission
                </h3>

                <p className="whitespace-pre-line text-justify text-base leading-8 text-slate-600">
                  {mission}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;
