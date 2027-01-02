# The Vault

The personal site serves a public, static swipe file at `/vault`. The homepage and `/links` lead to 102 visual guides. The first 18 picks have a story and PDF deck. Each guide has a canonical `/vault/[slug]` route, a social image and a sitemap entry. The separate [Practice Lab](/vault/lab) has eight local exercises. The 20 original editors keep their deep links and downloads under their existing slugs, with an index at `/vault/archive`. They are excluded from the visual count.

| Gallery fragment | Original | Added | Total |
| --- | ---: | ---: | ---: |
| `#ai-business-optimization` | 8 | 15 | 23 |
| `#tech-sales` | 15 | 6 | 21 |
| `#sales-advice` | 16 | 8 | 24 |
| `#bldr` | 23 | 6 | 29 |
| `#self-improvement` | 0 | 5 | 5 |

The pillar is the learning goal. The brand is the publisher on the artwork. Eight earlier BLDR guides retain their original art inside AI Business Optimization. All 178 earlier media files retain their hashes.

The site needs no new service, database, API keys, inference or npm package. The files in `public/vault` add about 48 MiB of stored assets. Hosting and transfer still use the site's existing allowances. The gallery uses lazy WebP thumbnails and disables detail prefetching. Full-size images, PDF decks and workbooks are independent static files. No generation runs in the deployment build.

## Add a visual

1. Add a `guide()` to `src/app/vault/series.ts`. Use `features` for a new multi-slide pick or `additions` for a single. Keep the first 62 records in `editions.ts`. The app and the renderer both call `collect()` using their respective catalog modules. Use a stable, unique lowercase slug and a distinct goal, worked example and concrete next action. Set the entry's actual ISO revision date with a spread override when it differs from the helper's default. Keep the dates of unchanged entries.
2. Match a layout and its row shape to the lesson. This example uses an existing three-row branch diagram. Check the neighboring entries for optional source tuples. Links, layout names and the complete set of generated files are validated by the checks below.

```ts
guide(
  sales,
  "confirm-the-invite",
  "Who actually agreed to the meeting?",
  "Qualify a deal",
  "Decision tree",
  "Check your latest call notes against each branch before sending a calendar invite.",
  "Practice the next question in the free Outflow challenge.",
  [card("branch", "Is the meeting ready?", [
    ["Buyer confirmed", "Send the agreed time and a one-line purpose."],
    ["Only the rep confirmed", "Ask the buyer which part they want to work on."],
    ["Buyer declined", "Close the request and stop reminders."],
  ], "Record who agreed to what before sending an invite.")],
)
```

3. A single slide generates a JPG and WebP preview. Multiple slides add a PDF and viewer controls. Featured picks add a 1080 × 1920 story from the first slide and next action. Choose a related Lab using the mapping in `lab/data.ts`. Legacy editor cross-links can use the optional `related` slug. For factual product claims, attach named first-party links to `sources`, check them again before publishing and record limitations in the instructions. All other text is original, illustrative teaching material. Keep claims, scripts and arithmetic defensible.
4. Rebuild just the affected slug or omit the slug to render the entire set. Run these commands from the repository root using a Node version with native type stripping, the installed Playwright Chromium and Sharp provided by Next. PDF authors also need Python 3 with ReportLab. These authoring tools run offline. Check available disk space first.

```sh
df -h .
node scripts/vault/render.mjs interview-questions
python3 scripts/vault/print.py
node scripts/vault/verify.mjs --write
node scripts/vault/verify.mjs
```

5. Inspect the full images and print pages. The renderer checks row overlap, margins and vertical fit. The verifier checks slug and title uniqueness, cross-links, asset counts, dimensions, nonempty pixels, duplicate content and file checksums. Commit the source together with the changed assets and `public/vault/manifest.json`. Generated decks contain artwork. The same information is available as HTML text on each page. The two US Letter workbooks have selectable type and writing space.

## Add an exercise

Add the id, timing, publisher, learning objective and related guide to `src/app/vault/lab/data.ts`. Keep worked conversations in `cases.ts`, pure local scoring and constraints in `engine.ts`, and interactive controls in `Player.tsx`. Test at least one strong choice, a recoverable mistake, a boundary, a keyboard path and a replay. Verify the exported artifact against the visible feedback. Exercise state lasts only for the mounted session. No profile, model or submission is required. Only export on request. Never include answers in URLs or measurement.

## Maintain an archived editor

Copy the recruiter message entry in `src/app/vault/library.ts`. Keep the audience, outcome, instructions, limitation, revision and provenance current. Each field is a label and a synthetic example. A two-field template might read `Ask {0} how they handle {1} today.` Use all fields. Begin interactive checklist items with ☐ and a space. Retain the original studio format reference in the preview tuple. Add calculator methods in `math.ts`, validation and formatting in `output.ts`, and exact unit tests in `scripts/test-vault.mjs`. Test empty fields, range errors and zero denominators before reviewing the worked example. The shared editor handles copy, reset, optional prompt and text export.

## Verification

