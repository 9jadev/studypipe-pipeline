// usage: node shoot-kit.mjs <lessonDir> <out-prefix> [width]
import { chromium } from "playwright";
import path from "path";
const [, , lesson, out, w] = process.argv;
const width = +(w || 360);
const browser = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });
const ctx = await browser.newContext({ viewport: { width, height: 760 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
page.setDefaultTimeout(60000);
const errs = [];
page.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
page.on("pageerror", e => errs.push("PAGEERROR " + e.message));
const file = lesson.endsWith(".html") ? lesson : path.join(lesson, "index.html");
await page.goto("file://" + path.resolve(file), { waitUntil: "domcontentloaded" });
await page.waitForTimeout(1500);
const isHub = file.endsWith("html/index.html");
const sel = isHub ? "#lab" : "#practical";
await page.evaluate(s => { const e = document.querySelector(s); if (e) window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 40); }, sel);
await page.waitForTimeout(2500);
const stageSel = isHub ? "#lab-canvas" : "#bench-canvas";
const stage = await page.$(stageSel);
if (stage) await (await stage.evaluateHandle(c => c.parentElement)).asElement().screenshot({ path: out + "-bench-0.png" });
// click run test (first reagent), then excess + run, then 2nd sample + run
const clickBtn = async (txt) => {
  const rootSel = isHub ? "#lab" : "#bench-controls";
  const b = await page.$(`${rootSel} button`);
  const found = await page.evaluate(({ rootSel, txt }) => {
    const btns = Array.from(document.querySelectorAll(`${rootSel} button`));
    const target = btns.find(b => b.textContent.trim().toLowerCase() === txt.toLowerCase());
    if (target) { target.click(); return true; }
    return false;
  }, { rootSel, txt });
  return found;
};

if (isHub) {
  const r = await page.$("#lab-run"); if (r) await r.click();
} else {
  await clickBtn("Run test"); await page.waitForTimeout(2000);
  const btns = await page.$$("#bench-controls .an-row:first-child button");
  if (btns[1]) { await btns[1].click(); await page.waitForTimeout(500); await clickBtn("Run test"); await page.waitForTimeout(2000); }
  if (await clickBtn("Add excess")) { await page.waitForTimeout(500); await clickBtn("Run test"); await page.waitForTimeout(2000); }
}
await page.waitForTimeout(1000);
if (stage) await (await stage.evaluateHandle(c => c.parentElement)).asElement().screenshot({ path: out + "-bench-1.png" });
const sec = await page.$(sel); if (sec) await sec.screenshot({ path: out + "-section.png" });
// zoom
const z = await page.$("#zoom");
if (z) {
  await page.evaluate(() => { const e = document.querySelector("#zoom"); if (e) window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 40); });
  await page.waitForTimeout(2000);
  const zs = await page.$("#zoom-canvas");
  if (zs) await (await zs.evaluateHandle(c => c.parentElement)).asElement().screenshot({ path: out + "-zoom-0.png" });
  await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll("#zoom-controls button")).find(b => b.textContent.trim() === "Run the zoom");
    if (btn) btn.click();
  });
  await page.waitForTimeout(3000);
  if (zs) await (await zs.evaluateHandle(c => c.parentElement)).asElement().screenshot({ path: out + "-zoom-1.png" });
  const modes = await page.$$("#zoom-controls .an-row button");
  if (modes[1]) {
    await modes[1].click(); await page.waitForTimeout(1200);
    if (zs) await (await zs.evaluateHandle(c => c.parentElement)).asElement().screenshot({ path: out + "-zoom-2.png" });
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll("#zoom-controls button")).find(b => b.textContent.trim() === "Run the zoom");
      if (btn) btn.click();
    });
    await page.waitForTimeout(3000);
    if (zs) await (await zs.evaluateHandle(c => c.parentElement)).asElement().screenshot({ path: out + "-zoom-3.png" });
  }
  await z.screenshot({ path: out + "-zoomsec.png" });
}
console.log(JSON.stringify({ errs }, null, 1));
await browser.close();
