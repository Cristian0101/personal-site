import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowUpRight, EnvelopeSimple, FacebookLogo, GraduationCap, LinkedinLogo,
  SquaresFour, ThreadsLogo, TiktokLogo, XLogo, YoutubeLogo,
} from "@phosphor-icons/react/dist/ssr";
import { academy, amphivia, bldr, kovranta, northmark, outflow, syntri, type Platform } from "@/lib/platforms";
import { profileLinks } from "@/lib/nav";
import { Source } from "./source";
import s from "./links.module.css";

const title = "Cristian Sanchez-Aguilera | Outflow and Northmark";
const description = "Start Outflow Free, explore Academy, read Field Notes and see what I’m building at Northmark.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/links" },
  openGraph: { title, description, url: "/links" },
  twitter: { card: "summary", title, description },
  referrer: "no-referrer",
};

function Card({ href, label, detail, icon, primary = false }: {
  href: string;
  label: string;
  detail: string;
  icon: React.ReactNode;
  primary?: boolean;
}) {
  return (
    <a className={primary ? s.primary : href === "/vault" ? `${s.card} vault-launch` : s.card}
      href={href} referrerPolicy="no-referrer">
      {icon}
      <span>{label}<small>{detail}</small></span>
      <ArrowUpRight size={19} aria-hidden />
    </a>
  );
}

function Business({ brand, detail }: { brand: Platform; detail: string }) {
  return <Card href={brand.href} label={brand.name} detail={detail}
    icon={<Image alt="" src={brand.logo} width={26} height={26} unoptimized />} />;
}

function InstagramLogo({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <defs>
        <linearGradient id="instagram" x1="0" y1="1" x2=".75" y2="0">
          <stop stopColor="#d95300" />
          <stop offset=".5" stopColor="#dc1764" />
          <stop offset="1" stopColor="#7934d4" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#instagram)" />
      <g stroke="white" strokeWidth="1.5">
        <rect x="5" y="5" width="14" height="14" rx="4" />
        <circle cx="12" cy="12" r="3.4" />
      </g>
      <circle cx="16.4" cy="7.7" r="1" fill="white" />
    </svg>
  );
}

function SubstackLogo({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M3 2h18v2H3zm0 4h18v2H3zm0 4h18v12l-9-5-9 5z" />
    </svg>
  );
}

const socials = [
  { label: "TikTok", href: "https://www.tiktok.com/@cristianvxi", Icon: TiktokLogo },
  { label: "Instagram", href: "https://www.instagram.com/cristianvxi/", Icon: InstagramLogo },
  { label: "YouTube", href: "https://www.youtube.com/@cristianxvi", Icon: YoutubeLogo },
  { label: "LinkedIn", href: profileLinks.LinkedIn, Icon: LinkedinLogo },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61566382385218", Icon: FacebookLogo },
  { label: "Substack", href: "https://cristiansanchezxvi.substack.com/", Icon: SubstackLogo },
  { label: "Threads", href: "https://www.threads.com/@cristianvxi", Icon: ThreadsLogo },
  { label: "X", href: profileLinks.X, Icon: XLogo },
];

function Socials() {
  return (
    <nav aria-label="Follow Cristian" className={s.socials}>
      <h2>Follow along</h2>
      <div>
        {socials.map(({ label, href, Icon }) => (
          <a key={label} href={href} referrerPolicy="no-referrer" aria-label={label} title={label}>
            <Icon size={26} weight={label === "X" || label === "Threads" ? "regular" : "fill"} aria-hidden />
          </a>
        ))}
      </div>
    </nav>
  );
}

export default function Links() {
  return (
    <main id="main" className={s.page}>
      <link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href="/fonts/newsreader-5611c55482296524-s.p.woff2" />
      <link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href="/fonts/newsreader-4b9bb515ce6d026f-s.p.woff2" />
      <Source />
      <div className={s.spread}>
        <div className={s.profile}>
          <Image className={s.photo} src="/monochrome/cristian-hero.webp" width={370} height={370}
            alt="" sizes="(max-width: 959px) 94px, 404px" loading="eager" />
          <h1>Cristian<br /><em>Sanchez-Aguilera</em></h1>
          <p>Break into tech sales. Learn to win customers. Build a business of your own.</p>
        </div>
        <div>
          <nav className={s.offers} aria-label="Outflow">
            <Card primary href={outflow.href} label="Start Outflow Free" detail="In five days, turn your experience into three résumé bullets, a recruiter message and an interview answer."
              icon={<Image src={outflow.logo} alt="" width={38} height={36} />} />
            <Card href="/vault" label="The Vault" detail="Free visual guides and practice for tech sales and AI."
              icon={<SquaresFour size={27} weight="bold" aria-hidden />} />
            <Card href={academy} label="Explore Outflow Academy" detail="Build your SDR profile and practice interviews with weekly group coaching. Paid program."
              icon={<GraduationCap size={26} aria-hidden />} />
            <Card href="https://outflow.academy/#field-notes" label="Get Field Notes" detail="Get hiring leads and interview tips for your first tech sales role. Free by email."
              icon={<EnvelopeSimple size={25} aria-hidden />} />
          </nav>
          <h2><Image src={northmark.logo} alt="" width={21} height={23} />Northmark businesses</h2>
          <nav className={s.businesses} aria-label="Northmark businesses">
            <Business brand={bldr} detail="Turn problems you hear on sales calls into an offer you can sell." />
            <Business brand={syntri} detail="Know who to call today and what to say based on what changed." />
            <Business brand={amphivia} detail="Match your experience to a role and see what your résumé needs to prove." />
            <Business brand={kovranta} detail="Talk through your week and get draft posts in your own voice. Early access." />
          </nav>
          <Socials />
          <Link prefetch={false} href="/" className={s.home} referrerPolicy="no-referrer">
            <Image src="/monochrome/cs.svg" width={27} height={18} alt="" /> My website
          </Link>
        </div>
      </div>
    </main>
  );
}
