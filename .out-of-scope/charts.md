# Charts — data visualisation of several values against a shared scale

The design system ships no charts. No stacked or split bar, no line, column, area or pie chart, no
legend or swatch, no axis or grid, and no chart series palette roles. Drawing data belongs to the
consuming product and whatever charting approach it chooses.

## Where the line falls

A chart here is a display whose job is the **relationship between several values**: parts of a
whole, a series over time, a comparison across categories, several marks sharing one scale.

`Meter` and `Rating` are not charts, and this entry does not touch them. Each states **one** amount
within a fixed scale, and has the accessible contract of a single value (`role="meter"`, one
`aria-valuenow`). A request to give either one several fills, a second value or a shared scale across
instances is a chart request and meets this entry.

## Why this is out of scope

The maintainer decided it during triage of #186. These reasons are why the decision holds up.

**A chart is a different kind of roster entry.** The roster holds primitives, composables and
arrangements with closed prop surfaces. A chart's surface is the data: how many series, how they are
ordered, where the scale ends, what happens when values exceed it, what the legend lists. Every one
of those is a product decision. The split bar proposed in #186 was already leaning on the
consumer's meaning (a closed set of "cost roles", a "rest", an "overrun") before any prop was
written.

**It needs a second token contract.** A chart needs a categorical series palette, and its constraints
differ from every existing role's. The status tones (ADR 0011) mean status and cannot stand in for
series. So a chart family means a new family of palette roles, with floors that have to hold across
themes and across every way series can sit next to each other. That cost is not paid back by one chart.

**Consumers already pick a charting engine.** The consumer that asked for the split bar draws its line
chart (juwel-dev/g-label-manager#547) on a charting library as a sanctioned client exception, with
colours resolved from theme variables. Shipping one chart here would split that product's charts
across two systems without giving it a charting capability.

## The finding worth keeping

These came out of grilling #186 and apply to any chart a consumer builds on top of this library's
theme.

**No palette can keep seven colours mutually at 3:1.** The whole luminance range is 21:1, and steps of
3:1 fit at most four colours. A chart with more series than that cannot rely on contrast between hues
to tell neighbours apart, and a rule that says "adjacent series at 3:1" breaks as soon as a zero-value
series drops out and two never-adjacent colours meet.

**What does work for a part-to-whole bar:** a thin separator in the surface colour between segments,
every series colour at least 3:1 against the surface
([SC 1.4.11](https://www.w3.org/TR/WCAG22/#non-text-contrast)), and a fixed order that the legend
repeats, so position identifies a segment without colour
([SC 1.4.1](https://www.w3.org/TR/WCAG22/#use-of-color)).

**Do not borrow status tones as series colours.** `warning`, `info` and `success` carry status
wherever they appear. Painting a cost part in `warning` tells the viewer something is wrong with it.
A consumer chart should define its own series variables. The shipped status tones' values are not a
categorical palette.

## What would change this

A chart becomes worth revisiting when **more than one consumer** needs charts drawn consistently with
this library, and the shared part can be stated as role-named tokens with published contrast
constraints (a series palette) rather than a drawing engine. The palette is what only a design system
can guarantee across products; even then, the likelier first step is the palette alone, with each
consumer drawing its own charts on it.

## Prior requests

- [#186](https://github.com/juwel-development/LIB-design-system/issues/186): "Add a split bar with a legend: one stacked bar that shows where an amount goes"
