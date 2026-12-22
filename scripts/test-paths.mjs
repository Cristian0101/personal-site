import assert from "node:assert/strict";
import { chromium } from "playwright";
import { base } from "./test-origin.mjs";

assert.ok(["127.0.0.1", "localhost"].includes(new URL(base).hostname));
const stages = ["first-job", "interviews", "bdr", "ae", "business", "growth"];
const actions = [
  "https://outflow.academy/free",
  "https://amphivia.app/",
  "https://syntriai.com/",
  "/guides/from-sdr-to-ae",
  "https://bldr.academy/",
  "https://northmarkcompany.com/consulting",
];
const guides = [
  "break-into-tech-sales",
  "become-a-top-bdr",
  "from-sdr-to-ae",
  "first-paying-customer",
  "beyond-2030",
].map((slug) => "/guides/" + slug);

const browser = await chromium.launch();
const errors = [];
async function review(width, height) {
  const phone = width <= 760;
  const page = await browser.newPage({
    viewport: { width, height },
    isMobile: phone,
    hasTouch: phone,
    reducedMotion: [320, 768].includes(width) ? "reduce" : "no-preference",
  });
  page.setDefaultTimeout(8000);
  page.on("pageerror", (e) => errors.push([width, page.url(), e.message]));
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        async writeText(url) {
          if (window.denyCopy) throw new Error("denied");
          window.testCopy = url;
        },
      },
    });
  });
  let submissions = 0;
  await page.route("**/api/newsletter", async (route) => {
    assert.deepEqual(route.request().postDataJSON(), { email: "fixture@example.invalid" });
    submissions++;
    await route.fulfill({ json: { ok: true } });
  });
  const at = (selector) => page.locator(selector);
  const go = async (url) => {
    const response = await page.goto(base + url, { waitUntil: "networkidle" });
    assert.equal(response.status(), 200, url);
  };
  const fits = async () =>
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
      width + " " + page.url());
  const check = (index) => at(".practice input").nth(index);
  const stage = async (index) => {
    await at('.map-choices button[aria-pressed="true"]').waitFor({ state: "attached" });
    await page.waitForFunction((n) =>
      document.querySelector(".map-picker select")?.value === String(n), index);
    assert.equal(await at(".map-choices button").nth(index).getAttribute("aria-pressed"), "true");
    assert.equal(await at(".stage-actions .button").getAttribute("href"), actions[index]);
    assert.equal(await at(".practice input").count(), 3);
    await fits();
  };

  try {
    await go("/start");
    await stage(0);
    if (!phone) {
      await at(".map-choices button").first().press("ArrowUp");
      await stage(5);
      await at(".map-choices button").last().press("Home");
      await stage(0);
    }
    for (const [i, id] of stages.entries()) {
      if (phone) {
        // Move away from the default before selecting it to trigger a change.
        if (!i) await at(".map-picker select").selectOption("1");
        await at(".map-picker select").selectOption(String(i));
      } else await at(".map-choices button").nth(i).click();
      await stage(i);
      assert.equal(new URL(page.url()).searchParams.get("stage"), id);
      assert.equal(await check(0).isChecked(), false);
      await check(0).check();
      await at(".practice-status").filter({ hasText: "1 of 3 complete" }).waitFor();
    }
    await at('.stage-more a[href="/now"]').click();
    await at(".now-cover").waitFor();
    assert.equal(await at(".now-entry").count(), 3);
    assert.match(await at(".now-goal").innerText(), /seven-figure business/);
    await at('.footer-paths a[href="/start"]').click();
    await stage(5);
    assert.ok(await check(0).isChecked());

    await go("/start?stage=first-job");
    await at(".stage-more button").click();
    await stage(1);
    assert.ok(await at(".stage-detail h2").evaluate((e) => document.activeElement === e));
    await page.reload({ waitUntil: "networkidle" });
    await stage(1);
    await at('.stage-more a[href^="/guides/"]').click();
    await at("#practice-title").filter({ hasText: "Prepare for the call." }).waitFor();
    assert.ok(await check(0).isChecked());
    await check(1).check();
    await at('.field-exercise a[href^="/start"]').click();
    await stage(1);
    assert.ok(await check(1).isChecked());
    await check(2).check();
    await at(".practice-status").filter({ hasText: "3 of 3 complete" }).waitFor();
    await go("/start?stage=first-job");
    assert.equal(await check(1).isChecked(), false);
    await go("/");
    await at(".paths button").nth(1).click();
    await at('.promise a[href="/start"]').click();
    await stage(2);
    if (phone) {
      await at(".toggle").click();
      await at('#nav a[href="/guides"]').click();
    } else await at(".map-heading a").click();
    await at(".guide-list").waitFor();
    assert.deepEqual(await at(".guide-list a").evaluateAll((links) => links.map((a) => a.pathname)), guides);
    await at(".guide-list a").first().click();
    for (const [i, path] of guides.entries()) {
      await page.waitForURL(base + path);
      await at(".field-body").waitFor();
      assert.equal(new URL(await at('link[rel="canonical"]').getAttribute("href")).pathname, path);
      assert.ok((await at(".field-body h2").count()) >= 3);
      assert.equal(await at(".guide-next").getAttribute("href"), guides[i + 1] ?? "/now");
      assert.equal(await at("#subscribe").count(), 1);
      await fits();
      await at(".copy-guide button").click();
      await at(".copy-guide button").filter({ hasText: "Link copied" }).waitFor();
      assert.equal(await page.evaluate(() => window.testCopy), base + path);
      if (i < guides.length - 1) await at(".guide-next").click();
    }
    await page.evaluate(() => { window.denyCopy = true; });
    await at(".copy-guide button").click();
    assert.equal(await at(".copy-guide input").inputValue(), base + guides[4]);
    await at("#newsletter-email").fill("fixture@example.invalid");
    await at("#subscribe button").click();
    await at("#subscribe .is-ok").waitFor();
    assert.equal(submissions, 1);
    await at(".guide-next").click();
    await at(".now-cover").waitFor();

    await go("/#guide-ae");
    await at("#reader .guide-full").click();
    await page.waitForURL(base + guides[2]);
    await at(".field-body").waitFor();
    await page.evaluate(() => document.fonts.ready);
    await at(".field-body").evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await page.waitForFunction(() => Number(localStorage.getItem("origin-reading:field-ae")) > 0.1);
    await go("/guides");
    await go(guides[2]);
    await at(".reading-meta button").click();
    await page.waitForFunction(() => Number(document.querySelector(".reading-meter").ariaValueNow) > 10);
    await at(".field-exercise").evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
    await page.waitForFunction(() => localStorage.getItem("origin-reading:field-ae") === null);
    const missing = await page.goto(base + "/guides/unknown");
    assert.equal(missing.status(), 404);

    await page.addInitScript(() =>
      Object.defineProperty(window, "localStorage", {
        get() { throw new DOMException("Storage disabled", "SecurityError"); },
      }));
    await go("/start?stage=interviews");
    await stage(1);
    await check(1).check();
    await at(".practice-status").filter({ hasText: "This visit only" }).waitFor();
    await at('.stage-more a[href^="/guides/"]').click();
    await at("#practice-title").filter({ hasText: "Prepare for the call." }).waitFor();
    assert.ok(await check(1).isChecked());
    console.log("Passed six stages, shared tasks, Now, five guides, copy, resume, signup fixture, 404 and blocked storage at", width);
  } catch (e) {
    console.error("While checking", page.url(), width);
    throw e;
  } finally {
    await page.close();
  }
}

try {
  for (const [width, height] of [[390, 844], [1440, 900], [320, 568], [768, 1024]]) {
    await review(width, height);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
