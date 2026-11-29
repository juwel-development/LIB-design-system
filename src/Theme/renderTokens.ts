import { dark, light, type PaletteTokens } from './Palette';

const GENERATED_HEADER = `/* GENERATED from src/Theme/Palette.ts by \`npm run build:tokens\` - do not edit by hand.
 *
 * The raw values live in :root and .dark; the @theme inline block maps each one onto a Tailwind
 * colour so utilities resolve through the variable rather than baking a hex in. Declaring the
 * values inside @theme directly would freeze them at build time and the .dark overrides would
 * never reach the utilities. */`;

const GENERATED_LIGHT_HEADER = `/* GENERATED from src/Theme/Palette.ts by \`npm run build:tokens\` - do not edit by hand.
 *
 * The light-only variant (issue #62): the light values live in :root and the @theme inline block
 * maps each onto a Tailwind colour. It carries no dark rule, so a light-only consumer imports it
 * instead of tokens.css and bundles no second theme it cannot remove. */`;

const GENERATED_DARK_HEADER = `/* GENERATED from src/Theme/Palette.ts by \`npm run build:tokens\` - do not edit by hand.
 *
 * The dark-only variant (issue #62): the dark values live in :root, ungated, and the @theme inline
 * block maps each onto a Tailwind colour. A dark-only consumer imports it instead of tokens.css; it
 * is the only theme, so no class toggle or variant is needed to select it. */`;

/* The library performs exactly one motion - a colour transition - so its motion contract is this
   single token. 150ms matches Tailwind's default, so it changes nothing visually; its job is to
   have a name a consumer theme and the reduced-motion query can reach.
   See docs/adr/0001-motion-token-contract.md. */
const MOTION = `:root {
  --motion-duration-color: 150ms;
}

/* Honour prefers-reduced-motion for the one motion the library performs, by re-pointing the token
   to 0ms. Deliberately no blanket transition reset - only what the library performs is zeroed. */
@media (prefers-reduced-motion: reduce) {
  :root {
    --motion-duration-color: 0ms;
  }
}`;

/* The ring's width and offset are not colours: like motion they live in :root only, never in
   @theme inline, so a consumer can re-point them. Constraint: both > 0 - a zero width is no
   indicator, a zero offset drops the ring onto the fill where the 3:1-against-surface rule fails.
   See docs/adr/0002-focus-ring-token-contract.md. */
const FOCUS_RING = `:root {
  --focus-ring-width: 3px;
  --focus-ring-offset: 2px;
}`;

/* Radius is not a colour: like motion and the focus-ring dimensions it lives in :root only, never
   in @theme inline. Two roles, not a scale: --radius-control is the corner every control reads
   (0.5rem, exactly what rounded-lg resolved to), --radius-dialog the corner both Dialog extents
   share (0.375rem - the control's corner makes the larger surface overly round); docs/adr/0003. */
const RADIUS = `:root {
  --radius-control: 0.5rem;
  --radius-dialog: 0.375rem;
}`;

/* The control's minimum width is not a colour: like radius it lives in :root only, never in
   @theme inline, so a consumer theme can re-point it. One token names the floor primary and
   secondary share; 10.5rem is exactly what min-w-42 resolved to, so nothing changes visually while
   it keeps tracking the root font size. ghost owns a distinct zero - an intentional role, not this
   token set to 0 - so it keeps its literal min-w-0 and does not read this. */
const CONTROL_MIN_WIDTH = `:root {
  --control-min-width: 10.5rem;
}`;

/* The shell's standing slot claims a width, and that is what this names: how much of the bar the
   slot takes, never how wide any drawing is - a slot role, so Brandmark keeps setting no dimension of
   its own (.out-of-scope/brandmark-size-vocabulary.md). Not a colour and no Tailwind namespace, so it
   sits in :root beside the control minimum width. 7.5rem is the one attested value, measured in #81. */
const STANDING_MIN_WIDTH = `:root {
  --standing-min-width: 7.5rem;
}`;

