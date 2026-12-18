
import React from "react";
import {
  Shirt,
  Calculator,
  Atom,
  CarFront,
  Dna,
  HeartPulse,
  FlaskConical,
  Building2,
  Code2,
  Radio,
  Zap,
  Languages,
  Scissors,
  BookOpenText,
  SlidersHorizontal,
  Laptop,
  Sigma,
  AppWindow,
  Cog,
  Pickaxe,
  Factory,
  Bot,
  Layers,
  BriefcaseBusiness,
  Library,
  Dumbbell,
  Network,
  MonitorCog,
  Building,
  ReceiptText,
  GraduationCap
} from "lucide-react";
import Header from "../components/Header";
const departments = [
  { name: "Apparel & Fashion Design", icon: Shirt },
  { name: "Applied Mathematics & Computational Sciences", icon: Calculator },
  { name: "Applied Science", icon: Atom },
  { name: "Automobile Engineering", icon: CarFront },
  { name: "Biotechnology", icon: Dna },
  { name: "Biomedical Engineering", icon: HeartPulse },
  { name: "Chemistry", icon: FlaskConical },
  { name: "Civil Engineering", icon: Building2 },
  { name: "Computer Science & Engineering", icon: Code2 },
  { name: "Electronics & Communication Engineering", icon: Radio },
  { name: "Electrical & Electronics Engineering", icon: Zap },
  { name: "English", icon: Languages },
  { name: "Fashion Technology", icon: Scissors },
  { name: "Humanities", icon: BookOpenText },
  { name: "Instrumentation & Control Systems Engineering", icon: SlidersHorizontal },
  { name: "Information Technology", icon: Laptop },
  { name: "Mathematics", icon: Sigma },
  { name: "Computer Applications", icon: AppWindow },
  { name: "Mechanical Engineering", icon: Cog },
  { name: "Metallurgical Engineering", icon: Pickaxe },
  { name: "Physics", icon: Atom },
  { name: "Production Engineering", icon: Factory },
  { name: "Robotics & Automation Engineering", icon: Bot },
  { name: "Textile Technology", icon: Layers },
  { name: "Management Sciences", icon: BriefcaseBusiness },
  { name: "Library", icon: Library },
  { name: "Physical Education", icon: Dumbbell },
];

const maintenanceDepartments = [
  { name: "Network Maintenance Cell", icon: Network },
  { name: "Computer Maintenance Cell", icon: MonitorCog },
  { name: "Power House", icon: Zap },
];

const administrativeDepartments = [
  { name: "Main Office", icon: Building },
  { name: "Accounts Section", icon: ReceiptText },
  { name: "Academic Section", icon: GraduationCap },
];

