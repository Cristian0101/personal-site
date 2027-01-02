import type { Edition } from "../editions";
export const labs = [
  {
    id: "workflow",
    title: "AI Workflow Architect",
    brand: "Northmark",
    hint: "Reorder a draft pipeline and take out an unsafe send.",
    mode: "Sequence",
    minutes: 3,
    guide: "inbound-journey",
  },
  {
    id: "objections",
    title: "Objection Arena",
    brand: "Outflow",
    hint: "Respond to a skeptical buyer and earn a clear decision.",
    mode: "Roleplay",
    minutes: 3,
    guide: "objection-matrix",
  },
  {
    id: "launch",
    title: "SaaS Launch Simulator",
    brand: "BLDR",
    hint: "Find the missing checks between a prototype and a paid seat.",
    mode: "Simulation",
    minutes: 4,
    guide: "payer-gates",
  },
  {
    id: "interview",
    title: "Interview Hot Seat",
    brand: "Outflow",
    hint: "Turn a difficult shift into an answer you can defend.",
    mode: "Interview",
    minutes: 3,
    guide: "sdr-work-sample",
  },
  {
    id: "roi",
    title: "Automation ROI",
    brand: "Northmark",
    hint: "Move the cost and review time to see when a project pays back.",
    mode: "Sensitivity test",
    minutes: 3,
    guide: "agent-scorecard",
  },
  {
    id: "discovery",
    title: "Discovery Call",
    brand: "Outflow",
    hint: "Find the real constraint behind a request for a demo.",
    mode: "Roleplay",
    minutes: 3,
    guide: "discovery-tree",
  },
  {
    id: "funnel",
    title: "Sales Funnel Diagnostic",
    brand: "Outflow",
    hint: "Follow one cohort from dial to win. Decide what to test next.",
    mode: "Diagnostic",
    minutes: 2,
    guide: "sales-math",
  },
  {
    id: "reset",
    title: "100-Day Personal Reset",
    brand: "Northmark",
    hint: "Fit a habit into a real week and check off each practice day.",
    mode: "Calendar",
    minutes: 4,
    guide: "hundred-day-map",
  },
] as const;
export type Lab = (typeof labs)[number];
export type LabId = Lab["id"];
export function labFor(e: Edition) {
  const id: LabId =
    e.pillar === "Self Improvement"
      ? "reset"
      : e.pillar === "Tech Sales"
        ? e.objective === "Land a role"
          ? "interview"
          : "funnel"
        : e.pillar === "Sales Advice"
          ? e.objective === "Run discovery" || e.objective === "Manage deals"
            ? "discovery"
            : "objections"
          : e.pillar === "BLDR"
            ? "launch"
            : e.objective === "Measure automation"
              ? "roi"
              : "workflow";
  return labs.find((l) => l.id === id)!;
}
