import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
import { base as url } from "../test-origin.mjs";
import { library } from "../../src/app/vault/library.ts";
assert.ok(["localhost", "127.0.0.1"].includes(new URL(url).hostname));
const b = await chromium.launch();
try {
  const c = await b.newContext({ reducedMotion: "reduce" });
  const p = await c.newPage(),
    errors = [];
  p.setDefaultTimeout(8000);
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  const btn = (name) => p.getByRole("button", { name, exact: true });
  const go = async (path) => {
    assert.equal((await p.goto(url + path)).status(), 200);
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
  const gate = p.locator(".lab-answers button");
  const range = (name) => p.getByRole("slider", { name, exact: true });
  const change = async (name, n) => {
    const el = range(name);
    await el.focus();
    await el.press(n);
    await size();
  };
  const result = () => p.locator(".lab-feedback [role=status]").innerText();
  const download = async (pattern) => {
    const [d] = await Promise.all([
      p.waitForEvent("download"),
      p.getByRole("button", { name: pattern }).click(),
    ]);
    const body = fs.readFileSync(await d.path(), "utf8");
    assert(body.length > 75);
    return body;
  };
  const replay = () => btn("Reset & replay").click();
  const right = {
    objections: [1, 0, 2],
    interview: [0, 2, 1],
    discovery: [2, 1, 0],
  };
  const wrong = {
    objections: [0, 1, 0],
    interview: [1, 1, 0],
    discovery: [1, 1, 1],
  };
  p.on("request", (req) => {
    if (!req.url().startsWith(url + "/") || req.method() !== "GET")
      errors.push(req.url());
  });
  const manifest = JSON.parse(fs.readFileSync("public/vault/manifest.json"));
  const sitemap = await (await c.request.get(url + "/sitemap.xml")).text();
  for (const w of [320, 1440]) {
    await width(w);
    for (const lab of manifest.exercises) {
      const id = lab.id;
      await go(w === 320 ? "/links" : "/");
      await p.locator('a[href="/vault"]').first().click();
      await p.locator(".nm-bar .lab-jump").click();
      await p.locator(".lab-card").first().waitFor();
      assert.equal(await p.locator(".lab-card").count(), 8);
      await p.locator('.lab-card[href="/vault/lab/' + id + '"]').click();
      await p.locator(".lab-layout").waitFor();
      const path = "/vault/lab/" + id;
      assert.equal(p.url(), url + path);
      assert((await p.title()).includes(lab.title));
      assert((await p.locator("h1").innerText()) === lab.title);
      assert.equal(
        await p.locator("link[rel=canonical]").getAttribute("href"),
        "https://www.cristiansanchezaguilera.com" + path,
      );
      assert(sitemap.includes(".com" + path + "<"));
      await size();
      if (right[id]) {
        for (const answers of [wrong[id], right[id]]) {
          for (const [n, x] of answers.entries()) {
            if (n > 0)
              await p.waitForFunction(
                () =>
                  document.activeElement ===
                  document.querySelector(".lab-panel h2"),
              );
            await p
              .locator(".lab-panel .lab-tag")
              .filter({ hasText: "Turn " + (n + 1) })
              .waitFor();
            await gate.nth(x).focus();
            await p.keyboard.press("Enter");
            await p.locator(".lab-feedback").waitFor();
            assert((await result()).length > 45);
            const next = p.getByRole("button", {
              name: n === 2 ? /See debrief/ : /Next turn/,
            });
            await next.press("Enter");
            await size();
          }
          const score = answers === right[id] ? 6 : 0;
          assert(
            (await p.locator(".lab-panel h2").innerText()).includes(
              score + " / 6",
            ),
          );
          const summary = await download(/Download debrief/);
          assert(summary.includes("/2)"));
          await replay();
          assert.equal(await gate.count(), 3);
        }
      } else if (id === "workflow") {
        const save = p.getByRole("button", { name: /Download plan/ });
        assert(await save.isDisabled());
        await btn("Move Approved sample notes down").press("Enter");
        assert((await result()).includes("2 / 5"));
        await replay();
        await btn("Remove auto-send").click();
        await btn("Move Remove identifying details up").press("Enter");
        assert((await result()).includes("5 / 5"));
        const summary = await download(/Download plan/);
        assert(!summary.includes("Auto-send"));
        assert(summary.includes("5. Save the approved draft"));
        await replay();
        assert(await save.isDisabled());
      } else if (id === "funnel") {
        assert((await result()).includes("bookings"));
        for (let i = 0; i < 4; i++) await change("Bookings", "ArrowRight");
        assert((await result()).includes("held meetings"));
        await change("Dials", "Home");
        assert((await result()).includes("No calls"));
        assert.equal(await range("Wins").inputValue(), "0");
        assert(!(await p.locator("main").innerText()).match(/NaN|Infinity/));
        await replay();
        assert.equal(await range("Dials").inputValue(), "200");
      } else if (id === "roi") {
        assert((await result()).includes("2.00 months"));
        assert(
          (await p.locator(".lab-panel h2").innerText()).includes("$4,000"),
        );
        await change("Tasks per month", "Home");
        assert((await result()).includes("No positive payback"));
        assert.equal(await range("Errors avoided per month").inputValue(), "0");
        await change("Setup cost ($)", "Home");
        await change("Monthly fees ($)", "Home");
        assert((await result()).includes("No gain or loss"));
        await replay();
        await change("Errors avoided per month", "Home");
        assert((await result()).includes("No positive payback"));
        await replay();
      } else if (id === "launch") {
        const play = async (answers) => {
          for (let i = 0; i < 5; i++) {
            await gate.nth(answers[i]).click();
            await p.locator(".lab-panel .v-primary").click();
          }
        };
        await play([0, 1, 0, 1, 0]);
        assert(
          (await p.locator(".lab-panel h2").innerText()).includes("0 / 5"),
        );
        await btn("Review dependency").click();
        await gate.nth(1).click();
        await p.locator(".lab-panel .v-primary").click();
        assert(
          (await p.locator(".lab-panel h2").innerText()).includes("1 / 5"),
        );
        await replay();
        await play([1, 0, 1, 0, 1]);
        assert(
          (await p.locator(".lab-panel h2").innerText()).includes("5 / 5"),
        );
        assert((await download(/Download checklist/)).includes("Pass"));
      } else if (id === "reset") {
        assert.equal(await p.locator(".lab-calendar button").count(), 100);
        assert.equal(
          await p.locator(".lab-calendar button:enabled").count(),
          43,
        );
        await btn("Day 1, practice").click();
        await p.getByText(/Week 1 · 1 \/ 3 complete/).waitFor();
        await p
          .getByLabel("Review week", { exact: true })
          .selectOption({ value: "14" });
        await p.getByText(/Week 15 · 0 \/ 1 complete/).waitFor();
        await change("Available minutes per practice day", "Home");
        const save = p.getByRole("button", { name: /Download calendar/ });
        assert(await save.isDisabled());
        await replay();
        for (const name of ["Tue", "Thu", "Sat", "Sun"])
          await btn(name).click();
        assert(await save.isDisabled());
        await btn("Sun").click();
        assert((await download(/Download calendar/)).includes("Day 100"));
        await replay();
      }
      await size();
      assert.equal(p.url(), url + path);
      assert.equal(await p.locator("nextjs-portal").count(), 0);
      assert.equal(
        await p.evaluate(
          () =>
            Object.keys(localStorage).filter((k) =>
              /vault|lab|practice/i.test(k),
            ).length,
        ),
        0,
      );
      const target = await p
        .locator(".lab-area footer a")
        .last()
        .getAttribute("href");
      assert.equal(
        target,
        id === "reset"
          ? "/vault/week-design"
          : ["objections", "interview", "discovery", "funnel"].includes(id)
            ? "https://outflow.academy/free"
            : "https://bldr.academy/lite",
      );
      console.log("PASS", id, w);
    }
  }
  const desktop = await b.newPage({ viewport: { width: 1440, height: 930 } });
  for (const title of new Set(manifest.visuals.map((e) => e.pillar))) {
    const hash = title.toLowerCase().replaceAll(" ", "-");
    await p.goto("about:blank");
    await go("/vault#" + hash);
    await p.waitForFunction(
      (t) =>
        document
          .querySelector(".nm-tabs [aria-pressed=true]")
          ?.textContent.trim() === t,
      title,
    );
    assert.equal(
      await p.locator(".nm-card").count(),
      manifest.visuals.filter((e) => e.pillar === title).length,
    );
    await p.locator(".nm-card").first().click();
    await p.locator(".nm-slide").waitFor();
    await p.getByText("← Back to library").click();
    await btn(title).waitFor();
    await p.waitForURL("**/vault#" + hash);
    assert.equal(await btn(title).getAttribute("aria-pressed"), "true");
    console.log("PASS direct + return", title);
  }
  await desktop.goto(url + "/vault/lab/roi");
  const line = desktop.locator(".lab-chart line");
  assert.match(
    await line.evaluate((l) => getComputedStyle(l).animationName),
    /break-even/,
  );
  await desktop.emulateMedia({ reducedMotion: "reduce" });
  assert.equal(
    await line.evaluate((l) => getComputedStyle(l).animationName),
    "none",
  );
  await desktop.close();
  const xml = sitemap;
  assert.equal(
    xml.match(/\.com\/vault/g).length,
    manifest.visuals.length + manifest.exercises.length + library.length + 3,
  );
  for (const path of ["/vault/no-such-resource", "/vault/lab/no-such-exercise"])
    assert.equal((await c.request.get(url + path)).status(), 404);
  for (const w of [320, 390, 430, 768]) {
    const page = await b.newPage({
      hasTouch: true,
      isMobile: true,
      viewport: { width: w, height: 844 },
      reducedMotion: "reduce",
    });
    page.setDefaultTimeout(7000);
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("request", (r) => {
      if (!r.url().startsWith(url + "/") || r.method() !== "GET")
        errors.push(r.url());
    });
    await page.goto(url + "/links");
    await page.locator('a[href="/vault"]').first().tap();
    await page.locator(".nm-bar .lab-jump").tap();
    for (const { id } of manifest.exercises) {
      await page.locator('.lab-card[href="/vault/lab/' + id + '"]').tap();
      await page.locator(".lab-panel").waitFor();
      const button = (name) => page.getByRole("button", { name, exact: true });
      if (id === "workflow") {
        await button("Remove auto-send").tap();
        await button("Move Remove identifying details up").tap();
        await page.getByText(/5 \/ 5 checks passed/).waitFor();
      } else if (id === "roi" || id === "funnel") {
        const slider = page.getByRole("slider").first(),
          v = await slider.inputValue();
        const box = await slider.boundingBox();
        await slider.tap({
          position: { x: box.width * 0.8, y: box.height * 0.5 },
        });
        assert.notEqual(await slider.inputValue(), v);
      } else if (id === "reset") {
        await button("Day 1, practice").tap();
        await page.getByText(/Week 1 · 1 \/ 3 complete/).waitFor();
      } else {
        await page.locator(".lab-answers button").first().tap();
        await page.locator(".lab-feedback").waitFor();
      }
      await button("Reset & replay").tap();
      await page.locator(".lab-area>a").first().tap();
    }
    console.log("PASS eight touch exercises", w);
    await page.close();
  }
  assert.deepEqual(errors, []);
  console.log("Practice Lab browser checks passed");
} finally {
  await b.close();
}
