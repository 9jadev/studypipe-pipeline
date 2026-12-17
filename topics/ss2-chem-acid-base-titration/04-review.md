# Review: ss2-chem-acid-base-titration (round 2)
verdict: PASS

Fresh, independent pass over `01-topic-map.md`, `02-lesson.md` and `03-questions.md` first; `04-review.round1.md` was read only afterwards. Every worked example, Do Now answer, exit ticket, all 72 MCQ keys and their distractors, and every Part B model solution were recomputed in a throwaway script (python3 in the scratchpad, plus by hand), not taken from the files. `chainsInProse` and `tryChain` from `scripts/lib/math-chain.mjs` were run over every backticked chain and every prose chain: 66 chains in 02 and 123 in 03, 0 errors, 0 warnings, 0 jumps. `node scripts/video-picks.mjs topics/ss2-chem-acid-base-titration` reports no problems and resolves to lesson-02, lesson-04, lesson-05, which matches 02 § 7. All six answer keys are 3/3/3/3 (unit total 18 each), every lesson has 12 MCQs, and every Part B totals 30 marks.

Result: 0 blocking issues, 10 minor (non-blocking) issues. All ten round-1 blocking items are truly resolved and the fixes introduced no new error.

## Blocking issues (must fix)
None.

## Minor issues (non-blocking; fix if quick)

1. **02-lesson.md, Lesson 04, Expected results (`#expected`), last sentence.** It says Tobi's 0.0803 mol dm⁻³ "agrees with the class value to three significant figures". It does not: 0.0803 and 0.0800 differ in the third figure. Fix: "agrees with the class value 0.0800 mol dm⁻³ to within 0.4 %, inside the 0.10 cm³ tolerance".

2. **02-lesson.md, Lesson 05, Story step 6.** "In your 100 cm³ flask only 25.0 cm³ is in each titrated sample, and the flask is a tenth of the original vinegar" is garbled. Fix: "Your vinegar was diluted from 10.0 cm³ to 100 cm³, so the liquid we titrate is ten times weaker than the bottle. Multiply back by ten."

3. **03-questions.md, Lesson 05 MCQ 10 stem and Lesson 06 b5 stem.** MCQ 10 says "impure sodium carbonate" with no "anhydrous" and no inert-impurity assumption; L06 b5 (impure NaOH) lacks "assume the other matter does not react with the acid". Fix: MCQ 10: "impure anhydrous sodium carbonate ... (assume the other matter does not react with the acid)". b5: add the same assumption sentence. Answers do not change.

4. **Resolvable `[VERIFY]` tags on the zobo colour are still in the text** (02: story-model indicator-facts paragraph, L01 Expected results, L03 Part A; 03: L01 Part A table row, L03 Part A step 1). This is chemistry, not board wording. Hibiscus anthocyanins run red (about pH 2 to 3), purple (about neutral), blue to blue-green (about pH 8 to 10, which is soapy water) and yellow-green in strong alkali (pH 13). Fix: delete the `[VERIFY]` tags; keep "record what you see". In 02 L01 Expected results and the bench zobo table, say "greenish-blue in soapy water, green to yellow-green in strong NaOH".

5. **01-topic-map.md § 2 (Lesson 05 row) still reads "the rest is inert, moisture and carbonate"** (and § 9 says "titration finds the true amount"). 02 correctly uses only unreactive impurity (sand, dust, NaCl, water). The map is the director's file; change "carbonate" to "sodium chloride or dirt" so 01 and 02 agree.

6. **02-lesson.md § 7 evidence for lesson-04:** "four worked examples of four steps" is not quite true (WE4 has 3 steps). Reword "three worked examples of four steps and one of three". The score and +3 are unaffected (at least two examples with 3 or more steps).

7. **02-lesson.md Part A mismatches with 03.** 02 L04 Part A lists toothpaste, antacid and vinegar-type bottle; 03 uses vinegar, antacid and toothpaste or baking soda. 02 L05 Part A says "salt in stock cubes"; 03 uses a vinegar label (5 % = 50 g dm⁻³, which is correct). Fix: make 02 describe the 03 activities, since 03 is the fuller version.

