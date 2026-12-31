"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Fragment, useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { stories } from "@/lib/reading";
import { recommendations, useSavedPath, saveStage } from "@/lib/career";
import { stages } from "@/lib/field-guides";
import { Arrow } from "./Mark";
import { Numeral } from "./Numeral";

const milestones = [
  ["First sale", "First sale"],
  ["Night shifts", "Nights"],
  ["Knocking doors", "Doors"],
  ["Tech sales", "Tech"],
  ["Account Executive", "AE"],
  ["My goal", "Goal"],
];

function choices(count: number, active: number, select: (index: number) => void) {
  return function choice(index: number) {
    return {
      "aria-pressed": index === active,
      onClick: () => select(index),
      onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => {
        const keys: Record<string, number> = {
          ArrowLeft: index - 1,
          ArrowUp: index - 1,
          ArrowRight: index + 1,
          ArrowDown: index + 1,
          Home: 0,
          End: count - 1,
        };
        if (!Object.hasOwn(keys, event.key)) return;
        event.preventDefault();
        const next = (keys[event.key] + count) % count;
        select(next);
        event.currentTarget.parentElement?.querySelectorAll("button")[next]?.focus({ preventScroll: true });
      },
    };
  };
}

const chapterTime = 3200;
const resumeDelay = 650;

function useStoryPlayback() {
  const chapter = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [automatic, setAutomatic] = useState(false);
  const [mode, setMode] = useState<"auto" | "paused" | "play">("auto");
  const [interacting, setInteracting] = useState(false);
  const idleTimer = useRef<number | undefined>(undefined);
  const pressed = useRef(false);
  const selecting = useRef(false);

  // Each new action postpones the restart. A held touch or text selection
  // counts as ongoing interaction until the reader releases it.
  const interrupt = useCallback(() => {
    window.clearTimeout(idleTimer.current);
    setInteracting(true);
    if (!pressed.current && !selecting.current) {
      idleTimer.current = window.setTimeout(() => setInteracting(false), resumeDelay);
    }
  }, []);

  useEffect(() => {
    const el = chapter.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => {
      setAutomatic(!motion.matches);
      if (motion.matches) setMode((current) => (current === "play" ? "auto" : current));
    };
    updateMotion();
    motion.addEventListener("change", updateMotion);

    // Measure the actual milestone, not the surrounding padding and links.
    let inView = false;
    const updateVisibility = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.45;
        updateVisibility();
      },
      { threshold: 0.45 },
    );
    observer.observe(el);
    document.addEventListener("visibilitychange", updateVisibility);
    const release = () => {
      if (!pressed.current) return;
      pressed.current = false;
      interrupt();
    };
    const onSelection = () => {
      const selection = window.getSelection();
      const selected = !!selection && !selection.isCollapsed && selection.containsNode(el, true);
      if (selecting.current === selected) return;
      selecting.current = selected;
      interrupt();
    };
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    window.addEventListener("blur", release);
    document.addEventListener("selectionchange", onSelection);
    return () => {
      window.clearTimeout(idleTimer.current);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      window.removeEventListener("blur", release);
      motion.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
      document.removeEventListener("selectionchange", onSelection);
      observer.disconnect();
    };
  }, [interrupt]);

  const enabled = mode === "play" || (mode === "auto" && automatic);
  const ready = visible && enabled;
  return {
    chapter,
    visible,
    automatic,
    ready,
    playing: ready && !interacting,
    enabled,
    toggle: () => {
      window.clearTimeout(idleTimer.current);
      setInteracting(false);
      setMode(enabled ? "paused" : "play");
    },
    interrupt,
    hold: () => {
      pressed.current = true;
      interrupt();
    },
  };
}

