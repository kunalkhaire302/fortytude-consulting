# Motion storyboard · Intelligence, engineered.

Prepared against b5c0c03 before changing the application. The rust line represents one order moving from a question to an authorized decision. All text, targets and evidence are available independently of motion.

|Scene and purpose|Trigger and range|Starting state → end state|Small screen and reduced motion|
|---|---|---|---|
|Opening spread|Load, 580ms|Second line settles from below. The headline and actions stay usable.|Shorter movement. Static when reduced.|
|Crossing into the explanation|Native scroll as the landscape crosses the viewport|A route grows across the deck, then descends from the middle stop to the order below. A paper mask softens the edge.|Center crop and the same three live stops. Full path at rest.|
|What the model lacks|Diagram entry through mid viewport|Separate branches resolve into a trace through tools, memory, permissions and verification. A numbered order moves into the studio.|A single vertical track replaces the wide branches. All facts stay visible.|
|Parcel desk|Manual or 6.5s autoplay steps|The selected operation passes data to a destination. A 580ms connector traces the handoff while the record changes. Review keeps the draft.|Same stage state. Static arrow and facts when reduced.|
|Service selection|Selection, 300–580ms|The work sample opens from a narrow mask, then its example settles.|Native picker. No masking in reduced mode.|
|Engagement|Rows enter the viewport, then phase choice|A continuous rail joins project phases. The planner moves the second job and extends the travel window.|Shorter rail and direct jumps. Static result on reduced motion.|
|Closing|Footer entry|The route resolves across the drawn viaduct next to the consultation action.|No pinning. Complete illustration when reduced.|
|Navigation|Document change, 300ms|Keep the header stable while the new page settles. Menu uses a short disclosure movement.|Native links and instant fallback.|

Use native CSS view timelines for proportional movement and ordinary CSS for component feedback. This avoids a second scroll controller and keeps browser history, touch, resize and anchor scrolling intact. Unsupported browsers show the complete static composition. No continuous decorative loops.

## Final timing and review

The deck and envelope advance over 20–56% of the landscape’s passage across the viewport. The branch descends during 38–66%. Its next segment runs over 12–50% of the comparison. At the order summary the distribution line draws during 15–43% and the labels settle over 12–42%. The process rail uses 12–50% of its viewport passage. The footer finishes by 90% of its **entry**, since the bottom of the document limits further travel. A note temporarily hides the envelope to protect readability.

CSS view timelines use the browser’s native scroll position. They recalculate on layout changes and require no JS initialization or refresh. Component animations run on the changed element. The simulator clears its timeout and visibility listener on step changes and unmount. A 300ms CSS entrance on main leaves the header stable. Direct targets bypass that movement. During testing Chrome aborted a native view transition during playback navigation, so document changes use the incoming page alone. The static page remains available without those APIs. [Review frames](deliverables/motion/) show the desktop and phone sequences.


The final text movement keeps opacity at 1 throughout. A normal-motion Lighthouse run caught low contrast in the first frame that reduced-motion checks had missed. Only the illustrative envelope changes opacity as it enters and leaves its path.
