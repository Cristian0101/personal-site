"use client";
import Image from "next/image";
import Link from "next/link";
import { useContext } from "react";
import { Selection } from "./Filters";
import { library } from "./library";
import { editions } from "./editions";
import {
  MagnifyingGlass,
  ArrowUpRight,
  StackSimple,
  ArrowDown,
} from "@phosphor-icons/react";
const fold = (s: string) =>
  s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const guides = editions.map(
  ({ slug, title, brand, objective, format, featured, slides }) => ({
    slug,
    title,
    brand,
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
const tools = library.map((r) => ({
  slug: r.slug,
  title: r.title,
  brand: r.brand,
  objective: r.level,
  format: r.kind,
  featured: r.featured,
  count: 0,
  alt: "",
  summary: r.outcome,
}));
export function Gallery() {
  const state = useContext(Selection);
  if (!state) throw Error("Missing Vault selection");
  const { brand, setBrand, query, search, type, setType, level, setLevel } =
    state;
  const isTools = brand === "Tools";
  const source = (isTools ? tools : guides).filter(
    (r) => isTools || brand === "All" || brand === r.brand,
  );
  const results = source.filter((r) => {
    const terms = fold(
      [
        r.title,
        r.slug,
        r.objective,
        r.format,
        r.summary,
        r.brand,
        r.brand === "BLDR" ? "build with ai" : "tech sales",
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
    setBrand(key);
    setType("");
    setLevel("");
    search("");
  }
  return (
    <section id="library" data-brand={brand} aria-label="Resource library">
      <div className="nm-controls">
        <div className="nm-tabs">
          {[
            ["All", "All visuals"],
            ["Outflow", "Outflow"],
            ["BLDR", "BLDR"],
            ["Tools", "Tools"],
          ].map(([key, label]) => (
            <button
              key={key}
              data-brand={key}
              aria-pressed={brand === key}
              onClick={() => select(key)}
            >
              {["Outflow", "BLDR"].includes(key) && (
                <Image
                  src={"/vault/" + key.toLowerCase() + ".png"}
                  alt=""
                  width={27}
                  height={27}
                  unoptimized
                />
              )}
              {label}
            </button>
          ))}
        </div>
        <div className="nm-search">
          <label>
            <MagnifyingGlass size={19} aria-hidden />
            <input
              type="search"
              autoComplete="off"
              maxLength={140}
              aria-label="Search resources"
              placeholder={isTools ? "Search tools" : "Search the Vault"}
              value={query}
              onChange={(e) => search(e.target.value)}
            />
          </label>
          <select
            aria-label={isTools ? "Level" : "Objective"}
            value={level}
            onChange={(e) => setLevel(e.target.value)}
          >
            <option value="">All {isTools ? "levels" : "objectives"}</option>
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
            {!isTools && <option>Carousel</option>}
            {Array.from(new Set(source.map((r) => r.format))).map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="v-count">
        <span role="status">
          {results.length}{" "}
          {isTools ? "tools" : results.length === 1 ? "visual" : "visuals"}
          {!isTools &&
            results.some((x) => x.featured) &&
            "   /   Featured first"}
        </span>
        {(query || type || level || brand !== "All") && (
          <button onClick={() => select("All")}>Clear filters ×</button>
        )}
      </div>
      {!results.length && (
        <h2>Nothing matched. Try a shorter search or clear the filters.</h2>
      )}
      <div className={"nm-grid" + (isTools ? " nm-tools" : "")}>
        {results.map((r) => (
          <Link
            key={r.slug}
            href={"/vault/" + r.slug}
            prefetch={false}
            className="nm-card"
            data-brand={r.brand}
          >
            {isTools ? (
              <Image
                src={"/vault/" + r.brand.toLowerCase() + ".png"}
                alt=""
                width={46}
                height={46}
                unoptimized
              />
            ) : (
              <Image
                width={640}
                height={800}
                alt={r.alt}
                src={"/vault/media/" + r.slug + "/thumb.webp"}
                unoptimized
              />
            )}
            <div className="nm-info">
              <span>
                {r.brand} / {r.format}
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
            {isTools && <p>{r.summary}</p>}
          </Link>
        ))}
      </div>
    </section>
  );
}
