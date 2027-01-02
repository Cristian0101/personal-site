import assert from "node:assert/strict";
import { chromium } from "playwright";
import { base } from "./test-origin.mjs";

assert.equal(new URL(base).hostname, "127.0.0.1");
const browser = await chromium.launch();
const destinations = [
  "https://outflow.academy/free",
  "/vault",
  "https://outflow.academy/academy",
  "https://outflow.academy/#field-notes",
  "https://bldr.academy/",
  "https://syntriai.com/",
  "https://amphivia.app/",
  "https://app.kovranta.com/",
  "https://www.tiktok.com/@cristianvxi",
  "https://www.instagram.com/cristianvxi/",
  "https://www.youtube.com/@cristianxvi",
  "https://linkedin.com/in/cristian-sanchez-aguilera",
  "https://www.facebook.com/profile.php?id=61566382385218",
  "https://cristiansanchezxvi.substack.com/",
  "https://www.threads.com/@cristianvxi",
  "https://x.com/CristianXIV",
  "/",
];
try {
  for (const [width, query, source] of [
    [320, "", "direct"],
    [375, "?from=X", "direct"],
    [390, "?from=instagram", "instagram"],
    [430, "?from=x", "x"],
    [768, "?from=x&from=instagram", "direct"],
    [1280, "?from=tiktok", "direct"],
    [1440, "?from=x&extra=ignored", "x"],
    [1920, "?from=", "direct"],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height: width === 320 ? 568 : 850 },
      reducedMotion: "reduce",
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("requestfailed", (request) => errors.push(request.url()));
    await page.goto(base + "/links" + query);
    await page.waitForSelector('main[data-source="' + source + '"]');
    await page.evaluate(() => document.fonts.ready);
    const links = page.locator("main a");
    const social = page.getByRole("navigation", { name: "Follow Cristian" }).getByRole("link");
    assert.deepEqual(await social.evaluateAll((items) => items.map((item) => item.ariaLabel)),
      ["TikTok", "Instagram", "YouTube", "LinkedIn", "Facebook", "Substack", "Threads", "X"]);
    const rows = await social.evaluateAll((items) => new Set(items.map((item) => item.offsetTop)).size);
    assert.equal(rows, width < 419 ? 2 : 1);
    assert.deepEqual(await links.evaluateAll((items) => items.map((a) => a.getAttribute("href"))), destinations);
    assert.ok(await links.evaluateAll((items) => items.every((a) =>
      a.offsetHeight >= 44 && a.offsetWidth >= 44 && a.referrerPolicy === "no-referrer"
    )));
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    assert.ok(await links.first().evaluate((a) => a.getBoundingClientRect().bottom <= innerHeight));
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
    for (const link of await links.all()) {
      await page.keyboard.press("Tab");
      assert.ok(await link.evaluate((a) => a === document.activeElement && getComputedStyle(a).outlineStyle !== "none"));
    }
    assert.deepEqual(errors, []);
    const vault = page.getByRole("link", { name: /^The Vault/ });
    assert.equal(await vault.getAttribute("href"), "/vault");
    if (width === 390 || width === 1440) {
      await page.goto(base + "/");
      const top = page.getByRole("navigation", { name: "Primary" });
      await top.getByRole("link", { name: "Links", exact: true }).click();
      await page.waitForURL(base + "/links");
      await vault.click();
      await page.waitForURL(base + "/vault");
      await page.getByRole("navigation", { name: "Vault" })
        .getByRole("link", { name: "Links", exact: true }).click();
      await page.waitForURL(base + "/links");
      await vault.waitFor();
      assert.deepEqual(errors, []);
    }
    await page.close();
    console.log("Passed links at", width);
  }
} finally {
  await browser.close();
}