/* The library's underline is not a colour: like the focus-ring dimensions it lives in :root only,
   never @theme inline. Not prose's alone - every Link treatment that draws a line draws it from these.
   Constraint: --underline-thickness-hover > --underline-thickness (the thicken on hover is the only
   cue telling a prose link apart, never hue) and both > 0. The pair names a rest state and a thickened
   one, so only prose - whose line is always on screen - reads the -hover token; a line that merely
   appears on hover takes --underline-thickness. Either way the change is instant, decoration being off
   the transition allowlist. See docs/adr/0006-link-treatment-contract.md. */
const UNDERLINE = `:root {
  --underline-offset: 0.18em;
  --underline-thickness: 1px;
  --underline-thickness-hover: 2px;
}`;

/* Typography is not a colour and, unlike the blocks above, not :root-only: Tailwind 4's --font-*,
   --text-*, --leading-* and --tracking-* are theme namespaces, so its own @theme block generates the
   font-primary/text-display/leading-body/tracking-label utilities a sealed recipe reaches. No
   Tailwind built-in is re-pointed; only new role names. See docs/adr/0004-typography-token-contract.md. */
const TYPOGRAPHY = `@theme {
  /* Both faces default to inherit, so the library ships no @font-face and no face and a one-face
     consumer renders as today. --font-primary is the default face of headings, body and controls
     (the three roles below, #120), --font-secondary the face of labels; a component sets
     font-variant-numeric: tabular-nums only on an effective body face carrying tnum and
     font-variant-caps: small-caps only on a --font-secondary carrying smcp - both fail silently otherwise. */
  --font-primary: inherit;
  --font-secondary: inherit;

  /* Visual emphasis for body copy and annotations (#135), independent of family and size. */
  --font-weight-strong: 700;

  /* Type roles, not a scale: one role per job, so a component asks for what its text is, never a rung.
     display > title > subtitle are the three heading steps H1-H3 bind to; H4-H6 share body and split
     by weight, so there is no fourth role. display is the hero and must out-scale every subpage head. */
  /* At 1280, 1440 and 1920 CSS px (16px root), size(w / 2) / size(w) must be >= 0.75.
     At 200% zoom the viewport halves, so physical growth is 2 * that ratio: at least 1.5x.
     The rem terms preserve growth; at 1280px these sizes stay within 2px of the old vw clamps. */
  --text-display: clamp(3rem, 3rem + 3.125vw, 6rem);
  --leading-display: 1.05;
  --text-title: clamp(2.25rem, 2.25rem + 2.25vw, 4.25rem);
  --leading-title: 1.1;
  --text-subtitle: clamp(1.5rem, 1.5rem + 1vw, 2.25rem);
  --leading-subtitle: 1.2;

  /* The reading block's opening paragraph (Prose #21): sized above body and below subtitle, led
     tighter than body's 1.6 but not as tight as a heading's 1.2 - it is running text, not a head, so
     it keeps running-text leading. A role, not a rung: one lede per block, nothing to choose. Reusing
     subtitle was rejected in ADR 0004 - it welds the lede's size to H3's and its leading to a head's. */
  --text-lede: 1.25rem;  /* 20px */
  --leading-lede: 1.4;

  /* Whole correspondence blocks, independently of opening ledes (Prose #128). */
  --text-letter: 1.25rem;
  --leading-letter: 1.8;
  --text-body: 1.0625rem;  /* 17px, floored at 16px: below it iOS Safari zooms the viewport when a control set at this role takes focus (#92) */
  --leading-body: 1.6;
  --text-small: 0.9375rem;  /* 15px floor: below it tabular figures stop comparing column to column */
  --text-label: 0.8125rem;  /* 13px floor: below it the tracking reads as damage, not a device */

  /* The label role's leading, declared standalone and deliberately not paired into text-label's
     utility: pairing would move every existing label site's line box at once, silently. A component
     whose own height is measured against its labels reads leading-label explicitly (Header #81). 1.5
     is the line height SC 1.4.12 expects text to survive, so a user stylesheet applying it moves nothing. */
  --leading-label: 1.5;

  /* The Dialog title role: the top heading of an independent transitory task, deliberately outside
     the page heading ladder (docs/adr/0005). Ships subtitle's values while staying an independent
     role, so a consumer re-points Dialog titles without moving every H3 (docs/adr/0004, Amendments). */
  --text-dialog-title: clamp(1.5rem, 1.5rem + 1vw, 2.25rem);
  --leading-dialog-title: 1.2;

  /* Two quantities on one property that must not collapse: --tracking-label is a fixed letter-spaced
     style, --tracking-optical a correction that varies with size. The names say which is which, so the
     distinction survives without the ADR in hand. Scope: the title role and above - H1, H2 and the page
     head's h1 - and never below it, where the correction would read as damage. See the ADR. */
  --tracking-label: 0.14em;
  --tracking-optical: -0.02em;
}`;

