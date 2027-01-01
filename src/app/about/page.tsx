import { Notebook } from "./Notebook";
import Link from "next/link";
import { SITE_URL, personSchema, graphSchema, PERSON_ID } from "@/lib/seo";
export const metadata = {
  title: "Personal notebook — Cristian Sanchez-Aguilera",
  alternates: { canonical: "/about" },
  openGraph: { title: "Personal notebook", url: "/about" },
};
export default function About() {
  const profile = graphSchema(personSchema, {
    "@type": "AboutPage",
    url: SITE_URL + "/about",
    mainEntity: { "@id": PERSON_ID },
  });
  return (
    <main className="notebook blog-doc" id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }} />
      <p className="blog-doc__label">Personal notebook</p>
      <h1>
        <span>Cristian</span> <em>Sanchez-Aguilera</em>
      </h1>
      <Notebook />
      <div className="blog-footer">
        <Link href="/businesses">Businesses →</Link>
        <Link href="/blog">Read Origin →</Link>
      </div>
    </main>
  );
}