8. **L03 Part A realism (02 and 03).** The activity works as written (soapy water plus zobo goes blue-green; vinegar returns red; safe, nothing tasted, same 3 drops, curds warning, 30 s hold). A rough estimate gives about 5 to 10 drops of vinegar for 5 cm³ of the soap solution, not the 18 in the sample table, which is already labelled "illustrative only; write your own". Optional: have the author run it once in a kitchen and make the sample counts match.

9. **Test-wiseness (carried over from round 1, item 22).** The key is still the longest option in L01 Q12-B, L02 Q9-B, L03 Q3-D and Q12-B, and L05 Q12-C. Each key is unambiguous and correct, so this is style only.

10. **Video plan judgement (no change forced).** Scores equal their reasons and the picks agree with the script. Lesson-02 also has a 25-minute `standard` bench, so a strict reader could apply −3 practical-led (7 would become 4, picks become lessons 04 and 05 only). The designer's reason (half the lesson is calculation) is defensible; the human may overrule with `videos:` in `status.md`.

## Verification of round-1 blocking items 1 to 10

1. **Funnel left in burette.** Resolved. 02 L06 sort now reads `low`, with the note that the alkali's calculated concentration is also too low when the acid is in the burette. Sources of error, the comparison table (seven faults, `funnelLeft` row) and the Fault Explorer pin all say "titre too low, C too low". L03 sort ("leave funnel in" is `dont`) and 03 L03 MCQ 3 and b5 agree. Direction is chemically correct.
2. **L03 Part A zobo.** Resolved. 02 now matches 03 (soapy water, 3 drops of extract, count drops of sour water to a stable red, rough then repeats, same drops each trial, curds warning, bleach warning). Safe and workable (see minor 8).
3. **Wet burette 0.0889 / 11.1 %.** Resolved. 02 L06 WE1 uses 22.222 cm³ (read as 22.20), then 2.2222 ÷ 25.0 = 0.0889 mol dm⁻³ and 11.1 % too high, with the exaggeration noted. 03 L06 MCQ 2 (stem, key B 0.0889, distractor A 0.0720 reproduced) and the 03 intro agree. My recomputation: 0.08889 and 11.11 %.
4. **4.44 g / 11.1 %.** Resolved. WE2 gives 4.444, 0.444 and 11.1 %; MCQ 11, MCQ 12, b8 and the story table all say 4.44 g and "about 11 % (11.1 %)".
5. **Washing soda.** Resolved. "Impure anhydrous sodium carbonate (soda ash)" in 02 L05 WE4 (1.20 g, 88.3 %, remainder 0.14 g) and 03 L05 b2 (89.4 %); no "washing soda" remains.
6. **Impurity model.** Resolved. The assumption is stated in WE1, MCQ 4, MCQ 12, b1 and the 02 header. The sources-of-error sentence now says absorbed CO₂ makes the purity too high, which is correct: Na₂CO₃ formed from NaOH still consumes acid, so the apparent NaOH exceeds the real NaOH. b8(c) rejects carbonate. Only 01 still mentions "carbonate" (minor 5), and MCQ 10 and L06 b5 lack the assumption words (minor 3).
7. **Vinegar preset.** Resolved. L05 method card 2, the bench preset and WE3 use phenolphthalein only for ethanoic acid with NaOH, with the pH 8.7 reason. I recomputed the equivalence pH as 8.72.
8. **L03 MCQ 1.** Resolved. Option D is now the teat dropper, the explanation no longer admits a burette can deliver 25.0 cm³, and only A is defensible.
9. **End-point vs equivalence and indicator choice.** Resolved. L03 `#concepts` defines both and the rule. L06 `#concepts` has the three-pair table (strong/strong, HCl with Na₂CO₃, ethanoic acid with NaOH), and L06 Bridge practises it before the quiz. The chemistry is correct, including that phenolphthalein stops at the hydrogencarbonate stage, so the titre is about half.
10. **L2 competence.** Resolved. L2 appears in the L01 header and teacher notes (household liquids in home languages) and in the L05 header and teacher notes (plain-language role-play). L1 to L7 are all assigned across the unit.