/* Three family roles that depart from the primary face on demand (#120): heading for every heading,
   body for reading matter, control for the box a viewer operates. Utilities rather than @theme
   variables, because the fallback has to resolve on the element reading it: a value at :root would
   substitute var(--font-primary) there, so a theme re-pointing primary on a wrapper would move its
   paragraphs and strand its headings. Read this way, a theme re-points a role or primary at any scope
   and the text underneath follows. No value is declared for the three, so the fallback stays live. */
const FAMILY_ROLES = `@utility font-heading {
  font-family: var(--font-heading, var(--font-primary));
}

@utility font-letter {
  font-family: var(--font-letter, var(--font-primary));
}
@utility font-body {
  font-family: var(--font-body, var(--font-primary));
}

@utility font-control {
  font-family: var(--font-control, var(--font-primary));
}`;

/* The reading measures are in ch so the character count holds when the body size moves under them:
   --measure-display narrower because bigger type wants fewer characters per line, --measure-wide a
   little past the reading column for the page-head standfirst (PageHead #18). --measure-action is
   the action column, in rem (docs/adr/0008, Amendments, #97); 20rem clears --control-min-width. */
const MEASURE = `:root {
  --measure: 66ch;
  --measure-letter: 60ch;
  --measure-display: 36ch;
  --measure-wide: 72ch;
  --measure-action: 20rem;
}`;

/* The table's column width roles (#115) are not colours: like the measures they live in :root only,
   so a brand re-points one and every table allocating by that role moves. Four column jobs the
   consumer attests - name, fact, figure, action - and no size ladder (docs/adr/0008, Amendments);
   action holds --control-min-width plus the comfortable insets. Constraint: positive lengths. */
const TABLE_COLUMN = `:root {
  --table-column-name: 12rem;
  --table-column-fact: 9rem;
  --table-column-figure: 8rem;
  --table-column-action: 12.5rem;
}`;

/* Three spacing roles, not a ladder: --space-stack is the sibling gap in a stack, --space-region the air
   around a region of a page - a form's region groups and the shell's bars, above and below the header and
   the footer and between the header's nav items (#14/#15) - and --space-band the vertical air inside a page
   section (#9). All three in em so they track the type ramp, not a fixed length. Three names a reader could
   line up stack < region < band is exactly where "roles, not rungs" is tested - and it holds: each is bound
   to one job with nothing to choose between, not to a step on a ramp a component picks from. A numbered
   scale (--space-1..4) was rejected for that reason - ADR 0003/0004. em has no Tailwind namespace, so like
   --measure these sit in :root. The gutter is a spacing role too but not a --space-* one and not in em -
   see GUTTER below. */
const SPACING = `:root {
  --space-stack: 0.5em;
  --space-region: 1.5em;
  --space-band: 4em;
}`;

/* Collection item padding is air inside each freely composed item (#103), distinct from a sibling
   gap or a page band. One em above and below keeps it tied to inherited type without imposing a
   type role on the content. A separate role lets a brand tune this air without moving other groups. */
const COLLECTION_SPACING = `:root {
  --space-collection-item: 1em;
}`;

/* DefinitionList's spacing and minimum roles (#123): item air per density, in rem like Table's cell padding since
   the members set their own type roles, and the two columns' minimum readable widths, in rem like
   --control-min-width since a column is counted against the root. Theme-overridable; the item air
   accepts any nonnegative length, a minimum any nonnegative length a `calc()` can read. */
const DEFINITION_SPACING = `:root {
  --space-definition-item: 1.5rem;
  --space-definition-item-compact: 0.5rem;
  --space-definition-column: 3rem;
  --definition-term-min-width: 9rem;
  --definition-description-min-width: 10rem;
}

/* Register the fit value in every token entry point so descriptions inherit a computed fit length. */
@property --definition-shortfall {
  syntax: "<length>";
  inherits: true;
  initial-value: 1px;
}`;

