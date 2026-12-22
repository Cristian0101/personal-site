export const northmark = {
  name: "Northmark",
  slug: "northmark",
  href: "https://northmarkcompany.com/",
  logo: "/monochrome/logos/northmark.svg",
  width: 116,
  height: 100,
};
export const consulting = "https://northmarkcompany.com/consulting";
export const academy = "https://outflow.academy/academy";
export const platforms = [
  {
    name: "Outflow",
    slug: "outflow",
    href: "https://outflow.academy/free",
    logo: "/monochrome/logos/outflow.svg",
    width: 116,
    height: 100,
    description: "Learn how to get hired in tech sales.",
  },
  {
    name: "Amphivia",
    slug: "amphivia",
    href: "https://amphivia.app/",
    logo: "/monochrome/logos/amphivia.svg",
    width: 100,
    height: 100,
    description: "Keep applications, interview notes and follow-ups together.",
  },
  {
    name: "Syntri",
    slug: "syntri",
    href: "https://syntriai.com/",
    logo: "/monochrome/logos/syntri.svg",
    width: 84,
    height: 100,
    description: "Decide who to call, why today and what to say.",
  },
  {
    name: "BLDR",
    slug: "bldr",
    href: "https://bldr.academy/",
    logo: "/monochrome/logos/bldr.svg",
    width: 100,
    height: 100,
    description: "Turn one customer’s problem into a paid offer.",
  },
] as const;
export const [outflow, amphivia, syntri, bldr] = platforms;
