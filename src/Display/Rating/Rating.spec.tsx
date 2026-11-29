import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Rating } from './Rating';
import { RatingConfigurationError } from './RatingConfigurationError';

// jsdom performs no layout, so the painted width cannot be measured here; what is checkable is
// the share each star hands its stylesheet. The stories measure the painted result.
const starShares = (rating: HTMLElement): number[] =>
  Array.from(rating.children, (star) =>
    Number((star as HTMLElement).style.getPropertyValue('--rating-star-share')),
  );

const filledStars = (rating: HTMLElement): number =>
  starShares(rating).reduce((total, share) => total + share, 0);

describe('Rating', () => {
  it('is discoverable as a meter named by its label, so assistive technology reads what the amount measures', () => {
    render(<Rating value={3.5} label={'Popularity'} />);
    expect(
      screen.getByRole('meter', { name: 'Popularity' }),
    ).toBeInTheDocument();
  });

  it('reports the value on the fixed scale of zero to five', () => {
    render(<Rating value={3.5} label={'Popularity'} />);
    const rating = screen.getByRole('meter');
    expect(rating).toHaveAttribute('aria-valuenow', '3.5');
    expect(rating).toHaveAttribute('aria-valuemin', '0');
    expect(rating).toHaveAttribute('aria-valuemax', '5');
  });

  it('carries the value text exactly when supplied, so a screen reader hears the consumer wording instead of a bare number', () => {
    const { rerender } = render(
      <Rating value={3.5} label={'Popularity'} valueText={'3.5 of 5 stars'} />,
    );
    expect(screen.getByRole('meter')).toHaveAttribute(
      'aria-valuetext',
      '3.5 of 5 stars',
    );
    rerender(<Rating value={3.5} label={'Popularity'} />);
    expect(screen.getByRole('meter')).not.toHaveAttribute('aria-valuetext');
  });

  it('renders no visible wording of its own - the label and value text are accessible-only', () => {
    const { container } = render(
      <Rating value={3.5} label={'Popularity'} valueText={'3.5 of 5 stars'} />,
    );
    expect(container.textContent).toBe('');
  });

  it('is not focusable, since it displays an amount and takes no interaction', () => {
    render(<Rating value={3.5} label={'Popularity'} />);
    const rating = screen.getByRole('meter');
    expect(rating).not.toHaveAttribute('tabindex');
    expect(rating.querySelector('[tabindex], a, button')).toBeNull();
  });

  it('draws five stars and hides every one from the accessibility tree - the meter role already carries the amount', () => {
    render(<Rating value={3.5} label={'Popularity'} />);
    const rating = screen.getByRole('meter');
    expect(rating.children).toHaveLength(5);
    for (const star of rating.children) {
      expect(star).toHaveAttribute('aria-hidden', 'true');
    }
    for (const drawing of rating.querySelectorAll('svg')) {
      expect(drawing.closest('[aria-hidden="true"]')).not.toBeNull();
    }
  });

  it('lands the testId on the semantic root, the consumer e2e hook', () => {
    render(<Rating value={3.5} label={'Popularity'} testId={'rating'} />);
    expect(screen.getByTestId('rating')).toBe(screen.getByRole('meter'));
  });

  it.each([
    [0, [0, 0, 0, 0, 0]],
    [2.5, [1, 1, 0.5, 0, 0]],
    [3.7, [1, 1, 1, 0.7, 0]],
    [5, [1, 1, 1, 1, 1]],
  ])(
    'fills %s of the five stars, whole stars first and the remainder as a share of the next',
    (value, shares) => {
      render(<Rating value={value} label={'Popularity'} />);
      const rating = screen.getByRole('meter');
      starShares(rating).forEach((share, index) => {
        expect(share).toBeCloseTo(shares[index] ?? Number.NaN, 10);
      });
      expect(filledStars(rating)).toBeCloseTo(value, 10);
    },
  );

  it('applies no rounding, step or floor - the scale mapping is the consumer own', () => {
    render(<Rating value={0.03} label={'Popularity'} />);
    expect(starShares(screen.getByRole('meter'))[0]).toBeCloseTo(0.03, 10);
  });

  it.each([
    [-1, 0],
    [6, 5],
  ])(
    'clamps the filled share for off-range value %s to %s stars while preserving the raw announcement',
    (value, stars) => {
      render(<Rating value={value} label={'Popularity'} />);
      const rating = screen.getByRole('meter');
      expect(filledStars(rating)).toBe(stars);
      expect(rating).toHaveAttribute('aria-valuenow', String(value));
    },
  );

  it.each([
    ['NaN', Number.NaN],
    ['positive infinity', Number.POSITIVE_INFINITY],
    ['negative infinity', Number.NEGATIVE_INFINITY],
  ])(
    'throws RatingConfigurationError for %s, a programmer error rather than a state to repair',
    (_case, value) => {
      expect(() =>
        render(<Rating value={value} label={'Broken'} />),
      ).toThrowError(RatingConfigurationError);
    },
  );

  it('keeps its semantics and shares under RTL direction - the fill flows from inline-start by logical placement, not a physical offset', () => {
    render(
      <div dir={'rtl'}>
        <Rating value={3.7} label={'Popularity'} />
      </div>,
    );
    const rating = screen.getByRole('meter', { name: 'Popularity' });
    expect(rating).toHaveAttribute('aria-valuenow', '3.7');
    expect(filledStars(rating)).toBeCloseTo(3.7, 10);
  });

  it('does not judge the label contents - an empty string renders, its wording being the consumer responsibility', () => {
    expect(() => render(<Rating value={3} label={''} />)).not.toThrow();
  });
});
