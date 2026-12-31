"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { outflow } from "@/lib/platforms";
import { Arrow } from "./Mark";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroShowcase() {
  const reduced = useReducedMotion();
  const enter = (delay: number, y = 16) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: EASE },
        };

  return (
    <section className="intro" aria-labelledby="title">
      <div className="introText">
        <motion.div className="hero-eyebrow" {...enter(0.02, 10)}>
          <span className="hero-eyebrow__dot" aria-hidden="true" />
          New York · Tech Sales &amp; Software
        </motion.div>
        <motion.h1 id="title" {...enter(0.08, 18)}>
          Cristian
          <br />
          Sanchez-Aguilera
        </motion.h1>
        <motion.p className="role" {...enter(0.15, 16)}>
          Account Executive and founder of{" "}
          <Link href="/northmark" aria-label="Why Northmark">
            Northmark
          </Link>
          .
        </motion.p>
        <motion.p className="bio" {...enter(0.22, 14)}>
          I got into tech sales at 19 without a degree. Now I help you get hired, become a top rep and learn
          to close deals or build a business of your own.
        </motion.p>
        <motion.div className="actions" {...enter(0.29, 14)}>
          <a className="button" href="#journey">
            Find your next step <Arrow dir="down" />
          </a>
          <a className="hero-secondary" href={outflow.href}>
            Start Outflow free <Arrow dir="ext" />
          </a>
        </motion.div>
      </div>

      <motion.figure
        className="hero-portrait-card"
        initial={reduced ? undefined : { opacity: 0, scale: 0.965, y: 18 }}
        animate={reduced ? undefined : { opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.72, delay: 0.14, ease: EASE }}
      >
        <Image
          className="hero-portrait-img"
          src="/monochrome/cristian-hero.webp"
          unoptimized
          preload
          alt="Cristian Sanchez-Aguilera in New York City"
          width={1200}
          height={1218}
        />
        <figcaption className="hero-portrait-caption">New York City · Founder, Northmark</figcaption>
      </motion.figure>
    </section>
  );
}
