/** Reading progress and stage recommendations. Subscription requests never leave the browser. */
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { base } from "./test-origin.mjs";

assert.equal(new URL(base).hostname, "127.0.0.1");
const essay = "/blog/take-a-walk-with-me";
const browser = await chromium.launch();

async function checkReading(width, height) {
  const page = await browser.newPage({
    viewport: { width, height },
    isMobile: width < 600,
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.setDefaultTimeout(6000);
  const at = (selector) => page.locator(selector);
  const go = async (path) => {
    await page.goto(base + path);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(
      () => !document.querySelector("dialog[open]") || document.querySelector("#reader .reading-meta"),
    );
  };
  const meter = at(".reading-meter");
  const resume = at(".reading-meta button");
  const progress = async () => Number(await meter.getAttribute("aria-valuenow"));
  const saved = async (key, done = false) =>
    page.waitForFunction(
      ({ key, done }) => {
        const value = localStorage.getItem("origin-reading:" + key);
        return done ? !value : Number(value) > 0.05 && Number(value) < 0.95;
      },
      { key, done },
    );
  const halfway = async () => {
    await at("[data-reading-body]").evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    await page.waitForFunction(() => {
      const value = Number(document.querySelector(".reading-meter").getAttribute("aria-valuenow"));
      return value > 0 && value < 100;
    });
    const value = await progress();
    assert.ok(value > 15 && value < 90, "Intermediate reading position " + value);
    return value;
  };
  const restore = async (percent) => {
    await resume.waitFor();
    assert.match(await resume.innerText(), new RegExp(percent + "%"));
    assert.equal(await progress(), 0, "Reopening doesn't hijack scrolling");
    await resume.press("Enter");
    await page.waitForFunction(
      (percent) =>
        Math.abs(Number(document.querySelector(".reading-meter").getAttribute("aria-valuenow")) - percent) <=
        1,
      percent,
    );
    assert.equal(await at("[data-reading-body]:focus").count(), 1);
  };
  let submissions = 0;
  await page.route("**/api/newsletter", async (route) => {
    assert.equal(route.request().postDataJSON().email, "fixture@example.invalid");
    submissions++;
    await route.fulfill({ status: 200, json: { ok: true } });
  });

  await go("/#resources");
  await page.getByRole("button", { name: "Play story" }).waitFor();
  const words = await at(".storyPage p").evaluateAll((rows) =>
    rows.map((row) => row.textContent.trim().split(/\s+/).length),
  );
  assert.equal(words.length, 6);
  assert.ok(words.every((n) => n >= 15 && n <= 22));
  const samples = await at("#origin .sample").allTextContents();
  assert.equal(samples.length, 4);
  assert.ok(samples.every((t) => /\d+ min read/.test(t)));
  await at(".paths button").first().press("ArrowDown");
  await at(".paths button").nth(1).press("ArrowDown");
  await at('#lessonCopy a[href="#guide-ae"]').click();
  await at("#reader[open]").waitFor();
  assert.match(await at("#reader .reading-meta").innerText(), /min read/);
  const guide = await halfway();
  await saved("guide-ae");
  await page.keyboard.press("Escape");
  await at("#reader").waitFor({ state: "hidden" });
  await at('#lessonCopy a[href="#guide-ae"]').tap();
  await restore(guide);
  await at("#reader").evaluate((el) => (el.scrollTop = el.scrollHeight));
  await saved("guide-ae", true);
  assert.equal(await progress(), 100);
  await at(".guide-subscribe").click();
  await page.waitForURL(base + "/blog#subscribe");
  await at("#subscribe").waitFor();
  await page.waitForFunction(
    () => document.querySelector("#newsletter-email").getBoundingClientRect().bottom <= innerHeight,
  );
  const times = await at(".writing-time").allTextContents();
  assert.ok(times.length >= 5 && times.length === (await at(".writing-card").count()));
  assert.ok(times.every((t) => /\d+ min read/.test(t)));
  await at('.writing-card[href="' + essay + '"]').click();
  await at(".article-doc").waitFor();
  await page.evaluate(() => document.fonts.ready);
  const position = await halfway();
  await saved("take-a-walk-with-me");
  await go("/rules");
  assert.equal(await resume.count(), 0);
  const rules = await halfway();
  await saved("rules");
  await go(essay);
  await restore(position);
  await at("#subscribe").scrollIntoViewIfNeeded();
  await saved("take-a-walk-with-me", true);
  assert.equal(await progress(), 100);
  assert.equal(
    await at(".reading-next a").first().getAttribute("href"),
    "/resources/sdr-bdr-daily-checklist",
  );
  await at("#newsletter-email").fill("fixture@example.invalid");
  await at(".newsletter__row button").click();
  await at(".newsletter__status.is-ok").waitFor();
  assert.equal(submissions, 1);
  await halfway();
  await page.waitForTimeout(250);
  assert.equal(await page.evaluate(() => localStorage.getItem("origin-reading:take-a-walk-with-me")), null);
  await go("/rules");
  await restore(rules);
  await at(".reading-next a").last().click();
  await at("#reader[open]").waitFor();
  assert.equal(await resume.count(), 0, "Completed guide has no bookmark");
  await page.keyboard.press("Escape");
  await go("/northmark#sales");
  assert.equal(await at(".reading-meta,#subscribe,.reading-next").count(), 0);
  await page.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Storage disabled", "SecurityError");
      },
    }),
  );
  await go("/#resources");
  await page.getByRole("button", { name: "Play story" }).waitFor();
  await at(".paths button").last().tap();
  await at('#lessonCopy a[href="/resources/cold-email-teardown-checklist"]').waitFor();
  await go(essay);
  await halfway();
  assert.equal(await resume.count(), 0);
  await at('.resource-next a[href="/resources/interview-prep-scorecard"]').waitFor();
  assert.deepEqual(errors, []);
  await page.close();
  console.log(
    "Passed reading, return visits, guide navigation, recommendations, signup fixture and blocked storage at",
    width,
  );
}

try {
  for (const [width, height] of [
    [390, 844],
    [1440, 900],
    [320, 568],
    [768, 1024],
  ])
    await checkReading(width, height);
} finally {
  await browser.close();
}
