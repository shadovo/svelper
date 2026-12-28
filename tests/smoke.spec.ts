import { expect, test, type Locator } from '@playwright/test';

const expectImageLoaded = async (image: Locator) => {
	await image.scrollIntoViewIfNeeded();
	await expect
		.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0))
		.toBe(true);
};

test('front page lists articles with optimized images', async ({ page }) => {
	await page.goto('/');
	await expect(page).toHaveTitle(/Svelper/);
	await expect(page.getByText('Using vite-imagetools with SvelteKit')).toBeVisible();
	await expect(page.locator('picture source[type="image/webp"]').first()).toBeAttached();
	await expectImageLoaded(page.locator('picture img').first());
});

test('tag page only lists articles with that tag', async ({ page }) => {
	await page.goto('/games');
	await expect(page.getByRole('heading', { name: 'Minesweeper' })).toBeVisible();
	await expect(page.getByText('Using vite-imagetools with SvelteKit')).toHaveCount(0);
});

test('minesweeper reveals a cell on click', async ({ page }) => {
	await page.goto('/games/minesweeper', { waitUntil: 'networkidle' });
	const cells = page.locator('.board td');
	const before = await page.locator('.board tbody').innerHTML();
	await cells.first().click();
	await expect.poll(() => page.locator('.board tbody').innerHTML()).not.toBe(before);
});

test('code article renders highlighted code', async ({ page }) => {
	await page.goto('/code/components/pagination');
	await expect(page.locator('pre code .token').first()).toBeVisible();
});

test('feed returns articles and tags', async ({ request }) => {
	const response = await request.get('/api/feed/games');
	expect(response.ok()).toBe(true);
	const { articles, tags } = await response.json();
	expect(articles.length).toBeGreaterThan(0);
	expect(tags.map(({ tag }: { tag: { slug: string } }) => tag.slug)).toContain('games');
});

test('unknown tag shows the 404 page', async ({ page }) => {
	const response = await page.goto('/does-not-exist');
	expect(response?.status()).toBe(404);
	await expect(page.getByRole('heading', { name: 'The page does not exist' })).toBeVisible();
});
