---
slug: ss2-chem-acid-base-titration
subject: Chemistry
class: SS2
exams: [WAEC, NECO, JAMB]
practical: true
lessons_count: 6
duration_per_lesson_min: 80
---

# Topic Map: Acid–Base Titration — Standard Solutions, Technique, Indicators and Calculations (Volumetric Analysis)

## 1. Paraphrased Syllabus Scope (WAEC | NECO | JAMB)

| Board | What candidates must be able to do (paraphrased) |
|---|---|
| **WAEC SSCE (Theory)** | Describe acids, bases (alkalis) and salts by their behaviour and ions; write balanced equations for neutralisation (acid + alkali, acid + carbonate); say why an indicator changes colour and which one suits a given acid/alkali pair (methyl orange, methyl red, phenolphthalein); use the mole, molar mass, mass concentration (g dm⁻³) and amount concentration (mol dm⁻³), and convert between them; prepare a standard solution; explain titration as the controlled mixing of a measured volume of one solution with another until the reaction is just complete; solve titration problems with the mole method or the formula `(CₐVₐ)/(C_bV_b) = nₐ/n_b`; find the concentration, the mass of solute, percentage purity, or the composition of a mixture; list apparatus, sources of error and precautions. |
| **WAEC Paper 3 (Practical)** | Fill and rinse the burette, pipette a fixed volume into a conical flask, add a few drops of the stated indicator, titrate to the first permanent colour change, repeat until readings agree, tabulate initial reading, final reading and titre (to 2 decimal places, burette read to the nearest 0.05 cm³ [VERIFY]), take a mean of concordant titres, and then answer calculation questions on the same data (concentration of the unknown, mass of solute, mole ratio, sometimes percentage purity). Qualitative analysis is a separate question on the same paper. |
| **NECO SSCE** | Same senior-secondary scope and practical style as WAEC; strong preference for a titration question in the practical paper (acid A against base B, a given indicator, tabulation, and calculations of concentration in both mol dm⁻³ and g dm⁻³). |
| **JAMB UTME** | Multiple-choice items: choose the indicator for a strong or weak acid/base pair, read the stoichiometry from an equation, use `CₐVₐ/C_bV_b = nₐ/n_b`, find molar mass or concentration, identify apparatus and a correct procedure step, and spot the cause of a wrong titre. Numerical items are frequent. |

**Scope note (class placement).** Some Nigerian schemes place volumetric analysis in SS2, others in SS3 "quantitative analysis"; this unit is planned as an SS2 unit but is exam-complete for the SS3 sitting. `[VERIFY]` the school scheme of work the human wants to follow.

**Boundaries.** Strong-acid/strong-base, strong-acid/carbonate and weak-acid/strong-base (ethanoic acid) titrations with common indicators are in. Back-titration, redox (KMnO₄) titration, EDTA, and the full pH-curve maths are out (a qualitative titration curve is shown only to explain the indicator choice).

## 2. Unit Mystery Thread & 3D Story Cast

**The case: The Jerrycan at Mama Sade's Soap Works, Ibadan.**
**Mama Sade** makes black and bar soap at Bodija. Her last batch was soft and greasy, and customers complained that it did not lather well. She blames the new bag of caustic soda (sodium hydroxide) pellets she bought at the market: "it says pure, but it is lying." To save time she dissolved a bag in a white jerrycan of water and wrote nothing on it. Her niece **Tobi** (an SS2 student) brings the question to the school lab, where **Mr Ayo**, the chemistry teacher, says: "Do not taste, do not guess, measure." Meanwhile a second puzzle runs alongside: **Mama Kemi** at the next stall sells vinegar-like "sour water" for her ogi and salad and says hers is "strong enough"; the bottles have no label. Classmate **Uche** insists that if an indicator turns colour, the acid is finished, and that the colour change is the same thing as being "neutral" in every case.

**Driving unit question:** *How can a few drops of colour and a thin glass tube tell us exactly how strong a liquid is, and was Mama Sade's caustic soda really pure?*

