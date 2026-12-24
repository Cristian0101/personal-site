import assert from "node:assert/strict";
import { chromium } from "playwright";
import { base } from "./test-origin.mjs";

assert.equal(new URL(base).hostname, "127.0.0.1");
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
    for (let i = 0; i < 4; i++) {
      await select(".journey", i);
      assert.equal(await at(".paths button").nth(i).getAttribute("aria-pressed"), "true");
      const action = at(".journeyNote[aria-hidden=false] a");
      assert.equal(
        await action.getAttribute("href"),
        ["https://outflow.academy/free", "#guide-quota", "#guide-ae", "#guide-business"][i],
      );
      assert.equal(await at(".journeyNote:visible").count(), 1);
      assert.ok(
        await at(".directory img, .companies img, .workHead img").evaluateAll(
          (imgs) =>
            imgs.length === 10 &&
            imgs.every(
              (img) =>
                /\/monochrome\/logos\/(northmark\.svg|amphivia\.svg|outflow\.svg|syntri-bird\.png|bldr\.svg)$/.test(img.src) &&
                img.naturalWidth > 0 &&
                getComputedStyle(img).filter.includes("drop-shadow"),
            ) &&
            new Set(imgs.map((img) => getComputedStyle(img).getPropertyValue("--hue"))).size === 5,
        ),
      );
      assert.equal(
        await at(".journey .companies img").evaluateAll((imgs) =>
          imgs.map((img) => Number(getComputedStyle(img).opacity)).join(","),
        ),
        ["1,1,0.58,0.58", "0.58,0.58,1,0.58", "0.58,0.58,1,0.58", "0.58,0.58,0.58,1"][i],
      );
    }
    await at(".journey button").last().press("Home");
    assert.equal(await at(".journey").getAttribute("data-stage"), "0");
    for (let i = 0; i < 5; i++) {
      await select(".paths", i);
      assert.equal(await at(".journey").getAttribute("data-stage"), String(Math.min(i, 3)));
      const links = await at("#lessonCopy a").evaluateAll((items) =>
        items.map((a) => a.getAttribute("href")),
      );
      const tool = [
        "interview-prep-scorecard",
        "sdr-bdr-daily-checklist",
        "cold-call-practice-scorecard",
        "tam-segmentation-worksheet",
        "cold-email-teardown-checklist",
      ][i];
      const reading = [
        "/blog/take-a-walk-with-me",
        "#guide-ae",
        "#guide-business",
        "/northmark#path",
        "#guide-future",
      ][i];
      assert.ok(links.includes("/resources/" + tool));
      assert.ok(links.includes(reading));
      if (i === 3) assert.ok(links.some((link) => link.includes("bldr.academy")));
      if (i === 4) assert.ok(links.some((link) => link.includes("northmarkcompany.com/consulting")));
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
    await page.waitForSelector(".paths button:nth-of-type(5)[aria-pressed=true]");
    await select(".paths", 0);
    if (width === 320 || width === 390) {
      const zoom = await page.addStyleTag({ content: "html{font-size:200%!important}" });
      for (const stage of [1, 2, 3, 4, 0]) await select(".paths", stage);
      await zoom.evaluate((el) => el.remove());
    }
    if (process.env.SHOTS && [1440, 390].includes(width)) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.evaluate(() => document.fonts.ready);
      for (const selector of [".journey", "#plan", "#origin", "#resources", "#about"]) {
        const box = await at(selector).boundingBox();
        await page.screenshot({
          fullPage: true,
          clip: { x: 0, y: box.y, width, height: box.height },
          path: process.env.SHOTS + "/" + width + "-" + selector.slice(1) + ".png",
        });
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
    assert.deepEqual(errors, []);
    await page.close();
    console.log("Passed", width);
  }
} finally {
  await browser.close();
}
