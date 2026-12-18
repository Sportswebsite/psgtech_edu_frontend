
import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header.jsx";
import { ArrowUpRight } from "lucide-react";

const founders = [
    {
        id: 1,
        name: "P S GOVINDASWAMY NAIDU (PSG)",
        designation: "Founder",
        year: "Founder",
        legacy: "Founder",
        description:
            `The legacy of the PSG institutions founded by Shri.P.S.Govindaswamy Naidu has been handed down through several generations. Each time the baton was handed down to the successor of the Trust, these golden words, "Let there be charity, so others can share my family’s prosperity" are embedded firmly and hence the Founder’s vision has only grown richer and more profound. Education, one of the most treasured clauses in the Trust deed, attained sharper focus each growing year while each succeeding Head of Trust, carried the dreams of the Founder on their shoulders towards fulfillment of the Vision and the betterment of the Future.`,
        image: "/assets/Founders/t1.jpg",
    },
    {
        id: 2,
        name: "PSG VENKATASWAMY NAIDU",
        designation: "Founder",
        year: "1926 - 1965",
        legacy: "Founder Trustee",
        description:
            "Shri. Venkataswamy Naidu is the eldest brother of the four founder trustees.",
        image: "/assets/Founders/t2.jpg",
    },
    {
        id: 3,
        name: "PSG RANGASWAMY NAIDU",
        designation: "Founder",
        year: "1926 - 1947",
        legacy: "Managing Trustee",
        description:
            `Dewan Bahadur Rangaswamy Naidu, the visionary and first trustee of the PSG Charities, left an indelible mark on education, technology, and agriculture in the region. His innovative spirit and uncanny vision guided the establishment of the Sarvajana Higher Secondary School and PSG Polytechnic College. Notably, he initiated the unique concept of integrating education with hands-on learning at the Industrial Training Institute (IT I), a practice that continues to thrive.

Rangaswamy Naidu’s commitment extended beyond education to agriculture, where he transformed the Vedapatti Farm into a significant player in farming. Despite being non-literate, his keen observation and emulation of successful agricultural institutes contributed to increased productivity. Recognizing the importance of textile industry and education for the family business, Naidu sent the next generation abroad for exposure, enhancing their knowledge in textiles, engineering, and technology. 

A deeply religious individual, Naidu spearheaded the renovation of the Karivaradaraja Perumal Kovil and, in an egalitarian gesture, established the Peelamedu Mariamman Temple for those denied entry into mainstream places of worship. His dedication to charity manifested in the original Trust Deed, elevating the PSG Charities beyond a mere institution to a sibling with distinct status.

As the bridge among four industrious brothers who committed their time and profits to the welfare of the sibling as per the Trust Deed, Rangaswamy Naidu’s commitment to agriculture, education, and charity embodied the spirit of the PSG Charities in its formative years. His legacy endures through PSG’s hallmark strategy of combining industrial processes with educational development, making it a modern and innovative institution.`,
        image: "/assets/Founders/t3.jpg",
    },
    {
        id: 4,
        name: "PSG GANGA NAIDU",
        designation: "Founder",
        year: "1947 - 1949",
        legacy: "Managing Trustee",
        description: `Ganga Naidu, the dynamic younger brother of PSG Rangaswamy Naidu, played a pivotal role in the PSG Trust’s administration. Initially serving as the Chief Executive Officer, he later assumed the role of Managing Trustee. Known for his flamboyant personality and organizational prowess, Ganga Naidu was a versatile figure.

Ganga Naidu’s commitment to education led to the establishment of PSG Arts College, despite facing resistance. He personally donated a substantial sum to fund the college, emphasizing his dedication. When met with scepticism from A.L. Mudaliar, the Vice-Chancellor of Madras University, Ganga Naidu persuasively argued that the college was essential for the social upliftment of the region’s underprivileged.

As the architect of guidelines governing the Trust Deed’s execution, Ganga Naidu showcased his assertiveness. Unlike his quiet elder brother, he was colorful and adventurous, displaying a passion for wild horses and horse riding. Alongside, he emerged as a self-taught agricultural scientist, championing mechanized agriculture and oil engines for irrigation.

Fearless and committed to serving the poor, Ganga Naidu actively participated in politics and the nationalist movement. He championed the cause of the downtrodden, providing employment and free education.

Ganga Naidu’s social commitment extended to personally rescuing unkempt children from villages around Coimbatore, ensuring their hygiene, and enrolling them in schools run by the PSG Charity. His legacy remains a testament to his unwavering dedication to empowering the less privileged through education and social reform.`,
        image: "/assets/Founders/t4.jpg",
    },
    {
        id: 5,
        name: "PSG NARAYANASWAMY NAIDU",
        designation: "Founder",
        year: "1926 - 1938",
        legacy: "Founder Trustee",
        description:
            "Shri. Narayanswamy Naidu is the fourth brother of the four founder trustees.",
        image: "/assets/Founders/t5.jpg",
    },
];