| Lesson | The piece of the mystery it unlocks |
|---|---|
| 01 | Which of three unlabelled bottles (jerrycan solution, vinegar, plain water) is acid, base or neutral, tested with indicators (including home-made zobo/hibiscus extract). Why a colour change is a clue and not a measurement. |
| 02 | The unit's key problem: "strong" must become a number. Mole and concentration; weigh 4.00 g of pellets, make 250 cm³ of a standard solution, and see why Mama Sade's guess-work cannot work. |
| 03 | Learn the technique that gives the number: burette, pipette, rinsing, meniscus, end-point. A first practice titration of the jerrycan liquid against a standard acid. |
| 04 | **The first clue:** turn the titre into the jerrycan liquid's concentration (0.0800 mol dm⁻³, 3.20 g dm⁻³), including the 2:1 and 1:2 mole-ratio cases. |
| 05 | **The core reveal:** percentage purity and the mixture problem. The sample of pellets is only 90.0 % NaOH; the rest is an unreactive impurity (sodium chloride, sand, dust, water) that does not react with the acid. Also the vinegar strength (0.800 mol dm⁻³, 48.0 g dm⁻³). |
| 06 | **The resolution:** errors, precautions, why a good chemist repeats the titre, and a practical-exam clinic. Verdict: the pellets were 90 % pure, so Mama Sade must add about 11 % more by mass (1.00/0.900 = 1.11) [VERIFY the ratio is rounded in the lesson] or buy lab-grade pellets; the greasy soap is also a sign of weighing by guess. |

**StoryStage cast:** `sade` = Mama Sade (soap maker, the case) · `tobi` = Tobi (SS2 learner) · `ayo` = Mr Ayo (teacher, the expert) · `uche` = Uche (holds the misconceptions) · `kemi` = Mama Kemi (vinegar seller). **Sets:** Mama Sade's soap yard at Bodija (Set 1) and the school chemistry lab with the titration bench (Set 2).

## 3. Unit Welcome Hub Specification

- **3D Hero Lab (`#lab-canvas`, `window.StudyLab`):** a titration bench. Clamped burette over a conical flask on a white tile, a pipette and a pipette filler, a wash bottle and a funnel. Three HUD modes: `indicator` (drop methyl orange or phenolphthalein into acid, alkali and water, and see the colour) · `titrate` (open the tap, watch the meniscus fall, drip by drip, until the colour just changes, read the titre) · `curve` (live pH against volume). *(Kit gap: § 10.)*
- **Marquee (12 terms):** acid · alkali · salt · neutralisation · indicator · mole · `n = m/M` · `C = n/V` · titre · end-point · standard solution · percentage purity.
- **Unit Mystery Case File (`#mystery`):** the unlabelled jerrycan and the soft soap, clue cards (soap greasy · bag says "pure" · three unlabelled bottles · indicator colours) and three exam-weight stats (`Titration appears in every practical paper` [VERIFY] · `Exam boards: WAEC · NECO · JAMB` · `Core skill: mole ratio`).
- **Explorer tabs (4):** *1. Indicator ranges* (colour bands against pH for methyl orange, methyl red, phenolphthalein; 2D Paper.js) · *2. Titration curve* (pH against volume of acid added: strong acid/strong base, then weak acid/strong base; steep jump and where each indicator sits; Paper.js, `#combo-curve`) · *3. Concentration converter* (g dm⁻³ ↔ mol dm⁻³ with the molar mass) · *4. Meniscus reader* (a zoomed burette scale for reading to 0.05 cm³).
- **6 calculation archetypes:**
  1. Moles from mass: `n = m/M`; e.g. 4.00 g NaOH → 4.00/40 = 0.100 mol.
  2. Concentration: `C = n/V` (V in dm³); 0.100/0.250 = 0.400 mol dm⁻³; ×M = 16.0 g dm⁻³.
  3. Dilution: `C₁V₁ = C₂V₂`.
  4. Titration with the formula: `(CₐVₐ)/(C_bV_b) = nₐ/n_b`.
  5. Titration by moles: moles of known solution → mole ratio → moles of unknown → concentration.
  6. Purity and mixtures: mass found by titration ÷ mass weighed × 100 %.