The other changed items were checked too. L02 sort moves "inverted" to `neither` and the rod wash to `mass` (10 items: 5 mass, 3 volume, 2 neither). L02 MCQ 9 now says "very little water" and the carbonate stock dilution note is present (0.200 mol dm⁻³ diluted to 0.0500 needs 25.0 cm³ of HCl, under 50 cm³). L01 MCQ 10 option D is described correctly (12 + 1 + 16 = 29). L03 `.eq` now says "concordant titres". L04 b8 note now reads 0.110 from swapped volumes, which I recomputed. L06 b4 says "four". Bleach is warned about in the L03 and L06 notes and the L06 Part A. The ρ note is present.

## Calculation audit (all recomputed independently)

- **Story model:** 4.00 g NaOH in 250 cm³ = 0.100 mol, 0.400 mol dm⁻³, 16.0 g dm⁻³; 5.30 g Na₂CO₃ = 0.0500 mol, 0.200 mol dm⁻³, 21.2 g dm⁻³; jerrycan 0.100 × 20.00 ÷ 25.0 = 0.0800 mol dm⁻³ = 3.20 g dm⁻³; Tobi's mean 20.0667 (20.07) gives 0.0803 mol dm⁻³; 22.50 cm³ gives 0.0450 mol dm⁻³ = 4.77 g dm⁻³; 30.00 cm³ gives 0.0600 mol dm⁻³ = 5.88 g dm⁻³; purity 0.180 mol dm⁻³, 0.0450 mol, 1.80 g, 90.0 %; mixture 1.60 g, 3.40 g, 32.0 %; vinegar 0.800 mol dm⁻³ = 48.0 g dm⁻³; verdict 4.444 g, 11.1 %. All verified.
- **Lesson 01:** M values 40, 36.5, 98, 106, 60; distractors 83, 74, 51, 59, 44, 29; Part B b1 classification (P acid, Q alkali, R neutral, S acid, T alkali, U neutral, V acid, W alkali); all equations balanced. Verified.
- **Lesson 02:** WE1 to WE4 (5.30 g; 0.0800 and 3.20; 0.0500 and 4.90; 0.0400 mol dm⁻³ and 25.0 cm³). MCQs 2 to 12, including 1.12 × 10³, 0.00625, 160, 480, 4240, 530 g, 4.72 × 10⁻⁵, 1.60, 0.192 (0.0500 ÷ 0.260 = 0.1923) and 0.208; flagged overshoot 250/252 = 0.79 %. b1 to b8 including 2.12 g, 4.24, 39.2, 20.0 cm³ and 3125. Verified.
- **Lesson 03:** WE1 to WE4 (20.00; mean 20.07; 0.00200 mol; 0.25 % and 5.0 %). MCQs 5, 8 (20.20; 82.00 ÷ 4 = 20.50), 9 (22.20 to 22.30 concordant, mean 22.25), 11 (0.20 %). b2 titres 21.40, 20.45, 20.50, 20.40; b3 mean 19.00; drop mean 18.3. Verified.
- **Lesson 04:** WE1 to WE4 (0.0800; 0.0450 and 4.77; 0.0600 and 5.88; 22.5 cm³). MCQs 3 to 12 (0.125, 0.0676, 0.0480, 0.0960, 0.192, 0.0720, 0.144, 0.288, 1.48, 1.35, 1.08 × 10³, 5.09, 2.21 × 10³, 20.0 cm³, and the wrong-formula ratio of 2). b1 0.0860 (swap 0.116); b2 0.0630 (0.126, 0.252); b3 0.0600 (0.120); b4 0.001575; b5 3.44, 6.68, 5.88; b6 31.5 (7.88); b7 0.0800 and 0.0400; b8 0.0909 (0.110). Verified.
- **Lesson 05:** WE1 to WE4 (90.0 %; 32.0 %; 0.800 and 48.0; 88.3 % with 0.14 g left). MCQs 2 to 10 (0.0600 mol, 0.500 g, 75.2 %, 60.0 %, 20.0 %, 12.5, 0.750, 45.0, 91.9 % from 1.378 ÷ 1.50; distractors 184 %, 45.9 %, 9.19 %). Part A table 50, 0.833, 0.0833, 20.8 cm³. b1 78.2 % (7.82, 21.8); b2 89.4 %; b3 2.88, 3.12, 48.0 %; b4 0.0704, 0.880, 52.8 (0.00563, 4.22); b5 0.0240, 0.0360, 0.0960; b6 20.90, 20.50, 20.45, 20.50, mean 20.48, 0.0819; b7 7.50 g (4.80). Verified.
- **Lesson 06:** WE1 0.0889 and 11.1 %; WE2 4.44 g; WE3 mean 20.00, 0.0800, 3.20; WE4 0.50 % and 1.0 %; exit ticket 0.40 %. MCQs 1 (±0.10), 4 (4.00 % and 3.85 %), 8 (0.80 %), 9 (18.40; 0.0736; 0.0741; 0.136), 11 (4.44 g). b1 titres 20.40, 19.95, 20.00, 20.05 and mean 20.00 (second titre uses the unrefilled burette, 39.95 − 19.95, correct); b2 0.0800 and 3.20; b5 88.9 % (8.89, 11.1). Verified.
- **Build checker:** all chains pass `tryChain` with no error, warn or jump. Final compile on the rendered HTML remains the director's step 5/7 check.

