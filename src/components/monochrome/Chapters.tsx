"use client";
import { useRef, useState, type KeyboardEvent } from "react";
import { lessons, stories } from "@/lib/reading";
import { consulting } from "@/lib/platforms";
import { Arrow } from "./Mark";
import { Numeral } from "./Numeral";

const milestones = [
  ["First sale", "First sale"],
  ["Night shifts", "Nights"],
  ["Knocking doors", "Doors"],
  ["Tech sales", "Tech"],
  ["Account Executive", "AE"],
];
const labels = ["Break into tech sales", "Hit your quota", "Become an Account Executive", "Start a business"];

function useChoices(count: number) {
  const [active, select] = useState(2);
  function step(delta: number) {
    select((value) => (value + delta + count) % count);
  }
  function choice(index: number) {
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
  }
  return { active, step, choice };
}

export function Story() {
  const { active, step, choice } = useChoices(stories.length);
  const touch = useRef<{ clientX: number; clientY: number } | null>(null);
  const [age, title, copy] = stories[active];
  return (
    <section className="section story" id="about" aria-label="My story">
      <div className="rule">
        <span className="eyebrow">My story</span>
        <div className="step">
          <button onClick={() => step(-1)} aria-label="Previous chapter">
            <Arrow dir="left" />
          </button>
          <button onClick={() => step(1)} aria-label="Next chapter">
            <Arrow />
          </button>
        </div>
      </div>
      <div
        className="chapter"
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
        <div className="reflection" aria-live="polite" aria-atomic="true" id="storyText">
          <div key={active} className="change-copy">
            <div className="eyebrow">Age {age}</div>
            <h2 id="storyTitle">{title}</h2>
            <p>{copy}</p>
          </div>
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
    </section>
  );
}
export function CareerPath() {
  const { active, choice } = useChoices(lessons.length);
  const [title, copy, cta, href] = lessons[active];
  return (
    <div className="pathGrid">
      <div className="paths" role="group" aria-label="Choose a career stage">
        {labels.map((label, i) => (
          <button key={label} {...choice(i)}>
            <small>0{i + 1}</small>
            {label}
            <Arrow />
          </button>
        ))}
        <a href={consulting}>
          <small>05</small>Grow an existing business
          <Arrow dir="ext" />
        </a>
      </div>
      <div className="lesson" aria-live="polite" aria-atomic="true">
        <div key={active} className="change-copy" id="lessonCopy">
          <h3>{title}</h3>
          <p>{copy}</p>
          <a className="underline" href={href}>
            {cta} <Arrow />
          </a>
        </div>
      </div>
    </div>
  );
}