- **3 myth-buster flip cards:**
  1. *"The end-point is the same as neutral pH 7."* The end-point is where the chosen indicator changes; the equivalence point is where the amounts are exactly in the equation ratio. For strong/strong they are close to 7; for ethanoic acid/NaOH the solution at equivalence is slightly alkaline, hence phenolphthalein.
  2. *"Always rinse the conical flask with the solution being titrated."* Rinse the burette and pipette with the solution they will hold; the flask is rinsed with distilled water only (extra water does not change the moles).
  3. *"A bigger titre means a stronger sample."* The opposite when the sample is in the burette; always check which solution is where before reasoning.

## 4. Multi-Lesson Breakdown

| Lesson | Title | Driving question | 3D lab bench | 3D zoom | Bridge | Retrieval |
|---|---|---|---|---|---|---|
| **01** | **Acids, Bases, Salts & Indicators — Sorting the Mystery Bottles** | Which bottle is the acid, which the alkali, which is neutral, and how do we know? | Indicator bench: test tubes of HCl, vinegar, NaOH solution, lime juice and water with litmus, methyl orange, phenolphthalein and zobo extract; colour tables; sort by result | Ions: H⁺ (as H₃O⁺) from acids, OH⁻ from alkalis, water forming in neutralisation; salt left in solution | Label the three unlabelled bottles in Mama Sade's yard | from: 0 (particles, solutions, pH ideas from JSS) |
| **02** | **The Mole and Concentration — Making a Standard Solution** | How do we turn "strong" into a number, and how do we weigh and dissolve exactly? | Standard-solution bench: balance, weighing boat, 250 cm³ volumetric flask, funnel, wash bottle; fill to the line; reading `n`, `C` in mol dm⁻³ and g dm⁻³; error flags (overshoot, no rinsing of the boat) | A volumetric flask neck: the meniscus at the mark, solute ions spread through the water; dilution animation | Work out how much NaOH Mama Sade needs for a stated strength | from: 1 (acid, alkali, formula, units) |
| **03** | **The Titration Practical — Apparatus, Technique & End-point** | How do we add just enough liquid, one drip at a time, and see exactly when to stop? | Titration bench: rinse burette/pipette, fill and remove the air bubble from the jet, pipette 25.0 cm³, add 2 to 3 drops of indicator, swirl and drip, read to 0.05 cm³; rough vs accurate titres; tabulation; error flags (funnel left in, bubble, overshoot, parallax) | Meniscus and the burette scale (read at eye level at the bottom of the curve); a drop falling at the end-point; indicator structure shown as ionised and un-ionised forms in two colours | Titrate the jerrycan liquid against 0.100 mol dm⁻³ HCl and fill the table | from: 1, 2 |
| **04** | **Titration Calculations I — Concentration from a Titre** | How does a titre of 20.00 cm³ become the strength of the liquid in the jerrycan? | Calculation bench: pick the equation, read off the mole ratio, enter `Cₐ`, `Vₐ`, `V_b`, step the formula and the mole method side by side | Mole ratio as counted particles: 1 acid + 1 alkali vs 1 H₂SO₄ + 2 NaOH vs 2 HCl + 1 Na₂CO₃ | Find the jerrycan concentration: 0.0800 mol dm⁻³ (3.20 g dm⁻³) | from: 1, 2, 3 |
| **05** | **Titration Calculations II — Purity, Mixtures & Back-reasoning** | Was the "pure" bag really pure, and how strong is Mama Kemi's vinegar? | Analysis bench: dissolve a weighed impure sample, titrate an aliquot, scale up from 25.0 cm³ to 250 or 500 cm³, find the mass of the active compound and the percentage purity; mixture of NaOH and NaCl | Dilution factor pictured: a small sample of liquid carrying the same particles per cm³ as the whole flask; the scale-up factor | Solve the case: the pellets are 90.0 % NaOH | from: 2, 3, 4 |
| **06** | **Errors, Precautions & the WAEC Practical Clinic** | What went wrong, what can we do about it, and how do we write it so it earns marks? | Exam-clinic bench: a full WAEC-style titration with injected faults (air bubble, forgotten rinse, overshoot, parallax, wrong indicator); a titre table to fix and a calculation to redo; precautions in the past tense | Meniscus and parallax; why a bubble reads a wrong volume; a wet flask is harmless but a wet burette is not | Final verdict for Mama Sade and a timed practical question | from: 1, 2, 3, 4, 5 |

