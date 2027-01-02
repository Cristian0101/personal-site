import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import { editions } from "./catalog.mjs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = fileURLToPath(
  new URL("../../public/vault/media/", import.meta.url),
);
const mark = (name) =>
  "../../public/vault/" + name + (name === "bldr" ? ".svg" : ".png");
const image = (name) => "../../public/vault/orbital/" + name + ".webp";
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const num = (n) => String(n).padStart(2, "0");
const glyphs = [
  '<rect x="6" y="10" width="84" height="72" rx="7"/><path d="M6 30H90M16 20H20M25 20H29M34 20H38M22 45H74M22 59H50"/>',
  '<rect x="15" y="36" width="66" height="50" rx="10"/><path d="M30 36V24A18 18 0 0 1 66 24V36M48 60V70"/><circle cx="48" cy="56" r="5"/>',
  '<ellipse cx="48" cy="20" rx="35" ry="13"/><path d="M13 20V75A35 13 0 0 0 83 75V20M13 46A35 13 0 0 0 83 46"/>',
  '<rect x="5" y="14" width="86" height="66" rx="8"/><path d="M5 33H91M17 63H44M62 63H78"/>',
  '<circle cx="48" cy="48" r="40"/><path d="M24 49L41 65L73 31"/>',
];
const grid =
  '<svg class="paper" width="1080" height="1920"><defs><pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M60 0H0V60" stroke="var(--accent)" stroke-width="1.5" opacity=".19" fill="none"/></pattern></defs><rect width="100%" height="100%" fill="url(#grid)"/></svg>';
