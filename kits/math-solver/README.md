# StudyMath v3 (`kits/math-solver/`)

Typesets calculations as KaTeX step cards, **and checks them**. Nothing is guessed in the browser.

## How it works
1. Writers write plain calculation chains (`T = 2π√(m/k) = 2π√(0.30 ÷ 49) = 0.49 s`). Rules: `.agents/skills/math-solver/SKILL.md`.
2. `node scripts/compile-math.mjs topics/<slug>` (also run by `scripts/apply-math.mjs`) opens each page, collects every chain,
   parses it with `scripts/lib/math-chain.mjs` (real parser, correct operator precedence), checks every `=` numerically to the
   rounding shown, generates the LaTeX from the parse tree, renders it with KaTeX (`throwOnError`) and writes
   `<page>/math.js` (`window.STUDY_MATH`) plus `topics/<slug>/qa/math-report.md`. A wrong value = exit code 1.
3. `study-math.js` (this folder, installed as `assets/js/study-math.js`) looks each chain up in `STUDY_MATH` and renders it with
   `assets/katex/katex.min.js`. A chain that is not in `STUDY_MATH` stays plain text and is listed in `StudyMath.misses`; QA fails on stale data.

## Files
- `study-math.js`: browser runtime. API: `StudyMath.tex(text, display)`, `renderLatex`, `upgradePage(root)`, `collect()` (build only), `misses`, `version` (3).
- `math.css`: step cards (`.m-calc-wrap`, `.m-step`, `.m-step-eq`, `.m-step-note`), banners (`.m-eq-note`), `.sp-math` wrappers.
- `legacy/math-kit-v2.js`: the retired regex converter, kept for reference only. Do not use.

## Page hooks
`ol.steps-sol > li code` → step card · `.reveal-body / .qexp / .dn-a` (code or sentences) → inline maths + card ·
`.eq / .f-eq / .law-eq` → formulas (the guide under `.eq` is authored: `data-note` or `.st`) · `.answer-line` → boxed answers ·
`.sp-math[data-latex]` and `[data-tex]` → authored LaTeX (render-checked) · `data-nomath` on an element → left alone.
