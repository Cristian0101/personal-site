import type { library } from "./reading";
import { amphivia, bldr, consulting, kovranta, outflow, syntri } from "./platforms";

export type GuideId = keyof typeof library;

export const guides = [
  {
    id: "role",
    slug: "break-into-tech-sales",
    topic: "Getting hired",
    title: "How to break into tech sales without a degree",
    ending: "without a degree",
  },
  {
    id: "quota",
    slug: "become-a-top-bdr",
    topic: "Prospecting",
    title: "How to become a top BDR",
    ending: "a top BDR",
  },
  {
    id: "ae",
    slug: "from-sdr-to-ae",
    topic: "Closing",
    title: "How to move from SDR to AE",
    ending: "SDR to AE",
  },
  {
    id: "business",
    slug: "first-paying-customer",
    topic: "Ownership",
    title: "How to find your first paying customer",
    ending: "first paying customer",
  },
  {
    id: "future",
    slug: "beyond-2030",
    topic: "Working with AI",
    title: "Skills I’m betting on beyond 2030",
    ending: "beyond 2030",
  },
] as const;

export function guidePath(id: GuideId) {
  return "/guides/" + guides.find((entry) => entry.id === id)!.slug;
}

export const stages = [
  {
    id: "first-job",
    product: outflow.slug,
    exercise: "Try the interview exercise",
    career: 0,
    guide: "role",
    title: "Break into tech sales",
    heading: "Pick one company.",
    lead: "I’d start with one open role. Look for a sales development representative (SDR) or business development representative (BDR) position.",
    tasks: [
      "Find a role you’d apply for.",
      "Write down what the company sells.",
      "Practice a 30-second story about earning someone’s trust.",
    ],
    action: "Start the free 5-day challenge",
    href: outflow.href,
  },
  {
    id: "interviews",
    product: amphivia.slug,
    exercise: "Practice your answer",
    career: 0,
    guide: "role",
    title: "Turn interviews into an offer",
    heading: "Prepare for the call.",
    lead: "If you’ve got an interview, I’d work backward from the questions you still have about the job. You’re figuring out if you want to work there, too.",
    tasks: [
      "Save the job description and the résumé you sent.",
      "Record your answer to “Why sales?” and listen back.",
      "Ask how many reps hit quota and agree on a follow-up date.",
    ],
    action: "Track interviews in Amphivia",
    href: amphivia.href,
  },
  {
    id: "bdr",
    product: syntri.slug,
    exercise: "Plan your week",
    career: 1,
    guide: "quota",
    title: "Become a top BDR",
    heading: "Start with your last five meetings.",
    lead: "I’d ask the Account Executives who took those meetings which ones went somewhere. What did those buyers have in common?",
    tasks: [
      "Find out which meetings turned into opportunities.",
      "Pick five similar companies with a reason to talk now.",
      "Write down who you’ll call first and how you’ll open.",
    ],
    action: "Plan calls with Syntri",
    href: syntri.href,
  },
  {
    id: "ae",
    product: syntri.slug,
    exercise: "Read the SDR to AE guide",
    career: 2,
    guide: "ae",
    title: "Become an Account Executive",
    heading: "Stay for the meeting.",
    lead: "When I became an Account Executive, I had to learn what a problem was costing the buyer. I’d start practicing that on a meeting you booked.",
    tasks: [
      "Ask an AE if you can sit in on a discovery call.",
      "Write down the cost of the problem and who can approve a change.",
      "Draft the follow-up and ask the AE to review it.",
    ],
    action: "Read the SDR to AE guide",
    href: guidePath("ae"),
  },
  {
    id: "business",
    product: bldr.slug,
    exercise: "Test a business idea",
    career: 3,
    guide: "business",
    title: "Start a business",
    heading: "Find the first buyer.",
    lead: "I’d call someone who does work you understand. Ask about the last time something went wrong and what they paid to fix it.",
    tasks: [
      "Talk to three owners about the same problem.",
      "Describe one result you could deliver by hand.",
      "Offer a small paid trial and agree on what success looks like.",
    ],
    action: "Explore BLDR",
    href: bldr.href,
  },
  {
    id: "growth",
    product: kovranta.slug,
    exercise: "Explore Northmark Consulting",
    career: 4,
    guide: "future",
    title: "Grow an existing business",
    heading: "Follow up on a quote.",
    lead: "I’d pick one customer who asked for a price and never got back to you. Walk through what happened from the first call on.",
    tasks: [
      "Trace the inquiry, the quote and the last reply.",
      "Identify who owned the next step and when it was due.",
      "Try one change and check what happens on the next inquiry.",
    ],
    action: "Explore Northmark Consulting",
    href: consulting,
  },
] as const;

export type Stage = (typeof stages)[number];
export const numberLabel = (index: number) => String(index + 1).padStart(2, "0");
