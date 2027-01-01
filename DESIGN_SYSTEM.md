# Fortytude design system

![Fortytude on paper](deliverables/branding/on-light.svg)

## Mark and image direction

Two cut shapes form an F on a 42-unit square. The 10-unit beams retain a four-unit opening. The symbol sits at 93% in the lockup to balance the first line of lettering. The second line uses wider tracking. Allow at least one beam thickness of empty space. Use the full lockup from 136 CSS pixels and the standalone symbol for smaller spaces. The favicon has an inset mark on leaf. Avoid outlines and distortion.

[Primary](deliverables/branding/primary.svg) · [Reverse](deliverables/branding/reverse.svg) · [Monochrome](deliverables/branding/monochrome.svg) · [All SVG and PNG variants](deliverables/branding/)

The horizontal beams recur in the deck and the footer drawing. A rust line indicates travel. Keep text and controls in the document so they work independently of the art. The engraved landscape and hands were created with image generation for this project. The [original files](deliverables/artwork/) feed responsive WebP exports and the social image. The illustrated hands are decorative.

## Palette and contrast

Ratios below use WCAG relative luminance for the solid sRGB pairs, rounded to two decimals. Check overlays and state combinations separately.

|Token|Color|Role|Contrast|
|---|---|---|---|
|Paper|#F8F6EF|Main background|13.33 to 1 with ink|
|Ink|#182E25|Display type and active text|13.33 to 1 on paper|
|Body|#434E46|Reading text|8.04 to 1 on paper|
|Pine|#203F34|Simulator and actions|10.66 to 1 with paper|
|Leaf|#CDDDAC|Selected stage, evidence and playback|7.98 to 1 on pine|
|Sage|#E5E9DD|Drawing surface|Use ink text|
|Russet|#A63E20|Annotations and evidence|5.83 to 1 on paper|
|Focus|#974027|Light surface outline|6.31 to 1 on paper|
|Rule|#C8CDC0|Nonessential dividers|Never carry state alone|

## Type and spacing

- Geist Variable sets the functional text. Headings use weight 500 with tighter tracking. Body copy runs at 16–19px with 1.55 line height and a typical maximum measure of 62ch.
- Newsreader Variable italic at 425 carries a short phrase or a customer quotation. Its looser letter shapes separate emphasis from the surrounding sans. Use sparingly.
- IBM Plex Mono 500 marks operational details such as a phase or progress count. Leave long descriptions in Geist.
- The opening scales to 151px with an inset italic second line, interior titles from 54 to 98px and section titles from 38 to 72px. Smaller breakpoints reset the ranges and let headings wrap. Font files are served locally. The three OFL licenses are in [branding](deliverables/branding/).
- The content width caps at 1440px. Desktop gutters scale between 22 and 112px. Chapter space scales between 60 and 128px. The header reduces to 64px on scroll. The document reserves anchor clearance.
- At 960px and below use the mobile menu. At phone widths the panorama crops around its center and the stage rail turns horizontal. Keep the customer, controls and evidence in that reading order. The desktop architecture follows a three-row path. At 760px and below, a native selector shows the current step with its neighbors. A separate plain-text explanation remains available.

## State and motion

The CSS in [site.css](src/app/site.css), [sections.css](src/app/sections.css) and [motion.css](src/app/motion.css) is the source of truth. Use 160ms for hover and press feedback, 300ms for component changes and 580ms for an entrance or change of progress. The route follows native scroll progress and reverses on the way back. The user controls the 6.5-second stage cadence. Hide the document or leave the view to stop playback. Navigation remains native, with a short entrance on key page elements. Reduced motion removes interpolation and smooth scrolling. All results remain available at rest.

Use native links for destinations, buttons for actions, radio groups for mutually exclusive stages, and details for expanded text. Show selected state through a combination of text, position, outline, icon or color. Primary controls are at least 44px high. The narrow stage rail distributes seven choices across the available width. Provide associated labels, visible focus, first-error recovery and a polite announcement for changing evidence. Check every new state at 320px and with the keyboard before shipping.

## Final composition

Use an 8px spacing unit, a 60/36 opening grid with 4% separation and a 0.49em optical inset on the second line. The headline uses 0.94 line height and −0.079em tracking. Two columns collapse at 760px. Primary actions have 5px corners, the header action 2px. Reserve circles for stage controls and bridge markers. Field controls are at least 48px tall. Use 1px surface rules, 2px paths and 18–24px icons inside larger targets. The line color is #AB4022. The 300ms page entrance uses the existing easing curve. See [motion details](MOTION_DESIGN.md).
