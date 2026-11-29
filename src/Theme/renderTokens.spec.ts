import { describe, expect, it } from 'vitest';
import { dark, light } from './Palette';
import {
  renderDarkTokens,
  renderLightTokens,
  renderTokens,
} from './renderTokens';

describe('renderTokens motion contract', () => {
  it('names the one motion the library performs, so a consumer and the reduced-motion query can reach it', () => {
    expect(renderTokens()).toContain('--motion-duration-color: 150ms;');
  });

  it('re-points the motion token to 0ms under prefers-reduced-motion, honouring the setting for the motion it performs', () => {
    const css = renderTokens();
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)/);
    expect(css).toMatch(/--motion-duration-color:\s*0ms;/);
  });

  it('keeps motion out of the Tailwind colour map, since it is not a colour', () => {
    // @theme inline registers each declaration as a Tailwind colour; a motion token in there
    // would emit --color-motion-duration-color.
    const themeInline =
      renderTokens().match(/@theme inline \{([^}]*)\}/)?.[1] ?? '';
    expect(themeInline).not.toContain('motion');
  });
});

describe('renderTokens radius contract', () => {
  it('names the one corner every control reads, defaulting to what rounded-lg resolved to', () => {
    expect(renderTokens()).toContain('--radius-control: 0.5rem;');
  });

  it('declares no structure radius, a value masquerading as a role', () => {
    expect(renderTokens()).not.toContain('--radius-none');
  });

  it('keeps radius out of the Tailwind colour map, since it is not a colour', () => {
    // @theme inline registers each declaration as a Tailwind colour; a radius token in there
    // would emit --color-radius-control.
    const themeInline =
      renderTokens().match(/@theme inline \{([^}]*)\}/)?.[1] ?? '';
    expect(themeInline).not.toContain('radius');
  });
});

describe('renderTokens control-min-width contract', () => {
  it('names the width floor primary and secondary share, defaulting to what min-w-42 resolved to', () => {
    expect(renderTokens()).toContain('--control-min-width: 10.5rem;');
  });

  it('keeps the width floor out of the Tailwind colour map, since it is not a colour', () => {
    const themeInline =
      renderTokens().match(/@theme inline \{([^}]*)\}/)?.[1] ?? '';
    expect(themeInline).not.toContain('control-min-width');
  });
});

describe('renderTokens standing slot contract', () => {
  it('names the width the shell standing slot claims, defaulting to the one attested value', () => {
    expect(renderTokens()).toContain('--standing-min-width: 7.5rem;');
  });

  it('keeps the standing width in :root, out of every @theme block and the colour map', () => {
    const css = renderTokens();
    // A slot role, not a colour and not a Tailwind namespace: a plain @theme block would generate a
    // utility, @theme inline a bogus --color-standing-min-width.
    const themeBlock = css.match(/@theme \{([^}]*)\}/)?.[1] ?? '';
    const themeInline = css.match(/@theme inline \{([^}]*)\}/)?.[1] ?? '';
    expect(themeBlock).not.toContain('--standing-min-width');
    expect(themeInline).not.toContain('--standing-min-width');
  });

  it('emits the standing width beside the control minimum width, the other non-colour width role', () => {
    const css = renderTokens();
    expect(css.indexOf('--standing-min-width')).toBeGreaterThan(
      css.indexOf('--control-min-width'),
    );
  });
});

