import Image from "next/image";
import Link from "next/link";
import { Gallery } from "./Gallery";
import { meta } from "./seo";
import { editions } from "./catalog";

import { ArrowDown, StackSimple } from "@phosphor-icons/react/dist/ssr";
export const metadata = meta();
export default function Page() {
  return (
    <>
      <section className="nm-hero">
        <Image
          src="/vault/studio.webp"
          alt="Cristian in headphones at a blue-lit workstation"
          width={1350}
          height={1617}
          unoptimized
          preload
        />
        <div>
          <div className="nm-author">Free resource library</div>
          <h1>
            The Vault<span>.</span>
          </h1>
          <p>
            Everything I wish I had when I started.
            <br />
            Break into tech sales or build with AI.
          </p>
          <div className="vault-actions">
            <Link className="v-primary" href="/vault#library">
              Browse the Vault <ArrowDown size={20} aria-hidden />
            </Link>
            <Link href="/vault/lab" className="lab-jump">
              Practice Lab ↗
            </Link>
          </div>
        </div>
      </section>
      <Gallery />
      <section id="packs" className="nm-packs">
        <div className="nm-author">Free downloads</div>
        <h2>Take it offline.</h2>
        <p>
          Explore {editions.length} visual guides. Practice offline with these
          free workbooks. No email needed.
        </p>
        <div>
          {[
            [
              "interview",
              "Interview prep kit",
              "A question bank, answer worksheet, practice call and follow-up script.",
            ],
            [
              "operator",
              "AI operator kit",
              "A workflow map, three role briefs, dry-run tests and a pilot planner.",
            ],
          ].map(([file, name, desc]) => (
            <a
              key={file}
              data-brand={file === "interview" ? "Outflow" : "BLDR"}
              href={"/vault/" + file + ".pdf"}
              download
            >
              <StackSimple size={32} aria-hidden />
              <h3>{name}</h3>
              <p>{desc}</p>
              <span>Download PDF ↓</span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
