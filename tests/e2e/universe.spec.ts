import { expect, test, type Page } from '@playwright/test';

async function attachErrorCollectors(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const failedRequests: string[] = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });
  page.on('requestfailed', (req) => {
    failedRequests.push(`${req.method()} ${req.url()} (${req.failure()?.errorText ?? 'failed'})`);
  });

  return { consoleErrors, pageErrors, failedRequests };
}

async function verifyLoadedImages(page: Page) {
  const brokenImages = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('img'))
      .filter((img) => img.complete && img.naturalWidth === 0)
      .map((img) => img.getAttribute('src'));
  });
  expect(brokenImages).toEqual([]);
}

test.describe('Our Little Universe — End-to-End Flow & Responsive QA', () => {
  test('full recipient journey from gift opening to final surprise, persistence, and reset', async ({
    page,
  }) => {
    test.setTimeout(60_000);
    const { consoleErrors, pageErrors, failedRequests } = await attachErrorCollectors(page);

    // 1. Startup & Gift Opening
    await page.goto('/');
    await expect(
      page.getByRole('heading', { name: /A little universe, made just for you\./i }),
    ).toBeVisible();
    await verifyLoadedImages(page);

    await page.getByRole('button', { name: /Open Your Gift/i }).click();
    await expect(page.getByRole('heading', { name: /Welcome to Our Little Universe/i })).toBeVisible();
    await page.getByRole('button', { name: /Step Inside Our Sky/i }).click();

    // 2. Home Page & Daily Surprise
    await expect(page.getByRole('heading', { name: 'Our Little Universe', level: 1 })).toBeVisible();
    await page.getByRole('button', { name: /Reveal Today's Note/i }).click();
    await page.getByRole('button', { name: /Save Note/i }).click();
    await expect(page.getByRole('button', { name: /Saved to Favorites/i })).toBeVisible();

    // 3. Memory Constellation + Keyboard Escape + Persistence + Complete Unlock
    await page.getByRole('link', { name: 'Memories', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Our Memory Constellation' })).toBeVisible();

    const firstStar = page.getByTestId('star-node-star-spark');
    await firstStar.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('dialog')).toBeVisible();
    await verifyLoadedImages(page);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
    await expect(page.getByText('1 of 8 stars discovered.')).toBeVisible();

    // Refresh persistence check on Memories route
    await page.reload();
    await expect(page.getByText('1 of 8 stars discovered.')).toBeVisible();

    // Discover remaining 7 stars via accessible List View
    await page.getByRole('group', { name: 'Memory view mode' }).getByRole('button', { name: 'List View' }).click();
    for (let i = 0; i < 7; i += 1) {
      const undiscovered = page.getByRole('button', { name: /Undiscovered/i }).first();
      await undiscovered.click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await page.getByRole('button', { name: /Close dialog/i }).click();
    }
    await expect(page.getByText('8 of 8 stars discovered.')).toBeVisible();
    await expect(page.getByText('Every Star In Our Sky Is Glowing')).toBeVisible();

    // 4. Open When Letters
    await page.getByRole('link', { name: 'Letters', exact: true }).click();
    await page.getByTestId('envelope-letter-miss-me').click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.getByRole('button', { name: /Fold Envelope Back/i }).click();
    await expect(page.getByText('1 of 8 opened.')).toBeVisible();

    // 5. Love Jar
    await page.getByRole('link', { name: 'Love Jar', exact: true }).click();
    await page.getByRole('button', { name: /Pick a Little Love/i }).click();
    await page.getByRole('button', { name: /Save Favorite/i }).click();
    await expect(page.getByRole('heading', { name: /Saved Favorites \(1\)/i })).toBeVisible();

    // 6. Quiz Completion, Replay, & Memory Match
    await page.getByRole('link', { name: 'Play', exact: true }).click();
    await page.getByRole('button', { name: /Start the Quiz/i }).click();
    for (let q = 0; q < 6; q += 1) {
      const firstOption = page
        .getByRole('region', { name: 'Quiz question' })
        .getByRole('button')
        .first();
      await firstOption.click();
      const advanceBtn = page.getByRole('button', {
        name: q < 5 ? /Next Question/i : /See Results/i,
      });
      await advanceBtn.click();
    }
    await expect(page.getByText(/Quiz Complete/i)).toBeVisible();
    await page.getByRole('button', { name: /Replay Quiz/i }).click();
    await expect(page.getByText(/Question 1 of 6/i)).toBeVisible();

    await page.getByRole('tab', { name: /Memory Match/i }).click();
    await expect(page.getByRole('heading', { name: 'Constellation Memory Match' })).toBeVisible();
    await page.getByRole('button', { name: 'Hidden star card 1', exact: true }).click();
    await page.getByRole('button', { name: 'Hidden star card 2', exact: true }).click();
    await expect(page.getByText('Moves: 1')).toBeVisible();
    await page.getByRole('button', { name: /Restart/i }).click();
    await expect(page.getByText('Moves: 0')).toBeVisible();

    // 7. Bucket List Create, Complete, Edit, Delete, Filter
    await page.getByRole('link', { name: 'Future', exact: true }).click();
    await page.getByLabel('Dream or Plan').fill('Stargaze from a cozy hill');
    await page.getByLabel('Optional Little Detail').fill('Bring warm tea');
    await page.getByRole('button', { name: /Add Dream/i }).click();
    await expect(page.getByText('Stargaze from a cozy hill')).toBeVisible();

    await page.getByRole('button', { name: 'Edit "Stargaze from a cozy hill"' }).click();
    await page.getByLabel('Edit dream title').fill('Stargaze with warm cocoa');
    await page.getByRole('button', { name: /Save Changes/i }).click();
    await expect(page.getByText('Stargaze with warm cocoa')).toBeVisible();

    await page.getByRole('button', { name: 'Mark "Stargaze with warm cocoa" as completed' }).click();
    await page.getByRole('button', { name: 'Completed', exact: true }).click();
    await expect(page.getByText('Stargaze with warm cocoa')).toBeVisible();

    await page.getByRole('button', { name: 'Delete "Stargaze with warm cocoa"' }).click();
    await expect(page.getByText('Stargaze with warm cocoa')).toBeHidden();

    // 8. Secret Final Surprise
    await page.getByRole('link', { name: /Final Surprise/i }).click();
    await expect(page.getByRole('heading', { name: 'Every Star Points Back to You' })).toBeVisible();
    await verifyLoadedImages(page);
    await page.getByRole('link', { name: /Revisit Our Universe/i }).click();
    await expect(page.getByRole('heading', { name: 'Our Little Universe', level: 1 })).toBeVisible();

    // 9. Settings, Corrupted Storage Recovery & Reset
    await page.getByRole('link', { name: /Settings and gift info/i }).click();
    await page.getByRole('radio', { name: /Reduced Motion/i }).click();
    await expect(page.locator('html')).toHaveAttribute('data-reduced-motion', 'true');

    await page.getByRole('button', { name: /Reset Local Progress/i }).click();
    await page.getByRole('button', { name: /Yes, Reset Everything/i }).click();
    await expect(
      page.getByRole('heading', { name: /A little universe, made just for you\./i }),
    ).toBeVisible();

    // Verify recovery from corrupted LocalStorage
    await page.evaluate(() => {
      window.localStorage.setItem('our-little-universe:progress:v1', '{broken-json');
    });
    await page.reload();
    await expect(
      page.getByRole('heading', { name: /A little universe, made just for you\./i }),
    ).toBeVisible();

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(failedRequests).toEqual([]);
  });

  test('mobile navigation and zero horizontal overflow across all target widths', async ({
    page,
  }) => {
    const widths = [320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440, 1920];
    await page.goto('/');
    await page.getByRole('button', { name: /Skip Animation/i }).click();

    for (const width of widths) {
      await page.setViewportSize({ width, height: 844 });
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      expect(overflow, `Horizontal overflow detected at ${width}px`).toBe(false);
    }

    // Verify mobile bottom bar & More modal at 390px
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole('button', { name: 'More' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.getByRole('button', { name: /Our Future Together/i }).click();
    await expect(page.getByRole('heading', { name: 'Our Future Together' })).toBeVisible();
  });
});
