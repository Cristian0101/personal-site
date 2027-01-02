"use client";
import { useSyncExternalStore, useState } from "react";
import type { Resource } from "./library";
import { defaults, problem, promptFor, renderOutput } from "./output";

export function Copy({ text, label }: { text: string; label: string }) {
  const [result, set] = useState<{ value: string; ok: boolean }>();
  return (
    <div>
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            set({ value: text, ok: true });
          } catch {
            set({ value: text, ok: false });
          }
        }}
      >
        {label}
      </button>
      <span role="status">
        {result?.value === text &&
          (result.ok ? " Copied" : " Select and copy manually")}
      </span>
      {result?.value === text && !result.ok && (
        <textarea
          aria-label="Manual copy"
          readOnly
          onFocus={(e) => e.target.select()}
          value={text}
        />
      )}
    </div>
  );
}
function Download({
  name,
  text,
  json = false,
}: {
  name: string;
  text: string;
  json?: boolean;
}) {
  return (
    <button
      onClick={() => {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(
          new Blob([text], {
            type: json ? "application/json" : "text/plain;charset=utf-8",
          }),
        );
        a.download = name + (json ? ".json" : ".txt");
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 30000);
      }}
    >
      Download {json ? "tracker" : "text"}
    </button>
  );
}
const key = "northmark.jobs.v1";
function subscribe(update: () => void) {
  window.addEventListener("vault-jobs", update);
  return () => window.removeEventListener("vault-jobs", update);
}
function readJobs() {
  try {
    return localStorage.getItem(key) ?? "[]";
  } catch {
    return "";
  }
}
function Tracker({
  r,
  v,
  change,
}: {
  r: Resource;
  v: string[];
  change: (v: string[]) => void;
}) {
  const [note, setNote] = useState(""),
    [index, edit] = useState(-1);
  const snapshot = useSyncExternalStore(subscribe, readJobs, () => null);
  let rows: string[][] = [],
    ready = false;
  try {
    const data = JSON.parse(snapshot ?? "[]");
    if (
      Array.isArray(data) &&
      data.every(
        (row) =>
          Array.isArray(row) &&
          row.length === 5 &&
          row.every((x) => typeof x === "string"),
      )
    ) {
      rows = data;
      ready = snapshot !== null;
    }
  } catch {
    /* Unreadable storage must never be overwritten. */
  }
  function save(next: string[][]) {
    try {
      if ((localStorage.getItem(key) ?? "[]") !== JSON.stringify(rows)) {
        setNote("Data changed in another tab. Reload before saving.");
        return;
      }
      if (next.length) localStorage.setItem(key, JSON.stringify(next));
      else localStorage.removeItem(key);
      window.dispatchEvent(new Event("vault-jobs"));
      edit(-1);
      setNote(
        next.length
          ? "Updated on this browser."
          : "Nothing saved. Last application removed.",
      );
    } catch {
      setNote("Could not save. Download your text before leaving.");
    }
  }
  return (
    <section>
      <h3>Saved applications · {rows.length}</h3>
      <button
        disabled={!ready || !!problem(r, v)}
        onClick={() => {
          if (
            rows.some(
              (row, i) =>
                i !== index &&
                row
                  .slice(0, 2)
                  .every(
                    (x, j) =>
                      x.trim().toLowerCase() === v[j].trim().toLowerCase(),
                  ),
            )
          ) {
            setNote(
              "Already tracked. Edit the saved opening or add a job ID to the role.",
            );
            return;
          }
          save(
            index === -1
              ? [...rows, v]
              : rows.map((row, i) => (i === index ? v : row)),
          );
        }}
      >
        {index === -1 ? "Add application" : "Update application"}
      </button>
      {index !== -1 && <button onClick={() => edit(-1)}>Cancel edit</button>}
      <p role="status">
        {snapshot !== null && !ready
          ? "Local data unavailable. Use Download text. Existing data was left alone."
          : note ||
            (!rows.length
              ? "Nothing saved yet. Add an application to keep it here."
              : "")}
      </p>
      {rows.map((row, i) => (
        <div className="v-row" key={i}>
          <p>{renderOutput(r, row)}</p>
          <button
            onClick={() => {
              edit(i);
              change(row);
              setNote("Editing " + row[0]);
              document.getElementById("v0")?.focus();
            }}
          >
            Edit {row[0]}
          </button>
          <button
            disabled={index !== -1}
            onClick={() => {
              if (confirm("Delete this saved application?"))
                save(rows.filter((_, j) => j !== i));
            }}
          >
            Delete {row[0]}
          </button>
        </div>
      ))}
      {rows.length > 0 && (
        <Download
          name={r.slug}
          json
          text={JSON.stringify(
            rows.map((row) =>
              Object.fromEntries(r.fields.map(([k], i) => [k, row[i]])),
            ),
            null,
            2,
          )}
        />
      )}
    </section>
  );
}
export function Editor({ r }: { r: Resource }) {
  const [resetCount, reset] = useState(0);
  const [v, change] = useState(defaults(r)),
    [checked, tick] = useState<number[]>([]);
  const error = problem(r, v),
    lines = error ? [] : renderOutput(r, v).split("\n");
  const tests = r.template
    .split("\n")
    .map((x, i) => (x.startsWith("☐") ? i : -1))
    .filter((i) => i >= 0);
  const score =
    checked.filter((i) => tests.includes(i)).length + " / " + tests.length;
  const body = lines
    .map((x, i) => (checked.includes(i) ? x.replace("☐", "☑") : x))
    .join("\n");
  const output = tests.length
    ? body +
      "\n\n" +
      score +
      (r.slug === "star-interview" ? " points" : " complete")
    : body;
  return (
    <section className="v-editor">
      <h2>Make your own</h2>
      <p>{r.instruction}</p>
      <p>
        <small>{r.limit}</small>
      </p>
      <p>
        <small>
          Edits stay in this tab unless you save, copy or download. No AI
          account needed.
        </small>
      </p>
      <div className="v-columns">
        <div>
          {r.fields.map(([name], i) => (
            <label key={name}>
              {name}
              <input
                autoComplete="off"
                spellCheck={false}
                maxLength={500}
                id={"v" + i}
                type={name === "Due" ? "date" : "text"}
                inputMode={r.kind === "Calculator" ? "decimal" : undefined}
                value={v[i]}
                onChange={(e) => {
                  change(v.map((x, j) => (j === i ? e.target.value : x)));
                  tick([]);
                }}
              />
            </label>
          ))}
          <button
            onClick={() => {
              reset((n) => n + 1);
              change(defaults(r));
              tick([]);
            }}
          >
            Reset example
          </button>
        </div>
        <div className="v-result">
          <h3>Your result</h3>
          <p role="status">
            {error ||
              (tests.length
                ? score +
                  (r.slug === "star-interview" ? " points" : " complete")
                : "")}
          </p>
          {!error && (
            <>
              <div className="v-output">
                {lines.map((line, i) =>
                  tests.includes(i) ? (
                    <label className="v-check" key={i}>
                      <input
                        type="checkbox"
                        checked={checked.includes(i)}
                        onChange={(e) =>
                          tick(
                            e.target.checked
                              ? [...checked, i]
                              : checked.filter((n) => n !== i),
                          )
                        }
                      />
                      {line.slice(1)}
                    </label>
                  ) : (
                    <div key={i}>{line || " "}</div>
                  ),
                )}
              </div>
              <div className="v-tools">
                <Copy label="Copy result" text={output} />
                <Download
                  name={r.slug}
                  text={r.title + "\n\n" + output + "\n\n" + r.limit}
                />
              </div>
              <details>
                <summary>Optional AI prompt</summary>
                <p>
                  Remove sensitive details before pasting into your own ChatGPT
                  or Claude chat.
                </p>
                <div className="v-output">{promptFor(r, v)}</div>
              </details>
              <Copy label="Copy prompt" text={promptFor(r, v)} />
            </>
          )}
          {r.kind === "Tracker" && (
            <Tracker key={resetCount} r={r} v={v} change={change} />
          )}
        </div>
      </div>
    </section>
  );
}
