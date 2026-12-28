import { chromium } from "playwright-core";

const base = "http://localhost:3000";
const pages = [
  ["home", "/"],
  ["shop", "/shop"],
  ["product", "/product/vitamin-c-serum"],
  ["admin-products", "/admin/products"],
  ["admin-edit", null],
];

const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const sizes = [["phone", 390, 844], ["desktop", 1440, 900]];

for (const [label, width, height] of sizes) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2 });
  const page = await context.newPage();
  for (const [name, path] of pages) {
    let url = path ? base + path : null;
    if (!url) {
      await page.goto(base + "/admin/products", { waitUntil: "networkidle" });
      const href = await page.locator('a:has-text("تعديل")').first().getAttribute("href");
      url = base + href;
    }
    const res = await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForTimeout(900);
    const file = `/downloads/roqa/${name}-${label}.png`;
    await page.screenshot({ path: file, fullPage: name !== "admin-edit" });
    const title = await page.title();
    const bodyLen = (await page.locator("body").innerText()).length;
    console.log(`${name}-${label}: ${res.status()} "${title}" chars=${bodyLen} -> ${file}`);
  }
  await context.close();
}
await browser.close();
