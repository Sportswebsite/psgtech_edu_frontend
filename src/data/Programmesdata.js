/**
 * programmesData.js — shared source of truth for the Programmes index
 * (Programmes.jsx) and the Programme detail page (ProgrammeDetail.jsx).
 *
 * Transcribed from the college's existing Programmes page. Two notes
 * on completeness:
 *
 * 1. In the source screenshot, the postgraduate list was partly
 *    covered by an open "Academics" dropdown panel, so several
 *    entries were only visible as fragments (e.g. "…ngineering",
 *    "…Cybersecurity", "…ance and Engineering", "…eal-Time Systems",
 *    "…ngineering Design") — those aren't guessable, so they're left
 *    out here rather than invented. Add them to PROGRAMMES below once
 *    you have the full names.
 * 2. The "Postgraduate Programmes in Science" section was cut off
 *    after its first entry (Applied Mathematics) in the screenshot —
 *    same situation, add the rest when you have them.
 *
 * Only Automobile Engineering has real detail copy (coordinator,
 * accreditation, description) — that's the one page the source
 * screenshots actually showed in detail. Every other entry uses the
 * same template with those fields left out, so the detail page still
 * renders cleanly; fill them in as real content becomes available.
 *
 * IMAGES
 * `img(slug)` is only a *default-path generator* — it builds
 * `/assets/programmes/<slug>/young-handsome-business-man-car-showrrom.jpg`
 * (banner) and `/assets/programmes/<slug>/worker-fixes-damaged-car-motor-using-vr.jpg`
 * (detail) from a slug, for programmes that don't have a real photo yet.
 *
 * IMPORTANT: the argument to `img()` must always be the programme's
 * SLUG, never a filename. Passing a filename in its place produces a
 * broken, doubly-nested path, e.g. calling `img("worker-fixes-damaged-
 * car-motor-using-vr")` builds
 * `/assets/programmes/worker-fixes-damaged-car-motor-using-vr/worker-fixes-damaged-car-motor-using-vr.jpg`
 * — a folder that doesn't exist. This is exactly what broke the
 * Automobile Engineering detail image: `banner` was overridden right
 * after the `img(...)` call (masking the bug there), but `detail` was
 * left pointing at that broken nested path, which is why the detail
 * page's image was rendering broken with the fallback alt text.
 *
 * Once you have a real photo for a programme, override `banner`
 * and/or `detail` directly on that entry, after the `...img(slug)`
 * spread so it takes precedence — see automobile-engineering below,
 * which now points its banner at the real uploaded photo while its
 * detail image falls back to the correctly-generated default
 * placeholder path (using the real slug, not a filename).
 *
 * NOTE ON CASING: the real uploaded assets live under
 * `/assets/Programmes/` (capital P, flat — no per-slug subfolder),
 * while every generated default path uses `/assets/programmes/`
 * (lowercase, nested by slug). This works fine on case-insensitive
 * filesystems (e.g. local Windows dev), but will 404 on a
 * case-sensitive production host (Linux/Vercel/Netlify/etc). If
 * images still don't load after deploying, check that the real
 * `/assets/Programmes/` folder's casing matches exactly what's
 * referenced here, or better, rename it to lowercase `programmes` to
 * match the rest of the codebase's convention.
 */

const img = (slug) => ({
  banner: `/assets/programmes/${slug}/young-handsome-business-man-car-showrrom.jpg`,
  detail: `/assets/programmes/${slug}/worker-fixes-damaged-car-motor-using-vr.jpg`,
});

export const LEVELS = {
  ug: { label: "Undergraduate Programmes", degree: "B.E. / B.Tech" },
  pg: { label: "Postgraduate Programmes", degree: "M.E. / M.Tech" },
  research: { label: "Research Programmes", degree: "Ph.D" },
};