**Practical-skills strand:** Lessons 02, 03 and 06 carry the hands-on technique; 04 and 05 convert practical data into answers; every lesson from 03 on ends with a mini "tabulate, mean, calculate" practical item. A home investigation in Part A can use zobo or lime juice and household acids, with no real titration at home (safety).

**Apparatus lessons (for the later titration bench kit; not designed here):** 02 (balance, volumetric flask), 03 (burette, pipette, conical flask, indicator, white tile), 04 (reads titre values from the same bench), 05 (aliquots and scale-up), 06 (fault injection). Lesson 01 needs only a simple test-tube indicator rack. No chemistry 3D kit exists in `kits/catalog.md` yet. The reusable `math-solver` (chains in lessons 02, 04, 05) and `study-graph` (titre tables, 2D curves) kits cover calculations and graphs.

**Video candidates (`explainer-director`, at most 3):** **Lesson 03** (apparatus technique: rinse, fill, bubble, swirl, drip, read; strongest candidate) · **Lesson 04** (multi-step calculation from titre to concentration, using both the formula and the mole method) · **Lesson 05** (purity and scale-up chain, the hardest multi-step item). Lessons 01, 02 and 06 are fine without a video. Scoring is the lesson designer's job (`02-lesson.md` § 7).

## 5. Unit Learning Objectives

1. **LO1 (Remember, Understand):** Describe acids, alkalis and salts by their properties and ions; explain neutralisation with a word and balanced equation; state what an indicator does.
2. **LO2 (Apply):** Use `n = m/M`, `C = n/V`, and convert between g dm⁻³ and mol dm⁻³; plan and describe the preparation of a standard solution.
3. **LO3 (Apply, Analyse):** Carry out and describe a titration with correct apparatus handling, record readings to 2 decimal places, choose concordant titres, and find the mean.
4. **LO4 (Understand, Evaluate):** Distinguish end-point from equivalence; choose methyl orange, methyl red or phenolphthalein for a given acid/alkali pair with a reason.
5. **LO5 (Apply):** Solve titration problems with the formula and with moles, including 1:1, 1:2 and 2:1 mole ratios and mass concentration.
6. **LO6 (Apply, Analyse):** Find percentage purity, the composition of a mixture, and the strength of a diluted or original sample by scaling up an aliquot.
7. **LO7 (Analyse, Evaluate):** Predict how each common fault (bubble, wet burette, parallax, overshoot, wrong indicator) changes the titre and the answer; give precautions in acceptable past-tense wording.

## 6. Prerequisites & Spaced Retrieval Matrix

| Lesson | Retrieves from | Key retrieval points |
|---|---|---|
| 01 | Prerequisites (from: 0) | Atoms, ions and formulae; what a solution is; litmus ideas from JSS; writing a balanced equation. |
| 02 | Lesson 01 | Acid + alkali → salt + water; H⁺ and OH⁻; colour of indicators in acid and alkali; formulae of HCl, NaOH, H₂SO₄. |
| 03 | Lessons 01–02 | `n = m/M`; `C = n/V`; dm³ from cm³ (÷1000); what a standard solution is. |
| 04 | Lessons 01–03 | Burette and pipette roles; rinsing rules; end-point colour of each indicator; the titre table and mean. |
| 05 | Lessons 02–04 | `CₐVₐ/C_bV_b = nₐ/n_b`; mole ratio from the equation; converting 25.0 cm³ results to the whole flask. |
| 06 | Lessons 01–05 | Percentage purity; every precaution and its reason; direction of each error. |