describe('renderTokens typography contract', () => {
  it('ships independently themeable letter typography and measure in every token entry point (#128)', () => {
    for (const css of [
      renderTokens(),
      renderLightTokens(),
      renderDarkTokens(),
    ]) {
      expect(css).toContain('--text-letter: 1.25rem;');
      expect(css).toContain('--leading-letter: 1.8;');
      expect(css).toContain('--measure-letter: 60ch;');
      expect(css).toContain(
        'font-family: var(--font-letter, var(--font-primary));',
      );
      expect(css).not.toMatch(/--font-letter:/);
    }
  });

  // The library ships no face, so it holds no font values to read; the type-role sizes are its
  // own, and the two floors below are checked against them the way the contrast test checks the
  // ring. 1rem is 16px.
  const remPx = (name: string): number => {
    const match = renderTokens().match(
      new RegExp(`--${name}:\\s*([0-9.]+)rem;`),
    );
    return match ? Number.parseFloat(match[1] as string) * 16 : Number.NaN;
  };

  // A plain @theme block (not @theme inline) is the colour-free one; it generates the
  // font-*/text-*/leading-*/tracking-* utilities a sealed recipe reaches.
  const themeBlock = (): string =>
    renderTokens().match(/@theme \{([^}]*)\}/)?.[1] ?? '';

  it('names two family roles defaulting to inherit, so the library ships no face', () => {
    const theme = themeBlock();
    expect(theme).toContain('--font-primary: inherit;');
    expect(theme).toContain('--font-secondary: inherit;');
  });

  it('keeps the @theme family roles at exactly primary and secondary, so the theme contract a consumer re-points is unchanged (#120)', () => {
    // The three content-side roles are deliberately not theme variables: a value at :root would
    // resolve var(--font-primary) there and strand a theme scoped to a wrapper (docs/adr/0004).
    const families =
      themeBlock().match(/--font-(?!weight-)[a-z-]+:[^;]+;/g) ?? [];
    expect(families).toEqual([
      '--font-primary: inherit;',
      '--font-secondary: inherit;',
    ]);
  });

  it.each(['heading', 'body', 'control'])(
    'resolves the %s family role on the element reading it, falling back to the primary face there (#120)',
    (role) => {
      // docs/adr/0004, the amendment: the utility carries the fallback, so --font-<role> is read
      // where the text is and --font-primary is read where the text is when the role is unset. A
      // theme re-pointing either name on :root or on a wrapper moves the text underneath it.
      expect(renderTokens()).toContain(
        `@utility font-${role} {\n  font-family: var(--font-${role}, var(--font-primary));\n}`,
      );
    },
  );

  it.each(['heading', 'body', 'control'])(
    'declares no value for --font-%s anywhere, so the primary fallback can fire (#120)',
    (role) => {
      // A declared value - even var(--font-primary) - is valid where it is declared and makes the
      // fallback dead; the role exists as a name the utility reads, never as a shipped value.
      expect(renderTokens()).not.toMatch(new RegExp(`--font-${role}:`));
    },
  );

  it('emits the three family utilities in every shipped stylesheet, so a single-theme consumer gets the same contract', () => {
    for (const css of [renderLightTokens(), renderDarkTokens()]) {
      expect(css).toContain('@utility font-heading {');
      expect(css).toContain('@utility font-body {');
      expect(css).toContain('@utility font-control {');
    }
  });

  it('declares the type roles, leading and tracking so the utilities exist', () => {
    const theme = themeBlock();
    expect(theme).toContain(
      '--text-display: clamp(3rem, 3rem + 3.125vw, 6rem);',
    );
    expect(theme).toContain('--leading-display: 1.05;');
    expect(theme).toContain(
      '--text-title: clamp(2.25rem, 2.25rem + 2.25vw, 4.25rem);',
    );
    expect(theme).toContain('--leading-title: 1.1;');
    expect(theme).toContain(
      '--text-subtitle: clamp(1.5rem, 1.5rem + 1vw, 2.25rem);',
    );
    expect(theme).toContain('--leading-subtitle: 1.2;');
    expect(theme).toContain('--text-lede: 1.25rem;');
    expect(theme).toContain('--leading-lede: 1.4;');
    expect(theme).toContain('--text-body: 1.0625rem;');
    expect(theme).toContain('--leading-body: 1.6;');
    expect(theme).toContain('--tracking-label: 0.14em;');
    expect(theme).toContain('--tracking-optical: -0.02em;');
  });

  it('sizes the lede role above body and below the subtitle floor, a paragraph not a heading', () => {
    // The lede is the reading block's opening paragraph (Prose #21): larger than body, smaller than
    // the smallest a subtitle ever gets (its clamp floor), so it never borrows a heading's size.
    const subtitleFloor = Number.parseFloat(
      themeBlock().match(/--text-subtitle:\s*clamp\(([0-9.]+)rem/)?.[1] ??
        'NaN',
    );
    expect(remPx('text-lede')).toBeGreaterThan(remPx('text-body'));
    expect(remPx('text-lede')).toBeLessThan(subtitleFloor * 16);
  });

  it('emits the lede role in the typography @theme block, not :root or the colour map', () => {
    // A Tailwind --text-*/--leading-* namespace: it generates the text-lede/leading-lede utilities
    // Prose.Lede reaches, so it belongs in the plain @theme block, never in @theme inline.
    expect(themeBlock()).toContain('--text-lede');
    expect(themeBlock()).toContain('--leading-lede');
    const themeInline =
      renderTokens().match(/@theme inline \{([^}]*)\}/)?.[1] ?? '';
    expect(themeInline).not.toContain('lede');
  });

  it('keeps display outscaling title in the shipped defaults, guarding the historical swap from regressing', () => {
    // Guards the library's own values, never a consumer's (ADR 0004): display's clamp ceiling must
    // clear title's, which now holds the subpage-head value display mistakenly carried. A consumer
    // whose hero is a drawn mark may re-point display below title deliberately — sanctioned, and this
    // test cannot see it. It only stops the display/title swap the ADR records from coming back.
    const ceilingRem = (role: string): number => {
      const match = themeBlock().match(
        new RegExp(`--text-${role}:\\s*clamp\\([^)]*,\\s*([0-9.]+)rem\\)`),
      );
      return match ? Number.parseFloat(match[1] as string) : Number.NaN;
    };
    expect(ceilingRem('display')).toBeGreaterThan(ceilingRem('title'));
  });

  it('gives the label role a leading of its own, so a component reading it owns its line box', () => {
    // Without it the label role sets a size and no leading, so the line box of anything set at it is
    // whatever the consuming document happens to lead - the defect #81 records, where the shell's
    // height varied by consumer as well as by route.
    expect(themeBlock()).toContain('--leading-label: 1.5;');
  });

  it('leaves the label leading unpaired with the text-label utility, so every existing call site keeps its line box', () => {
    // Tailwind pairs a line-height into a font-size utility through `--text-<role>--line-height`.
    // Declaring one would move Eyebrow, Rail, Figure's caption and Table's header cells at once -
    // the silent change #81 deliberately does not make. The role is opt-in, one utility at a time.
    expect(renderTokens()).not.toContain('--text-label--line-height');
  });

  it('keeps typography out of the Tailwind colour map, since it is not a colour', () => {
    // @theme inline registers each declaration as a Tailwind colour; a type token in there would
    // emit a bogus --color-font-primary.
    const themeInline =
      renderTokens().match(/@theme inline \{([^}]*)\}/)?.[1] ?? '';
    expect(themeInline).not.toContain('--font-');
    expect(themeInline).not.toContain('--text-');
    expect(themeInline).not.toContain('--tracking-');
  });

  it('carries the reading measure in ch in :root, out of every @theme block', () => {
    const css = renderTokens();
    expect(css).toContain('--measure: 66ch;');
    expect(css).toContain('--measure-display: 36ch;');
    expect(css).toContain('--measure-wide: 72ch;');
    // ch has no Tailwind namespace, so it must not sit in the utility-generating block.
    expect(themeBlock()).not.toContain('--measure');
  });

  it('carries the action column in rem in :root, beside the reading measures and out of every @theme block', () => {
    // The action column bounds a stack of full-width controls, so it tracks the root size the way
    // --control-min-width does - not the type, which is what the ch-counted reading measures track
    // (docs/adr/0008, Amendments, #97).
    const css = renderTokens();
    expect(css).toContain('--measure-action: 20rem;');
    expect(themeBlock()).not.toContain('--measure-action');
  });

  it('keeps the page-head standfirst measure wider than the reading column and narrower than a display heading', () => {
    // --measure-wide is the lede of a page head (PageHead #18): a slightly wider opening statement, so
    // it clears the reading measure - but it is still running text, so it stays inside the display
    // measure a big heading takes. Assert the ordering, not the exact ch values.
    const ch = (name: string): number =>
      Number.parseFloat(
        renderTokens().match(new RegExp(`--${name}:\\s*([0-9.]+)ch;`))?.[1] ??
          'NaN',
      );
    expect(ch('measure-wide')).toBeGreaterThan(ch('measure'));
    expect(ch('measure-wide')).toBeGreaterThan(ch('measure-display'));
  });

  it('overrides no Tailwind built-in, so a consumer keeps their own type and faces', () => {
    const css = renderTokens();
    expect(css).not.toContain('--text-base');
    expect(css).not.toContain('--font-sans');
    expect(css).not.toContain('--font-serif');
  });

  it('keeps --text-label at least 13px, below which its tracking reads as damage', () => {
    expect(remPx('text-label')).toBeGreaterThanOrEqual(13);
  });

  it('keeps --text-small at least 15px, below which tabular figures stop comparing', () => {
    expect(remPx('text-small')).toBeGreaterThanOrEqual(15);
  });

  it('keeps --text-body at least 16px, below which iOS Safari zooms the viewport on a focused control', () => {
    // Input's and TextArea's controls are set at this role (#92), so the floor is the control's
    // and not running text's. Only the shipped value is checkable here (docs/adr/0004).
    expect(remPx('text-body')).toBeGreaterThanOrEqual(16);
  });
});

