import assert from "node:assert/strict";
import { chromium } from "playwright";
import { base } from "./test-origin.mjs";

assert.equal(new URL(base).hostname, "127.0.0.1");
const browser = await chromium.launch();

async function testStory(width, height) {
  const page = await browser.newPage({
    viewport: { width, height },
    isMobile: width < 600,
    hasTouch: true,
    reducedMotion: "no-preference",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type())) errors.push(message.text());
  });
  page.setDefaultTimeout(4500);
  const at = (selector) => page.locator(selector);
  const scroll = (selector) => at(selector).evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  const running = (value) => at('.chapter[data-playing="' + value + '"]').waitFor({ state: "attached" });
  const chapters = at(".timeline button");
  const current = async (index) =>
    assert.equal(await chapters.nth(index).getAttribute("aria-pressed"), "true", "chapter " + index);
  const advance = (ms = 3210) => page.clock.fastForward(ms);
  const remainsStopped = async (index) => {
    await advance();
    await running(false);
    await current(index);
  };
  const checkResume = async (index) => {
    await running(false);
    await advance(400);
    await running(false);
    await current(index);
    await advance(275);
    await running(true);
    await current(index);
  };

  await page.clock.install();
  await page.goto(base, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.getByRole("button", { name: "Pause story" }).waitFor();
  await running(false);
  await advance();
  await current(2);
  // Scrolling beneath a resting cursor must not disable automatic playback.
  if (width >= 600) await page.mouse.move(200, 360);
  await scroll("#about");
  await running(true);
  const style = (selector, field) =>
    at(selector)
      .first()
      .evaluate((el, key) => getComputedStyle(el)[key], field);
  for (const selector of [".elapsed", ".story-track span"]) {
    assert.equal(await style(selector, "animationDuration"), "3.2s");
  }
  assert.equal(await style("#numeral .digit-ink", "animationName"), "write-age");
  assert.equal(await style("#storyTitle", "animationName"), "chapter-enter");
  const opening = await at("#numeral").elementHandle();
  const size = await at("#about").evaluate((el) => el.offsetHeight);
  for (const index of [3, 4, 5, 0, 1, 2]) {
    await advance();
    await current(index);
    if (index === 3) {
      // The two consecutive age-19 chapters must have distinct animation runs.
      assert.equal(await opening.evaluate((el) => el.isConnected), false);
      assert.equal(await style("#numeral .digit-ink", "animationName"), "write-age");
    }
    assert.equal(await at("#about").evaluate((el) => el.offsetHeight), size);
    assert.equal(await at("#storyText").getAttribute("aria-live"), "off");
  }

  await scroll("#origin");
  await at("#origin .origin-logo[data-in-view]").waitFor();
  assert.equal(await style(".origin-sky", "animationName"), "origin-arrive");
  assert.equal(await style(".origin-rim", "animationName"), "horizon-light");
  await scroll("#outflow");
  await running(false);
  await advance();
  await current(2);
  await scroll("#about");
  await running(true);
  await advance();
  await current(3);
  if (width >= 600) {
    // A moving mouse can pass over the whole story without starving the clock.
    await advance(1250);
    await page.mouse.move(width * 0.68, 190);
    await advance(1100);
    await page.mouse.move(width * 0.24, 230);
    await running(true);
    await advance(900);
    await current(4);
    await page.mouse.down();
    await running(false);
    assert.equal(await style(".story-track span", "animationPlayState"), "paused");
    await remainsStopped(4);
    await page.mouse.up();
    await checkResume(4);
  } else {
    const client = await page.context().newCDPSession(page);
    const { y } = await at(".chapter").boundingBox();
    for (const dx of [0, 30, 70, 100, 135]) {
      await client.send("Input.dispatchTouchEvent", {
        type: dx === 0 ? "touchStart" : "touchMove",
        touchPoints: [{ x: width - 50 - dx, y: y + 90 }],
      });
    }
    await client.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await checkResume(4);
  }
  await chapters.nth(2).tap();
  await advance(420);
  await chapters.nth(1).tap();
  // A locator tap can scroll the timeline to the top, moving the story offscreen.
  // Check the idle delay with the chapter visible, as in the keyboard test below.
  await scroll("#about");
  await at('.chapter[data-visible="true"]').waitFor({ state: "attached" });
  assert.equal(await at("#storyText").getAttribute("aria-live"), "polite");
  await checkResume(1);
  await advance(2700);
  await current(1);
  await advance(525);
  await current(2);
  await chapters.first().focus();
  await running(false);
  await chapters.first().press("End");
  // Focus can scroll the timeline controls to the very edge of the viewport.
  await scroll("#about");
  await checkResume(5);
  await advance();
  await current(0);
  await at("#storyTitle").selectText();
  await running(false);
  await remainsStopped(0);
  await page.evaluate(() => window.getSelection().removeAllRanges());
  await checkResume(0);
  await at('button[aria-label="Previous chapter"]').click();
  await current(5);
  await running(false);
  // An explicit pause during the idle delay must survive timers and re-entry.
  await at(".playStory").click();
  await running(false);
  await remainsStopped(5);
  await scroll("#outflow");
  await scroll("#about");
  await advance();
  await current(5);
  await at(".playStory").click();
  await running(true);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await running(false);
  await advance();
  await current(5);
  await page.reload({ waitUntil: "networkidle" });
  await scroll("#about");
  await running(false);
  await advance();
  await current(2);
  assert.equal(await style("#numeral .digit-ink", "animationName"), "none");
  assert.equal(await style("#storyTitle", "animationName"), "none");
  await scroll("#origin");
  assert.equal(await style(".origin-sky", "animationName"), "none");
  assert.deepEqual(errors, []);
  await page.close();
  console.log(
    "Passed 3.2s loop, 650ms idle resume, animated chapters, manual pause, selection, visibility and reduced motion at",
    width,
  );
}

try {
  await Promise.all([testStory(1440, 900), testStory(547, 1200), testStory(390, 844), testStory(320, 568)]);
} finally {
  await browser.close();
}
