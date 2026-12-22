"use client";

import Link from "next/link";
import { Arrow } from "@/components/monochrome/Mark";
import { Practice } from "@/components/site/Practice";
import { recommendations, useSavedPath } from "@/lib/career";
import { stages, type GuideId } from "@/lib/field-guides";

export function FieldExercise({ id }: { id: GuideId }) {
  const current = stages[useSavedPath()];
  // The first guide covers two stages. Keep the reader on their own exercise.
  const stage = current.guide === id ? current : stages.find((entry) => entry.guide === id)!;
  const tool = recommendations[stage.career];
  return (
    <section className="field-exercise" aria-labelledby="practice-title">
      <p className="blog-doc__label">Put it into practice</p>
      <h2 id="practice-title">{stage.heading}</h2>
      <Practice stage={stage} />
      <div className="guide-links">
        <Link href={"/resources/" + tool.slug}>
          {tool.tool} <Arrow />
        </Link>
        <Link href={"/start?stage=" + stage.id}>
          View your path <Arrow />
        </Link>
      </div>
    </section>
  );
}