// Resolve the fill row's width shortfall before its columns query the horizontal state.
const COLUMN_LAYOUT_FIT = `@property --column-layout-shortfall {
  syntax: "<length>";
  inherits: false;
  initial-value: 1px;
}`;

/* Callout's leading mark and separation from its content (#131). The mark stays visible at a
   positive CSS length; its inset accepts a nonnegative CSS length and follows inherited type. */
const CALLOUT_MARK = `:root {
  --callout-mark-width: 0.25rem;
  --space-callout-inset: 1em;
}`;

/* Box's inner padding (#117): one role on all four sides, distinct from a sibling gap, a region's
   air or a page band, so a brand tunes every Box at once and no Box gains a padding prop (ADR 0008,
   the token-role test). In em like --space-collection-item, so it tracks the inherited type.
   Constraint: a nonnegative CSS length. */
const BOX_INSET = `:root {
  --space-box-inset: 1em;
}`;

/* Screen's compact console treatment (#158, ADR 0008): one value per enclosure position, so a
   theme tunes it without retuning the generic region, box-inset and stack roles descendants read.
   In em like those roles. Constraint: nonnegative; Screen and Pane floor them at the focus ring's
   room. */
const CONSOLE_SPACING = `:root {
  --space-screen-region-compact: 0.5em;
  --space-pane-inset-compact: 0.5em;
  --space-pane-slot-compact: 0.25em;
}`;

/* Table cell insets (#115): one inline/block pair per density, in :root so a brand tunes both
   treatments without Table gaining a measurement prop. comfortable is exactly what px-4 / py-2
   resolved to, so the default moves nothing; compact halves both. In rem: cell type is fixed at the
   small and label roles. Constraint: nonnegative, each compact inset no larger than its comfortable. */
const TABLE_CELL_INSET = `:root {
  --table-cell-inset-inline: 1rem;
  --table-cell-inset-block: 0.5rem;
  --table-cell-inset-inline-compact: 0.5rem;
  --table-cell-inset-block-compact: 0.25rem;
}`;

/* The gutter is the horizontal inset holding content off the viewport edge (#9), and the one spacing role
   measured against the screen rather than the type: it answers to how much room there is, not how large
   the words are, so it is in rem/vw and never em. A clamp() lets it grow with the viewport with no
   breakpoint, the device --text-display already uses. Not a --space-* role and no Tailwind namespace, so
   it sits in :root beside the space roles, read as px-[var(--gutter)]. */
const GUTTER = `:root {
  --gutter: clamp(1.5rem, 5vw, 4rem);
}`;

/* The fold is the least height a first screen takes (CONTEXT.md): measured against the screen not the
   type, so in vh/rem and never em, in :root beside the gutter with no Tailwind namespace, read as
   min-h-[var(--fold-height)]. Constraint: the vh component is < 100vh - a fold that exactly fills the
   screen guarantees top-heaviness, so the next section's hairline must sit just inside it, and the
   floor is enforced against the library's own value (ADR 0004), never a consumer's. */
const FOLD = `:root {
  --fold-height: min(70vh, 40rem);
}`;

/* The least height a whole screen takes (CONTEXT.md: Cover) - measured against the screen like the
   fold, in :root beside it with no Tailwind namespace, read as min-h-[var(--cover-height)]. In svh so
   a mobile browser's collapsing chrome never hides a foot pinned to the bottom edge. A floor and
   never a ceiling, so overflowing content grows the frame; enforced per ADR 0004. */
const COVER = `:root {
  --cover-height: 100svh;
}`;

/* Four aspect roles in a @theme block like typography: --aspect-* is a Tailwind 4 namespace, so it
   generates the aspect-portrait utilities Figure reaches rather than a :root value. Named shapes, not
   a ladder - ADR 0003/0004 rejected a radius and spacing scale (see SPACING) because a scale lets a
   component pick a rung with no rule saying which; four shapes with distinct jobs and no ordering do not. */
