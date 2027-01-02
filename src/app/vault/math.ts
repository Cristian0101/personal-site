export function roi([
  before,
  after,
  rate,
  tools,
  setup,
  oldErrors,
  newErrors,
  cost,
]: number[]) {
  const hours = Math.round((before - after) * 100) / 100,
    errors = (oldErrors - newErrors) * cost;
  // Hours and rates have at most two decimal places each.
  const monthly = Math.round((hours * rate + errors - tools) * 10000) / 10000;
  const annual = monthly * 12 - setup;
  const invested = setup + 12 * tools;
  return {
    hours,
    errors,
    monthly,
    annual,
    payback: monthly > 0 ? setup / monthly : null,
    percent: invested ? (annual / invested) * 100 : null,
  };
}
export function pay(base: number, ote: number, percent: number) {
  const commission = ((ote - base) * percent) / 100;
  return { commission, total: base + commission };
}
