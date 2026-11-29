import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, realpathSync } from 'node:fs';
import { createRequire } from 'node:module';

// RATING_STORYBOOK_URL=http://localhost:6185 npm exec --yes --package=playwright@1.64.1 -- node scripts/browser/rating.mjs
// Run `npm run build` first: every story is also replayed against the published dist stylesheet.
const executable = realpathSync(
  execFileSync('which', ['playwright'], { encoding: 'utf8' }).trim(),
);
const { chromium } = createRequire(executable)('playwright');
const browser = await chromium.launch();
const page = await browser.newPage();
const base = process.env.RATING_STORYBOOK_URL ?? 'http://localhost:6185';
const artifacts = process.env.RATING_ARTIFACTS ?? '/tmp/lib185-browser';
mkdirSync(artifacts, { recursive: true });
const errors = [];
const assertionErrors = [];
page.on('pageerror', (error) => errors.push(error.message));
page.on('console', (message) => {
  if (message.type() === 'error' && message.text().includes('AssertionError'))
    assertionErrors.push(message.text());
});
const record = (name, result) =>
  process.stdout.write(`${JSON.stringify({ name, ...result })}\n`);
const root = () => page.locator('#storybook-root');
const open = async (story, theme) => {
  await page.goto(
    `${base}/iframe.html?id=display-rating--${story}&viewMode=story&globals=theme:${theme}`,
  );
  await root().getByRole('meter').first().waitFor();
  await page.waitForFunction(
    (dark) => document.documentElement.classList.contains('dark') === dark,
    theme === 'dark',
  );
  await page.waitForFunction(
    () => window.__STORYBOOK_PREVIEW__?.currentRender?.phase === 'finished',
  );
};
const swapInDistStylesheet = async (stylesheet) => {
  await page.evaluate(() => {
    for (const element of document.querySelectorAll(
      'style[data-vite-dev-id],link[rel="stylesheet"]',
    ))
      element.remove();
  });
  for (const file of [
    '../../.storybook/storybook.css',
    `../../dist/${stylesheet}`,
  ])
    await page.addStyleTag({
      content: readFileSync(new URL(file, import.meta.url), 'utf8'),
    });
};
// Each star reports the share of its own outline the fill covers and the paint of both shapes,
// read from the rendered page - the same facts the stories' play functions assert.
const drawnStars = () =>
  root()
    .getByRole('meter')
    .evaluateAll((ratings) =>
      ratings.map((rating) => ({
        label: rating.getAttribute('aria-label'),
        width: rating.getBoundingClientRect().width,
        stars: Array.from(rating.children, (star) => {
          const shape = star.querySelector('path').getBoundingClientRect();
          const filled = star.querySelector('span').getBoundingClientRect();
          const covered =
            Math.min(shape.right, filled.right) -
            Math.max(shape.left, filled.left);
          const [track, fill] = Array.from(
            star.querySelectorAll('svg'),
            (drawing) => getComputedStyle(drawing),
          );
          return {
            share: Math.round((Math.max(covered, 0) / shape.width) * 100) / 100,
            track: track.fill,
            outline: track.stroke,
            fill: fill.fill,
          };
        }),
      })),
    );
const accessibleNodes = async () => {
  const session = await page.context().newCDPSession(page);
  const { nodes } = await session.send('Accessibility.getFullAXTree');
  await session.detach();
  return nodes.filter((node) => !node.ignored);
};
const stories = [
  'default',
  'across-the-scale',
  'right-to-left',
  'off-range',
  'with-value-text',
  'star-size',
  'dark',
  'forced-colours',
];

try {
  for (const forcedColors of ['none', 'active']) {
    await page.emulateMedia({ forcedColors });
    for (const theme of ['light', 'dark']) {
      for (const story of stories) {
        await open(story, theme);
        record('story plays', { story, theme, forcedColors });
      }
      const stylesheet = `styles.${theme}.css`;
      await open('across-the-scale', theme);
      const source = await drawnStars();
      await swapInDistStylesheet(stylesheet);
      const published = await drawnStars();
      assert.deepEqual(published, source, `${stylesheet} draws the same row`);
      assert.deepEqual(
        published.map((rating) =>
          rating.stars.reduce((total, star) => total + star.share, 0),
        ),
        [0, 2.5, 3.7, 5],
      );
      await page.screenshot({
        path: `${artifacts}/rating-${theme}-forced-${forcedColors}.png`,
      });
      record('published stylesheet draws the scale', {
        stylesheet,
        forcedColors,
        fractional: published[2],
      });
    }
  }

  await page.emulateMedia({ forcedColors: 'none' });
  await open('with-value-text', 'light');
  const nodes = await accessibleNodes();
  const meters = nodes.filter((node) => node.role?.value === 'meter');
  assert.equal(meters.length, 1);
  assert.equal(meters[0].name?.value, 'Popularity');
  assert.deepEqual(meters[0].childIds ?? [], []);
  assert.equal(
    nodes.some((node) => ['image', 'img'].includes(node.role?.value)),
    false,
  );
  await page.keyboard.press('Tab');
  assert.equal(
    await page.evaluate(() =>
      document
        .querySelector('#storybook-root')
        .contains(document.activeElement),
    ),
    false,
  );
  record('one unfocusable meter, drawing hidden', { meter: meters[0].name });

  assert.deepEqual(errors, [], 'No uncaught browser errors');
  assert.deepEqual(assertionErrors, [], 'No failing play functions');
  process.stdout.write('PASS Rating browser acceptance\n');
} finally {
  await browser.close();
}
