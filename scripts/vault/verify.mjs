import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, readdir, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { editions } from "./catalog.mjs";
import { labs } from "../../src/app/vault/lab/data.ts";
import { editions as original } from "../../src/app/vault/editions.ts";
import { library } from "../../src/app/vault/library.ts";

const root = "public/vault/";
const slugs = new Set([...library, ...editions].map((x) => x.slug));
assert.equal(slugs.size, library.length + editions.length);
assert.equal(new Set(editions.map((x) => x.title)).size, editions.length);
assert.equal(new Set(editions.map((x) => x.next)).size, editions.length);
for (const brand of ["Outflow", "BLDR"])
  assert.ok(editions.filter((e) => e.brand === brand).length >= 30);
assert.deepEqual(
  (await readdir(root + "media")).filter((n) => !n.startsWith(".")).sort(),
  editions.map((e) => e.slug).sort(),
);
const previous = new Set(original.map((x) => x.slug));
const added = editions.filter((e) => !previous.has(e.slug));
const pillars = {
  "AI Business Optimization": 15,
  "Sales Advice": 8,
  "Tech Sales": 6,
  BLDR: 6,
  "Self Improvement": 5,
};
for (const [name, min] of Object.entries(pillars))
  assert(added.filter((e) => e.pillar === name).length >= min);
assert(!["archive", "lab", "cards"].some((route) => slugs.has(route)));
assert.equal(new Set(labs.map((e) => e.id)).size, 8);
for (const lab of labs) assert(editions.some((e) => e.slug === lab.guide));
const assets = [],
  unique = new Set();
async function file(owner, kind, path, w, h, alt) {
  const buffer = await readFile(root + path);
  const digest = createHash("sha256").update(buffer).digest("hex");
  assert(!unique.has(digest), "Duplicate " + path);
  unique.add(digest);
  if (w) {
    const image = sharp(buffer);
    const { width, height } = await image.metadata();
    assert.equal(width, w, path);
    assert.equal(height, h, path);
    assert(
      (await image.stats()).channels[0].stdev > 10,
      "Empty artwork " + path,
    );
    assert(alt);
  } else assert.equal(buffer.subarray(0, 4).toString(), "%PDF");
  assets.push({
    owner,
    kind,
    path: "/vault/" + path,
    bytes: buffer.length,
    sha256: digest,
    ...(w ? { width: w, height: h, alt } : {}),
  });
}
for (const entry of editions) {
  const { slug, slides, featured, related } = entry;
  assert.match(slug, /^[a-z0-9-]+$/);
  assert.ok(!related || library.find((r) => r.slug === related));
  const dir = "media/" + slug + "/";
  const start = assets.length;
  for (const [i, slide] of slides.entries()) {
    assert.ok(slide.rows.length && slide.takeaway && slide.heading);
    assert.ok(slide.rows.every((r) => r.every(Boolean)));
    await file(
      slug,
      "slide",
      dir + (i + 1) + ".jpg",
      1080,
      1350,
      slide.heading + " · " + slide.rows[0].join(" — "),
    );
  }
  await file(slug, "thumbnail", dir + "thumb.webp", 640, 800, entry.title);
  if (featured)
    await file(slug, "story", dir + "story.jpg", 1080, 1920, entry.title);
  if (slides.length > 1) await file(slug, "carousel", dir + "guide.pdf");
  assert.equal(
    (await readdir(root + dir)).filter((x) => !x.startsWith(".")).length,
    assets.length - start,
  );
}
for (const name of ["interview", "operator"])
  await file(name, "workbook", name + ".pdf");
const totals = Object.fromEntries(
  [...new Set(assets.map((a) => a.kind))].map((key) => [
    key,
    assets.filter((a) => a.kind === key).length,
  ]),
);
const manifest = {
  totals,
  original: original.length,
  added: added.length,
  exercises: labs.map(({ id, title, guide }) => ({ id, title, guide })),
  visuals: editions.map((e) => ({
    slug: e.slug,
    title: e.title,
    brand: e.brand,
    pillar: e.pillar,
    series: previous.has(e.slug) ? "original" : "v3",
    layouts: e.slides.map((s) => s.style),
    format: e.format,
    objective: e.objective,
    featured: e.featured,
    slides: e.slides.length,
    revised: e.revised,
  })),
  assets,
};
if (process.argv.includes("--write"))
  await writeFile(
    root + "manifest.json",
    JSON.stringify(manifest, null, 2) + "\n",
  );
else
  assert.deepEqual(
    JSON.parse(await readFile(root + "manifest.json", "utf8")),
    manifest,
    "Asset manifest differs. Check artwork before updating.",
  );
console.log(editions.length, "pages", totals, assets.length, "unique files");