const ASPECT = `@theme {
  --aspect-portrait:  4 / 5;
  --aspect-square:    1 / 1;
  --aspect-landscape: 3 / 2;
  --aspect-wide:     16 / 9;
}`;

/* The checklist tick's two dimensions are not colours: like the underline and focus-ring dimensions
   they live in :root only, never @theme inline, so a brand can re-point them. They are named rather
   than recipe literals because of ADR 0004's test - whether the library sets the property. The tick is
   drawn as a `::before` pseudo-element, the strongest possible case of an element a consumer cannot
   reach: no `className` gets near it, so a value overriding it would have to fight a utility class on
   an element that is not in the tree at all, and the value therefore needs a name. With `rule` that is
   three names a brand re-points to get a different marker, and no member of Checklist gains a prop. */
const TICK = `:root {
  --tick-length: 0.9rem;
  --tick-thickness: 1px;
}`;

/* Step geometry is independently themeable: positive marker size and line thicknesses,
   nonnegative insets. The marker size must fit the consumer's font and ordinal count. */
const STEPPER = `:root {
  --step-marker-size: 2em;
  --step-inset-inline: 1em;
  --step-inset-block: 0.5em;
  --step-connector-thickness: 1px;
  --step-selection-thickness: 2px;
}`;

/* Tab label insets separate adjacent controls and give the label vertical breathing room.
   These are two axis-specific jobs, not a selectable scale; stack/region/band describe other jobs.
   Like those spacing roles, em tracks the label type. Non-negative values preserve the hit area. */
const TAB_INSETS = `:root {
  --tab-inset-inline: 1em;
  --tab-inset-block: 0.5em;
}`;

/* Not a colour: like the tick, the thickness lives in :root only, never @theme inline, so a brand
   can re-point the marker's weight. Not an --underline-* token - those name an anchor's line
   (docs/adr/0006); this names the persistent mark under the active tab, drawn in `foreground`,
   no new role. Constraint: > 0 - the line is the one persistent selection cue, zero erases it. */
const TAB_MARKER = `:root {
  --tab-marker-thickness: 2px;
}`;

/* Not a colour: like the tab marker it lives in :root only, so a brand re-points the weight of the
   mark along a selected row's leading edge (#113) without Table gaining a prop. Not the tab marker's
   token: that is a line under a tab, a different position (docs/adr/0008). Constraint: > 0 - zero
   erases the one persistent selection cue. */
const TABLE_SELECTION_MARKER = `:root {
  --table-selection-marker-thickness: 2px;
}`;

/* The slider's two dimensions are not colours: like the tick they live in :root only, never @theme
   inline. Named because both are drawn on vendor pseudo-elements (::-webkit-slider-thumb and kin)
   no consumer selector can reach - ADR 0004's test. The control takes its height from the thumb, so
   1.5rem keeps the pointer target at WCAG 2.5.8's 24px minimum; a brand re-pointing it lower gives
   that up knowingly. Constraint: thumb > track, or the thumb vanishes into the line it rides. */
const SLIDER = `:root {
  --slider-track-thickness: 0.25rem;
  --slider-thumb-size: 1.5rem;
}`;

/* Switch geometry is independent of choice markers: its track holds two thumb positions.
   Both lengths must be positive; track width derives from the thumb so positions stay distinct. */
const SWITCH = `:root {
  --switch-thumb-size: 1rem;
  --switch-track-inset: 0.125rem;
}`;

/* Text columns and image tiles have independent positive definite width floors. The
   consumer theme owns both; a narrower group falls back to one fitting column. */
const CHOICE_COLUMNS = `:root {
  --choice-column-min-width: 12rem;
  --choice-tile-min-width: 9rem;
}`;

/* The choice marker's two dimensions are not colours: like the tick they live in :root only,
   never @theme inline, so a brand re-points the marker without Choices gaining a prop. Sized in
   rem like the tick and the slider thumb. Constraints: both > 0 (a zero dot erases the one cue
   that survives without colour perception), and dot < size or the dot escapes its box. */
const CHOICE_MARKER = `:root {
  --choice-marker-size: 1.125rem;
  --choice-marker-dot-size: 0.5rem;
}`;

