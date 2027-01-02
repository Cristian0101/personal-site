import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { academy, bldr, outflow } from "@/lib/platforms";
import { library } from "../library";
import { meta } from "../seo";
import { defaults, renderOutput } from "../output";
import { Editor, Copy } from "../Editor";
import { SITE_URL } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return library.map(({ slug }) => ({ slug }));
}
async function lookup({ params }: Props) {
  const { slug } = await params;
  return library.find((r) => r.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  return meta(await lookup(props));
}
export default async function Page(props: Props) {
  const r = await lookup(props),
    sales = r.brand === "Outflow";
  return (
    <>
      <div className="v-count">
        <Link href="/vault#library">← Back to library</Link>
        <Copy label="Copy link" text={SITE_URL + "/vault/" + r.slug} />
      </div>
      <div className="v-heading">
        <div className="v-label">
          <Image
            src={sales ? outflow.logo : bldr.logo}
            width={24}
            height={24}
            alt=""
          />
          {r.brand} · {r.kind} · {r.level}
        </div>
        <h1>{r.title}</h1>
        <p>{r.outcome}</p>
        <small>For {r.audience[0].toLowerCase() + r.audience.slice(1)}</small>
      </div>
      <section className="v-example">
        <h2>Worked example</h2>
        <div className="v-output">{renderOutput(r, defaults(r))}</div>
      </section>
      <Editor r={r} key={r.slug} />
      <section className="v-next">
        <h2>Keep going</h2>
        <a
          className="v-primary"
          href={sales ? outflow.href : "https://bldr.academy/lite"}
          referrerPolicy="no-referrer"
        >
          {sales
            ? "Start Outflow Free · Five-day challenge ↗"
            : "Explore BLDR Lite · Register interest ↗"}
        </a>
        {sales ? (
          <details>
            <summary>Looking for paid coaching?</summary>
            <a href={academy} referrerPolicy="no-referrer">
              Review Outflow Academy and current tuition ↗
            </a>
          </details>
        ) : (
          <p>
            Check availability on BLDR. Immediate enrollment isn’t guaranteed.
          </p>
        )}
        <small>
          {r.source} · Revised {r.revised}
        </small>
      </section>
    </>
  );
}
