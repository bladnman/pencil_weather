/**
 * Captures 3 different cities with different weather states
 * and stitches them into a single hero image for the README.
 *
 * Usage: npx playwright test scripts/hero-screenshot.ts
 *   or:  npx tsx scripts/hero-screenshot.ts
 */

import { chromium } from "@playwright/test";
import sharp from "sharp";
import path from "path";

const CITIES = [
  {
    name: "Honolulu, HI",
    mock: {
      location: "Honolulu, HI",
      date: "Saturday, March 21",
      currentTemp: 82,
      hourlyForecasts: [
        { time: "11 AM", hour: 11, precipitationProbability: 0, weatherCode: 0, temperature: 81 },
        { time: "12 PM", hour: 12, precipitationProbability: 0, weatherCode: 1, temperature: 83 },
        { time: "1 PM", hour: 13, precipitationProbability: 5, weatherCode: 1, temperature: 84 },
        { time: "2 PM", hour: 14, precipitationProbability: 0, weatherCode: 0, temperature: 83 },
        { time: "3 PM", hour: 15, precipitationProbability: 0, weatherCode: 0, temperature: 82 },
      ],
      maxProbability: 5,
      peakHourLabel: "1 PM",
      weatherCondition: "clear",
      outlookDescription: "Clear skies, 82°",
    },
  },
  {
    name: "Portland, OR",
    mock: {
      location: "Portland, OR",
      date: "Saturday, March 21",
      currentTemp: 48,
      hourlyForecasts: [
        { time: "11 AM", hour: 11, precipitationProbability: 30, weatherCode: 61, temperature: 48 },
        { time: "12 PM", hour: 12, precipitationProbability: 45, weatherCode: 61, temperature: 47 },
        { time: "1 PM", hour: 13, precipitationProbability: 55, weatherCode: 63, temperature: 46 },
        { time: "2 PM", hour: 14, precipitationProbability: 60, weatherCode: 63, temperature: 46 },
        { time: "3 PM", hour: 15, precipitationProbability: 50, weatherCode: 61, temperature: 47 },
      ],
      maxProbability: 60,
      peakHourLabel: "2 PM",
      weatherCondition: "rain",
      outlookDescription: "Rain Expected, 48°",
    },
  },
  {
    name: "Tokyo, JP",
    mock: {
      location: "Tokyo, JP",
      date: "Sunday, March 22",
      currentTemp: 41,
      hourlyForecasts: [
        { time: "10 AM", hour: 10, precipitationProbability: 45, weatherCode: 63, temperature: 43 },
        { time: "11 AM", hour: 11, precipitationProbability: 65, weatherCode: 65, temperature: 42 },
        { time: "12 PM", hour: 12, precipitationProbability: 80, weatherCode: 65, temperature: 41 },
        { time: "1 PM", hour: 13, precipitationProbability: 90, weatherCode: 95, temperature: 40 },
        { time: "2 PM", hour: 14, precipitationProbability: 95, weatherCode: 95, temperature: 40 },
      ],
      maxProbability: 95,
      peakHourLabel: "2 PM",
      weatherCondition: "storm",
      outlookDescription: "Storm Expected, 41°",
    },
  },
];

const GAP = 24;
const PHONE_W = 393;
const PHONE_H = 852;

async function main() {
  const browser = await chromium.launch();
  const screenshots: Buffer[] = [];

  for (const city of CITIES) {
    const context = await browser.newContext({
      viewport: { width: PHONE_W, height: PHONE_H },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();

    // Mock the weather API with city-specific data
    await page.route("**/api/weather**", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(city.mock),
      });
    });

    await page.goto("http://localhost:3000");
    await page.waitForSelector('[data-testid="weather-app"]', { timeout: 15000 });

    // Wait for particle animations to start and settle
    const hasWeather = city.mock.maxProbability > 10;
    await page.waitForTimeout(hasWeather ? 3000 : 1000);

    // Screenshot just the phone element
    const appEl = page.locator('[data-testid="weather-app"]');
    const shot = await appEl.screenshot({ type: "png" });
    screenshots.push(shot);

    await context.close();
  }

  await browser.close();

  // Stitch images side by side with a gap
  const images = await Promise.all(screenshots.map((s) => sharp(s).metadata().then((m) => ({ buf: s, w: m.width!, h: m.height! }))));

  const totalWidth = images.reduce((sum, img) => sum + img.w, 0) + GAP * (images.length - 1);
  const maxHeight = Math.max(...images.map((img) => img.h));

  const composites = images.map((img, i) => ({
    input: img.buf,
    left: images.slice(0, i).reduce((sum, prev) => sum + prev.w + GAP, 0),
    top: Math.round((maxHeight - img.h) / 2),
  }));

  const outPath = path.join(__dirname, "..", "docs", "hero.png");

  await sharp({
    create: {
      width: totalWidth,
      height: maxHeight,
      channels: 4,
      background: { r: 255, g: 255, b: 255, alpha: 0 },
    },
  })
    .composite(composites)
    .png()
    .toFile(outPath);

  console.log(`Hero image saved to ${outPath} (${totalWidth}x${maxHeight})`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
