import { cva } from 'class-variance-authority';
import type { CSSProperties, FunctionComponent } from 'react';
import { RatingConfigurationError } from './RatingConfigurationError';

// A row of five square cells, so the spacing between stars is part of the cell. Both dimensions
// are definite because a stretching parent would otherwise widen the row: measured in a column
// Stack, the content-sized row came out 1248px wide instead of 100px. Inline, seated on the
// middle of its line. Deliberately no transition class: a value change lands instantly.
const rating = cva(
  'inline-flex align-middle w-[calc(var(--rating-star-size)*5)] h-[var(--rating-star-size)]',
);

const ratingStar = cva(
  'relative block size-[var(--rating-star-size)] shrink-0',
);

// The star spans the middle four fifths of its cell (x 2 to 18 of 20), so the filled share is a
// box from the cell's inline-start edge: a tenth of inset plus the share of those four fifths.
// Logical placement and a mirror-symmetric star put it at inline-start in LTR and RTL alike.
const ratingFilledShare = cva(
  'absolute inset-y-0 start-0 overflow-hidden w-[calc(var(--rating-star-size)*(0.1_+_var(--rating-star-share)*0.8))]',
);

// Measured in Chrome (Icon, #126): an svg that sets its own paint keeps it under forced colours,
// so both shares name system colours there. The outline exists in that mode only.
const ratingShape = cva(
  'absolute top-0 start-0 block size-[var(--rating-star-size)]',
  {
    variants: {
      share: {
        track:
          'fill-rating-track forced-colors:fill-[Canvas] forced-colors:stroke-[CanvasText] forced-colors:stroke-1',
        filled: 'fill-rating-fill forced-colors:fill-[CanvasText]',
      },
    },
  },
);

const STAR_VIEW_BOX = '0 0 20 20';
// Outer radius 8.41, inner radius 45% of it, centred in the cell: the points reach x 2 and 18.
const STAR_OUTLINE =
  'M10 2.39L12.22 7.74L18 8.2L13.6 11.97L14.94 17.61L10 14.59L5.06 17.61L6.4 11.97L2 8.2L7.78 7.74z';
const STAR_POSITIONS = [0, 1, 2, 3, 4] as const;

// React's CSSProperties is closed over known properties; the one custom property the recipe reads
// is declared here so the style object stays typed without an assertion.
type RatingStarStyle = CSSProperties & { '--rating-star-share': number };

const filledShareOfStar = (value: number, position: number): number =>
  Math.min(Math.max(value - position, 0), 1);

export interface IRatingProps {
  /** The amount out of five; fractional values are valid and drawn as given. Off-range values
   *  clamp the drawn share to zero or five stars; `aria-valuenow` retains the raw value. */
  value: number;
  /** The rating's accessible name - what the amount measures. Required, and never rendered
   *  visibly: the component shows five stars and nothing else. Its wording is the consumer's. */
  label: string;
  /** Optional `aria-valuetext`, so a screen reader hears the consumer's wording ("3.5 of 5
   *  stars") instead of a bare number. Omitted, the numeric value is announced. */
  valueText?: string;
  testId?: string;
}

/**
 * A read-only display of an amount out of five, shown as five stars filled from inline-start. A
 * sibling of Meter on a fixed scale: the same accessibility contract, its own drawing and colours.
 *
 * @Guarantees — enforced on every render
 * - The root carries `role="meter"`, `aria-valuenow`, `aria-valuemin="0"`, `aria-valuemax="5"`,
 *   the `label` as its accessible name, and `aria-valuetext` exactly when `valueText` is supplied.
 *   It is not focusable, and the star drawing is hidden from the accessibility tree.
 * - The filled share is `value` clamped to `[0, 5]`, drawn continuously from logical inline-start
 *   under both LTR and RTL: 3.7 fills three stars and 70% of the fourth star's width. No rounding,
 *   step or floor is applied. `aria-valuenow` retains the raw value.
 * - The filled share is painted with `ratingFill` and the unfilled share of every star with
 *   `ratingTrack`, as solid shapes without an outline. Forced colours draw the filled share in
 *   `CanvasText` and the track in `Canvas` with a `CanvasText` outline.
 * - The row is five square cells of `--rating-star-size`, a `rem` length, so it is the same size
 *   wherever it sits; the spacing between stars is part of each cell.
 * - A value change lands instantly: no animation.
 * - A non-finite `value` throws {@link RatingConfigurationError}.
 * - No visible wording of its own, no numeric readout, no `className`/`style` passthrough.
 *
 * @CallerMustEnsure — the component cannot see these and does not check them
 * - `value` is already on the zero-to-five scale: mapping a product's own scale onto it, and any
 *   rounding, step or minimum, is the consumer's.
 * - `label` carries meaningful wording; the component renders it to assistive technology only.
 * - A theme re-pointing `ratingTrack` keeps it at least 3:1 against the surface it sits on, and
 *   `ratingFill` at least 3:1 against `ratingTrack`.
 *
 * @UXGuidelines
 * - Place any visible number or caption yourself with typography; the Rating carries none.
 */
export const Rating: FunctionComponent<IRatingProps> = ({
  value,
  label,
  valueText,
  testId,
}) => {
  if (!Number.isFinite(value)) {
    throw new RatingConfigurationError(
      `value must be a finite number (got value=${value})`,
    );
  }

  return (
    // biome-ignore lint/a11y/useSemanticElements: the native <meter> cannot draw stars and its fill is unstylable cross-browser; the ARIA meter pattern on a div carries the same semantics, as Meter does (#105, #185).
    <div
      role={'meter'}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={STAR_POSITIONS.length}
      aria-label={label}
      aria-valuetext={valueText}
      data-testid={testId}
      className={rating()}
    >
      {STAR_POSITIONS.map((position) => {
        const style: RatingStarStyle = {
          '--rating-star-share': filledShareOfStar(value, position),
        };
        return (
          <span
            key={position}
            aria-hidden={'true'}
            className={ratingStar()}
            style={style}
          >
            <svg
              aria-hidden={'true'}
              focusable={false}
              viewBox={STAR_VIEW_BOX}
              className={ratingShape({ share: 'track' })}
            >
              <path d={STAR_OUTLINE} />
            </svg>
            <span className={ratingFilledShare()}>
              <svg
                aria-hidden={'true'}
                focusable={false}
                viewBox={STAR_VIEW_BOX}
                className={ratingShape({ share: 'filled' })}
              >
                <path d={STAR_OUTLINE} />
              </svg>
            </span>
          </span>
        );
      })}
    </div>
  );
};
