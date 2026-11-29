# Design System

A shared library of React components — primitives and the page composables that arrange them — and
the design tokens they are styled from, consumed by several JuweL Development products. Its purpose
is that one set of components can carry more than one brand, so every look-and-feel decision is
addressable by the consuming product rather than fixed inside a component. That holds a step up as
well: a composable that fixes an arrangement must express its differences as variants or tokens, not
host one product's furniture (see [ADR 0007](docs/adr/0007-the-library-ships-page-composables.md)).

## Language

### Tokens

**Token**:
A named value the library declares and a consuming product may re-declare. Names a _role_
(`primary`, `hover`), never a shade or a measurement.
_Avoid_: Variable, setting, theme value

**Token contract**:
The set of tokens the library promises to declare and to read. Its parts are a promise to the
consumer (these names exist and re-pointing them works), a constraint on the library (a component
styles itself from these names and nothing else), and, where a value has to satisfy a rule to be
correct, a constraint on the value.
_Avoid_: Theme API, token schema

**Token constraint**:
A rule a token's value must satisfy for the component reading it to stay correct. Published as part
of the contract, so a theme that breaks it is breaking a stated rule rather than making an unlucky
choice. A constraint the library can only state, never enforce — a consumer's value is beyond its
reach.
_Avoid_: Guideline, recommendation, best practice

**Role**:
What a token is _for_, which is what a token name states. `primary` is a role; `violet-500` is a
shade, and naming a shade is what the token layer exists to prevent.
_Avoid_: Semantic name, alias

### Colour

**Fill**:
The colour that identifies a filled control, standing in for the boundary an unfilled one draws.
A fill answers to the surface it sits on, because separating the control from the page is its job.
_Avoid_: Background, background colour

**Ink**:
The text and icons drawn on a fill. An ink answers to the fill beneath it and never to the surface,
which seats it at the surface's end of the neutral range and the fill at the far end — so an ink
follows the theme where a fill does not, and `foreground` is a different thing entirely: the text
colour on a surface, not on a fill.
_Avoid_: Foreground, on-color, text colour

**Status tone**:
One of `success`, `warning`, `error` or `info`: a colour that reinforces status independently of its
carrier. It is a tone, not a status event: every position supplies its own contrast constraint, the
tone carries no announcement by itself, and the content still communicates the status without colour.
_Avoid_: Status ink, alert background, emphasis colour

**Scrim**:
The themed veil behind a Dialog that marks the page beneath as present but unavailable. Its visual
treatment may soften the whole background, including navigation and application status, without
preserving its readability; the Dialog's modality never depends on the treatment.
_Avoid_: Backdrop, overlay, dimmer

**Meter fill**:
The colour of a Meter's filled share when it states an amount without judgment. It is neither an
action fill nor text ink; a depletion treatment moves it toward the error role.
_Avoid_: Primary, foreground, neutral fill, safe colour

**Meter track**:
The colour of a Meter's whole capacity behind its filled share. It makes the scale visible without
turning it into a boundary or a structural rule.
_Avoid_: Background, backing, border, rule

**Rating fill**:
The colour of a Rating's filled share. It plays the part Meter fill plays for a Meter, on the
Rating's own star shapes, and carries no judgment of whether the amount is good.
_Avoid_: Star colour, gold, highlight

**Rating track**:
The colour of the unfilled share of a Rating's five stars. It makes the five-star scale visible as
solid shapes, with no outline.
_Avoid_: Empty star, outline, background

### Typography

**Type role**:
What a piece of text _is_ — a page's one scale event, a title, running body copy, a label. The
library names and sizes text by role and never by measurement, so a component asks for the role its
text fills rather than picking a step on a ramp. There is exactly one role per job, which is what
leaves a component nothing to choose between.
_Avoid_: Text size, type scale step, heading size

**Family role**:
The job that determines a text's typeface, independently of its size: heading, body or control,
alongside the existing secondary family for supporting text. A heading family belongs to actual
headings; reading content does not become a heading because it shares a heading's size.
_Avoid_: Font size, type scale step

**Heading level**:
A heading's position in the document outline, `h1` through `h6`. The level _fixes_ the type role
rather than defaulting it: a level-2 heading is the title role and cannot be asked to render as
anything else. The scale hierarchy therefore holds by construction, across routes as well as down a
page, instead of depending on every caller getting it right.
_Avoid_: Heading size, heading variant, heading scale

**Eyebrow**:
A short line of small, tracked, muted type standing above the thing it files, set at the _label_ type
role — and the primitive that renders it, a `p` muted by default. Named apart from "label" on purpose:
"label" already means the HTML `<label>` a text control renders, the required `label` prop on that
control, and the label type role the device reads. An Eyebrow carries no `htmlFor` and names no
control, so it is none of those — a caller writing a form reaches for `Input`/`TextArea`, which label
themselves — and the same device inside a table header, a caption or a nav belongs to whichever
component owns that element.
_Avoid_: Label, kicker, overline, Caption, small-caps

