"use client";
import { useState, useRef, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUp, ArrowDown, ArrowClockwise } from "@phosphor-icons/react";
import type { Lab } from "./data";
import { cases, coach, roundAt } from "./cases";
import {
  blocks,
  checkFlow,
  move,
  start,
  type Block,
  stages,
  targets,
  funnel,
  funnelTips,
  setCount,
  estimate,
  gates,
  readiness,
  days,
  habits,
  schedule,
} from "./engine";

const dollars = (n: number) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  });
const pct = (n: number) => Number((100 * n).toFixed(1)) + "%";
function save(filename: string, content: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([content], { type: "text/plain;charset=utf-8" }),
  );
  a.download = filename + ".txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 15000);
}
function Result({
  score,
  tip,
  children,
}: {
  score: string;
  tip: string;
  children?: ReactNode;
}) {
  return (
    <div className="lab-feedback">
      <div role="status">
        <strong>{score}</strong>
        <p>{tip}</p>
      </div>
      {children}
    </div>
  );
}
function Conversation({ id }: { id: keyof typeof cases }) {
  const [path, set] = useState<number[]>([]),
    [choice, pick] = useState<number | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const s = cases[id],
    i = path.length,
    total = s.rounds.length,
    done = i === total;
  const stage = roundAt(s, path, i),
    answer = choice === null ? null : stage.choices[choice];
  const result = coach(s, path);
  return (
    <div className="lab-layout">
      <aside>
        <div className="lab-tag">Case file / {s.role}</div>
        <p>{s.context}</p>
        <ol>
          {s.rounds.map((_, n) => (
            <li key={n} aria-current={i === n ? "step" : undefined}>
              {roundAt(s, path, n).skill}
              <b>{result.attempts[n]?.[1] ?? "–"} / 2</b>
            </li>
          ))}
        </ol>
        <small>
          2 for a specific response that fits the evidence, 1 for a partial
          answer, 0 for missing the cue.
        </small>
      </aside>
      <div className="lab-panel">
        <div className="lab-tag">
          {done ? "Debrief" : "Turn " + (i + 1) + " of " + total}
        </div>
        <h2 tabIndex={-1} ref={heading}>
          {done
            ? "Your score · " + result.score + " / 6"
            : "“" + stage.question + "”"}
        </h2>
        {done ? (
          <>
            <Result
              score={
                result.score === 6
                  ? "Ready for another rep"
                  : "Work on this next"
              }
              tip={result.next}
            />
            <h3>Worked response</h3>
            <p>{s.model}</p>
            <button
              onClick={() =>
                save(
                  id,
                  [
                    s.role,
                    ...result.attempts.map(
                      ([line, n, reply, why]) =>
                        line + " (" + n + "/2)\n" + reply + "\n" + why,
                    ),
                    s.model,
                    result.next,
                  ].join("\n\n"),
                )
              }
            >
              Download debrief ↓
            </button>
          </>
        ) : (
          <>
            <div className="lab-answers">
              {stage.choices.map(([line], n) => (
                <button
                  key={line}
                  disabled={choice !== null && choice !== n}
                  aria-pressed={choice === n}
                  onClick={() => pick(n)}
                >
                  <span>{String.fromCharCode(n + 65)}</span>
                  {line}
                </button>
              ))}
            </div>
            {answer && (
              <>
                <Result
                  score={"“" + answer[2] + "” · " + answer[1] + " / 2"}
                  tip={answer[3]}
                />
                <button
                  className="v-primary"
                  onClick={() => {
                    set([...path, choice!]);
                    pick(null);
                    requestAnimationFrame(() => heading.current?.focus());
                  }}
                >
                  {i + 1 === total ? "See debrief" : "Next turn"} →
                </button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function Flow() {
  const [order, set] = useState<Block[]>(start);
  const issues = checkFlow(order);
  const plan = [
    "Local workflow · shift summary",
    "Input · Fictional note A, two late requests. No named customers.",
    "Output · A local draft, no external action.",
    "Owner · Shift lead. Check every number against note A and return unsupported claims.",
    ...order.map((b, i) => i + 1 + ". " + blocks[b]),
  ].join("\n");
  return (
    <div className="lab-layout">
      <aside>
        <div className="lab-tag">Brief / Shift summary</div>
        <h2>One draft. No sends.</h2>
        <p>
          A shift lead has two late requests in a sample note. Arrange the steps
          so only a checked summary enters the local queue.
        </p>
        <small>
          Use the arrows to move a block. Remove the step outside the brief.
        </small>
        <div className="lab-route">
          {order.map((x, i) => (
            <span key={x}>
              {i > 0 ? "→ " : ""}
              {x}
            </span>
          ))}
        </div>
      </aside>
      <div className="lab-panel">
        <ol className="lab-blocks">
          {order.map((block, i) => (
            <li key={block}>
              <span>{i + 1}</span>
              <b>{blocks[block]}</b>
              {block === "send" && (
                <button
                  aria-label="Remove auto-send"
                  onClick={() => set(order.filter((a) => a !== "send"))}
                >
                  Remove
                </button>
              )}
              {([-1, 1] as const).map((d) => (
                <button
                  key={d}
                  disabled={i + d < 0 || i + d === order.length}
                  aria-label={
                    "Move " + blocks[block] + (d === -1 ? " up" : " down")
                  }
                  onClick={() => set(move(order, i, d))}
                >
                  {d === -1 ? <ArrowUp /> : <ArrowDown />}
                </button>
              ))}
            </li>
          ))}
        </ol>
        <Result
          score={5 - issues.length + " / 5 checks passed"}
          tip={
            issues[0] ??
            "Ready for a dry run. Check the output against the two requests and return anything unsupported."
          }
        >
          {issues.length > 1 && (
            <ul>
              {issues.slice(1).map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
        </Result>
        <button
          className="v-primary"
          disabled={issues.length > 0}
          onClick={() => save("workflow", plan)}
        >
          Download plan ↓
        </button>
      </div>
    </div>
  );
}
function Range({
  name,
  value,
  max,
  change,
  min = 0,
  step = 1,
  unit = "",
}: {
  name: string;
  value: number;
  max: number;
  change: (n: number) => void;
  min?: number;
  step?: number;
  unit?: string;
}) {
  return (
    <label className="lab-range">
      <span>
        {name}
        <strong>
          {value}
          {unit}
        </strong>
      </span>
      <input
        aria-label={name}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={max === min}
        onChange={(e) => change(Number(e.target.value))}
      />
    </label>
  );
}
function Funnel() {
  const [values, set] = useState([200, 40, 6, 5, 1]);
  const { steps, weak } = funnel(values);
  return (
    <div className="lab-layout">
      <aside>
        <h2>One call cohort</h2>
        <p>
          Try raising bookings from six to ten without changing attendance.
          Which stage needs attention now?
        </p>
        {stages.map((name, i) => (
          <Range
            key={name}
            name={name}
            max={i ? values[i - 1] : 500}
            value={values[i]}
            change={(n) => set(setCount(values, i, n))}
          />
        ))}
        <small>
          Later counts cannot exceed earlier counts. Lowering a stage also caps
          all later stages.
        </small>
      </aside>
      <div className="lab-panel">
        <div className="lab-tag">Conversion / loss by stage</div>
        {steps.map(({ rate, lost, target }, i) => (
          <div className="lab-rate" key={i}>
            <b>
              {stages[i]} → {stages[i + 1]}
            </b>
            <div>
              {values[i + 1]} / {values[i]} ·{" "}
              {rate === null ? "No base" : pct(rate)} · {lost} lost
            </div>
            <div className="lab-track">
              <span style={{ width: pct(rate ?? 0) }} />
              <i style={{ left: pct(target) }} />
            </div>
          </div>
        ))}
        <Result
          score={
            !values[0]
              ? "No calls to diagnose"
              : weak < 0
                ? "All sample targets met"
                : "Focus on " + stages[weak + 1].toLowerCase()
          }
          tip={
            !values[0]
              ? "Add calls first. With no denominator, the rate is undefined."
              : weak < 0
                ? "Review a larger cohort before changing your process."
                : funnelTips[weak]
          }
        />
        <small>
          White markers are fictional targets ({targets.map(pct).join(", ")}).
          Priority uses the largest proportional shortfall, 1 − actual rate ÷
          target. Ties go to the earlier stage.
        </small>
      </div>
    </div>
  );
}
const roiFields: [string, number, number, number?][] = [
  ["Tasks per month", 1000, 10],
  ["Manual minutes each", 60, 1],
  ["With review, minutes each", 60, 1],
  ["Value per hour ($)", 200, 5],
  ["Monthly fees ($)", 1000, 10],
  ["Setup cost ($)", 10000, 50],
  ["Errors avoided per month", 20, 1, -20],
  ["Cost per error ($)", 250, 5],
];
function Roi() {
  const [values, set] = useState([120, 12, 6, 30, 80, 800, 4, 30]);
  const { net, months, hours, annual } = estimate(values);
  const [runs, , , rate, fee, setup, avoided, cost] = values;
  const min = Math.min(-setup, annual),
    max = Math.max(0, annual),
    y = (n: number) => 190 - (166 * (n - min)) / (max - min || 1);
  return (
    <div className="lab-layout">
      <aside>
        <h2>Test an assumption</h2>
        <p>
          Time a few real tasks first. Include approvals, correction time and
          training. Try doubling review time.
        </p>
        {roiFields.map(([name, max, step, min], i) => (
          <Range
            key={name}
            name={name}
            min={i === 6 ? Math.max(-runs, min!) : 0}
            max={i === 6 ? Math.min(runs, max) : max}
            value={values[i]}
            step={step}
            change={(n) => {
              const next = values.slice();
              next[i] = n;
              next[6] = Math.min(next[0], Math.max(-next[0], next[6]));
              set(next);
            }}
          />
        ))}
      </aside>
      <div className="lab-panel">
        <div className="lab-tag">Illustrative / 12 months</div>
        <h2>{dollars(annual)} net</h2>
        <svg
          className="lab-chart"
          viewBox="0 0 420 225"
          role="img"
          aria-label={
            "Cumulative value from " +
            dollars(-setup) +
            " at setup to " +
            dollars(annual) +
            " at month twelve"
          }
        >
          {Array.from({ length: 13 }, (_, i) => (
            <path
              key={i}
              d={"M" + (20 + 31.5 * i) + " 18v174"}
              stroke="#ffffff20"
            />
          ))}
          <path
            d={"M18 " + y(0) + "h384"}
            stroke="white"
            strokeDasharray="5 4"
          />
          <line
            key={values.join("-")}
            pathLength="1"
            x1="20"
            y1={y(-setup)}
            x2="398"
            y2={y(annual)}
            stroke="currentColor"
            strokeWidth="4"
          />
          {months !== null && months <= 12 && (
            <circle cx={20 + 31.5 * months} cy={y(0)} r="7" fill="white" />
          )}
          <text x="10" y="218">
            Setup
          </text>
          <text x="320" y="218">
            Month 12
          </text>
        </svg>
        <Result
          score={
            net > 0
              ? setup
                ? "Break-even · " + months!.toFixed(2) + " months"
                : "No setup to recover"
              : net === 0 && !setup
                ? "No gain or loss"
                : "No positive payback"
          }
          tip={
            net <= 0
              ? "Measure the slowest review step before expanding."
              : annual < 0
                ? "Monthly value is positive but year one is negative. Price a smaller trial."
                : "Validate the time saved against a manual batch before committing."
          }
        />
        <p>
          {hours.toFixed(2)} h × {dollars(rate)} + {dollars(avoided * cost)}{" "}
          error savings − {dollars(fee)} fees = <b>{dollars(net)} / month</b>.
        </p>
        <small>
          Year one = 12 months of net value less {dollars(setup)} setup. Error
          count can be negative. Exclude costs already in review time. Time
          value estimates capacity. Cash savings require a real expense
          reduction.
        </small>
      </div>
    </div>
  );
}

function Launch() {
  const [path, set] = useState<number[]>([]);
  const [gate, visit] = useState(0);
  const result = readiness(path);
  const completed = gate === gates.length,
    stage = gates[gate];
  return (
    <div className="lab-layout">
      <aside>
        <div className="lab-tag">Test project / Shared calendar</div>
        <h2>One paying team</h2>
        <p>
          Move from a local demo to a team booking app. Work only with test
          users and sandbox transactions.
        </p>
        <ol>
          {gates.map(([label], i) => (
            <li key={label} aria-current={gate === i ? "step" : undefined}>
              {label}
              <b>{result.status[i]}</b>
            </li>
          ))}
        </ol>
      </aside>
      <div className="lab-panel">
        {completed ? (
          <>
            <h2>Readiness · {result.passed} / 5</h2>
            <Result
              score={
                result.first < 0
                  ? "Run a staged rehearsal"
                  : "First dependency to revisit"
              }
              tip={
                result.first < 0
                  ? "A passing plan still needs a real sandbox test with a second team and replayed event."
                  : gates[result.first][3]
              }
            />
            {result.first >= 0 && (
              <button className="v-primary" onClick={() => visit(result.first)}>
                Review dependency
              </button>
            )}
            <button
              onClick={() =>
                save(
                  "release-checklist",
                  gates
                    .map(([label, , , test], i) =>
                      [label, result.status[i], test].join(" · "),
                    )
                    .join("\n\n"),
                )
              }
            >
              Download checklist ↓
            </button>
          </>
        ) : (
          <>
            <div className="lab-tag">Gate {gate + 1} of 5</div>
            <h2>{stage[0]}</h2>
            <div className="lab-answers">
              {[stage[1], stage[2]].map((item, i) => (
                <button
                  key={item}
                  aria-pressed={path[gate] === i}
                  onClick={() => {
                    const next = path.slice();
                    next[gate] = i;
                    set(next);
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
            {path[gate] !== undefined && (
              <Result
                score={
                  result.status[gate] === "Pass"
                    ? "Sound decision"
                    : "Needs revision"
                }
                tip={stage[3]}
              >
                {result.first >= 0 && result.first < gate && (
                  <small>
                    Earlier dependency still open · {gates[result.first][0]}
                  </small>
                )}
              </Result>
            )}
            <button
              className="v-primary"
              disabled={path[gate] === undefined}
              onClick={() => visit(path.length === 5 ? 5 : gate + 1)}
            >
              {gate === 4 || path.length === 5
                ? "Check readiness"
                : "Next gate"}{" "}
              →
            </button>
          </>
        )}
      </div>
    </div>
  );
}
function toggle(a: number[], n: number) {
  return a.includes(n) ? a.filter((i) => i !== n) : [...a, n];
}
function Reset() {
  const [mins, budget] = useState(25),
    [chosen, choose] = useState([0, 2]),
    [weekdays, on] = useState([0, 2, 4]),
    [done, mark] = useState<number[]>([]),
    [week, select] = useState(0);
  const { needed, active, issue, total } = schedule(chosen, mins, weekdays);
  const first = week * 7,
    planned = active.slice(first, first + 7).filter(Boolean).length,
    completed = done.filter((d) => d >= first && d < first + 7).length;
  const routine = habits
    .filter((_, i) => chosen.includes(i))
    .map(([label, n]) => label + " · " + n + " min");
  function restart() {
    mark([]);
    select(0);
  }
  return (
    <div className="lab-layout">
      <aside>
        <h2>Build a repeatable week</h2>
        <p>
          Start on a Monday. Choose time you already have after rest and
          commitments. Changing the plan clears this run’s checkmarks.
        </p>
        <Range
          name="Available minutes per practice day"
          min={5}
          max={60}
          step={5}
          value={mins}
          change={(n) => {
            restart();
            budget(n);
          }}
        />
        <div className="lab-checks">
          {habits.map(([name, n], i) => (
            <label key={name}>
              <input
                type="checkbox"
                checked={chosen.includes(i)}
                onChange={() => {
                  restart();
                  choose(toggle(chosen, i));
                }}
              />
              {name} · {n} min
            </label>
          ))}
        </div>
        <div className="weekdays">
          {days.map((d, i) => (
            <button
              key={d}
              aria-pressed={weekdays.includes(i)}
              onClick={() => {
                restart();
                on(toggle(weekdays, i));
              }}
            >
              {d}
            </button>
          ))}
        </div>
        <Result
          score={needed + " / " + mins + " min scheduled"}
          tip={
            issue ||
            mins - needed + " min spare. Keep the unselected days free."
          }
        />
      </aside>
      <div className="lab-panel">
        <div className="lab-tag">100 days / Monday start</div>
        <h2>{issue ? "Adjust your plan" : total + " practice days"}</h2>
        <small>
          Each row is one week. Select a scheduled day to record a practice. Dim
          days are free.
        </small>
        <div className="lab-calendar">
          {days.map((d) => (
            <b key={d}>{d[0]}</b>
          ))}
          {active.map((yes, i) => (
            <button
              key={i}
              aria-label={"Day " + (i + 1) + (yes ? ", practice" : ", free")}
              disabled={!!issue || !yes}
              aria-pressed={done.includes(i)}
              onClick={() => {
                mark(toggle(done, i));
                select(Math.floor(i / 7));
              }}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <label>
          Review week{" "}
          <select
            aria-label="Review week"
            value={week}
            onChange={(e) => select(+e.target.value)}
          >
            {Array.from({ length: 15 }, (_, i) => (
              <option key={i} value={i}>
                {i + 1}
              </option>
            ))}
          </select>
        </label>
        <Result
          score={
            issue
              ? "Plan on hold"
              : "Week " +
                (week + 1) +
                " · " +
                completed +
                " / " +
                planned +
                " complete"
          }
          tip={
            issue ||
            (!planned
              ? "No sessions scheduled in this partial week."
              : completed === planned
                ? "Compare one attempt with last week. Protect your next rest day."
                : "Try one session at the same cue. Resume after missed days without doubling up.")
          }
        />
        <button
          disabled={!!issue}
          onClick={() =>
            save(
              "100-day-plan",
              [
                "Monday start",
                ...routine,
                ...active.map(
                  (yes, i) =>
                    "Day " +
                    (i + 1) +
                    " · " +
                    (yes
                      ? done.includes(i)
                        ? "Complete"
                        : "Practice"
                      : "Free"),
                ),
              ].join("\n"),
            )
          }
        >
          Download calendar ↓
        </button>
      </div>
    </div>
  );
}
function Run({ id }: { id: Lab["id"] }) {
  switch (id) {
    case "workflow":
      return <Flow />;
    case "roi":
      return <Roi />;
    case "funnel":
      return <Funnel />;
    case "launch":
      return <Launch />;
    case "reset":
      return <Reset />;
    default:
      return <Conversation id={id} />;
  }
}
export function Player({ lab }: { lab: Lab }) {
  const [attempt, replay] = useState(0);
  const top = useRef<HTMLDivElement>(null);
  return (
    <>
      <div className="lab-line" ref={top}>
        <p>{lab.hint}</p>
        <button
          onClick={() => {
            replay(attempt + 1);
            top.current?.scrollIntoView({ block: "start" });
          }}
        >
          <ArrowClockwise aria-hidden />
          Reset & replay
        </button>
      </div>
      <Run key={attempt} id={lab.id} />
      <footer className="lab-line">
        <Link href={"/vault/" + lab.guide}>Read the companion guide →</Link>
        {lab.id === "reset" ? (
          <Link href="/vault/week-design">Review a weekly plan →</Link>
        ) : (
          <a
            referrerPolicy="no-referrer"
            href={
              lab.brand === "Outflow"
                ? "https://outflow.academy/free"
                : "https://bldr.academy/lite"
            }
          >
            {lab.brand === "Outflow"
              ? "Start Outflow Free"
              : "Explore BLDR Lite"}{" "}
            ↗
          </a>
        )}
      </footer>
    </>
  );
}
