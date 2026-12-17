# Review: ss3-chem-qualitative-analysis (round 2)
verdict: PASS

Round 2 re-checked the files after the round-1 fixes recorded in `04-review.round1.md`. All 11 blocking issues and the three quick minors are resolved. No blocking issue remains.

## Blocking issues (must fix)

None.

## Minor issues (fix if quick)

None outstanding. The round-1 minor items (shared transcript note, visible scope notes, Lesson 07 b7 swap) are applied.

## Calculation audit

Every chain was recomputed independently. The build will re-check each chain with `scripts/compile-math.mjs` once the HTML exists; at this markdown stage the values below are exact to the rounding shown.

**Lesson 01**
- Molar mass of MgSO₄·7H₂O: `24 + 32 + 64 = 120`; `7 × 18 = 126`; `120 + 126 = 246 g mol⁻¹`. Percentage water: `126 ÷ 246 × 100 = 51.2 %`.
- Hydrate: `4.92 − 2.40 = 2.52 g` water; `2.40 ÷ 120 = 0.0200 mol`; `2.52 ÷ 18 = 0.140 mol`; `0.140 ÷ 0.0200 = 7.0`.
- Mixture: `5.00 − 0.80 = 4.20 g`; `4.20 ÷ 5.00 × 100 = 84.0 %`.
- Quiz Q8–Q10 repeat the same chains with different stems; all correct.

**Lesson 02**
- `n(CuSO₄) = 0.0200 × 0.0250 = 0.000500 mol`; `m(Cu(OH)₂) = 0.000500 × 98 = 0.0490 g`.
- Exit ticket: `0.0100 × 0.0500 = 0.000500 mol`; 1:1 ratio.
- All ionic equations are charge- and atom-balanced.

**Lesson 03**
- `n(Pb(NO₃)₂) = 0.0100 × 0.0500 = 0.000500 mol`; `M(PbI₂) = 207 + 254 = 461`; `m = 0.000500 × 461 = 0.2305 g`.
- Amphoteric equations: `[Zn(OH)₄]²⁻`, `[Al(OH)₄]⁻`, `[Pb(OH)₄]²⁻`, `[Zn(NH₃)₄]²⁺` all charge-balanced.

**Lesson 04**
- `n(CaCO₃) = 2.00 ÷ 100 = 0.0200 mol`; `m(CO₂) = 0.0200 × 44 = 0.880 g`; `V = 0.0200 × 22.4 = 0.448 dm³ = 448 cm³`.
- `Cr₂O₇²⁻ + 3SO₂ + 2H⁺ → 2Cr³⁺ + 3SO₄²⁻ + H₂O` is charge- and atom-balanced.
- `HCO₃⁻ + H⁺ → CO₂ + H₂O` added and tested.

**Lesson 05**
- `n(BaSO₄) = 2.33 ÷ 233 = 0.0100 mol`; `m(SO₄²⁻) = 0.0100 × 96 = 0.960 g`; `0.960 ÷ 3.00 × 100 = 32.0 %`.
- `n(AgCl) = 4.305 ÷ 143.5 = 0.0300 mol`; `m(NaCl) = 0.0300 × 58.5 = 1.755 g`; `1.755 ÷ 2.00 × 100 = 87.75 % → 87.8 %`.
- `[Pb²⁺] = [I⁻] = 0.00500`; `Q = 0.00500 × (0.00500)² = 1.25 × 10⁻⁷ > 1.4 × 10⁻⁸`.
- Nitrate half-equation `NO₃⁻ + 3Fe²⁺ + 4H⁺ → NO + 3Fe³⁺ + 2H₂O` is balanced.

**Lesson 06**
- `M(glucose) = 72 + 12 + 96 = 180`; `M(sucrose) = 144 + 22 + 176 = 342`; `2 × 180 − 18 = 342`.
- Fehling's and Tollens' equations are charge- and atom-balanced for the qualitative scheme.
- The honey evidence is consistent across `02-lesson.md`, the MCQ and b5: reducing sugar positive, starch positive, protein negative/trace.

