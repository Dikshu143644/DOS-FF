import { chromium } from "playwright";

const baseUrl = process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000";

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

const browser = await chromium.launch();
const consoleErrors = [];

try {
  for (const viewport of [
    { width: 390, height: 844 },
    { width: 768, height: 900 },
    { width: 1024, height: 900 },
    { width: 1440, height: 900 },
    { width: 1650, height: 953 }
  ]) {
    const page = await browser.newPage({ viewport });
    page.on("console", (message) => {
      if (message.type() === "error") {
        consoleErrors.push(message.text());
      }
    });
    await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    assert(overflow <= 1, `Horizontal overflow at ${viewport.width}px: ${overflow}px`);
    await page.close();
  }

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mobile.goto(baseUrl, { waitUntil: "domcontentloaded" });
  await mobile.waitForTimeout(2500);
  await mobile.getByLabel("Open menu").click();
  await mobile.getByText("DOS Arena Menu").waitFor();
  await mobile.getByRole("button", { name: "Close drawer", exact: true }).click();
  await mobile.goto(`${baseUrl}/tournaments`, { waitUntil: "domcontentloaded" });
  await mobile.waitForTimeout(2500);
  await mobile.getByRole("button", { name: "Filter" }).click();
  await mobile.getByText("Tournament filters").waitFor();
  await mobile.getByRole("button", { name: "Apply Filters" }).click();
  await mobile.close();

  const page = await browser.newPage({ viewport: { width: 1024, height: 900 } });
  await page.goto(`${baseUrl}/tournaments/dos-arena-cup`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2500);
  await page.getByRole("tab", { name: "Rounds" }).click();
  await page.getByText("Semi finals").waitFor();
  await page.goto(`${baseUrl}/auth`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2500);
  await page.getByLabel("Email address").fill("bad-email");
  await page.getByRole("button", { name: "Continue with Email" }).click();
  await page.getByText("Enter a valid email address").waitFor();
  await page.getByLabel("Email address").fill("player@dosarena.gg");
  await page.getByRole("button", { name: "Continue with Email" }).click();
  await page.close();

  assert(consoleErrors.length === 0, `Console errors: ${consoleErrors.join("\\n")}`);
} finally {
  await browser.close();
}