**Note**:
A short annotation at the _small_ type role in the secondary family — a routing line above a submit
button, a privacy line at the point of submission, a line beside a control. It is not reading
matter: it takes no measure and sits in no reading column, which is what separates it from
`Prose.Tail` at the same size, and by default it carries neither the tracking nor the weight that make an
Eyebrow. The device has three carriers and the primitive is only one: a form's own message belongs
to `Form`'s note and a table's to the note cell, each painted by the component that owns it, so the
primitive is for an annotation no other component owns.
_Avoid_: Caption, hint, small print, helper text, footnote, disclaimer

**Family role**:
Which face a piece of text is set in, named by the job of the text and never by the face: `heading`
for the heading ladder, `body` for reading matter, `control` for the box a viewer operates, and
`secondary` for what names or routes to any of them. `primary` is the face those three fall back to
— what the visitor came for, before it was told apart — so a theme that sets only `primary` and
`secondary` has one face for headings, reading matter and controls, as before, and a theme that
re-points one role moves one role. A role resolves on the element reading it, so a theme at any
scope reaches the text beneath it. There is no face prop: which face a heading takes is the system's
decision, not the heading's.
_Avoid_: Font, typeface, font stack, serif/sans role

**Reading measure**:
The width running text is bounded to, counted in characters rather than in length — because
character count is what reading tolerance is defined in, and a width held still lets the count drift
as the type size moves under it. It belongs to whatever owns the reading column, never to the
paragraph inside it.
_Avoid_: Max width, line length, content width

**Letter**:
A whole block of personal correspondence whose salutation, running paragraphs and signature share
one typography treatment and a reading measure of its own. Its family role follows the primary face
unless the theme assigns letters their own face; the consumer owns its words and language.
`Prose.Root variant="letter"` selects the treatment and measure together, with `Prose.Body`
for every correspondence paragraph.
_Avoid_: Large body copy, lede, paper treatment

### Motion

**Motion**:
Any change the library animates over time rather than applying instantly.

**Motion the library performs**:
Motion originating in a library component. The boundary of what the token contract may govern —
the library declares tokens for motion it performs, and stays out of motion it does not. A page
transition is motion the _consumer_ performs, so it has no token here.
_Avoid_: Our animations, library motion

**Colour transition**:
The only motion the library performs — a colour change between two states of a component, of which
hover is the commonest but not the definition. Paint only: it may never move, resize, or re-elevate
the thing it is on.
_Avoid_: Hover transition, hover animation, hover effect

**Reduced motion**:
The viewer's stated preference for less animation. The library honours it by re-pointing its own
motion tokens to zero, and never by overriding motion it does not perform.
_Avoid_: Motion off, a11y motion mode

**Elevation**:
The appearance of something being raised off the surface — a shadow, or a press that shifts
geometry. On a _control_ it is decoration and the library performs none, because a
raised-and-depressing material is one brand's opinion rather than a role any brand can re-point. On
a _Floating Layer_ it is a shared depth cue rather than decoration.
_Avoid_: Depth, shadow, lift

**Floating Layer**:
A temporary surface presented above existing content without taking a place in its layout. Dialogs,
popup menus and drawers float; a standing surface does not become one merely by remaining sticky.
_Avoid_: Overlay, raised component, top layer

### Focus

**Focus ring**:
The one mark the library draws to show which primitive holds keyboard focus. It states keyboard
position and nothing else — never the importance of the thing it surrounds — so it is one role
across every focusable primitive rather than one per variant, and it follows focusability rather
than control-ness: a primitive the viewer can tab to takes it whether or not it is a control. It is
also the _only_ thing that changes on focus: a boundary, fill and geometry hold still, so focus
reads as a mark appearing rather than as the thing thickening.
_Avoid_: Focus state, focus highlight, per-variant ring

### Components

**Consumer layout**:
The consumer's composition of library-provided components into its application screen, including
which work areas appear together or share a surface. The consumer declares alternative arrangements;
library components select the fitting arrangement from available container space and provide its
interaction semantics, while active-view selection and persistent application state remain consumer-owned.
_Avoid_: Library-owned application layout

**Arrangement fit**:
Whether a consumer-declared arrangement has enough available container width to satisfy its
consumer-supplied minimum usable widths, expressed through theme width tokens. Fit belongs to the
component's container, not a universal viewport breakpoint.
_Avoid_: Device breakpoint, desktop mode, laptop mode

