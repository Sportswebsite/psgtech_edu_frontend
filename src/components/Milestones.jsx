
import React, { useState } from "react";
import {
    Plus,
    Minus,
    ArrowRight,
    Handshake,
    Trophy,
    Newspaper,
    Award,
    CalendarDays,
} from "lucide-react";

const menuItems = [
    {
        id: "mou",
        title: "MoUs",
        // subtitle: "Industry Collaborations",
        icon: Handshake,
        description:
            "Explore our Memorandum of Understanding agreements, industry partnerships and institutional collaborations.",
        image: "/assets/Updates/mou.jpg",
        items: [
            { title: `To promote industrial and academic interaction in the domain of Cyber security and Data Science, PSGCT- AMCS signed an MOU with Schlumberger (SLB) Lim`, date: "2023" },
            { title: `To enhance the pool of student talent, PSGCT-AMCS signed an MOU with VTSC (Visteon Technical and Services Centre Private Limited)`, date: "2022" },
            { title: `Research and Development`, date: "2021" },
            { title: `To provide a formal basis for initiating research collaboration, PSGCT-AMCS signed an MOU with Genomatics Private Limited`, date: "2021" },
            { title: `To promote industrial and academic research collaboration, PSGCT- AMCS signed an MOU with PROBYTO Data Science and Consulting Private Limited`, date: "2017" },
            { title: `To promote industrial and academic interaction to provide a formal basis for initiating research collaboration, PSGCT-AMCS signed an MOU with NALCO Co`, date: "2016" },
        ],
    },
    {
        id: "milestones",
        title: "Milestones",
        // subtitle: "Our Journey & Achievements",
        icon: Trophy,
        description:
            "Discover the important milestones, achievements and significant developments in our institutional journey.",
        image: "/assets/Updates/milestones.jpg",
        items: [
            { title: "Establishment of the Institution", date: "1951" },
            { title: "Introduction of New Academic Programmes", date: "1980" },
            { title: "Recognition for Academic Excellence", date: "2020" },
        ],
    },
    {
        id: "awards",
        title: "Awards",
        // subtitle: "Pride of Our Institution",
        icon: Award,
        description:
            "Explore the achievements and recognitions earned by our students, faculty and institution.",
        image: "/assets/Updates/achievements.jpg",
        items: [
            { title: "National Level Technical Symposium", date: "2026" },
            { title: "Research Excellence Award", date: "2026" },
        ],
    },
    {
        id: "news",
        title: "News",
        // subtitle: "Latest Campus Updates",
        icon: Newspaper,
        description:
            "Stay updated with the latest news, announcements and happenings from our campus.",
        image: "/assets/Updates/news.jpg",
        items: [
            { title: "National Level Technical Symposium", date: "2026" },
            { title: "Research Excellence Award", date: "2026" },
        ],
    },
    {
        id: "newsletter",
        title: "Newsletter",
        // subtitle: "Campus Activities",
        icon: CalendarDays,
        description:
            "Explore academic events, celebrations, conferences and activities happening at our institution.",
        image: "/assets/Updates/events.jpg",
        items: [
            { title: "National Level Technical Symposium", date: "2026" },
            { title: "Research Excellence Award", date: "2026" },
        ],
    },
];

