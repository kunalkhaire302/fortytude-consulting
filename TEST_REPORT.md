# Fortytude · final motion and usability report

1 January 2027 · Application revision `4c012de` · Windows, Chrome 158.0.8127.110, Node 24.18.0, npm 11.16.0. The [audit](UI_UX_AUDIT.md) records the earlier design at `3cfd555`. The [public site](https://fortytude-consulting.vercel.app/) and [repository](https://github.com/kunalkhaire302/fortytude-consulting) were checked without account cookies.

## Reproduction and results

Run `npm ci` with the checked-in lockfile. Use the root of the project. The preview uses the contents of `out/`. See the [setup guide](README.md) for Chrome, Python helpers and URL settings.

|Command|Observed result|
|---|---|
|`npm run typecheck` and `npm run lint`|Both passed. No TypeScript or ESLint diagnostics.|
|`npm test`|Five component tests passed, covering review, exclusive choices, annotations, prefill and error recovery.|
|`npm run build`|Static export completed. Five site pages, the missing-page view, robots and sitemap were generated.|
|`npm run e2e`|34 of 34 passed against the local production export.|
|Same command with `TEST_URL=https://fortytude-consulting.vercel.app`|34 of 34 passed against the live deployment.|
|`python scripts/screens.py`|Captured 15 full pages, the opening desktop viewport, five phone viewports and 19 interaction states.|
|`python scripts/verify.py`|Five routes responded with 200, a single h1, expected canonical URLs and loaded images. The clean rerun recorded zero page, console or HTTP errors. Robots, sitemap, primary and reverse logos, favicon, five WebP variants and the social image returned 200. GitHub displayed the Public label.|

## Performance

Mobile Lighthouse 13.9.1 in headless Chrome with default simulated throttling. These are individual lab runs on the homepage. Network conditions and CPU load vary. They cannot predict performance for all visitors. See the [measurement extract](deliverables/documentation/lighthouse.json).

|Build and host|Performance|Accessibility|Best practices|SEO|FCP|LCP|TBT|CLS|
|---|---:|---:|---:|---:|---:|---:|---:|---:|
|Initial V2 · local|82|100|100|100|0.8 s|4.3 s|200 ms|0|
|Initial V2 · Vercel|84|100|100|100|1.0 s|4.2 s|140 ms|0|
|V2 optimized · local|98|100|100|100|0.8 s|2.0 s|100 ms|0.008|
|V2 optimized · Vercel|99|100|100|100|0.9 s|2.0 s|90 ms|0|
|Final · Vercel|85|100|100|100|1.3 s|2.3 s|500 ms|0.001|

The initial V2 phone run selected a 489,636-byte panorama because the declared display width included the cropped edges. Exporting the central span separately reduced the selected file to 67,536 bytes at 412px and a 1.75 device scale factor. All three stops remain in the same positions. Higher-density screens can request the larger mobile version. The V1 live performance score was 98. No field INP or conversion data is available.

To reproduce, run the following with Chrome installed and `CHROME_PATH` pointing to its executable if needed.

```sh
npx --no-install lighthouse https://fortytude-consulting.vercel.app/ --chrome-flags="--headless=new" --only-categories=performance,accessibility,best-practices,seo --output=json --output-path=./lighthouse-local.json
```

An earlier live motion run scored 96 for accessibility and flagged faded labels in the order diagram. The final run follows the removal of the text opacity change.

## Final review passes

1. Compared [the previous opening](deliverables/v2/after/hero.png) with the final spread. Kept the engraved landscape and made the request a continuous path into the explanation. Checked both phone and wide crops.
2. Captured [36 motion and section frames](deliverables/motion/) with native scrolling at 1366 and 390px. Fixed the footer trace that had insufficient scroll distance. Replaced a cross-document transition after Chrome reported an aborted transition during playback. Reran that navigation with the final CSS entrance.
3. Exercised repeated menu disclosure, touch, navigation, service prefill and history with 4× CPU throttling. A fast service change could briefly leave the previous contact URL active. The picker and link now read the same synchronous URL snapshot. A [regression test](tests/e2e/motion.spec.ts) checks the destination immediately after selection. The same suite checks motion reversal, rapid scrolling, reload in mid-page, 844×375 and 667×375 landscape layouts, delayed artwork and all nine mobile choices.

## Browser and visual review

Reviewed [before](deliverables/v2/after/), [after](deliverables/after/) and [phone](deliverables/mobile/) views for all five routes. Full-page review used 1440×900, 768×1024 and 390×844 viewports. The [browser suite](tests/e2e/site.spec.ts) checks all five routes at widths of 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px. The final run found no page overflow or flagged text/control bounds. A separate 320px touch run checked the annotations, diagram, controls and phase navigation.

- Early tests flagged two annotation labels extending outside their buttons. The whole caption is now interactive. The disclosure can be dismissed with Escape.
- Rapid selections at 320, 390 and 1440px kept the playback controls within two CSS pixels of their initial vertical position. The last step retains the draft and states who must approve. The phone rail retains identifiable icons.
- Browser checks covered playback, pause, replay, reset, manual steps, the text alternative, disclosure controls, all architecture choices, four alternate workflows and navigation during active motion. Tests also exercised direct loads, history, invalid service input, specialist and general-software handoffs, preview, copying and editing.
- Five initial-state axe scans using WCAG A/AA tags returned no violations. Keyboard checks included skip, Escape, menu focus return, radio arrows, the project brief and first-error recovery. Reduced motion disabled the route drawing. The mobile menu also worked without JavaScript. Dynamic controls require JavaScript.
- During the earlier V2 production rollout, an initial anonymous check timed out waiting for a bridge button to become enabled. The exact cause was undetermined. A fresh complete check then passed. Five additional clean contexts at 320, 390, 412, 768 and 1440px loaded and opened the annotation without failed requests or page exceptions.
- [Interaction evidence](deliverables/interactions/) includes all seven studio states, all six service examples, a technical annotation, the project validation phase, the mobile menu, errors and the local preview.

## Six internal walkthroughs

These are heuristic reviews and automated task checks. No research participants were recruited and comprehension was not measured.

|Scenario|Observed path and judgment|Remaining question|
|---|---|---|
|A · Founder|The opening names custom software, agent harnesses and a project action before the diagram. The parcel question explains why tools matter.|Would a first-time buyer recognize the unfamiliar term quickly enough?|
|B · New to harnesses|The carrier result changes the delivery estimate. Memory keeps it with the ticket. Permissions restrict the draft. Verification and a human decision are visible together.|Ask someone to explain the distinction between a checked draft and an approved shipment.|
|C · Technical lead|The direct architecture route opens a connected trace. Rules and Tools expose implementation details without playing the introductory example.|The single path simplifies retries and failures.|
|D · General software buyer|All six service links carried the category into Contact. Switching and browser history preserved the service view. Copy and Edit preserved the brief.|No lead can be received until the owner supplies a destination and delivery setup.|
|E · Phone visitor|The menu, compact service selector, validation, preview, touch controls and vertical reading order worked in Chrome emulation.|Check soft keyboards, pinch zoom and the native step picker on real devices.|
|F · Keyboard visitor|The menu returned focus on Escape. Arrow keys moved through single-choice groups. Invalid inputs received focus below the header. Preview and editing were reachable.|Screen-reader announcements still need testing with assistive technology.|

The screenshots and tests cover Chrome on Windows. Firefox, Safari, physical handsets and full WCAG 2.2 AA conformance remain unverified. The delivery example is deterministic and uses fictional data. No live model, carrier, email or CRM request is made.