**Arrangement preference**:
The consumer's declaration order for alternative arrangements; the first arrangement that fits
the available container width is selected. If none fits, the consumer's optional fallback is used;
without one, the last declared arrangement remains active under its components' normal wrapping
and scrolling contracts, with minimum widths governing selection rather than forcing overflow.
_Avoid_: Automatic layout ranking

**Primitive**:
A component on the roster that owns a single _element_ — a button, an input, an eyebrow. Its props
are its entire contract — there is no `className` or `style` escape hatch, so anything a consumer
needs to change must exist as a token or a variant.
_Avoid_: Widget, element

**Composable**:
A component on the roster that owns an _arrangement_ of primitives rather than a single element — a
section, a header, a footer. It is held to the primitive's contract exactly: a closed prop surface,
tokens and variants only, no escape hatch. What sets it apart is that its subject is arrangement, and
arrangement is where brands differ most, so a composable's single-brand rules must be converted into
variants or tokens before it ships. Brand assets stay out of it: a wordmark or a named person's
photograph cannot carry a second brand, so it belongs to the consumer, never here (see
[ADR 0007](docs/adr/0007-the-library-ships-page-composables.md)). A component that owns an arrangement
and _no_ page job is an Arrangement rather than a composable — the conversion pass is what separates
them, so the two are different kinds and not degrees of the same one.
_Avoid_: Layout, template, section wrapper, molecule

**Arrangement**:
A component on the roster that owns an arrangement and nothing else — no landmark, no band, no join, no
gutter, no fill. Unlike a composable it carries no page job, so there is no single-brand rule in it to
convert: every value it emits is a role already named. That emptiness is the entry test, not a shortcut
past one (see [ADR 0008](docs/adr/0008-when-a-token-role-becomes-a-prop.md)).
_Avoid_: Layout, wrapper, box, flex container

**Box**:
A bounded content group with a semantic surface, border and inner padding. The consumer owns its
content, headings and internal arrangement.
_Avoid_: Panel, card, generic styling container

**Callout**:
A block marked along its leading edge with a status tone, without a surrounding box. The consumer
owns its content, arrangement, controls and the words or named icon that state the status; the mark
adds neither focus nor announcement.
_Avoid_: Alert, toast, banner, toned Box

**Screen**:
A semantic main for content-height regions and parent-bounded work areas beneath an optional
separate heading, owning the main, gutter and region spacing rather than scrolling or column widths.
When fixed content and the work areas' usable body minimum no longer fit, the whole content grows
into the enclosing body's scrollport; bounds return when room returns.
_Avoid_: Viewport breakpoint, scrolling main, application roster layout

**Console spacing treatment**:
The space around Screen content and between its heading and content, together with the inset and
slot gaps of its Panes, selected once on Screen and optionally made compact while preserving
typography and control dimensions.
It describes the spacing of the enclosures, independently of the density of their content.
_Avoid_: Small type, small controls, global spacing scale

**Pane**:
A parent-bounded enclosure with optional content-height head and foot around a scrolling body.
A short body keeps its content height; an unsized pane grows with its content. Scroll ownership is
explicit: the body either scrolls ordinary content or passes its bound to one child that owns
scrolling, such as a bounded Table. A panel pane is enclosed among other panes; a page pane is the
page's content area itself, unenclosed, with only a rule before its foot.
_Avoid_: Scrolling Box, pinned column, nested panel, master-detail

**Pane foot placement**:
Where a pane's foot sits relative to spare allocated height: immediately after the body or at the
physical inner bottom of the bounded enclosure. Placement is independent of body scroll ownership
and the horizontal arrangement within the foot.
_Avoid_: Sticky footer, page footer, body fill, spacer

**Stack**:
A vertical arrangement: children in a column, separated by one named space role and optionally bounded
by the reading measure. One axis and one gap. It takes no outer space, so whatever holds it owns the
rhythm around it.
_Avoid_: Column, VStack, flex column, spacer

**Cluster**:
A horizontal arrangement that wraps: children in a row, aligned on their baselines, with a wider gap
along a line than between wrapped lines — a wrapped line sitting as far from its neighbour as its items
sit from each other stops reading as one group. It declares no landmark, so a nav inside it is the
caller's to name.
_Avoid_: Row, HStack, inline list, nav, toolbar

**ColumnLayout**:
An arrangement of any number of columns with consumer-chosen relative widths and a minimum readable
width for each column, with optional theme-named maximums for horizontal allocation. When the available
space cannot satisfy every column's minimum at those proportions, the whole arrangement becomes one column in the same reading order. Its optional fill
mode passes an allocated height to every horizontal column; an unsized parent or the stacked
arrangement leaves columns at content height, with scrolling owned by the holder.
_Avoid_: Proportional Stack, split Stack, Columns

