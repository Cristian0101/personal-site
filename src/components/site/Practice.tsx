"use client";

import { useSyncExternalStore } from "react";
import type { Stage } from "@/lib/field-guides";

// No answers, application details or customer names are collected.
const changes = "northmark-practice-change";
const inMemory = new Map<string, string>();
function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener(changes, update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener(changes, update);
  };
}
function saved(key: string) {
  if (inMemory.has(key)) return inMemory.get(key)!;
  try {
    const value = localStorage.getItem(key);
    return value && /^[01]{1,3}$/.test(value) ? value : "";
  } catch {
    return "";
  }
}
function toggle(key: string, index: number, checked: boolean, length: number) {
  const flags = saved(key).padEnd(length, "0").split("");
  flags[index] = checked ? "1" : "0";
  try {
    localStorage.setItem(key, flags.join(""));
    inMemory.delete(key);
  } catch {
    inMemory.set(key, flags.join(""));
  }
  window.dispatchEvent(new Event(changes));
}

export function Practice({ stage }: { stage: Stage }) {
  const key = "northmark-practice:v1:" + stage.id;
  const flags = useSyncExternalStore(
    subscribe,
    () => saved(key),
    () => "",
  );
  const count = stage.tasks.filter((_, i) => flags[i] === "1").length;
  return (
    <fieldset className="practice">
      <legend className="sr-only">{stage.title} practice</legend>
      {stage.tasks.map((task, i) => (
        <label key={task}>
          <input
            type="checkbox"
            checked={flags[i] === "1"}
            onChange={(event) => toggle(key, i, event.target.checked, stage.tasks.length)}
          />
          <span>{task}</span>
        </label>
      ))}
      <div className="practice-status" role="status">
        {count > 0 &&
          count +
            " of " +
            stage.tasks.length +
            " complete" +
            (inMemory.has(key) ? " · This visit only" : " · Saved in this browser")}
      </div>
    </fieldset>
  );
}
