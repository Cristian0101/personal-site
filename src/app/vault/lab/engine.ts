export const blocks = {
  notes: "Approved sample notes",
  redact: "Remove identifying details",
  draft: "Model drafts a summary",
  send: "Auto-send the first draft",
  review: "Owner checks facts and scope",
  queue: "Save the approved draft locally",
};
export type Block = keyof typeof blocks;
export const start: Block[] = [
  "notes",
  "draft",
  "redact",
  "send",
  "review",
  "queue",
];
export function checkFlow(order: Block[]) {
  const at = (key: Block) => order.indexOf(key);
  if (
    order.some((k) => !Object.hasOwn(blocks, k)) ||
    new Set(order).size !== order.length ||
    start.some((k) => k !== "send" && at(k) < 0)
  )
    return ["Include each required block exactly once."];
  const issues: string[] = [];
  if (at("send") >= 0)
    issues.push(
      "Remove auto-send. The assignment ends with an internal draft.",
    );
  if (at("notes") !== 0)
    issues.push(
      "Start with approved notes. Establish the input before processing.",
    );
  if (at("redact") > at("draft"))
    issues.push("Move redaction before the model so private details stay out.");
  if (at("draft") > at("review"))
    issues.push("The owner needs a draft to check before approval.");
  if (at("review") > at("queue"))
    issues.push(
      "Review the facts before placing anything in the approved queue.",
    );
  return issues;
}
export function move(order: Block[], index: number, delta: -1 | 1) {
  const to = index + delta;
  if (index < 0 || index >= order.length || to < 0 || to >= order.length)
    return order;
  const copy = order.slice();
  copy.splice(to, 0, ...copy.splice(index, 1));
  return copy;
}
export const stages = [
  "Dials",
  "Connects",
  "Bookings",
  "Held meetings",
  "Wins",
];
export const targets = [0.2, 0.25, 0.8, 0.25];
export const funnelTips = [
  "Test the timing of one call block while keeping the account mix fixed.",
  "Review two conversations for a specific, agreed reason to meet.",
  "Check time zones and whether the invite reflects the agreed outcome.",
  "Review a lost deal for an unresolved decision or missing stakeholder.",
];
export function funnel(counts: number[]) {
  const steps = targets.map((target, i) => ({
    rate: counts[i] ? counts[i + 1] / counts[i] : null,
    lost: counts[i] - counts[i + 1],
    target,
  }));
  const gaps = steps.map((s) =>
    s.rate === null ? 0 : Math.max(0, 1 - s.rate / s.target),
  );
  const weak = gaps.indexOf(Math.max(...gaps));
  return { steps, weak: gaps[weak] ? weak : -1 };
}
export function setCount(counts: number[], i: number, n: number) {
  const out = counts.slice();
  out[i] = Math.min(i ? out[i - 1] : 500, Math.max(0, Math.round(n)));
  for (let j = i + 1; j < out.length; j++)
    out[j] = Math.min(out[j], out[j - 1]);
  return out;
}
export function estimate([
  runs,
  before,
  after,
  rate,
  fee,
  setup,
  avoided,
  cost,
]: number[]) {
  const minutes = runs * (before - after);
  const netCents =
    Math.round((minutes * rate * 100) / 60) + (avoided * cost - fee) * 100;
  const net = netCents / 100;
  return {
    hours: minutes / 60,
    net,
    annual: (netCents * 12 - setup * 100) / 100,
    months: netCents > 0 ? (setup * 100) / netCents : null,
  };
}
export const gates = [
  [
    "Where does data live?",
    "Browser-only demo",
    "Server store with account scope",
    "A demo can use fictional local data. A paid shared workspace needs a durable account boundary.",
  ],
  [
    "Who checks membership?",
    "Server checks every operation",
    "Hide the button for nonmembers",
    "A hidden button cannot enforce permission. Check the signed-in identity on each operation.",
  ],
  [
    "What confirms payment?",
    "Return to the success page",
    "Verified sandbox event matched to an order",
    "Wait for verified payment state. A redirect alone is inconclusive.",
  ],
  [
    "What happens on a retry?",
    "Return the stored receipt",
    "Create another seat",
    "A repeated event must have one effect. Store the receipt with the access change.",
  ],
  [
    "What proves the release?",
    "A successful build",
    "A staged purchase, denial test and rollback rehearsal",
    "Exercise both account isolation and recovery before real billing.",
  ],
] as const;
export const correct = [1, 0, 1, 0, 1];
export function readiness(path: number[]) {
  const status = correct.map((answer, i) =>
    path[i] === undefined ? "Open" : path[i] === answer ? "Pass" : "Revise",
  );
  const first = status.findIndex((x) => x !== "Pass");
  return { status, first, passed: status.filter((x) => x === "Pass").length };
}
export const habits = [
  ["Rehearse a difficult conversation", 10],
  ["Walk or stretch", 15],
  ["Read and recall one idea", 10],
  ["Plan tomorrow", 5],
] as const;
export const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export function schedule(
  choices: number[],
  minutes: number,
  weekdays: number[],
) {
  const needed = habits.reduce(
    (n, h, i) => n + (choices.includes(i) ? h[1] : 0),
    0,
  );
  const active = Array.from({ length: 100 }, (_, i) =>
    weekdays.includes(i % 7),
  );
  const issue = !choices.length
    ? "Choose one activity to start."
    : !weekdays.length
      ? "Choose a practice day."
      : weekdays.length === 7
        ? "Leave at least one day free each week."
        : needed > minutes
          ? "Over budget by " +
            (needed - minutes) +
            " min. Drop an activity or choose more available time."
          : "";
  return { needed, active, issue, total: active.filter(Boolean).length };
}