**Column head**:
Consumer content at content height above one column's content, spanning that column only. In a
filled column the content beneath takes the remaining height; the head is fixed content in Screen's
whole-content fallback. It carries no landmark, surface or heading level of its own.
_Avoid_: Column header, sub-screen heading, Pane head, second main

**Column maximum**:
The upper bound on a horizontal column's allocation, beyond which available width passes to columns
that can still grow in proportion to their weights. It has no effect in the stacked arrangement;
when every column is capped, unused width remains at the trailing edge.
_Avoid_: Fixed column width, content width

**Collection**:
A vertical group of freely composed items, separated by hairlines between neighbours with its outer
edges open. The library owns the spacing and separation; the consumer owns each item's content,
arrangement and any interaction within it.
_Avoid_: Roster, item group, divided list

**Rule**:
A decorative horizontal hairline between two blocks of one arrangement. It spans its holder in the
border role; the arrangement owns the space on either side. It carries no separator or list semantics.
_Avoid_: Thematic break, semantic separator, vertical divider

**Plain action**:
An action presented in the typography of its surrounding content, without a separate button face or
spacing of its own. It remains an operable button with a visible keyboard focus mark.
_Avoid_: Ghost button, clickable text

**Destructive action**:
An action that removes or ends something - a contract, an employment, an entry - filled with the
`error` status tone and inked with `errorForeground`, so the consequence reads before the press. The
tone reinforces words and never replaces them: the label, or the accessible name of a symbol-only
button, says what the action does. A `Button` variant, not a tone prop and not a status event: it
combines with no other variant, announces nothing and carries no confirmation of its own.
_Avoid_: Danger button, red button, delete button, error button

**Outlined action**:
The quiet secondary: an unfilled `Button` whose text and edge are drawn in `secondary`, so it reads
as the quiet form of the filled secondary beside a primary one. It shares the faced variants' inset,
height and minimum width, so it aligns with them in a row. The one opt-in edge a `Button` draws: a
filled button still draws none.
_Avoid_: Outline button, bordered button, tertiary button, secondary outline

**Status mark**:
An `Icon` that stands for an item's state where no text has room beside it - a compact list or table
row. It is the one icon that carries meaning on its own: the consumer gives it an accessible name in
the reader's language, and with that name the mark becomes a labelled image rather than a hidden
glyph. The name is the status; a status tone may reinforce it and never replaces it, and the two
forms of one state are told apart by shape. It adds no tab stop and announces nothing when it changes.
Without a name an icon is decorative, as every icon has been.
_Avoid_: Status icon, badge, indicator, state glyph, named icon

**ScrollContainer**:
A library component that makes overflowing content reachable along chosen axes within space supplied
by its parent layout. It owns scrolling, while the consumer owns the content and the allocation of space.
_Avoid_: Table scroller, sized panel

**Bounded table**:
A table whose parent allocates its available height and whose own scroll region keeps the column
header visible while rows scroll. It retains its rows and columns at every width, owns scrolling on
both axes, and takes only the height its content needs when shorter than the allocation.
_Avoid_: Split table, fixed-height table

**Table column allocation**:
The consumer's assignment of space to a table column: fixed or proportional allocations are
independent of the rows currently displayed, optionally bounded by a minimum. The icon-action
allocation instead fits the currently rendered action groups and takes no share of surplus width.
_Avoid_: Content width, automatic sizing

**Icon-action column**:
A table column that fits the widest currently rendered group of icon-only plain actions on one
line, including their spacing and focus-ring room. Its width can change when the visible action
groups change, and it takes no proportional share of remaining width. Declared as
`width: 'icon-action'`, it holds a `Cluster gap="stack"` of named plain Buttons with decorative
Icon parts; its header and cell insets also contribute to the content width.
_Avoid_: Single-icon column, fixed action width

**Table density**:
The amount of space around cell content, chosen per table as comfortable or compact.
It does not change the typography or the dimensions of controls within cells.
_Avoid_: Font size, control size

**Definition list density**:
The amount of space around terms and descriptions, chosen per definition list as comfortable or
compact. It does not change typography or the dimensions of controls within descriptions.
_Avoid_: Font size, control size

**Definition list allocation**:
The consumer's one assignment of a definition list's two columns - a relative weight and a minimum
readable width for the terms and for the descriptions - shared by every item regardless of its
content. The list divides its own width, never the viewport's, in those proportions, and puts every
term above its description when that width cannot satisfy both minimums at once.
_Avoid_: Column widths, term width, per-item sizing

**Table row selection**:
The consumer-owned state identifying a chosen table row, communicated independently of keyboard
focus and whether the row can be activated. Selection may remain while its row is unavailable for
activation or absent from the current table view.
_Avoid_: Highlight, active row, focused row

**Table row activation**:
A pointer or keyboard request from the body of an interactive table row, whose meaning belongs to
the consumer. It does not itself change selection, and links and controls inside the row retain
their own independent operations.
_Avoid_: Automatic selection, row navigation

