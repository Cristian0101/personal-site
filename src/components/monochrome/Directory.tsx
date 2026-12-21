import Image from "next/image";
import { consulting, northmark, platforms } from "@/lib/platforms";
import { Arrow } from "./Mark";

function Emblem({ company }: { company: typeof northmark }) {
  return (
    <Image
      src={"/monochrome/logos/" + company.slug + ".webp"}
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
          <a href={p.href} key={p.slug}>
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
      <a className="underline" href={northmark.href}>
        northmarkcompany.com <Arrow dir="ext" />
      </a>
    </div>
  );
}
export function Companies() {
  return (
    <>
      <div className="companies">
        {platforms.map((p) => (
          <a href={p.href} key={p.slug}>
            <Emblem company={p} />
            <strong>
              {p.name} <Arrow dir="ext" />
            </strong>
            <span>{p.description}</span>
          </a>
        ))}
      </div>
      <div className="consult">
        <p>Already have customers? Find out where sales fall through.</p>
        <a href={consulting} className="underline">
          Northmark Consulting <Arrow dir="ext" />
        </a>
      </div>
    </>
  );
}
