import { Stack } from 'Arrangement/Stack/Stack';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { expect, within } from 'storybook/test';
import { Rating } from './Rating';

const meta: Meta<typeof Rating> = {
  title: 'Display/Rating',
  component: Rating,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `A read-only display of an amount out of five, shown as five stars filled from inline-start. Import \`Rating\` from \`@juwel-development/design-system\`. It is display-only: it cannot be operated, takes no focus and renders no text.

**Contract.** Props are \`value\`, \`label\`, optional \`valueText\` and optional \`testId\`. \`value\` is any number from 0 to 5 and is drawn as given: 3.7 fills three stars and 70% of the fourth. Values outside the scale draw as zero or five stars; a non-finite value throws \`RatingConfigurationError\`. There is no size, tone, glyph, step or scale prop.

**Scale mapping and rounding are yours.** The library applies no rounding, no step and no minimum. If your product measures on another scale (1 to 100, say) or wants half-star steps or a half-star floor, compute the zero-to-five number yourself and pass the result: \`value={Math.max(0.5, Math.round(score / 10) / 2)}\`.

**Wording.** \`label\` is the accessible name and is never shown: name what is measured in the reader's language ("Popularity"), not the amount and not the word "rating" alone. Without \`valueText\` a screen reader announces the bare number from \`value\`, which reads well only when that number means something by itself. Supply \`valueText\` to state the amount in words, in the reader's language and matching what the stars show ("3.5 of 5 stars"); if you round for display, word the rounded amount. The library words nothing and translates nothing. Show a visible number or caption yourself where sighted readers need the exact amount.

**Theme contract.** \`ratingFill\` paints the filled share and \`ratingTrack\` the unfilled share of every star, as solid shapes with no outline. Keep \`ratingTrack\` at least 3:1 against the surface and \`ratingFill\` at least 3:1 against \`ratingTrack\`. \`--rating-star-size\` (default 1.25rem, which draws a 1rem star) is the side of one square cell; the row is always five cells wide and the spacing between stars is part of the cell. It is a rem length, so a Rating is the same size wherever it sits. The fill mirrors under right-to-left direction. In forced colours the filled share uses CanvasText and the track uses Canvas with a CanvasText outline.`,
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

interface IMeasuredStar {
  /** The share of the star's own width the fill covers, from 0 to 1. */
  filledShare: number;
  /** How far the fill begins from the star's inline-start edge, in CSS pixels. */
  startOffset: number;
  inlineStart: number;
}

const measureStars = (rating: HTMLElement): IMeasuredStar[] => {
  const isRightToLeft = getComputedStyle(rating).direction === 'rtl';
  return Array.from(rating.children, (star) => {
    const outline = star.querySelector('path');
    const fill = star.querySelector('span');
    if (!outline || !fill) throw new Error('A star needs its outline and fill');
    const shape = outline.getBoundingClientRect();
    const filled = fill.getBoundingClientRect();
    const left = Math.max(shape.left, filled.left);
    const right = Math.min(shape.right, filled.right);
    const covered = Math.max(right - left, 0);
    return {
      filledShare: covered / shape.width,
      startOffset:
        covered === 0
          ? 0
          : isRightToLeft
            ? shape.right - right
            : left - shape.left,
      inlineStart: isRightToLeft ? -shape.right : shape.left,
    };
  });
};

const expectFilledStars = async (
  rating: HTMLElement,
  shares: readonly number[],
): Promise<void> => {
  const stars = measureStars(rating);
  await expect(stars).toHaveLength(5);
  for (const [position, star] of stars.entries()) {
    await expect(star.filledShare).toBeCloseTo(shares[position] ?? -1, 2);
    await expect(star.startOffset).toBeCloseTo(0, 1);
    const previous = stars[position - 1];
    if (previous) {
      await expect(star.inlineStart).toBeGreaterThan(previous.inlineStart);
    }
  }
};

const scale = (
  <Stack gap={'stack'}>
    <Rating value={0} label={'Empty'} />
    <Rating value={2.5} label={'Half way'} />
    <Rating value={3.7} label={'Fractional'} />
    <Rating value={5} label={'Full'} />
  </Stack>
);

const expectTheScale = async (canvasElement: HTMLElement): Promise<void> => {
  const canvas = within(canvasElement);
  await expectFilledStars(
    canvas.getByRole('meter', { name: 'Empty' }),
    [0, 0, 0, 0, 0],
  );
  await expectFilledStars(
    canvas.getByRole('meter', { name: 'Half way' }),
    [1, 1, 0.5, 0, 0],
  );
  await expectFilledStars(
    canvas.getByRole('meter', { name: 'Fractional' }),
    [1, 1, 1, 0.7, 0],
  );
  await expectFilledStars(
    canvas.getByRole('meter', { name: 'Full' }),
    [1, 1, 1, 1, 1],
  );
};

/** Five stars, the filled share in `ratingFill` and the rest of every star in `ratingTrack`. No
 *  wording, no readout, no motion: the label is accessible-only and a value change lands instantly. */
export const Default: Story = {
  args: {
    value: 3.7,
    label: 'Popularity',
  },
  play: async ({ canvasElement }) => {
    const rating = within(canvasElement).getByRole('meter', {
      name: 'Popularity',
    });
    await expect(rating.textContent.trim()).toBe('');
    await expect(rating.tabIndex).toBe(-1);
    for (const part of [rating, ...rating.querySelectorAll('*')]) {
      const paint = getComputedStyle(part);
      await expect(paint.transitionDuration).toBe('0s');
      await expect(paint.animationName).toBe('none');
    }
  },
};

/** The share runs continuously from inline-start: 0, 2.5, 3.7 and 5 draw exactly that many stars,
 *  the partial star filled by that share of its own width. Nothing is rounded. */
export const AcrossTheScale: Story = {
  render: () => scale,
  play: async ({ canvasElement }) => expectTheScale(canvasElement),
};

/** Under RTL direction the first star is the rightmost and each star fills from its right edge. */
export const RightToLeft: Story = {
  render: () => <div dir={'rtl'}>{scale}</div>,
  play: async ({ canvasElement }) => {
    const first = within(canvasElement).getByRole('meter', { name: 'Full' });
    await expect(getComputedStyle(first).direction).toBe('rtl');
    await expectTheScale(canvasElement);
  },
};

/** Off-range values clamp the drawing to zero or five stars while ARIA retains the raw figure.
 *  A non-finite value throws RatingConfigurationError. */
export const OffRange: Story = {
  render: () => (
    <Stack gap={'stack'}>
      <Rating value={-1} label={'Undershoot'} />
      <Rating value={6} label={'Overshoot'} />
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const undershoot = canvas.getByRole('meter', { name: 'Undershoot' });
    const overshoot = canvas.getByRole('meter', { name: 'Overshoot' });
    await expectFilledStars(undershoot, [0, 0, 0, 0, 0]);
    await expectFilledStars(overshoot, [1, 1, 1, 1, 1]);
    await expect(undershoot).toHaveAttribute('aria-valuenow', '-1');
    await expect(overshoot).toHaveAttribute('aria-valuenow', '6');
  },
};

/** `valueText` replaces the bare numeric announcement with the consumer's wording - inspect the
 *  root's `aria-valuetext`. Nothing visible changes: the Rating still renders no text. */
export const WithValueText: Story = {
  args: {
    value: 3.5,
    label: 'Popularity',
    valueText: '3.5 of 5 stars',
  },
};

const rootFontSize = (): number =>
  Number.parseFloat(getComputedStyle(document.documentElement).fontSize);

const starSize = (rating: HTMLElement): number =>
  Number.parseFloat(
    getComputedStyle(rating).getPropertyValue('--rating-star-size'),
  ) * rootFontSize();

/** The row is five square `--rating-star-size` cells. The length is in rem, so large surrounding
 *  type leaves the default alone, and a theme re-pointing the length resizes the whole row. */
export const StarSize: Story = {
  render: () => (
    <Stack gap={'stack'}>
      <Rating value={3.7} label={'Default'} />
      <div style={{ fontSize: '3rem' }}>
        <Rating value={3.7} label={'Inside large type'} />
      </div>
      <div style={{ '--rating-star-size': '2.5rem' } as CSSProperties}>
        <Rating value={3.7} label={'Re-pointed'} />
      </div>
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const standard = canvas.getByRole('meter', { name: 'Default' });
    const inLargeType = canvas.getByRole('meter', {
      name: 'Inside large type',
    });
    const repointed = canvas.getByRole('meter', { name: 'Re-pointed' });
    const cell = starSize(standard);
    await expect(starSize(repointed)).toBeCloseTo(2.5 * rootFontSize(), 1);
    await expect(starSize(repointed)).not.toBeCloseTo(cell, 1);
    for (const rating of [standard, inLargeType]) {
      const row = rating.getBoundingClientRect();
      await expect(row.width).toBeCloseTo(5 * cell, 1);
      await expect(row.height).toBeCloseTo(cell, 1);
    }
    const resized = repointed.getBoundingClientRect();
    await expect(resized.width).toBeCloseTo(5 * starSize(repointed), 1);
    await expect(resized.height).toBeCloseTo(starSize(repointed), 1);
    await expectFilledStars(repointed, [1, 1, 1, 0.7, 0]);
  },
};

export const Dark: Story = {
  ...AcrossTheScale,
  globals: { theme: 'dark' },
};

const systemColour = (holder: HTMLElement, keyword: string): string => {
  const probe = holder.ownerDocument.createElement('span');
  probe.style.color = keyword;
  holder.append(probe);
  const colour = getComputedStyle(probe).color;
  probe.remove();
  return colour;
};

export const ForcedColours: Story = {
  ...AcrossTheScale,
  parameters: {
    docs: {
      description: {
        story:
          'Enable forced-colors: active in browser rendering emulation or an operating-system contrast theme. The filled share uses CanvasText; the unfilled share of every star uses Canvas with a CanvasText outline, so empty stars stay visible as outlined shapes. This is the only mode that draws an outline. This story does not simulate forced colours with ordinary CSS: its checks assert the system colours when the mode is active and the outline-free theme paint when it is not.',
      },
    },
  },
  play: async ({ canvasElement }) => {
    const rating = within(canvasElement).getByRole('meter', {
      name: 'Fractional',
    });
    const [track, filled] = Array.from(
      rating.querySelectorAll('svg'),
      (shape) => getComputedStyle(shape),
    );
    if (!track || !filled) throw new Error('A star needs both of its shapes');
    if (matchMedia('(forced-colors: active)').matches) {
      await expect(filled.fill).toBe(systemColour(rating, 'CanvasText'));
      await expect(track.fill).toBe(systemColour(rating, 'Canvas'));
      await expect(track.stroke).toBe(systemColour(rating, 'CanvasText'));
      await expect(Number.parseFloat(track.strokeWidth)).toBeGreaterThan(0);
    } else {
      await expect(track.stroke).toBe('none');
      await expect(filled.stroke).toBe('none');
      await expect(filled.fill).not.toBe(track.fill);
    }
  },
};