**Control**:
A primitive the viewer operates through a box of its own — a button, an input, a textarea. Not every
primitive is one, and the distinction is what decides whether a token applies: the corner radius is a
control's, and a structural primitive takes none. A link sits deliberately outside the term. It is
operated, but it has no box, so a radius on it would paint nothing; what it takes instead is the
focus ring, which keys on being focusable rather than on being a control.
_Avoid_: Interactive element, form element

**Operating range**:
The bounded numeric domain a ranged control maps onto its track. Its bounds and increment constitute
the control's interaction geometry; they do not validate freely entered content.
_Avoid_: Validation range, content rule, permitted range

**Meter**:
A read-only display of one numeric level within a bounded scale, shown as a filled share of a whole.
It states an amount rather than an operation's completion, and unlike a Slider it cannot be operated.
_Avoid_: Progress bar, gauge, status bar

**Rating**:
A read-only display of an amount out of five, shown as five stars filled from inline-start. It is a
sibling of a Meter on a fixed scale rather than a way of drawing one, and any mapping from a
product's own scale onto the five stars belongs to the consumer.
_Avoid_: Star rating, score, stars, review widget

**Depletion treatment**:
An opt-in reading of a Meter in which approaching the scale's minimum moves evenly from the meter
fill toward the error role, reaching error at the minimum. It reinforces a consequence stated by the
Meter's surrounding context rather than communicating urgency by colour alone; the neutral treatment
states the amount without that judgment.
_Avoid_: Warning tone, danger threshold, low state, red mode

**Roster**:
The closed set of components the library offers — primitives, composables and arrangements alike. A
genuinely new need is added to the roster, never hand-rolled as a styled element in a consuming
product. Widening it to hold composables, and again to hold arrangements, widened the _kind_ of entry
allowed, not the door: the set stays closed and each entry is still reviewed on its own.
_Avoid_: Catalogue, component list

**Dialog**:
A temporary, always-named modal surface that interrupts the page with one focused task; its name may
be visible or supplied only to assistive technology. Only one stands at a time: it owns separation
from and return to the page, while the consumer owns its content, actions, outcomes and replacement,
including any status needed within the task rather than in the obscured background.
_Avoid_: Modal, popup, overlay

**Dialog title**:
The optional visible name at the head of a Dialog's independent task. It is the top heading of that
task rather than a continuation of the page's heading ladder; without one, the name is non-visible.
_Avoid_: Modal title, dialog H2, window caption

**Dialog extent**:
What bounds a Dialog surface: `content` gives one compact task a defined width and lets its content
set the height, while `screen` claims most of the available viewport for a larger workflow. The
distinction names what the surface answers to, not a rung on a size scale.
_Avoid_: Dialog size, small dialog, large dialog

**Dialog radius**:
The corner treatment of a Dialog's floating surface, independent of a control's corner. Both Dialog
extents share it, while other structure remains square.
_Avoid_: Structure radius, modal radius, radius size

**Collapse**:
A named disclosure whose summary remains visible while its content is expanded or collapsed by
the user. Collapsing conceals content without discarding its current state; the consumer owns the
content, summary wording and any meaning of the hidden content.
_Avoid_: Accordion group, filter panel, modal, removed view

**Dismissal**:
The user's departure from a Dialog without completing its task, whether through an explicit control,
Escape or the Scrim. It ends the presentation but remains distinct from programmatic hiding and is
not itself a task outcome.
_Avoid_: Close, cancel, abort

**Tabs**:
A few named views sharing one surface, with exactly one view active and each tab naming its own
panel. The consumer owns which view is active and all of its content, including any sharing or
preservation across views; Tabs owns the controls and the panels that present it. A tab's label is
the consumer's content — a text name first, with decoration at most, never a control — and is the
tab's whole name. The separation between the row and the view is not the row's: a `Stack` between
`Tabs.Root` and its members owns it, at the stack or the region gap.
Inactive view content is removed and unmounted, never retained as hidden content; returning to a view
does not restore its former focus or selection within its content. Content retained in the DOM stays
mounted through arrangement changes; active-view selection remains the consumer's separate decision.
_Avoid_: Router, panel manager, tab strip, tab spacing

**Tab row overflow**:
How a tab row accommodates labels wider than its space: the controls stay on one line, each label's
text wraps inside its tab down to its longest word, and only when the controls still cannot fit does
the row scroll — the row, never the page. No label is shortened, elided or hidden, and a tab carried
past the edge is out of view, not gone: scrolling or focus brings it back.
_Avoid_: Truncation, ellipsis, responsive tabs, collapsing tabs, multi-row tabs

