
export const SCHOLARSHIPS = [
  {
    slug: "state-and-central-scholarship-notifications",
    name: "State And Central Scholarship Notifications",
    summary:
      "Notifications for state and central government scholarship schemes, including fresh and renewal applications.",

    items: [
      {
        label: "Central Government Scholarship Notification",
        href: "/assets/files/scholarships/centralgovtscholarshipnotification.pdf",
        type: "pdf",
      },
      {
        label: "State Fresh Scholarship Notification",
        href: "/assets/files/scholarships/STATEFRESHSCHOLARSHIPNOTIFICATION.pdf",
        type: "pdf",
      },
      {
        label: "State Renewal Scholarship Notification",
        href: "/assets/files/scholarships/STATERENEWALSCHOLARSHIPNOTIFICATION.pdf",
        type: "pdf",
      },
     
    ],
  },
  {
    slug: "state-government-scholarship",
    name: "State Government Scholarship",
    summary: "Details of State Government Scholarship.",
    items: [
      {
        label: "BC/MBC/ DNC Renewal Instruction",
        href: "/assets/files/scholarships/BC_MBC_DNC_RENEWAL_INSTRUCTION.pdf",
        type: "pdf",
      },
      {
        label: "BC/MBC/ DNC Renewal Application Form",
        href: "/assets/files/scholarships/BC_MBC_DNC_RENEWAL_APPLICATION_FORM.pdf",
        type: "pdf",
      },
      {
        label: "BC/MBC/DNC Fresh Instruction",
        href: "/assets/files/scholarships/BC_MBC_DNC_FRESH_INSTRUCTION.pdf",
        type: "pdf",
      },
      {
        label: "BC/MBC/ DNC Fresh Application Form",
        href: "/assets/files/scholarships/BC_MBC_DNC_FRESH_APPLICATION_FORM.pdf",
        type: "pdf",
      },
      {
        label: "SC/ST/SCC Renewal Instruction",
        href: "/assets/files/scholarships/SC_ST_SCC_RENEWAL_ NSTURCTION.pdf",
        type: "pdf",
      },
      {
        label: "SC/ST/SCC Renewal Application Form",
        href: "/assets/files/scholarships/SC_ST_SCC_RENEWAL_APPLICATION_FORM.pdf",
        type: "pdf",
      },
      {
        label: "SC/ST/SCC Fresh Instruction",
        href: "/assets/files/scholarships/SC_ST_SCC_FRESH_INSTRUCTION.pdf",
        type: "pdf",
      },
      {
        label: "SC/ST/SCC Fresh Application Form",
        href: "/assets/files/scholarships/SC_ST_SCC_FRESH_APPLICATION_FORM.pdf",
        type: "pdf",
      },
      {
        label: "SC/ST TUITION FEE CONCESSION FORM (AIDED COURSES ONLY)",
        href: "/assets/files/scholarships/SC_ST_TUITION_FEE_CONCESSION_FORM.pdf",
        type: "pdf",
      },
    ],
  },
   {
    slug: "central-government-scholarship",
    name: "Central Government Scholarship",
    summary: "Details of Central Government Scholarship",
    href: "https://scholarships.gov.in/"
  },
  {
    slug: "private-scholarship",
    name: "Private Scholarship",
    summary: "Details of private scholarship opportunities.",
     items: [
      {
        label: "Foundation for Excellence",
        href: "https://ffe.org/scholarships/",
        // type: "pdf",
      },
      {
        label: "Sitaram Jindal Foundation Scholarship",
        href: "https://www.sitaramjindalfoundation.org/",
        // type: "pdf",
      },
      {
        label: "Reliance Foundation",
        href: "https://www.scholarships.reliancefoundation.org/",
        // type: "pdf",
      },
      {
        label: "Amazon Future Engineer Scholarship",
        href: "https://ffe.org/amazon-future-engineer/",
        // type: "pdf",
      },
      {
        label: "The Kotak Kanya Scholarship",
        href: "https://www.kotakeducationfoundation.org/",
        // type: "pdf",
      },
      {
        label: "SDEF India Scholarship",
        href: "https://www.swamidayanand.org/india-scholarships-2026-27",
        // type: "pdf",
      },
      {
        label: "Shiksha Shakti Scholarship",
        href: "https://www.swamidayanand.org/india-scholarships-2026-27",
        // type: "pdf",
      },
      {
        label: "SBI Platinum Jubilee Asha Scholarship",
        href: "https://www.sbiashascholarship.co.in/",
        // type: "pdf",
      },
      {
        label: "Parivartan ECSS Programmed for Undergraduate Students",
        href: "https://www.buddy4study.com/page/hdfc-bank-parivartans-ecss-programme",
        // type: "pdf",
      },
      {
        label: "Parivartan ECSS Programmed for postgraduate Students",
        href: "https://www.buddy4study.com/page/hdfc-bank-parivartans-ecss-programme",
        // type: "pdf",
      },
    ]
  },

  {
    slug: "alumni-scholarships",
    name: "Alumni Scholarships",
    items: [
       {
        label: "PROFICIENCY AWARD",
        description: "for the student who has completed the programme in the previous year and  secured the First RANK in each course.",
        // type: "pdf",
      },
      {
        label: "BEST OUTGOING STUDENT AWARD",
        description: "for the best outgoing final year student in each programme.",
        // type: "pdf",
      },
      {
        label: "KOORATHALWAR AWARD ",
        description: "Instituted in the year 1956-57 by 1957 batch students of PSG CT (First batch) in memory of their class mate Mr.S.Koorathalwar for awarding to the best outgoing student among B.E. / B.Tech final year students",
        // type: "pdf",
      },
       {
        label: "PRECITEX AWARD ",
        description: "Instituted in the year 1979 for the meritorious student in the subject, 'Spinning'.",
        // type: "pdf",
      },
    ],
  },
  {
    slug: "grd-centenary-scholarship",
    name: "GRD Centenary Scholarship",
    link: "/assets/files/scholarships/GRDscholarship.pdf",
  },
  {
    slug: "scholarships-issued-2018-19",
    name: "Scholarships issued in the Year 2018-19",
    link: "/assets/files/scholarships/issued18-19.pdf",
  },
   {
    slug: "scholarship-gallery",
    name: "Gallery",
    items: [],
  },
];