export function Story() {
  const [active, setActive] = useState(2);
  const { chapter, visible, automatic, ready, playing, enabled, toggle, interrupt, hold } =
    useStoryPlayback();
  function select(index: number) {
    interrupt();
    setActive(index);
  }
  function step(delta: number) {
    select((active + delta + stories.length) % stories.length);
  }
  const choice = choices(stories.length, active, select);
  // Match the progress ring. A new chapter or viewport entry starts fresh,
  // while a brief interruption preserves the time already spent reading.
  const elapsed = useRef(0);
  useEffect(() => {
    elapsed.current = 0;
  }, [active, ready]);
  useEffect(() => {
    if (!playing) return;
    const start = performance.now();
    const timer = window.setTimeout(
      () => setActive((i) => (i + 1) % stories.length),
      chapterTime - elapsed.current,
    );
    return () => {
      window.clearTimeout(timer);
      elapsed.current += performance.now() - start;
    };
  }, [active, playing]);
  const touch = useRef<{ clientX: number; clientY: number } | null>(null);
  const [age] = stories[active];
  const progress = {
    animationDuration: chapterTime + "ms",
    animationPlayState: playing ? "running" : "paused",
  };
  return (
    <section
      className="section story"
      id="about"
      aria-label="My story"
      onPointerDown={hold}
      onFocus={(event) => {
        if (event.target.matches("a, button:not(.playStory)")) interrupt();
      }}
    >
      <div className="rule">
        <span className="eyebrow">My story</span>
        <span className="story-track" aria-hidden="true">
          {ready && <span key={active} style={progress} />}
        </span>
        <div className="step">
          <button onClick={() => step(-1)} aria-label="Previous chapter">
            <Arrow dir="left" />
          </button>
          <button
            className="playStory"
            onClick={toggle}
            aria-label={enabled ? "Pause story" : "Play story"}
            aria-controls="storyText"
          >
            <svg viewBox="0 0 32 32" aria-hidden="true">
              <circle r="14" cx="16" cy="16" />
              {ready && (
                <circle
                  key={active}
                  className="elapsed"
                  r="14"
                  cx="16"
                  cy="16"
                  pathLength="1"
                  style={progress}
                />
              )}
              <path d={enabled ? "M12 11h2.5v10H12zM17.5 11H20v10h-2.5z" : "M13 10.5 22 16 13 21.5Z"} />
            </svg>
          </button>
          <button onClick={() => step(1)} aria-label="Next chapter">
            <Arrow />
          </button>
        </div>
      </div>
      <div
        ref={chapter}
        className="chapter"
        data-visible={visible}
        data-playing={playing}
        onTouchStart={(e) => {
          const t = e.touches[0];
          touch.current =
            e.touches.length === 1 && t.clientX > 24 && t.clientX < window.innerWidth - 24 ? t : null;
        }}
        onTouchCancel={() => {
          touch.current = null;
        }}
        onTouchEnd={(e) => {
          const start = touch.current;
          touch.current = null;
          if (!start || e.touches.length || window.getSelection()?.toString()) return;
          const dx = e.changedTouches[0].clientX - start.clientX;
          const dy = e.changedTouches[0].clientY - start.clientY;
          if (Math.abs(dx) > 60 && Math.abs(dx) > 1.5 * Math.abs(dy)) step(dx < 0 ? 1 : -1);
        }}
      >
        {/* Two milestones are at 19. A new chapter always redraws both digits. */}
        <Numeral key={active} age={age} />
        <div className="reflection" aria-live={playing ? "off" : "polite"} aria-atomic="true" id="storyText">
          {stories.map(([year, title, copy], i) => (
            <div className="storyPage" key={title[0]} aria-hidden={active !== i}>
              <div className="eyebrow">{year === "24" ? "My goal by 24" : "Age " + year}</div>
              <h2 id={active === i ? "storyTitle" : undefined}>
                {title[0]} <em>{title[1]}</em>
              </h2>
              <p>{copy}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="timeline" role="group" aria-label="Choose a chapter">
        {milestones.map(([label, compact], i) => (
          <button key={label} {...choice(i)}>
            <span className="story-stop" aria-hidden="true">
              {active === i && (
                <motion.span
                  className="story-marker"
                  layoutId="story-marker"
                  transition={{ duration: automatic ? 0.43 : 0, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
            </span>
            <span>
              {stories[i][0]} <em>{label}</em>
              <b aria-hidden="true">{compact}</b>
            </span>
          </button>
        ))}
      </div>
      <p className="roots">
        I was born in Jiquilpan, Michoacán. My dad went from landscaping to carpentry to running his own
        business. I wanted to work for myself one day, too.{" "}
        <a href="/northmark#roots">
          Where I come from <Arrow />
        </a>
      </p>
    </section>
  );
}
export function CareerPath() {
  const active = useSavedPath();
  const [announce, setAnnounce] = useState(false);
  const choice = choices(stages.length, active, (index) => {
    setAnnounce(true);
    saveStage(stages[index].career, stages[index].id === "interviews");
  });
  const stage = stages[active];
  const { heading: title, lead: copy, exercise: cta } = stage;
  const external = stage.id === "growth";
  const href = external ? stage.href : "#guide-" + stage.guide;
  const { tool, slug, reading, url } = recommendations[stage.career];
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const lesson = panel.current;
    const button = lesson?.previousElementSibling;
    // Only move after an explicit choice in the stacked layout. Restoring a
    // saved preference must never move the page.
    if (!announce || !lesson || !button) return;
    const top = button.getBoundingClientRect().top;
    const bounds = lesson.getBoundingClientRect();
    if (bounds.top < button.getBoundingClientRect().bottom - 1) return;
    if (top < 0 || bounds.bottom > window.innerHeight) {
      button.scrollIntoView({ block: "start" });
    }
  }, [active, announce]);
  return (
    <div className="pathGrid paths" role="group" aria-label="Choose a career stage">
      {stages.map(({ title: label }, i) => (
        <Fragment key={label}>
          <button
            {...choice(i)}
            aria-expanded={active === i}
            aria-controls={active === i ? "lessonCopy" : undefined}
          >
            <small>0{i + 1}</small>
            {label}
            <Arrow />
          </button>
          {active === i && (
            <div
              className="lesson change-copy"
              id="lessonCopy"
              ref={panel}
              role="region"
              aria-labelledby="lessonTitle"
            >
              <h3 id="lessonTitle">{title}</h3>
              <p>{copy}</p>
              <div className="lessonActions">
                <a className="underline" href={href}>
                  {cta} <Arrow dir={external ? "ext" : "right"} />
                </a>
                <Link href={"/start?stage=" + stage.id}>
                  My checklist <Arrow />
                </Link>
              </div>
              <div className="lessonLinks">
                <Link href={"/resources/" + slug}>
                  <small>Tool</small> {tool} <Arrow />
                </Link>
                <a href={url}>
                  <small>Read</small> {reading} <Arrow />
                </a>
              </div>
            </div>
          )}
        </Fragment>
      ))}
      <span className="sr-only" aria-live={announce ? "polite" : "off"}>
        {title} {cta}
      </span>
    </div>
  );
}
