
import Header from "../components/Header.jsx";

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

  const vision =
    "PSG College of Technology aspires to be recognised as one of the leaders in engineering education, research and application of knowledge to benefit society.";

  const mission = `Our mission as an institution is to:

Provide world-class Engineering Education, foster Research and Development, evolve Innovative applications of Technology, encourage Entrepreneurship, ultimately mould young men and women capable of assuming Leadership of the society for the betterment of the country.`;

  return (
    <div className="min-h-screen bg-[#F5F8FC]">
      <Header />

      {/* ABOUT CONTENT */}
      <section className="relative overflow-hidden bg-[image:radial-gradient(circle_at_5%_15%,rgba(36,117,184,0.10),transparent_35%),radial-gradient(circle_at_95%_85%,rgba(64,145,170,0.08),transparent_35%),linear-gradient(120deg,#EAF3FA_0%,#F7FAFC_48%,#E8F1F8_100%)] px-5 py-16 md:px-8 md:py-20">
        <div className="pointer-events-none absolute -left-24 top-28 h-72 w-72 rounded-full border-[48px] border-white/40" />
        <div className="pointer-events-none absolute -right-20 bottom-10 h-64 w-64 rounded-full border-[40px] border-[#287C9E]/5" />

        <div className="relative mx-auto max-w-7xl">
          {/* <div className="mb-10 flex flex-col items-center text-center">
            <div className="mb-5 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-[#287C9E]">
              <span className="h-[2px] w-9 rounded-full bg-[#287C9E]" />
              Our Institution
              <span className="h-[2px] w-9 rounded-full bg-[#287C9E]" />
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-[#123B70] sm:text-4xl md:text-5xl">
              About <span className="text-[#2563EB]">The College</span>
            </h2>
            <div className="mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-[#123B70] to-sky-400" />
          </div> */}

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

          {/* Institutional highlights */}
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

          {/* About paragraphs */}
          <div className="overflow-hidden rounded-[28px] border border-white bg-white/90 shadow-[0_18px_50px_rgba(15,45,80,0.10)] backdrop-blur-sm">
            <div className="px-6 py-8 md:px-10 md:py-10">
              {aboutParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="border-b border-slate-100 py-5 text-[15px] leading-7 text-slate-600 last:border-b-0 md:text-base md:leading-8"
                >
                  {paragraph}
                </p>
              ))}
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
