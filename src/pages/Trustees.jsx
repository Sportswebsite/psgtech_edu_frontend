
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Header from "../components/Header.jsx";

const history = [
    {
        year: "1926 - 1947",
        title: "PSG Rangaswami Naidu",
        image: "/assets/Trustees/psgrangaswamynaidu.gif",
        description: "Managing Trustee"
    },
    {
        year: "1947 - 1949",
        title: "PSG Ganga Naidu",
        image: "/assets/Trustees/psgganganaidu.gif",
        description: "Managing Trustee"
    },
    {
        year: "1949 - 1972",
        title: "G.R.Govindarajulu",
        image: "/assets/Trustees/grg.gif",
        description: "Managing Trustee"
    },
    {
        year: "1972 - 1978",
        title: "Professor G.R. Damodaran",
        image: "/assets/Trustees/grd.gif",
        description: "Managing Trustee"
    },
    {
        year: "1978 - 1990",
        title: "G.Varadaraj",
        image: "/assets/Trustees/gvarada.gif",
        description: "Managing Trustee"
    },
    {
        year: "1990 - 2000",
        title: "G.R.Karthikeyan",
        image: "/assets/Trustees/gkarthi.gif",
        description: "Managing Trustee"
    },
    {
        year: "2000 - 2005",
        title: "V.Rajan",
        image: "/assets/Trustees/vrajan.gif",
        description: "Managing Trustee"
    },
    {
        year: "2005 - 2011",
        title: "G. Rangaswamy",
        image: "/assets/Trustees/grangaswamy.jpg",
        description: "Managing Trustee"
    },
    {
        year: "2011 - Present",
        title: "Shri. L. GOPALAKRISHNAN",
        image: "/assets/Trustees/gopalakrishnan.jpg",
        description: "Managing Trustee"
    }
];

// Position of all 9 photographs
const photoPositions = [
    { left: 50, top: 13, size: 14 },
    { left: 19, top: 34, size: 15 },
    { left: 81, top: 34, size: 15 },
    { left: 7, top: 61, size: 14 },
    { left: 30, top: 72, size: 14 },
    { left: 70, top: 72, size: 14 },
    { left: 93, top: 61, size: 14 },
    { left: 31, top: 16, size: 13 },
    { left: 69, top: 16, size: 18 }
];

