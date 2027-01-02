import assert from "node:assert/strict";
import { chromium } from "playwright";
import { base } from "./test-origin.mjs";

assert.equal(new URL(base).hostname, "127.0.0.1");
const brandFiles = [
  "northmark.svg",
  "outflow.svg",
  "amphivia.svg",
  "syntri-bird.png",
  "bldr.svg",
  "kovranta.webp",
];
async function checkBrands(page) {
  const logos = page.locator("main img[src^='/monochrome/logos/']");
  assert.deepEqual(
    await logos.evaluateAll((imgs) => imgs.map((image) => image.src.split("/").pop())),
    brandFiles,
  );
  await logos.first().scrollIntoViewIfNeeded();
  await logos.evaluateAll((imgs) => Promise.all(imgs.map((img) => img.decode())));
  assert.ok(
    await logos.evaluateAll((imgs) =>
      imgs.every((image) => image.naturalWidth > 0 && getComputedStyle(image).filter === "none"),
    ),
  );
}

// An enlarged label can overlap its neighbor even before the page starts scrolling.
async function checkWorkFit(page, width, selector) {
  for (const scale of [100, 150, 200]) {
    const zoom = await page.addStyleTag({ content: `html{font-size:${scale}%!important}` });
    const context = `${selector} at ${width}px and ${scale}% text`;
    const result = await page.locator(selector).evaluate((work) => {
      const tabs = [...work.querySelectorAll('[role="tab"]')];
      const clipped = tabs.filter((tab) => {
        const bounds = tab.getBoundingClientRect();
        const range = document.createRange();
        range.selectNodeContents(tab);
        return [...range.getClientRects()].some(
          (rect) => rect.left < bounds.left - 0.5 || rect.right > bounds.right + 0.5,
        );
      });
      return {
        overflow: document.documentElement.scrollWidth - innerWidth,
        workOverflow: work.scrollWidth - work.clientWidth,
        count: tabs.length,
        clipped: clipped.map((tab) => tab.textContent),
      };
    });
    assert.deepEqual(result, { overflow: 0, workOverflow: 0, count: 5, clipped: [] }, context);
    await zoom.evaluate((style) => style.remove());
  }
}

