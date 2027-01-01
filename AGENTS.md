# Working on Fortytude

- Use Node 24 and npm. Run commands from the repository root. Keep the lockfile in sync with dependencies.
- Review UI_UX_AUDIT.md and the before captures for baseline context. Read DESIGN_DECISIONS.md and DESIGN_SYSTEM.md before revising the visual hierarchy or service content.
- The five public routes live in src/app. Shared copy and examples are in src/content.ts. Browser state belongs in the interactive components in src/components.
- Keep static output and direct document navigation compatible with portable hosting. Client-side state must have a sensible initial render.
- Preserve the illustrative labels and human review boundary. Avoid invented credentials, customer claims or contact destinations. Do not report a message as sent in demo mode.
- Keep credentials, deployment state, local renders, raw browser traces and private form values out of version control. Use fictional examples for tests.
- Use npm run typecheck, npm run lint, npm test, npm run build and npm run e2e before delivery. Build first if starting without an export. The tests use installed Chrome.
- For visual changes run npm run preview and python scripts/screens.py. Check 320–1920px, keyboard focus, expanded states and reduced motion. Update the QA report with actual results.
- Keep the bridge annotations in HTML. Run node scripts/art.mjs when changing artwork, npm run brand for the logo and node scripts/diagrams.mjs for the handoff boards. Keep the phone crop centered on the deck.
- Preserve /capabilities/?service= and /contact/?service= links and the #phase-0 through #phase-4 fragments. Check history, first invalid focus, optional fields, edit and copy.
- Read MOTION_DESIGN.md and keep the native view timelines reversible. Run python scripts/states.py deliverables/motion after building. Preserve deliverables/v2 as the previous review. Capture current work in deliverables/after, deliverables/mobile and deliverables/interactions. Preserve deliverables/before as the V1 record.
- Production follows main on Vercel. Push only when publication is intended. Run python scripts/verify.py after a production release.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