## Chemistry and safety checks
- Indicator colours and ranges (litmus 5 to 8; methyl orange 3.1 to 4.4, red/orange/yellow; methyl red 4.4 to 6.2; phenolphthalein 8.3 to 10) are correct. Indicator-pair rules are correct. Mole ratios 1:1, 1:2 (H₂SO₄) and 2:1 (Na₂CO₃, Ca(OH)₂) are correct.
- Error directions are correct: bubble (escaping) high; wet burette high; wet pipette low; wet flask none; overshoot high; funnel left in low; phenolphthalein for Na₂CO₃ low (about half); extra water none.
- NaOH pellets are hygroscopic and take up CO₂, so they are not a primary standard; dried anhydrous Na₂CO₃ is. Correct and consistently presented.
- Part A activities L01 to L06 are all safe (no caustic soda, no bleach, no tasting unknowns, soap kept from eyes). L01, L02 and L03 work as written (see minor 8 for drop counts). L04 to L06 are paper-only.

## Coverage matrix

| Objective (LO) | Taught in | Tested by |
|---|---|---|
| LO1 acids, alkalis, salts, ions, neutralisation, indicator action | L01 | L01 MCQ 1 to 8, 11, 12; b1 to b4, b6 to b8 |
| LO2 `n = m/M`, `C = n/V`, conversions, standard solution, dilution | L02 | L02 MCQ 1 to 12; b1 to b8; L01 MCQ 9, 10 |
| LO3 technique, tabulation, concordant titres, mean | L03 | L03 MCQ 1 to 12; b1 to b8; L06 b1; L06 MCQ 9 |
| LO4 end-point vs equivalence, indicator choice | L03 `#concepts`, L06 `#concepts` and Bridge, Hub myth | L06 MCQ 5, 7, b6; L01 MCQ 5, 7 |
| LO5 titration formula and mole method (1:1, 1:2, 2:1), g dm⁻³ | L04 | L04 MCQ 1 to 12; b1 to b8; L06 b2 |
| LO6 purity, mixtures, scale-up, dilution | L05 | L05 MCQ 1 to 12; b1 to b8; L06 b5, b8 |
| LO7 errors, directions, precautions, uncertainty | L03, L06 | L03 b5, b7; L06 MCQ 1 to 4, 6, 8, 10; b3, b4, b7 |

