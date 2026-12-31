import Image from "next/image";
import Link from "next/link";
import { Arrow } from "./Mark";

export function HeroShowcase() {
  return (
    <section className="intro" aria-labelledby="title">
      <div className="introText">
        <div className="hero-eyebrow">
          <span className="hero-eyebrow__dot" aria-hidden="true" />
          New York · Tech sales &amp; software
        </div>
        <h1 id="title">
          <span>Cristian</span> <em>Sanchez-Aguilera</em>
        </h1>
        <p className="role">
          Account Executive and founder of <Link href="/northmark">Northmark</Link>.
        </p>
        <p className="bio">
          At 19, I was unloading trucks at Home Depot. By fall, I was selling software in New York. Here’s how
          I got hired without a degree and what I’ve learned since.
        </p>
        <div className="actions">
          <Link className="button" href="/start">
            Find your next step <Arrow />
          </Link>
          <a className="hero-secondary" href="#about">
            My story <Arrow dir="down" />
          </a>
        </div>
      </div>
      <figure className="hero-portrait-card">
        <Image
          className="hero-portrait-img"
          src="/monochrome/cristian-hero.webp"
          unoptimized
          preload
          alt="Cristian Sanchez-Aguilera on a rooftop in New York City"
          width={1200}
          height={1218}
        />
      </figure>
    </section>
  );
}
