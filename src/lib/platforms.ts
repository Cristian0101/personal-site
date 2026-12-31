export const northmark = {
  name: "Northmark",
  slug: "northmark",
  href: "https://northmarkcompany.com/",
  logo: "/monochrome/logos/northmark.svg",
  width: 100,
  height: 110,
};
export const consulting = "https://northmarkcompany.com/consulting";
export const academy = "https://outflow.academy/academy";

export const platforms = [
  {
    name: "Outflow",
    slug: "outflow",
    href: "https://outflow.academy/free",
    logo: "/monochrome/logos/outflow.svg",
    width: 260,
    height: 230,
    headline: ["How do I get", "my first offer?"],
    overview:
      "If you’ve never worked in tech, start with a job you’ve already done. Outflow’s free five-day challenge helps you turn that experience into résumé bullets, a recruiter message and an interview answer.",
    cta: "Start the free challenge",
    accent: "#D99428",
    accentRgb: "217 148 40",
  },
  {
    name: "Amphivia",
    slug: "amphivia",
    href: "https://amphivia.app/",
    logo: "/monochrome/logos/amphivia.svg",
    width: 281,
    height: 288,
    headline: ["Where did I", "leave off?"],
    overview:
      "You’ve got two interviews this week. Which résumé did you send? Who promised to call back? Amphivia keeps your applications, notes and follow-ups together.",
    cta: "Explore Amphivia",
    accent: "#10B29A",
    accentRgb: "16 178 154",
  },
  {
    name: "Syntri",
    slug: "syntri",
    href: "https://syntriai.com/",
    logo: "/monochrome/logos/syntri-bird.png",
    width: 104,
    height: 128,
    headline: ["Who should I call", "today?"],
    overview:
      "I used to have six tabs open trying to answer that question. Syntri ranks your accounts, shows you what changed and helps you decide what to say on the call.",
    discovery: {
      headline: ["What changed", "for this buyer?"],
      overview:
        "Say a company just hired its first sales manager. What will they need to fix in the first 90 days? Syntri surfaces changes like that so you can bring a better question to your next call.",
    },
    cta: "Open Syntri",
    accent: "#1584FF",
    accentRgb: "21 132 255",
  },
  {
    name: "BLDR",
    slug: "bldr",
    href: "https://bldr.academy/",
    logo: "/monochrome/logos/bldr.svg",
    width: 100,
    height: 100,
    headline: ["Who would", "pay for this?"],
    overview:
      "A restaurant owner agreed to pay me $400 a month to help answer the phone. BLDR teaches you to find a problem like that, test a paid offer and build the first version with AI.",
    cta: "Explore BLDR",
    accent: "#7C3AED",
    accentRgb: "124 58 237",
  },
  {
    name: "Kovranta",
    slug: "kovranta",
    href: "https://app.kovranta.com/",
    logo: "/monochrome/logos/kovranta.webp",
    width: 256,
    height: 248,
    headline: ["Where am I", "losing buyers?"],
    overview:
      "Maybe people book a demo, then go quiet after you send a price. Kovranta helps you pick one change to try for seven days and track whether more buyers reply.",
    cta: "Open Kovranta",
    accent: "#6E7F34",
    accentRgb: "110 127 52",
  },
] as const;

export type Platform = (typeof platforms)[number];
export const [outflow, amphivia, syntri, bldr, kovranta] = platforms;
