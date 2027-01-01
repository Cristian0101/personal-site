import Link from "next/link";
import { Arrow } from "@/components/monochrome/Mark";
import { outflow } from "@/lib/platforms";
import { guidePath } from "@/lib/field-guides";

export const metadata = {
  title: "Now — Cristian Sanchez-Aguilera",
  description:
    "What I’m working on at Northmark, what I’m learning as an Account Executive and what I’m trying to figure out next.",
  alternates: { canonical: "/now" },
  openGraph: { title: "What I’m working on now", url: "/now" },
};

export default function Now() {
  return (
    <main id="main" className="mono now-page">
      <section className="now-cover" aria-labelledby="now-title">
        <div className="eyebrow">
          <span>What I’m working on</span>
          <time dateTime="2026-12">December 2026</time>
        </div>
        <div className="now-mast">
          <h1 id="now-title">Now<span>.</span></h1>
          <p>
            I want to know what happens <em>after you get hired.</em>
          </p>
        </div>
      </section>
      <div className="now-paper daylight">
        <section className="now-entry">
          <h2>At Northmark</h2>
          <div>
            <p>
              I keep thinking about the people I worked nights with at Home Depot. If one of them asked me how
              to get into tech sales, I’d want them to leave our conversation knowing who to reach out to in
              the morning.
            </p>
            <p>
              That’s the idea behind Outflow’s free five-day challenge. Five assignments, a starter kit you can
              use the next day, and one question I want to ask afterward. Which message actually got a reply?
            </p>
            <a href={outflow.href}>
              Start the free 5-day challenge <Arrow dir="ext" />
            </a>
          </div>
        </section>
        <section className="now-entry" id="on-the-job">
          <h2>On the job</h2>
          <div>
            <p>
              At Swap, I had to figure out who to call. At DataSnipper, I had a monthly number to hit. I’d
              have six tabs open some mornings trying to find a good reason to reach out. That’s one of the
              problems that led me to build Syntri.
            </p>
            <p>
              Now that I’m an Account Executive, I’m learning to ask a different question. If the buyer leaves
              things exactly as they are, what does that cost them?
            </p>
            <Link href={guidePath("ae")}>
              What changes when you become an AE <Arrow />
            </Link>
          </div>
        </section>
        <section className="now-entry">
          <h2>In 2027</h2>
          <div>
            <p>
              I want to follow someone from their first interview to the first meeting they book. Did the
              buyer show up? Did they agree to a second call? What would it take for that rep to run the
              meeting themselves?
            </p>
            <p>
              I also want to find out when a problem you spot on the job is worth building a business around.
              If one owner pays you to fix it, can you find a second?
            </p>
            <Link href="/northmark#plans">
              Read the plan for 2027 <Arrow />
            </Link>
          </div>
        </section>
      </div>
      <section className="now-goal">
        <h2>
          By age <em>24.</em>
        </h2>
        <div>
          <p>
            My goal is to build Northmark into a seven-figure business. I’d love to see someone who came here
            looking for a job come back as the person doing the hiring.
          </p>
          <p>I’ll share what I get right and what I get wrong in Origin.</p>
          <Link className="button" href="/blog">
            Read Origin <Arrow />
          </Link>
          <Link href={guidePath("future")}>
            Beyond 2030 <Arrow />
          </Link>
        </div>
      </section>
    </main>
  );
}
