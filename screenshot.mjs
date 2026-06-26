import { chromium } from "playwright-core";

const BASE = process.env.BASE || "http://localhost:3100";
const pages = [
  { path: "/", file: "home" },
  { path: "/import-export", file: "page-import-export" },
  { path: "/demenagement", file: "page-demenagement" },
];

const browser = await chromium.launch({ channel: "msedge", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

for (const p of pages) {
  await page.goto(BASE + p.path, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  // déclenche les reveals
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 70));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(700);
  // vue haut de page
  await page.screenshot({ path: `screen/${p.file}.png` });
  console.log(`✓ screen/${p.file}.png`);
}

await browser.close();
console.log("Captures terminées.");