export default function Founders() {
    return (
        <>
            <Header />

            <main className="min-h-screen bg-[#f6f3eb]">

                <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
                    <div className="grid gap-8 md:grid-cols-12 md:items-center">
                        <img
                            src="/assets/building.webp"
                            alt=""
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.14] grayscale"
                        />

                        <div className="md:col-span-5">
                            <div className="mb-3 flex items-center justify-start gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#287C9E]">
                                <span className="h-[2px] w-9 rounded-full bg-[#287C9E]"></span>
                                Our Heritage &amp; Legacy
                                <span className="h-[2px] w-9 rounded-full bg-[#287C9E]"></span>
                            </div>

                            <h2 className="text-3xl font-extrabold tracking-tight text-[#123B70] sm:text-4xl">
                                The <span className="text-[#2563EB]">Founders</span>
                            </h2>
                        </div>

                        <div className="relative overflow-hidden md:col-span-7">

                            <div className="relative z-10 grid grid-cols-[1fr_90px] items-center gap-4 sm:grid-cols-[1fr_120px] sm:gap-6">

                                <p className="text-sm leading-7 text-slate-600 md:text-base md:leading-8">
                                    The PSG family is blessed with a number of luminaries,
                                    men of impressive foresight and impeccable ability.
                                    These Managing Trustees inspired PSG &amp; Sons Charities
                                    Trust and contributed immensely to its growth.
                                </p>

                                <div className="flex justify-end">
                                    <img
                                        src="/assets/Logo.png"
                                        alt="PSG College Logo"
                                        className="h-20 w-auto object-contain sm:h-28"
                                    />
                                </div>

                            </div>
                        </div>

                    </div>
                </section>

                <section className="mx-auto max-w-7xl space-y-8 px-6 pb-2">

                    {founders.map((founder, index) => (

                        <motion.article
                            key={founder.id}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.6 }}
                            className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#e7dfd0] bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md md:grid-cols-[220px_1fr] md:gap-10 md:p-9"
                        >

                            <div className="mx-auto w-full max-w-[180px] md:mx-0 md:max-w-[200px]">
                                <div className="relative aspect-[4/5] overflow-hidden rounded-xl border-[5px] border-[#f3eee3] shadow-md">
                                    <img
                                        src={founder.image}
                                        alt={founder.name}
                                        className="h-full w-full object-cover object-top"
                                    />

                                    <div className="absolute bottom-3 left-3 rounded-lg bg-[#123B70]/90 px-3 py-2 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur-sm">
                                        {founder.legacy}
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col justify-center">

                                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#a78345]">
                                    {founder.designation}
                                </span>

                                <div className="my-4 h-[2px] w-12 bg-[#c7a568]" />

                                <h3 className="text-2xl font-semibold leading-tight text-[#123B70] md:text-3xl">
                                    {founder.name}
                                </h3>
                                {/* leading-8  for line spacing in description */}
                                <p className="mt-4 text-sm text-slate-600 md:text-base">
                                    {founder.description.split("\n\n").map((paragraph, i) => {
                                        const words = paragraph.split(" ");

                                        return (
                                            <p key={i} className="indent-8 text-justify">
                                                <span className="font-semibold text-[#123B70]">
                                                    {words[0]}
                                                </span>{" "}
                                                {words.slice(1).join(" ")}
                                            </p>
                                        );
                                    })}
                                </p>

                                <div className="mt-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[##000]">
                                    <span className="h-px w-8 bg-[#c7a568]" />
                                    {founder.year}
                                </div>

                            </div>

                        </motion.article>

                    ))}

                </section>

                <section
                    id="brothers"
                    className="
                    relative mx-auto mt-9 mb-16
                    flex min-h-[380px] w-full max-w-[1440px]
                    flex-col items-center justify-end
                    overflow-hidden px-2
                    sm:mb-20 sm:min-h-[480px] sm:px-4
                    md:min-h-[300px]
                    lg:mb-24 lg:min-h-[430px]                    
                "
                >
                    <img
                        src="/assets/Founders/flower.avif"
                        alt=""
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full object-fit grayscale opacity-20 sm:opacity-30 md:opacity-40 border-t border-[blue] md:border-t-2 lg:border-t-4"
                    />
                    {/* <img
                        src="/assets/Founders/pillar.png"
                        alt=""
                        aria-hidden="true"
                        className="
                    pointer-events-none absolute bottom-0 left-0 z-10
                    h-[65%] w-[19%] object-contain object-bottom opacity-50
                    sm:h-[80%] sm:w-[17%] sm:opacity-60
                    md:h-[90%] md:w-auto
                    lg:h-full
                    "
                    />

                    <img
                        src="/assets/Founders/pillar.png"
                        alt=""
                        aria-hidden="true"
                        className="
                    pointer-events-none absolute bottom-0 right-0 z-10
                    h-[65%] w-[19%] scale-x-[-1] object-contain object-bottom opacity-50
                    sm:h-[80%] sm:w-[17%] sm:opacity-60
                    md:h-[90%] md:w-auto
                    lg:h-full
                    "
                    /> */}

                    <img
                        src="/assets/Founders/founder.webp"
                        alt="PSG Founder"
                        loading="lazy"
                        className="
                    pointer-events-none absolute bottom-0 left-1/2 z-10
                    w-[60%] max-w-[280px] -translate-x-1/2
                    object-contain object-bottom opacity-90
                    sm:w-[20%]
                    md:w-[30%]
                    
                    "
                    />

                    <img
                        src="/assets/Founders/brothers.webp"
                        alt="The PSG Brothers"
                        loading="lazy"
                        className="
                    absolute bottom-0 left-1/2 z-20
                    w-[92%] max-w-[550px] -translate-x-1/2
                    object-contain object-bottom drop-shadow-xl
                    sm:w-[85%] sm:max-w-[650px]
                    md:w-[78%] md:max-w-[850px]
                    lg:w-[85%] lg:max-w-[850px]
                    "
                    />
                </section>

                <div className="h-20 bg-[] md:h-24 lg:h-32" /> 

            </main>
        </>
    );
}
