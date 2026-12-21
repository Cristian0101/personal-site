export const northmark = {
  name: "Northmark",
  slug: "northmark",
  href: "https://northmarkcompany.com/",
  width: 418,
  height: 480,
};
export const consulting = "https://northmarkcompany.com/consulting";
export const academy = "https://outflow.academy/academy";
export const platforms = [
  {
    name: "Outflow",
    slug: "outflow",
    href: "https://outflow.academy/free",
    width: 480,
    height: 407,
    description: "Show a hiring manager how your experience fits the job.",
  },
  {
    name: "Amphivia",
    slug: "amphivia",
    href: "https://amphivia.app/",
    width: 480,
    height: 477,
    description: "Keep applications, interview notes and follow-ups together.",
  },
  {
    name: "Syntri",
    slug: "syntri",
    href: "https://syntriai.com/",
    width: 369,
    height: 480,
    description: "Decide who to call, why today and what to say.",
  },
  {
    name: "BLDR",
    slug: "bldr",
    href: "https://bldr.academy/",
    width: 472,
    height: 480,
    description: "Test an idea with a buyer before you build it.",
  },
] as const;
export const [outflow, amphivia, syntri, bldr] = platforms;
