/** Offline contract examples only. No app imports this file or accepts an address. */
import assert from "node:assert/strict";
import { editions } from "./catalog.mjs";

const receipts = new Map();
function receive(request, unavailable = false) {
  const { address, resource, placement, delivery, updates } = request;
  const guide = editions.find((item) => item.slug === resource);
  if (
    !guide ||
    guide.pillar === "Self Improvement" ||
    !["gallery", "detail"].includes(placement) ||
    !address.trim().toLowerCase().endsWith("@example.invalid") ||
    delivery !== true ||
    typeof updates !== "boolean"
  )
    return { status: "rejected" };

  const collection = guide.brand;
  const pack = collection === "Outflow" ? "interview" : "operator";
  const key = address.trim().toLowerCase() + "/" + pack;
  const existing = receipts.get(key);
  if (existing) return { status: "duplicate", receipt: existing };
  if (unavailable) return { status: "retry" };

  const receipt = {
    id: "fixture-" + (receipts.size + 1),
    pack,
    updates,
    source: { collection, resource, placement },
  };
  receipts.set(key, receipt);
  return { status: "accepted", receipt };
}

const sample = {
  address: "reader@example.invalid",
  resource: "interview-questions",
  placement: "detail",
  delivery: true,
  updates: false,
};
for (const patch of [
  { delivery: false },
  { resource: "missing" },
  { resource: "hundred-day-map" },
  { placement: "unapproved" },
  { updates: "yes" },
])
  assert.equal(receive({ ...sample, ...patch }).status, "rejected");
assert.equal(receive(sample, true).status, "retry");
assert.equal(receipts.size, 0);

const first = receive(sample);
assert.equal(first.status, "accepted");
assert.deepEqual(first.receipt, {
  id: "fixture-1",
  pack: "interview",
  updates: false,
  source: {
    collection: "Outflow",
    resource: "interview-questions",
    placement: "detail",
  },
});
const replay = receive({
  ...sample,
  address: " Reader@EXAMPLE.INVALID ",
  resource: "resume-redline",
});
assert.equal(replay.status, "duplicate");
assert.deepEqual(replay.receipt, first.receipt);
const second = receive({
  ...sample,
  updates: true,
  resource: "grok-bot-team",
  placement: "gallery",
});
assert.deepEqual(second.receipt, {
  id: "fixture-2",
  pack: "operator",
  updates: true,
  source: {
    collection: "BLDR",
    resource: "grok-bot-team",
    placement: "gallery",
  },
});
assert.equal(receipts.size, 2);
console.log(
  "Offline fixture passed for consent, source tags, retry and deduplication. No provider calls.",
);
