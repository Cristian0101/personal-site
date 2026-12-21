import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/monochrome/Mark";
import { Directory, CompanyHeading, Companies } from "@/components/monochrome/Directory";
import { Story, CareerPath } from "@/components/monochrome/Chapters";
import { Reader } from "@/components/monochrome/Reader";
import { academy, outflow } from "@/lib/platforms";
import { graphSchema, personSchema, PERSON_ID, SITE_URL } from "@/lib/seo";
import { newsletterConfig } from "@/lib/newsletter";

const profileSchema = graphSchema(personSchema, {
  "@type": "ProfilePage",
  "@id": SITE_URL + "/#profile-page",
  url: SITE_URL,
  name: personSchema.name,
  mainEntity: { "@id": PERSON_ID },
});
const subscribeUrl = newsletterConfig.publicationUrl.replace(/\/$/, "") + "/subscribe";

export default function Home() {
  return (
    <main className="mono home" id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />
      <section className="intro" aria-labelledby="title">
        <Image
          className="portrait"
          src="/monochrome/cristian.webp"
          unoptimized
          preload
          alt="Black and white portrait of Cristian Sanchez-Aguilera"
          width={1254}
          height={1254}
        />
        <div className="introText">
          <h1 id="title">
            Cristian
            <br />
            Sanchez-Aguilera
          </h1>
          <p className="role">Account Executive and founder of Northmark.</p>
          <p className="bio">
            I got into tech sales at 19 without a degree. I’m building a path from your first sales job to a
            business you own.
          </p>
          <div className="actions">
            <Link className="button" href="/northmark">
              Why Northmark <Arrow dir="right" />
            </Link>
            <a href={outflow.href}>
              Start Outflow free <Arrow dir="ext" />
            </a>
          </div>
        </div>
      </section>
      <Directory />
      <Story />
      <section className="section letter" id="outflow" aria-labelledby="outTitle">
        <div className="eyebrow">Why Outflow</div>
        <div className="letterBody">
          <h2 id="outTitle">
            I didn’t know what an AE was.
            <br />
            Now I am one.
          </h2>
          <div className="letterText">
            <p>
              One of the men I met selling door to door was an Account Executive. I went home with a job title
              I could finally look up. A few months later I’d gone from unloading trucks at Home Depot to
              selling software in New York.
            </p>
            <p>
              I kept thinking about the people I worked nights with. If one of them asked how I got hired, I’d
              sit down with them, pick a company, write the first message together and practice what to say
              when someone called back.
            </p>
            <p>
              That’s why I started Outflow. I want the people I grew up with to have someone in their corner
              through that first interview and long after the first paycheck.
            </p>
          </div>
          <div className="actions">
            <a className="button" href={outflow.href}>
              Start Outflow free <Arrow dir="ext" />
            </a>
            <a href={academy}>
              Explore Academy <Arrow dir="ext" />
            </a>
          </div>
        </div>
      </section>
      <section className="section work" id="work" aria-labelledby="workTitle">
        <CompanyHeading />
        <div className="promise">
          <h3>
            From BDR to <em>BLDR.</em>
          </h3>
          <div>
            <p>
              A Business Development Representative starts conversations. An Account Executive turns the right
              ones into deals. A founder uses both skills to find a customer for something they own.
            </p>
            <p>
              Northmark is the company I’m building to help you learn each part, starting wherever you are
              today.
            </p>
            <Link className="underline" href="/northmark">
              Read my founder’s letter <Arrow dir="right" />
            </Link>
          </div>
        </div>
        <Companies />
      </section>
      <section className="horizons" id="plan" aria-labelledby="plansTitle">
        <div className="rule">
          <span className="eyebrow">My goals</span>
          <Link className="underline" href="/northmark#plans">
            Read the plan <Arrow dir="right" />
          </Link>
        </div>
        <h2 id="plansTitle">Where I want this to go.</h2>
        <div className="horizonRows">
          <div>
            <h3>2027</h3>
            <p>
              I want to follow people past their first offer. Can they book a meeting, hit their target, then
              run a deal of their own? I’ll share what works and what I get wrong in{" "}
              <a href="#origin">Origin</a>.
            </p>
          </div>
          <div>
            <h3>Beyond 2030</h3>
            <p>
              AI keeps changing what one person can build. I want someone who started on the night shift to
              know how to find a real customer, solve a problem for them and earn their business a second
              time.
            </p>
          </div>
        </div>
      </section>
      <section className="section origin" id="origin" aria-labelledby="originTitle">
        <div className="writing">
          <div className="eyebrow">Selected writing</div>
          <h2 id="originTitle">Origin.</h2>
          <p>My notes from the sales floor and behind the scenes at Northmark.</p>
          <div className="actions">
            <a href={subscribeUrl} className="button">
              Subscribe to Origin <Arrow dir="ext" />
            </a>
            <Link href="/blog">
              All writing <Arrow dir="right" />
            </Link>
          </div>
        </div>
        <div className="essays">
          <Link href="/blog/take-a-walk-with-me">
            How I got into tech sales without a degree
            <Arrow dir="right" />
          </Link>
          <a href="#guide-ae">
            What changes when you become an AE
            <Arrow dir="right" />
          </a>
          <Link href="/rules">
            29 things I know so far
            <Arrow dir="right" />
          </Link>
          <a href="#guide-future" id="future">
            What I’m betting on for 2030
            <Arrow dir="right" />
          </a>
        </div>
      </section>
      <section className="section resources" id="resources" aria-labelledby="pathTitle">
        <div className="rule" id="path">
          <span className="eyebrow">Resources</span>
          <Link href="/resources" className="underline">
            All free resources <Arrow dir="ext" />
          </Link>
        </div>
        <h2 id="pathTitle">Where are you today?</h2>
        <CareerPath />
      </section>
      <Reader />
    </main>
  );
}
