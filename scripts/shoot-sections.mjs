#!/usr/bin/env node
/**
 * Section-by-section visual capture for a unit (hub + lessons), for EYE review.
 * Unlike qa.mjs it screenshots EVERY section (including #practical benches and #zoom),
 * after scrolling it into view and letting 3D render, and reports horizontal overflow + console errors.
 *
 *   node scripts/shoot-sections.mjs topics/<slug> [lesson-0X|hub] [width=360]
 * Output: topics/<slug>/qa/sections-<width>/<page>-NN-<id>.png and log.md
 */
import { chromium } from "playwright";
import fs from "fs"; import path from "path";
const slug = process.argv[2];
if (!slug) { console.error("usage: node scripts/shoot-sections.mjs topics/<slug> [lesson-0X|hub] [width]"); process.exit(2); }
const root = path.resolve(slug, "html");
const only = process.argv[3] === "hub" ? "index.html" : process.argv[3];
const width = +(process.argv[4] || 360), height = width > 600 ? 800 : 740;
const out = path.resolve(slug, "qa", "sections-" + width);
fs.mkdirSync(out, { recursive: true });
const lessons = fs.readdirSync(path.join(root, "lessons")).filter(d => /^lesson-\d+$/.test(d)).sort();
const pages = ["index.html", ...lessons.map(l => `lessons/${l}/index.html`)].filter(p => !only || (only === "index.html" ? p === "index.html" : p.includes(only)));
const browser = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });
const log = [];
for (const p of pages) {
  const tag = p === "index.html" ? "hub" : p.split("/")[1];
  for (const f of fs.readdirSync(out)) if (f.startsWith(tag + "-")) fs.unlinkSync(path.join(out, f));
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.setDefaultTimeout(30000);
  const errs = [];
  page.on("console", m => { if (m.type() === "error") errs.push("error: " + m.text().slice(0, 240)); });
  page.on("pageerror", e => errs.push("PAGEERROR: " + e.message.slice(0, 300)));
  page.on("requestfailed", r => errs.push("REQFAIL: " + r.url()));
  await page.goto("file://" + path.join(root, p));
  await page.waitForTimeout(2500);
  const ids = await page.evaluate(() => [...document.querySelectorAll("main section[id], body > section[id], section.l-hero")].map(s => s.id || "hero").filter((v, i, a) => a.indexOf(v) === i));
  let i = 0;
  for (const id of ids) {
    const el = await page.$(id === "hero" ? ".l-hero" : `[id="${id}"]`);
    if (!el) continue;
    await page.evaluate(id => { const e = document.getElementById(id); if (e) window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 60); }, id);
    await page.waitForTimeout(1500);
    try { await el.screenshot({ path: `${out}/${tag}-${String(i).padStart(2, "0")}-${id}.png`, timeout: 30000 }); }
    catch (e) { errs.push("SCREENSHOT FAILED (section too slow / hung): " + id); }
    i++;
  }
  const over = await page.evaluate(() => { const W = document.documentElement.clientWidth; return [...document.querySelectorAll("main *")].filter(e => { const r = e.getBoundingClientRect(); if (!r.width || r.right <= W + 2) return false; for (let a = e.parentElement; a; a = a.parentElement) { const o = getComputedStyle(a).overflowX; if (o === "auto" || o === "scroll" || o === "hidden") return false; } return true; }).slice(0, 12).map(e => (e.closest("section[id]") || {}).id + " > " + e.tagName + "." + [...e.classList].join(".") + " right=" + Math.round(e.getBoundingClientRect().right)); });
  const edge = await page.evaluate(() => { const s = document.querySelector(".l-sec h2"); return s ? Math.round(s.getBoundingClientRect().left) : null; });
  log.push(`## ${tag} (${width}px)\nsections: ${ids.join(", ")}\nfirst h2 left edge: ${edge}px${edge !== null && edge < 12 ? "  <-- NO GUTTER" : ""}\nunscrollable overflow: ${over.join(" | ") || "none"}\n` + [...new Set(errs)].map(e => "- " + e).join("\n"));
  await ctx.close();
}
fs.writeFileSync(out + "/log.md", log.join("\n\n") + "\n");
console.log(log.join("\n\n"));
console.log("\nScreenshots: " + out + "  (LOOK at every one)");
await browser.close();
