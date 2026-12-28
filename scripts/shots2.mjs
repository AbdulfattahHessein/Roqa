import { chromium } from "playwright-core";

const base = "http://localhost:3000";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });

for (const [label, width, height] of [["phone", 390, 844], ["desktop", 1440, 900]]) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2 });
  const page = await context.newPage();

  await page.goto(base + "/admin/login", { waitUntil: "networkidle" });
  await page.screenshot({ path: `/downloads/roqa2/login-${label}.png`, fullPage: false });

  const res = await page.goto(base + "/admin/products", { waitUntil: "networkidle" });
  console.log("guard", label, "url:", new URL(page.url()).pathname, res.status());

  await page.fill("#email", "admin@roqa.shop");
  await page.fill("#password", "RoqaDemo2026!");
  await page.click('button[type="submit"]');
  await page.waitForURL("**/admin", { timeout: 30000 });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `/downloads/roqa2/admin-overview-${label}.png`, fullPage: false });
  console.log("logged in", label, new URL(page.url()).pathname);

  await page.goto(base + "/admin/products", { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  await page.screenshot({ path: `/downloads/roqa2/admin-products-${label}.png`, fullPage: false });

  await page.goto(base + "/product/vitamin-c-serum", { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  const reviews = page.locator("#reviews");
  await reviews.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await reviews.screenshot({ path: `/downloads/roqa2/reviews-${label}.png` });
  const dates = await page.locator("#reviews time").allInnerTexts();
  console.log("dates", label, JSON.stringify(dates.slice(0, 5)));

  await context.close();
}
await browser.close();