describe('renderTokens aspect contract', () => {
  // The four aspect roles are a Tailwind --aspect-* namespace, so they generate the aspect-*
  // utilities Figure's recipe reaches and belong in a plain @theme block, never :root or the colour map.
  const aspectBlock = (): string =>
    (renderTokens().match(/@theme \{[\s\S]*?\}/g) ?? []).find((block) =>
      block.includes('--aspect-portrait'),
    ) ?? '';

  it('emits the four aspect roles inside a @theme block, so the aspect-* utilities exist', () => {
    const block = aspectBlock();
    expect(block).toContain('--aspect-portrait:  4 / 5;');
    expect(block).toContain('--aspect-square:    1 / 1;');
    expect(block).toContain('--aspect-landscape: 3 / 2;');
    expect(block).toContain('--aspect-wide:     16 / 9;');
  });

  it('keeps the aspect roles out of :root and the Tailwind colour map, since a @theme namespace generates the utilities', () => {
    const css = renderTokens();
    // @theme inline would register a bogus --color-aspect-*; :root would generate no utility.
    const themeInline = css.match(/@theme inline \{([^}]*)\}/)?.[1] ?? '';
    expect(themeInline).not.toContain('aspect');
    const root = css.match(/:root \{([^}]*)\}/)?.[1] ?? '';
    expect(root).not.toContain('aspect');
  });

  it('emits the aspect block after the typography block, where a reader meets both theme namespaces', () => {
    const css = renderTokens();
    expect(css.indexOf('--aspect-portrait')).toBeGreaterThan(
      css.indexOf('--text-display'),
    );
  });

  it('re-points no Tailwind built-in, leaving --aspect-video alone', () => {
    // ADR 0004: only new role names. --aspect-wide resolves to today's 16/9 and diverges the moment
    // a brand re-points ours, which is the point; the built-in --aspect-video is never touched.
    expect(renderTokens()).not.toContain('--aspect-video');
  });
});