// /**
//  * scholarshipsData.js — shared source of truth for the Scholarships
//  * index (Scholarships.jsx) and the Scholarship category detail page
//  * (ScholarshipDetail.jsx). Same pattern as programmesData.js.
//  *
//  * Transcribed from the college's existing Scholarship page. The
//  * source screenshot's category list scrolled below "Scholarships
//  * issued in the Year 2018-19" — later entries weren't visible, so
//  * they're left out here rather than invented. Add them to
//  * SCHOLARSHIPS below once you have the full list.
//  *
//  * Only "State And Central Scholarship Notifications" has its
//  * sub-items (notification links) transcribed — that's the one
//  * category page the source screenshot actually showed in detail.
//  * Every other category has an empty `items` array; ScholarshipDetail
//  * renders a "coming soon" notice for those until real links are
//  * added.
//  *
//  * IMAGES
//  * `img(slug)` is only a *default-path generator* — it builds
//  * `/assets/scholarships/<slug>/banner.jpg` and `.../detail.jpg` from
//  * a slug, for categories that don't have a real photo yet.
//  *
//  * IMPORTANT: the argument to `img()` must always be the category's
//  * SLUG, never a filename — see the note in programmesData.js for
//  * what goes wrong when a filename is passed instead.
//  *
//  * Once you have a real photo for a category, override `banner`
//  * and/or `detail` directly on that entry, after the `...img(slug)`
//  * spread so it takes precedence.
//  */

// const img = (slug) => ({
//   banner: `/assets/scholarships/${slug}/banner.jpg`,
//   detail: `/assets/scholarships/${slug}/detail.jpg`,
// });

// export const SCHOLARSHIPS = [
//   {
//     slug: "state-and-central-scholarship-notifications",
//     name: "State And Central Scholarship Notifications",
//     summary:
//       "Notifications for state and central government scholarship schemes, including fresh and renewal applications.",
//     items: [
//       {
//         label: "State And Central Scholarship Notifications",
//         href: "/assets/scholarships/state-and-central-scholarship-notifications/central-government-scholarship-notification.pdf",
//       },
//       {
//         label: "State Government Scholarship",
//         href: "/assets/scholarships/state-and-central-scholarship-notifications/central-government-scholarship-notification.pdf",
//       },
//       {
//         label: "Central Government Scholarship",
//         href: "/assets/scholarships/state-and-central-scholarship-notifications/central-government-scholarship-notification.pdf",
//       },

//       {
//         label: "Private Scholarship",
//         href: "/assets/scholarships/state-and-central-scholarship-notifications/state-renewal-scholarship-notification.pdf",
//       },
//       {
//         label: "Alumni Scholarships",
//         href: "/assets/scholarships/state-and-central-scholarship-notifications/state-fresh-scholarship-notification.pdf",
//       },
//       {
//         label: "GRD Centenary Scholarship",
//         href: "/assets/scholarships/state-and-central-scholarship-notifications/state-fresh-scholarship-notification.pdf",
//       },
//       {
//         label: "Scholarships issued in the Year 2018-19",
//         href: "/assets/scholarships/state-and-central-scholarship-notifications/state-fresh-scholarship-notification.pdf",
//       },
//       {
//         label: "Gallery",
//         href: "/assets/scholarships/state-and-central-scholarship-notifications/state-fresh-scholarship-notification.pdf",
//       },
//     ],
//     ...img("state-and-central-scholarship-notifications"),
//   },
//   {
//     slug: "state-government-scholarship",
//     name: "State Government Scholarship",
//     items: [],
//     ...img("state-government-scholarship"),
//   },
//   {
//     slug: "central-government-scholarship",
//     name: "Central Government Scholarship",
//     items: [],
//     ...img("central-government-scholarship"),
//   },
//   {
//     slug: "private-scholarship",
//     name: "Private Scholarship",
//     items: [],
//     ...img("private-scholarship"),
//   },
//   {
//     slug: "alumni-scholarships",
//     name: "Alumni Scholarships",
//     items: [],
//     ...img("alumni-scholarships"),
//   },
//   {
//     slug: "grd-centenary-scholarship",
//     name: "GRD Centenary Scholarship",
//     items: [],
//     ...img("grd-centenary-scholarship"),
//   },
//   {
//     slug: "scholarships-issued-2018-19",
//     name: "Scholarships issued in the Year 2018-19",
//     items: [],
//     ...img("scholarships-issued-2018-19"),
//   },
// ];

export function getScholarship(slug) {
  return SCHOLARSHIPS.find((s) => s.slug === slug);
}