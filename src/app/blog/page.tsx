import type { Metadata } from "next";

import Link from "next/link";
import { OriginLogo } from "@/components/monochrome/OriginLogo";
import { Newsletter } from "@/components/site/Newsletter";
import { fetchBeehiivIssues, newsletterConfig } from "@/lib/newsletter";
import { mergeWritings } from "@/lib/writings";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Writing — Origin",
  description:
    "Origin: notes on founder life, tech sales, systems, and building. Essays, field notes, and the weekly newsletter.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Writing — Origin",
    description: "Notes on founder life, tech sales, systems, and building.",
    url: "/blog",
    images: [{ url: "/origin/banner.jpg", width: 1024, height: 576, alt: "Origin" }],
  },
};

export default async function BlogPage() {
  const issues = await fetchBeehiivIssues();
  const writings = mergeWritings(issues);
  const archiveUrl = newsletterConfig.publicationUrl || "https://cristians-newsletter-00abb3.beehiiv.com";

  return (
    <main id="main" className="blog-doc writing-doc">
      <header className="archive-heading">
        <div>
          <p className="blog-doc__label">Selected writing</p>
          <h1>
            <OriginLogo />
          </h1>
          <p className="blog-doc__lede">My notes from the sales floor and behind the scenes at Northmark.</p>
        </div>
        <Newsletter />
      </header>
      <section className="writing-index" aria-labelledby="writing-index-title">
        <div className="writing-index__head">
          <h2 id="writing-index-title">Writing</h2>
          <div className="archive-links">
            <Link href="/guides">Field guides →</Link>
            <a href={archiveUrl} target="_blank" rel="noreferrer">
              Origin archive ↗
            </a>
          </div>
        </div>

        {writings.map((item) => {
          const className = "writing-card";
          const body = (
            <>
              <span className="writing-card__kind">
                {item.source}
                {item.readTime && <span className="writing-time">{item.readTime}</span>}
              </span>
              <span className="writing-card__copy">
                <span className="writing-card__title">
                  {item.title}
                  {item.external ? (
                    <span aria-hidden="true" className="writing-card__out">
                      {" "}
                      ↗
                    </span>
                  ) : null}
                </span>
                <span className="writing-card__sub">{item.subtitle}</span>
              </span>
              <span className="writing-card__date">{item.date}</span>
            </>
          );

          return item.external ? (
            <a key={item.id} href={item.href} target="_blank" rel="noreferrer" className={className}>
              {body}
            </a>
          ) : (
            <Link key={item.id} href={item.href} className={className}>
              {body}
            </Link>
          );
        })}
      </section>

      <footer className="blog-footer">
        <Link href="/about">My personal notebook →</Link>
        <Link href="/businesses">Businesses →</Link>
      </footer>
    </main>
  );
}
