#!/usr/bin/env node
/**
 * StudyPipe · Apply StudyMath (scripts/apply-math.mjs)
 *
 * Kept for the agents' existing command. It runs scripts/compile-math.mjs, which installs KaTeX +
 * the StudyMath v3 runtime, links them in every page, CHECKS every calculation numerically and
 * writes each page's math.js and qa/math-report.md.
 *
 *   node scripts/apply-math.mjs topics/<slug>   -> one topic
 *   node scripts/apply-math.mjs                 -> every topic in topics/
 *
 * Exit code 1 when any calculation has a wrong value or LaTeX that does not render.
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const compile = path.join(root, "scripts", "compile-math.mjs");
const arg = process.argv[2];
const topics = arg
  ? [path.resolve(arg)]
  : fs.readdirSync(path.join(root, "topics"))
      .filter((d) => !d.startsWith("_") && !d.startsWith("."))
      .map((d) => path.join(root, "topics", d))
      .filter((p) => fs.existsSync(path.join(p, "html", "index.html")));

let failed = 0;
for (const t of topics) {
  const r = spawnSync(process.execPath, [compile, t, ...process.argv.slice(3)], { stdio: "inherit", cwd: root });
  if (r.status !== 0) failed++;
}
if (failed) { console.error(`\napply-math: ${failed} topic(s) have wrong values or LaTeX errors. Fix the lesson text and run again.`); process.exit(1); }
