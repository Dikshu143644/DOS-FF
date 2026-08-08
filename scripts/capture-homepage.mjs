import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const baseUrl = process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000";
const outDir = path.resolve("artifacts/visual-comparison");

const viewports = [
  { name: "homepage-desktop-1650x953.png", width: 1650, height: 953 },
  { name: "homepage-mobile-390x844.png", width: 390, height: 844 }
];

await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();

try {
  for (const viewport of viewports) {
    const page = await browser.newPage({
      viewport: { width: viewport.width, height: viewport.height },
      deviceScaleFactor: 1
    });
    await page.goto(baseUrl, { timeout: 120000, waitUntil: "domcontentloaded" });
    await page.waitForTimeout(1600);
    const scrollHeight = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= scrollHeight; y += Math.floor(viewport.height * 0.8)) {
      await page.evaluate((position) => window.scrollTo(0, position), y);
      await page.waitForTimeout(160);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(outDir, viewport.name),
      fullPage: true
    });
    await page.close();
  }
} finally {
  await browser.close();
}
