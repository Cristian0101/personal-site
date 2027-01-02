import Link from "next/link";
import { SquaresFour } from "@phosphor-icons/react/dist/ssr";
import { Arrow } from "@/components/monochrome/Mark";
import { CompanyHeading, Companies } from "@/components/monochrome/Directory";
import { Story, CareerPath } from "@/components/monochrome/Chapters";
import { HeroShowcase } from "@/components/monochrome/HeroShowcase";
import { OriginLogo } from "@/components/monochrome/OriginLogo";
import { Reveal } from "@/components/monochrome/Reveal";
import { Reader } from "@/components/monochrome/Reader";
import { academy, outflow } from "@/lib/platforms";
import { graphSchema, personSchema, PERSON_ID, SITE_URL } from "@/lib/seo";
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

export default function Home() {
  return (
    <main className="mono home" id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />
      <HeroShowcase />
      <Link href="/vault" className="vault-launch" prefetch={false}>
        <SquaresFour size={32} weight="bold" aria-hidden />
        <span>
          <strong>Free Resources</strong>
          Visual guides and hands-on practice for tech sales and AI.
        </span>
        <span className="vault-action">Open the Vault <Arrow /></span>
      </Link>
      <Story />
      <section className="section letter daylight" id="outflow" aria-labelledby="outTitle">
        <div className="eyebrow">Why Outflow</div>
        <div className="letterBody">
          <h2 id="outTitle">
            I had to ask what an Account Executive did.
            <br />
            <em>Now I am one.</em>
          </h2>
          <div className="letterText">
            <p>
              At 19, I knocked on a stranger’s door to sell him something. He told me about his job in tech
              sales. I went home with a job title I could finally look up.
            </p>
            <p>
              I kept thinking about the people I worked nights with. If one of them asked how I got hired, I’d
              sit down with them, pick a company, write the first message together and practice what to say
              when someone called back.
            </p>
            <p>
              That’s why I started Outflow. In five free lessons, you’ll draft a career plan, three résumé
              bullets, a LinkedIn profile, a message to a recruiter and an interview answer.
            </p>
          </div>
          <div className="actions">
            <a className="button" href={outflow.href}>
              Start the free 5-day challenge <Arrow dir="ext" />
            </a>
            <a href={academy}>
              Explore Outflow Academy <Arrow dir="ext" />
            </a>
          </div>
        </div>
      </section>
      <section className="section resources" id="resources" aria-labelledby="pathTitle">
        <div id="journey">
          <Reveal>
            <div className="rule" id="path">
              <span className="eyebrow">Resources</span>
              <Link href="/resources#free-tools" className="underline">
                All free resources <Arrow dir="right" />
              </Link>
            </div>
            <h2 id="pathTitle">
              Where are you <em>today?</em>
            </h2>
            <CareerPath />
          </Reveal>
        </div>
      </section>
      <section className="section work" id="work" aria-labelledby="workTitle">
        <Reveal>
          <div className="work-intro">
            <CompanyHeading />
            <div className="work-note">
              <p>
                Sales paid me to learn how people buy. I started Northmark to help you get that first job, get
                good at it and use what you learn to build something of your own.
              </p>
              <Link className="underline" href="/northmark">
                Read my founder’s letter <Arrow />
              </Link>
            </div>
          </div>
        </Reveal>
        <Companies />
      </section>
      <section className="horizons" id="plan" aria-labelledby="plansTitle">
        <Reveal>
          <div className="rule">
            <span className="eyebrow">My goals</span>
            <div className="plan-links">
              <Link href="/now">
                Now <Arrow />
              </Link>
              <Link className="underline" href="/northmark#plans">
                Read the plan <Arrow dir="right" />
              </Link>
            </div>
          </div>
          <h2 id="plansTitle">
            What I’m working <em>toward.</em>
          </h2>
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
                prep, planning your day and practicing outreach. The question I want to ask everyone who
                finishes Outflow’s free challenge is simple. Which message got a reply?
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
        </Reveal>
      </section>
      <section className="section origin daylight" id="origin" aria-labelledby="originTitle">
        <Reveal className="writing">
          <div className="eyebrow">My newsletter</div>
          <h2 id="originTitle">
            <OriginLogo />
          </h2>
          <p>
            I write about the calls I’d redo, the deals I’m learning to close and what I’m building at
            Northmark.
          </p>
          <div className="actions">
            <Link href="/blog#subscribe" className="button">
              Get Origin by email <Arrow />
            </Link>
            <span className="plan-links">
              <Link href="/blog">
                All writing <Arrow />
              </Link>
              <Link href="/guides">
                Field guides <Arrow />
              </Link>
            </span>
          </div>
        </Reveal>
        <div className="essays">
          <Link href="/blog/take-a-walk-with-me">
            <span>
              <small className="sample">
                Essay · {posts[0].date} · {posts[0].readTime}
              </small>
              How I got into tech sales without a degree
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
              {rules.length} things I know so far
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
      <Reader />
    </main>
  );
}
