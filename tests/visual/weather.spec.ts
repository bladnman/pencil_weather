import { test, expect } from "@playwright/test";
import { ALL_MOCKS } from "../mocks/weather-data";

// Intercept API calls and return mock data
async function mockWeatherApi(page: import("@playwright/test").Page, mockName: keyof typeof ALL_MOCKS) {
  await page.route("**/api/weather**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(ALL_MOCKS[mockName]),
    });
  });
}

for (const [name, _mock] of Object.entries(ALL_MOCKS)) {
  test(`renders ${name} intensity state`, async ({ page }) => {
    await mockWeatherApi(page, name as keyof typeof ALL_MOCKS);
    await page.goto("/");

    // Wait for the weather app to load (loading spinner gone)
    await page.waitForSelector('[data-testid="weather-app"]', { timeout: 10000 });

    // Wait for animations to settle
    await page.waitForTimeout(1500);

    // Take screenshot
    const screenshot = await page.screenshot({ fullPage: false });
    expect(screenshot).toBeTruthy();

    // Save screenshot for manual review
    await page.screenshot({
      path: `tests/visual/screenshots/${name}.png`,
      fullPage: false,
    });
  });
}

test("displays location and date", async ({ page }) => {
  await mockWeatherApi(page, "moderate");
  await page.goto("/");
  await page.waitForSelector('[data-testid="weather-app"]', { timeout: 10000 });

  const location = page.locator('[data-testid="location"]');
  await expect(location).toHaveText("Portland, OR");
});

test("displays correct max probability", async ({ page }) => {
  await mockWeatherApi(page, "heavy");
  await page.goto("/");
  await page.waitForSelector('[data-testid="weather-app"]', { timeout: 10000 });

  const probability = page.locator('[data-testid="max-probability"]');
  await expect(probability).toHaveText("80%");
});

test("shows 5 bar columns", async ({ page }) => {
  await mockWeatherApi(page, "moderate");
  await page.goto("/");
  await page.waitForSelector('[data-testid="weather-app"]', { timeout: 10000 });

  const bars = page.locator('[data-testid="bar-column"]');
  await expect(bars).toHaveCount(5);
});
