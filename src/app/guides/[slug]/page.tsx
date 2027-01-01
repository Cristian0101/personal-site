import Link from "next/link";
import { TitleEnding } from "@/components/site/TitleEnding";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/monochrome/Mark";
import { Newsletter } from "@/components/site/Newsletter";
import { FieldExercise } from "./FieldExercise";
import { ReadingProgress } from "@/components/site/ReadingProgress";
import { guides, guidePath, numberLabel } from "@/lib/field-guides";
import { guideText } from "@/lib/guide-text";
import { graphSchema, PERSON_ID, personSchema, SITE_URL } from "@/lib/seo";
import { CopyLink } from "./CopyLink";

type GuidePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

function bySlug(slug: string) {
  const guide = guides.find((entry) => entry.slug === slug);
  if (!guide) notFound();
  return guide;
}

export async function generateMetadata({ params }: GuidePageProps) {
  const { id, title } = bySlug((await params).slug);
  const description = guideText(id).intro;
  const url = guidePath(id);
  return {
    title: title + " — Cristian Sanchez-Aguilera",
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description, url },
  };
}

export default async function FieldGuide({ params }: GuidePageProps) {
  const guide = bySlug((await params).slug);
  const index = guides.indexOf(guide);
  const { intro, sections, time } = guideText(guide.id);
  const next = guides[index + 1];
  const schema = graphSchema(personSchema, {
    "@type": "Article",
    headline: guide.title,
    description: intro,
    author: { "@id": PERSON_ID },
    url: SITE_URL + guidePath(guide.id),
  });
  return (
    <main id="main" className="blog-doc guide-doc article-doc">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="guide-links">
        <Link href="/guides">
          <Arrow dir="left" /> All field guides
        </Link>
        <CopyLink />
      </div>
      <div className="guide-top">
        <p className="blog-doc__label">
          Field guide {numberLabel(index)} · {guide.topic}
        </p>
        <h1>
          <TitleEnding title={guide.title} ending={guide.ending} />
        </h1>
        <ReadingProgress key={guide.id} id={"field-" + guide.id}>
          Cristian Sanchez-Aguilera · {time}
        </ReadingProgress>
      </div>
      <article className="field-body" data-reading-body tabIndex={-1}>
        <p>{intro}</p>
        {sections.map(([heading, text]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p>{text}</p>
          </section>
        ))}
      </article>
      <FieldExercise id={guide.id} />
      <Link className="guide-next" href={next ? guidePath(next.id) : "/now"}>
        <span className="blog-doc__label">{next ? "Next guide" : "Keep reading"}</span>
        <span>
          {next ? next.title : "What I’m working on now"} <Arrow />
        </span>
      </Link>
      <Newsletter />
    </main>
  );
}