function HeritageTreeSVG() {
    const leaves = [
        [65, 210, -35], [95, 165, 25], [125, 195, -25],
        [155, 120, 30], [185, 150, -30], [210, 90, 25],
        [240, 135, -30], [275, 75, 30], [305, 115, -25],
        [340, 55, 25], [375, 105, -30], [405, 65, 25],
        [440, 120, -25], [475, 85, 30], [505, 145, -30],
        [540, 105, 25], [570, 165, -25], [605, 200, 30],
        [85, 280, 25], [130, 265, -30], [180, 240, 25],
        [225, 195, -25], [270, 175, 30], [315, 155, -25],
        [365, 155, 25], [410, 185, -30], [460, 220, 25],
        [510, 260, -25], [565, 280, 30], [615, 270, -25],
        [115, 345, -25], [170, 315, 30], [220, 285, -25],
        [480, 290, 25], [535, 320, -30], [590, 350, 25],
        [250, 115, 20], [450, 110, -20], [320, 90, 25],
        [385, 90, -25], [145, 210, 25], [555, 210, -25]
    ];

    return (
        <svg
            viewBox="0 0 700 650"
            className="absolute inset-0 h-full w-full"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid meet"
        >
            <defs>
                <linearGradient id="heritageTrunk" x1="350" y1="100" x2="350" y2="650" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#9c671269" />
                    <stop offset="55%" stopColor="#9c671269" />
                    <stop offset="100%" stopColor="#9c671269" />
                </linearGradient>

                <linearGradient id="heritageBranch" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#9c671269" />
                    <stop offset="100%" stopColor="#9c671269" />
                </linearGradient>

                <linearGradient id="heritageLeaf" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#9c671269" />
                    <stop offset="100%" stopColor="#9c671269" />
                </linearGradient>
            </defs>

            {/* Main tree trunk */}
            <path
                d="M300 630 C345 570 320 510 335 445 C300 385 225 335 125 290 C230 325 295 365 340 410 C330 310 325 235 350 125 C375 235 370 310 360 410 C405 355 475 315 580 280 C480 340 415 390 375 455 C390 525 365 585 420 630Z"
                fill="url(#heritageTrunk)"
            />

            {/* Main branches */}
            <g fill="none" stroke="url(#heritageBranch)" strokeLinecap="round" strokeLinejoin="round">
                <path d="M340 420 Q260 355 205 260 Q160 210 100 195" strokeWidth="17" />
                <path d="M340 350 Q275 285 265 180 Q245 125 205 95" strokeWidth="13" />
                <path d="M330 300 Q285 225 290 135" strokeWidth="10" />
                <path d="M285 365 Q210 320 120 325" strokeWidth="9" />
                <path d="M230 280 Q180 245 150 175" strokeWidth="7" />
                <path d="M265 190 Q220 150 185 125" strokeWidth="6" />
                <path d="M290 220 Q280 160 270 110" strokeWidth="6" />

                <path d="M360 420 Q440 355 495 260 Q540 210 600 195" strokeWidth="17" />
                <path d="M360 350 Q425 285 435 180 Q455 125 495 95" strokeWidth="13" />
                <path d="M370 300 Q415 225 410 135" strokeWidth="10" />
                <path d="M415 365 Q490 320 580 325" strokeWidth="9" />
                <path d="M470 280 Q520 245 550 175" strokeWidth="7" />
                <path d="M435 190 Q480 150 515 125" strokeWidth="6" />
                <path d="M410 220 Q420 160 430 110" strokeWidth="6" />
            </g>

            {/* Leaves */}
            <g fill="url(#heritageLeaf)" stroke="#9c671269" strokeWidth="1">
                {leaves.map(([x, y, r], i) => (
                    <path
                        key={i}
                        d="M0 -17 C-17 -8 -18 8 0 18 C18 8 17 -8 0 -17Z"
                        transform={`translate(${x} ${y}) rotate(${r})`}
                    />
                ))}
            </g>

            {/* Leaf veins */}
            <g stroke="#9c671269" strokeWidth="1" opacity=".7">
                {leaves.map(([x, y, r], i) => (
                    <path
                        key={i}
                        d="M0 -12 L0 13"
                        transform={`translate(${x} ${y}) rotate(${r})`}
                    />
                ))}
            </g>

            {/* Trunk details */}
            <g fill="none" stroke="#9c671269" strokeWidth="2" opacity=".35">
                <path d="M340 610 Q325 530 350 460 Q335 400 345 345" />
                <path d="M365 605 Q390 525 370 460 Q390 410 370 375" />
                <path d="M330 440 Q290 400 275 375" />
                <path d="M375 445 Q420 395 440 375" />
            </g>

            {/* Roots */}
            <g fill="none" stroke="#9c671269" strokeWidth="9" strokeLinecap="round">
                <path d="M325 610 Q255 625 180 635" />
                <path d="M350 610 Q345 625 320 635" />
                <path d="M390 610 Q465 625 535 635" />
            </g>

            <path d="M65 635 Q350 600 635 635" stroke="#9c671269" strokeWidth="3" />
        </svg>
    );
}

