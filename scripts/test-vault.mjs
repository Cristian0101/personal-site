import assert from "node:assert/strict";
import { roi, pay } from "../src/app/vault/math.ts";
import { library } from "../src/app/vault/library.ts";
assert.equal(new Set(library.map((r) => r.slug)).size, library.length);
for (const brand of ["Outflow", "BLDR"])
  assert.ok(library.filter((r) => r.brand === brand).length >= 10);
for (const r of library) {
  assert.ok(r.fields.every(([name, value]) => name && value));
  if (r.kind !== "Calculator")
    r.fields.forEach((_, i) =>
      assert.ok(r.template.includes("{" + i + "}"), r.slug),
    );
}
assert.deepEqual(roi([20, 6, 30, 80, 800, 4, 2, 30]), {
  hours: 14,
  errors: 60,
  monthly: 400,
  annual: 4000,
  payback: 2,
  percent: (4000 / 1760) * 100,
});
assert.deepEqual(roi([0, 0, 0, 0, 0, 0, 0, 0]), {
  hours: 0,
  errors: 0,
  monthly: 0,
  annual: 0,
  payback: null,
  percent: null,
});
assert.deepEqual(roi([10, 5, 10, 5, 60, 1, 2, 10]), {
  hours: 5,
  errors: -10,
  monthly: 35,
  annual: 360,
  payback: 60 / 35,
  percent: 300,
});
assert.equal(roi([1, 2, 30, 10, 100, 0, 3, 20]).payback, null);
assert.equal(roi([1, 1, 15, 0, 100, 1, 1, 10]).percent, -100);
assert.equal(roi([2, 1, 50, 0, 0, 1, 1, 10]).payback, 0);
assert.deepEqual(pay(50000, 70000, 75), { commission: 15000, total: 65000 });
assert.equal(pay(10, 20, 0).total, 10);
assert.equal(pay(10, 20, 100).total, 20);
console.log("Vault registry, ROI and pay checks passed");
assert.equal(roi([0.3, 0.1, 1, 0.2, 100, 0, 0, 0]).payback, null);
