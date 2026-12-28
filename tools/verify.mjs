
import { chromium } from "playwright-core";

const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  args: [
    "--use-gl=angle",
    "--use-angle=swiftshader",
    "--enable-webgl",
    "--enable-unsafe-swiftshader",
    "--ignore-gpu-blocklist"
  ]
});

const ctx = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
const page = await ctx.newPage();

const errs = [];
page.on("pageerror", (e) => errs.push("pageerror: " + e.message));
page.on("console", (m) => {
  if (m.type() === "error" || m.type() === "warning") errs.push(m.type() + ": " + m.text());
});
page.on("requestfailed", (q) => errs.push("fail: " + q.url()));
page.on("response", (q) => {
  if (q.status() >= 400) errs.push(q.status() + ": " + q.url());
});

await page.goto("http://127.0.0.1:4413/lantai-b3/", { waitUntil: "networkidle" });
await page.waitForTimeout(1000);
await page.screenshot({ path: "previews/01-title.png" });

// Check robots.txt & meta robots
const metaRobots = await page.evaluate(() => document.querySelector('meta[name="robots"]')?.getAttribute("content"));
const robotsRes = await page.evaluate(async () => (await fetch("/lantai-b3/robots.txt")).text());

// Check adaptive engine UP and DOWN scaling
const adaptiveCheck = await page.evaluate(() => window.__lb3.testAdaptive());

// Gameplay screenshot: Anomaly floor (Ward Figure)
await page.evaluate(() => window.__lb3.setFloor(false, "ward-figure", 0.48));
await page.waitForTimeout(450);
await page.screenshot({ path: "previews/02-gameplay.png" });

// Gameplay screenshot: Safe floor (Glowing Kartu Akses)
await page.evaluate(() => window.__lb3.setFloor(true, "none", 0));
await page.waitForTimeout(450);
await page.screenshot({ path: "previews/02b-safe.png" });

// Book vault screenshot (unlock all 18 & verify every single cover)
await page.evaluate(() => {
  window.__lb3.unlockAll();
  window.__lb3.openVault();
});
await page.waitForTimeout(900);
const coverStats = await page.evaluate(() => {
  const imgs = [...document.querySelectorAll("#vault-modal img")];
  const broken = imgs.filter((i) => !i.complete || i.naturalWidth < 150).map((i) => i.src + ":" + i.naturalWidth);
  return { count: imgs.length, minW: Math.min(...imgs.map((i) => i.naturalWidth)), broken };
});
await page.screenshot({ path: "previews/03-books.png" });

// Check loss consolation book
await page.evaluate(() => {
  localStorage.removeItem("lantaib3-pustaka-v1");
  window.__lb3.showResult(false);
});
await page.waitForTimeout(500);
const lossCheck = await page.evaluate(() => ({
  heading: document.querySelector("#result-modal h2")?.textContent,
  label: document.querySelector("#result-modal .reward-label")?.textContent,
  books: document.querySelectorAll("#result-modal .reward-book").length,
  unlockedCount: JSON.parse(localStorage.getItem("lantaib3-pustaka-v1") || "[]").length,
}));

// Check HUD overlap on gameplay
await page.evaluate(() => window.__lb3.setFloor(false, "ward-figure", 0.48));
await page.waitForTimeout(250);
const hudRects = await page.evaluate(() => {
  const rect = (sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right) };
  };
  return {
    brand: rect(".brand-badge"),
    pills: rect(".hud-pills"),
    dock: rect(".action-dock"),
  };
});

console.log(JSON.stringify({ errs, metaRobots, robotsTxt: robotsRes.trim(), adaptiveCheck, coverStats, lossCheck, hudRects }, null, 2));
await browser.close();
