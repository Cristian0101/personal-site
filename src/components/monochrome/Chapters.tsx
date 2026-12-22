"use client";
import Link from "next/link";
import {
  createContext,
  Fragment,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type KeyboardEvent,
} from "react";
import { lessons, stories } from "@/lib/reading";
import { recommendations, useSavedStage, saveStage } from "@/lib/career";
import { bldr, outflow } from "@/lib/platforms";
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
const labels = [
  "Break into tech sales",
  "Become a top BDR",
  "Become an Account Executive",
  "Start a business",
  "Grow an existing business",
];

type StageSource = "journey" | "resources";
const CareerStage = createContext<{
  stage: number;
  source?: StageSource;
  choose: (index: number, source: StageSource) => void;
} | null>(null);

// The path and the detailed exercises share one preference, even if storage is blocked.
export function CareerProvider({ children }: { children: ReactNode }) {
  const saved = useSavedStage();
  const [selection, setSelection] = useState<{ stage: number; source: StageSource }>();
  function choose(stage: number, source: StageSource) {
    setSelection({ stage, source });
    saveStage(stage);
  }
  return (
    <CareerStage.Provider
      value={{ stage: selection?.stage ?? saved ?? 0, source: selection?.source, choose }}
    >
      {children}
    </CareerStage.Provider>
  );
}

function useStage(source: StageSource, count: number) {
  const context = useContext(CareerStage);
  if (!context) throw new Error("CareerProvider is missing");
  // The resource library also has a fifth option for established owners.
  const active = Math.min(context.stage, count - 1);
  const choice = choices(count, active, (index) => context.choose(index, source));
  return { active, choice, announce: context.source === source };
}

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

const chapterTime = 6000;
const resumeDelay = 3000;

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
  const { chapter, ready, playing, enabled, toggle, interrupt, hold } = useStoryPlayback();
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
  return (
    <section
      className="section story"
      id="about"
      aria-label="My story"
      onPointerDown={hold}
      onPointerMove={(event) => {
        if (ready && event.pointerType === "mouse" && (event.movementX || event.movementY)) {
          interrupt();
        }
      }}
      onFocus={(event) => {
        if (event.target.matches("a, button:not(.playStory)")) interrupt();
      }}
    >
      <div className="rule">
        <span className="eyebrow">My story</span>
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
                  style={{
                    animationDuration: chapterTime + "ms",
                    animationPlayState: playing ? "running" : "paused",
                  }}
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
        <Numeral age={age} />
        <div className="reflection" aria-live={playing ? "off" : "polite"} aria-atomic="true" id="storyText">
          {stories.map(([year, title, copy], i) => (
            <div className="storyPage" key={title} aria-hidden={active !== i}>
              <div className="eyebrow">{year === "24" ? "My goal by 24" : "Age " + year}</div>
              <h2 id={active === i ? "storyTitle" : undefined}>{title}</h2>
              <p>{copy}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="timeline" role="group" aria-label="Choose a chapter">
        {milestones.map(([label, compact], i) => (
          <button key={label} {...choice(i)}>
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
  const { active, choice, announce } = useStage("resources", lessons.length);
  const [title, copy, cta, href] = lessons[active];
  const { tool, slug, reading, url } = recommendations[active];
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const lesson = panel.current;
    const button = lesson?.previousElementSibling;
    // Only move after an explicit choice in the stacked layout. Restoring a
    // saved preference or using the journey higher up must never move the page.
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
      {labels.map((label, i) => (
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
                  {cta} <Arrow dir={active === 4 ? "ext" : "right"} />
                </a>
                {active === 3 && (
                  <a href={bldr.href}>
                    Explore BLDR <Arrow dir="ext" />
                  </a>
                )}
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

const steps = [
  {
    label: "Get hired",
    title: "Land your first sales job.",
    copy: "Look for Business Development Representative (BDR) roles. Outflow’s free course helps you pick a company, write to the hiring manager and practice your interview. Keep track of applications in Amphivia.",
    action: "Start Outflow free",
    href: outflow.href,
  },
  {
    label: "Become a top BDR",
    title: "Book meetings that lead to deals.",
    copy: "Ask your Account Executive which meetings turned into deals and why. Use Syntri to find similar buyers with a reason to talk today. Work back from your quota to plan how many calls to make.",
    action: "Plan my week",
    href: "#guide-quota",
  },
  {
    label: "Become an AE",
    title: "Run the deal yourself.",
    copy: "An Account Executive (AE) guides a buyer from the first meeting to a signed agreement. Sit in on a call you booked. Listen for what the problem costs and who can approve the purchase.",
    action: "Read the SDR to AE guide",
    href: "#guide-ae",
  },
  {
    label: "Start a business",
    title: "Find your first paying customer.",
    copy: "At 20, I sold a restaurant a voice agent for $400 a month to answer its phones. With BLDR, start with a problem you know. Find out what someone would pay for before you build it with AI.",
    action: "Test my business idea",
    href: "#guide-business",
  },
];

export function Journey({ children }: { children: ReactNode }) {
  const { active, choice, announce } = useStage("journey", steps.length);
  return (
    <div className="journey" id="journey" data-stage={active}>
      <div role="group" aria-label="Choose your next step">
        {steps.map(({ label }, index) => (
          <button key={label} {...choice(index)} aria-controls="nextStep">
            <small aria-hidden="true">0{index + 1}</small>
            {label}
          </button>
        ))}
      </div>
      <div id="nextStep" aria-live={announce ? "polite" : "off"} aria-atomic="true">
        {steps.map(({ title, copy, action, href }, index) => (
          <div key={title} className="journeyNote" aria-hidden={index !== active} inert={index !== active}>
            <h4>{title}</h4>
            <div>
              <p>{copy}</p>
              <a href={href} className="button">
                {action} <Arrow dir={href.startsWith("#") ? "right" : "ext"} />
              </a>
            </div>
          </div>
        ))}
      </div>
      {children}
    </div>
  );
}
