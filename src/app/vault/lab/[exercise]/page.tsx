import Link from "next/link";
import { notFound } from "next/navigation";
import { labs } from "../data";
import { Player } from "../Player";
import { SITE_URL } from "@/lib/seo";
type Props = { params: Promise<{ exercise: string }> };
export function generateStaticParams() {
  return labs.map((l) => ({ exercise: l.id }));
}
async function getLab(props: Props) {
  const { exercise } = await props.params;
  return labs.find((l) => l.id === exercise) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const lab = await getLab(props);
  const title = lab.title + " | Practice Lab",
    url = SITE_URL + "/vault/lab/" + lab.id;
  return {
    title,
    description: lab.hint,
    alternates: { canonical: url },
    openGraph: {
      title,
      url,
      description: lab.hint,
      images: [
        {
          url: "/vault/media/" + lab.guide + "/1.jpg",
          alt: "Related exercise guide",
        },
      ],
    },
  };
}
export default async function Exercise(props: Props) {
  const lab = await getLab(props);
  return (
    <section className="lab-area" data-brand={lab.brand}>
      <Link href="/vault/lab">← Practice Lab</Link>
      <div className="nm-author">
        {lab.mode} / {lab.minutes} min
      </div>
      <h1>{lab.title}</h1>
      <Player key={lab.id} lab={lab} />
      <small>
        Local practice only. Feedback follows authored rules. Leaving or
        refreshing clears this run.
      </small>
    </section>
  );
}