export const PROGRAMME_CATEGORIES = {
  ug: [
    { key: "engineering", label: "Engineering", degree: "B.E. / B.Tech" },
    { key: "science", label: "Science", degree: "B.Sc." },
  ],
  pg: [
    { key: "engineering", label: "Engineering", degree: "M.E. / M.Tech" },
    { key: "science", label: "Science", degree: "M.Sc." },
    { key: "mca", label: "Post Graduate Programme in Computer Application", degree: "M.C.A." },
    { key: "mba", label: "Post Graduate Programmes in Management", degree: "M.B.A." },
  ],
   research: [
    { key: "research", label: "Research", degree: "Ph.D" },
  ],
};

export const PROGRAMMES = [
  // ---- Undergraduate ----
  {
    slug: "automobile-engineering",
    name: "Automobile Engineering",
    level: "ug",
    category:"engineering",
    since: "1999",
    coordinator: "Dr. Karthikeyan P",
    accreditation: "Accredited up to 30/06/2028",
    description:
      "BE Automobile Engineering is a 4-year programme that provides the fundamentals of automobile engineering covering all aspects of design, manufacturing, tooling, electronics, electrical, testing, and service. The curriculum has been designed in consultation with industry experts and largely focuses on the application of theoretical knowledge gained in the classroom through skill-based training in industry-focused laboratories. Students are exposed to the latest industry practices through hands-on learning in laboratories, participation in racing competitions, and industrial visits. They are prepared for a professional career with a broad knowledge of automotive engineering adapted to new trends — hybrid propulsion, electrical vehicles, battery management, fleet management, and emissions — while offering specialisations central to the industry and research needed to meet these requirements.",
    regulationsHref:
      "/assets/programmes/automobile-engineering/regulations.pdf",
    materialsHref:
      "/assets/programmes/automobile-engineering/course-materials.pdf",
    // Real photo for the banner; detail image still falls back to the
    // default placeholder path (correctly generated using the real
    // slug, "automobile-engineering" — not a filename) until a second
    // real photo is uploaded for the detail view.
    ...img("automobile-engineering"),
    banner: "/assets/Programmes/christian-buehner-Fd6osyVbtG4-unsplash.jpg",
    detail: "/assets/Programmes/worker-fixes-damaged-car-motor-using-vr.jpg",
  },
  {
    slug: "biomedical-engineering",
    name: "Biomedical Engineering",
    level: "ug",
    category:"engineering",
     description:
      "Bio Medical Engineering is a 4-year programme that provides the fundamentals of automobile engineering covering all aspects of design, manufacturing, tooling, electronics, electrical, testing, and service. The curriculum has been designed in consultation with industry experts and largely focuses on the application of theoretical knowledge gained in the classroom through skill-based training in industry-focused laboratories. Students are exposed to the latest industry practices through hands-on learning in laboratories, participation in racing competitions, and industrial visits. They are prepared for a professional career with a broad knowledge of automotive engineering adapted to new trends — hybrid propulsion, electrical vehicles, battery management, fleet management, and emissions — while offering specialisations central to the industry and research needed to meet these requirements.",
    regulationsHref:
      "/assets/programmes/automobile-engineering/regulations.pdf",
    ...img("biomedical-engineering"),
    banner: "/assets/Programmes/national-cancer-institute-GcrSgHDrniY-unsplash.jpg",
    detail: "/assets/Programmes/national-cancer-institute-GcrSgHDrniY-unsplash.jpg",
  },
  {
    slug: "bio-technology",
    name: "Bio Technology",
    level: "ug",
    category:"engineering",
    ...img("bio-technology"),
  },
  {
    slug: "civil-engineering",
    name: "Civil Engineering",
    level: "ug",
    ...img("civil-engineering"),
     
    description:
      "civil Engineering is a 4-year programme that provides the fundamentals of automobile engineering covering all aspects of design, manufacturing, tooling, electronics, electrical, testing, and service. The curriculum has been designed in consultation with industry experts and largely focuses on the application of theoretical knowledge gained in the classroom through skill-based training in industry-focused laboratories. Students are exposed to the latest industry practices through hands-on learning in laboratories, participation in racing competitions, and industrial visits. They are prepared for a professional career with a broad knowledge of automotive engineering adapted to new trends — hybrid propulsion, electrical vehicles, battery management, fleet management, and emissions — while offering specialisations central to the industry and research needed to meet these requirements.",
    regulationsHref:
      "/assets/programmes/automobile-engineering/regulations.pdf",
    ...img("biomedical-engineering"),
    banner: "/assets/Programmes/ben-allan-BIeC4YK2MTA-unsplash.jpg",
    detail: "/assets/Programmes/raymond-yeung-hbe2OSnR4vU-unsplash.jpg",
  },
  {
    slug: "computer-science-and-engineering",
    name: "Computer Science and Engineering",
    level: "ug",
    category:"engineering",
    ...img("computer-science-and-engineering"),
     description:
      "civil Engineering is a 4-year programme that provides the fundamentals of automobile engineering covering all aspects of design, manufacturing, tooling, electronics, electrical, testing, and service. The curriculum has been designed in consultation with industry experts and largely focuses on the application of theoretical knowledge gained in the classroom through skill-based training in industry-focused laboratories. Students are exposed to the latest industry practices through hands-on learning in laboratories, participation in racing competitions, and industrial visits. They are prepared for a professional career with a broad knowledge of automotive engineering adapted to new trends — hybrid propulsion, electrical vehicles, battery management, fleet management, and emissions — while offering specialisations central to the industry and research needed to meet these requirements.",
    regulationsHref:
      "/assets/programmes/automobile-engineering/regulations.pdf",
    ...img("biomedical-engineering"),
    banner: "/assets/Programmes/cs1.jpg",
    detail: "/assets/Programmes/cs2.jpg",
  },
  {
    slug: "computer-science-and-engineering-ai-ml",
    name: "Computer Science and Engineering (AI and ML)",
    level: "ug",
    category:"engineering",
    ...img("computer-science-and-engineering-ai-ml"),
    description:
      "ai-ml Engineering is a 4-year programme that provides the fundamentals of computerscience engineering covering all aspects of design, manufacturing, tooling, electronics, electrical, testing, and service. The curriculum has been designed in consultation with industry experts and largely focuses on the application of theoretical knowledge gained in the classroom through skill-based training in industry-focused laboratories. Students are exposed to the latest industry practices through hands-on learning in laboratories, participation in racing competitions, and industrial visits. They are prepared for a professional career with a broad knowledge of automotive engineering adapted to new trends — hybrid propulsion, electrical vehicles, battery management, fleet management, and emissions — while offering specialisations central to the industry and research needed to meet these requirements.",
    regulationsHref:
      "/assets/programmes/automobile-engineering/regulations.pdf",
    ...img("biomedical-engineering"),
    banner: "/assets/Programmes/ai1.jpg",
    detail: "/assets/Programmes/ai2.jpg",
  },
  {
    slug: "electrical-and-electronics-engineering",
    name: "Electrical and Electronics Engineering",
    level: "ug",
    category:"engineering",
    ...img("electrical-and-electronics-engineering"),
  },
  {
    slug: "electronics-and-communication-engineering",
    name: "Electronics and Communication Engineering",
    level: "ug",
    category:"engineering",
    ...img("electronics-and-communication-engineering"),
  },
  {
    slug: "fashion-technology",
    name: "Fashion Technology",
    level: "ug",
     category:"engineering",
    ...img("fashion-technology"),
  },
  {
    slug: "information-technology",
    name: "Information Technology",
    level: "ug",
    category:"engineering",
    ...img("information-technology"),
  },
  {
    slug: "instrumentation-and-control-engineering",
    name: "Instrumentation and Control Engineering",
    level: "ug",
    category:"engineering",
    ...img("instrumentation-and-control-engineering"),
  },
  {
    slug: "mechanical-engineering",
    name: "Mechanical Engineering",
    level: "ug",
    category:"engineering",
    ...img("mechanical-engineering"),
  },
  {
    slug: "metallurgical-engineering",
    name: "Metallurgical Engineering",
    level: "ug",
    category:"engineering",
    ...img("metallurgical-engineering"),
  },
  {
    slug: "production-engineering",
    name: "Production Engineering",
    level: "ug",
    category:"engineering",
    ...img("production-engineering"),
  },
  {
    slug: "robotics-and-automation",
    name: "Robotics and Automation",
    level: "ug",
    category:"engineering",
    ...img("robotics-and-automation"),
  },
  {
    slug: "textile-technology",
    name: "Textile Technology",
    level: "ug",
    category:"engineering",
    ...img("textile-technology"),
  },
  {
    slug: "mechanical-engineering-sandwich",
    name: "Mechanical Engineering (Sandwich)",
    level: "ug",
    category:"engineering",
    ...img("mechanical-engineering-sandwich"),
  },

  // ----under graduate science ----
   {
    slug: "applied-science",
    name: "Applied Science",
    level: "ug",
     category:"science",
    ...img("applied-mathematics"),
  },
 {
    slug: "computer-systems-and-design",
    name: "Computer Systems and Design",
    level: "ug",
     category:"science",
    ...img("applied-mathematics"),
  },
  // ---- Postgraduate (Engineering) ----
   {
    slug: "automobile-engineering-pg",
    name: "Automotive Engineering",
    level: "pg",
    category:"engineering",
    ...img("automobile-engineering-pg"),
  },
  {
    slug: "biometrics-and-cybersecurity-pg",
    name: "Biometrics and Cybersecurity",
    level: "pg",
    category:"engineering",
    ...img("biometrics-and-cybersecurity-pg"),
  },
  {
    slug: "bio-technology-pg",
    name: "Bio Technology",
    level: "pg",
    category:"engineering",
    ...img("bio-technology-pg"),
  },
  {
    slug: "computer-science-and-engineering-pg",
    name: "Computer Science and Engineering",
    level: "pg",
    category:"engineering",
    ...img("computer-science-and-engineering-pg"),
  },
  {
    slug: "control-systems-pg",
    name: "Control Systems",
    level: "pg",
    category:"engineering",
    ...img("control-systems-pg"),
  },
  {
    slug: "embedded-real-time-systems-pg",
    name: "Embedded & Real-Time Systems",
    level: "pg",
    category:"engineering",
    ...img("embedded-real-time-systems-pg"),
  },
  {
    slug: "engineering-design-pg",
    name: "Engineering Design",
    level: "pg",
    category:"engineering",
    ...img("engineering-design-pg"),
  },
  {
    slug: "industrial-engineering-pg",
    name: "Industrial Engineering",
    level: "pg",
    category:"engineering",
    ...img("industrial-engineering-pg"),
  },
  {
    slug: "industrial-metallurgy-pg",
    name: "Industrial Metallurgy",
    level: "pg",
    category:"engineering",
    ...img("industrial-metallurgy-pg"),
  },
  {
    slug: "manufacturing-engineering-pg",
    name: "Manufacturing Engineering",
    level: "pg",
    category:"engineering",
    ...img("manufacturing-engineering-pg"),
  },
  {
    slug: "nano-science-and-technology-pg",
    name: "Nano Science and Technology",
    level: "pg",
    category:"engineering",
    ...img("nano-science-and-technology-pg"),
  },
  {
    slug: "power-electronics-and-drives-pg",
    name: "Power Electronics and Drives",
    level: "pg",
    category:"engineering",
    ...img("power-electronics-and-drives-pg"),
  },
  {
    slug: "structural-engineering-pg",
    name: "Structural Engineering",
    level: "pg",
    category:"engineering",
    ...img("structural-engineering-pg"),
  },
  {
    slug: "textile-technology-pg",
    name: "Textile Technology",
    level: "pg",
    category:"engineering",
    ...img("textile-technology-pg"),
  },
  {
    slug: "vlsi-design-pg",
    name: "VLSI Design",
    level: "pg",
    category:"engineering",
    ...img("vlsi-design-pg"),
  },
  {
    slug: "bio-technology-pg",
    name: "Bio Technology",
    level: "pg",
    category:"engineering",
    ...img("bio-technology-pg"),
  },
  {
    slug: "nano-science-and-technology-pg",
    name: "Nano Science and Technology",
    level: "pg",
    category:"engineering",
    ...img("nano-science-and-technology-pg"),
  },
  {
    slug: "textile-technology-pg",
    name: "Textile Technology",
    level: "pg",
    category:"engineering",
    ...img("textile-technology-pg"),
  },
  {
    slug: "industrial-metallurgy-pg",
    name: "ME Industrial Metallurgy",
    level: "pg",
    category:"engineering",
    ...img("industrial-metallurgy-pg"),
  },

  // ---- Postgraduate (Science) ----
  {
    slug: "applied-mathematics-pg",
    name: "Applied Mathematics (2 Years)",
    level: "pg",
     category:"science",
    ...img("applied-mathematics-pg"),
  },
 {
    slug: "computational-finance-pg",
    name: "Computational Finance [5 Years Integrated]",
    level: "pg",
    category:"science",
    ...img("applied-mathematics"),
  },
  {
    slug: "cyber-security-integrated-pg",
    name: "Cyber Security - Integrated [5 Years Integrated]",
    level: "pg",
     category:"science",
    ...img("applied-mathematics-pg"),
  },
  {
    slug: "data-science-integrated",
    name: "Data Science [5 Years Integrated]",
    level: "pg",
     category:"science",
    ...img("applied-mathematics-pg"),
  },
  {
    slug: "fashion-design-merchandising",
    name: "Fashion Design & Merchandising [5 Years Integrated]",
    level: "pg",
     category:"science",
    ...img("applied-mathematics-pg"),
  },
   {
    slug: "software-systems-integrated",
    name: "Software Systems [5 Years Integrated]",
    level: "pg",
     category:"science",
    ...img("applied-mathematics-pg"),
  },
  {
    slug: "theoretical-computer-science-integrated",
    name: "Theoretical Computer Science [5 Years Integrated]",
    level: "pg",
     category:"science",
    ...img("applied-mathematics"),
  },
   // ---- Post Graduate Programme in Computer Application ----
  {
    slug: "mca",
    name: "Master of Computer Applications",
    level: "pg",
    category:"mca",
    ...img("information-technology"),
  },
   // ---- Post Graduate Programmes in Management ----
  {
    slug: "mba",
    name: "Master of Business Administration",
    level: "pg",
    category:"mba",
    ...img("information-technology"),
  },
  {
    slug: "mba",
    name: "MBA (Waste Management & Social Entrepreneurship)",
    level: "pg",
    category:"mba",
    ...img("information-technology"),
  },
   {
    slug: "mba",
    name: "Five year Integrated MBA",
    level: "pg",
    category:"mba",
    ...img("information-technology"),
  },

// ---- Research Programmes ----
 {
    slug: "research",
    name: "PhD (FULL TIME & PART TIME)",
    level: "research",
    category:"research",
    ...img("information-technology"),
  },
];


export function getProgramme(slug) {
  return PROGRAMMES.find((p) => p.slug === slug);
}


export function programmesByLevel(level) {
  return PROGRAMMES.filter((p) => p.level === level);
}

export function programmesByCategory(level, category) {
  return PROGRAMMES.filter(
    (programme) =>
      programme.level === level &&
      programme.category === category
  );
}

export function getProgrammeDegree(programme) {
  const category = PROGRAMME_CATEGORIES[programme.level]?.find(
    (item) => item.key === programme.category
  );
  return category?.degree || LEVELS[programme.level].degree;
}