function ArrowButton({ direction, onClick }) {
    const isLeft = direction === "left";

    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={isLeft ? "Previous year" : "Next year"}
            className="
        flex h-10 w-10 shrink-0 items-center justify-center
        rounded-full bg-[#123B70] text-white
        shadow-lg transition-all duration-300
        hover:scale-110 hover:bg-[#287C9E]
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-[#B18A4B] focus-visible:ring-offset-2
      ">
            <svg
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                {isLeft ? (
                    <path d="M15 18l-6-6 6-6" />
                ) : (
                    <path d="M9 18l6-6-6-6" />
                )}
            </svg>
        </button>
    );
}

export default function HeritageTree() {
    const [activeIndex, setActiveIndex] = useState(8);
    const active = history[activeIndex];

    const previous = () => {
        setActiveIndex(i => i === 0 ? history.length - 1 : i - 1);
    };

    const next = () => {
        setActiveIndex(i => i === history.length - 1 ? 0 : i + 1);
    };

    return (
        <>
            {/* PSG WEBSITE HEADER */}
            <Header />

            <section
                id="heritage"
                className="
            relative isolate flex flex-col
            overflow-hidden bg-[#e5c59e7d]
            px-4 py-5 sm:px-7
            min-h-screen
            lg:min-h-[760px]
        "
            >
                {/* Campus background */}
                <div
                    className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-[0.3] grayscale"
                    style={{ backgroundImage: "url('/assets/building.webp')" }}
                />

                <div className="pointer-events-none absolute inset-0 -z-10 bg-white/50" />

                <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-col">

                    {/* Heading */}
                    <header className="mb-20 mt-20 shrink-0 text-center lg:mb-20 lg:mt-15">
                        <div className="flex items-center justify-center gap-4">
                            <span className="hidden h-[2px] w-20 bg-[#A78345] sm:block" />

                            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A78345] sm:text-xs md:text-sm pb-4">
                                Our Heritage & Legacy
                            </span>

                            <span className="hidden h-[2px] w-20 bg-[#A78345] sm:block" />
                        </div>
                        <h2 className="text-3xl font-extrabold tracking-tight text-[#123B70] sm:text-4xl">
                             Managing Trustees <span className="text-[#70562A] font-extrabold">of</span><span className="text-[#2563EB]"> PSG & Sons' Charities</span>
                        </h2>
                       
                    </header>

                    {/* Main layout */}
                    <div className="mt-2 grid items-center gap-5 lg:grid-cols-[1.55fr_0.85fr] lg:gap-6">

                        {/* LEFT TREE */}
                        <div className="relative mx-auto w-full max-w-[650px]">

                            {/* Desktop tree */}
                            <div className="relative hidden aspect-[1.08/1] w-full md:block">

                                <HeritageTreeSVG />

                                {/* Nine photos */}
                                {history.map((item, index) => {
                                    const pos = photoPositions[index];
                                    const selected = activeIndex === index;

                                    return (
                                        <button
                                            key={item.year}
                                            type="button"
                                            onClick={() => setActiveIndex(index)}
                                            aria-label={`View ${item.year}`}
                                            style={{
                                                left: `${pos.left}%`,
                                                top: `${pos.top}%`,
                                                width: `${pos.size}%`
                                            }}
                                            className="
                        absolute z-20
                        flex -translate-x-1/2 -translate-y-1/2
                        flex-col items-center
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-[#A78345]
                      "
                                        >
                                            <span className={`
                        relative z-10 mb-[-4px]
                        whitespace-nowrap rounded-full
                        bg-[#123B70] px-2.5 py-1
                        text-[9px] font-bold text-white
                        shadow-md sm:px-3 sm:text-[10px]
                        ${selected ? "ring-2 bg-[#64006C] ring-[#64006C] scale-105" : ""}
                      `}>
                                                {item.year}
                                            </span>

                                            <div className={`
                        aspect-square w-full overflow-hidden
                        rounded-full border-[1px] bg-white
                        shadow-[0_5px_15px_rgba(18,59,112,0.20)]
                        transition-all duration-300
                        ${selected
                                                    ? "scale-110 border-[#fff] ring-4 ring-[#fff]/30"
                                                    : "border-white hover:scale-105"}
                      `}>
                                                <img
                                                    src={item.image}
                                                    alt={item.title}
                                                    className="h-full w-full object-cover"
                                                />
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Mobile / tablet photos */}
                            <div className="grid grid-cols-3 gap-x-3 gap-y-5 md:hidden">
                                {history.map((item, index) => (
                                    <button
                                        key={item.year}
                                        type="button"
                                        onClick={() => setActiveIndex(index)}
                                        className="flex flex-col items-center"
                                    >
                                        <span className="mb-2 rounded-full bg-[#123B70] px-2.5 py-1 text-[10px] font-bold text-white">
                                            {item.year}
                                        </span>

                                        <div
                                            className={`
                                            aspect-square w-[72px] overflow-hidden
                                            rounded-full border-[3px] shadow-md sm:w-[90px]
                                            transition-all duration-300
                                            ${activeIndex === index
                                                    ? "border-[#B18A4B] ring-2 ring-[#B18A4B]/30"
                                                    : "border-[#123B70]"
                                                }
                                        `}
                                        >
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                className="h-full w-full object-cover"
                                            />
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* RIGHT INFORMATION CARD */}
                        <div className="relative z-20 mx-auto w-full max-w-[400px]">
                            <div className="
                rounded-2xl border border-white
                bg-white/95 p-4
                shadow-[0_12px_35px_rgba(18,59,112,0.12)]
                sm:p-5 lg:p-5
              ">
                                <AnimatePresence mode="wait" initial={false}>
                                    <motion.div
                                        key={active.year}
                                        initial={{ opacity: 0, x: 15 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -15 }}
                                        transition={{ duration: 0.25 }}
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className="
                        whitespace-nowrap rounded-full
                        bg-[#123B70] px-4 py-2
                        text-sm font-bold text-white sm:text-base
                      ">
                                                {active.year}
                                            </span>

                                            <div className="h-px flex-1 bg-[#E5D8BD]" />
                                        </div>

                                        <h3 className="
                      mt-5 tracking-tight text-xl font-bold
                      leading-tight text-[#123B70] sm:text-2xl
                    ">
                                            {active.title}
                                        </h3>

                                        <p className="mt-3 text-[13px] leading-[1.7] text-[#414141] sm:text-sm">
                                            {active.description}
                                        </p>

                                        <div className="mt-5 overflow-hidden rounded-xl">
                                            <img
                                                src={active.image}
                                                alt={active.title}
                                                className="aspect-[5/5] max-h-[190px] object-cover"
                                            />
                                        </div>
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </div>

                {/* VISIBLE PREVIOUS / NEXT NAVIGATION */}
                {/* PREVIOUS / NEXT NAVIGATION */}
                {/* PREVIOUS / NEXT NAVIGATION */}
                <div className="relative z-50 mt-3 flex min-h-[48px] w-full shrink-0 items-center justify-center gap-4 pb-2">

                    <ArrowButton direction="left" onClick={previous} />

                    <div className="flex items-center gap-2.5">
                        {history.map((item, index) => (
                            <button
                                key={item.year}
                                type="button"
                                onClick={() => setActiveIndex(index)}
                                aria-label={`Go to ${item.year}`}
                                className={`
                                    rounded-full transition-all duration-300
                                    ${activeIndex === index
                                        ? "h-2.5 w-6 bg-[#A78345]"
                                        : "h-2 w-2 bg-[#C8D0DA] hover:bg-[#A78345]"}
                                    `}
                            />
                        ))}
                    </div>

                    <ArrowButton direction="right" onClick={next} />

                </div>

                {/* Bottom curved navy decoration */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-0 h-7 sm:h-10">
                    <svg
                        viewBox="0 0 1440 100"
                        preserveAspectRatio="none"
                        className="h-full w-full"
                    >
                        <path
                            d="M0 15 Q360 100 720 55 Q1080 5 1440 15 L1440 100 L0 100Z"
                            fill="#123B70"
                        />

                        <path
                            d="M0 15 Q360 100 720 55 Q1080 5 1440 15"
                            stroke="#C5A05C"
                            strokeWidth="5"
                            fill="none"
                        />
                    </svg>
                </div>
            </section>
        </>
    );
}
