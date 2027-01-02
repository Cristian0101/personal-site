import Image from "next/image";
import type { CSSProperties } from "react";
import { northmark, platforms } from "@/lib/platforms";
import { Arrow } from "./Mark";
import { EcosystemShowcase } from "./EcosystemShowcase";

function Emblem({ company }: { company: { logo: string; width: number; height: number } }) {
  return (
    <Image
      src={company.logo}
      width={company.width}
      height={company.height}
      alt=""
      unoptimized
      loading="eager"
    />
  );
}

export function Directory() {
  return (
    <nav className="directory" aria-label="Northmark and its platforms">
      <a href={northmark.href}>
        <Emblem company={northmark} />
        northmarkcompany.com <Arrow dir="ext" />
      </a>
      <div>
        {platforms.map((p) => (
          <a
            href={p.href}
            key={p.slug}
            style={{ "--brand-accent": p.accent, "--brand-rgb": p.accentRgb } as CSSProperties}
          >
            <Emblem company={p} />
            {p.name}
          </a>
        ))}
      </div>
    </nav>
  );
}

export function CompanyHeading({ as: Title = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <div className="workHead">
      <Title id="workTitle">
        <a href={northmark.href}>
          <Emblem company={northmark} />
          Northmark
        </a>
      </Title>
      {Title === "h1" && (
        <a className="underline" href={northmark.href}>
          northmark<wbr />company.com <Arrow dir="ext" />
        </a>
      )}
    </div>
  );
}

export function Companies() {
  return <EcosystemShowcase />;
}
