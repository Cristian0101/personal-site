# Northmark Vault

The Next.js App Router builds the gallery, resource pages and social cards from `src/app/vault/library.ts`. No new dependencies, database, provider keys, inference, analytics or paid services. Normal hosting, build and bandwidth usage still apply.

## Publish a new exercise

1. Copy the recruiter message entry into the sales or build array. Choose a unique lowercase slug and keep it stable. Write the outcome, audience, instructions, limitation and optional coach request. Use a synthetic example. Override the registry revision and source for later releases or sourced work by moving the shared defaults before the entry spread.
2. Each field is a label and example pair. For example, two fields for a buyer and a task can feed the template `Ask {0} how they handle {1} today.` Use every input. Start each interactive checklist line with ☐ and a space. Set featured only for curated first picks.
3. The preview tuple holds a Northmark studio format number and short excerpts from the worked example. Check legibility at 320 px. Calculators derive the preview directly. Add formulas in math.ts with exact tests, validation in output.ts and a matching formatter. Layout and sitemap need no per-entry edits.
4. With Node 22.18+ run `node scripts/test-vault.mjs`, `npm run lint`, `npm run typecheck`, `npm run build` and `npm run start -- -H 127.0.0.1 -p 4127`. Open the home and links entries, filter, open the new detail, edit each field, try an empty field, copy both outputs, download, reset, reload and inspect the canonical and /vault/cards/{slug}. Use dummy data only.

## Creative sources

The hero uses Northmark Creative Studio’s active photograph 09, NYC Office Cream Quarter Zip, resized to 960 pixels wide and encoded as WebP. The site marks in public/monochrome/logos are the sources of the small transparent PNGs used by Next ImageResponse. The live, selectable examples adapt studio structures including NM-17 interview comparisons, NM-19 evidence boards, NM-20 pilot receipts, NM-21 service anatomy, NM-24 paired practice, NM-27 calendars, NM-28 product details, NM-29 transferable skills and NM-30 break-even analysis. These are original web adaptations. No private studio files, social promotion copy or third-party gallery assets are required at runtime.

## Data and measurement

Search stays in the layout's memory. The editor uses component state. The tracker persists only explicitly saved rows under northmark.jobs.v1 in this origin’s local storage. The JSON export is a plain local file. Deleting the last row removes the key. Shared browser profiles and downloaded files are not private storage. Copy link always emits the production canonical, which will resolve after release. No user input is interpolated into links, fetches or analytics.

The existing commerce endpoint is specific to paid flows. The links page only sets an in-page source attribute. Neither is a general approved analytics or consent pipeline. Updates remain off. No subscriber, CRM or attribution counts are collected.

After consent and measurement approval, aggregate views by canonical path using approved first-party page logs if available. Exclude bots and prefetches. Page requests alone cannot establish unique users or conversions. Instrument a fixed allowlist of placement (home, links, gallery, detail), collection, registered slug and action (view, copy success, download requested, CTA click). Never capture form values, clipboard text, query terms, arbitrary URLs or referrers. Compare CTA clicks with detail views per slug and period as engagement only. Report consented opt-ins separately after a successful deduplicated receipt. Before enabling a form, test synthetic opt-in, duplicate and failure receipts with sending suppressed in staging. Count downstream registrations only from verified destination events with an approved attribution mechanism. Until then leave conversion unknown.
