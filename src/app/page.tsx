import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/monochrome/Mark";
import { Directory, CompanyHeading, Companies } from "@/components/monochrome/Directory";
import { Story, CareerPath, CareerProvider, Journey } from "@/components/monochrome/Chapters";
import { Reader } from "@/components/monochrome/Reader";
import { academy, outflow } from "@/lib/platforms";
import { graphSchema, personSchema, PERSON_ID, SITE_URL } from "@/lib/seo";
import { newsletterConfig } from "@/lib/newsletter";
import { guideTime, library } from "@/lib/reading";
import { posts } from "@/lib/posts";
import { rules } from "@/lib/rules";
import { readTime } from "@/lib/read-time";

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
          <p className="role">
            Account Executive and founder of{" "}
            <Link href="/northmark" aria-label="Why Northmark">
              Northmark
            </Link>
            .
          </p>
          <p className="bio">
            I got into tech sales at 19 without a degree. Now I help you get hired, become a top rep and learn
            to close deals or build a business of your own.
          </p>
          <div className="actions">
            <a className="button" href="#journey">
              Find your next step <Arrow dir="down" />
            </a>
            <a href={outflow.href}>
              Start Outflow free <Arrow dir="ext" />
            </a>
          </div>
        </div>
      </section>
      <Directory />
      <Story />
      <section className="section letter daylight" id="outflow" aria-labelledby="outTitle">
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
      <CareerProvider>
        <section className="section work" id="work" aria-labelledby="workTitle">
          <CompanyHeading />
          <div className="promise">
            <h3>
              From BDR to <em>BLDR.</em>
            </h3>
            <div>
              <p>
                If you’re out of work, I’d start with a job in tech sales. You get paid to learn how
                businesses work, what customers need and how to earn their trust.
              </p>
              <p>
                AI can draft a pitch or build a prototype. You still need to find someone with a problem worth
                solving and ask them to pay for it. That’s what I want you to learn here.
              </p>
              <div className="plan-links">
                <Link href="/start">Choose your stage <Arrow /></Link>
                <Link className="underline" href="/northmark">
                  Read my founder’s letter <Arrow />
                </Link>
              </div>
            </div>
          </div>
          <Journey>
            <Companies />
          </Journey>
        </section>
        <section className="horizons" id="plan" aria-labelledby="plansTitle">
          <div className="rule">
            <span className="eyebrow">My goals</span>
            <div className="plan-links">
              <Link href="/now">Now <Arrow /></Link>
              <Link className="underline" href="/northmark#plans">
                Read the plan <Arrow dir="right" />
              </Link>
            </div>
          </div>
          <h2 id="plansTitle">Where I want this to go.</h2>
          <div className="horizonRows">
            <div id="progress">
              <div>
                <h3>At Northmark</h3>
                <time className="sample" dateTime="2026-12">
                  December 2026
                </time>
              </div>
              <p>
                I’ve put together <Link href="/resources#free-tools">five free tools</Link> for interview
                prep, planning your day and practicing outreach. I’m building the free Outflow course around
                five assignments. Next, I want to follow up with people who finish and ask which message got a
                reply.
              </p>
            </div>
            <div>
              <h3>2027</h3>
              <p>
                I want to follow people past their first offer. Can they book a meeting, hit their target,
                then run a deal of their own? I’ll share what works and what I get wrong in{" "}
                <a href="#origin">Origin</a>.
              </p>
            </div>
            <div>
              <h3>By age 24</h3>
              <p>
                My goal is to build Northmark into a seven-figure business. I also want to know how many
                people who came here looking for work are now in a position to hire someone.
              </p>
            </div>
            <div>
              <h3>Beyond 2030</h3>
              <p>
                As AI takes on more of the work, I want someone who started on the night shift to know how to
                find a customer, use AI to solve a real problem and earn that customer’s business a second
                time.
              </p>
            </div>
          </div>
        </section>
        <section className="section origin daylight" id="origin" aria-labelledby="originTitle">
          <div className="writing">
            <div className="eyebrow">Selected writing</div>
            <h2 id="originTitle">Origin.</h2>
            <p>
              I write about the calls I’d redo, the deals I’m learning to close and what I’m building at
              Northmark.
            </p>
            <div className="actions">
              <a href={subscribeUrl} className="button">
                Subscribe to Origin <Arrow dir="ext" />
              </a>
              <span className="plan-links">
                <Link href="/blog">All writing <Arrow /></Link>
                <Link href="/guides">Field guides <Arrow /></Link>
              </span>
            </div>
          </div>
          <div className="essays">
            <Link href="/blog/take-a-walk-with-me">
              <span>
                <small className="sample">Essay · {posts[0].date} · {posts[0].readTime}</small>How I got into tech
                sales without a degree
              </span>
              <Arrow dir="right" />
            </Link>
            <a href="#guide-ae">
              <span>
                <small className="sample">Guide · {guideTime("ae")}</small>
                {library.ae[0]}
              </span>
              <Arrow dir="right" />
            </a>
            <Link href="/rules">
              <span>
                <small className="sample">Notes · {readTime(rules.join(" "))}</small>
                29 things I know so far
              </span>
              <Arrow dir="right" />
            </Link>
            <a href="#guide-future" id="future">
              <span>
                <small className="sample">Guide · {guideTime("future")}</small>
                {library.future[0]}
              </span>
              <Arrow dir="right" />
            </a>
          </div>
        </section>
        <section className="section resources" id="resources" aria-labelledby="pathTitle">
          <div className="rule" id="path">
            <span className="eyebrow">Resources</span>
            <Link href="/resources#free-tools" className="underline">
              All free resources <Arrow dir="right" />
            </Link>
          </div>
          <h2 id="pathTitle">Where are you today?</h2>
          <CareerPath />
        </section>
      </CareerProvider>
      <Reader />
    </main>
  );
}