export default function CampusUpdates() {
    const [activeItem, setActiveItem] = useState("mou");

    const selectedItem = menuItems.find(
        (item) => item.id === activeItem
    );

    const ActiveIcon = selectedItem.icon;

    return (
        <section className="mx-auto w-full max-w-[1400px] px-4 py-16 sm:px-8 lg:px-12">

            <div className="mb-3 flex flex-col items-center gap-2 text-center text-xs font-bold uppercase tracking-[0.2em] text-[#287C9E]">
                <div className="flex items-center gap-2">
                    <span className="h-[2px] w-9 rounded-full bg-[#287C9E]" />
                    Department Updates
                    <span className="h-[2px] w-9 rounded-full bg-[#287C9E]" />
                </div>
            </div>

            <h2 className="mb-12 text-center text-3xl font-extrabold tracking-tight text-[#123B70] sm:text-4xl lg:text-5xl">
                Department{" "}
                <span className="text-[#2563EB]">
                    Updates
                </span>
            </h2>

            {/* TWO COLUMN LAYOUT */}
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.85fr_1.5fr] lg:gap-12">

                {/* LEFT MENU */}
                <div className="space-y-3">

                    {menuItems.map((item) => {
                        const isActive = activeItem === item.id;
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.id}
                                className={`overflow-hidden rounded-xl transition-all duration-300 ${isActive
                                    ? "border-[#123B70]/30 bg-[#123B70]/[0.05] shadow-md"
                                    : "bg-[#fff] hover:border-[#287C9E]/50"
                                    }`}
                            >
                                <button
                                    onClick={() => setActiveItem(item.id)}
                                    aria-expanded={isActive}
                                    className="flex w-full items-center justify-between cursor-pointer gap-3 px-1 py-2 text-left sm:px-5"
                                >
                                    <div className="flex items-center gap-4">
                                        <div
                                            className={`flex h-11 w-11 items-center justify-center rounded-lg ${isActive
                                                ? "bg-[#123B70] text-white"
                                                : "bg-[#123B70]/[0.07] text-[#123B70]"
                                                }`}
                                        >
                                            <Icon size={21} />
                                        </div>

                                        <div>
                                            <h3 className="font-bold text-[#123B70]">
                                                {item.title}
                                            </h3>

                                            <p className="mt-1 text-xs text-gray-500">
                                                {item.subtitle}
                                            </p>
                                        </div>
                                    </div>

                                    <div
                                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${isActive
                                            ? "bg-[#123B70] text-white"
                                            : "bg-gray-100 text-[#123B70]"
                                            }`}
                                    >
                                        {isActive ? (
                                            <Minus size={18} />
                                        ) : (
                                            <Plus size={18} />
                                        )}
                                    </div>
                                </button>
                            </div>
                        );
                    })}
                </div>

                {/* RIGHT CONTENT */}
                <div
                    key={selectedItem.id}
                    className="rounded-2xl p-5 animate-[fadeIn_0.4s_ease] sm:p-8"
                >
                    {/* HEADING */}
                    <div className="mb-5 border-b border-gray-200 bg-[#123b70] pb-5">
                        <div className="mb-2 flex items-center gap-2 text-[#287C9E]">
                            {/* <ActiveIcon size={20} /> */}
                            <span className="text-xs font-bold uppercase tracking-widest">
                                {selectedItem.subtitle}
                            </span>
                        </div>

                        <h3 className="pl-4 text-xl font-bold leading-wider text-white pt-2 sm:text-lg">
                            {selectedItem.title}
                        </h3>
                        {/* 
                            <p className="mt-2 text-sm leading-6 text-gray-600">
                                {selectedItem.description}
                            </p> 
                        */}
                    </div>

                    {/* NUMBER OF RECORDS */}
                    <div className="mb-3 flex items-center justify-between">  
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#123B70]">
                            {selectedItem.items?.length || 0} Records
                        </span>
                    </div>

                    {/* LIST ROWS */}
                    <div className="divide-y divide-gray-200 max-h-[400px] overflow-y-auto">
                        {selectedItem.items?.map((item, index) => (
                            <div
                                key={index}
                                className="group flex items-center gap-3 px-2 py-2 transition hover:bg-blue-50 sm:px-3"
                            >
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#123B70]/[0.07] text-xs font-bold text-[#123B70] group-hover:bg-[#123B70] group-hover:text-white">
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                <div className="min-w-0 flex-1">
                                    {item.date && (
                                        <p className="mt-1 font-semibold text-xs text-[#2563eb]">
                                        {item.date}
                                        </p>
                                    )}   
                                    <h4 className="text-sm leading-6 text-gray-500 sm:text-base">
                                        {item.title}
                                    </h4>                      
                                </div>

                                <ArrowRight
                                    size={17}
                                    className="shrink-0 text-[#287C9E] transition-transform group-hover:translate-x-1"
                                />
                            </div>
                        ))}
                    </div>

                    {/* VIEW MORE */}
                    <div className="mt-5 border-t border-gray-200 pt-5 text-right">
                        <button className="inline-flex items-center gap-2 text-sm font-bold text-gray-600 transition hover:text-[#287C9E]">
                            View All {selectedItem.title}
                            <ArrowRight size={17} />
                        </button>
                    </div>
                </div>

            </div>
        </section>
    );
}
