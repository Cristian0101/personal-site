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
  const running = (value) =>
    at('.chapter[data-playing="' + value + '"]').waitFor({ state: "attached" });
  const chapters = at(".timeline button");
  const current = async (index) =>
    assert.equal(await chapters.nth(index).getAttribute("aria-pressed"), "true", "chapter " + index);
  const advance = (ms = 5010) => page.clock.fastForward(ms);
  const remainsStopped = async (index) => {
    await advance();
    await running(false);
    await current(index);
  };
  const checkResume = async (index) => {
    await running(false);
    await advance(2400);
    await running(false);
    await current(index);
    await advance(650);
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
  assert.equal(await at(".elapsed").evaluate((el) => getComputedStyle(el).animationDuration), "5s");
  const size = await at("#about").evaluate((el) => el.offsetHeight);
  for (const index of [3, 4, 5, 0, 1, 2]) {
    await advance();
    await current(index);
    assert.equal(await at("#about").evaluate((el) => el.offsetHeight), size);
    assert.equal(await at("#storyText").getAttribute("aria-live"), "off");
  }

  await scroll("#outflow");
  await running(false);
  await advance();
  await current(2);
  await scroll("#about");
  await running(true);
  await advance();
  await current(3);
  if (width >= 600) {
    await advance(2000);
    await at("#storyTitle").hover();
    await running(false);
    assert.equal(await at(".elapsed").evaluate((el) => getComputedStyle(el).animationPlayState), "paused");
    await advance(1800);
    // Keep the second movement inside the visible chapter, even if hovering
    // the heading scrolled it to the lower edge of the viewport.
    const box = await at(".chapter").boundingBox();
    const y = (Math.max(box.y, 0) + Math.min(box.y + box.height, height)) / 2;
    await page.mouse.move(box.x + box.width * 0.24, y);
    assert.ok(await at("#about").evaluate((element) => element.matches(":hover")));
    await checkResume(3);
    // After an incidental hover, only the remaining three seconds are due.
    await advance(3100);
    await current(4);
    await page.mouse.down();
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
  await advance(1850);
  await chapters.nth(1).tap();
  assert.equal(await at("#storyText").getAttribute("aria-live"), "polite");
  await checkResume(1);
  await advance(4200);
  await current(1);
  await advance(850);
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
  assert.deepEqual(errors, []);
  await page.close();
  console.log("Passed 5s loop, 3s idle resume, manual pause, selection, visibility and reduced motion at", width);
}

try {
  await Promise.all([testStory(1440, 900), testStory(547, 1200), testStory(390, 844), testStory(320, 568)]);
} finally {
  await browser.close();
}
