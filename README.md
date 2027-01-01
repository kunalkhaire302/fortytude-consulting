# Fortytude Consulting

[Live website](https://fortytude-consulting.vercel.app/) · [Public source](https://github.com/kunalkhaire302/fortytude-consulting) · [Browser and performance report](TEST_REPORT.md) · [Walkthrough script](DEMO_VIDEO_SCRIPT.md)

A five-page internship design project for a software consultancy. Follow a fictional support request through an agent harness, compare six services, explore a proposed engagement and prepare a brief. **The contact form only previews and copies text on your device.**

![Fortytude homepage showing an illustrated bridge between a request and a reviewed reply](deliverables/after/hero.png)

## Design rationale

**Intelligence, engineered.**

Imagine asking a support assistant to replace a missing parcel. It can write a reassuring answer right away. But has it checked the carrier? Can it authorize a replacement? Those two questions explain why a business might hire Fortytude better than a list of model features.

I designed the site for three people who might arrive at that decision differently. A founder needs to recognize a business problem quickly. An engineering lead wants to see how the system handles permissions and errors. A product owner may simply need a better scheduling tool. The homepage offers a short explanation and two immediate paths. The main navigation also takes someone with a conventional software project straight to Capabilities.

The first version's exploded illustration made the subject look like equipment. Its service accordions also moved choices away when someone opened a description. The next version introduced a bridge, but its animation finished on a timer and the explanation started over below it. In the final opening I split the large statement from the smaller offer, leaving both actions available immediately. A person can follow a request across a viaduct, pause at the harness and see where human review enters. That crossing gives the site a visual identity and provides a short explanation for readers who never run the simulation.

I kept the angled F because its silhouette works at small sizes. I adjusted its weight against the wordmark and picked up its long horizontal strokes in the bridge. Warm paper and dark pine give the artwork room to show fine lines. Rust marks the path across the valley. Pale green picks out a selection or a piece of evidence. Geist keeps the reading and interface text quiet, Newsreader italic gives the customer's voice a different texture, and IBM Plex Mono helps separate a stage count from the story.

As the reader scrolls, an envelope crosses the valley. The line branches into four checks for one order. Scroll back and the sequence reverses. With motion reduced, those relationships appear fully drawn. The homepage simulation follows the same ticket. A carrier lookup changes the expected date from unknown to tomorrow. The date stays with the ticket as permission checks narrow the next action to a draft. The final step shows the actual words a specialist would review. Visitors can replay any part or read the entire example at once. The Agent Harnesses page goes deeper with a connected architecture and optional engineering notes. At phone widths a picker and adjacent steps replace a grid whose labels were too small.

Capabilities pairs a stable index with six different working examples. The selected service carries into Contact. Approach takes one scheduling conflict through five proposed phases so a buyer can see what decisions and deliverables to expect. Four required fields keep the brief short. Someone who needs to ask a colleague about budget can come back to that question later in the same session.

There are no invented clients, testimonials, performance promises or contact details. The scenarios are illustrative, and the brief stays local because no delivery destination was supplied. With more time I would ask prospective buyers to explain who can approve the parcel replacement, watch them find a non-AI service, and test the mobile diagram with screen-reader users. Those observations would tell me whether the explanation earns its space.

## Submission materials

[Original](deliverables/before/) · [Previous version](deliverables/v2/) · [Motion storyboard](MOTION_DESIGN.md) · [Scroll sequences](deliverables/motion/) · [After](deliverables/after/) · [Mobile views](deliverables/mobile/) · [Interaction states](deliverables/interactions/) · [Original illustrations](deliverables/artwork/) · [Logo and font licenses](deliverables/branding/)

[Audit and concept comparison](UI_UX_AUDIT.md) · [Design decisions](DESIGN_DECISIONS.md) · [Design system](DESIGN_SYSTEM.md) · [Wireframes](deliverables/wireframes/layouts.png) · [Site map](deliverables/documentation/information-architecture.png) · [Journeys](deliverables/documentation/journeys.png)

## Running locally

Use Node.js 24 and npm with the committed lockfile. Chrome is needed for the configured browser tests.

```sh
npm ci
npm run dev
```

Open [localhost on port 3000](http://localhost:3000). Production uses Next.js App Router with static export, React, strict TypeScript, custom CSS, Lucide icons, Fontsource and Zod. There is no runtime API or external font dependency. The scripts below run from the repository root.

|Command|Purpose|
|---|---|
|`npm run dev`|Next development server|
|`npm run typecheck`|TypeScript verification|
|`npm run lint`|ESLint for application and tests|
|`npm test`|Vitest and Testing Library component checks|
|`npm run build`|Generate the static website in `out/`|
|`npm run preview`|Serve the export on port 4173|
|`npm run e2e`|Playwright journeys, nine widths, console checks and axe scans. Build first. The runner starts or reuses the preview.|
|`npm run brand`|Regenerate SVG and PNG logos from the symbol and outlined wordmark|
|`node scripts/art.mjs`|Export responsive images and the social preview from the artwork directory|
|`node scripts/diagrams.mjs`|Regenerate the project diagrams|
|`python scripts/screens.py`|Capture screenshots with a running preview, Python Playwright and installed Chrome|
|`python scripts/states.py deliverables/motion`|Capture the scroll sequences from the current export in a temporary local server|
|`python scripts/verify.py`|Check the public site and repository in fresh Chrome contexts|

If Chrome is absent, install it before browser tests. Python helpers are optional and use `python -m pip install playwright`. Set `TEST_URL` to exercise a different deployment. For reproducible metadata outside Vercel set `SITE_URL` to the full HTTPS origin without a trailing slash before building. Otherwise the build uses Vercel’s production hostname or the local preview origin.

## Deployment and form delivery

Vercel is connected to the public repository's `main` branch. A push triggers a production build. To deploy a separate copy, import the repository into Vercel, select Next.js and keep the root directory and build defaults. After deployment, check each route, `/robots.txt` and `/sitemap.xml` against its assigned production URL.

For real inquiries, agree on a verified sender and recipient first. Keep the static site and deploy a separate HTTPS endpoint, or remove static export and implement a Next POST route such as `src/app/api/inquiries/route.ts`. Move the schema from `Inquiry.tsx` to a shared module and validate again on the server. Check the honeypot, rate limit requests, restrict accepted origins and reject excessive payloads. Put provider credentials and the recipient in server-only deployment variables. Call the chosen mail provider with a verified sender and use the validated visitor email as reply-to. Replace the local delay with an awaited POST. Preserve entries on errors, report delivery failures honestly and change the demo notice only once the endpoint, consent language, retention and delivery have been tested. Never expose keys to the client.

For example, a server handler using the Resend SDK could call `resend.emails.send({ from: verifiedSender, to: [projectInbox], replyTo: data.email, subject: "New Fortytude project inquiry", text: brief })` after validation. Construct the plain-text brief on the server from allowlisted fields. Use server-only `RESEND_API_KEY`, `INQUIRY_FROM` and `INQUIRY_TO` variables and a fixed destination. Return field errors with HTTP 422, rate limits with 429 and provider errors with 502. Only return 202 when the provider accepts the request. Display “Accepted for delivery” at that point and use provider events for any later delivery confirmation. Test with a sandbox inbox, including retries and provider rejection. This integration is a proposal and is absent from the export.

## Limits

No live delivery, client database, real-world performance history, user interviews or formal accessibility certification. Automated browser coverage used Chrome on Windows. Safari, Firefox, physical devices and assistive technology need separate checks. See [the report](TEST_REPORT.md) for measurement variation and remaining risks.