## 7. Transversal Competences (L1–L7)

- **L1 · Thinking and learning to learn:** predict a colour change; reason from the equation to the mole ratio; check an answer by running the chain backwards.
- **L2 · Cultural interaction and self-expression:** soap making in Ibadan, ogi, zobo and lime juice; explaining a result clearly to a market trader.
- **L3 · Managing daily life and safety:** caustic soda burns, never taste or pipette by mouth (use a filler), goggles, safe disposal; never mix bleach with acid.
- **L4 · Multiliteracy:** moving between the burette scale, the titre table, equations, mole chains and the curve.
- **L5 · Digital and simulation competence:** operating the virtual burette tap, reading the live meniscus, and reading the pH curve.
- **L6 · Working-life skills and entrepreneurship:** quality control for a soap maker, food-vendor acidity checks, water-testing technician work.
- **L7 · Building a sustainable future:** correct dosing reduces waste and unsafe chemical use; neutralising effluent before it reaches drains and streams.

## 8. Exam Emphasis & Chief Examiner Traps

**Typical question types**

1. **Practical (Paper 3), titration:** given solutions A (acid) and B (base) of known or stated concentration, record burette readings (initial, final, titre) for at least three titrations, mean titre, and then answer: (a) the indicator used and the colour change; (b) the balanced equation; (c) concentration of the unknown in mol dm⁻³; (d) concentration in g dm⁻³; (e) sometimes the mass or percentage purity. The practical is marked in blocks, roughly: tabulation and consistency of readings, accuracy against the examiner's titre, correct mean, then the calculation steps [VERIFY exact mark split; commonly about 15–20 marks of 50 for the titration question].
2. **Theory (Paper 2), structured:** a short calculation (12–15 marks across parts) using the equation and a mole ratio, plus a descriptive part: name the apparatus, indicator and colour change, state the end-point, give two precautions.
3. **Theory, back-reasoning:** a mixture or an impure solid dissolved and titrated; find the mass or percentage of one component, then the other by difference.
4. **JAMB multiple choice:** indicator choice, mole ratio, the stoichiometric formula, concentration conversions, apparatus identification.

**Chief examiner patterns (paraphrased, from the practical reports consulted):** candidates generally name apparatus and suitable indicators well and cope with the basic titration; marks are lost in the later calculation steps and in careless tabulation.

**Mark-pattern guide used in the unit's practice items:** one mark per correct stage (balanced equation, moles of the known, mole ratio, moles of the unknown, concentration, unit), with a final mark for the correct unit. Practice items follow this pattern, and every mark is tied to a visible line of working. `[VERIFY]` against a current WAEC marking scheme.

**Traps**

1. **Wrong volume units.** Use dm³ with mol dm⁻³; convert cm³ by ÷ 1000, or use cm³ on both sides in the formula.
2. **Ignoring the mole ratio.** `CₐVₐ = C_bV_b` works only for 1:1. For H₂SO₄ + 2NaOH use `nₐ/n_b = 1/2`; for 2HCl + Na₂CO₃ use `2/1`.
3. **Mean of all titres.** Use the concordant ones only (within about 0.10 cm³) and leave out the rough or stray value [VERIFY the accepted tolerance, commonly 0.10 cm³ to 0.20 cm³].
4. **Reporting end-point colours reversed.** Methyl orange is red in acid and yellow in alkali; phenolphthalein is pink in alkali and colourless in acid `[VERIFY]` against the board's wording. Colour at the end-point depends on which solution is in the burette.
5. **Rinsing rules.** Burette and pipette are rinsed with the solution they will contain; the conical flask with distilled water only.
6. **Aliquot to flask scaling.** Forgetting to scale 25.0 cm³ to 250 cm³ before finding mass or purity.
7. **Decimal places.** Burette readings to 2 d.p. (0.05 cm³ steps); final answers to 3 significant figures unless told otherwise `[VERIFY]`.
8. **Precautions and sources of error.** Written in the past tense; a precaution is something done (the burette tip was filled, the funnel was removed), an error is something that went wrong.