**Lesson 07**
- `5.00 − 2.00 = 3.00 g`; `3.00 ÷ 5.00 × 100 = 60.0 %`; `2.00 ÷ 5.00 × 100 = 40.0 %`; check `60.0 + 40.0 = 100.0 %`.
- `2.00 − 0.44 = 1.56 g`; `1.56 ÷ 2.00 × 100 = 78.0 %`; `0.44 ÷ 2.00 × 100 = 22.0 %`.
- `4.92 − 2.40 = 2.52`; `2.40 ÷ 120 = 0.0200`; `2.52 ÷ 18 = 0.140`; `x = 7.0`.
- `0.466 ÷ 233 = 0.00200`; `0.00200 ÷ 0.250 = 0.00800 mol dm⁻³`; `0.00200 × 96 = 0.192 g`; `0.192 ÷ 0.250 = 0.768 g dm⁻³`.

**Quiz and assignment arithmetic:** all 84 MCQs and 56 Part B solutions were checked. The answer-key balance is A 21 · B 21 · C 21 · D 21, and each lesson uses each letter three times. No duplicate option remains.

## Originality and language

- All prose, dialogues, tables, examples and questions are original paraphrases. No sentence from the uploaded compendium, a textbook, a past paper or a website is reproduced.
- No external national curriculum is named anywhere.
- British spelling and SI units are used throughout (`colour`, `neutralise`, `sulphur`, `mol dm⁻³`, `g dm⁻³`).
- Reading level is appropriate for SS3: short sentences, Nigerian names and settings (Sabon Gari, Kaduna; battery sheds; sachet water; Mama Ngozi's honey), and technical terms defined at first use.
- Sensitive content is handled safely: lead is treated as toxic, boiling is explicitly stated not to remove lead, and medical advice is avoided.

## Coverage matrix

| Objective | Taught in | Tested by (Quiz & Assignment) |
|---|---|---|
| **LO1** Define qualitative analysis; observation vs inference | L01 §3 | L01 Q1–Q2, b1 |
| **LO2** Colour, solubility, flame, action of heat | L01 §3 | L01 Q3–Q12, b2–b4 |
| **LO3** Cations with NaOH/NH₃, amphoteric, confirmatory tests | L02, L03 | L02 Q1–Q12 + b1–b8; L03 Q1–Q12 + b1–b8 |
| **LO4** Anions, acidification, brown ring, gases | L04, L05 | L04 Q1–Q12 + b1–b8; L05 Q1–Q12 + b1–b8 |
| **LO5** Design a test sequence; controls; avoid false positives | L02–L07 | L03 b5; L05 Q10, b4; L07 b1–b2 |
| **LO6** Organic functional groups and food tests | L06 | L06 Q1–Q12 + b1–b8 |
| **LO7** Gravimetric, purity, water of crystallisation, Ksp | L01, L05, L07 | L01 Q8–Q10; L05 Q7–Q9, b5–b7; L07 Q5–Q8, b3–b6 |
| **LO8** Full practical and evidence-based report | L07 | L07 Q1–Q12 + b1–b8 |

**Syllabus sub-topic check**

| Sub-topic | Taught | Tested |
|---|---|---|
| Preliminary tests: appearance, smell, solubility, flame, heat | L01 | L01 Q3–Q12, b2–b4 |
| Solubility rules and filtration | L01 | L01 Q3–Q4, b2 |
| Cations: NH₄⁺, Ca²⁺, Pb²⁺, Cu²⁺, Fe²⁺, Fe³⁺, Al³⁺, Zn²⁺, Na⁺, K⁺, Ba²⁺ | L01–L03 | L01 Q5, L02 Q1–Q12, L03 Q1–Q12, b1–b8 |
| Anions: CO₃²⁻/HCO₃⁻, SO₃²⁻, SO₄²⁻, S²⁻, Cl⁻, Br⁻, I⁻, NO₃⁻ | L04–L05 | L04 Q1–Q12, L05 Q1–Q12, b1–b8 |
| Gases: H₂, O₂, CO₂, NH₃, SO₂, H₂S, Cl₂, HCl, NO₂, H₂O vapour | L04 | L04 Q1–Q12, b1–b8 |
| Organic functional groups: alkene, terminal alkyne, alkanol, alkanoic acid, alkanal, alkanone | L06 | L06 Q1–Q12, b1–b2 |
| Food tests: reducing/non-reducing sugar, starch, protein, fat | L06 | L06 Q3–Q12, b4–b5 |
| Double salts, hydrolysis, group separation | L07 §3 | L07 b7 |
| Gravimetric, water of crystallisation, Ksp | L01, L05, L07 | L01 Q8–Q10; L05 Q7–Q9; L07 Q5–Q8 |
| Practical table, examiner language, safety | L01–L07 | L01 b1; L07 Q9, b1–b8 |

## Phenomenon-based 5-phase check

| Requirement | Evidence |
|---|---|
| Do Now with 4 retrieval cards | Every lesson §0, with `from:` links |
| Wonder: 3D story + Wonder Wall | Every lesson §1, 6 story beats + 4 seed notes |
| Investigate: sort + 3D bench | Every lesson §2, 10-item sort + method cards + results table + locked analysis questions |
| Make sense: definitions, equations, table, explorer, zoom | Every lesson §3, `.eq`, `.tbl`, `#ph-explorer`, `#zoom` |
| Apply: 4 worked examples, Bridge, 12 MCQs | Every lesson §4; quiz topics listed; `03-questions.md` supplies 12 each |
| Reflect: 1–4 rubric, exit ticket, recall, Part A/B, teacher notes | Every lesson §5 |
| Movement break at 45–50 min | Shared shell + every teacher note |
| Transversal competences L1–L7 | Every lesson header + teacher note |
| Locked solutions | Shared shell; all `.aq`, exit tickets and assignment solutions |

## Explainer video plan audit

`node scripts/video-picks.mjs topics/ss3-chem-qualitative-analysis` reports no problems. Scores equal their reasons: L01 2, L02 4, L03 7, L04 7, L05 7, L06 4, L07 5. The cap keeps L07 out; the resolved videos are lesson-03, lesson-04 and lesson-05. Each recommended lesson has at least two worked examples with three or more steps, so the `+3 multi-step` point is honest. The practical-led penalty is applied to every bench-led lesson, and the reasons state it.

## Confirmed 3D & Interactive Scenes for Renderer

| Scene ID | Type | Target parts / Events |
|---|---|---|
| `analysis-bench` | 3D SceneKit | `rack`, `tubeA`–`tubeF`, `dropperNaOH`, `dropperNH3`, `dropperHCl`, `dropperBaCl2`, `dropperAgNO3`, `wire`, `flame`, `cobaltGlass`, `hardTube`, `funnel`, `filterPaper`, `residue`, `deliveryTube`, `gasJar`, `trough`; modes `preliminary`, `cations-basic`, `cations-advanced`, `anions`, `gases`, `unknown`; events `l1:bench`…`l7:bench-done` |
| `analysis-zoom` | 3D SceneKit | `hydrate`, `flame`, `hydroxide`, `ammine`, `amphoteric`, `confirm`, `gas-limewater`, `gas-dichromate`, `gas-lead`, `acidify`, `brown-ring`, `carbonyl`, `sucrose`, `starch`, `examiner` |
| `analysis-2d` | 2D Paper.js | `flame`, `oxides`, `cationMatrix`, `anionTree`, `gasCards`, `purity`, `solubility`; `#combo-canvas`, `#combo-curve`, `#combo-marker` |
| `case-props` | StoryStage sets | Set 1 factory yard and drainage; Set 2 school lab; Set 3 Mama Ngozi's stall |
| `sort-dnd.js` | shared DOM | all seven sorts, touch-safe, auto-scroll and snap |
| `math-solver` | shared | all calculation chains |
| `study-graph` | shared | purity/composition bars in L05/L07 |

## Residual scope notes (not blocking)

The taught and assessed content contains no unresolved `[VERIFY]` tag. The topic map keeps a short list of syllabus-wording assumptions for the human: the exact Paper 3 mark split, the 11-cation/8-anion minimum, the MgSO₄ HCO₃⁻ distinction, the old "AgCl turns violet" wording, the lead flame colour, the sulphite/sulphide solubility exceptions, Nessler's reagent in schools, and the Ksp value. The unit deliberately avoids depending on these: lead is confirmed by KI/K₂CrO₄, Al³⁺ by negative KI/K₂CrO₄ tests, HCO₃⁻ as a carbonate-type gas producer, and group separation as a textbook convention. If the human wants strict board wording, these are the only items to confirm.

**Verdict: PASS.** The unit is ready for the human approval gate and, after approval, for rendering.