describe('renderTokens spacing contract', () => {
  it('declares collection item padding in every stylesheet as an em role a consumer can re-point', () => {
    for (const css of [
      renderTokens(),
      renderLightTokens(),
      renderDarkTokens(),
    ]) {
      expect(css).toMatch(/:root\s*\{[^}]*--space-collection-item:\s*1em;/);
      for (const block of css.matchAll(/@theme(?: inline)?\s*\{([^}]*)\}/g)) {
        expect(block[1]).not.toContain('--space-collection-item');
      }
    }
  });

  it('declares the DefinitionList item air for both densities and the two column minimums in every stylesheet, in rem (#123)', () => {
    // Comfortable keeps the value py-6 resolved to; compact matches a Table cell's py-2. The minimums
    // are the defaults a list reads when the caller names no token of its own.
    for (const css of [
      renderTokens(),
      renderLightTokens(),
      renderDarkTokens(),
    ]) {
      expect(css).toMatch(
        /:root\s*\{[^}]*--space-definition-item:\s*1\.5rem;[^}]*--space-definition-item-compact:\s*0\.5rem;[^}]*--definition-term-min-width:\s*9rem;[^}]*--definition-description-min-width:\s*10rem;/,
      );
      expect(css).toMatch(/--space-definition-column:\s*3rem;/);
      expect(css).toMatch(
        /@property --definition-shortfall\s*\{\s*syntax: "<length>";\s*inherits: true;\s*initial-value: 1px;/,
      );
      for (const block of css.matchAll(/@theme(?: inline)?\s*\{([^}]*)\}/g)) {
        expect(block[1]).not.toContain('--space-definition-item');
        expect(block[1]).not.toContain('--definition-');
      }
    }
  });

  it('declares re-pointable callout mark and inset roles in every stylesheet (#131)', () => {
    for (const css of [
      renderTokens(),
      renderLightTokens(),
      renderDarkTokens(),
    ]) {
      expect(css).toMatch(/--callout-mark-width:\s*0.25rem;/);
      expect(css).toMatch(/--space-callout-inset:\s*1em;/);
    }
  });

  it('declares the box inset in every stylesheet as an em role a consumer can re-point (#117)', () => {
    // Box reads its one inner-padding role from here and offers no padding prop: the theme chooses.
    for (const css of [
      renderTokens(),
      renderLightTokens(),
      renderDarkTokens(),
    ]) {
      expect(css).toMatch(/:root\s*\{[^}]*--space-box-inset:\s*1em;/);
      for (const block of css.matchAll(/@theme(?: inline)?\s*\{([^}]*)\}/g)) {
        expect(block[1]).not.toContain('--space-box-inset');
      }
    }
  });

  it('declares the compact console positions in every stylesheet as em values beside the generic roles they stand in for (#158)', () => {
    // Screen's compact treatment reads these three instead of region, box inset and stack; the
    // generic roles stay untouched for every other component and descendant.
    for (const css of [
      renderTokens(),
      renderLightTokens(),
      renderDarkTokens(),
    ]) {
      expect(css).toMatch(
        /:root\s*\{[^}]*--space-screen-region-compact:\s*[0-9.]+em;[^}]*--space-pane-inset-compact:\s*[0-9.]+em;[^}]*--space-pane-slot-compact:\s*[0-9.]+em;/,
      );
      for (const role of ['region', 'box-inset', 'stack'])
        expect(css).toMatch(new RegExp(`--space-${role}:\\s*[0-9.]+em;`));
      for (const block of css.matchAll(/@theme(?: inline)?\s*\{([^}]*)\}/g)) {
        expect(block[1]).not.toMatch(/--space-(screen|pane)-/);
      }
    }
  });

  it('emits the three spacing roles into :root, expressed in em so they track the type ramp', () => {
    const css = renderTokens();
    expect(css).toMatch(/--space-stack:\s*[0-9.]+em;/);
    expect(css).toMatch(/--space-region:\s*[0-9.]+em;/);
    // The vertical air inside a page section (Section #9), in em like the others so it tracks the type.
    expect(css).toMatch(/--space-band:\s*[0-9.]+em;/);
  });

  it('keeps spacing out of every @theme block, since --space-* has no Tailwind namespace', () => {
    const css = renderTokens();
    // A plain @theme block would generate utilities; @theme inline would register a bogus colour.
    const themeBlock = css.match(/@theme \{([^}]*)\}/)?.[1] ?? '';
    const themeInline = css.match(/@theme inline \{([^}]*)\}/)?.[1] ?? '';
    expect(themeBlock).not.toContain('--space-');
    expect(themeInline).not.toContain('--space-');
  });

  it('declares no numbered spacing rung, a value masquerading as a role', () => {
    expect(renderTokens()).not.toContain('--space-1');
  });
});