**Worked chains used in the unit (all checked; `=` true to the rounding shown)**

- Standard solution: `n = 4.00/40 = 0.100 mol`; `C = 0.100/0.250 = 0.400 mol dm⁻³`; `0.400 × 40 = 16.0 g dm⁻³`.
- Dilution: `C₂ = (0.400 × 25.0)/250 = 10.0/250 = 0.0400 mol dm⁻³`.
- Titre average: `(20.10 + 20.00 + 20.10)/3 = 60.20/3 = 20.07 cm³` (2 d.p.).
- 1:1 (jerrycan): `C_b = (0.100 × 20.00)/25.0 = 2.00/25.0 = 0.0800 mol dm⁻³`; `0.0800 × 40 = 3.20 g dm⁻³`. Check by moles: `n(HCl) = 0.100 × 20.00/1000 = 0.00200 mol`, `n(NaOH) = 0.00200 mol`, `C = 0.00200/0.0250 = 0.0800 mol dm⁻³`.
- 2:1 (Na₂CO₃ by HCl, titre 22.50 cm³): `C_b = (0.100 × 22.50)/(2 × 25.0) = 2.250/50.0 = 0.0450 mol dm⁻³`; `0.0450 × 106 = 4.77 g dm⁻³`.
- 1:2 (H₂SO₄ by NaOH, 30.00 cm³ of 0.100 mol dm⁻³ needed for 25.0 cm³ acid): `Cₐ = (0.100 × 30.00)/(2 × 25.0) = 3.00/50.0 = 0.0600 mol dm⁻³`; `0.0600 × 98 = 5.88 g dm⁻³`.
- Purity: 2.00 g impure NaOH in 250 cm³; 25.0 cm³ needs 22.50 cm³ of 0.200 mol dm⁻³ HCl. `C_b = (0.200 × 22.50)/25.0 = 4.50/25.0 = 0.180 mol dm⁻³`; `n = 0.180 × 0.250 = 0.0450 mol`; `m = 0.0450 × 40 = 1.80 g`; `purity = (1.80/2.00) × 100 = 90.0 %`.
- Mixture (NaOH + NaCl): 5.00 g in 500 cm³; 25.0 cm³ needs 20.00 cm³ of 0.100 mol dm⁻³ HCl. `C_b = (0.100 × 20.00)/25.0 = 0.0800 mol dm⁻³`; `n = 0.0800 × 0.500 = 0.0400 mol`; `m(NaOH) = 0.0400 × 40 = 1.60 g`; `m(NaCl) = 5.00 − 1.60 = 3.40 g`; `%NaOH = (1.60/5.00) × 100 = 32.0 %`.
- Vinegar (CH₃COOH, M = 60): 10.0 cm³ diluted to 100 cm³; 25.0 cm³ needs 20.00 cm³ of 0.100 mol dm⁻³ NaOH. `C(dilute) = (0.100 × 20.00)/25.0 = 0.0800 mol dm⁻³`; `C(original) = 0.0800 × (100/10.0) = 0.800 mol dm⁻³`; `0.800 × 60 = 48.0 g dm⁻³` (= 4.80 g per 100 cm³).
- Burette uncertainty: two readings at ±0.05 cm³ gives ±0.10 cm³; `0.10/20.00 × 100 = 0.50 %`.
- Atomic masses used: H 1, C 12, O 16, Na 23, Cl 35.5, S 32 `[VERIFY the exam's data sheet values]`; M(NaOH) 40, M(Na₂CO₃) 106, M(H₂SO₄) 98, M(CH₃COOH) 60.

