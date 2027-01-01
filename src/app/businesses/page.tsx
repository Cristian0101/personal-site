import Link from "next/link";
import { CompanyHeading, Companies } from "@/components/monochrome/Directory";
import { Arrow } from "@/components/monochrome/Mark";
import { BuildingBoard } from "@/components/site/BuildingBoard";
import { graphSchema, personSchema, PERSON_ID, SITE_URL } from "@/lib/seo";
import { platforms, consulting } from "@/lib/platforms";
export const metadata = {
  title: "Businesses — Northmark",
  description: "Software and education for people who sell and build.",
  alternates: { canonical: "/businesses" },
  openGraph: { title: "Businesses — Northmark", url: "/businesses" },
};
export default function Businesses() {
  const schema = graphSchema(personSchema, {
    "@type": "CollectionPage",
    url: SITE_URL + "/businesses",
    name: "Businesses — Northmark",
    about: { "@id": PERSON_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: [...platforms, { name: "Northmark Consulting", href: consulting }].map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
        url: p.href,
      })),
    },
  });
  return (
    <main id="main" className="business-doc">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="mono section business-main">
        <CompanyHeading as="h1" />
        <div className="directory-intro">
          <p>Software and education for people who sell and build.</p>
          <Link className="underline" href="/northmark">
            Read my founder’s letter <Arrow />
          </Link>
        </div>
        <Companies />
      </section>
      <section className="project-index" id="projects">
        <p className="blog-doc__label">Project archive</p>
        <h2>What I’ve <em>worked on.</em></h2>
        <BuildingBoard />
        <div className="blog-footer">
          <Link href="/about">How I build →</Link>
          <Link href="/blog">Read Origin →</Link>
        </div>
      </section>
    </main>
  );
}