const browser = await chromium.launch();
try {
  for (const width of [1440, 390, 320, 375, 430, 768, 991, 1024, 1280, 1586]) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      hasTouch: true,
      reducedMotion: "reduce",
    });
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const at = (s) => page.locator(s);
    await page.goto(base);
    await page.evaluate(() => document.fonts.ready);
    const select = async (s, i) => {
      const btn = at(s + " button").nth(i);
      await btn.tap();
      assert.equal(await btn.getAttribute("aria-pressed"), "true");
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    };
    assert.equal(await at(".paths button").first().getAttribute("aria-pressed"), "true");
    assert.equal(await at(".paths button").count(), 6);
    await checkBrands(page);
    await checkWorkFit(page, width, "#work");
    assert.equal(await at(".business-play").isVisible(), false);
    assert.equal(await at(".intro h1 span").evaluate((el) => getComputedStyle(el).animationName), "none");
    const stages = ["first-job", "interviews", "bdr", "ae", "business", "growth"];
    for (const [i, id] of stages.entries()) {
      await select(".paths", i);
      const product = ["outflow", "amphivia", "syntri", "syntri", "bldr", "kovranta"][i];
      assert.equal(await at(".ecosystem-rail [aria-selected=true]").getAttribute("id"), "eco-tab-" + product);
      assert.equal(await at(".ecosystem-panel[aria-hidden=false]").count(), 1);
      assert.equal(await at("#ecosystem-stage").getAttribute("aria-labelledby"), "eco-tab-" + product);
      if (product === "syntri") {
        const heading = await at(".ecosystem-panel[aria-hidden=false] h3").textContent();
        assert.equal(heading, id === "ae" ? "What changed for this buyer?" : "Who should I call today?");
      }
      const links = await at("#lessonCopy a").evaluateAll((items) =>
        items.map((a) => a.getAttribute("href")),
      );
      const tool = [
        "interview-prep-scorecard",
        "interview-prep-scorecard",
        "sdr-bdr-daily-checklist",
        "cold-call-practice-scorecard",
        "tam-segmentation-worksheet",
        "cold-email-teardown-checklist",
      ][i];
      const reading = [
        "/blog/take-a-walk-with-me",
        "/blog/take-a-walk-with-me",
        "#guide-ae",
        "/now#on-the-job",
        "/northmark#path",
        "#guide-future",
      ][i];
      assert.ok(links.includes("/resources/" + tool));
      assert.ok(links.includes(reading));
      assert.ok(links.includes("/start?stage=" + id));
      assert.equal(
        await at("#lessonCopy .underline").getAttribute("href"),
        [
          "#guide-role",
          "#guide-role",
          "#guide-quota",
          "#guide-ae",
          "#guide-business",
          "https://northmarkcompany.com/consulting",
        ][i],
      );
      if (i === 4)
        assert.equal(
          await at(".ecosystem-panel[aria-hidden=false] a").getAttribute("href"),
          "https://bldr.academy/",
        );
      if (i === 5) assert.ok(links.some((link) => link.includes("northmarkcompany.com/consulting")));
      const button = await at(".paths button").nth(i).boundingBox();
      const lesson = await at("#lessonCopy").boundingBox();
      if (width < 761) {
        assert.ok(
          Math.abs(button.y + button.height - lesson.y) < 1,
          "Guidance directly beneath selected stage",
        );
        const action = await at("#lessonCopy .underline").boundingBox();
        assert.ok(button.y >= -1 && action.y + action.height <= 901, "Visible mobile action");
      } else {
        assert.ok(button.x + button.width < lesson.x, "Desktop columns");
      }
    }
    await page.reload();
    await at(".paths button[aria-pressed=true]").last().waitFor();
    await page.waitForSelector(".paths button:nth-of-type(6)[aria-pressed=true]");
    await at("#eco-tab-kovranta").press("ArrowRight");
    assert.equal(await at("#eco-tab-outflow").getAttribute("aria-selected"), "true");
    await at("#eco-tab-outflow").press("End");
    assert.equal(await at("#eco-tab-kovranta").getAttribute("aria-selected"), "true");
    await select(".paths", 0);
    if (width === 320 || width === 390) {
      const zoom = await page.addStyleTag({ content: "html{font-size:200%!important}" });
      for (const stage of [1, 2, 3, 4, 5, 0]) await select(".paths", stage);
      await zoom.evaluate((el) => el.remove());
    }
    if (process.env.SHOTS && [1440, 390].includes(width)) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.evaluate(() => document.fonts.ready);
      const prefix = process.env.SHOTS + "/" + width + "-";
      await page.screenshot({ path: prefix + "home.png" });
      await select(".paths", 3);
      for (const selector of ["#work", "#plan", "#origin", "#resources", "#about", "#outflow"]) {
        await at(selector).screenshot({ path: prefix + selector.slice(1) + ".png" });
      }
    }
    await at("#path a").click();
    await page.waitForURL(base + "/resources#free-tools");
    await page
      .waitForFunction(
        () => Math.abs(document.querySelector("#free-tools")?.getBoundingClientRect().top) < 80,
      )
      .catch(async (error) => {
        console.log(await at("#free-tools").boundingBox(), page.url());
        throw error;
      });
    if ([320, 390, 768, 1440].includes(width)) {
      for (const url of ["/businesses", "/northmark"]) {
        await page.goto(base + url);
        await page.evaluate(() => document.fonts.ready);
        await checkBrands(page);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
        if (url === "/businesses") {
          await checkWorkFit(page, width, ".business-main");
          await at("#projects").evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
          assert.ok(await at(".skip").evaluate((el) => el.getBoundingClientRect().bottom <= 0));
          if (process.env.SHOTS) {
            await page.screenshot({ path: process.env.SHOTS + "/" + width + "-archive.png" });
          }
        }
      }
    }
    assert.deepEqual(errors, []);
    await page.close();
    console.log("Passed", width);
  }

  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "no-preference",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const at = (selector) => page.locator(selector);
  const selected = (slug) => at("#eco-tab-" + slug + "[aria-selected=true]").waitFor();
  const progress = (visible) =>
    at(".business-progress").waitFor({ state: visible ? "attached" : "detached" });
  page.setDefaultTimeout(5000);
  await page.clock.install();
  await page.goto(base, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  for (const [selector, animation] of [
    [".intro h1 span", "unfold-name"],
    [".hero-portrait-card", "uncover"],
  ]) {
    assert.equal(await at(selector).evaluate((el) => getComputedStyle(el).animationName), animation);
  }
  await page.clock.fastForward(9000);
  await selected("outflow");
  await at("#work").evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await progress(true);
  if (process.env.SHOTS) {
    await at("#work").screenshot({
      path: process.env.SHOTS + "/1440-first-visit.png",
      animations: "disabled",
    });
  }
  await page.clock.fastForward(8600);
  await selected("amphivia");
  await at(".business-play").click();
  await progress(false);
  await page.clock.fastForward(9000);
  await selected("amphivia");
  await at(".business-play").click();
  await progress(true);
  await page.clock.fastForward(8600);
  await selected("syntri");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await progress(false);
  await page.clock.fastForward(9000);
  await selected("syntri");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await progress(true);
  await at(".paths button").nth(4).click();
  await at("#work").evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await progress(false);
  await page.clock.fastForward(9000);
  await selected("bldr");
  await page.setViewportSize({ width: 390, height: 900 });
  await at("#work").evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await at('[aria-label="Next business"]').click();
  await selected("kovranta");
  await at('[aria-label="Previous business"]').click();
  await selected("bldr");
  if (process.env.SHOTS) {
    await at("#work").screenshot({ path: process.env.SHOTS + "/390-pinned.png", animations: "disabled" });
  }
  assert.deepEqual(errors, []);
  await page.close();
  console.log(
    "Passed intro motion, automatic rotation, pause, resume, reduced motion and pinned recommendations",
  );
} finally {
  await browser.close();
}
