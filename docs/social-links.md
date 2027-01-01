# Social bio links

Use only after release and signed-out verification of the www canonical and apex redirect with the query intact.

- Instagram `https://www.cristiansanchezaguilera.com/links?from=instagram`
- X `https://www.cristiansanchezaguilera.com/links?from=x`
- Direct `https://www.cristiansanchezaguilera.com/links`

The static page recognizes one exact lowercase source. Missing, repeated and unknown values become direct. Only that label is exposed in main[data-source]. Nothing is stored, logged by the page or forwarded. Canonical destinations work before hydration. The commerce table restricts event names to product and purchase activity. Do not put bio clicks in product views. No click counter is enabled. If first-party aggregate measurement becomes available, count only source and a fixed destination key on activation, without cookies, full URLs, identifiers or awaiting a network response.

## Separate Outflow work

Keep linking to https://outflow.academy/free until Outflow supports this combination.

| Entry | utm_source | utm_medium | utm_campaign |
| --- | --- | --- | --- |
| Instagram | instagram | social_bio | northmark_links |
| X | x | social_bio | northmark_links |

Extend Outflow's free-social validation and the free landing to /free/join handoff together. Accept only complete approved tuples. Leave direct untagged. Preserve existing Instagram and TikTok DM and social_outbound reporting separately.

In authorized staging, start in clean browser contexts from both bio links plus direct, malformed, repeated and forged values. Verify the free landing, join, auth callback, persisted registration and reporting agree on the tuple. Repeat the callback to check deduplication. Verify direct and rejected inputs cannot create campaign credit and existing DM flows retain their own labels. A click proves no registration. Revenue would require a separately verified payment receipt tied to that registration.

## Review locally

With locked dependencies installed and port 3217 free, run `npm run build` then `npm run start -- -H 127.0.0.1 -p 3217`. Open http://127.0.0.1:3217/links?from=instagram and run `node scripts/test-links.mjs` in a second terminal. The test uses local Chromium and checks destinations without following them. Verify live destinations separately before release, including the Field Notes form after anchor scrolling settles.
