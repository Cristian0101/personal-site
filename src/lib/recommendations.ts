import { library } from "./reading";

export const recommendations = [
  {
    tool: "Interview Prep Scorecard",
    slug: "interview-prep-scorecard",
    reading: "How I got into tech sales",
    url: "/blog/take-a-walk-with-me",
  },
  {
    tool: "Daily BDR Checklist",
    slug: "sdr-bdr-daily-checklist",
    reading: library.ae[0],
    url: "#guide-ae",
  },
  {
    tool: "Cold Call Practice Scorecard",
    slug: "cold-call-practice-scorecard",
    reading: "What I’m learning as an Account Executive",
    url: "/now#on-the-job",
  },
  {
    tool: "TAM Segmentation Worksheet",
    slug: "tam-segmentation-worksheet",
    reading: "From BDR to BLDR",
    url: "/northmark#path",
  },
  {
    tool: "Cold Email Teardown Checklist",
    slug: "cold-email-teardown-checklist",
    reading: library.future[0],
    url: "#guide-future",
  },
] as const;