Use a clean local build with no production credentials. Start the server in a separate terminal before running the browser suites. The suite is limited to loopback. It checks the actual entrances, search, filters, Back, keyboard, simulated touch, zoom, clipboard, mocked native share, downloaded bytes, each guide, every exercise, all five filter links and the archived editors. No form is submitted to a product site.

```sh
df -h .
npm ls --depth=0
npm run lint
npm run typecheck
node scripts/test-vault.mjs
node scripts/vault/test-lab.mjs
node scripts/vault/test-consent-fixture.mjs
node scripts/vault/verify.mjs
npm run build
npm run start -- -H 127.0.0.1 -p 4127
TEST_ORIGIN=http://127.0.0.1:4127 node scripts/vault/test-browser.mjs
TEST_ORIGIN=http://127.0.0.1:4127 node scripts/vault/test-lab-browser.mjs
TEST_ORIGIN=http://127.0.0.1:4127 npm run test:monochrome
TEST_ORIGIN=http://127.0.0.1:4127 npm run test:journey
```

## Art direction and provenance

- The shared hero uses the founder-supplied blue studio image, encoded as WebP. The byline uses the approved NYC Office portrait from Northmark Creative Studio, photo 09. The studio image is a supplied visual and makes no documentary claim.
- Outflow uses near-black, white and gold (#F8CA67). The icon is from [Outflow's product site](https://outflow.academy/brand/outflow-icon.webp), sized for a transparent edge. BLDR uses black and purple (#C59AFF). Its terminal mark uses the SVG geometry and color shown on [BLDR Lite](https://bldr.academy/lite). The footer uses the flat Northmark mark from its website's brand directory.
- The five scene illustrations come from the Northmark site’s Orbital collection. They are illustrations, separate from the founder photographs and product logos. Geist is supplied by the site. Syncopate Bold is accompanied by its license in the asset directory.
- The original 25 code layouts in `scripts/vault/art.css` adapt verified Creative Director references from NM-01 through NM-30, including interview comparisons, evidence boards, receipts, paired practice and calendars. They also include original diagrams and matrices. No unverified format number is claimed. The [public swipe reference](https://tryhattip.com/swipe/) informed browsing and detail interaction only. The copy, examples, prompts and graphics are original.

- The 40 additions use 16 layouts. Eleven extend the original set, including the illustrated console, journey map, operating board, branching diagram and drill. The sample dashboards present fictional inputs and are labelled as illustrations. The [Gemini spark](https://gemini.google/images/spark_4c.png) and ClaudeIcon-Rounded.svg from the [Anthropic press kit](https://www.anthropic.com/press-kit) in `scripts/vault/marks` identify the tools in the AI workday illustration. Check current usage terms before release. ChatGPT, Codex and Grok are text references only. No affiliation is implied.

## Data, destinations and measurement

Only the chosen public pillar enters the fragment. Search text, objective and format stay in React state. Lab choices and outputs stay in memory until reset or navigation. Editor inputs stay in the page. Only explicitly saved job tracker rows persist under `northmark.jobs.v1` on this origin. Clearing the last row removes that key. Shared devices and exported files may expose those rows. Downloads are local. Share and Copy link use only the production canonical, which needs a release to resolve for new pages. Prompts are plain text for deliberate use elsewhere. No automatic provider transmission, ad pixel, analytics event or subscription is active.

The [Outflow challenge](https://outflow.academy/free) leads to the free five-day signup. Only the optional paid-coaching disclosure on Outflow tools links to [Academy](https://outflow.academy/academy). Recheck terms before adding offer language. [BLDR Lite](https://bldr.academy/lite) currently directs visitors to its [no-email plan](https://bldr.academy/build-plan). No live waitlist was verified. Personal development guides point to local practice and reading. Both offers use direct links without invented tracking parameters. A click establishes neither a registration nor a sale.

### Before activating capture

The existing commerce endpoint and links page source attribute do not establish an approved Kit or Attio consent path. Leave the packs ungated and the email form off. The offline test in `scripts/vault/test-consent-fixture.mjs` models an example contract with reserved synthetic addresses only. It creates no subscriber and proves no provider receipt.

1. Obtain approval for the pack delivery purpose, privacy notice, retention, deletion, double opt-in policy and separate, unchecked permission for marketing. Confirm the actual BLDR interest destination with the product owner.
2. Bind an approved server-side integration in isolated staging, restrict it to test contacts and suppress all delivery. Derive the collection and pack from the known resource. Exclude Self Improvement from pack delivery. Allow only approved source placements. Never expose provider credentials to the client or put contact data in URLs.
3. Reproduce the fixture against staging. Verify an accepted receipt, replay without duplicate contact or delivery, invalid or missing consent rejection, provider failure with safe retry, and withdrawal. Retain the first source and consent version. Verify request and CRM receipts without logging the address. Review the real receipts before enabling any capture or mail.
4. After analytics approval, aggregate by registered slug, brand, placement and time window. Count visible views, successful copies, download requests and CTA clicks separately. Exclude prefetch and bots. Collect no query, input value, clipboard content, arbitrary URL or raw referrer. Report clicks per detail view as engagement only. Record a consented signup only after a unique confirmed receipt. Keep learner and paid conversions unknown until an approved destination mechanism supplies matching verified events. Never substitute page loads for completed registrations.