**Stepper**:
A connected row of numbered form steps with one current panel, each step presenting its name,
status and consumer-supplied value text. Steps are stacked, marker above the text, or inline, marker
beside it; stacked suits many steps in a narrow row, inline a few steps in a wide one. The consumer owns navigation, validation and persistent
state; leaving a panel unmounts its content, and visiting a step does not complete it.
_Avoid_: Wizard, progress bar, automatic workflow

**Step status**:
The consumer's classification of a form step as done, open or blocked, independently of which step
is currently selected. Visiting a step does not change its status; a current step may be done or blocked.
_Avoid_: Current status, navigation state, automatic completion

**Step row overflow**:
The provisional narrow-screen arrangement of Stepper: one connected horizontal row, with whole
label and value text wrapping within steps and residual overflow scrolling the row. Focus reveals
an offscreen step. Responsive alternatives remain a future research question.
_Avoid_: Truncated steps, hidden steps, automatic wizard layout

**Blocked step**:
A step whose work cannot proceed until consumer-defined prerequisites are met, while remaining
focusable and selectable so its panel can explain what is needed. The consumer owns validation and
the availability of actions within the panel.
_Avoid_: Disabled step, unavailable view

**Slider**:
A control that sets one numeric value by moving one thumb along a fixed, visible operating range.
Its stable visible label names the control; optional visible value wording states the consumer-held
amount without changing that name.
_Avoid_: Range, range input, range picker

**Switch**:
One immediate setting with two states, named by one stable visible label. The consumer owns the
state stream and answers change requests; thumb position distinguishes on from off without colour.
A submitted selection belongs to a checkbox in a Form, and described alternatives to Choices.
_Avoid_: Toggle button, checkbox, segmented control

**Choices**:
A single selection from a set of named options with optional descriptions, presented as
vertical rows, a wrapping row, rows in equal columns, or a gallery of equal tiles, with exactly one
selected. In columns each choice keeps its row form, marker beside the label; a tile shows its
label's image above its text, with the marker in the tile's corner and never over the image.
Either way, as many columns share a line as the space allows. The consumer owns the selection and
wording; an inert group remains visible with its selection and supplied descriptions, but
unavailable.
_Avoid_: Radio group, radio buttons, option list, picker

**Select**:
A field for choosing one value from a native dropdown, including an initially empty selection.
The consumer composes `Select.Root` with `Select.Option` children carrying stable values and
localized text; the browser owns selection and
keyboard navigation. Like Input, its value is uncontrolled and read by name or observed through
user-change events. Required presence rejects the empty option without choosing a value for the user.
_Avoid_: Choices, combobox widget, custom picker

**NumberInput**:
A field for typing numeric amounts and thresholds that retains the entered text, including
blank and unfinished edits. The consumer owns interpretation of that text, numeric validity
and all wording.
_Avoid_: Slider, stepper, currency field

**MultiSelect**:
A dropdown for selecting zero, one or several options independently from a finite set, showing
individually removable chips on one line with a remaining-selection count for overflow, and opening
a single column of checkable options whose toggles take effect immediately without closing it.
The consumer owns the options, selection, wording and meaning of the selected set.
_Avoid_: Topic filter, multi-choice, checkbox list

**Choice row**:
One option within Choices - a stable key, a visible label and an optional description, selectable by
activating any part of the row, its text included. The label is text naming the option, optionally
with decorative content beside it such as an image; nothing in it is interactive, since the row is
the control. The option is named by its label's text, unless the label does not name it - a dash
standing for "no beard" - in which case the option carries a name of its own. Choices never shortens
a label; a consumer that shortens one visibly still names the option in full. The selected row is told apart by the marker
and highlight rather than by colour alone. Availability belongs to the group: there is no per-row
inert, and an option that cannot be offered is left out by the caller.
_Avoid_: Radio button, option, item, entry

### Forms

**Field**:
The label, control and messages a form control renders as one unit. Not a primitive — `Input`,
`TextArea`, `Select` and `NumberInput` each _are_ a field, and the library offers no wrapper for
composing one.
_Avoid_: Field wrapper, form group, form row

**FieldRow**:
A wrapping group of labelled fields and trailing shared actions, aligned by the bottom edges of
their controls within each row, independently of labels and messages. Actions stay together unless
their group itself must wrap; reading and keyboard order follow the content order.
_Avoid_: Filter toolbar, baseline row, field wrapper

**Driver**:
Whatever performs a form's submission and carries its state — a native round-trip or a hydrated
island. The library commits to neither: it declares where a submission goes and renders the state it
is told, so a product can change driver without changing markup.
_Avoid_: Transport, submission handler, backend

**Form state**:
Which of `idle`, `sending`, `sent` or `failed` a form is in. Owned by the page, never by the
component — a component renders the state it is given and never decides which one it is in.
_Avoid_: Submission status, loading state

