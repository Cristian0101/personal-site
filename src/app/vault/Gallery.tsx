"use client";
import Image from "next/image";
import Link from "next/link";
import { useContext } from "react";
import { Selection } from "./Filters";
import { library } from "./library";
import { defaults, renderOutput } from "./output";
import { bldr, outflow } from "@/lib/platforms";
const fold = (s: string) =>
  s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
export function Gallery() {
  const selection = useContext(Selection);
  if (!selection) throw new Error("Vault gallery requires its layout");
  const { brand, setBrand, query, search, type, setType, level, setLevel } =
    selection;
  const results = library
    .filter((r) => {
      const terms = fold(
        [
          r.title,
          r.slug,
          r.audience,
          r.outcome,
          r.template,
          r.kind,
          r.brand,
          r.brand === "BLDR" ? "build with ai" : "break into tech sales",
          r.fields.flat(),
        ].join(" "),
      );
      return (
        (brand === "All" || brand === r.brand) &&
        (!type || r.kind === type) &&
        (!level || r.level === level) &&
        fold(query.trim())
          .split(/\s+/)
          .every((t) => terms.includes(t))
      );
    })
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  const active = query || level || type || brand !== "All";
  return (
    <section id="library" aria-label="Resource library">
      <div className="v-tabs">
        {[
          ["All", "All resources", ""],
          ["Outflow", "Break into tech sales", outflow.logo],
          ["BLDR", "Build with AI", bldr.logo],
        ].map(([key, title, src]) => (
          <button
            key={key}
            aria-pressed={brand === key}
            onClick={() => setBrand(key)}
          >
            {src && <Image src={src} width={23} height={22} alt="" />}
            {title}
          </button>
        ))}
      </div>
      <div className="v-filter">
        <input
          aria-label="Search resources"
          type="search"
          value={query}
          onChange={(e) => search(e.target.value)}
          placeholder="Search by task, skill or keyword"
        />
        {(["kind", "level"] as const).map((key) => (
          <select
            key={key}
            aria-label={key === "kind" ? "Type" : "Level"}
            value={key === "kind" ? type : level}
            onChange={(e) =>
              (key === "kind" ? setType : setLevel)(e.target.value)
            }
          >
            <option value="">All {key === "kind" ? "types" : "levels"}</option>
            {Array.from(new Set(library.map((r) => r[key]))).map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        ))}
      </div>
      <div className="v-count">
        <span role="status">
          {results.length} {results.length === 1 ? "resource" : "resources"}
          {!active && " · Editor’s picks first"}
        </span>
        {active && (
          <button
            onClick={() => {
              search("");
              setType("");
              setLevel("");
              setBrand("All");
            }}
          >
            Clear filters ×
          </button>
        )}
      </div>
      {!results.length && (
        <h2>No matches. Try a shorter search or clear filters.</h2>
      )}
      <div className="v-grid">
        {results.map((r) => {
          const [format, ...excerpt] = r.preview;
          const sample =
            r.kind === "Calculator"
              ? renderOutput(r, defaults(r)).split("\n").slice(0, 3)
              : excerpt;
          return (
            <Link
              key={r.slug}
              href={"/vault/" + r.slug}
              prefetch={false}
              className="v-card"
              data-brand={r.brand}
              data-format={format}
            >
              <div className="v-preview">
                <div>
                  <Image
                    src={r.brand === "BLDR" ? bldr.logo : outflow.logo}
                    width={24}
                    height={23}
                    alt=""
                  />
                  {r.brand}
                  <small>{r.featured ? "Editor’s pick" : "Example"}</small>
                </div>
                <section className="v-sample">
                  {sample.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </section>
              </div>
              <small>
                {r.kind} · {r.level}
              </small>
              <h2>{r.title} ↗</h2>
              <p>{r.outcome}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
