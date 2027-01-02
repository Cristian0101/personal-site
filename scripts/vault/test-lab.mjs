import assert from "node:assert/strict";
import {
  checkFlow,
  start,
  move,
  estimate,
  funnel,
  setCount,
  readiness,
  schedule,
} from "../../src/app/vault/lab/engine.ts";
import { cases, coach, roundAt } from "../../src/app/vault/lab/cases.ts";
import { labs, labFor } from "../../src/app/vault/lab/data.ts";
import { editions } from "./catalog.mjs";
for (const e of editions) assert.ok(labs.includes(labFor(e)));
for (const scenario of Object.values(cases)) {
  const scores = [];
  for (let i = 0; i < 27; i++) {
    const path = [Math.floor(i / 9), Math.floor(i / 3) % 3, i % 3];
    for (let step = 0; step < 3; step++) {
      const options = roundAt(scenario, path, step).choices;
      assert.deepEqual(options.map((row) => row[1]).sort(), [0, 1, 2]);
      assert(
        options.every(
          ([line, , reaction, feedback]) => line && reaction && feedback,
        ),
      );
    }
    const { score, next } = coach(scenario, path);
    assert(next && score >= 0 && score <= 6);
    scores.push(score);
  }
  assert.equal(scores.filter((x) => x === 6).length, 1);
  assert.equal(scores.filter((x) => x === 0).length, 1);
}
assert.equal(roundAt(cases.objections, [0], 1).skill, "Repair trust");
assert.equal(roundAt(cases.discovery, [1], 1).skill, "Recover context");
assert.equal(coach(cases.objections, [0, 2, 2]).score, 4);
assert.deepEqual(estimate([120, 12, 6, 30, 80, 800, 4, 30]), {
  net: 400,
  months: 2,
  hours: 12,
  annual: 4000,
});
assert.deepEqual(estimate([0, 0, 0, 0, 0, 0, 0, 0]), {
  net: 0,
  months: null,
  hours: 0,
  annual: 0,
});
assert.deepEqual(estimate([60, 1, 3, 20, 10, 100, -2, 5]), {
  net: -60,
  months: null,
  hours: -2,
  annual: -820,
});
assert.equal(estimate([10, 1, 0, 5, 0, 0, 0, 0]).net, 0.83);
const counts = [200, 40, 6, 5, 1];
assert.equal(funnel(counts).weak, 1);
assert.equal(funnel(setCount(counts, 2, 10)).weak, 2);
assert.equal(funnel([200, 40, 10, 8, 2]).weak, -1);
assert.deepEqual(setCount(counts, 1, 2), [200, 2, 2, 2, 1]);
assert.deepEqual(setCount(counts, 0, -5), [0, 0, 0, 0, 0]);
assert.equal(funnel([0, 0, 0, 0, 0]).steps[0].rate, null);
assert.equal(funnel([1, 0, 0, 0, 0]).weak, 0);
assert.equal(checkFlow(start).length, 2);
assert.deepEqual(move(start, 0, -1), start);
function permutations(a) {
  return a.length
    ? a.flatMap((x) =>
        permutations(a.filter((y) => y !== x)).map((z) => [x, ...z]),
      )
    : [[]];
}
const safe = ["notes", "redact", "draft", "review", "queue"];
assert.deepEqual(
  permutations(safe).filter((x) => !checkFlow(x).length),
  [safe],
);
assert(permutations(start).every((x) => checkFlow(x).length > 0));
assert(checkFlow(["draft", "draft"]).length > 0);
assert.equal(readiness([0, 0, 1, 0, 1]).first, 0);
assert.equal(readiness([1, 0, 1, 0, 1]).passed, 5);
assert.equal(readiness([1, 0]).first, 2);
assert.equal(schedule([0, 2], 25, [0, 2, 4]).total, 43);
assert.equal(schedule([0, 2], 25, [0, 2, 4]).needed, 20);
assert.equal(schedule([3], 5, [0]).total, 15);
for (const c of [
  [[], 5, [0]],
  [[1], 10, [0]],
  [[1], 25, []],
  [[1], 25, [0, 1, 2, 3, 4, 5, 6]],
])
  assert(schedule(...c).issue);
console.log(
  "Practice Lab passed · 81 dialogue paths, 840 permutations, dependencies, funnel, ROI and calendar boundaries",
);