**Action column**:
The width a stack of full-width controls fills — a menu of buttons, a form's actions — so they read
as one unit and their labels align. A bound on a container like the reading measure, but answering a
different question: what the column holds is controls rather than text, so it is counted against the
root size rather than against the type (see
[ADR 0008](docs/adr/0008-when-a-token-role-becomes-a-prop.md), Amendments). A caller choosing
between the two describes the column's content, never picks a size.
_Avoid_: Button width, menu width, narrow column, control width

**Content rule**:
A product's validation rule about what freely entered field content may contain — a cap, a shape or
an allowed set. Judging that content is the consumer's job and the guarantee that an invalid value
cannot get through lives at the product's boundary; an **operating range** that constitutes a ranged
control is a different concept (see [ADR 0009](docs/adr/0009-content-rules-stay-with-the-consumer.md)).
_Avoid_: Validation rule, constraint, restriction, character limit

### Links

**Treatment**:
Which of `Link`'s fixed modes an anchor is rendered in. The set is _closed_ and each entry is argued
on its own merits: `prose` for running text, `quiet` for standing navigation, `label-link` for a link
acting as a letter-spaced label, and `graphic` for an anchor whose child is not text. A treatment is
not a style knob — there is no colour, size or decoration prop on a link, and a genuinely new need
becomes a new treatment rather than an escape hatch (see
[ADR 0006](docs/adr/0006-link-treatment-contract.md)). A treatment is named for the _job_ it serves
rather than the appearance it produces, which is what keeps "the one that paints nothing" from
becoming that hatch by another route.
_Avoid_: Variant, style, kind, link type, link style

### Media

**Figure**:
An image and, where there is one, the caption naming it — rendered as one unit. The caption is what
makes it a figure: it is the caption that claims the image is self-contained content the surrounding
flow refers to, so without one there is no `figure` element and no such claim. Not every framed image
is a figure, and a thumbnail, a logo or a decorative plate is not one.
_Avoid_: Image, media, thumbnail, photo, picture

**Aspect role**:
What shape a frame is _for_ — a portrait, a square, a landscape, a wide strip — named rather than
measured, so a brand re-points the shape and no component ever picks a number. Distinct shapes with
distinct jobs, not steps on a scale: there is no ordering, so unlike a radius or spacing ladder there
is no rung to pick and no question of which one means what.
_Avoid_: Aspect ratio, crop size, image dimensions, frame size

**Focal point**:
What must survive the crop when an image is fitted to a frame shape it does not share. Stated as
where the subject sits — a face held high, a horizon held low — never as a length or a percentage,
and meaningful only where a frame crops at all.
_Avoid_: Object position, alignment, anchor, image position, crop origin

**Artwork presentation**:
An image presented as its complete artboard, preserving transparency and proportions without a crop
or backing. Its displayed extent belongs to the consuming product's theme.
_Avoid_: Avatar size, person portrait, image size ladder

**Brandmark**:
A product's mark — text that has stopped being text. Because it is drawn rather than set, it carries
no name of its own and must be given one. The library names a mark and never hosts one: an asset
belongs to a single brand and so belongs to the consumer, which is the boundary
[ADR 0007](docs/adr/0007-the-library-ships-page-composables.md) draws.
_Avoid_: Logo, wordmark, lockup, brand image

**Cut**:
One of several drawings of a mark, each for a different size — a full lockup and a short crop for
small slots. Borrowed from type, where it means exactly this. One mark is not one asset: a lockup
legible on a page is usually illegible in a favicon, so which cut is in use is stated wherever a mark
is placed rather than inferred from its width.
_Avoid_: Variant, version, size, mark variant

### Page

**Shell**:
The neutral frame around a page's content — its top and bottom edges. It carries none of the page's
own matter: standing identity and navigation, application status and actions, and whatever a footer
files are the product speaking, not the page. Deliberately small, because a shell that scales with
the page competes with whatever the page is actually for. The `Shell` composable bounds a
viewport-owning instance: its bar takes its content height and its body takes the remaining height,
in console or page mode.
_Avoid_: Chrome, frame, layout, wrapper, masthead

**Console mode**:
A screen arrangement that keeps its top bar visible and its document still while long content scrolls
within bounded panels. When fixed regions leave no usable panel body, the content takes its natural
height and the enclosing body scrolls so every region and action remains reachable.
_Avoid_: Clipped screen, fixed-height page

**Bounded screen**:
The main content of a console, with its heading either above the panels or within one of them.
It shares the available height among its regions while preserving a whole-content scrolling fallback.

**Usable panel body**:
A panel's content area with room for at least one complete text line or ordinary row or control,
including its focus indication; a merely nonzero sliver is not usable.

