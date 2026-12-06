// Renders scripts/og.html to public/og.png at 1200x630 for the LinkedIn and social link preview.
// Usage: node scripts/render-og.cjs  (needs Playwright with Chromium installed)
const path = require("path");
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto("file://" + path.join(__dirname, "og.html"));
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(__dirname, "..", "public", "og.png") });
  await browser.close();
})();
