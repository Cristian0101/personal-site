"use client";
import { useState } from "react";
import Image from "next/image";
import { businesses, buildingFilters, type BuildingFilter, type Business } from "@/lib/businesses";
import { platforms } from "@/lib/platforms";
import { Arrow } from "../monochrome/Mark";

function CompanyRow({ business: b }: { business: Business }) {
  const product = platforms.find((p) => p.slug === b.slug);
  const archived = b.slug === "deploytruth";
  const href = product?.href ?? b.href;
  return (
    <details className="company-row" id={b.slug}>
      <summary>
        <Image
          src={product ? "/monochrome/logos/" + product.slug + ".webp" : b.logo}
          alt=""
          width={64}
          height={64}
          unoptimized={!!product}
        />
        <strong>{b.name}</strong>
        <span>{archived ? "Archive" : (b.stateLabel ?? b.state)}</span>
        <Arrow dir="down" />
      </summary>
      <div className="company-detail">
        <p>{b.overview}</p>
        <dl>
          {[
            ["Who it is for", b.audience],
            ["Core offer", b.offer + " · " + b.price],
            ["Outcome", b.outcome],
            ["Features", b.features.join(" · ")],
            ["Reported figures", b.income?.display],
          ].map(
            ([label, text]) =>
              text && (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{text}</dd>
                </div>
              ),
          )}
        </dl>
        {href ? (
          <a className="underline" href={href}>
            {b.linkLabel ?? "Visit " + b.name} <Arrow dir="ext" />
          </a>
        ) : (
          <span>{b.footerLabel ?? "In active development"}</span>
        )}
        {product && b.href && b.href !== href && (
          <a className="legacy-link" href={b.href}>
            {b.name} on Whop <Arrow dir="ext" />
          </a>
        )}
      </div>
    </details>
  );
}
export function BuildingBoard() {
  const [filter, setFilter] = useState<BuildingFilter>("all");
  const rows = businesses.filter((b) => filter === "all" || b.lane === filter);
  return (
    <div className="building-board">
      <div className="filters" role="group" aria-label="Filter projects">
        {buildingFilters.map(({ id, label }) => (
          <button
            key={id}
            aria-pressed={filter === id}
            aria-controls="building-list"
            onClick={() => setFilter(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <p role="status" className="project-total">
        {rows.length} {rows.length === 1 ? "project" : "projects"}
      </p>
      <div id="building-list">
        {rows.map((row) => (
          <CompanyRow key={row.slug} business={row} />
        ))}
      </div>
    </div>
  );
}
