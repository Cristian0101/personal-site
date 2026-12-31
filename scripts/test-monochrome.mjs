/** Local-only browser checks. All newsletter responses are fixtures. */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";
import { base } from "./test-origin.mjs";
assert.ok(["localhost", "127.0.0.1"].includes(new URL(base).hostname));
const manuscript = await readFile("content/Why-I-Built-Northmark.md", "utf8");
const text = (s) => s.replace(/\s+/g, " ").trim();
const chapters = ["roots", "sales", "path", "plans", "beyond"];
const guides = ["role", "quota", "ae", "business", "future"];
const errors = [];
const browser = await chromium.launch();
let count = 0;
function check(value, message) {
  assert.ok(value, message);
  count++;
}
const widths = [
  [1586, 992],
  [1518, 1036],
  [1440, 900],
  [1280, 800],
  [1024, 768],
  [991, 1200],
  [768, 1024],
  [430, 932],
  [390, 844],
  [375, 812],
  [320, 568],
];
try {
  const page = await browser.newPage({ hasTouch: true, reducedMotion: "reduce" });
  page.setDefaultTimeout(5500);
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  const at = (s) => page.locator(s);
  const ready = async (path) => {
    await page.goto(base + path);
    await page.evaluate(() => document.fonts.ready);
    await at("main h1").waitFor();
  };
  const noOverflow = async () =>
    check(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
      "Overflow at " + page.url() + " " + page.viewportSize().width,
    );
  const active = async (i) =>
    check((await at(".timeline button").nth(i).getAttribute("aria-pressed")) === "true", "Milestone " + i);
  const jump = async (id) => {
    await page.waitForFunction((hash) => location.hash === "#" + hash, id);
    await page.waitForFunction((id) => {
      const el = document.getElementById(id);
      return (
        el && el.getBoundingClientRect().top < innerHeight * 0.33 && el.getBoundingClientRect().top >= -2
      );
    }, id);
    count++;
  };
  const atChapter = async (id) => {
    await jump(id);
    await at('#chapters a[href="#' + id + '"][aria-current]').waitFor({ state: "attached" });
    check(
      await at("#" + id + " h2").evaluate(
        (h) => h.getBoundingClientRect().top >= (innerWidth <= 760 ? 55 : 0),
      ),
      "Heading visible " + id,
    );
  };
  const guide = async (id) => {
    await at("#reader[open]").waitFor();
    check(
      page.url().endsWith("#guide-" + id) && (await at("#reader article h3").count()) >= 3,
      "Full guide " + id,
    );
  };
  const closed = () => at("#reader[open]").waitFor({ state: "detached" });
  for (const [width, height] of widths) {
    await page.setViewportSize({ width, height });
    await ready("/");
    check(text(await at(".intro h1").innerText()) === "Cristian Sanchez-Aguilera", "Name fit " + width);
    await noOverflow();
    await active(2);
    if (width <= 760) {
      check(
        await at(".timeline button").evaluateAll((buttons) =>
          buttons.every((b) => b.clientWidth >= 44 && b.clientHeight >= 44),
        ),
        "Mobile timeline targets " + width,
      );
    }
    const size = await at("#about").evaluate((e) => e.offsetHeight);
    for (const i of [0, 1, 2, 3, 4, 5]) {
      await at(".timeline button").nth(i).click();
      await active(i);
      check(
        Math.abs((await at("#about").evaluate((e) => e.offsetHeight)) - size) <= 1,
        "Story height " + width,
      );
      check((await at("#numeral .digit-ink").count()) === 2, "Two strokes for the active age");
      check((await at('.timeline [aria-pressed="true"] .story-marker').count()) === 1, "Active marker");
    }
    check((await at("#storyTitle").innerText()).includes("seven figures"), "Age 24 goal");
    check(
      (await at(".storyPage[aria-hidden=false] .eyebrow").innerText()).toLowerCase().includes("goal by 24"),
      "Future, not achieved",
    );
    await at(".step button").last().click();
    await active(0);
    await ready("/northmark#plans");
    await atChapter("plans");
    await noOverflow();
  }
  console.log("Responsive sizes and direct chapter links passed");
  await page.setViewportSize({ width: 390, height: 844 });
  await ready("/");
  await at(".toggle").click();
  await at("#nav").waitFor();
  await page.keyboard.press("Escape");
  check(await at(".toggle").evaluate((e) => e === document.activeElement), "Menu return focus");
  await at(".toggle").click();
  await at('#nav a[href="/#about"]').click();
  await jump("about");
  await at(".step button").first().click();
  await active(1);
  await at(".step button").last().click();
  await active(2);
  const client = await page.context().newCDPSession(page);
  async function gesture(x, y, dx, dy) {
    for (const progress of [0, 0.2, 0.45, 0.75, 1]) {
      await client.send("Input.dispatchTouchEvent", {
        type: progress ? "touchMove" : "touchStart",
        touchPoints: [{ x: x + dx * progress, y: y + dy * progress }],
      });
    }
    await client.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  }
  await gesture(290, 220, -160, 16);
  await active(3);
  check((await at("#storyTitle").innerText()).includes("first offer"), "Two distinct age 19 states");
  await gesture(90, 240, 160, 0);
  await active(2);
  await gesture(110, 325, 0, -100);
  await active(2);
  check(page.url() === base + "/#about", "Swipe remains local");
  const point = at(".timeline button:focus");
  await at(".timeline button").nth(2).focus();
  for (const [key, i] of [
    ["End", 5],
    ["ArrowRight", 0],
    ["ArrowLeft", 5],
    ["Home", 0],
    ["ArrowDown", 1],
    ["ArrowUp", 0],
  ]) {
    await point.press(key);
    await active(i);
    check((await point.getAttribute("aria-pressed")) === "true", "Keyboard focus");
  }
  await page.mouse.wheel(250, 0);
  check(page.url() === base + "/#about", "Native scrolling");
  await at(".toTop").click();
  await jump("top");
  await at(".intro .button").click();
  await page.waitForURL(base + "/start");
  await at(".roadmap").waitFor();
  await ready("/#journey");
  await jump("journey");
  await at(".paths button").nth(2).click();
  await at("#lessonCopy .underline").click();
  await guide("quota");
  await page.keyboard.press("Escape");
  await closed();
  await at(".toTop").click();
  await jump("top");
  await at('.intro .role a[href="/northmark"]').click();
  await at(".cover").waitFor();
  const actual = await at(".prose").locator("h2,h3,p,dt,dd").allTextContents();
  const paragraphs = manuscript
    .trim()
    .split(/\n\n/)
    .slice(4)
    .map((p) =>
      p
        .replace(/^(?:###? |> )/, "")
        .replaceAll("**", "")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
    );
  assert.deepEqual(actual.map(text), paragraphs.map(text));
  console.log(actual.length, "manuscript blocks matched");
  await at(".jump").click();
  await page.keyboard.press("Escape");
  check((await at(".jump").getAttribute("aria-expanded")) === "false", "Disclosure Escape");
  await at(".jump").click();
  await page.mouse.click(5, 120);
  check((await at(".jump").getAttribute("aria-expanded")) === "false", "Outside click");
  for (const id of chapters) {
    await at(".jump").click();
    await at('#chapters [href="#' + id + '"]').click();
    await atChapter(id);
  }
  const length = await page.evaluate(() => history.length);
  await at("#sales").evaluate((el) => el.scrollIntoView());
  await at('#chapters a[href="#sales"][aria-current]').waitFor({ state: "attached" });
  check((await page.evaluate(() => history.length)) === length, "Passive scroll history");
  await at('.nextSteps a[href="/#resources"]').click();
  await jump("resources");
  for (const [i, id] of ["role", "role", "quota", "ae", "business"].entries()) {
    await at(".paths button").nth(i).click();
    const link = at("#lessonCopy a.underline");
    await link.focus();
    const y = await page.evaluate(() => scrollY);
    await link.press("Enter");
    await guide(id);
    await page.keyboard.press("Tab");
    check(await at("#reader").evaluate((d) => d.contains(document.activeElement)), "Trapped focus");
    // A native dialog queues its close event after hiding and restoring focus.
    await at("#reader").evaluate((reader) => {
      reader.addEventListener("close", () => (reader.dataset.closed = "true"), { once: true });
      delete reader.dataset.closed;
    });
    await page.keyboard.press("Escape");
    await closed();
    await at('#reader[data-closed="true"]').waitFor({ state: "attached" });
    await at("#lessonCopy a:focus").waitFor();
    count++;
    check(Math.abs((await page.evaluate(() => scrollY)) - y) < 2, "Restored reading position");
  }
  await at(".paths button").last().press("Home");
  await at('#lessonCopy a[href="#guide-role"]').waitFor();
  check(
    await at(".paths button")
      .first()
      .evaluate((b) => document.activeElement === b),
    "Stage keyboard",
  );
  await at("#future").click();
  await guide("future");
  await page.goBack();
  await closed();
  await page.goForward();
  await guide("future");
  await at(".bar button").click();
  await closed();
  for (const id of guides) {
    await ready("/#guide-" + id);
    await guide(id);
    await page.reload();
    await guide(id);
    await at(".bar button").click();
    await closed();
  }
  // Successive address-bar fragments on the same document have no reload between them.
  await ready("/");
  await at(".paths button").last().click();
  for (const id of guides) {
    await page.goto(base + "/#guide-" + id);
    await guide(id);
    await at(".bar button").click();
    await closed();
    check(page.url() === base + "/", "Direct fragment cleared " + id);
  }
  console.log("Timeline, scrolling, mobile contents and all reading states passed");
  await page.setViewportSize({ width: 1440, height: 900 });
  await ready("/");
  await at(".contacts .brand").click();
  await jump("top");
  await at('#plan a[href="/northmark#plans"]').click();
  await atChapter("plans");
  for (const id of chapters) {
    await at('#chapters a[href="#' + id + '"]').click();
    await atChapter(id);
  }
  await at('#nav a[href="/#origin"]').click();
  await jump("origin");
  const originMark = async () => {
    const image = page.getByRole("heading", { name: "Origin", exact: true }).getByRole("img");
    await image.evaluate((el) => el.decode());
    check((await image.getAttribute("src")) === "/origin/banner.jpg", "Original Origin artwork");
  };
  await originMark();
  await at('.writing a[href="/blog"]').click();
  await at(".writing-index").waitFor();
  await originMark();
  await page.route("**/api/newsletter", (route) => route.fulfill({ status: 200, json: { ok: true } }));
  await at("#newsletter-email").fill("fixture@example.invalid");
  await at(".newsletter__row button").click();
  await at(".newsletter__status.is-ok").waitFor();
  await page.route("**/api/newsletter", (route) =>
    route.fulfill({ status: 200, json: { redirect: base + "/blog#fixture" } }),
  );
  await at("#newsletter-email").fill("fixture@example.invalid");
  await at(".newsletter__row button").click();
  await page.waitForURL(base + "/blog#fixture");
  await at('a[href="/blog/take-a-walk-with-me"]').click();
  await at(".blog-body").waitFor();
  await at(".blog-back").first().click();
  await at('a[href="/rules"]').click();
  await at(".rules-list").waitFor();
  check((await at(".rules-list li").count()) === 29, "Complete rules");
  await page.setViewportSize({ width: 320, height: 568 });
  await ready("/blog/take-a-walk-with-me");
  await page.addStyleTag({ content: "html{font-size:200%!important}" });
  await noOverflow();
  await page.setViewportSize({ width: 1440, height: 900 });
  await ready("/businesses");
  for (const row of await at(".company-row").all()) {
    await row.locator("summary").click();
    check(await row.locator(".company-detail").isVisible(), "Company detail");
  }
  for (const filter of await at(".filters button").all()) {
    await filter.click();
    check((await at(".company-row").count()) > 0, "Working company filter");
  }
  await ready("/about");
  await at(".story-fold summary").click();
  check(await at(".story-link").first().isVisible(), "Old story");
  for (const tab of await at(".into-deck__index button").all()) {
    await tab.click();
    await page.waitForFunction(
      (id) => document.getElementById(id).getAttribute("aria-selected") === "true",
      await tab.getAttribute("id"),
    );
  }
  await at(".customize__trigger").click();
  await at(".font-slider button").last().click();
  await at(".size-slider button").last().click();
  await at(".width-slider button").last().click();
  await page.reload();
  await at('html[data-size="large"][data-width="max"][data-font="plex"]').waitFor({ state: "attached" });
  await ready("/resources");
  for (const [i, n] of [5, 1, 2, 2].entries()) {
    await at(".resource-filters button").nth(i).click();
    check((await at(".resource-card").count()) === n, "Filter count " + i);
  }
  await ready("/");
  check(
    await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior === "auto"),
    "Reduced motion",
  );
  assert.deepEqual(errors, []);
  console.log(
    "PASS",
    count,
    "Monochrome assertions plus manuscript, navigation, mocked subscription, preferences and browser error checks.",
  );
} finally {
  await browser.close();
}
