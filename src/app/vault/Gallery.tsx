"use client";
import Image from "next/image";
import Link from "next/link";
import {
  useContext,
  useSyncExternalStore,
  useLayoutEffect,
  useRef,
} from "react";
import { Selection } from "./Filters";
import { pillars, logos } from "./series";
import { editions } from "./catalog";
import {
  MagnifyingGlass,
  ArrowCounterClockwise,
  CaretDown,
  Target,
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

const categories = ["All visuals", ...pillars] as const;
const tabBrand = (key: (typeof categories)[number]) =>
  key === "All visuals" ? undefined : logos[key];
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
function GalleryFilter({
  label,
  value,
  options,
  onChange,
}: {
  label: "Objective" | "Format";
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  const Icon = label === "Objective" ? Target : StackSimple;
  const choices = Array.from(new Set(options)).sort();
  if (label === "Format") choices.unshift("Carousel");
  return (
    <div className="nm-picker" data-active={!!value}>
      <Icon size={19} aria-hidden />
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">All {label.toLowerCase()}s</option>
        {choices.map((choice) => (
          <option key={choice} value={choice}>
            {choice}
          </option>
        ))}
      </select>
      <CaretDown size={15} weight="bold" aria-hidden />
    </div>
  );
}

export function Gallery() {
  const state = useContext(Selection);
  if (!state) throw Error("Missing Vault selection");
  const { query, search, type, setType, level, setLevel } = state;
  const selected = useSyncExternalStore(subscribe, snapshot, initial);
  const tabs = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const changing = useRef(false);
  useLayoutEffect(() => {
    const rail = tabs.current;
    const active = rail?.querySelector<HTMLButtonElement>(
      "[aria-pressed=true]",
    );
    if (!rail || !active) return;
    const animate =
      changing.current &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches;
    changing.current = false;
    // Measure in the rail's coordinate space so touch scrolling needs no listener.
    const position = () => {
      rail.style.setProperty("--tab-x", active.offsetLeft + "px");
      rail.style.setProperty("--tab-width", active.offsetWidth + "px");
    };
    rail.toggleAttribute("data-glide", animate);
    position();
    const observer = new ResizeObserver(position);
    observer.observe(rail);
    rail
      .querySelectorAll("button")
      .forEach((button) => observer.observe(button));
    const left = active.offsetLeft;
    const right = left + active.offsetWidth;
    if (left < rail.scrollLeft || right > rail.scrollLeft + rail.clientWidth) {
      rail.scrollTo({
        left: (left + right - rail.clientWidth) / 2,
        behavior: animate ? "smooth" : "instant",
      });
    }
    // Only animate the leading cards on an explicit switch, never during search
    // or deep-link hydration. Reuse existing links and their decoded thumbnails.
    const cards = grid.current?.querySelectorAll<HTMLElement>(
      ".nm-card:nth-child(-n+6)",
    );
    const animations =
      animate && cards
        ? Array.from(cards, (card, i) =>
            card.animate(
              [
                { opacity: 0.12, transform: "translateY(9px)" },
                { opacity: 1, transform: "none" },
              ],
              {
                duration: 310,
                delay: i * 22,
                easing: "cubic-bezier(.22, 1, .36, 1)",
                fill: "backwards",
              },
            ),
          )
        : [];
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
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
    changing.current = key !== selected;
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
          {categories.map((key) => {
            const brand = tabBrand(key);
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
          <span
            className="nm-indicator"
            data-brand={tabBrand(selected)}
            aria-hidden="true"
          />
        </div>
        <div className="nm-search" data-brand={tabBrand(selected)}>
          <div className="nm-query">
            <label>
              <MagnifyingGlass size={21} aria-hidden />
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
            <span role="status">
              {results.length} {results.length === 1 ? "visual" : "visuals"}
            </span>
            {(query || type || level || selected !== categories[0]) && (
              <button
                className="nm-clear"
                aria-label="Reset filters"
                title="Clear all filters"
                onClick={() => {
                  select(categories[0]);
                  tabs.current
                    ?.querySelector("button")
                    ?.focus({ preventScroll: true });
                }}
              >
                <ArrowCounterClockwise size={17} weight="bold" aria-hidden />
                <span>Reset</span>
              </button>
            )}
          </div>
          <GalleryFilter
            label="Objective"
            value={level}
            onChange={setLevel}
            options={source.map((r) => r.objective)}
          />
          <GalleryFilter
            label="Format"
            value={type}
            onChange={setType}
            options={source.map((r) => r.format)}
          />
        </div>
      </div>
      {!results.length && (
        <h2>Nothing matched. Try a shorter search or clear the filters.</h2>
      )}
      <div className="nm-grid" ref={grid}>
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
