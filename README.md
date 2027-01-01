# Fortytude Consulting

[Live website](https://fortytude-consulting.vercel.app/) · [Public source](https://github.com/kunalkhaire302/fortytude-consulting) · [Browser and performance report](TEST_REPORT.md) · [Walkthrough script](DEMO_VIDEO_SCRIPT.md)

[Logo files](deliverables/branding/) · [Desktop and mobile screens](deliverables/after/) · [Design rationale](#design-rationale)

A five-page internship design project for a software consultancy. Follow a fictional support request through an agent harness, compare six services, explore a proposed engagement and prepare a brief. **The contact form only previews and copies text on your device.**

![Fortytude homepage showing an illustrated bridge between a request and a reviewed reply](deliverables/after/hero.png)

## Design rationale

**Would you let a chatbot promise a replacement for a missing parcel?** It could write a thoughtful apology in seconds. But has it checked the carrier, and who gets to approve another shipment? I built the site around those questions because they give a visitor a concrete way to judge what Fortytude could build.

### Who I designed for

I had three visitors in mind. A founder needs to recognize a business problem quickly. An engineering lead wants to inspect how the software handles access and errors. A product owner may simply need a better scheduling tool. Each can take a different route from the first screen. The project brief is one click away, the technical explanation has its own page, and Capabilities gives conventional software equal standing alongside AI work.

### Why the F and the bridge

The original exploded illustration made the offer look like hardware. I kept the angled F because it stays legible at favicon size, then used its long horizontal strokes as the starting point for a bridge. Its three stops tell a short story. A customer asks a question, software gathers evidence, and a person reviews the reply.

Warm paper and dark pine leave room for the fine lines of the landscape. Rust traces the request, while pale green marks a selection or a result. I paired Geist with Newsreader italic so a customer’s words have a different voice from a system update. The small monospaced labels are reserved for details such as the current stage.

### How the five pages work together

On Home, the visitor can follow one fictional ticket. The delivery estimate starts out unknown. After the carrier lookup it changes to tomorrow. That date stays on screen beside the draft, so the visitor can check the reply for themselves. The complete written example is available without playback.

Agent Harnesses lets an engineer inspect individual decisions. On a phone, a selector replaces the nine-part diagram because the labels became too small. Capabilities carries a chosen service into Contact. Approach follows one scheduling conflict through five proposed phases. Seeing two appointments move apart makes the effect of a travel rule easier to understand than a generic project timeline.

### What I left out and what I’d test next

I left out invented testimonials, client logos and performance promises. No approved inbox was available, so the form produces a brief visitors can copy and edit. It clearly says that nothing has been sent.

With more time, I’d ask first-time visitors to explain who can authorize the replacement, watch how they find a non-AI service, and test the phone controls with screen-reader users. Those observations would help me decide which explanations to shorten and where people need more detail.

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
