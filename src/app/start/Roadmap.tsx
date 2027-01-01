"use client";

import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { Arrow } from "@/components/monochrome/Mark";
import { Practice } from "@/components/site/Practice";
import { recommendations, saveStage, useSavedPath } from "@/lib/career";
import { guidePath, numberLabel, stages } from "@/lib/field-guides";

const change = "northmark-path-change";
function subscribe(update: () => void) {
  window.addEventListener("popstate", update);
  window.addEventListener(change, update);
  return () => {
    window.removeEventListener("popstate", update);
    window.removeEventListener(change, update);
  };
}
function linkedStage() {
  const id = new URLSearchParams(location.search).get("stage");
  return stages.findIndex((stage) => stage.id === id);
}

export function Roadmap() {
  const saved = useSavedPath();
  const linked = useSyncExternalStore(subscribe, linkedStage, () => -1);
  const active = linked < 0 ? saved : linked;
  const stage = stages[active];
  const tool = recommendations[stage.career];
  const heading = useRef<HTMLHeadingElement>(null);
  const focusStep = useRef(false);
  const buttons = useRef<HTMLDivElement>(null);
  const last = active === stages.length - 1;
  const isAE = stage.id === "ae";

  useEffect(() => {
    if (linked >= 0) saveStage(stage.career, stage.id === "interviews");
    if (focusStep.current) {
      focusStep.current = false;
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "nearest" });
    }
  }, [linked, stage]);

  function select(index: number, moveFocus = false) {
    focusStep.current = moveFocus;
    const url = new URL(location.href);
    url.searchParams.set("stage", stages[index].id);
    url.hash = "";
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new Event(change));
  }

  return (
    <section aria-label="Your path" className="roadmap">
      <div className="map-heading">
        <span className="eyebrow">Your path</span>
        <Link href="/guides">
          Field guides <Arrow />
        </Link>
      </div>
      <div className="map-grid">
        <div ref={buttons} role="group" aria-label="Choose your stage" className="map-choices">
          {stages.map(({ title, id }, index) => (
            <button
              key={id}
              type="button"
              aria-controls="stage-detail"
              aria-pressed={active === index}
              onClick={() => select(index)}
              onKeyDown={(event) => {
                const keys: Record<string, number> = {
                  Home: 0,
                  End: stages.length - 1,
                  ArrowUp: index - 1,
                  ArrowLeft: index - 1,
                  ArrowDown: index + 1,
                  ArrowRight: index + 1,
                };
                if (!Object.hasOwn(keys, event.key)) return;
                event.preventDefault();
                const next = (keys[event.key] + stages.length) % stages.length;
                select(next);
                buttons.current?.querySelectorAll("button")[next]?.focus();
              }}
            >
              <small>{numberLabel(index)}</small>
              <span>{title}</span>
              <Arrow />
            </button>
          ))}
        </div>
        <div className="map-picker">
          <select
            aria-label="Choose your stage"
            aria-controls="stage-detail"
            value={active}
            onChange={(event) => select(Number(event.target.value))}
          >
            {stages.map(({ title, id }, index) => (
              <option key={id} value={index}>
                {numberLabel(index)} · {title}
              </option>
            ))}
          </select>
          <Arrow dir="down" />
        </div>
        <div id="stage-detail" className="stage-detail">
          <div className="stage-count" aria-hidden="true">
            {numberLabel(active)} / {numberLabel(stages.length - 1)}
            <span className="stage-track">
              {stages.map(({ id }, index) => (
                <span key={id} data-current={index === active} />
              ))}
            </span>
          </div>
          <div key={stage.id} className="change-copy">
            <h2 tabIndex={-1} ref={heading} aria-live="polite">
              {stage.heading}
            </h2>
            <p>{stage.lead}</p>
            <Practice stage={stage} />
            <div className="stage-actions">
              {isAE ? (
                <Link href={stage.href} className="button">
                  {stage.action} <Arrow />
                </Link>
              ) : (
                <a href={stage.href} className="button">
                  {stage.action} <Arrow dir="ext" />
                </a>
              )}
              <Link href={"/resources/" + tool.slug}>
                {tool.tool} <Arrow />
              </Link>
            </div>
          </div>
          <div className="stage-more">
            {isAE ? (
              <Link href="/northmark#path">Read my founder’s letter</Link>
            ) : (
              <Link href={guidePath(stage.guide)}>Read the field guide</Link>
            )}
            {last ? (
              <Link href="/now">
                What I’m working on <Arrow />
              </Link>
            ) : (
              <button type="button" onClick={() => select(active + 1, true)}>
                Next stage <Arrow />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
