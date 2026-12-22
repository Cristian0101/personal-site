import { useSyncExternalStore } from "react";
import { recommendations } from "./recommendations";

export { recommendations };

const stageKey = "northmark-career-stage";
const interviewKey = "northmark-interview-stage";
const change = "northmark-stage-change";
let sessionChoice: { stage: number; interviewing: boolean } | undefined;

function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(change, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(change, notify);
  };
}

function savedStage() {
  if (sessionChoice) return sessionChoice.stage;
  try {
    const value = localStorage.getItem(stageKey);
    const index = Number(value);
    if (value && Number.isInteger(index) && index >= 0 && index < recommendations.length) return index;
  } catch {
    // The homepage can still share an in-memory selection.
  }
  return null;
}

export function saveStage(stage: number, interviewing = false) {
  try {
    localStorage.setItem(stageKey, String(stage));
    if (interviewing) localStorage.setItem(interviewKey, "1");
    else localStorage.removeItem(interviewKey);
    sessionChoice = undefined;
  } catch {
    sessionChoice = { stage, interviewing };
  }
  window.dispatchEvent(new Event(change));
}

function savedPath() {
  const career = savedStage() ?? 0;
  if (career !== 0) return career + 1;
  if (sessionChoice) return sessionChoice.interviewing ? 1 : 0;
  try {
    return localStorage.getItem(interviewKey) === "1" ? 1 : 0;
  } catch {
    return 0;
  }
}

// The roadmap separates job research and interviewing. The homepage groups them.
export function useSavedPath() {
  return useSyncExternalStore(subscribe, savedPath, () => 0);
}

export function useSavedStage() {
  return useSyncExternalStore(subscribe, savedStage, () => null);
}
