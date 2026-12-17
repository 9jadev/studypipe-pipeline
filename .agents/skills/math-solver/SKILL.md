---
name: math-solver
description: Typesets and CHECKS every calculation in a unit (worked examples, quiz explanations, Do Now answers, assignment solutions, formula banners) as KaTeX step cards with an explainer note under each line. A build script parses each calculation chain, verifies every "=" numerically and writes the LaTeX; the browser only displays what was checked. Use when writing calculation chains, when running or reading the math report, or when a calculation breakdown looks wrong.
---

# StudyMath v3 (`math-solver`)

**Principle: no maths is guessed in the browser.** Writers write plain calculation chains. The build parses each one with a
real expression parser (correct operator precedence), checks that every `=` is true to the rounding shown, generates the
LaTeX from the parse tree, renders it with KaTeX (offline), and builds the step tags and notes from what actually changed
between two lines. A wrong value fails the build. The old regex converter (`kits/math-solver/legacy/math-kit-v2.js`) is retired.

## Files
- `scripts/lib/math-chain.mjs`: tokenizer, parser, LaTeX writer, numeric evaluator and step/note builder (build time only).
- `scripts/compile-math.mjs`: `node scripts/compile-math.mjs topics/<slug> [--pages lesson-02,hub] [--check]`.
  Installs KaTeX (`assets/katex/`), `assets/js/study-math.js` and `assets/css/math.css`, links them in every page, collects
  every chain from the live pages, writes `<page>/math.js` (`window.STUDY_MATH`) and `topics/<slug>/qa/math-report.md`.
  Exit code 1 = at least one wrong value or LaTeX that does not render. `scripts/apply-math.mjs` calls it.
- `kits/math-solver/study-math.js`: the browser runtime (looks up compiled steps, renders with KaTeX; parses nothing).
- `kits/math-solver/math.css`: step-card styling.

## When to run it
After the lesson text is final and **again after every edit to a lesson, `data.js`, `retrieval-bank.js` or `welcome-*.js`**
(`math.js` is generated; a stale one shows up as a runtime miss and a QA failure). `node scripts/apply-math.mjs topics/<slug>`
is the same command. Never edit `math.js` by hand.

## How to write a calculation chain (so it compiles)
1. **One chain = one calculation in plain text**, with `=` between steps, inside `<code>` in worked examples and solutions,
   or as a sentence in quiz explanations and Do Now answers:
   `T = 2π√(m/k) = 2π√(0.30 ÷ 49) = 2π × 0.0782 = 0.49 s`
2. **Formula, then substitution, then evaluation, then answer with its unit.** Name the quantity on the left (`T = …`).
3. **Every `=` must be true.** Each line equals the one before, to the precision written. Round only in the last line, or keep
   one extra digit in the middle lines (0.0782, not 0.08). The checker allows only the rounding the numbers show; 59 ≠ 49.
4. **At most three operations per step.** If the report says `jump`, add the missing middle line (square, then divide, then square root).
5. **Brackets make fractions unambiguous:** `(1.80 × 10⁸) ÷ (2.25 × 10⁸)`, `(3.0 ÷ 10) mm⁻¹`. Write `1/2π` only for `1/(2π)`.
6. **Units** go after a number with a space (`2.94 N`, `49 N m⁻¹`, `3.6 km h⁻¹`, `100 μm`). When converting units keep the unit on
   every line (`3.0 cm⁻¹ = (3.0 ÷ 10) mm⁻¹ = 0.30 mm⁻¹`); a unit-less middle line is a false equation.
7. **No prose words inside a chain.** Put words before or after, not between `=` signs (`Plasma volume is 55 % of 8.0 cm³: 0.55 × 8.0 = 4.4 cm³`).
8. **Ratios and lists** (`2 : 5`, `a, b`) are not chains; write the value first (`= 0.40, the ratio 2 : 5`).
9. **Not maths?** Binary strings, code and codes: `<code data-nomath>8 = 1000</code>` (or the parent element) so the checker leaves them alone.
10. **Never write LaTeX or step notes by hand** for calculations; they are generated. Hand-written LaTeX is only for derivation
    displays (`<span class="sp-math" data-latex="…">`) and it is render-checked, not value-checked.

## Reading `qa/math-report.md`
- **error** (BLOCKING): a value is wrong, or LaTeX does not render. Fix the lesson text (and `02-lesson.md` / `03-questions.md`), never the report.
- **warn**: rounding drift up to 1 %. Re-round properly.
- **jump**: too many operations in one step. Add a line.
- **not typeset**: the parser could not read the text, so it stays as plain text (safe). Reword it as a chain if it should be typeset.

## Formula banners (`.eq`)
The formulas are typeset from the chain text; the guide under the banner is **authored**: put it in `data-note="…"` on the `.eq`
(or in the existing `.st` span). It is plain English written by the lesson author, not generated.

## Quality bar
- All steps are visible, no hidden steps; one operation per line; a note under every line.
- Final answers are boxed with their unit.
- `node scripts/compile-math.mjs topics/<slug>` ends with `verdict: PASS` before steps 7 and 8 run.
