# Fortytude Consulting • design record

## Before implementation

The hardest part of this brief is making a technical distinction credible in the absence of published customer evidence. Give a prospective buyer a working mental model and an example they can inspect. The primary task is deciding whether to discuss a project. Secondary tasks include learning how a harness constrains a model, assessing integration options and understanding how a project could run.

### Hypotheses and journey map

These are planning personas based on the assignment. No interviews or observations are implied.

|Visitor and pressure|First question|Exploration and likely obstacle|Decision and handoff|
|---|---|---|---|
|Founder or operations lead with a support backlog|Can this help my team?|Home → compare model and system → run a single support request. Confusion over “harness” calls for a concrete draft with a human checkpoint.|Inspect other example workflows → discuss an automation project.|
|CTO or engineer evaluating control over an AI integration|What can it actually access?|Agent Harnesses → browse layers and open technical detail. Hidden permissions would undermine trust.|Review validation on Approach → choose a service and open a scoped inquiry.|
|Product owner replacing a manual process|Do you also build conventional software?|Capabilities → select custom software or APIs. AI messaging could otherwise obscure this route.|Inspect phases and client responsibilities → describe constraints in Contact.|

### Sitemap and flows

```mermaid
flowchart TD
 H[Home] --> C[Capabilities]
 H --> A[Agent Harnesses]
 H --> P[Approach]
 H --> Q[Contact]
 C --> S[Select service] --> Q
 H --> D[Support simulation] --> A
 A --> L[Layers and technical detail] --> P
 P --> Q
 Q --> V{Valid fields?}
 V -->|No| E[Edit in place] --> Q
 V -->|Yes| F[Local demo summary]
```

All five destinations are available throughout. The mark leads home. Contact and the primary action lead to the same short form. No blog, account, pricing estimator or fabricated portfolio dilutes the choice.

### Direction review

|Direction|Usability|Differentiation|Brand fit|Feasibility|
|---|---|---|---|---|
|Engineering manual with exploded assembly|Layer names connect a concrete object to plain language|Strong silhouette with a bespoke part and matching mark|Makes dependencies and control visible|Pre-render once, animate HTML and SVG on top|
|Typeset field notes with margin commentary|Excellent for sustained reading, slower to scan on phones|Strong editorial voice|Emphasizes consultation more than execution|Low runtime cost, high copy burden|
|Live orchestration console on dark canvas|Strong for engineers, unfamiliar to buyers|Risk of resembling a software dashboard|Emphasizes state, obscures the people involved|Dense touch controls and motion need extensive fallback work|

Choose the manual. An exploded stack can be read at rest and gives the simulator a visual vocabulary. A literal brain suggests cognition alone. A network knot loses clarity at favicon scale. Use an F made of parallel cuts and a braced stem, equally legible in silhouette and stamped on the model. Use near-white paper, near-black ink, muted engineering lines and selective yellow-green for action and the active layer. Pair a close-set grotesk with a quiet monospace. Reuse rules, ports, indexed steps and paths. Set a twelve-column desktop grid with about 6% outer margins, four mobile columns, 4px spacing unit, 44px control targets, fast feedback and a reduced-motion path.

### Preliminary layouts

```text
DESKTOP                                         MOBILE
F Fortytude     links          consultation      F Fortytude     Menu
------------------------------------------------ -------------------
Discipline        /   Layer callouts             Discipline
Large headline    /   Exploded stack             Headline
Supporting text   /   and circuit paths          Copy and actions
Actions           /                              Assembly and labels
Scroll cue                     figure controls   Figure controls
------------------------------------------------ -------------------
Model vs system       comparison                 Comparison
Dark simulator        stage detail + controls    Steps / detail / play
Use cases             potential outcomes         Outcomes
Service index         selected example           Inline service detail
Process line          five stages                Vertical sequence
Closing invitation    CTA                        Invitation
Footer                links                      Footer

Interior     title + short brief → diagram or index → detail → contact
Contact      introduction | form → inline errors or local preview
Mobile       introduction then single-column fields with optional details
```

### Implementation sequence

1. Establish the symbol, local font licenses, illustrated assembly and tokens.
2. Build static, pre-rendered routes with shared navigation and a compact footer. Keep interactive state local.
3. Add the guided support example, architecture explorer, services and consultation demo. Use native form controls and links, with buttons for state.
4. Check the actual build at nine widths, exercise flows and keyboard controls, review images, measure Lighthouse and repeat after fixes.
5. Package the brand, diagrams, screens and walkthrough. Verify anonymous access to any published build and repository. No production mail until an endpoint and recipient are supplied.