describe('renderTokens gutter contract', () => {
  it('emits the gutter into :root as a clamp, out of every @theme block', () => {
    const css = renderTokens();
    expect(css).toContain('--gutter: clamp(1.5rem, 5vw, 4rem);');
    // No Tailwind namespace: a plain @theme block would generate a utility, @theme inline a bogus colour.
    const themeBlock = css.match(/@theme \{([^}]*)\}/)?.[1] ?? '';
    const themeInline = css.match(/@theme inline \{([^}]*)\}/)?.[1] ?? '';
    expect(themeBlock).not.toContain('--gutter');
    expect(themeInline).not.toContain('--gutter');
  });

  it('measures the gutter against the screen, not the type, so it is the one spacing role not in em', () => {
    // It answers to how much room there is, not how large the words are - the one spacing role not in em.
    // A bare em unit is a digit directly before "em"; rem is excluded because an "r" sits between.
    expect(renderTokens()).not.toMatch(/--gutter:[^;]*[0-9.]em/);
  });
});

describe('renderTokens fold contract', () => {
  it('emits the fold height into :root, out of every @theme block', () => {
    const css = renderTokens();
    expect(css).toContain('--fold-height: min(70vh, 40rem);');
    // No Tailwind namespace: a plain @theme block would generate a utility, @theme inline a bogus colour.
    const themeBlock = css.match(/@theme \{([^}]*)\}/)?.[1] ?? '';
    const themeInline = css.match(/@theme inline \{([^}]*)\}/)?.[1] ?? '';
    expect(themeBlock).not.toContain('--fold-height');
    expect(themeInline).not.toContain('--fold-height');
  });

  it('keeps the fold height below the viewport, so a first screen never fills it and reads top-heavy', () => {
    // The constraint is the point, not the number 70: a fold that exactly fills the screen guarantees
    // top-heaviness, so the vh component must clear 100 - 60vh or 80vh pass, 100vh fails. Enforced
    // against the library's own value in ADR 0004's shape, never a consumer's.
    const viewportComponent = Number.parseFloat(
      renderTokens().match(/--fold-height:\s*min\(([0-9.]+)vh/)?.[1] ?? 'NaN',
    );
    expect(viewportComponent).toBeLessThan(100);
  });
});

describe('renderTokens cover contract', () => {
  it('emits the cover height into :root, out of every @theme block', () => {
    const css = renderTokens();
    expect(css).toContain('--cover-height: 100svh;');
    // No Tailwind namespace: a plain @theme block would generate a utility, @theme inline a bogus colour.
    const themeBlock = css.match(/@theme \{([^}]*)\}/)?.[1] ?? '';
    const themeInline = css.match(/@theme inline \{([^}]*)\}/)?.[1] ?? '';
    expect(themeBlock).not.toContain('--cover-height');
    expect(themeInline).not.toContain('--cover-height');
  });

  it('keeps the cover height at the full viewport, the inverse of the fold constraint', () => {
    // The fold must stop short of the viewport; the cover must reach it - a screen that stops short
    // signals a continuation that does not exist, since nothing follows a cover. Enforced against
    // the library's own value in ADR 0004's shape, never a consumer's.
    const viewportComponent = Number.parseFloat(
      renderTokens().match(/--cover-height:\s*([0-9.]+)svh/)?.[1] ?? 'NaN',
    );
    expect(viewportComponent).toBeGreaterThanOrEqual(100);
  });

  it('emits the cover height beside the fold height, the other first-screen role', () => {
    const css = renderTokens();
    expect(css.indexOf('--cover-height')).toBeGreaterThan(
      css.indexOf('--fold-height'),
    );
  });
});

describe('renderTokens tick contract', () => {
  it('emits the two tick dimensions into :root, out of every @theme block', () => {
    const css = renderTokens();
    expect(css).toContain('--tick-length: 0.9rem;');
    expect(css).toContain('--tick-thickness: 1px;');
    // A plain @theme block would generate utilities; @theme inline would register a bogus colour.
    const themeBlock = css.match(/@theme \{([^}]*)\}/)?.[1] ?? '';
    const themeInline = css.match(/@theme inline \{([^}]*)\}/)?.[1] ?? '';
    expect(themeBlock).not.toContain('--tick-');
    expect(themeInline).not.toContain('--tick-');
  });
});

describe('renderTokens underline contract', () => {
  it('emits the three underline tokens into :root, out of the Tailwind colour map', () => {
    const css = renderTokens();
    expect(css).toContain('--underline-offset: 0.18em;');
    expect(css).toContain('--underline-thickness: 1px;');
    expect(css).toContain('--underline-thickness-hover: 2px;');
    // Not colours, so they must not register a bogus --color-underline-* utility.
    const themeInline = css.match(/@theme inline \{([^}]*)\}/)?.[1] ?? '';
    expect(themeInline).not.toContain('underline');
  });

  it('keeps the hover underline thicker than the rest one, so the hover cue is visible', () => {
    // The thickening on hover is the only cue distinguishing a prose link, never hue, so it has to
    // grow. Parse both and assert the ordering rather than pinning the pair. See ADR 0006.
    const px = (name: string): number => {
      const match = renderTokens().match(
        new RegExp(`--${name}:\\s*([0-9.]+)px;`),
      );
      return match ? Number.parseFloat(match[1] as string) : Number.NaN;
    };
    expect(px('underline-thickness-hover')).toBeGreaterThan(
      px('underline-thickness'),
    );
  });
});

