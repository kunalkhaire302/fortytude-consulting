# V2 design and usability audit

Reviewed the static Next.js App Router export at revision 3cfd555, its public Vercel deployment and the working files. The [local baseline](deliverables/before/) and [hosted captures](deliverables/before/live/) cover five routes at 1440, 768 and 390 pixels. Severity ranks consequences for this assignment. **Observed** means visible or reproduced, **judgment** is a design critique and **risk** needs visitor research. No user participants were involved.

|Area and evidence|Finding and impact|Severity|Response and verification|
|---|---|---|---|
|[Navigation](deliverables/before/home-desktop.png)|Observed · Contact and the adjacent action open the same form. The sticky bar retains its full height. Two choices do the same job and reduce reading space.|Medium|Consolidate, shrink on scroll, check anchor visibility and Escape.|
|[Home opening](deliverables/before/home-tablet.png)|Judgment · The exploded hardware is striking, but suggests a physical product. Its labels describe parts without showing what they do together.|High|Connect a customer request to an outcome in an illustrated crossing. Inspect all stops and their mobile alternatives.|
|[Home rhythm](deliverables/before/home-mobile.png)|Judgment · Repeated slashes, title patterns and a very bright closing strip give very different decisions the same emphasis.|Medium|Use a short handoff from the opening to a worked example. Review full scroll and phone captures.|
|[Simulation](deliverables/before/studio-mobile.png)|Observed · At 390×844, centering the stage strip put controls below the viewport. Their top moved about 60px across steps. The final view no longer includes the draft.|High|Reserve stable space, keep actions close and accumulate evidence. Compare control positions across all steps.|
|[Selectors](deliverables/before/agent-harnesses-mobile.png)|Risk · Pressed buttons are valid toggle buttons. They do not express the mutually exclusive choice as clearly as grouped radio controls. These were not literal checkboxes.|Medium|Test grouped choices with arrow keys and focus indicators.|
|[Architecture](deliverables/before/agent-harnesses-desktop.png)|Judgment · The plates show an order but no direction, decision or data path. Readers must infer how one layer uses another.|High|Connect request, tools, policy and review with directional paths. Include an independent text alternative.|
|[Services](deliverables/before/capabilities-desktop.png)|Observed · The service body pushes choices down and leaves most of the opposite column unused. The same pattern appears on Home.|High|Pair a persistent index with service-specific examples and separate homepage links. Check all six links through to Contact.|
|[Service link](deliverables/before/capabilities-mobile.png)|Risk · A suspense fallback opens the first service regardless of the query. A slower client may briefly see the wrong selection.|Medium|Use a neutral reserved space until query state is known. Test cold loads.|
|[Approach](deliverables/before/approach-tablet.png)|Judgment · Five repeated sections separate client tasks from the evolving product. Following one decision takes a long scroll.|Medium|Carry one case through all five phases with direct navigation. Verify old fragment links and keyboard use.|
|[Form](deliverables/before/error-mobile.png)|Observed · Name and email come before project scope. Seven visible fields crowd a short intake. The preview has no copy action.|Medium|Lead with scope, group optional details and offer editable, copyable output. Measure first invalid target after scrolling.|
|[Footer](deliverables/before/contact-desktop.png)|Judgment · The footer and adjacent CTA repeat navigation with little connection to the preceding story.|Low|Resolve the crossing in a shared closing spread. Test all destinations.|

## Working foundations

The local preview ran on 4173. Chrome covered all seven simulator stages, playback, pause, reset, disclosures, six architecture controls, service changes, approach anchors and error display. The existing suite also passed 20 checks locally and on Vercel including history, preview and editing, mobile disclosure without JavaScript, skip and Escape, nine widths and five axe scans. No automated violations were reported in those initial states. A live mobile Lighthouse run scored 98 performance, 100 accessibility, 100 best practices and 100 SEO, with LCP 1.7s, TBT 150ms and CLS 0. These are single-run lab observations.

Retain the native disclosure and focus return, readiness-aware buttons, shared content, service query format, Zod validation, illustration-only boundary, metadata, build and browser infrastructure. Replace the hardware figure, repeated opening template, duplicated accordions and detached stepper.

## Composition studies before implementation

Scores are design judgments on a five-point scale in order of originality, relevance, comprehension, conversion, accessibility, phone fit and performance.

|Concept|Opening|Harness|Capabilities|Rhythm|Scores|
|---|---|---|---|---|---|
|The crossing|Centered type over an ink panorama, a connected route along a bridge|A parcel travels from a request to checked evidence|Fixed index beside changing illustrated work samples|Landscape, short explanation, dark working area, catalogue, project excerpt|5 / 5 / 4 / 5 / 5 / 4 / 4|
|Correspondence|Oversized typeset customer letter|Annotated reply with marginal notes|Six client questions with inset diagrams|Long-form columns, occasional quotations|4 / 4 / 5 / 3 / 4 / 3 / 5|
|Drawing office|Architectural plan annotated with business constraints|Branching technical flowchart first|Expandable technical plates|Dense diagrams alternating with short captions|4 / 5 / 3 / 3 / 3 / 2 / 4|

Choose **the crossing**. Use the F’s horizontal span and angled cut as a bridge deck and direction marker. A continuous route should connect a question to a person who can act. Use an original forest-ink panorama on warm paper with a restrained russet thread. Keep the sky open for a large centered two-line statement, a short explanation and two clear paths. Crop around the bridge on phones, retaining live HTML controls. Let service and approach pages show concrete work products. Preserve the visitor’s ability to skip the lesson entirely.
