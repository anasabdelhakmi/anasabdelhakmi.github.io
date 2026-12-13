// Content for the homepage. Edit here to add news, papers or talks.

export type Paper = {
  title: string;
  meta: string;
  status: string;
  kind?: "jmp" | "pub" | "rev";
  link?: string;
  internalLink?: string;
};

export const papers: Paper[] = [
  {
    title: "When Worst-Case Isn't Robust: Secretary Problems under Model Misspecification",
    meta: "with Andrew Lim. Manuscript available on request",
    status: "Job market paper",
    kind: "jmp",
    internalLink: "/secretary-paper",
  },
  {
    title: "Dynamic Black-Litterman",
    meta: "with Andrew Lim. Operations Research, 2026",
    status: "Published",
    kind: "pub",
    link: "https://pubsonline.informs.org/doi/10.1287/opre.2024.1010",
  },
  {
    title: "Dynamic Factor Models with Forward-Looking Views",
    meta: "with Andrew Lim",
    status: "Under review",
    kind: "rev",
    link: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5486366",
  },
  {
    title: "Brownian Bridge from Noisy Observations",
    meta: "with Andrew Lim",
    status: "In preparation",
  },
  {
    title: "Personalized Learning in Partially Observable Environments",
    meta: "with Jussi Keppo and Hong Ming Tan. Industrial project with a major airline",
    status: "Work in progress",
  },
];

export type Talk = { title: string; venues: string[]; video?: string };

export const talks: Talk[] = [
  {
    title: "When Worst-Case Isn't Robust",
    venues: [
      "Singapore Analytics and Operations Management Day, Oct 2025",
      "NUS Next-Gen Scholar's Symposium, Sep 2025",
      "INFORMS International, Singapore, Jul 2025",
      "INFORMS APS, Atlanta, Jul 2025",
    ],
  },
  {
    title: "Dynamic Factor Models with Forward-Looking Views",
    venues: [
      "Quantitative Finance Workshop, SMU, Jul 2025",
      "INFORMS International, Singapore, Jul 2025",
      "INFORMS Annual Meeting, Seattle, Oct 2024",
    ],
  },
  {
    title: "Dynamic Black-Litterman",
    venues: [
      "INFORMS APS Market Showcases, Seattle, Oct 2024",
      "Quantitative Finance Workshop, SMU, Jul 2024",
      "Mathematics & Decisions Conference and IRIS Seminar, UM6P, Dec 2023",
      "INFORMS APS, Nancy, Jun 2023",
    ],
    video: "https://youtu.be/0XsvzKQcBwQ",
  },
  {
    title: "Personalized Learning in Partially Observable Environments",
    venues: ["INFORMS Annual Meeting, Phoenix, Oct 2023"],
  },
];

export const teaching = [
  { role: "Instructor", course: "DAO1704 Decision Analytics using Spreadsheets", detail: "Undergraduate core, NUS Business School, Fall 2024" },
  { role: "Teaching assistant", course: "DBA3803 Predictive Analytics in Business", detail: "Undergraduate core, NUS Business School, Spring 2024" },
  { role: "Teaching assistant", course: "BDC6112 Stochastic Processes", detail: "PhD core, NUS Business School, Fall 2022" },
];
