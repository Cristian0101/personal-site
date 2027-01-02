import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
import { base } from "../test-origin.mjs";
import { library } from "../../src/app/vault/library.ts";
import { editions } from "./catalog.mjs";

// Only synthetic interactions on the isolated local preview.
assert.ok(["localhost", "127.0.0.1"].includes(new URL(base).hostname));
const browser = await chromium.launch();
try {
  const ctx = await browser.newContext({
    permissions: ["clipboard-read", "clipboard-write"],
    reducedMotion: "reduce",
  });
  const p = await ctx.newPage(),
    errors = [];
  p.setDefaultTimeout(8000);
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  p.on("request", (req) => {
    if (
      !req.url().startsWith(base + "/") ||
      req.method() !== "GET" ||
      req.url().includes("PrivateMarker")
    )
      errors.push(req.method() + req.url());
  });
  const btn = (name) => p.getByRole("button", { name, exact: true });
  const go = async (path) => {
    assert.equal((await p.goto(base + path)).status(), 200);
    await p.locator("main h1").first().waitFor();
    await p.evaluate(() => document.fonts.ready);
  };
  const width = async (w) =>
    p.setViewportSize({ width: w, height: w > 900 ? 1050 : 844 });
  const size = async () =>
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      p.url() + " overflow",
    );

  // Exercise the actual entrances and the transition between a filtered list and a guide.
  const query = p.getByRole("searchbox"),
    cards = p.locator(".nm-card");
  for (const entry of ["/", "/links"])
    for (const w of [390, 1440]) {
      await width(w);
      await go(entry);
      await size();
      if (entry === "/") {
        const topLink = p.getByRole("navigation", { name: "Primary" })
          .getByRole("link", { name: "The Vault", exact: true });
        assert.equal(await topLink.getAttribute("href"), "/vault");
        assert(await topLink.isVisible());
        assert(await p.locator('main a[href="/vault"]').isVisible());
        await topLink.focus();
        await p.keyboard.press("Enter");
      } else {
        await p.locator('main a[href="/vault"]').click();
      }
      await btn("All visuals").waitFor();
      await p.locator('a[href="/vault#library"]').click();
      await p.waitForURL("**/vault#library");
      assert.equal(await cards.count(), editions.length);
      const isA = entry === "/";
      const [brand, term, objective, format, slug] = isA
        ? [
            "Tech Sales",
            "recent hire",
            "Land a role",
            "Question bank",
            "interview-questions",
          ]
        : [
            "AI Business Optimization",
            "grok",
            "Use AI",
            "Workflow map",
            "grok-bot-team",
          ];
      await btn(brand).focus();
      await p.keyboard.press("Enter");
      assert.equal(
        await cards.count(),
        editions.filter((e) => e.pillar === brand).length,
      );
      await query.fill(term);
      await p.getByLabel("Objective", { exact: true }).selectOption(objective);
      await p.getByLabel("Format", { exact: true }).selectOption(format);
      assert.equal(await cards.count(), 1);
      assert.equal(await cards.first().getAttribute("href"), "/vault/" + slug);
      assert(!p.url().includes(term));
      await cards.first().click();
      await p.locator(".nm-slide").waitFor();
      await size();
      await p.locator(".nm-slide").focus();
      await p.keyboard.press("ArrowRight");
      await p.locator('.nm-slide img[src$="/2.jpg"]').waitFor();
      await p.keyboard.press("Enter");
      await p.getByRole("dialog").waitFor();
      await p.keyboard.press("ArrowRight");
      await p.locator('dialog img[src$="/3.jpg"]').waitFor();
      await p.keyboard.press("Escape");
      assert(
        await p
          .locator(".nm-slide")
          .evaluate((e) => e === document.activeElement),
      );
      await p.goBack({ waitUntil: "commit", timeout: 4000 });
      await query.waitFor();
      assert.equal(await query.inputValue(), term);
      assert.equal(await cards.count(), 1);
      await query.fill("deadend-fixture");
      await p.getByText("Nothing matched.", { exact: false }).waitFor();
      await btn("Reset filters").click();
      assert.equal(await cards.count(), editions.length);
      await p.getByLabel("Format", { exact: true }).selectOption("Carousel");
      assert.equal(
        await cards.count(),
        editions.filter((e) => e.slides.length > 1).length,
      );
      assert.equal(await btn("Tools").count(), 0);
      await btn("Self Improvement").focus();
      await p.keyboard.press("Tab");
      assert(await query.evaluate((x) => x.matches(":focus-visible")));
      await size();
      console.log(
        "PASS",
        entry,
        w,
        brand,
        "keyboard, search, filters, Back, recovery, focus",
      );
    }
  // Option labels and Reset should never move the filters or the first row.
  for (const w of [320, 1081]) {
    await width(w);
    await go("/vault");
    const positions = () =>
      p
        .locator(".nm-search, .nm-picker, .nm-grid")
        .evaluateAll((nodes) =>
          nodes.map((node) => [
            node.offsetLeft,
            node.offsetTop,
            node.offsetWidth,
          ]),
        );
    const before = await positions();
    for (const [name, motion] of [
      ["Tech Sales", "no-preference"],
      ["Self Improvement", "reduce"],
    ]) {
      await p.emulateMedia({ reducedMotion: motion });
      const moving = await btn(name).evaluate(async (button) => {
        button.click();
        await new Promise(requestAnimationFrame);
        await new Promise(requestAnimationFrame);
        return [".nm-indicator", ".nm-card"].map(
          (selector) =>
            document.querySelector(selector).getAnimations().length > 0,
        );
      });
      assert.deepEqual(moving, [motion !== "reduce", motion !== "reduce"]);
      assert.deepEqual(await positions(), before);
    }
    await btn("Reset filters").click();
    await p.getByLabel("Objective", { exact: true }).click();
    await p.keyboard.press("ArrowDown");
    await p.keyboard.press("Enter");
    assert.equal(
      await p.getByLabel("Objective", { exact: true }).inputValue(),
      "Book meetings",
    );
    await p.getByLabel("Format", { exact: true }).click();
    await p.keyboard.press("Escape");
    assert.equal(
      await p.getByLabel("Format", { exact: true }).inputValue(),
      "",
    );
    await size();
    console.log(
      "PASS stable controls, menu keyboard and motion preferences",
      w,
    );
  }
  for (const w of [320, 390, 430, 768]) {
    const page = await browser.newPage({
      hasTouch: true,
      isMobile: true,
      viewport: { width: w, height: 840 },
    });
    await page.goto(base + "/links");
    await page.locator('a[href="/vault"]').first().tap();
    await page
      .getByRole("button", { name: "AI Business Optimization", exact: true })
      .tap();
    await page.locator('a[href="/vault/grok-bot-team"]').tap();
    const slide = page.locator(".nm-slide");
    await slide.waitFor();
    await slide.scrollIntoViewIfNeeded();
    const box = await slide.boundingBox(),
      session = await page.context().newCDPSession(page);
    for (const [type, part] of [
      ["touchStart", 0.85],
      ["touchMove", 0.65],
      ["touchMove", 0.3],
      ["touchMove", 0.15],
      ["touchEnd", 0],
    ]) {
      await session.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: part
          ? [{ x: box.x + box.width * part, y: box.y + box.height / 2 }]
          : [],
      });
    }
    await page
      .locator('.nm-slide img[src$="/2.jpg"]')
      .waitFor({ timeout: 4000 });
    assert(!(await page.getByRole("dialog").isVisible()));
    await slide.tap();
    await page.getByRole("button", { name: "Close full size" }).tap();
    await page.close();
    console.log("PASS touch swipe, open, close", w);
  }

  // Each visual and its individual downloads. The native share sheet is stubbed.
  const manifest = JSON.parse(
      fs.readFileSync("public/vault/manifest.json", "utf8"),
    ),
    all = manifest.visuals,
    live = "https://www.cristiansanchezaguilera.com";
  const download = async (loc) => {
    const path = await loc.getAttribute("href");
    const [d] = await Promise.all([p.waitForEvent("download"), loc.click()]);
    assert.deepEqual(
      fs.readFileSync(await d.path()),
      fs.readFileSync("public" + path),
    );
    await d.delete();
  };
  await width(320);
  await p.addInitScript(() => {
    Object.defineProperty(navigator, "share", {
      configurable: true,
      value: async (data) => {
        window.lastShare = data;
      },
    });
  });
  await go("/vault");
  const paths = await p
    .locator(".nm-card")
    .evaluateAll((a) => a.map((x) => x.pathname));
  assert.deepEqual(
    paths,
    all.map((e) => "/vault/" + e.slug),
  );
  assert.equal(await p.locator('.nm-card img[alt=""]').count(), 0);
  for (const a of await p.locator("#packs a[download]").all())
    await download(a);
  const sitemap = await (await ctx.request.get(base + "/sitemap.xml")).text();
  for (const entry of all) {
    const path = "/vault/" + entry.slug;
    await go(path);
    await size();
    assert(sitemap.includes(live + path + "<"));
    assert.equal(await p.locator("h1").innerText(), entry.title);
    assert.equal(
      await p.locator('link[rel="canonical"]').getAttribute("href"),
      live + path,
    );
    assert.equal(
      await p
        .locator('meta[property="og:image"]')
        .first()
        .getAttribute("content"),
      live + "/vault/media/" + entry.slug + "/1.jpg",
    );
    assert.equal(
      await p.locator(".nm-action a").getAttribute("href"),
      entry.pillar === "Self Improvement"
        ? "/vault/lab/reset"
        : entry.brand === "Outflow"
          ? "https://outflow.academy/free"
          : "https://bldr.academy/lite",
    );
    assert.equal(
      await p.locator(".nm-transcript details").count(),
      entry.slides,
    );
    await btn("Copy link").click();
    await p.waitForFunction(
      async (u) => (await navigator.clipboard.readText()) === u,
      live + path,
    );
    await btn("Share").click();
    assert.equal(await p.evaluate(() => window.lastShare.url), live + path);
    await p.locator(".nm-slide").click();
    assert(await p.getByRole("dialog").isVisible());
    const modal = p.getByRole("dialog");
    assert(await modal.evaluate((el) => el.scrollWidth === el.clientWidth));
    await btn("Zoom to original size").click();
    assert.equal(
      await p.locator("dialog img").evaluate((x) => x.offsetWidth),
      1080,
    );
    await btn("Fit to screen").click();
    assert(await modal.evaluate((el) => el.scrollWidth === el.clientWidth));
    await p.keyboard.press("Escape");

    const brandColour =
      entry.brand === "Northmark"
        ? "rgb(169, 206, 255)"
        : entry.brand === "Outflow"
          ? "rgb(248, 202, 103)"
          : "rgb(197, 154, 255)";
    assert.equal(
      await p
        .locator(".nm-action a")
        .evaluate((x) => getComputedStyle(x).backgroundColor),
      brandColour,
    );
    for (let i = 1; i <= entry.slides; i++) {
      if (i > 1) await btn("Next slide").click();
      const pic = p.locator(".nm-slide img");
      await pic.evaluate((e) => e.decode());
      assert.deepEqual(
        await pic.evaluate((x) => [
          x.naturalWidth,
          x.naturalHeight,
          new URL(x.src).pathname,
        ]),
        [1080, 1350, "/vault/media/" + entry.slug + "/" + i + ".jpg"],
      );
      assert((await pic.getAttribute("alt")).length > 12);
      await p.locator(".nm-save button").click();
      await p
        .locator(".nm-save [role=status]")
        .filter({ hasText: "Copied" })
        .waitFor();
      const text = await p.evaluate(() => navigator.clipboard.readText());
      assert(
        text.length > 68 &&
          text.includes((await pic.getAttribute("alt")).split(" · ")[0]),
      );
      await download(p.locator(".nm-save a").first());
      await size();
    }
    for (const loc of (await p.locator(".nm-save a").all()).slice(1))
      await download(loc);
    if (entry.pillar !== "Self Improvement") {
      await download(p.locator("a.nm-pack[download]"));
      const target = await p
        .locator('a.nm-pack[href^="/vault/lab/"]')
        .getAttribute("href");
      assert(
        manifest.exercises.some(({ id }) => target === "/vault/lab/" + id),
      );
    } else {
      assert.equal(await p.locator("a.nm-pack[download]").count(), 0);
    }
    assert.equal(await p.locator("nextjs-portal").count(), 0);
    console.log("PASS", entry.slug, entry.slides);
  }

  // Tool fields, validation, copies, persistence and downloads.
  {
    await go("/vault");
    await p.locator('.nm-end a[href="/vault/archive"]').click();
    await p.locator(".archive-list").first().waitFor();
    const paths = await p
      .locator(".archive-list a")
      .evaluateAll((els) => els.map((e) => e.getAttribute("href")));
    assert.equal(paths.length, library.length);
    for (const path of paths) {
      await go(path);
      await size();
      const url = "https://www.cristiansanchezaguilera.com" + path;
      assert.equal(
        await p.locator("link[rel=canonical]").getAttribute("href"),
        url,
      );
      const og = await p
        .locator('meta[property="og:image"]')
        .first()
        .getAttribute("content");
      const card = await ctx.request.get(base + new URL(og).pathname);
      assert.equal(card.status(), 200);
      assert.match(card.headers()["content-type"], /image\/png/);
      assert.equal(
        await p.locator(".v-next>a").getAttribute("href"),
        (await p.locator(".v-label").innerText()).includes("BLDR")
          ? "https://bldr.academy/lite"
          : "https://outflow.academy/free",
      );
      const input = p.locator("#v0"),
        before = await input.inputValue(),
        numeric = (await input.getAttribute("inputmode")) === "decimal";
      await input.fill("");
      await p.getByText("Complete every field", { exact: false }).waitFor();
      if (numeric) {
        await input.fill("-1");
        await p.getByText("Enter 0 to", { exact: false }).waitFor();
      }
      await input.fill(numeric ? "1" : "PrivateMarker");
      const checks = p.getByRole("checkbox");
      if (await checks.count()) {
        await checks.first().check();
        assert(await checks.first().isChecked());
      }
      for (const name of ["Copy link", "Copy result", "Copy prompt"]) {
        await btn(name).click();
        await p.getByText("Copied", { exact: true }).first().waitFor();
        await p.waitForFunction(
          async ({ name, url, numeric }) => {
            const value = await navigator.clipboard.readText();
            return name === "Copy link"
              ? value === url
              : value.length > 12 &&
                  (numeric || value.includes("PrivateMarker"));
          },
          { name, url, numeric },
        );
        const text = await p.evaluate(() => navigator.clipboard.readText());
        if (name === "Copy link") assert.equal(text, url);
        else
          assert(
            text.length > 12 && (numeric || text.includes("PrivateMarker")),
            path + name,
          );
      }
      const download = async (name) => {
        const d = p.waitForEvent("download");
        await btn(name).click();
        return fs.readFileSync(await (await d).path(), "utf8");
      };
      assert((await download("Download text")).length > 30);
      await btn("Reset example").click();
      assert.equal(await input.inputValue(), before);
      if (path.endsWith("job-tracker")) {
        await btn("Add application").click();
        await btn("Add application").click();
        await p.getByText(/Already tracked/).waitFor();
        await p.reload();
        await btn("Edit Elm").click();
        await p.locator("#v2").fill("Interview");
        await btn("Update application").click();
        assert.equal(
          JSON.parse(await download("Download tracker"))[0].Stage,
          "Interview",
        );
        p.once("dialog", (d) => d.accept());
        await btn("Delete Elm").click();
        await p.getByText(/Saved applications · 0/).waitFor();
        assert.equal(
          await p.evaluate(() => localStorage.getItem("northmark.jobs.v1")),
          null,
        );
      }
      console.log("PASS", path);
    }
  }
  await go("/vault/automation-roi");
  const fill = async (i, x) => p.locator("#v" + i).fill(String(x));
  for (let i = 0; i < 8; i++) await fill(i, 0);
  await p
    .getByText(/Undefined with zero spend/)
    .first()
    .waitFor();
  await fill(5, "0.5");
  await p.getByText(/Use whole numbers/).waitFor();
  await btn("Reset example").click();
  await fill(0, 10);
  await go("/vault/offer-comparison");
  await fill(2, 101);
  await p.getByText(/0–100%/).waitFor();
  await fill(2, 0);
  await fill(0, 90000);
  await p.getByText("OTE must include base salary.").waitFor();
  await go("/vault/star-interview");
  for (const box of await p.getByRole("checkbox").all()) await box.check();
  await p.getByText("4 / 4 points").waitFor();
  await go("/vault/job-tracker");
  await btn("Add application").click();
  await p.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  );
  await btn("Copy prompt").click();
  await p.getByLabel("Manual copy").waitFor();

  assert.equal((await ctx.request.get(base + "/vault/missing")).status(), 404);
  assert.deepEqual(errors, []);
  console.log("Vault browser checks passed");
} finally {
  await browser.close();
}