**Page mode**:
A screen arrangement whose body scrolls as a whole beneath a visible top bar while the document
stays still. Body scrolling is the intended arrangement rather than a console's reachability fallback.
_Avoid_: Document scrolling, unbounded page

**Standing link**:
The link that names where you are — a place name, a mark, or a home link. It sits in the shell and
never in the nav, which is what _standing_ says: it does not change as the visitor moves through the
site. What fills it belongs to the consumer, a mark being a brand asset and a place name a product's
own word.
_Avoid_: Logo link, home link, brand link, masthead

**Status slot**:
The status/action bar's place for a readout - a date, a balance, a short note - at the start edge and
first in reading order. It is a slot and not a landmark: a plain box with no role, no name and no live
region, so what fills it carries its own semantics and whether a change is announced is the consumer's
decision. The library words nothing in it.
_Avoid_: Status bar, info area, live region, context group, nav item

**Action slot**:
The status/action bar's place for the bar's control - a Button, or a Cluster of them - at the end edge
and last in reading and keyboard order. Like the status slot it is not a landmark, and it is never inside
a nav: a button is not navigation. The bar holding these two slots is Header's second mode, with no
standing link and no navigation landmark at all; a shell that navigates is the first mode, and the
component's props type keeps the two from mixing.
_Avoid_: CTA area, nav button, toolbar, right slot

**Section**:
The page's structural unit — a band carrying its own vertical air and, unless it bleeds, the gutter.
It arranges nothing inside itself: what it owns is the join to the section before it, which is why it
is a composable of the page rather than a container of its contents.
_Avoid_: Block, panel, container, band, row

**Join**:
The hairline between two abutting sections. It _is_ the separation, and sections never gap: on a page
with nothing borrowed to show, a gap between blocks reads as missing content while air inside the
type reads as care. So the levers on a page's rhythm are measure, leading and the air within a
section, never a space between them. Drawn only between two sections, so whatever precedes the first
one is left alone.
_Avoid_: Divider, separator, section border, spacer, gap

**Gutter**:
The horizontal inset holding a page's content away from the viewport edge. Measured against the
screen rather than against the type — unlike every other spacing role here — because it answers to
how much room there is, not to how large the words are.
_Avoid_: Page padding, container padding, side margin, inset

**Bleed**:
A section running past the gutter to the viewport edge, which is what a hero or a page head does and
an ordinary section does not. Named for the thing itself rather than for the grid one product hangs
it on, so a brand with no index column and no poster still has the distinction.
_Avoid_: Full width, edge to edge, full-bleed variant, breakout

**Fold**:
The least height a page's first screen takes, measured against the screen rather than against the
type — the vertical counterpart to the gutter. It is a floor and never a ceiling, and it deliberately
stops short of the viewport: a first screen that fills the screen exactly guarantees a top-heavy page,
because nothing is left to say the page continues. Leaving the following unit's edge just inside the
viewport is what makes it a fold rather than a screen.
_Avoid_: Above the fold, viewport height, hero height, full-screen, first screen

**Cover**:
The frame of a page that is the whole app for a moment — a menu, a sign-in, a splash. It takes at
least the viewport and centres one column in the leftover space, on both axes, with an optional foot
on the bottom edge. The fold's counterpart: nothing follows a cover, so stopping short of the
viewport would signal a continuation that does not exist. Because the frame equals the viewport it
cannot sit inside a section band, and it owns its own inset. Screen likewise owns its gutter
rather than requiring a Section.
_Avoid_: Full-screen hero, splash screen, viewport section, centred layout, page wrapper

**Sidebar**:
The standing application navigation requesting a section destination, including the current section:
beside that section's content when space permits, above it otherwise. Current indication describes
location; the application owns the meaning of a navigation request and any location or history.
_Avoid_: Router, index, drawer

**Sidebar fill mode**:
A Sidebar arrangement that accepts the height allocated by its parent and passes that bound to its
content while space permits navigation beside it. The bound belongs to the enclosing layout, which
need not be a Shell; when navigation stacks above the content, the enclosing body scrolls.
_Avoid_: Shell-specific Sidebar, viewport-sized Sidebar

**Inert entry**:
A Sidebar entry that retains its place in the navigation but is unavailable for selection. It remains
visible as unavailable and is skipped when moving keyboard focus between entries.
_Avoid_: Hidden entry, absent section

**Index**:
The standing marker naming where you are in a long page — a filing numeral and the section's name, set
_beside_ the section rather than above it and staying with it while it scrolls. The staying is what
makes it an index: a marker that scrolls away at the top of its section is a heading that happens to
sit beside the text. It _files_ a section without _heading_ it — the section's own heading stays in its
matter and the index repeats that name — so it is a visual device and says nothing of its own to a
screen reader.
_Avoid_: Sidebar, aside, table of contents, section nav, breadcrumb
