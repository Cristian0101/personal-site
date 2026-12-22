import Link from "next/link";
import { Arrow } from "@/components/monochrome/Mark";
import { guides, guidePath, numberLabel } from "@/lib/field-guides";
import { guideText } from "@/lib/guide-text";

export const metadata = {
  title: "Field guides — Cristian Sanchez-Aguilera",
  description:
    "How to get your first interview, hit quota, become an Account Executive and find a customer of your own.",
  alternates: { canonical: "/guides" },
  openGraph: { title: "Field guides — Cristian Sanchez-Aguilera", url: "/guides" },
};

export default function Guides() {
  return (
    <main id="main" className="guide-index">
      <div className="guide-intro">
        <h1>
          Field <em>guides.</em>
        </h1>
        <p>
          What I’d practice before the interview, the next sales call and the first conversation with a
          customer of my own.
        </p>
      </div>
      <ol className="guide-list">
        {guides.map((guide, i) => (
          <li key={guide.id}>
            <Link href={guidePath(guide.id)}>
              <span className="guide-no">{numberLabel(i)}</span>
              <span className="guide-topic">{guide.topic}</span>
              <span className="guide-name">{guide.title}</span>
              <span className="guide-time">{guideText(guide.id).time}</span>
              <Arrow />
            </Link>
          </li>
        ))}
      </ol>
      <div className="guide-links">
        <Link href="/start">
          Find your next step <Arrow />
        </Link>
        <Link href="/resources#free-tools">
          All free tools <Arrow />
        </Link>
      </div>
    </main>
  );
}