Structure standards: 6 lessons, each with Do Now (4 cards), Wonder, Investigate (sort plus bench with method cards, results table, past-tense precautions, directed errors, 5 locked analysis questions), Make Sense (definitions, `.eq`, comparison table, explorer, zoom), Apply (3 to 4 worked examples, Bridge, 12-topic quiz) and Reflect (five "I can" statements rated 1 to 4, exit ticket, recall, Part A, 30-mark Part B, teacher notes with the 45 to 50 min movement break). 3D (titration bench and zoom) versus 2D Paper.js (curves, ranges, converter, meniscus reader) versus DOM sort is correctly split (rule 5b). Offline rules are respected. L1 to L7 are all assigned. No external national curriculum or exam body outside WAEC, NECO and JAMB is named. Paraphrasing: the salt and mole definitions are now original wording; nothing reads as copied from a textbook, past paper or transcript.

## Confirmed 3D & Interactive Scenes for Renderer

| Scene ID | Type | Target parts / Events |
|---|---|---|
| Hub `#lab-canvas` | 3D `StudyLab`, kit `titration-bench` | modes `indicator`, `titrate` (20.00 cm³ end-point), `curve` |
| Hub `#combo-canvas` / `#combo-curve` | 2D Paper.js `titration-curves-2d` | ranges, curve, converter, meniscus reader |
| L01 `bench` (`rack`) / `zoom` (`ions`) | 3D | five tubes, litmus, MO and PP droppers, zobo; `l1:bench`, `l1:bench-done` |
| L02 `bench` (`standard`) / `zoom` (`flask-neck`) | 3D | balance, boat, volFlask, mark, meniscus; flags `overshoot`, `boatNotRinsed`, `hotSolution`; dilution toggle |
| L03 `bench` (`titrate`) / `zoom` (`meniscus`) | 3D | burette, tap, jet, pipette, filler, flask, tile; rough and accurate titres; indicator two forms |
| L04 `bench` plus calculation panel / `zoom` (`ratio`) | 3D plus DOM panel | equationBoard, ratioChips, panelFormula, panelMoles; presets HCl/NaOH, HCl/Na₂CO₃, NaOH/H₂SO₄ |
| L05 `bench` (`analysis`) / `zoom` (`scale-up`) | 3D | presets pellets, mixture, vinegar (phenolphthalein only); scaleBar, purityBar |
| L06 `bench` (`clinic`) / `zoom` (`parallax`) | 3D | faults `bubble`, `wetBurette`, `wetPipette`, `funnelLeft` (titre low), `parallax`, `overshoot`, `wrongIndicator` |
| Sorts L01 to L06 | DOM `sort-dnd.js` | bin keys as written in 02 |

## Open [VERIFY] items
Only items that depend on the exam board's wording, marking, or the school's placement remain open.

1. **Burette read to the nearest 0.05 cm³ and recorded to 2 d.p.** Standard school practice and consistent throughout; board wording unseen. Confidence about 85 %. Keep.
2. **Concordance tolerance 0.10 cm³ against 0.20 cm³.** 0.10 is the safe teaching value; some schemes allow 0.20. Keep 0.10 with the "some schemes allow 0.20" teacher note already in L03. Confidence about 80 %.
3. **Board wording of the end-point colour table and of the "general rule for choosing an indicator"** (02 L03 table; 03 L03 b6 and L06 b6(d)). Chemistry is correct; the accepted words depend on the board. Confidence about 85 %.
4. **Mark split and "one mark per correct line"** (01 § 8; 02 L06 WE3; all 03 model solutions). Authored teaching assumption; no scheme seen. Do not show a published split to students. Confidence low.
5. **3 s.f. as the answer convention and the 83.3 % item** (03 L05 MCQ 11). Standard convention; board may accept 2 to 4 s.f. Acceptable as written.
6. **SS2 or SS3 placement and the official syllabus text** (01 § 1, § 10). Human decision.

Resolved by this review (tags can be deleted): zobo extract colour in alkali (see minor 4; about 80 % confidence, and the "record what you see" wording is retained), atomic masses H 1, C 12, O 16, Na 23, S 32, Cl 35.5 (standard data-sheet values, about 95 %), indicator ranges, equivalence pH of ethanoic acid with NaOH (8.72), phenolphthalein stopping at half for HCl with Na₂CO₃, "about 11 %" (11.1 %), and "titration appears in WAEC and NECO practical papers" (qualitative, about 90 %).
