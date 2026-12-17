# Review: ss3-chem-qualitative-analysis (round 1)
verdict: FIX

## Blocking issues (must fix)

1. **Duplicate option in Lesson 04, Q9.** Both B and D read `0.880 g`, so the item had two correct options. Replace one with a genuine distractor and keep a single ticked answer.
2. **Honey evidence contradiction.** Lesson 06 Q10 said the Biuret test gave a violet colour (protein present), while Lesson 06 Part B b5 and `02-lesson.md` say the honey gives no protein. Align the stem, the option and the explanation.
3. **Answer-key imbalance and missing ticks in Lesson 01.** Q2 and Q6 had no tick, and after adding them the A/B/C/D balance was 4/3/2/3. Re-order the options of one item so each letter is used three times.
4. **Answer-index mismatch in Lesson 05 Q6 and Lesson 06 Q11.** The explanation named a different option from the ticked one. Re-order the options so the ticked option matches the explanation.
5. **Hydrogencarbonate missing.** `01-topic-map.md` lists HCO₃⁻, but `02-lesson.md` and `03-questions.md` only taught CO₃²⁻. Add `HCO₃⁻ + H⁺ → CO₂ + H₂O` to Lesson 04 and test it in Q1.
6. **Double salts, salt hydrolysis and group separation missing.** These are in the topic-map scope as theory extensions but were not taught or tested. Add a theory-extension table to Lesson 07 and a 3-mark question (b7).
7. **Terminal alkyne missing from the assessment.** Lesson 06 teaches the ammoniacal CuCl/AgNO₃ tests in the functional-group table, but no question tested it. Add it to Part B b1 and keep the question at 4 marks by grouping alkanol and alkanoic acid under one mark.
8. **Ambiguous lead test in Lesson 03 Q4.** Both KI and K₂CrO₄ give a yellow lead precipitate. Change the stem to "Which of these reagents…" so only one listed option is correct.
9. **Flawed solubility example in Lesson 01 b2(d).** Stirring Na₂CO₃ with PbSO₄ could convert PbSO₄ to PbCO₃, so the residue is not simply PbSO₄. Replace it with KNO₃ + PbSO₄.
10. **PbI₂ warming claim.** Lesson 03 b3 said PbI₂ dissolves on warming and reappears on cooling. That is the standard PbCl₂ behaviour and is not the safest confirmatory statement for PbI₂. Replace it with "insoluble in excess NH₃".
11. **Non-standard aluminate equation.** Lesson 03 Q12 option A used Na₃AlO₃. Replace it with the familiar molecular equation `Al(OH)₃ + NaOH → NaAlO₂ + 2H₂O` so the distractor is unambiguous.

## Minor issues (fix if quick)

1. Add a shared note that every story has a collapsible `#story-text` transcript; only Lesson 01 listed it explicitly.
2. The `[VERIFY]` tags on the lead flame colour, the blue-lake aluminium test, the Paper 3 mark split, the MgSO₄ HCO₃⁻ distinction and the group-separation wording should stay visible in `04-review.md` as residual items for the human, not be silently deleted.
3. Lesson 07 b7 was examiner language; after adding the theory extension, examiner language is still tested by Q9 and the table questions in b1, b3, b4 and b6, so the swap is safe.

## Calculation audit

- L01 WE1: MgSO₄ 120, 7H₂O 126, total 246, 51.2 % — correct.
- L01 WE2: 4.92 − 2.40 = 2.52; 2.40 ÷ 120 = 0.0200; 2.52 ÷ 18 = 0.140; 0.140 ÷ 0.0200 = 7.0 — correct.
- L01 WE3: 5.00 − 0.80 = 4.20; 4.20 ÷ 5.00 × 100 = 84.0 % — correct.
- L02 WE3: 0.0200 × 0.0250 = 0.000500; × 98 = 0.0490 g — correct.
- L03 WE3: 0.0100 × 0.0500 = 0.000500; 207 + 254 = 461; × 461 = 0.2305 g — correct.
- L04 WE1–2: 2.00 ÷ 100 = 0.0200; × 44 = 0.880 g; × 22.4 = 0.448 dm³ — correct.
- L05 WE1–3: 2.33 ÷ 233 = 0.0100; × 96 = 0.960; ÷ 3.00 × 100 = 32.0 %. 4.305 ÷ 143.5 = 0.0300; × 58.5 = 1.755; ÷ 2.00 × 100 = 87.75 → 87.8 %. Q = 0.00500 × (0.00500)² = 1.25 × 10⁻⁷ > 1.4 × 10⁻⁸ — correct.
- L06 WE1: 180 and 342; 2 × 180 − 18 = 342 — correct.
- L07 WE1–4: 3.00 g and 60.0 %; 1.56 g and 78.0 %; x = 7.0; 0.00200 mol, 0.00800 mol dm⁻³, 0.192 g, 0.768 g dm⁻³ — correct.

## Coverage matrix (first pass)

| Objective | Taught in | Tested by |
|---|---|---|
| LO1 qualitative analysis, observation vs inference | L01 | L01 Q1–2, b1 |
| LO2 colour, solubility, flame, heat | L01 | L01 Q3–12, b2–b4 |
| LO3 cations with NaOH/NH₃, amphoteric, confirm | L02–L03 | L02 Q1–12; L03 Q1–12; b1–b8 |
| LO4 anions, acidification, brown ring, gases | L04–L05 | L04 Q1–12; L05 Q1–12; b1–b8 |
| LO5 design a test sequence, controls | L02–L07 | L03 b5, L05 b4, L07 b1–b2 |
| LO6 organic functional groups and food tests | L06 | L06 Q1–12, b1–b8 |
| LO7 gravimetric, purity, water of crystallisation, Ksp | L01, L05, L07 | L01 Q8–10; L05 Q7–9; L07 Q5–8, b3–b6 |
| LO8 full practical and report | L07 | L07 Q1–12, b1–b8 |

## Confirmed 3D & Interactive Scenes for Renderer

| Scene ID | Type | Target parts / Events |
|---|---|---|
| `analysis-bench` | 3D SceneKit | `rack`, `tubeA`–`tubeF`, `dropperNaOH`, `dropperNH3`, `dropperBaCl2`, `dropperAgNO3`, `wire`, `flame`, `cobaltGlass`, `hardTube`, `funnel`, `filterPaper`, `residue`, `deliveryTube`, `gasJar`, `trough` |
| `analysis-zoom` | 3D SceneKit | `hydrate`, `flame`, `hydroxide`, `ammine`, `amphoteric`, `confirm`, `gas-limewater`, `gas-dichromate`, `gas-lead`, `acidify`, `brown-ring`, `carbonyl`, `sucrose`, `starch`, `examiner` |
| `analysis-2d` | 2D Paper.js | `flame`, `oxides`, `cationMatrix`, `anionTree`, `gasCards`, `purity`, `solubility` |
| `case-props` | StoryStage sets | Set 1 factory yard and drainage; Set 2 school lab; Set 3 Mama Ngozi's stall |
| `sort-dnd.js` | shared DOM | all seven sorts |

**Verdict:** FIX. The blocking items above are specific and local; after they are applied, re-check the answer-key balance and calculation chains and issue round 2.