describe('renderTokens focus ring contract', () => {
  it('emits none of the three collapsed per-variant ring roles', () => {
    const css = renderTokens();
    expect(css).not.toContain('--color-primary-ring');
    expect(css).not.toContain('--color-secondary-ring');
    expect(css).not.toContain('--color-ring');
  });

  it('emits plain per-theme focus ring values without reading the retired ring token', () => {
    expect(renderTokens()).toContain('--color-focus-ring: #475569;');
    expect(renderTokens()).toContain('--color-focus-ring: #cbd5e1;');
    expect(renderLightTokens()).toContain('--color-focus-ring: #475569;');
    expect(renderDarkTokens()).toContain('--color-focus-ring: #cbd5e1;');
    for (const render of [renderTokens, renderLightTokens, renderDarkTokens]) {
      expect(render()).not.toContain('--color-ring');
    }
  });

  it('carries the width and offset as re-pointable non-colour tokens, kept out of the Tailwind colour map', () => {
    const css = renderTokens();
    expect(css).toContain('--focus-ring-width: 3px;');
    expect(css).toContain('--focus-ring-offset: 2px;');
    const themeInline = css.match(/@theme inline \{([^}]*)\}/)?.[1] ?? '';
    expect(themeInline).not.toContain('--focus-ring-width');
    expect(themeInline).not.toContain('--focus-ring-offset');
  });
});

describe('single-theme token variants (issue #62)', () => {
  // A colour value carried by exactly one theme, so its presence proves which set landed in :root.
  const lightOnly = '#ffffff'; // light surface; the dark set has no white
  const darkOnly = '#60a5fa'; //  dark link; the light set never uses it

  it('keeps the combined default carrying both sets and the .dark selector, so no consumer migrates', () => {
    const css = renderTokens();
    expect(css).toMatch(/\.dark\s*\{/);
    expect(css).toContain('@custom-variant dark');
    expect(css).toContain(lightOnly);
    expect(css).toContain(darkOnly);
  });

  it('emits the light values unconditionally in :root with no dark rule, so a light-only bundle carries none', () => {
    const css = renderLightTokens();
    expect(css).toContain('--color-surface: #ffffff;');
    expect(css).toContain(lightOnly);
    // No dark block and no dark: variant to bake an unremovable second theme into the bundle.
    expect(css).not.toMatch(/\.dark\s*\{/);
    expect(css).not.toContain('@custom-variant dark');
    expect(css).not.toContain(darkOnly);
  });

  it('emits the dark values unconditionally in :root with no .dark gating, so a dark-only bundle carries no light theme', () => {
    const css = renderDarkTokens();
    expect(css).toContain('--color-surface: #0f172a;');
    expect(css).toContain(darkOnly);
    // The dark set is the only theme, so it sits in :root ungated - no light values, no .dark class.
    expect(css).not.toMatch(/\.dark\s*\{/);
    expect(css).not.toContain('@custom-variant dark');
    expect(css).not.toContain(lightOnly);
  });

  it('draws every variant from the one palette, so the three cannot drift', () => {
    // The colour values are never hand-duplicated: each variant renders the same Palette export.
    for (const value of Object.values(light)) {
      expect(renderLightTokens()).toContain(value);
    }
    for (const value of Object.values(dark)) {
      expect(renderDarkTokens()).toContain(value);
    }
  });

  it('gives both single-theme variants the same @theme inline map and non-colour tokens as the default', () => {
    const inline = (css: string): string =>
      css.match(/@theme inline \{([^}]*)\}/)?.[1] ?? '';
    const combinedInline = inline(renderTokens());
    expect(inline(renderLightTokens())).toBe(combinedInline);
    expect(inline(renderDarkTokens())).toBe(combinedInline);
    for (const css of [renderLightTokens(), renderDarkTokens()]) {
      expect(css).toContain('--radius-control: 0.5rem;');
      expect(css).toContain('--motion-duration-color: 150ms;');
      expect(css).toContain(
        '--text-display: clamp(3rem, 3rem + 3.125vw, 6rem);',
      );
    }
  });
});

describe('renderTokens dialog contract', () => {
  it('carries the scrim colour role in every stylesheet, its alpha part of the colour', () => {
    // A consumer re-points the translucent veil independently in each theme.
    for (const [render, scrim] of [
      [renderTokens, light.scrim],
      [renderLightTokens, light.scrim],
      [renderDarkTokens, dark.scrim],
    ] as const) {
      const css = render();
      expect(css).toContain(`--color-scrim: ${scrim};`);
      const themeInline = css.match(/@theme inline \{([^}]*)\}/)?.[1] ?? '';
      expect(themeInline).toContain('--color-scrim: var(--color-scrim);');
    }
  });

  it('names the scrim blur as a non-colour token defaulting to zero, so a theme may soften the page without a Dialog prop', () => {
    // Dialog exposes no blur prop; the treatment is the theme's alone and modality never depends
    // on it (docs/adr/0012 territory - the veil is presentation, the platform owns the blocking).
    for (const render of [renderTokens, renderLightTokens, renderDarkTokens]) {
      expect(render()).toContain('--scrim-blur: 0;');
    }
    const css = renderTokens();
    const themeBlock = css.match(/@theme \{([^}]*)\}/)?.[1] ?? '';
    const themeInline = css.match(/@theme inline \{([^}]*)\}/)?.[1] ?? '';
    expect(themeBlock).not.toContain('--scrim-blur');
    expect(themeInline).not.toContain('--scrim-blur');
  });

  it('names the dialog corner beside the control corner, independent roles a theme re-points apart (docs/adr/0003)', () => {
    for (const render of [renderTokens, renderLightTokens, renderDarkTokens]) {
      const css = render();
      expect(css).toContain('--radius-dialog: 0.375rem;');
      expect(css).toContain('--radius-control: 0.5rem;');
    }
  });

  it('declares the dialog title type role in the typography theme block, so the text-dialog-title utility exists', () => {
    // Matches subtitle's shipped values while staying an independent role: a Dialog title is the
    // top heading of an independent task, not a level-three subsection (docs/adr/0004, Amendments).
    const themeBlock = renderTokens().match(/@theme \{([^}]*)\}/)?.[1] ?? '';
    expect(themeBlock).toContain(
      '--text-dialog-title: clamp(1.5rem, 1.5rem + 1vw, 2.25rem);',
    );
    expect(themeBlock).toContain('--leading-dialog-title: 1.2;');
    const themeInline =
      renderTokens().match(/@theme inline \{([^}]*)\}/)?.[1] ?? '';
    expect(themeInline).not.toContain('dialog-title');
  });

  it('names one floating elevation shared by every floating layer, defaulting to what shadow-lg resolves to (docs/adr/0012)', () => {
    for (const render of [renderTokens, renderLightTokens, renderDarkTokens]) {
      expect(render()).toContain(
        '--elevation-floating: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);',
      );
    }
    const css = renderTokens();
    const themeBlock = css.match(/@theme \{([^}]*)\}/)?.[1] ?? '';
    expect(themeBlock).not.toContain('--elevation-floating');
  });
});