## 9. Known Misconceptions

| Misconception | What the unit teaches instead |
|---|---|
| A colour change means the solution is neutral (pH 7). | The indicator changes within its own range; the equivalence point of a weak acid with a strong base lies above 7. |
| Rinse the conical flask with the solution too. | Only distilled water, because the moles in the flask come from the pipette. |
| "Titre" is the volume in the flask. | The titre is the volume delivered from the burette (final − initial reading). |
| The burette is read from the top of the liquid, or from above. | Read at eye level at the bottom of the meniscus (for colourless solutions) and subtract in the right order. |
| `CₐVₐ = C_bV_b` always. | It holds only for 1:1; otherwise bring in `nₐ/n_b` from the equation. |
| Any indicator works for any titration. | The pair decides: methyl orange for strong acid/weak base, phenolphthalein for weak acid/strong base; both are fine for strong/strong `[VERIFY]` against the syllabus. |
| A pure-looking bag must be 100 % pure. | Pellets absorb water and can carry unreactive dirt; when the impurity does not react with the acid, titration finds the true amount of NaOH (an acid-reacting impurity such as carbonate would give a falsely high purity). |
| Adding more water to the flask changes the titre. | Extra water does not change the number of moles, so the titre is unchanged. |
| Concentration in g dm⁻³ and mol dm⁻³ are the same thing. | They differ by the molar mass: g dm⁻³ = mol dm⁻³ × M. |

## 10. Sources Consulted (paraphrased)

- WAEC chemistry syllabus summary (third-party mirror, `syllabus.ng/waec/chemistry/`): confirms acid–base titration with standard solutions and the indicators methyl orange, methyl red and phenolphthalein, finding acid and alkali concentrations; and that the practical paper has a quantitative analysis question, a qualitative analysis question and one on teaching-syllabus practical activities. Read for scope only; the official WAEC syllabus PDF was not seen, so wording is marked `[VERIFY]` where needed.
- WAEC e-learning chief examiner practical report (`waeconline.org.ng/e-learning/Chemistry/Chem322ns.html`): candidates were reported as strong on acid–base titration, naming indicators and apparatus; used for exam emphasis only.
- WAEC e-learning past practical papers (`waeconline.org.ng/e-Learning/Chemistry/`): shows the tabulate-readings-and-mean pattern. No wording copied; every number and scenario here is newly authored.
- Federal education portal SS2 lesson plan (`inspire.education.gov.ng`): aims such as recording titres to 2 d.p. and doing the related calculations; used for the practical-skills strand.
- `kits/catalog.md` (read-only), and the finished unit map `topics/ss2-phy-ohms-law-circuits/01-topic-map.md` (format only).
- The web research was a single quick pass; the official WAEC/NECO/JAMB syllabuses, mark schemes, and the JAMB item style were not directly checked. The `sources/` folder holds no uploads.

### Build notes & kit gaps (for `lesson-renderer` / `kit-builder`)
- **No chemistry 3D kit exists.** A parametric titration bench kit (burette, pipette, conical flask, volumetric flask, balance, indicator colours computed from the model, fault flags) is needed before Lessons 02–06; Lesson 01 needs only an indicator rack. The hub lab modes (`indicator`, `titrate`, `curve`) assume this kit. Numbers to reproduce: the jerrycan titre 20.00 cm³ against 0.100 mol dm⁻³ HCl for 25.0 cm³; the purity sample 22.50 cm³ against 0.200 mol dm⁻³ HCl.
- Planar items (the hub curve, indicator ranges, titre tables) use Paper.js / `study-graph` per rule 5b; sorting items use pure DOM drag-and-drop.
- Video-kit gaps for the director: burette technique, and a mole-chain "calculation board" (check `kits/video/` first).
