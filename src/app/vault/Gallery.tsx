"use client";
import Image from "next/image";
import Link from "next/link";
import { useContext, useSyncExternalStore, useEffect, useRef } from "react";
import { Selection } from "./Filters";
import { pillars, logos } from "./series";
import { editions } from "./catalog";
import {
  MagnifyingGlass,
  ArrowUpRight,
  StackSimple,
  ArrowDown,
} from "@phosphor-icons/react";
const fold = (s: string) =>
  s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const guides = editions.map(
  ({ slug, title, brand, pillar, objective, format, featured, slides }) => ({
    slug,
    title,
    brand: logos[pillar] || brand,
    pillar,
    objective,
    format,
    featured,
    count: slides.length,
    alt: slides[0].heading + " · " + slides[0].rows[0][0],
    summary: slides
      .map((s) => [s.heading, s.takeaway, ...s.rows.flat()].join(" "))
      .join(" "),
  }),
);

const categories = ["All visuals", ...pillars];
const anchor = (name: string) =>
  name === categories[0] ? "library" : name.toLowerCase().replaceAll(" ", "-");
function subscribe(update: () => void) {
  window.addEventListener("hashchange", update);
  window.addEventListener("popstate", update);
  window.addEventListener("vault-select", update);
  return () => {
    window.removeEventListener("hashchange", update);
    window.removeEventListener("popstate", update);
    window.removeEventListener("vault-select", update);
  };
}
const snapshot = () =>
  categories.find((name) => anchor(name) === location.hash.slice(1)) ??
  categories[0];
const initial = () => categories[0];
export function Gallery() {
  const state = useContext(Selection);
  if (!state) throw Error("Missing Vault selection");
  const { query, search, type, setType, level, setLevel } = state;
  const selected = useSyncExternalStore(subscribe, snapshot, initial);
  const tabs = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const rail = tabs.current;
    const active = rail?.querySelector<HTMLButtonElement>(
      "[aria-pressed=true]",
    );
    if (rail && active) {
      const left =
        active.getBoundingClientRect().left - rail.getBoundingClientRect().left;
      if (left < 0 || left + active.offsetWidth > rail.clientWidth)
        rail.scrollLeft += left;
    }
  }, [selected]);
  const source = guides.filter(
    (r) => selected === categories[0] || selected === r.pillar,
  );
  const results = source.filter((r) => {
    const terms = fold(
      [
        r.title,
        r.slug,
        r.objective,
        r.format,
        r.summary,
        r.pillar,
        r.brand,
        r.pillar === "AI Business Optimization" || r.pillar === "BLDR"
          ? "build with ai"
          : r.brand === "Outflow"
            ? "tech sales"
            : "personal growth habit discipline",
        r.count > 1 ? "carousel" : "",
        r.objective === "Land a role" ? "sdr bdr career job interview" : "",
        r.slug === "repo-audit-prompts"
          ? "review codebase security quality"
          : "",
      ].join(" "),
    );
    return (
      (!type || r.format === type || (type === "Carousel" && r.count > 1)) &&
      (!level || r.objective === level) &&
      fold(query.trim())
        .split(/\s+/)
        .every((t) => terms.includes(t))
    );
  });
  function select(key: string) {
    history.replaceState(null, "", "#" + anchor(key));
    window.dispatchEvent(new Event("vault-select"));
    setType("");
    setLevel("");
    search("");
  }
  return (
    <section id="library" aria-label="Resource library">
      {pillars.map((title) => (
        <span key={title} id={anchor(title)} className="v-anchor" />
      ))}
      <div className="nm-controls">
        <div
          className="nm-tabs"
          ref={tabs}
          role="group"
          aria-label="Filter by collection"
        >
          {categories.map((key, i) => {
            const brand = i ? logos[pillars[i - 1]] : null;
            return (
              <button
                key={key}
                data-brand={brand}
                aria-pressed={selected === key}
                onClick={() => select(key)}
              >
                {brand && (
                  <Image
                    src={"/vault/" + brand.toLowerCase() + ".png"}
                    alt=""
                    width={24}
                    height={24}
                    unoptimized
                  />
                )}
                {key}
              </button>
            );
          })}
        </div>
        <div className="nm-search">
          <label>
            <MagnifyingGlass size={19} aria-hidden />
            <input
              type="search"
              autoComplete="off"
              maxLength={140}
              aria-label="Search resources"
              placeholder="Search the Vault"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
          </label>
          <select
            aria-label="Objective"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
          >
            <option value="">All objectives</option>
            {Array.from(new Set(source.map((r) => r.objective))).map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <select
            aria-label="Format"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">All formats</option>
            <option>Carousel</option>
            {Array.from(new Set(source.map((r) => r.format))).map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </div>
        <div className="v-count">
          <span role="status">
            {results.length} {results.length === 1 ? "visual" : "visuals"}
            {results.some((x) => x.featured) && "   /   Featured first"}
          </span>
          {(query || type || level || selected !== categories[0]) && (
            <button onClick={() => select(categories[0])}>
              Clear filters ×
            </button>
          )}
        </div>
      </div>
      {!results.length && (
        <h2>Nothing matched. Try a shorter search or clear the filters.</h2>
      )}
      <div className="nm-grid">
        {results.map((r) => (
          <Link
            key={r.slug}
            href={"/vault/" + r.slug}
            prefetch={false}
            className="nm-card"
            onClick={() => state.setBack(anchor(selected))}
            data-brand={r.brand}
          >
            <Image
              width={640}
              height={800}
              alt={r.alt}
              src={"/vault/media/" + r.slug + "/thumb.webp"}
              unoptimized
            />
            <div className="nm-info">
              <span>
                {r.pillar} · {r.format}
              </span>
              {r.count > 1 ? (
                <span>
                  <StackSimple size={17} aria-hidden />
                  {r.count} slides
                </span>
              ) : r.count === 1 ? (
                <ArrowDown size={17} aria-hidden />
              ) : null}
            </div>
            <h2>
              {r.title}
              <ArrowUpRight aria-hidden size={22} />
            </h2>
          </Link>
        ))}
      </div>
    </section>
  );
}