/* Not a colour: like the tick it lives in :root only, never @theme inline, so a brand can
   re-point the bar's weight. Meter reads it as h-[var(--meter-track-thickness)]. Constraint:
   > 0 - a zero-thickness track erases the display. 0.5rem is the height the accepted Negotiation
   prototype hand-rolled (#105), carried over so the first consumer changes nothing visually. */
const METER_TRACK = `:root {
  --meter-track-thickness: 0.5rem;
}`;

/* Not a colour: like the meter track it lives in :root only, so a brand re-points the size of every
   Rating without the component gaining a prop (#185). In rem, deliberately not em: a Rating is the
   same size wherever it sits. It names one square cell; the star is drawn across four fifths of
   it, so 1.25rem draws a 1rem star and the row is always five cells wide. Constraint: > 0. */
const RATING_STAR = `:root {
  --rating-star-size: 1.25rem;
}`;

/* The scrim's blur is not a colour: it lives in :root only, so a theme can soften the page behind a
   Dialog without any component prop - Dialog exposes no blur and its modality never depends on the
   treatment. 0 is a genuine no-op default; blur(0) filters nothing. */
const SCRIM_BLUR = `:root {
  --scrim-blur: 0;
}`;

/* One elevation for every Floating Layer the library paints - Dialog first, popup menus and drawers
   may share it; standing structure such as Sidebar does not read it even when sticky. Not a scale:
   a scale would leave components choosing unexplained rungs (docs/adr/0012). The default is exactly
   what Tailwind's shadow-lg resolves to, read as shadow-[var(--elevation-floating)]. */
const ELEVATION = `:root {
  --elevation-floating: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
}`;

const toKebabCase = (name: string): string =>
  name.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`);

const declarations = (
  tokens: Required<PaletteTokens>,
  value: (name: string) => string,
): string =>
  Object.keys(tokens)
    .map((name) => `  --color-${toKebabCase(name)}: ${value(name)};`)
    .join('\n');

const raw = (tokens: Required<PaletteTokens>) => (name: string) =>
  tokens[name as keyof PaletteTokens];
const reference = () => (name: string) => `var(--color-${toKebabCase(name)})`;

// Only the combined tokens.css carries the dark set; this gates it behind .dark and defines dark:.
const DARK_VARIANT = `/* Dark mode is driven by a \`.dark\` class rather than prefers-color-scheme, so a story or a
   screenshot can be taken under either theme on demand. */
@custom-variant dark (&:where(.dark, .dark *));`;

// The @theme inline colour map and every non-colour token block: identical across all three
// variants, since the map references the role variables :root declares rather than any hex.
const colourMapAndTail = (): string => `@theme inline {
${declarations(light, reference())}
}

/* Motion is not a colour: it is carried in :root only, never mapped into @theme inline. */
${MOTION}

/* The focus ring's dimensions are not colours either, and sit in :root beside the motion block. */
${FOCUS_RING}

/* Radius is not a colour either: one token for the corner every control reads, beside the others. */
${RADIUS}

/* The control minimum width is not a colour either, and sits in :root beside radius. */
${CONTROL_MIN_WIDTH}

/* The standing slot's minimum width is not a colour either, and sits in :root beside the control one. */
${STANDING_MIN_WIDTH}

/* The library's underline dimensions are not colours either, and sit in :root beside radius. They are
   not prose's alone: every Link treatment that draws a line draws it from these (docs/adr/0006). */
${UNDERLINE}

/* Typography is a set of Tailwind theme namespaces, not colours: its own @theme block generates the
   utilities, so it is not carried in @theme inline with the palette. */
${TYPOGRAPHY}

/* The heading, body, letter and control family roles are utilities with a fallback to the primary face, not
   @theme variables, so a theme re-pointing either name at any scope reaches the text beneath it. */
${FAMILY_ROLES}

/* The aspect roles are Tailwind theme namespaces like typography, so they take their own @theme block
   after it and are not carried in @theme inline with the palette. */
${ASPECT}

/* The measures have no Tailwind namespace, so they sit in :root beside radius. The reading measures
   are in ch against the type; the action column is in rem against the root, since it bounds a stack
   of controls rather than a reading line (docs/adr/0008, Amendments). */
${MEASURE}

