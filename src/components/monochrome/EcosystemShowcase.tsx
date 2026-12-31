"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { consulting, platforms, type Platform } from "@/lib/platforms";
import { Arrow } from "./Mark";

const CYCLE_MS = 5500;
const EASE = [0.22, 1, 0.36, 1] as const;

function BusinessEmblem({ company, size }: { company: Platform; size?: number }) {
  return (
    <Image
      src={company.logo}
      width={size ?? company.width}
      height={size ?? company.height}
      alt=""
      unoptimized
      loading="eager"
    />
  );
}

export function EcosystemShowcase() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.intersectionRatio >= 0.25),
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const playing = inView && !paused && !hovering && !reduced;

  const select = useCallback(
    (index: number) => {
      const next = (index + platforms.length) % platforms.length;
      setDirection(next === active ? 1 : next > active ? 1 : -1);
      setActive(next);
    },
    [active],
  );

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => {
      setDirection(1);
      setActive((current) => (current + 1) % platforms.length);
    }, CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [active, playing]);

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const map: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowDown: index + 1,
      ArrowLeft: index - 1,
      ArrowUp: index - 1,
      Home: 0,
      End: platforms.length - 1,
    };
    if (!(event.key in map)) return;
    event.preventDefault();
    const next = (map[event.key] + platforms.length) % platforms.length;
    setPaused(true);
    select(next);
    event.currentTarget.parentElement?.querySelectorAll("button")[next]?.focus({ preventScroll: true });
  }

  const current = platforms[active];
  const stageStyle = {
    "--eco-accent": current.accent,
    "--eco-ink": current.accentInk,
    "--eco-rgb": current.accentRgb,
  } as CSSProperties;

  return (
    <div
      className="ecosystem"
      ref={containerRef}
      style={stageStyle}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div className="ecosystem-rail" role="tablist" aria-label="Northmark businesses">
        {platforms.map((company, index) => {
          const isActive = index === active;
          const tabStyle = {
            "--tab-accent": company.accent,
            "--tab-rgb": company.accentRgb,
          } as CSSProperties;
          return (
            <button
              key={company.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="ecosystem-stage"
              id={`eco-tab-${company.slug}`}
              className={"ecosystem-tab" + (isActive ? " is-active" : "")}
              style={tabStyle}
              onClick={() => {
                setPaused(true);
                select(index);
              }}
              onKeyDown={(e) => onTabKeyDown(e, index)}
            >
              {isActive && (
                <motion.span
                  layoutId="ecosystem-active-pill"
                  className="ecosystem-tab__bg"
                  transition={
                    reduced
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 380, damping: 32, mass: 0.9 }
                  }
                />
              )}
              <span className="ecosystem-tab__inner">
                <span className="ecosystem-tab__logo">
                  <BusinessEmblem company={company} />
                </span>
                <span className="ecosystem-tab__meta">
                  <small>{company.stage}</small>
                  <strong>{company.name}</strong>
                </span>
              </span>
              {isActive && (
                <span className="ecosystem-tab__track" aria-hidden="true">
                  <motion.span
                    key={`${company.slug}-${playing ? "run" : "hold"}`}
                    className="ecosystem-tab__progress"
                    initial={{ scaleX: playing ? 0 : 1 }}
                    animate={{ scaleX: 1 }}
                    transition={
                      playing ? { duration: CYCLE_MS / 1000, ease: "linear" } : { duration: 0.25 }
                    }
                  />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div
        className="ecosystem-stage"
        id="ecosystem-stage"
        role="tabpanel"
        aria-labelledby={`eco-tab-${current.slug}`}
      >
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={current.slug}
            className="ecosystem-panel"
            custom={direction}
            initial={reduced ? { opacity: 1 } : { opacity: 0, x: direction * 22 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduced ? { opacity: 1 } : { opacity: 0, x: direction * -22 }}
            transition={{ duration: reduced ? 0 : 0.36, ease: EASE }}
          >
            <div className="ecosystem-copy">
              <span className="ecosystem-badge">
                {current.stage} · {current.category}
              </span>
              <h4>{current.headline}</h4>
              <p>{current.overview}</p>
              <ul className="ecosystem-chips" aria-label={`${current.name} highlights`}>
                {current.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="ecosystem-actions">
                <a className="ecosystem-cta" href={current.href}>
                  {current.cta} <Arrow dir="ext" />
                </a>
                <div className="ecosystem-controls">
                  <button
                    type="button"
                    aria-label="Previous business"
                    onClick={() => {
                      setPaused(true);
                      select(active - 1);
                    }}
                  >
                    <Arrow dir="left" />
                  </button>
                  <button
                    type="button"
                    aria-label={paused ? "Auto-play businesses" : "Pause business showcase"}
                    onClick={() => setPaused((p) => !p)}
                  >
                    {paused ? "Play" : "Pause"}
                  </button>
                  <button
                    type="button"
                    aria-label="Next business"
                    onClick={() => {
                      setPaused(true);
                      select(active + 1);
                    }}
                  >
                    <Arrow dir="right" />
                  </button>
                </div>
              </div>
            </div>

            <motion.a
              href={current.href}
              className="ecosystem-card"
              aria-label={`Visit ${current.name} at ${current.domain}`}
              whileHover={reduced ? undefined : { y: -4 }}
              transition={{ type: "spring", stiffness: 360, damping: 26 }}
            >
              <div className="ecosystem-card__logo">
                <BusinessEmblem company={current} />
              </div>
              <strong className="ecosystem-card__name">
                {current.name} <Arrow dir="ext" />
              </strong>
              <span className="ecosystem-card__domain">{current.domain}</span>
              <div className="ecosystem-card__loop" aria-hidden="true">
                {current.loop.map((step, i) => (
                  <span key={step} className={i === 0 ? "is-lead" : undefined}>
                    {step}
                    {i < current.loop.length - 1 ? " → " : ""}
                  </span>
                ))}
              </div>
            </motion.a>
          </motion.div>
        </AnimatePresence>

        <div className="ecosystem-footer">
          <span>
            {String(active + 1).padStart(2, "0")} / {String(platforms.length).padStart(2, "0")} ·{" "}
            {current.name}
          </span>
          <div className="ecosystem-dots" aria-hidden="true">
            {platforms.map((company, i) => (
              <span
                key={company.slug}
                className={"ecosystem-dot" + (i === active ? " is-active" : "")}
                style={{ backgroundColor: company.accent }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="companies">
        {platforms.map((p, i) => (
          <a
            href={p.href}
            key={p.slug}
            style={{ "--card-accent": p.accent, "--card-rgb": p.accentRgb } as CSSProperties}
            className={i === active ? "is-selected" : undefined}
            onMouseEnter={() => {
              setDirection(i >= active ? 1 : -1);
              setActive(i);
            }}
          >
            <BusinessEmblem company={p} />
            <strong>
              {p.name} <Arrow dir="ext" />
            </strong>
            <span>{p.description}</span>
          </a>
        ))}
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