describe('renderTokens tab inset contract', () => {
  it('emits named inline and block label insets in every stylesheet', () => {
    for (const render of [renderTokens, renderLightTokens, renderDarkTokens]) {
      const stylesheet = render();
      expect(stylesheet).toContain('--tab-inset-inline: 1em;');
      expect(stylesheet).toContain('--tab-inset-block: 0.5em;');
    }
  });
});

describe('renderTokens meter track contract', () => {
  it('emits the meter track thickness in every stylesheet, defaulting to the height the first consumer hand-rolled', () => {
    for (const render of [renderTokens, renderLightTokens, renderDarkTokens]) {
      expect(render()).toContain('--meter-track-thickness: 0.5rem;');
    }
  });

  it('keeps the emitted thickness strictly positive - a zero-thickness track erases the display (#105)', () => {
    for (const render of [renderTokens, renderLightTokens, renderDarkTokens]) {
      const thickness = render().match(
        /--meter-track-thickness: ([\d.]+)rem;/,
      )?.[1];
      expect(Number.parseFloat(thickness ?? '0')).toBeGreaterThan(0);
    }
  });

  it('keeps the thickness in :root, out of every @theme block and the colour map, since it is not a colour', () => {
    const css = renderTokens();
    const themeBlock = css.match(/@theme \{([^}]*)\}/)?.[1] ?? '';
    const themeInline = css.match(/@theme inline \{([^}]*)\}/)?.[1] ?? '';
    expect(themeBlock).not.toContain('--meter-track-thickness');
    expect(themeInline).not.toContain('--meter-track-thickness');
  });

  it('carries the meter colour roles in every stylesheet, distinct names even while the values match existing roles', () => {
    // meterFill ships foreground's value and meterTrack border's (docs/adr/0010) - the names are
    // the contract: a consumer re-points one without moving the other.
    for (const render of [renderTokens, renderLightTokens, renderDarkTokens]) {
      const themeInline =
        render().match(/@theme inline \{([^}]*)\}/)?.[1] ?? '';
      expect(themeInline).toContain(
        '--color-meter-fill: var(--color-meter-fill);',
      );
      expect(themeInline).toContain(
        '--color-meter-track: var(--color-meter-track);',
      );
    }
  });
});

