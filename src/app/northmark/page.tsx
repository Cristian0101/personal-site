import { readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import type { Metadata } from "next";
import { Directory } from "@/components/monochrome/Directory";
import { Arrow } from "@/components/monochrome/Mark";
import { outflow, bldr } from "@/lib/platforms";
import { graphSchema, personSchema, SITE_URL, PERSON_ID } from "@/lib/seo";
import { Contents } from "./Contents";

const chapters = [
  { id: "roots", label: "Where I come from" },
  { id: "sales", label: "The first job" },
  { id: "path", label: "From BDR to BLDR" },
  { id: "plans", label: "The plan for 2027" },
  { id: "beyond", label: "Beyond 2030" },
];
const path = "/northmark";
const source = readFileSync(join(process.cwd(), "content", "Why-I-Built-Northmark.md"), "utf8")
  .trim()
  .replaceAll("\r\n", "\n");
const [intro, ...body] = source.split(/^## /m);
const [heading, byline, opening, reflection] = intro.trim().split("\n\n");
const title = heading.slice(2);
const date = byline.slice(byline.lastIndexOf(", ") + 2, -1);
const url = SITE_URL + path;
const description =
  "How a conversation on a doorstep led me into tech sales, why I started Northmark, and what I want to build by 2030 and beyond.";
export const metadata: Metadata = {
  title: title + " — Cristian Sanchez-Aguilera",
  description,
  alternates: { canonical: path },
  openGraph: { title, description, type: "article", url },
  twitter: { title, description, card: "summary" },
};
const schema = graphSchema(personSchema, {
  "@type": "Article",
  headline: title,
  url,
  mainEntityOfPage: url,
  author: { "@id": PERSON_ID },
  datePublished: "2026-12",
  description,
});

// The manuscript uses only inline links, subheads, Q&A pairs and a signed quotation.
// Render text as React children so punctuation and links survive without raw HTML.
function inline(line: string) {
  return line.split(/(\[[^\]]+\]\([^)]+\))/).map((text, i) => {
    const link = text.match(/^\[([^\]]+)\]\((https:\/\/[^)]+)\)$/);
    if (!link) return text;
    const [, label, href] = link;
    return href === SITE_URL + "/blog" ? (
      <Link key={i} href="/#origin">
        {label}
      </Link>
    ) : (
      <a key={i} href={href}>
        {label}
      </a>
    );
  });
}
function Section({ raw, id }: { raw: string; id: string }) {
  const [name, ...blocks] = raw.trim().split("\n\n");
  const firstQuestion = blocks.findIndex((p) => p.startsWith("**"));
  const quote = blocks.findIndex((p) => p.startsWith("> "));
  return (
    <section tabIndex={-1} id={id} aria-labelledby={id + "Title"}>
      <h2 id={id + "Title"}>{name}</h2>
      {blocks.slice(0, firstQuestion < 0 ? undefined : firstQuestion).map((line, i) => {
        if (line.startsWith("### ")) return <h3 key={line}>{line.slice(4)}</h3>;
        const style = quote < 0 ? undefined : ["closingThought", "signed", "credit"][i - quote];
        return (
          <p key={line} className={style}>
            {inline(line.replace(/^> /, ""))}
          </p>
        );
      })}
      {firstQuestion >= 0 && (
        <dl className="planList">
          {blocks.slice(firstQuestion).map(
            (line, i) =>
              i % 2 === 0 && (
                <div key={line}>
                  <dt>{line.slice(2, -2)}</dt>
                  <dd>{inline(blocks[firstQuestion + i + 1])}</dd>
                </div>
              ),
          )}
        </dl>
      )}
    </section>
  );
}
export default function Letter() {
  if (body.length !== chapters.length) throw new Error("Check the Northmark chapter anchors.");
  return (
    <main id="main" className="mono founderPage">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="cover" aria-labelledby="title">
        <div className="coverByline eyebrow">
          <span>
            A letter from Cristian<span className="sr-only"> Sanchez-Aguilera</span>
          </span>
          <time dateTime="2026-12">{date}</time>
        </div>
        <h1 id="title">
          {title.slice(0, title.lastIndexOf(" "))} <em>{title.slice(title.lastIndexOf(" ") + 1)}</em>
        </h1>
        <p className="opening">{opening}</p>
        <p>{reflection}</p>
      </section>
      <div className="paper">
        <div className="paperGrid">
          <Contents chapters={chapters} />
          <article className="prose" aria-labelledby="title">
            {body.map((raw, i) => (
              <Section raw={raw} id={chapters[i].id} key={chapters[i].id} />
            ))}
          </article>
        </div>
      </div>
      <section className="section nextSteps" aria-labelledby="nextTitle">
        <div>
          <h2 id="nextTitle">Where are you starting?</h2>
          <p>Pick the part of the journey you’re working on right now.</p>
        </div>
        <div className="essays">
          <a href={outflow.href}>
            I’m looking for my first sales job
            <Arrow dir="ext" />
          </a>
          <Link href="/#resources">
            I’m working toward a closing role
            <Arrow dir="right" />
          </Link>
          <a href={bldr.href}>
            I want to find my first customer
            <Arrow dir="ext" />
          </a>
          <Link href="/#origin">
            I want to follow Northmark in Origin
            <Arrow dir="right" />
          </Link>
        </div>
      </section>

      <Directory />
    </main>
  );
}