export default function AcademicDepartments() {
  return (
    <>

      <Header />
      <section
        id="departments"
        className="relative overflow-hidden bg-[#F5F7FA] px-4 py-8 sm:px-7 lg:py-12"
      >    
        <img
          src="/assets/DepartmentIcons/background.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-fill grayscale opacity-[0.3] pointer-events-none"
        />  
        <section className="relative overflow-hidden">
          <div className="mt-12 flex flex-col items-center text-center">
            <div className="mb-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#287C9E]">
              <span className="h-[2px] w-9 rounded-full bg-[#A78345] "></span>
              <span className="text-[#A78345]">Departments</span>
              <span className="h-[2px] w-9 rounded-full bg-[#A78345]"></span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-[#123B70] sm:text-4xl mb-12">
              Academic {" "}
              <span className="text-[#2563EB]">
                Departments
              </span>
            </h2>
          </div>
        </section>

        <div className="mx-auto max-w-7xl">

          {/* SECTION HEADING */}
          {/* <div className="mb-12 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#A78345] sm:text-sm">
            Departments
          </span>

          <h2 className="mt-3 tracking-tight text-3xl font-bold text-[#123B70] sm:text-4xl lg:text-[42px]">
            Academic Departments
          </h2>
        </div> */}

          {/* DEPARTMENT GRID */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">

            {departments.map((department, index) => {
              const Icon = department.icon;

              return (
                <div
                  key={index}
                  className="
                  group relative flex flex-col items-center
                  rounded-xl border border-gray-100
                  bg-[#f0f0f0] px-3 py-4 text-center
                  shadow-[0_4px_18px_rgba(18,59,112,0.05)]
                  transition-all duration-300
                  hover:-translate-y-2
                  hover:border-[#005B5F]/50
                  hover:shadow-[0_12px_30px_rgba(18,59,112,0.12)]
                "
                >
                  {/* ICON */}
                  <div
                    className="
                    mb-5 flex h-[76px] w-[76px]
                    items-center justify-center rounded-full
                    bg-[#123B70]/[0.06]
                    text-[#123B70]
                    transition-all duration-300
                    group-hover:bg-[#005B5F]
                    group-hover:text-white
                  "
                  >
                    <Icon size={34} strokeWidth={1.5} />
                  </div>

                  {/* DEPARTMENT NAME */}
                  <h3 className="
                  text-base font-bold leading-snug
                  text-[#123B70]
                  transition-colors duration-300
                  group-hover:text-[#005B5F]
                ">
                    {department.name}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="mt-3 text-[13px] leading-6 text-gray-500">
                    {department.description}
                  </p>

                  {/* BOTTOM LINE */}
                  {/* <div className="
                  mt-5 h-[2px] w-10 rounded-full
                  bg-[#A78345]/60
                  transition-all duration-300
                  group-hover:w-16
                " /> */}

                </div>
              );
            })}

          </div>
        </div>

        <div className="mx-auto max-w-7xl">

          {/* SECTION HEADING */}
          <div className="mb-12 text-center">

            <h2 className="mt-3 tracking-tight text-3xl font-bold text-[#123B70] sm:text-4xl lg:text-[42px]">
              Maintenance Departments
            </h2>
          </div>

          {/* DEPARTMENT GRID */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">

            {maintenanceDepartments.map((department, index) => {
              const Icon = department.icon;

              return (
                <div
                  key={index}
                  className="
                  group relative flex flex-col items-center
                  rounded-xl border border-gray-100
                  bg-white px-5 py-8 text-center
                  shadow-[0_4px_18px_rgba(18,59,112,0.05)]
                  transition-all duration-300
                  hover:-translate-y-2
                  hover:border-[#A78345]/50
                  hover:shadow-[0_12px_30px_rgba(18,59,112,0.12)]
                "
                >
                  {/* ICON */}
                  <div
                    className="
                    mb-5 flex h-[76px] w-[76px]
                    items-center justify-center rounded-full
                    bg-[#123B70]/[0.06]
                    text-[#123B70]
                    transition-all duration-300
                    group-hover:bg-[#123B70]
                    group-hover:text-white
                  "
                  >
                    <Icon size={34} strokeWidth={1.5} />
                  </div>

                  {/* DEPARTMENT NAME */}
                  <h3 className="
                  text-base font-bold leading-snug
                  text-[#123B70]
                  transition-colors duration-300
                  group-hover:text-[#A78345]
                ">
                    {department.name}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="mt-3 text-[13px] leading-6 text-gray-500">
                    {department.description}
                  </p>

                  {/* BOTTOM LINE */}
                  <div className="
                  mt-5 h-[2px] w-10 rounded-full
                  bg-[#A78345]/60
                  transition-all duration-300
                  group-hover:w-16
                " />

                </div>
              );
            })}

          </div>
        </div>

        <div className="mx-auto max-w-7xl">

          {/* SECTION HEADING */}
          <div className="mb-12 text-center">

            <h2 className="mt-3 tracking-tight text-3xl font-bold text-[#123B70] sm:text-4xl lg:text-[42px]">
              Administrative Departments
            </h2>
          </div>

          {/* DEPARTMENT GRID */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">

            {administrativeDepartments.map((department, index) => {
              const Icon = department.icon;

              return (
                <div
                  key={index}
                  className="
                  group relative flex flex-col items-center
                  rounded-xl border border-gray-100
                  bg-white px-5 py-8 text-center
                  shadow-[0_4px_18px_rgba(18,59,112,0.05)]
                  transition-all duration-300
                  hover:-translate-y-2
                  hover:border-[#A78345]/50
                  hover:shadow-[0_12px_30px_rgba(18,59,112,0.12)]
                "
                >
                  {/* ICON */}
                  <div
                    className="
                    mb-5 flex h-[76px] w-[76px]
                    items-center justify-center rounded-full
                    bg-[#123B70]/[0.06]
                    text-[#123B70]
                    transition-all duration-300
                    group-hover:bg-[#123B70]
                    group-hover:text-white
                  "
                  >
                    <Icon size={34} strokeWidth={1.5} />
                  </div>

                  {/* DEPARTMENT NAME */}
                  <h3 className="
                  text-base font-bold leading-snug
                  text-[#123B70]
                  transition-colors duration-300
                  group-hover:text-[#A78345]
                ">
                    {department.name}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="mt-3 text-[13px] leading-6 text-gray-500">
                    {department.description}
                  </p>

                  {/* BOTTOM LINE */}
                  <div className="
                  mt-5 h-[2px] w-10 rounded-full
                  bg-[#A78345]/60
                  transition-all duration-300
                  group-hover:w-16
                " />

                </div>
              );
            })}

          </div>
        </div>
      </section>
    </>
  );
}