/* The table column width roles have no Tailwind namespace either, and sit in :root beside the measures:
   widths a column job needs, counted in rem against the root like the action column. */
${TABLE_COLUMN}

/* Spacing has no Tailwind namespace either - --spacing is a single base multiplier ADR 0004 forbids
   re-pointing - so the three roles sit in :root beside the measure. */
${SPACING}

/* Collection's vertical item padding, measured against inherited type. */
${COLLECTION_SPACING}

/* DefinitionList's item air and column minimums sit in :root beside the collection role (#123). */
${DEFINITION_SPACING}

${COLUMN_LAYOUT_FIT}

/* Box's inner padding, measured against inherited type, beside Collection's. */
${BOX_INSET}

/* Screen's compact console positions, beside the roles they stand in for. */
${CONSOLE_SPACING}

/* Callout marks an edge without enclosing or arranging its content. */
${CALLOUT_MARK}

/* Table's cell insets, one pair per density, beside Box's. */
${TABLE_CELL_INSET}

/* The gutter has no Tailwind namespace either, so it sits in :root beside the space roles. */
${GUTTER}

/* The fold height has no Tailwind namespace either, so it sits in :root beside the gutter. */
${FOLD}

/* The cover height has no Tailwind namespace either, so it sits in :root beside the fold. */
${COVER}

/* The checklist tick's dimensions are not colours either, and sit in :root beside the underline block. */
${TICK}

/* The tab marker's thickness is not a colour either, and sits in :root beside the tick block. */
${TAB_MARKER}

/* The table selection marker's thickness is not a colour either, and sits in :root beside the tab marker. */
${TABLE_SELECTION_MARKER}

${TAB_INSETS}

${STEPPER}

${SLIDER}

/* The choice marker's dimensions are not colours either, and sit in :root beside the slider block. */
${CHOICE_MARKER}

${CHOICE_COLUMNS}

${SWITCH}

/* The meter track's thickness is not a colour either, and sits in :root beside the tab blocks. */
${METER_TRACK}

/* The rating star's size is not a colour either, and sits in :root beside the meter track. */
${RATING_STAR}

/* The scrim's blur is not a colour either, and sits in :root beside the rating star. */
${SCRIM_BLUR}

/* The floating elevation is not a colour either, and sits in :root at the end of the non-colour blocks. */
${ELEVATION}
`;

/**
 * Renders the combined stylesheet form of the palette: the light set in `:root`, the dark set under
 * `.dark`, the `dark:` custom variant, then the shared colour map and non-colour tokens. This is
 * the default `src/tokens.css`, unchanged by issue #62. Shared by the build script and the test that
 * pins `src/tokens.css` to it, so a palette edit that was never regenerated fails the suite.
 */
export const renderTokens = (): string => `${GENERATED_HEADER}

${DARK_VARIANT}

:root {
${declarations(light, raw(light))}
}

.dark {
${declarations(dark, raw(dark))}
}

${colourMapAndTail()}`;

/* The single-theme variants (issue #62) share one shape: the chosen set unconditionally in `:root`,
   then the shared colour map and non-colour tokens - no `.dark` rule and no `dark:` variant. They
   differ only in header and which palette set lands in `:root`, so both render through here. */
const renderSingleTheme = (
  header: string,
  tokens: Required<PaletteTokens>,
): string => `${header}

:root {
${declarations(tokens, raw(tokens))}
}

${colourMapAndTail()}`;

/**
 * Renders the light-only variant (issue #62): the light set in `:root`, no `.dark` rule and no
 * `dark:` variant, so a light-only consumer's bundle carries no dark theme it cannot remove. Pinned
 * to `src/tokens.light.css` by the same regeneration test that pins {@link renderTokens}.
 */
export const renderLightTokens = (): string =>
  renderSingleTheme(GENERATED_LIGHT_HEADER, light);

/**
 * Renders the dark-only variant (issue #62): the dark set in `:root`, ungated since it is the only
 * theme. A dark-only consumer imports this instead of the default. Pinned to `src/tokens.dark.css`
 * by the same regeneration test that pins {@link renderTokens}.
 */
export const renderDarkTokens = (): string =>
  renderSingleTheme(GENERATED_DARK_HEADER, dark);