describe('renderTokens rating contract (#185)', () => {
  const renders = [renderTokens, renderLightTokens, renderDarkTokens];

  it('emits the star size in every stylesheet as a positive rem length, so a Rating does not follow the surrounding font size', () => {
    for (const render of renders) {
      const size = render().match(/--rating-star-size: ([\d.]+)rem;/)?.[1];
      expect(Number.parseFloat(size ?? '0')).toBeGreaterThan(0);
    }
  });

  it('keeps the star size in :root, out of every @theme block and the colour map, since it is not a colour', () => {
    const css = renderTokens();
    for (const block of css.matchAll(/@theme(?: inline)? \{([^}]*)\}/g)) {
      expect(block[1]).not.toContain('--rating-star-size');
    }
  });

  it('declares both rating colour roles and maps them onto Tailwind colours in every stylesheet, so a palette without them inherits the defaults', () => {
    for (const render of renders) {
      const css = render();
      const themeInline = css.match(/@theme inline \{([^}]*)\}/)?.[1] ?? '';
      expect(css).toMatch(/--color-rating-fill: #[0-9a-f]{6};/);
      expect(css).toMatch(/--color-rating-track: #[0-9a-f]{6};/);
      expect(themeInline).toContain(
        '--color-rating-fill: var(--color-rating-fill);',
      );
      expect(themeInline).toContain(
        '--color-rating-track: var(--color-rating-track);',
      );
    }
  });
});

describe('renderTokens table column contract', () => {
  it('names the four evidenced column jobs as width roles with positive rem defaults, not a size ladder (#115)', () => {
    const css = renderTokens();
    for (const role of ['name', 'fact', 'figure', 'action']) {
      const value = css.match(
        new RegExp(`--table-column-${role}: ([\\d.]+)rem;`),
      )?.[1];
      expect(Number.parseFloat(value ?? '0')).toBeGreaterThan(0);
    }
  });

  it('keeps the column widths in :root, out of every @theme block and the colour map, since they are not colours', () => {
    const css = renderTokens();
    const themeBlock = css.match(/@theme \{([^}]*)\}/)?.[1] ?? '';
    const themeInline = css.match(/@theme inline \{([^}]*)\}/)?.[1] ?? '';
    expect(themeBlock).not.toContain('--table-column-');
    expect(themeInline).not.toContain('--table-column-');
  });

  it('carries the column widths in all three stylesheet variants', () => {
    for (const render of [renderTokens, renderLightTokens, renderDarkTokens]) {
      expect(render()).toContain('--table-column-name:');
    }
  });
});

describe('renderTokens table density contract', () => {
  it('ships comfortable cell insets equal to what px-4 and py-2 resolved to, so the default moves nothing (#115)', () => {
    const css = renderTokens();
    expect(css).toContain('--table-cell-inset-inline: 1rem;');
    expect(css).toContain('--table-cell-inset-block: 0.5rem;');
  });

  it('ships compact insets smaller than comfortable on both axes, which is the whole of what compact means', () => {
    const css = renderTokens();
    const rem = (name: string): number =>
      Number.parseFloat(
        css.match(new RegExp(`${name}: ([\\d.]+)rem;`))?.[1] ?? 'NaN',
      );
    expect(rem('--table-cell-inset-inline-compact')).toBeLessThan(
      rem('--table-cell-inset-inline'),
    );
    expect(rem('--table-cell-inset-block-compact')).toBeLessThan(
      rem('--table-cell-inset-block'),
    );
    expect(rem('--table-cell-inset-inline-compact')).toBeGreaterThan(0);
    expect(rem('--table-cell-inset-block-compact')).toBeGreaterThan(0);
  });

  it('keeps the cell insets in :root, out of every @theme block and the colour map', () => {
    const css = renderTokens();
    const themeBlock = css.match(/@theme \{([^}]*)\}/)?.[1] ?? '';
    const themeInline = css.match(/@theme inline \{([^}]*)\}/)?.[1] ?? '';
    expect(themeBlock).not.toContain('--table-cell-inset');
    expect(themeInline).not.toContain('--table-cell-inset');
  });
});

describe('strong weight token contract', () => {
  it.each([renderTokens, renderLightTokens, renderDarkTokens])(
    'declares the theme-owned strong weight in every stylesheet form',
    (render) => {
      expect(render()).toContain('--font-weight-strong: 700;');
    },
  );
});

it('ships Switch geometry in every theme entry point', () => {
  for (const css of [renderTokens(), renderLightTokens(), renderDarkTokens()]) {
    expect(css).toContain('--switch-thumb-size: 1rem;');
    expect(css).toContain('--switch-track-inset: 0.125rem;');
  }
});

describe('renderTokens choice tile contract', () => {
  it.each([renderTokens, renderLightTokens, renderDarkTokens])(
    'declares the themeable positive tile width floor in each token delivery',
    (render) => {
      const css = render();
      expect(css).toMatch(/:root\s*\{[^}]*--choice-tile-min-width: 9rem;/);
      expect(css.match(/@theme[^}]*}/g)?.join('')).not.toContain(
        'choice-tile-min-width',
      );
    },
  );
});

describe('renderTokens choice column contract', () => {
  it.each([renderTokens, renderLightTokens, renderDarkTokens])(
    'declares a separate positive column width floor in each token delivery',
    (render) => {
      const css = render();
      expect(css).toMatch(/:root\s*\{[^}]*--choice-column-min-width: 12rem;/);
      expect(css.match(/@theme[^}]*}/g)?.join('')).not.toContain(
        'choice-column-min-width',
      );
    },
  );
});