function row(style, values, i) {
  const [title, text, extra] = values.map(esc);
  const tag = (t) => '<div class="eyebrow">' + t + "</div>";
  const body = "<p>" + text + "</p>";
  const head = "<h2>" + title + "</h2>";
  switch (style) {
    case "journey":
    case "frames":
    case "road":
    case "drill":
    case "fork":
    case "console":
    case "dash":
    case "heat":
    case "split":
    case "day": {
      const index = num(i + 1);
      const vendor =
        style === "day" && ["Gemini", "Claude"].includes(text)
          ? '<img class="vendor" src="marks/' +
            (text === "Gemini" ? "gemini.png" : "claude.svg") +
            '">'
          : "";
      return (
        "<b>" +
        index +
        "</b>" +
        tag(title) +
        "<h2>" +
        vendor +
        text +
        "</h2><aside>" +
        extra +
        "</aside>"
      );
    }
    case "ratio": {
      const [a, b] = text.split("/").map(Number);
      return (
        head +
        "<strong>" +
        text +
        '</strong><div class="track"><i style="width:' +
        (100 * a) / b +
        '%"></i></div><aside>' +
        extra +
        "</aside>"
      );
    }
    case "ladder":
      return "<b>" + num(i + 1) + "</b>" + head + body;
    case "scene":
    case "memo":
      return tag(title) + body;
    case "map":
      return head + "<span>→</span>" + body;
    case "matrix":
      return "<h2>" + title + "</h2>" + body + "<aside>" + extra + "</aside>";
    case "flow":
      return "<strong>" + num(i + 1) + "</strong>" + head + body;
    case "orbit":
      return "<strong>" + title + "</strong>" + body;
    case "funnel":
      return (
        "<strong>" +
        title +
        "</strong>" +
        "<h2>" +
        text +
        "</h2><aside>" +
        extra +
        "</aside>"
      );
    case "board":
      return "<strong>" + num(i + 1) + "</strong>" + head + body;
    case "check":
      return "<b></b>" + head + body;
    case "wave":
      return (
        tag(title) + head.replace(title, text) + "<aside>" + extra + "</aside>"
      );
    case "redline":
    case "prompt":
    case "cover":
    case "script":
      return tag(title) + body;
    case "steps":
      return (
        "<strong>" +
        title.split(" / ")[0] +
        "</strong>" +
        tag(title.split(" / ")[1] || title) +
        body
      );
    case "stack":
      return (
        '<svg class="glyph" fill="none" viewBox="0 0 96 96" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">' +
        glyphs[i % 5] +
        "</svg>" +
        head +
        body
      );
    default:
      return head + body + (extra ? "<aside>" + extra + "</aside>" : "");
  }
}
function art(e, i, story = false) {
  const { brand, slides } = e;
  const { style, heading, rows, takeaway, art } = slides[i];
  const logo = brand.toLowerCase();
  const columns =
    e.format === "Test matrix"
      ? ["Case", "Example", "Check"]
      : brand === "Outflow"
        ? ["Hear", "Respond", "Next question"]
        : ["Case", "Response", "Check"];
  const matrixHead =
    '<div class="key">' +
    columns.map((label) => "<span>" + label + "</span>").join("") +
    "</div>";
  const personal = e.pillar === "Self Improvement";
  const destination = personal
    ? "The Vault / Practice Lab"
    : brand === "Outflow"
      ? "outflow.academy/free"
      : "bldr.academy/lite";
  const annotation = {
    dash: "Illustration · Sample week",
    console: "Illustration · Test record",
    heat: "Illustrative ratings",
    day: "Example day · Manual steps",
    frames: "Practice case",
    drill: "Rehearsal",
    os: "Operating board",
  }[style];
  return `<article class="art ${brand} ${style} ${story ? "story" : ""}">
 ${["stack", "flow", "orbit", "board", "map", "ladder", "journey", "fork", "dash", "road", "os"].includes(style) ? grid : ""}${art ? '<img class="photo" src="' + image(art) + '">' : ""}
 ${style === "script" ? '<div class="quote">“</div>' : ""}
 <header><img src="${mark(logo)}"><strong>${brand.toUpperCase()}</strong><span>${esc(e.objective)}</span></header>
 <main>${style === "prompt" ? '<div class="terminal"><b></b><b></b><b></b><span>Role brief</span></div>' : ""}${style === "cover" ? '<div class="big">' + (e.slug === "interview-questions" ? "10" : "15") + "</div>" : ""}
 <h1>${esc(heading)}</h1>${annotation ? '<div class="caption">' + annotation + "</div>" : ""}<div class="rows">${style === "matrix" ? matrixHead : ""}${style === "orbit" ? '<img class="orb" src="' + mark(logo) + '">' : ""}${
   style === "wave"
     ? '<svg class="waveform" viewBox="0 0 960 270">' +
       Array.from({ length: 118 }, (_, x) => {
         const h =
           15 +
           Math.abs(Math.sin(x * 0.079) ** 5 * (154 + 80 * Math.cos(x * 0.5)));
         return (
           '<path d="M' +
           (8 * x + 8) +
           " " +
           (135 - h / 2) +
           "v" +
           h +
           '" stroke="currentColor" stroke-width="5"/>'
         );
       }).join("") +
       "</svg>"
     : ""
 }${rows.map((a, j) => '<div class="row">' + row(style, a, j) + "</div>").join("")}</div>
 </main><div class="lesson">${esc(takeaway)}</div>
 ${story ? '<div class="follow"><div class="eyebrow">Try this next</div><p>' + esc(e.next) + "</p></div>" : ""}
 <footer><img src="${mark("northmark")}"><span>Northmark Vault</span><b>${destination}</b>${num(i + 1)} / ${num(slides.length)}</footer></article>`;
}
async function mount(p, html) {
  await p.evaluate(async (markup) => {
    document.body.innerHTML = markup;
    await Promise.all([...document.images].map((img) => img.decode()));
    await document.fonts.ready;
  }, html);
  return p.evaluate(() => {
    const issues = [];
    for (const el of document.querySelectorAll(".art")) {
      const box = (x) => x.getBoundingClientRect();
      const get = (s) => el.querySelector(s);
      for (const x of el.querySelectorAll(
        "header,footer,main,.row,p,h1,h2,.eyebrow,.lesson,.follow,aside",
      )) {
        if (
          x.scrollWidth > x.clientWidth + (x.tagName === "MAIN" ? 14 : 3) ||
          box(x).left < 28 ||
          box(x).right > 1052
        )
          issues.push([
            x.className || x.tagName,
            x.scrollHeight - x.clientHeight,
            x.scrollWidth - x.clientWidth,
          ]);
      }
      const quote = get(".quote");
      if (quote && box(quote).top + 75 < box(get("header")).bottom + 20)
        issues.push("quote crowds header");
      const items = [...el.querySelectorAll(".row")];
      for (const [idx, item] of items.entries()) {
        const bounds = box(item);
        if (bounds.bottom > box(get(".lesson")).top + 2)
          issues.push("lesson overlaps " + idx);
        for (const next of items.slice(idx + 1)) {
          const b = box(next);
          if (
            b.left < bounds.right - 3 &&
            b.right > bounds.left + 3 &&
            b.top < bounds.bottom - 3 &&
            b.bottom > bounds.top + 3
          )
            issues.push("row overlap");
        }
      }
      if (
        box(get("h1")).bottom > box(get(".rows")).top + 2 ||
        box(get(".rows")).bottom > box(get(".lesson")).top + 2 ||
        box(get(".lesson")).bottom > box(get("footer")).top ||
        box(get("footer")).bottom > box(el).bottom - 24
      )
        issues.push("vertical");
    }
    return issues;
  });
}
const browser = await chromium.launch();
try {
  const p = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.goto(new URL("./sheet.html", import.meta.url).href);
  const issues = [];
  for (const e of editions) {
    if (process.argv.length > 2 && !process.argv.slice(2).includes(e.slug))
      continue;
    const dir = root + e.slug;
    await mkdir(dir, { recursive: true });
    for (let i = 0; i < e.slides.length + (e.featured ? 1 : 0); i++) {
      const story = i === e.slides.length;
      const errors = await mount(p, art(e, story ? 0 : i, story));
      if (errors.length) issues.push([e.slug, i, errors]);
      const file = dir + "/" + (story ? "story" : i + 1) + ".jpg";
      const buffer = await p.screenshot({
        type: "jpeg",
        quality: 94,
        fullPage: true,
        path: file,
      });
      if (!i) {
        await sharp(buffer)
          .resize(640, 800)
          .webp({ quality: 87 })
          .toFile(dir + "/thumb.webp");
      }
    }
  }
  console.log("Layout failures", JSON.stringify(issues));
  if (issues.length) process.exitCode = 1;
} finally {
  await browser.close();
}
