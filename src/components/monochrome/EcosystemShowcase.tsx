"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import { useSavedPath, useSavedStage } from "@/lib/career";
import { stages } from "@/lib/field-guides";
import { consulting, platforms } from "@/lib/platforms";
import { Arrow } from "./Mark";

const cycleMs = 8500;

export function EcosystemShowcase() {
  const saved = useSavedStage();
  const path = useSavedPath();
  const index = platforms.findIndex((product) => product.slug === stages[path].product);
  // Choosing a path pins its recommendation. The visitor can still browse all five businesses.
  return (
    <Showcase
      key={saved === null ? "auto" : path}
      initial={Math.max(0, index)}
      pinned={saved !== null}
      discovery={stages[path].id === "ae"}
    />
  );
}

function Showcase({ initial, pinned, discovery }: { initial: number; pinned: boolean; discovery: boolean }) {
  const [active, setActive] = useState(initial);
  const [paused, setPaused] = useState(pinned);
  const [inView, setInView] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [reduced, setReduced] = useState(true);
  const container = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const playing = !paused && !hovering && inView && !reduced;
  const company = platforms[active];

  useEffect(() => {
    const el = container.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReduced(motionQuery.matches);
    updateMotion();
    motionQuery.addEventListener("change", updateMotion);
    let visible = false;
    const updateVisibility = () => setInView(visible && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.4;
        updateVisibility();
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      observer.disconnect();
      motionQuery.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % platforms.length), cycleMs);
    return () => window.clearTimeout(timer);
  }, [playing, active]);

  function select(index: number, focus = false) {
    const next = (index + platforms.length) % platforms.length;
    setPaused(true);
    setActive(next);
    if (focus) tabs.current?.querySelectorAll("button")[next]?.focus({ preventScroll: true });
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const keys: Record<string, number> = {
      ArrowLeft: index - 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowDown: index + 1,
      Home: 0,
      End: platforms.length - 1,
    };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    select(keys[event.key], true);
  }

  return (
    <div
      className="ecosystem"
      ref={container}
      onFocus={(e) => {
        if (e.target.matches(":focus-visible:not(.business-play)")) setPaused(true);
      }}
    >
      <div className="ecosystem-rail" ref={tabs} role="tablist" aria-label="Northmark businesses">
        {platforms.map((item, i) => (
          <button
            key={item.slug}
            type="button"
            role="tab"
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            aria-controls="ecosystem-stage"
            id={"eco-tab-" + item.slug}
            onClick={() => select(i)}
            onKeyDown={(event) => navigate(event, i)}
          >
            <Image src={item.logo} alt="" width={item.width} height={item.height} unoptimized />
            {item.name}
            {i === active && (
              <motion.span
                className="brand-line"
                layoutId="business-underline"
                style={{ backgroundColor: item.accent }}
                transition={{ duration: reduced ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
          </button>
        ))}
      </div>
      <div
        id="ecosystem-stage"
        role="tabpanel"
        aria-labelledby={"eco-tab-" + company.slug}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHovering(true);
        }}
        onPointerLeave={() => setHovering(false)}
        aria-live={paused || reduced ? "polite" : "off"}
      >
        {platforms.map((product, i) => {
          const { headline, overview } = discovery && product.slug === "syntri" ? product.discovery : product;
          return (
            <div
              key={product.slug}
              className="ecosystem-panel"
              aria-hidden={i !== active}
              inert={i !== active}
            >
              <h3>
                {headline[0]} <em>{headline[1]}</em>
              </h3>
              <div>
                <p>{overview}</p>
                <a className="underline" href={product.href}>
                  {product.cta} <Arrow dir="ext" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
      <div className="ecosystem-controls">
        <Link href="/businesses#projects">
          Project archive <Arrow />
        </Link>
        <div className="business-buttons">
          <button type="button" aria-label="Previous business" onClick={() => select(active - 1)}>
            <Arrow dir="left" />
          </button>
          <button
            className="business-play"
            type="button"
            aria-label={paused ? "Auto-play businesses" : "Pause business showcase"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? "Play" : "Pause"}
          </button>
          <button type="button" aria-label="Next business" onClick={() => select(active + 1)}>
            <Arrow />
          </button>
        </div>
        {playing && (
          <span
            key={active}
            className="business-progress"
            aria-hidden="true"
            style={{ "--duration": cycleMs + "ms", backgroundColor: company.accent } as CSSProperties}
          />
        )}
      </div>
      <div className="consult">
        <p>Already have customers? Find out where sales fall through.</p>
        <a href={consulting} className="underline">
          Northmark Consulting <Arrow dir="ext" />
        </a>
      </div>
    </div>
  );
}
