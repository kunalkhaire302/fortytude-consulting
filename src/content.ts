export const links = [
  ["/capabilities/", "Capabilities"],
  ["/agent-harnesses/", "Agent Harnesses"],
  ["/approach/", "Approach"],
  ["/contact/", "Contact"],
] as const;

export const services = [
  {
    title: "Agent harness engineering",
    intro: "Give an AI model the tools, context and limits it needs to complete a task.",
    example: "A support assistant checks an order, drafts a reply and flags exceptions for review.",
    problem: "A promising chat prototype has no reliable way to act on business data.",
    build:
      "A controlled runtime connects approved tools to the model. It tracks task state and checks each proposed action against policy.",
    audience: "Support teams and AI product owners",
    systems: "Help desk, order API and approval queue",
  },
  {
    title: "Custom software development",
    intro: "Build software around the way your team actually works.",
    example: "A job planner assigns technicians based on availability, location and qualifications.",
    problem:
      "A spreadsheet can track individual jobs, but concurrent edits make it hard to coordinate schedules.",
    build:
      "A shared scheduling system with role-based views, conflict detection and a history of changes keeps dispatch and field teams in sync.",
    audience: "Operations leads and service businesses",
    systems: "Staff directory, calendar and invoicing",
  },
  {
    title: "AI integrations",
    intro: "Bring model capabilities into a product your team already uses.",
    example: "A search feature finds the relevant policy and links each answer to its source.",
    problem:
      "People switch between an internal portal and several document stores to answer one question.",
    build:
      "A permission-aware retrieval service can supply relevant passages to a model and display cited answers inside the existing portal.",
    audience: "Product teams and knowledge managers",
    systems: "Identity provider, document index and model API",
  },
  {
    title: "Web and mobile applications",
    intro: "Design and build interfaces that work across desks, devices and field conditions.",
    example: "An inspection app saves notes offline and syncs them when a connection returns.",
    problem: "Field staff lose work in low coverage areas and retype paper records later.",
    build:
      "A mobile inspection flow with local drafts and an explicit sync status can feed a browser-based review queue.",
    audience: "Field teams and product leaders",
    systems: "Shared accounts, file storage and reporting",
  },
  {
    title: "Backend systems and APIs",
    intro: "Connect products and data through dependable services.",
    example: "A stock service keeps product availability consistent across two storefronts.",
    problem: "Two applications update inventory independently and occasionally sell the same item.",
    build:
      "A reservation API can enforce a single stock rule, reject duplicate requests and publish confirmed changes to both stores.",
    audience: "Engineering teams managing multiple products",
    systems: "Inventory database, event queue and commerce APIs",
  },
  {
    title: "Workflow automation",
    intro: "Coordinate repeatable steps and hand unusual cases to the right person.",
    example: "An invoice workflow matches purchase orders and flags missing references.",
    problem: "Staff copy details from attachments into finance software and chase incomplete requests.",
    build:
      "An intake flow can extract fields, apply matching rules and route exceptions to a reviewer with the original documents attached.",
    audience: "Finance and administrative teams",
    systems: "Shared inbox, purchase ledger and review queue",
  },
];
export const stages = [
  [
    "Objective",
    "Read the request",
    "Goal · Prepare a reply about order 482.",
    "The task is to prepare a reply. A person will decide whether to send a replacement.",
    "The intake service attaches a verified order ID and limits this run to draft mode.",
  ],
  [
    "Task plan",
    "Identify the missing fact",
    "Plan · Look up order 482 with the carrier.",
    "The model identifies what it needs to know before suggesting a response. Guessing could lead to a second shipment.",
    "The model proposes a shipment lookup. The harness accepts only a supported operation.",
  ],
  [
    "Tools",
    "Check the shipment",
    "Carrier lookup → In transit, delivery expected tomorrow.",
    "The harness uses a read-only connection to look up the order. The carrier expects delivery tomorrow.",
    "A scoped API request returns the current status and expected date. A failed lookup would go to a person.",
  ],
  [
    "Memory",
    "Keep the facts together",
    "Saved for this ticket · Order 482, replacement requested, delivery due tomorrow.",
    "The harness keeps the customer’s question alongside the lookup result so the draft stays on topic.",
    "Task state is keyed to this ticket. Only the fields needed for the next step enter the model context.",
  ],
  [
    "Permissions",
    "Apply the replacement policy",
    "Draft allowed · Replacement requires approval",
    "The model can suggest a response. Only an authorized team member can issue a replacement.",
    "A policy check outside the model blocks fulfillment writes even if the model requests one.",
  ],
  [
    "Execution",
    "Prepare a draft",
    "“Your parcel is delayed. The carrier expects it tomorrow. I’ve flagged your replacement request for review.”",
    "The harness places the proposed reply in the support workspace. The customer has received nothing yet.",
    "The ticket adapter creates a draft using a unique request key so a retry cannot create a second draft.",
  ],
  [
    "Review",
    "Ready for human review",
    "Verified · Human approval required",
    "The shipment details match the carrier record. A support specialist can now edit the reply and decide on the replacement.",
    "Checks compare the draft with the retrieved fields and flag unsupported promises. A named reviewer owns the send action.",
  ],
];
export const layers = [
  [
    "AI model",
    "Interprets a request and proposes a next step. By itself, it can write a plausible reply without knowing what happened to an order.",
    "Constrain proposed operations to a typed schema. Reject unknown tools and malformed arguments before dispatch.",
  ],
  [
    "Tools",
    "Give the system a way to read information or make an approved change, such as checking a delivery date.",
    "Use narrowly scoped adapters. Validate inputs and handle timeouts separately from empty results.",
  ],
  [
    "Memory",
    "Keeps relevant facts together across steps, so an order lookup stays attached to the right conversation.",
    "Partition state by tenant and task. Set a retention window and remove unnecessary personal fields.",
  ],
  [
    "Rules",
    "Define what the system may do and when a person has to approve a decision.",
    "Enforce authorization outside the model on every call. Require recorded approval for sensitive writes.",
  ],
  [
    "Orchestration",
    "Coordinates the order of work and decides whether to try again, stop or ask for help.",
    "Bound retries and run time. Use idempotency keys for writes and store checkpoints for resumable tasks.",
  ],
  [
    "Verification",
    "Checks results against source records. If the evidence is incomplete, a person can review it before anything is sent.",
    "Compare output to source fields and policy constraints. Log failures with a trace ID and route uncertain cases to a review queue.",
  ],
];
export const phases = [
  [
    "Discover",
    "Define the problem and what a useful result would look like.",
    "Walk through a real task, including the exceptions.",
    "Map the workflow, constraints and acceptance criteria.",
    "A brief with agreed scope and open questions.",
  ],
  [
    "Architect",
    "Choose boundaries, data flows and points of human control.",
    "Identify existing systems, data owners and access limits.",
    "Compare options for integration, failure handling and cost.",
    "A system diagram and a record of trade-offs.",
  ],
  [
    "Build",
    "Deliver a small working path and expand it with feedback.",
    "Try the first version with representative examples.",
    "Connect the interface and services in reviewable increments.",
    "A working slice with automated checks.",
  ],
  [
    "Validate",
    "Test common cases, unexpected inputs and failure recovery.",
    "Review results against the acceptance criteria.",
    "Test permissions, accessibility, reliability and rollback.",
    "A release decision with known risks recorded.",
  ],
  [
    "Evolve",
    "Release carefully and use real feedback to prioritize changes.",
    "Nominate owners and share issues from day-to-day use.",
    "Stage deployment, monitor errors and document recovery.",
    "An operating guide and a prioritized improvement list.",
  ],
];
export const examples = [
  [
    "Document processing",
    "An intake service extracts invoice details, compares totals with a purchase order and flags discrepancies before posting.",
  ],
  [
    "Customer support",
    "A draft response cites the latest delivery update. A specialist approves any replacement.",
  ],
  [
    "Internal knowledge",
    "A search assistant retrieves policies the employee can access and links to the original passages.",
  ],
  [
    "Business workflows",
    "An onboarding request starts a checklist. Account creation waits for the manager’s approval.",
  ],
];
