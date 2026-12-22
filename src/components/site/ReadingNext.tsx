"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { recommendations, useSavedStage } from "@/lib/career";

export function ReadingNext({ current, children }: { current: string; children?: ReactNode }) {
  const stage = useSavedStage();
  if (stage === null || (stage === 0 && children)) return children;

  const { tool, slug, reading, url } = recommendations[stage];
  return (
    <aside className="reading-next" aria-label="Recommended for your career stage">
      <p className="resource-kicker">Your next step</p>
      <Link href={"/resources/" + slug}>
        {tool} <span aria-hidden="true">→</span>
      </Link>
      {url !== current && (
        <Link href={url.startsWith("#") ? "/" + url : url}>
          {reading} <span aria-hidden="true">→</span>
        </Link>
      )}
    </aside>
  );
}
