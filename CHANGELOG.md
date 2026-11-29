# [4.10.0](https://github.com/juwel-development/LIB-design-system/compare/v4.9.0...v4.10.0) (2026-11-29)


### Features

* **rating:** add a read-only five-star rating ([#185](https://github.com/juwel-development/LIB-design-system/issues/185)) ([e03b420](https://github.com/juwel-development/LIB-design-system/commit/e03b4206e6561116c754d59e1e53c0613e947f1a))

# [4.9.0](https://github.com/juwel-development/LIB-design-system/compare/v4.8.0...v4.9.0) (2026-11-17)


### Features

* **choices:** seat the tile marker in the corner above a centred caption ([#184](https://github.com/juwel-development/LIB-design-system/issues/184)) ([3c60cbb](https://github.com/juwel-development/LIB-design-system/commit/3c60cbbdea852eb20ebc16e43509e00725342c0e))


### NOTE

* **choices:** In `arrangement="tiles"` the selection marker moved from beside the name to the
tile's top inline-end corner, and names are now centred `small` captions that hyphenate
by the `lang` in effect. Set `lang` on the page or an ancestor so German names split at
syllables. Fixed artwork must now fit the tile's content width less two marker widths.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

# [4.8.0](https://github.com/juwel-development/LIB-design-system/compare/v4.7.0...v4.8.0) (2026-11-17)


### Bug Fixes

* **choices:** preserve inline tile names and isolate story selection ([dd3c015](https://github.com/juwel-development/LIB-design-system/commit/dd3c015cfb5709ee4d6fbfbd6ef376c3398b322c))


### Features

* **choices:** add equal-column rows and compact tiles ([#181](https://github.com/juwel-development/LIB-design-system/issues/181)) ([7bb1b50](https://github.com/juwel-development/LIB-design-system/commit/7bb1b50988880b1c0cd369de294533df75d514c2))
* **pane:** add opt-in page frame ([#183](https://github.com/juwel-development/LIB-design-system/issues/183)) ([9df4753](https://github.com/juwel-development/LIB-design-system/commit/9df475362bbc4ebd0c055fad1085585ba30c50fe))
* **stepper:** add opt-in inline presentation ([#182](https://github.com/juwel-development/LIB-design-system/issues/182)) ([e3c667f](https://github.com/juwel-development/LIB-design-system/commit/e3c667fb355fae6fdd53f92eb4d895e11e8d753a))


### NOTE

* **choices:** Existing tiles consumers now see the marker beside the name under the image.
Tiles are shorter; text-only tiles keep their gallery column width.
* **stepper:** Stepper.List accepts presentation="inline" for markers beside step text without connectors.
The default remains stacked; inline selection adds selected-surface to the existing bottom bar.
* **pane:** Pane.Root accepts frame="page" for a flush bounded content area with no border or box inset.
A present Foot gains a rule above its content; frame="panel" remains the default.

# [4.7.0](https://github.com/juwel-development/LIB-design-system/compare/v4.6.0...v4.7.0) (2026-11-16)


### Bug Fixes

* **choices:** keep tile markers clear of labels ([5c4abef](https://github.com/juwel-development/LIB-design-system/commit/5c4abef57bc136de1917d3a7c405c20ba4be741f))


### Features

* **choices:** add rich labels and image tiles ([#173](https://github.com/juwel-development/LIB-design-system/issues/173)) ([5b0be5e](https://github.com/juwel-development/LIB-design-system/commit/5b0be5e45be3c5ca4f5e9ed48d6ce17c13e6640a))

# Unreleased

### Features

* **choices:** accept rich labels, name dash options with `Choice.name`, and arrange image galleries
  in equal-width `tiles` controlled by the theme's `--choice-tile-min-width` token
  ([#173](https://github.com/juwel-development/LIB-design-system/issues/173)). This additive minor
  feature preserves existing string labels, vertical/wrapping arrangements and selection semantics.
  Tiles reserve space for the themed selection marker so it cannot cover images or names.

# [4.6.0](https://github.com/juwel-development/LIB-design-system/compare/v4.5.0...v4.6.0) (2026-11-15)


### Features

* **figure:** add token-sized artwork presentation ([#172](https://github.com/juwel-development/LIB-design-system/issues/172)) ([ae3b09b](https://github.com/juwel-development/LIB-design-system/commit/ae3b09b553b9a35dcbc1f99ac12951353a8669fc))

# [4.5.0](https://github.com/juwel-development/LIB-design-system/compare/v4.4.0...v4.5.0) (2026-11-07)


### Bug Fixes

* **collapse:** use the native disclosure marker as the indicator ([#170](https://github.com/juwel-development/LIB-design-system/issues/170)) ([2829d09](https://github.com/juwel-development/LIB-design-system/commit/2829d09eea4e1adab42f768184135198c0dae8dd))
* **collapse:** wait for the live update instead of sleeping ([#170](https://github.com/juwel-development/LIB-design-system/issues/170)) ([c4f4319](https://github.com/juwel-development/LIB-design-system/commit/c4f43195dff6b6b02cd007f05391d8b70dabb1cb))


### Features

* **collapse:** add a named disclosure for retained content ([#170](https://github.com/juwel-development/LIB-design-system/issues/170)) ([322e898](https://github.com/juwel-development/LIB-design-system/commit/322e898b45f1a117bfcb36e83a1af26311d4cb12))

# [4.4.0](https://github.com/juwel-development/LIB-design-system/compare/v4.3.0...v4.4.0) (2026-11-07)


### Features

* **pane:** add optional bottom placement for the foot ([#168](https://github.com/juwel-development/LIB-design-system/issues/168)) ([f15dd23](https://github.com/juwel-development/LIB-design-system/commit/f15dd232b49520a1829d0fa75b5e008f49188a93))

# [4.3.0](https://github.com/juwel-development/LIB-design-system/compare/v4.2.1...v4.3.0) (2026-11-06)


### Bug Fixes

* **pane:** measure room again when content above it changes ([#159](https://github.com/juwel-development/LIB-design-system/issues/159)) ([b34f585](https://github.com/juwel-development/LIB-design-system/commit/b34f5856dbfd8bfac4281c1e4f22365fe4e8333d))
* **pane:** watch only the boxes ahead of it for changes above ([#159](https://github.com/juwel-development/LIB-design-system/issues/159)) ([276adb3](https://github.com/juwel-development/LIB-design-system/commit/276adb352424f5e32ac7e10e662029f05df6de5f))
* **screen:** tighten compact spacing review findings ([#158](https://github.com/juwel-development/LIB-design-system/issues/158)) ([510fb9f](https://github.com/juwel-development/LIB-design-system/commit/510fb9f8d845486a06604188a035d79350cec8e7))
* **table:** keep a hidden caption inside the table's box ([#159](https://github.com/juwel-development/LIB-design-system/issues/159)) ([897caa0](https://github.com/juwel-development/LIB-design-system/commit/897caa0a420c0a4013608a9daa9d82a62941b9dd))


### Features

* **screen:** add compact console spacing treatment ([#158](https://github.com/juwel-development/LIB-design-system/issues/158)) ([24dd64e](https://github.com/juwel-development/LIB-design-system/commit/24dd64e16d19f7288ab9f9bc7620880922594ae4))
* **screen:** support content-height regions beside and above bounded panes ([#159](https://github.com/juwel-development/LIB-design-system/issues/159)) ([18d504b](https://github.com/juwel-development/LIB-design-system/commit/18d504bc33aa4609053c93395266311df5ce15de))
* **slider:** show optional consumer-worded value beside the label ([#160](https://github.com/juwel-development/LIB-design-system/issues/160)) ([7f0113c](https://github.com/juwel-development/LIB-design-system/commit/7f0113cae1d063bfb95ee86ed71a97ffdf4e9625))


### NOTE

* **screen:** Screen now releases its whole content into the Shell body when a content-height child is
taller than its remainder: a Stack or unbounded Table as the sole content, a Stack in a filled
ColumnLayout column, or a column head. Before, such content spilled past Screen's box while the
Panes beside it stayed bounded.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

## [4.2.1](https://github.com/juwel-development/LIB-design-system/compare/v4.2.0...v4.2.1) (2026-11-05)


### Bug Fixes

* **table:** skip release checks for unbounded tables ([#157](https://github.com/juwel-development/LIB-design-system/issues/157)) ([3cb9f97](https://github.com/juwel-development/LIB-design-system/commit/3cb9f976ce6a8fcec66d96f22bff54d8c4d0c788))


### NOTE

* **table:** Unbounded Tables with note columns no longer stall tests using jsdom
29.1.1 in deeply nested layouts.

# [4.2.0](https://github.com/juwel-development/LIB-design-system/compare/v4.1.0...v4.2.0) (2026-11-05)


### Bug Fixes

* **column-layout:** settle width feedback and measure changed declarations first ([#153](https://github.com/juwel-development/LIB-design-system/issues/153)) ([b329123](https://github.com/juwel-development/LIB-design-system/commit/b329123e6a2b7513aec2609d7bdd461d3701a362))
* **dialog:** bound nested table confirmations with whole-task fallback ([#154](https://github.com/juwel-development/LIB-design-system/issues/154)) ([07ac047](https://github.com/juwel-development/LIB-design-system/commit/07ac047f77adaa8f2d25e5986fa1dee47b95d438))
* **dialog:** preserve page locking across replacement ([#154](https://github.com/juwel-development/LIB-design-system/issues/154)) ([193cefc](https://github.com/juwel-development/LIB-design-system/commit/193cefc877b2b44306d25588ef9f78f719605c57))
* **pane:** count a row above the pane against its room in a screen ([#153](https://github.com/juwel-development/LIB-design-system/issues/153)) ([031cf68](https://github.com/juwel-development/LIB-design-system/commit/031cf68bef269ee632f1abc4e9e2e61fecb5b2fe))


### Features

* **choices:** add wrapping arrangement and optional descriptions ([#156](https://github.com/juwel-development/LIB-design-system/issues/156)) ([83d49d2](https://github.com/juwel-development/LIB-design-system/commit/83d49d220657a0bd1ffd44e5520c8243d5fed0ff))
* **column-layout:** select among declared arrangements by fit ([#153](https://github.com/juwel-development/LIB-design-system/issues/153)) ([862d84d](https://github.com/juwel-development/LIB-design-system/commit/862d84d343e5f09da567ed8fda38908fa3606dcc))
* **sidebar:** request current section navigation ([#155](https://github.com/juwel-development/LIB-design-system/issues/155)) ([401ea13](https://github.com/juwel-development/LIB-design-system/commit/401ea133ddb0c723a0b64efce6d80731d7fb5323))


### NOTE

* **dialog:** Replacing a Dialog in the same turn now keeps the background locked
and restores its original scrolling behavior when the final task closes.
* **choices:** Choices now wrap long unbroken names and descriptions within the
available width in both arrangements. Empty descriptions no longer render
description content or an accessible-description reference.
* **dialog:** Child-owned Dialog content now bounds a Pane's Table while keeping
its summary and actions visible. When fixed regions and a readable row
cannot fit, the whole dialog scrolls and restores Table scrolling when
space returns. The background document stays locked while a dialog is open.
* **sidebar:** Sidebar now emits onSelect$ when the current entry is activated by
mouse, Enter or Space, as it already does for inactive entries. Consumers
own the meaning of this navigation request and may ignore it when already
at its destination or return from subordinate content through their usual
navigation handler. Active state, draft disposal and focus remain theirs.
* **pane:** a Pane under a filling Tabs row inside Screen now releases to the
enclosing scroll body earlier, before its body is less than a usable line.

Co-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>

# [4.1.0](https://github.com/juwel-development/LIB-design-system/compare/v4.0.0...v4.1.0) (2026-11-04)


### Bug Fixes

* **dialog:** make overflowing frame content keyboard reachable ([0baf692](https://github.com/juwel-development/LIB-design-system/commit/0baf69251158763f409a32d0fd76c18810423bfb))
* **dialog:** observe nested frame content growth for keyboard access ([39e9942](https://github.com/juwel-development/LIB-design-system/commit/39e99421eed6e5a2a8a6483dd69d9eb7ad57c436))
* **screen:** harden allocation review and browser validation ([#151](https://github.com/juwel-development/LIB-design-system/issues/151)) ([28ce3d9](https://github.com/juwel-development/LIB-design-system/commit/28ce3d91daeaffab183828b3c58478d77f340e2d))
* **screen:** restore spacing and optional-body bounds ([#151](https://github.com/juwel-development/LIB-design-system/issues/151)) ([1bd4d1b](https://github.com/juwel-development/LIB-design-system/commit/1bd4d1b0b5a9dde2830e8a8894ee44d5a783d229))


### Features

* **dialog:** reserve the persistent Shell bar with opt-in frame placement ([8b8cdec](https://github.com/juwel-development/LIB-design-system/commit/8b8cdecd498cba157eaa2be32f1f7edba6e0c818))
* **screen:** add bounded main with usable-body fallback ([#151](https://github.com/juwel-development/LIB-design-system/issues/151)) ([06cd3cd](https://github.com/juwel-development/LIB-design-system/commit/06cd3cda526ebcceac98eaefb0376ecabd9b0ce7))
* **screen:** allocate reachable content and opt into viewport stacking ([#151](https://github.com/juwel-development/LIB-design-system/issues/151)) ([c3a2286](https://github.com/juwel-development/LIB-design-system/commit/c3a2286e6dc6077e3530808d95bded7b880f4621))
* **screen:** support headings inside allocated panels ([#152](https://github.com/juwel-development/LIB-design-system/issues/152)) ([fd1648f](https://github.com/juwel-development/LIB-design-system/commit/fd1648f82b1a5d7fbbddab9aef470bb34d542b58))


### Reverts

* undo unauthorized design-system changes for tickets 150-152 ([c32879f](https://github.com/juwel-development/LIB-design-system/commit/c32879ffbc6b86be56c3ef742b77af2a1be5c449))


### NOTE

* **screen:** Passing undefined as the Screen heading now omits its wrapper and
region gap. Other supplied empty ReactNode values retain their existing
slot behavior.

# [4.0.0](https://github.com/juwel-development/LIB-design-system/compare/v3.11.0...v4.0.0) (2026-11-03)


* feat(tokens)!: remove the legacy ring fallback ([#149](https://github.com/juwel-development/LIB-design-system/issues/149)) ([2d98967](https://github.com/juwel-development/LIB-design-system/commit/2d989675c0aa628ee10449c04e56104229fd2c39))


### Bug Fixes

* **build:** export prebuilt stylesheets without css injection ([#147](https://github.com/juwel-development/LIB-design-system/issues/147)) ([f0082f9](https://github.com/juwel-development/LIB-design-system/commit/f0082f968013779ddd968a1aa7e730ee16273007))
* clamp extreme off-range meter values ([#148](https://github.com/juwel-development/LIB-design-system/issues/148)) ([9d0be35](https://github.com/juwel-development/LIB-design-system/commit/9d0be35cf0182fe51fb0e066f37709198b35b880))
* **pane:** preserve dynamic overflow accessibility ([#141](https://github.com/juwel-development/LIB-design-system/issues/141)) ([6d2b30e](https://github.com/juwel-development/LIB-design-system/commit/6d2b30e0f672e991ed840448122c7fa39af51dec))
* **stepper:** preserve selected shape in forced colours ([7891235](https://github.com/juwel-development/LIB-design-system/commit/7891235b26accb741a86ac421fb1c680b55b3fc3))
* **storybook:** compile preview utilities for [#144](https://github.com/juwel-development/LIB-design-system/issues/144) verification ([94db04f](https://github.com/juwel-development/LIB-design-system/commit/94db04f666ccd21b2ce1ace1be482d87281be312))
* **storybook:** deduplicate merged Tailwind configuration ([397936d](https://github.com/juwel-development/LIB-design-system/commit/397936db6fba32e43e633829a1209a3001f5631e))
* **table:** preserve highlighted row contrast ([#136](https://github.com/juwel-development/LIB-design-system/issues/136)) ([a1fd4a1](https://github.com/juwel-development/LIB-design-system/commit/a1fd4a109bdcb160bbb6eab415b91cadb9967ce3))
* **tokens:** darken the scrim over each surface ([#149](https://github.com/juwel-development/LIB-design-system/issues/149)) ([d69330b](https://github.com/juwel-development/LIB-design-system/commit/d69330b39640a05ca77c679c8683a0a057e6b412))
* **tokens:** lighten dark disabled hover ([#149](https://github.com/juwel-development/LIB-design-system/issues/149)) ([e9319e2](https://github.com/juwel-development/LIB-design-system/commit/e9319e26853e64d4a45dbabde424cedfdcacb032))
* **tokens:** preserve fluid type growth when zooming ([#149](https://github.com/juwel-development/LIB-design-system/issues/149)) ([409a680](https://github.com/juwel-development/LIB-design-system/commit/409a6806a7aac908c57799f05be6827025824a32))
* tolerate off-range values and export error classes ([#148](https://github.com/juwel-development/LIB-design-system/issues/148)) ([8fb36bc](https://github.com/juwel-development/LIB-design-system/commit/8fb36bc67460c659e490c9ec7463e03331dd3942))


### Features

* **button:** add inline link action variant ([#130](https://github.com/juwel-development/LIB-design-system/issues/130)) ([84ca9cb](https://github.com/juwel-development/LIB-design-system/commit/84ca9cb12ef1f9a72ab83a5508a333c4b1e265a6))
* **callout:** add status-toned content block [#131](https://github.com/juwel-development/LIB-design-system/issues/131) ([c62c225](https://github.com/juwel-development/LIB-design-system/commit/c62c225845c7facac9e2b61dd707a985f37ab76b))
* **column-layout:** cap themed column allocations ([#139](https://github.com/juwel-development/LIB-design-system/issues/139)) ([369d6ca](https://github.com/juwel-development/LIB-design-system/commit/369d6ca9c734d040551278aa5a57395295221e51))
* **column-layout:** fill allocated column height ([#145](https://github.com/juwel-development/LIB-design-system/issues/145)) ([76bd471](https://github.com/juwel-development/LIB-design-system/commit/76bd4719f063fae70e74e6d76126d26411d3646f))
* **icon:** add filled dot drawing ([#134](https://github.com/juwel-development/LIB-design-system/issues/134)) ([13568b0](https://github.com/juwel-development/LIB-design-system/commit/13568b0601771f3323f153a26cbe30bc7031b520))
* **pane:** add bounded head body and foot layout ([#141](https://github.com/juwel-development/LIB-design-system/issues/141)) ([4a9c92d](https://github.com/juwel-development/LIB-design-system/commit/4a9c92deae729d5b73d37c97794ebd2d61c24237))
* **prose:** add whole-block letter treatment ([#128](https://github.com/juwel-development/LIB-design-system/issues/128)) ([1d73aae](https://github.com/juwel-development/LIB-design-system/commit/1d73aaed7886ef07112596efe3bfe6c7f560e38e))
* **rule:** separate content blocks with a decorative hairline ([#129](https://github.com/juwel-development/LIB-design-system/issues/129)) ([96bce14](https://github.com/juwel-development/LIB-design-system/commit/96bce1468852115edd0f330640d3f472e0f7b8ab))
* **shell:** bound console screens to the viewport ([#140](https://github.com/juwel-development/LIB-design-system/issues/140)) ([f223e8a](https://github.com/juwel-development/LIB-design-system/commit/f223e8a411ab0ecc0793d36c6ed7ad6a70b64432))
* **stepper:** add controlled connected form steps ([#143](https://github.com/juwel-development/LIB-design-system/issues/143)) ([7c5589b](https://github.com/juwel-development/LIB-design-system/commit/7c5589b177074e91389eb290f5ad622f57695d82))
* **switch:** add controlled immediate setting for [#137](https://github.com/juwel-development/LIB-design-system/issues/137) ([7054327](https://github.com/juwel-development/LIB-design-system/commit/705432788dbcf5f53f3b24a5f8b6b3e93ed81f1d))
* **table:** add bounded scrolling and pinned headers ([#142](https://github.com/juwel-development/LIB-design-system/issues/142)) ([5a1b21c](https://github.com/juwel-development/LIB-design-system/commit/5a1b21cfc392ba46f57ebd6e6a36a2af16bd9e2c))
* **table:** add compound icons and content-sized action columns ([#144](https://github.com/juwel-development/LIB-design-system/issues/144)) ([daa269c](https://github.com/juwel-development/LIB-design-system/commit/daa269c4603f2583a43f11c15a4db38dc6103617))
* **table:** add opt-in selected row surface ([#136](https://github.com/juwel-development/LIB-design-system/issues/136)) ([447fc33](https://github.com/juwel-development/LIB-design-system/commit/447fc3328fc150478953191d270fdcd60624fac7))
* **table:** allow visually hidden captions ([#133](https://github.com/juwel-development/LIB-design-system/issues/133)) ([abbac46](https://github.com/juwel-development/LIB-design-system/commit/abbac467d9d5753f7ae5c7acacdf04c6ded9cc3f))
* **tabs:** fill allocated panel height ([#146](https://github.com/juwel-development/LIB-design-system/issues/146)) ([ea50c4c](https://github.com/juwel-development/LIB-design-system/commit/ea50c4c54962075509c9f9f9ea6cbd35bf6a4a98))
* **typography:** add visual strong emphasis for body and note text [#135](https://github.com/juwel-development/LIB-design-system/issues/135) ([d96ff47](https://github.com/juwel-development/LIB-design-system/commit/d96ff47f2c53ad02958462c0a0828281af0e687d))
* **typography:** support opt-in single-line truncation ([#132](https://github.com/juwel-development/LIB-design-system/issues/132)) ([bbce417](https://github.com/juwel-development/LIB-design-system/commit/bbce417a64d7b09f65f9fb08c3afb5b85515380c))


### BREAKING CHANGES

* --color-ring is no longer read; a theme that set it must set
--color-focus-ring instead.
* **build:** import '@juwel-development/design-system/styles.css' once in the host

### NOTE

* **tokens:** Display, title, subtitle and Dialog title sizes now grow more when zooming.
Their minimum and maximum sizes stay unchanged; intermediate viewport sizes may differ.
* **tokens:** Disabled controls now become lighter on hover in the dark theme.
* **tokens:** The dark Dialog scrim now darkens the page surface beneath it.
* Meter now renders extreme finite off-range values at the nearest bound even
when subtracting the configured bounds would overflow.
* Slider and Meter now render finite off-range values at the nearest bound instead
of throwing. Slider keeps the consumer-owned value and emits only when the thumb moves;
Meter retains the raw value in aria-valuenow while clamping its visual fill.
* **shell:** Sidebar navigation in padded scrollports now uses the available content
height, keeping its final entries inside the visible body.

# [3.11.0](https://github.com/juwel-development/LIB-design-system/compare/v3.10.0...v3.11.0) (2026-10-05)


### Features

* **icon:** add bin and bubble drawings, a named status mark and tones ([#126](https://github.com/juwel-development/LIB-design-system/issues/126)) ([6e6f78a](https://github.com/juwel-development/LIB-design-system/commit/6e6f78a345c1cf17d21410cc35f3df5bbe976b7b))

# [3.10.0](https://github.com/juwel-development/LIB-design-system/compare/v3.9.1...v3.10.0) (2026-10-03)


### Bug Fixes

* **box:** treat an empty name as no name and prove key pass-through ([#117](https://github.com/juwel-development/LIB-design-system/issues/117)) ([1b86e1b](https://github.com/juwel-development/LIB-design-system/commit/1b86e1b0c67fef2f99d9716bc6bb7921799c7362))
* **definition-list:** apply the [#123](https://github.com/juwel-development/LIB-design-system/issues/123) review's standards and spec findings ([4726e82](https://github.com/juwel-development/LIB-design-system/commit/4726e827627c15b2d2b7b8dda188a26cecb545a1)), closes [#115](https://github.com/juwel-development/LIB-design-system/issues/115)
* **definition-list:** keep dialog layout responsive and remove task artifacts ([27d3a9c](https://github.com/juwel-development/LIB-design-system/commit/27d3a9cc890608b116216fec36d592a1ca8f1726))
* **definition-list:** preserve column spacing across stylesheet entries ([28a099b](https://github.com/juwel-development/LIB-design-system/commit/28a099b17892ffc50464511ade5e9f7ba15131d4))
* **field-row:** re-align when only a field's label changes height ([#118](https://github.com/juwel-development/LIB-design-system/issues/118)) ([4e214e2](https://github.com/juwel-development/LIB-design-system/commit/4e214e2bf5469843176668635e80b26e5ed2e6f0))
* **header:** apply the [#125](https://github.com/juwel-development/LIB-design-system/issues/125) review's spec and standards findings ([77cef9b](https://github.com/juwel-development/LIB-design-system/commit/77cef9b769685455cab24cfc9baf57b272cc9514)), closes [#119](https://github.com/juwel-development/LIB-design-system/issues/119)
* keep a scroll surface reachable while it holds focus, and tidy the [#114](https://github.com/juwel-development/LIB-design-system/issues/114) review findings ([1375345](https://github.com/juwel-development/LIB-design-system/commit/13753456b75f714a148c2a3ea6155eba43522d20))
* **release:** keep generated notes out of the release commit ([6203b00](https://github.com/juwel-development/LIB-design-system/commit/6203b007ff25816dd01dd14ab9526a5126df8566))
* **sidebar:** wrap long translated labels inside the navigation track ([#122](https://github.com/juwel-development/LIB-design-system/issues/122)) ([89a04cc](https://github.com/juwel-development/LIB-design-system/commit/89a04ccce159c57b99061fc6d7c7751e545b86aa))
* **table:** apply the [#113](https://github.com/juwel-development/LIB-design-system/issues/113) review's standards and spec findings ([b179fbb](https://github.com/juwel-development/LIB-design-system/commit/b179fbbf167b0f3a7cc0f5ef3d5354b38b15552c))
* **table:** state table roles explicitly and prove header/body alignment in the [#115](https://github.com/juwel-development/LIB-design-system/issues/115) stories ([2c48521](https://github.com/juwel-development/LIB-design-system/commit/2c485216bfef461d748c32b9062ddd9382665d2e))


### Documentation

* **button:** record the [#119](https://github.com/juwel-development/LIB-design-system/issues/119) review, fixes and browser evidence ([cdfee6d](https://github.com/juwel-development/LIB-design-system/commit/cdfee6d3b97639546ff2d1e41d255c4e559d6ab4))


### Features

* **box:** add the bounded content group with a themed inset ([#117](https://github.com/juwel-development/LIB-design-system/issues/117)) ([5992222](https://github.com/juwel-development/LIB-design-system/commit/599222237bfe924cb265a088a1b63e2830791b61))
* **button:** add outline and destructive variants, inline fit and wrapping labels ([#119](https://github.com/juwel-development/LIB-design-system/issues/119)) ([56e7359](https://github.com/juwel-development/LIB-design-system/commit/56e735952728fe25ab64c8a95924bdfbf4adee65)), closes [#114](https://github.com/juwel-development/LIB-design-system/issues/114)
* **button:** ship the approved [#119](https://github.com/juwel-development/LIB-design-system/issues/119) contract - outlined, filled destructive, yielding floor ([f6492b7](https://github.com/juwel-development/LIB-design-system/commit/f6492b7e20e37ccc2f9f98c46b700598a835e37b))
* **column-layout:** add the proportional column arrangement that stacks all or none ([#116](https://github.com/juwel-development/LIB-design-system/issues/116)) ([c33658e](https://github.com/juwel-development/LIB-design-system/commit/c33658e9b2a2b232ccfd1de198dd012972da26a7))
* composable table actions, sort icons, plain buttons and ScrollContainer ([#114](https://github.com/juwel-development/LIB-design-system/issues/114)) ([787ea50](https://github.com/juwel-development/LIB-design-system/commit/787ea50728b799a7df63046a3f77db32b46af62b))
* **definition-list:** add compact density with container-aware columns ([#123](https://github.com/juwel-development/LIB-design-system/issues/123)) ([606aca3](https://github.com/juwel-development/LIB-design-system/commit/606aca38021fea11e0511cacc73a4ffd3dd528b6))
* **definition-list:** allocate the columns per list and fit them to the container ([#123](https://github.com/juwel-development/LIB-design-system/issues/123)) ([f312f0a](https://github.com/juwel-development/LIB-design-system/commit/f312f0a6f9b4760e4bc54ec794ba7e12dc6835a0))
* **field-row:** add the control-aligned row of fields and trailing actions ([#118](https://github.com/juwel-development/LIB-design-system/issues/118)) ([c83ceb5](https://github.com/juwel-development/LIB-design-system/commit/c83ceb540ff398f5039881cc81acc3a1ffef207f))
* **header:** add status and action slots outside the nav landmark ([#125](https://github.com/juwel-development/LIB-design-system/issues/125)) ([cd5081a](https://github.com/juwel-development/LIB-design-system/commit/cd5081a8aea9aba5ab8c0f5d761ea92b2a3a99a6))
* **table:** column allocations and per-table density on Table.Root ([#115](https://github.com/juwel-development/LIB-design-system/issues/115)) ([2bddabb](https://github.com/juwel-development/LIB-design-system/commit/2bddabba97a679dc9f4843fec5146f7e29410b94))
* **table:** selectable rows with independent activation on `Table.Row` ([#113](https://github.com/juwel-development/LIB-design-system/issues/113)) ([3e0cc29](https://github.com/juwel-development/LIB-design-system/commit/3e0cc2986b1bffc29c953277a10b5637ea9201f1))
* **tabs:** wrap label text inside one scrolling row and accept rich labels ([#121](https://github.com/juwel-development/LIB-design-system/issues/121)) ([9a75c0b](https://github.com/juwel-development/LIB-design-system/commit/9a75c0b7ee460afc0388fde3f5fe4bd4b7f1eed9))
* **tabs:** wrap long labels on request and name the separation contract ([#121](https://github.com/juwel-development/LIB-design-system/issues/121)) ([10386b5](https://github.com/juwel-development/LIB-design-system/commit/10386b51e27bb91df09e6ad240d39a09094a1e7c))
* **theme:** add the error fill's hover and ink roles and lift the dark secondary ([#119](https://github.com/juwel-development/LIB-design-system/issues/119)) ([cd7c922](https://github.com/juwel-development/LIB-design-system/commit/cd7c9221269efd97a66f4c68605af916681d2054))
* **typography:** add heading and control family roles ([#120](https://github.com/juwel-development/LIB-design-system/issues/120)) ([8a3f771](https://github.com/juwel-development/LIB-design-system/commit/8a3f77153b0f8b42fc00112177fc30fafe3b9d4d))
* **typography:** add the body family role and resolve all three where the text is ([#120](https://github.com/juwel-development/LIB-design-system/issues/120)) ([5014974](https://github.com/juwel-development/LIB-design-system/commit/50149749a68af159c5bcec73dfbe622f0704a4f6))


### NOTE

* **header:** footer is owed. The status/action bar reserves no standing floor: the
readout starts at the start content edge, the control sits at the end edge,
and a slot the caller named but withheld (`action={ready && <Button/>}`)
keeps the bar in that mode without an empty box. The readout wraps unbroken
wording (`wrap-anywhere`) and the action slot no longer refuses to shrink, so
* **definition-list:** A comfortable (default) DefinitionList now measures its own width instead of the viewport.
Its two columns open where both column minimums fit, one region gap plus 27rem at the defaults,
and stack otherwise, in a 1:2 split with the column gap on --space-region; this replaces the 64rem
viewport switch, the fixed 16rem term track and the 3rem gap. Nothing a consumer wrote stops
working.

Co-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>
* **tabs:** A tab label now wraps inside its tab as the row narrows, down to its longest word, before
the row scrolls horizontally. Rows that had room keep one line as before.

Co-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>
* **button:** pointing here.

Co-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>
* **button:** The faced Button variants' minimum width now yields to a holder narrower than it: such a
button shrinks and wraps its label instead of overflowing. In a holder sized to its own content
(an auto grid track, a table cell, an inline wrapper) the floor does not apply and the button
takes its content width.
* **button:** A word wider than its Button breaks inside the word instead of running past the edge, and
the filled variants draw a one-pixel boundary under forced colours only.

Co-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>
* **theme:** `PaletteTokens` gains two optional roles, `errorHover` and `errorForeground`, rendered
as `--color-error-hover` and `--color-error-foreground` with defaults tuned for the shipped
`error`. A palette object without them keeps compiling; a theme that re-points `--color-error`
should re-point both alongside it.
* **theme:** The dark `secondary` fill moves from `#0284c7` to `#0ea5e9` and `secondaryHover` from
`#0ea5e9` to `#38bdf8`, so `secondary` clears 4.5:1 as text on the dark surface. Dark secondary
buttons render one ramp step lighter; the light values are unchanged.

Co-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>
* A Table with no note column now draws the library's shared focus ring on its scroll region
instead of the browser's default outline. The region, its name and its tab stop are as before.

Co-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>
* **button:** a Button label now wraps where its holder is narrower than the words, where it
used to run on one line past the holder's edge. A short label in a wide row renders
exactly as before.

Co-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>
* With a note column, Table's wrapper now scrolls residual horizontal overflow and, only
while the table overflows it, becomes a group named by the caption with a tab stop. A table
that fits renders exactly as before.

Co-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>

## [3.9.1](https://github.com/juwel-development/LIB-design-system/compare/v3.9.0...v3.9.1) (2026-09-28)


### Bug Fixes

* **slider:** render the label visibly and associate it, the way Input does ([#112](https://github.com/juwel-development/LIB-design-system/issues/112)) ([57791cb](https://github.com/juwel-development/LIB-design-system/commit/57791cb16da350fe49b90df3e7d77518d7a75356))

# [3.9.0](https://github.com/juwel-development/LIB-design-system/compare/v3.8.0...v3.9.0) (2026-09-28)


### Bug Fixes

* **multiselect:** keep outside presses off the trigger and paint Root from one recipe ([#110](https://github.com/juwel-development/LIB-design-system/issues/110)) ([7ccb403](https://github.com/juwel-development/LIB-design-system/commit/7ccb403f69a93686f88e6a8c068a352c77217be4))


### Features

* **multiselect:** add the compact multi-selection dropdown ([#110](https://github.com/juwel-development/LIB-design-system/issues/110)) ([23c396c](https://github.com/juwel-development/LIB-design-system/commit/23c396c7c1653edb3dec13b4b6e5ff263f63e672))
* **number-input:** add a text-preserving numeric entry field ([#111](https://github.com/juwel-development/LIB-design-system/issues/111)) ([ff6115a](https://github.com/juwel-development/LIB-design-system/commit/ff6115ad2aad9e2a9b0a64c383a7c098d79e52cf))

# [3.8.0](https://github.com/juwel-development/LIB-design-system/compare/v3.7.0...v3.8.0) (2026-09-12)


### Bug Fixes

* **select:** replace unpublished API with compound members ([#109](https://github.com/juwel-development/LIB-design-system/issues/109)) ([4aaef55](https://github.com/juwel-development/LIB-design-system/commit/4aaef557157010d60762060a4a3814304afb72c3))


### Features

* **select:** add an accessible native single-select field ([2b139fb](https://github.com/juwel-development/LIB-design-system/commit/2b139fb68287f678a8a3d067a19933c564b92b97))

# [3.7.0](https://github.com/juwel-development/LIB-design-system/compare/v3.6.0...v3.7.0) (2026-09-07)


### Features

* **choices:** add the controlled radio-choice rows control ([#108](https://github.com/juwel-development/LIB-design-system/issues/108)) ([a70cc3c](https://github.com/juwel-development/LIB-design-system/commit/a70cc3cd7877cb4d66fbbbd17416a2665f63b1ec))

# [3.6.0](https://github.com/juwel-development/LIB-design-system/compare/v3.5.0...v3.6.0) (2026-09-07)


### Bug Fixes

* **dialog:** guard the queued native close against a superseded presentation ([0cb1b6c](https://github.com/juwel-development/LIB-design-system/commit/0cb1b6ce2ca741b289026231c1bac0b6bcca0b09))
* **dialog:** tighten focus capture and ARIA wiring from [#107](https://github.com/juwel-development/LIB-design-system/issues/107) review ([85b27cc](https://github.com/juwel-development/LIB-design-system/commit/85b27cc11bc37622acad92264725ca33708d5b3f))


### Documentation

* record the scrim palette migration and the second-pass review dispositions ([a913185](https://github.com/juwel-development/LIB-design-system/commit/a913185bd2cdb39c6cf9e867027a74d7ab6b1080))


### Features

* **dialog:** add compound Dialog on the native modal contract ([#107](https://github.com/juwel-development/LIB-design-system/issues/107)) ([7869330](https://github.com/juwel-development/LIB-design-system/commit/7869330ae45fd7d1d581de3664c56ae452da7c0b))


### NOTE

* `PaletteTokens` gains a required `scrim` role with the Dialog
minor. A consumer constructing its own palette object of this type must
add a `scrim` colour - an `rgb(r g b / a)` value whose alpha is part of
the role; the shipped themes use `rgb(15 23 42 / 0.5)`. Spreading
`light`/`dark` and overriding is unaffected, and a CSS theme that only
overrides the generated custom properties inherits the default.

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_0168o57GtpS93t2DiFvE3jdd
* **dialog:** The theme contract gains re-pointable names with working
defaults: --color-scrim (its alpha is part of the colour, default
rgb(15 23 42 / 0.5) in both themes), --scrim-blur (default 0),
--radius-dialog (0.375rem, independent of --radius-control),
--text-dialog-title/--leading-dialog-title (subtitle's values as an
independent role) and --elevation-floating (shadow-lg's value).
Existing themes render the new Dialog without any change.

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01C6SWyQh4py62MzAhho87Hb

# [3.5.0](https://github.com/juwel-development/LIB-design-system/compare/v3.4.0...v3.5.0) (2026-09-06)


### Features

* **typography:** expose status tones ([#106](https://github.com/juwel-development/LIB-design-system/issues/106)) ([9aff895](https://github.com/juwel-development/LIB-design-system/commit/9aff89502eb9e02a56bb5eed7889179ef2637ed5))

# [3.4.0](https://github.com/juwel-development/LIB-design-system/compare/v3.3.0...v3.4.0) (2026-09-06)


### Bug Fixes

* **slider:** align the control with the [#104](https://github.com/juwel-development/LIB-design-system/issues/104) agent brief ([7f4d465](https://github.com/juwel-development/LIB-design-system/commit/7f4d46566f6425d5e6b519e6c1d4703901a2ae52))


### Features

* **meter:** add read-only Meter display with depletion treatment ([#105](https://github.com/juwel-development/LIB-design-system/issues/105)) ([fd797f8](https://github.com/juwel-development/LIB-design-system/commit/fd797f84ef7516b86f22cdb548c66a176735404a))
* **slider:** set one value on a fixed operating range ([#104](https://github.com/juwel-development/LIB-design-system/issues/104)) ([8590217](https://github.com/juwel-development/LIB-design-system/commit/8590217ca842aa9f98895a6c679c956876ff94e8))

# [3.3.0](https://github.com/juwel-development/LIB-design-system/compare/v3.2.0...v3.3.0) (2026-09-06)


### Bug Fixes

* **sidebar:** cap navigation to its scrolling area ([#101](https://github.com/juwel-development/LIB-design-system/issues/101)) ([f545323](https://github.com/juwel-development/LIB-design-system/commit/f54532370bae2f6e26a8906a3b59c5fddd5a7cf2))
* **stack:** reach the action bound inside Cover's shrink-to-fit slot ([#99](https://github.com/juwel-development/LIB-design-system/issues/99)) ([a57f082](https://github.com/juwel-development/LIB-design-system/commit/a57f082c5108f3b0efd98a669a2e976d38a55b86))
* **tabs:** preserve arbitrary values and reveal focused tabs ([#102](https://github.com/juwel-development/LIB-design-system/issues/102)) ([3ad22a2](https://github.com/juwel-development/LIB-design-system/commit/3ad22a20521fcf838cb6371852580afaea36e0c2))


### Features

* **collection:** add freely composed vertical items ([#103](https://github.com/juwel-development/LIB-design-system/issues/103)) ([56d39be](https://github.com/juwel-development/LIB-design-system/commit/56d39beaeccffa37cae284fc9a9c86c4af712774))
* **sidebar:** add the standing application navigation beside the content ([#101](https://github.com/juwel-development/LIB-design-system/issues/101)) ([804d4b6](https://github.com/juwel-development/LIB-design-system/commit/804d4b62d5727158106db4f537f521fe1236b385))
* **stack:** add inherited text alignment ([#100](https://github.com/juwel-development/LIB-design-system/issues/100)) ([9358fdb](https://github.com/juwel-development/LIB-design-system/commit/9358fdbf2d908145f713d7d6abe30f586defe3f8))
* **tabs:** add the controlled tabs the roster lacked ([#102](https://github.com/juwel-development/LIB-design-system/issues/102)) ([283a743](https://github.com/juwel-development/LIB-design-system/commit/283a74390fd7b2f419433db221c8b109d56d9c4f))

# [3.2.0](https://github.com/juwel-development/LIB-design-system/compare/v3.1.0...v3.2.0) (2026-09-05)


### Bug Fixes

* **cover:** guard the foot against nothing-to-render nodes and trim over-budget comments ([#96](https://github.com/juwel-development/LIB-design-system/issues/96)) ([3363263](https://github.com/juwel-development/LIB-design-system/commit/3363263496ea7f807de15cb62b7a5012ee95f709))


### Features

* **cover:** add the screen frame the roster lacked ([#96](https://github.com/juwel-development/LIB-design-system/issues/96)) ([bb61468](https://github.com/juwel-development/LIB-design-system/commit/bb61468e06ca2864cef6fdc74bf194c5f2cb7108))
* **stack:** name the action column and bound Stack to it ([#97](https://github.com/juwel-development/LIB-design-system/issues/97)) ([4479812](https://github.com/juwel-development/LIB-design-system/commit/4479812d00bd60dd3e5432951ffc79f98e475ec0))

# [3.1.0](https://github.com/juwel-development/LIB-design-system/compare/v3.0.0...v3.1.0) (2026-08-18)


### Bug Fixes

* **figure:** treat a switched-off overlay as absent, not as a slot to wrap ([ef9ea2d](https://github.com/juwel-development/LIB-design-system/commit/ef9ea2de801d9ddc837a8916319e60d009198800))
* **form:** publish the annotation resize, and cite ADR 0004 rather than restate it ([648e976](https://github.com/juwel-development/LIB-design-system/commit/648e976808864194023bd926cc95630e4c54592a)), closes [#79](https://github.com/juwel-development/LIB-design-system/issues/79)
* **form:** size the annotations from the small type role ([b327a9f](https://github.com/juwel-development/LIB-design-system/commit/b327a9f88a79ae8f980681f6b95160fef6f4eef1)), closes [#79](https://github.com/juwel-development/LIB-design-system/issues/79)
* **form:** treat a note that renders nothing as no note ([70deb14](https://github.com/juwel-development/LIB-design-system/commit/70deb1489bdc0adf01ad4417a52e2bafd7d232cf)), closes [#86](https://github.com/juwel-development/LIB-design-system/issues/86)
* **header:** state the fill rule that actually holds, and drop the second recipe ([fb5acf6](https://github.com/juwel-development/LIB-design-system/commit/fb5acf6f1689df691be450b316e1ce3b2c6f121b))
* **interaction:** size the field, its label and the button at the body role ([38ce222](https://github.com/juwel-development/LIB-design-system/commit/38ce222d1fc308d7840730472652cccfb905a3a8))
* **review:** narrow Link's face assertion and sort note against note in ADR 0004 ([c03a801](https://github.com/juwel-development/LIB-design-system/commit/c03a80193026aa1e3605940d5ea51537b8fb0137))
* **theme:** let the button ink follow the theme so every fill clears 4.5:1 ([#93](https://github.com/juwel-development/LIB-design-system/issues/93)) ([757c932](https://github.com/juwel-development/LIB-design-system/commit/757c932a8d54dbc7715d9fd45bf49ed55b2fe642))
* **tokens:** constrain the primary and secondary fills to 3:1 against surface ([72c27fc](https://github.com/juwel-development/LIB-design-system/commit/72c27fcf5af19bc412a68eb7fab7798943ff7366)), closes [#0895d8](https://github.com/juwel-development/LIB-design-system/issues/0895d8) [#0284c7](https://github.com/juwel-development/LIB-design-system/issues/0284c7) [#78](https://github.com/juwel-development/LIB-design-system/issues/78)
* **typography:** correct Note's recorded reasoning and tighten its weight pin ([#77](https://github.com/juwel-development/LIB-design-system/issues/77)) ([8f6a5a4](https://github.com/juwel-development/LIB-design-system/commit/8f6a5a42fe47f66f84e58a9c60c3e79a0a602120))
* **typography:** declare a family face on every text-bearing element in Interaction and Form ([7aa1655](https://github.com/juwel-development/LIB-design-system/commit/7aa1655f16ce6d613279ebec90abce8c511dead7))


### chore

* publish the notes deferred from [#84](https://github.com/juwel-development/LIB-design-system/issues/84), [#87](https://github.com/juwel-development/LIB-design-system/issues/87) and [#81](https://github.com/juwel-development/LIB-design-system/issues/81) ([22f7bea](https://github.com/juwel-development/LIB-design-system/commit/22f7beae5af146e4a22165959137aef115d1ea56)), closes [#94](https://github.com/juwel-development/LIB-design-system/issues/94)


### Features

* **arrangement:** add Cluster, a wrapping baseline-aligned row ([#76](https://github.com/juwel-development/LIB-design-system/issues/76)) ([f519bbb](https://github.com/juwel-development/LIB-design-system/commit/f519bbb9c5e79ce569e53808cacc278f461f50d8))
* **arrangement:** add Stack, a measure-bounded vertical stack ([#75](https://github.com/juwel-development/LIB-design-system/issues/75)) ([6450cd6](https://github.com/juwel-development/LIB-design-system/commit/6450cd6fc7a698b03ca7ba26f6fa583522cdc641))
* **figure:** give the image frame an overlay slot ([#85](https://github.com/juwel-development/LIB-design-system/issues/85)) ([c2c8a3d](https://github.com/juwel-development/LIB-design-system/commit/c2c8a3d43a95c1bea787a357e5d91693b7860d0d))
* **form:** widen the note to a ReactNode ([47ba18a](https://github.com/juwel-development/LIB-design-system/commit/47ba18aa17c260db01bf6440bc7156678f73eda1)), closes [#86](https://github.com/juwel-development/LIB-design-system/issues/86)
* **header:** floor the standing slot at the nav's own line box ([46c4733](https://github.com/juwel-development/LIB-design-system/commit/46c4733ed1f168ec418b1e63295c99c387bcde57))
* **section:** make the section a positioning context for consumer decoration ([5cb7a2e](https://github.com/juwel-development/LIB-design-system/commit/5cb7a2ec45369edf8089de19533c7f96488df435)), closes [#84](https://github.com/juwel-development/LIB-design-system/issues/84)
* **typography:** add Note, the small annotation paragraph ([#77](https://github.com/juwel-development/LIB-design-system/issues/77)) ([1d3a5b2](https://github.com/juwel-development/LIB-design-system/commit/1d3a5b20417426cd688af281fc54ec48451c3168)), closes [#79](https://github.com/juwel-development/LIB-design-system/issues/79) [#86](https://github.com/juwel-development/LIB-design-system/issues/86) [#90](https://github.com/juwel-development/LIB-design-system/issues/90)
* **typography:** bound H1 at the display measure ([c55eba1](https://github.com/juwel-development/LIB-design-system/commit/c55eba109341d865a5ceca22da6f4b845b054632)), closes [#94](https://github.com/juwel-development/LIB-design-system/issues/94)


### NOTE

* An absolutely-positioned descendant of a `Section` (#84) that was previously
anchored to an outer ancestor now anchors to the section instead — silently, with no error.
* `H1` (#87) now carries a display measure, so an unbounded display heading becomes
bounded.
* `Header`'s standing slot (#81) gains a floor, so a shorter standing element no
longer shrinks the bar.

# [3.0.0](https://github.com/juwel-development/LIB-design-system/compare/v2.1.1...v3.0.0) (2026-08-17)


* feat(form)!: word the optional marker through a prop ([5886d8a](https://github.com/juwel-development/LIB-design-system/commit/5886d8a485996fc6c3901dbab9ce913e8dfa6f4f)), closes [#74](https://github.com/juwel-development/LIB-design-system/issues/74)


### BREAKING CHANGES

* a non-required Input or TextArea no longer renders an `optional` marker by itself.
A consumer that wants one passes `optionalLabel` with its own translated wording.

## [2.1.1](https://github.com/juwel-development/LIB-design-system/compare/v2.1.0...v2.1.1) (2026-08-16)


### Bug Fixes

* **checklist:** reshape the item marker into a chevron ([ec33105](https://github.com/juwel-development/LIB-design-system/commit/ec33105bbd06408f0bef65488b0528ce3ac1de5a)), closes [#72](https://github.com/juwel-development/LIB-design-system/issues/72)

# [2.1.0](https://github.com/juwel-development/LIB-design-system/compare/v2.0.0...v2.1.0) (2026-08-14)


### Features

* **button:** lift the primary/secondary width floor onto a token ([f593e2e](https://github.com/juwel-development/LIB-design-system/commit/f593e2e2fd95e7f638e37e3c877d94f29fdf9975)), closes [#61](https://github.com/juwel-development/LIB-design-system/issues/61)
* **form:** add reset$ to clear Input and TextArea in place ([7cfbad8](https://github.com/juwel-development/LIB-design-system/commit/7cfbad894d5670126accfd416629d9229b3073ea)), closes [#64](https://github.com/juwel-development/LIB-design-system/issues/64)
* **tokens:** add opt-in light-only and dark-only CSS exports ([5826d45](https://github.com/juwel-development/LIB-design-system/commit/5826d45a6cd2d550009b31897cd5ce9c50b4b9fd)), closes [#62](https://github.com/juwel-development/LIB-design-system/issues/62)

# [2.0.0](https://github.com/juwel-development/LIB-design-system/compare/v1.1.0...v2.0.0) (2026-08-11)


* feat(table)!: add the Table compound primitive and a rule palette role ([6e38f8a](https://github.com/juwel-development/LIB-design-system/commit/6e38f8af845980fab5c7d50ca011e8a416e1904a)), closes [#12](https://github.com/juwel-development/LIB-design-system/issues/12)
* feat(typography)!: scope the optical correction to title and above ([659a4d1](https://github.com/juwel-development/LIB-design-system/commit/659a4d1c2f192612c01bee0dba0c4a39f3cb319d)), closes [#57](https://github.com/juwel-development/LIB-design-system/issues/57)
* fix(tokens)!: collapse the per-variant focus rings to one constrained token ([ff42333](https://github.com/juwel-development/LIB-design-system/commit/ff423334711189550b1cb3626282230fd26afcfc)), closes [#4](https://github.com/juwel-development/LIB-design-system/issues/4)
* refactor(components)!: keep props interfaces local to their component ([1620ef6](https://github.com/juwel-development/LIB-design-system/commit/1620ef617d9024e1d5f32b1c9c3dedf7ae1ecc98)), closes [#36](https://github.com/juwel-development/LIB-design-system/issues/36)


### Bug Fixes

* **build:** scope vitest discovery to this tree's src ([89798fd](https://github.com/juwel-development/LIB-design-system/commit/89798fd4422fa10813ee91c73c4ed59d0efd1e37)), closes [#35](https://github.com/juwel-development/LIB-design-system/issues/35)
* **button:** draw ghost's hover underline from the underline tokens ([1f57b30](https://github.com/juwel-development/LIB-design-system/commit/1f57b3094292688b14c47c076d46897d910b0642)), closes [#52](https://github.com/juwel-development/LIB-design-system/issues/52)
* **ci:** compute the release preview without npm credentials ([69c47e5](https://github.com/juwel-development/LIB-design-system/commit/69c47e557ba80f135c30f7546e8acfe51293089a))
* **ci:** let the release preview read its own version ([9446d57](https://github.com/juwel-development/LIB-design-system/commit/9446d57d99eac1739b56f084f0f2899ad0e37311))


### Documentation

* record ILinkProps in the breaking list ([1a6ad2e](https://github.com/juwel-development/LIB-design-system/commit/1a6ad2ea7e1005b4ae340598d424c735a1dceb0b))


### Features

* **brandmark:** add the Brandmark primitive that names a consumer-supplied mark ([af5f34d](https://github.com/juwel-development/LIB-design-system/commit/af5f34d4506e360f79a644870e3cc24d40cd1f24)), closes [#16](https://github.com/juwel-development/LIB-design-system/issues/16)
* **checklist:** add the Checklist compound list and the tick dimension tokens ([45087dd](https://github.com/juwel-development/LIB-design-system/commit/45087dd90100f1d95d990ec81b7b4da695948af2)), closes [#13](https://github.com/juwel-development/LIB-design-system/issues/13)
* **definition-list:** add the DefinitionList compound primitive ([2d9acfd](https://github.com/juwel-development/LIB-design-system/commit/2d9acfdd701b70038185fac3fa44a3cc3eaaeff5)), closes [#11](https://github.com/juwel-development/LIB-design-system/issues/11)
* **eyebrow:** add the Eyebrow label primitive ([c61ee6b](https://github.com/juwel-development/LIB-design-system/commit/c61ee6bc4910138ab92a62ef98e7da2936ae4b11)), closes [#8](https://github.com/juwel-development/LIB-design-system/issues/8)
* **figure:** add the aspect-locked image frame with a focal point and caption ([7d2db88](https://github.com/juwel-development/LIB-design-system/commit/7d2db88b74d9aed4ce8a18b023d4250a3dd83571)), closes [#20](https://github.com/juwel-development/LIB-design-system/issues/20)
* **footer:** add the shell's bottom edge as a frame with one opaque slot ([d86f8aa](https://github.com/juwel-development/LIB-design-system/commit/d86f8aa8617b2a5ce8d2fd31cfb9b3fc790a4cad)), closes [#15](https://github.com/juwel-development/LIB-design-system/issues/15)
* **form:** add Input and TextArea labelled text controls ([d0f78ca](https://github.com/juwel-development/LIB-design-system/commit/d0f78ca938d8cc4be453931f640ccc45eb5f42d6)), closes [#5](https://github.com/juwel-development/LIB-design-system/issues/5)
* **form:** add the driver-agnostic Form container and a spacing token contract ([482f423](https://github.com/juwel-development/LIB-design-system/commit/482f423be2a2dac4d1830e2e7ceabd305eb13fcc)), closes [#6](https://github.com/juwel-development/LIB-design-system/issues/6)
* **header:** add the shell's top edge with a standing link and a nav ([945195e](https://github.com/juwel-development/LIB-design-system/commit/945195eeb1ebdf5650e78baf35ab3f51e2b45e8d)), closes [#14](https://github.com/juwel-development/LIB-design-system/issues/14)
* **hero:** add the first screen as a fold-height frame with one opaque slot ([99de9c0](https://github.com/juwel-development/LIB-design-system/commit/99de9c07c706ce5902c2b520b10699af92acd878)), closes [#17](https://github.com/juwel-development/LIB-design-system/issues/17)
* **link:** add graphic treatment and underline quiet on hover ([77d9329](https://github.com/juwel-development/LIB-design-system/commit/77d93291247a4aa6a9438a351eb28080e0289062)), closes [#50](https://github.com/juwel-development/LIB-design-system/issues/50)
* **link:** add the Link primitive with three treatments ([9b4c2a5](https://github.com/juwel-development/LIB-design-system/commit/9b4c2a5795bc0ce4778e4131a76dfa6f6b9426da)), closes [#7](https://github.com/juwel-development/LIB-design-system/issues/7)
* **page-head:** add the subpage head as a full-bleed title, lede and intro ([21d3abe](https://github.com/juwel-development/LIB-design-system/commit/21d3abee02851a78b8550f71e24d3fa8fabd93b0)), closes [#18](https://github.com/juwel-development/LIB-design-system/issues/18)
* **prose:** add the measure-bounded Prose reading block and a lede type role ([8c9fbfd](https://github.com/juwel-development/LIB-design-system/commit/8c9fbfd78ebe9f5c8d573974e06591876c5ed541)), closes [#21](https://github.com/juwel-development/LIB-design-system/issues/21)
* **rail:** add the sticky index column as a section filed beside its numeral ([6e98502](https://github.com/juwel-development/LIB-design-system/commit/6e98502ac7f6da5038f358a6c2b4fb3956b29c24)), closes [#19](https://github.com/juwel-development/LIB-design-system/issues/19)
* **section:** add the page's structural unit with band and gutter tokens ([9a5c925](https://github.com/juwel-development/LIB-design-system/commit/9a5c925269a93833cecf8d6ab8c79210e9beafcc)), closes [#9](https://github.com/juwel-development/LIB-design-system/issues/9)
* **tokens:** add a typography token contract of roles ([6ff2170](https://github.com/juwel-development/LIB-design-system/commit/6ff21701eba7a018e97521a1412489bbe5e65906)), closes [#29](https://github.com/juwel-development/LIB-design-system/issues/29)
* **tokens:** add the subtitle type role and correct --text-display ([eb97b71](https://github.com/juwel-development/LIB-design-system/commit/eb97b7168df16c3e253949a5fe454a49dce05442)), closes [#32](https://github.com/juwel-development/LIB-design-system/issues/32)
* **tokens:** name the control corner radius, drop hard-coded rounded-lg ([e67545a](https://github.com/juwel-development/LIB-design-system/commit/e67545a4a9ec0d954cb7c1c75dd06483f919d7d9)), closes [#3](https://github.com/juwel-development/LIB-design-system/issues/3)
* **typography:** add the H1-H6 and P text primitives ([f219ef2](https://github.com/juwel-development/LIB-design-system/commit/f219ef22a5402c44f9fa78f8bc05a049bd63a1e2)), closes [#30](https://github.com/juwel-development/LIB-design-system/issues/30)


### BREAKING CHANGES

* `--tracking-display` is renamed `--tracking-optical`. A
consumer re-pointing it in their theme must rename the declaration or
the override is silently lost.

Co-Authored-By: Claude Opus 5 (1M context) <noreply@anthropic.com>
* `PaletteTokens` gains a required `rule` field. A consumer that
constructs its own palette object of this type must add a `rule` colour (a
mid-neutral, >=3:1 against its `surface`); spreading `light`/`dark` and overriding
is unaffected.
* `ILinkProps` is no longer exported either. Link landed on main while
the props types were being closed off, so it was missing from the list in the commit
that removed the rest. A consumer that named it should reach the shape structurally
with `ComponentProps<typeof Link>` instead.
* The component props types (`IH1Props`-`IH6Props`, `IPProps`, `IButtonProps`,
`IInputProps`, `ITextAreaProps`) are no longer exported. A consumer that named one should
reach the shape structurally with `ComponentProps<typeof Component>` instead.
* The `--color-primary-ring`, `--color-secondary-ring` and `--color-ring` tokens are
removed, replaced by `--color-focus-ring` (constraint: ≥ 3:1 against `surface`). A consumer who
still declares the old general-ring `--color-ring` has it honoured as a fallback; the two variant
rings are dropped outright. The fallback on `--color-ring` is removed in the next major.

# [1.1.0](https://github.com/juwel-development/LIB-design-system/compare/v1.0.0...v1.1.0) (2026-08-11)


### Features

* **tokens:** add a re-pointable motion duration token ([c190159](https://github.com/juwel-development/LIB-design-system/commit/c190159eaf71174a327e424e5ca53d7d820aa66e)), closes [#2](https://github.com/juwel-development/LIB-design-system/issues/2)

# [1.0.0](https://github.com/juwel-development/LIB-design-system/compare/v0.2.0...v1.0.0) (2026-08-11)


* fix(button)!: drop elevation — shadows and the press-shift ([b9ec2a8](https://github.com/juwel-development/LIB-design-system/commit/b9ec2a8c3a7394a566cbf8508a180dbf63a2bdea)), closes [#1](https://github.com/juwel-development/LIB-design-system/issues/1)


### BREAKING CHANGES

* Button's `shadow` prop is removed. Its only value, `shadow="none"`, asked
for what is now the default, so delete the prop from any call site that sets it.

# [0.2.0](https://github.com/juwel-development/LIB-design-system/compare/v0.1.2...v0.2.0) (2026-08-09)


### Features

* **button:** support submit and reset button types ([e81f197](https://github.com/juwel-development/LIB-design-system/commit/e81f197d2a707666c6195e30c6850a0acf28453b))
