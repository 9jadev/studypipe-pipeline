# Direction Script: Lesson 04 · Titration Calculations I: Concentration from a Titre

## Overview
The video answers the lesson's guiding question, *how does a titre of 20.00 cm³ become the strength of the jerrycan liquid?*
It starts from Uche's slip ("it is twenty, so the liquid is twenty something strong"), shows that the titre is a **volume**,
counts particles to read the mole ratio from the balanced equation, solves the jerrycan by the **mole route**, builds the
**formula** `(CₐVₐ)/(C_bV_b) = nₐ/n_b` from that route and gets the same answer, then works the 2 : 1 (Na₂CO₃) and 1 : 2
(H₂SO₄) cases and the volume-needed check. It opens the **Make Sense** phase, after the bench. The quiz stays in Apply.

| Item | Decision |
| --- | --- |
| Running time | About 10.5 minutes (1 449 words at about 2.4 words per second, plus a 15 s hold), 11 chapters, 62 narration lines; under the 14 minute split limit |
| Narrator | One teacher voice, Nigerian English |
| Level | SS2 Chemistry, WAEC / NECO / JAMB |
| Theme | Unit theme (`meta.theme` unset; the unit is editorial-ink) |
| Kits used | `titration` (plug-in, **requested**: `06-videos/kit-requests/titration.lesson-04.md`) in scenes `titre` and `ratio` · board for every calculation (the "calculation board" of 05-build-plan is the video's own board) |
| Camera | Wide by default; wide + focus on the burette, the flask, the equation, the counters and the leftover; board shot for each worked example |
| End card | `meta.next: '#apply'`, `nextLabel: 'Continue to Apply →'` |

**Colour roles** (acid red and base blue, as litmus in Lesson 01; the kit uses the same roles. Aligned with the unit: `ρ` pink and `M` purple as in the lesson-02 video; gold, green and sky are left to lesson-02's `n`, `C` and `V`, so lesson-04 colours by acid vs base instead):

| Symbol | Meaning | Colour |
| --- | --- | --- |
| `acid` | the acid and its quantities: HCl, H₂SO₄, `Cₐ`, `Vₐ`, `nₐ` | red |
| `base` | the base and its quantities: NaOH, Na₂CO₃, `C_b`, `V_b`, `n_b` | blue |
| `ratio` | the mole ratio `nₐ/n_b`, its factor 2, the ratio chip | amber |
| `rho` | mass concentration `ρ`, g dm⁻³ (the molar mass `M` stays plain on this board) | pink |

**Accuracy notes:**
- **Story numbers are a teaching model** (02-lesson.md story-model table), not measurements; said aloud in 1.3 and tagged
  "model" on the board in chapter 3. Jerrycan: 25.0 cm³ aliquot, 0.100 mol dm⁻³ HCl, class titre 20.00 cm³ → 0.0800 mol dm⁻³
  = 3.20 g dm⁻³. Tobi's own mean (20.07 cm³ → 0.0803) is **not** used in the video; the class value is (as 02 WE1).
- **End-point vs equivalence point** (review ruling): 2.3–2.4 define both. The titre is read at the end-point (methyl orange
  yellow → orange, as in Lesson 03); the calculation assumes the equivalence point, where moles are in the equation's ratio.
  With a suitable indicator the two agree within about one drop (0.05 cm³), so the titre stands for the equivalence volume.
  We do not say "neutral" or "pH 7".
- **Na₂CO₃ (WE2)** is a solution of anhydrous sodium carbonate (soda ash), the primary standard of Lesson 02; titrated with
  methyl orange. 6.1 adds why: phenolphthalein changes when the carbonate has only turned into hydrogencarbonate, so the
  2 : 1 ratio would not hold at that end-point (review: correct chemistry; detail stays in L06).
- **0.0889 ruling** does not apply here: no 0.0889 / 0.0888 value occurs in lesson 04. No other review ruling touches L04 numbers.
- Calculation chains follow 02 L04 WE1–WE4 exactly (formula, substitution, evaluation, answer with unit; ratio before formula).
  The mole route (3.x) follows 02 WE1 step 4 and 03 b4. Volumes may stay in cm³ in the formula because both sides carry the
  same unit (02 precaution "units of volume kept the same on both sides"); the mole route converts to dm³.
- Particle counts in the `ratio` scene are a picture of the ratio, not real numbers of particles (kit "model" badge; said in 2.5).
- "One fifth as strong" (11.8) follows from 0.400 ÷ 0.0800 = 5 (story model: Mama Sade intended 0.400 mol dm⁻³ from
  4.00 g in 250 cm³; 02 Bridge says "much weaker because she diluted it", and the video keeps the cause at that).
- **Your-turn numbers are fresh:** 25.0 cm³ of Mr Ayo's dilute sulfuric acid needs 23.00 cm³ of 0.100 mol dm⁻³ NaOH →
  0.0460 mol dm⁻³ = 4.51 g dm⁻³ (4.508). Grepped 02-lesson.md and 03-questions.md: no 0.0460, 4.51 or 2.300 result; 23.00
  appears only as one burette reading in 03 L05 (not a titre). Mistake value 0.0920 (wrong formula) is also absent.
- Nothing here gives away an MCQ key beyond what Apply already prints (MCQ 3 = WE1, which the lesson shows in Apply).

## Chapter 1: Twenty is a volume, not a strength (hook, about 55 s)
Uche's slip, the titre seen as a volume on the burette, and the promise of the video.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 1.1 | Tobi has her titre. Twenty point zero zero centimetres cubed of acid emptied the burette into the jerrycan liquid. Is that the strength of the jerrycan? | New board: "What does 20.00 tell us?" · Kit titration: scene=titre, initial=0.00, final=20.00, flow 0→1, indicator=mo, endpoint at the end, aliquot=25.0, strength="?", acidConc="0.100 mol dm⁻³", bracket=0, labels=1 | hook |
| 1.2 | Uche says yes. It is twenty, so the liquid must be twenty something strong. | Board: Uche: "twenty something strong" ? | misconception on the table |
| 1.3 | Look at the burette. Twenty point zero zero is how much acid ran out. It is a volume, not a strength. These story numbers are a teaching model. | Kit: bracket=1 · 📷 WIDE → burette · Board: 20.00 cm³ = a volume (note: not a strength) | the key distinction |
| 1.4 | To find a strength, we need three more things: how strong the acid was, how much jerrycan liquid sat in the flask, and the equation. | Kit: focus=null · 📷 WIDE → flask · Board: + 0.100 mol dm⁻³ acid · Board: + 25.0 cm³ in the flask · Board: + the equation | what is missing |
| 1.5 | By the end, you will read the mole ratio, solve by moles and by the formula, handle one to two and two to one, and give answers in both units. | New board: "By the end of this video" · Board: ☐ ratio from the equation · ☐ mole route = formula route · ☐ 1 : 2 and 2 : 1 · ☐ mol dm⁻³ and g dm⁻³ · 📷 WIDE | objectives |

## Chapter 2: Count the particles (the equation and the 1 : 1 ratio, about 1 min 15 s)
The balanced equation gives the ratio; end-point vs equivalence point.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 2.1 | First, the equation. Hydrochloric acid and sodium hydroxide give sodium chloride and water. | New board: "Equation first" · Kit: scene=ratio, pair=hcl-naoh, base=4, acid=0, react=0, eq=1, chip=0, counters=1, labels=1 · Board: HCl + NaOH → NaCl + H₂O | equation |
| 2.2 | Watch the flask. Each acid particle that drops in finds one sodium hydroxide particle, and the pair becomes salt and water. | Kit: acid 0→4, react 0→1 · 📷 WIDE → particles | particle picture |
| 2.3 | Four acid, four base. One acid cancels one alkali. The mole ratio, acid to base, is one to one. | Kit: chip=1 · 📷 WIDE → counters · Board: nₐ : n_b = 1 : 1 (ratio colour) · Highlight ratio | read the ratio |
| 2.4 | The burette is closed at the end-point, the moment the indicator just changes. Methyl orange goes from yellow to orange. | Kit: scene=titre, final=20.00, endpoint=1, bracket=0 · 📷 WIDE → flask · Board: end-point: colour just changes | end-point |
| 2.5 | The equivalence point is where the moles are exactly in the equation's ratio. With the right indicator, both fall within about one drop, so the titre counts as the equivalence volume. | Board: equivalence: moles in ratio · Board: end-point ≈ equivalence (note: within 1 drop) · 📷 WIDE | end-point vs equivalence |
| 2.6 | So at the end-point, moles of acid added equal moles of alkali in the flask. That is Tobi's idea, and it is the whole key. | Board: nₐ = n_b (for 1 : 1) · Box · 📷 WIDE | the key statement |

## Chapter 3: The mole route for the jerrycan (about 1 min 30 s)
Four lines: moles of acid, moles of base by the ratio, volume in dm³, concentration.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 3.1 | Now the numbers. Step one. Moles of acid equal concentration times volume in decimetres cubed. Zero point one zero zero times twenty point zero zero, divided by a thousand. | New board: "Jerrycan by moles" (note: model) · Kit: panel off · 📷 BOARD SHOT · Board: n(HCl) = (0.100 × 20.00) ÷ 1000 | step 1 set-up |
| 3.2 | That is two point zero zero divided by a thousand, which is zero point zero zero two zero zero moles. | Board: \phantom{n} = 2.00 ÷ 1000 · Board: \phantom{n} = 0.00200 mol | step 1 result |
| 3.3 | Step two. The ratio is one to one, so the moles of sodium hydroxide in the flask are also zero point zero zero two zero zero. | Board: n(NaOH) = 0.00200 mol (note: ratio 1 : 1) · Highlight ratio | step 2 ratio |
| 3.4 | Step three. Change the flask volume to decimetres cubed. Twenty-five point zero divided by a thousand is zero point zero two five zero. | New board: "Jerrycan by moles (2)" · Board: V = 25.0 ÷ 1000 · Board: \phantom{V} = 0.0250 dm³ | step 3 units |
| 3.5 | Step four. Concentration is moles over volume. Zero point zero zero two zero zero over zero point zero two five zero gives zero point zero eight zero zero moles per decimetre cubed. | Board: C_b = 0.00200 ÷ 0.0250 · Board: \phantom{C} = 0.0800 mol dm⁻³ · Box | step 4 answer |
| 3.6 | There is the jerrycan's strength. Not twenty. Zero point zero eight zero zero moles per decimetre cubed. | Kit: scene=titre, strength="0.0800 mol dm⁻³" · 📷 WIDE → flask | answer the hook |

## Chapter 4: The formula is the mole route in one line (derivation, about 1 min 20 s)
`n = CV` for each side, divide, and the formula appears; same answer by the formula.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 4.1 | Every mole route does the same thing, so we can squeeze it into one line. For the acid, moles equal C A times V A. | New board: "Building the formula" · Kit: panel off · 📷 BOARD SHOT · Board: nₐ = CₐVₐ (acid colour) | derivation 1 |
| 4.2 | For the base, moles equal C B times V B. | Board: n_b = C_bV_b (base colour) | derivation 2 |
| 4.3 | Divide one by the other. C A V A over C B V B equals n A over n B, the mole ratio from the equation. | Board: (CₐVₐ) ÷ (C_bV_b) = nₐ ÷ n_b · Box · Highlight ratio | the formula |
| 4.4 | The thousand cancels top and bottom, so volumes may stay in centimetres cubed, as long as both are in the same unit. | Board: same volume unit both sides (note: ÷1000 cancels) | unit rule |
| 4.5 | For the jerrycan the ratio is one, so C B equals C A V A over V B. | New board: "Jerrycan by formula" · Board: C_b = (CₐVₐ) ÷ V_b (note: ratio = 1) | rearrange |
| 4.6 | Zero point one zero zero times twenty point zero zero, over twenty-five point zero. That is two point zero zero over twenty-five point zero. | Board: C_b = (0.100 × 20.00) ÷ 25.0 · Board: \phantom{C_b} = 2.00 ÷ 25.0 | substitute |
| 4.7 | Zero point zero eight zero zero moles per decimetre cubed. The same answer as the mole route. Two roads, one town. | Board: \phantom{C_b} = 0.0800 mol dm⁻³ · Box · Board: ✓ same as by moles | agreement |

## Chapter 5: When the ratio is not one to one (about 1 min 5 s)
Counted particles for 1 : 2 and 2 : 1, and why `CₐVₐ = C_bV_b` needs 1 : 1.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 5.1 | Sulfuric acid is different. Each sulfuric acid particle carries two hydrogen ions, so it needs two sodium hydroxide particles. | New board: "1 : 2 and 2 : 1" · Kit: scene=ratio, pair=h2so4-naoh, base=4, acid 0→2, react 0→1, eq=1, chip=1, counters=1 · 📷 WIDE → eq · Board: H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O | 1 : 2 |
| 5.2 | Two acid particles used up four base particles. Acid to base is one to two, so n A over n B is one half. | 📷 WIDE → counters · Board: nₐ : n_b = 1 : 2, so nₐ/n_b = 1/2 · Highlight ratio | read 1 : 2 |
| 5.3 | Sodium carbonate goes the other way. One carbonate takes two hydrochloric acid particles and gives off carbon dioxide. | Kit: pair=hcl-na2co3, base=2, acid 0→4, react 0→1 · 📷 WIDE → particles · Board: 2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂ | 2 : 1 |
| 5.4 | Four acid, two carbonate. Acid to base is two to one, so n A over n B is two. | 📷 WIDE → counters · Board: nₐ : n_b = 2 : 1, so nₐ/n_b = 2 | read 2 : 1 |
| 5.5 | So C A V A equals C B V B only works when the ratio is one to one. Otherwise, the two must go in. | Kit: wrongRatio=1 · 📷 WIDE → eq · Board: CₐVₐ = C_bV_b only for 1 : 1 · Box | big callout |

## Chapter 6: Soda ash, two to one (worked example 2, about 1 min 30 s)
02 WE2 with the formula, then the mole route as a check.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 6.1 | Twenty-five point zero centimetres cubed of anhydrous sodium carbonate, soda ash, needs twenty-two point five zero of the zero point one zero zero acid. Methyl orange is the indicator. | New board: "Soda ash, 2 : 1" · Kit: panel off · 📷 BOARD SHOT · Board: V_b = 25.0 cm³, Vₐ = 22.50 cm³ · Board: Cₐ = 0.100 mol dm⁻³ (note: methyl orange) | givens |
| 6.2 | Methyl orange matters here. Phenolphthalein changes when the carbonate is only half used, and the two to one ratio would not hold at that end-point. | Board: phenolphthalein ✗ here (note: stops halfway) | indicator choice, end-point vs equivalence |
| 6.3 | Step one. The acid product. Zero point one zero zero times twenty-two point five zero is two point two five zero. | Board: CₐVₐ = 0.100 × 22.50 = 2.250 | step 1 |
| 6.4 | Step two. The ratio is two, so the two goes with the base volume. C B equals C A V A over two times V B. | New board: "Soda ash (2)" · Board: C_b = (CₐVₐ) ÷ (2 × V_b) · Highlight ratio | step 2 rearrange |
| 6.5 | Step three. Two point two five zero over two times twenty-five point zero. That is two point two five zero over fifty point zero, zero point zero four five zero moles per decimetre cubed. | Board: C_b = 2.250 ÷ (2 × 25.0) · Board: \phantom{C_b} = 2.250 ÷ 50.0 · Board: \phantom{C_b} = 0.0450 mol dm⁻³ · Box | step 3 |
| 6.6 | Check by moles. The acid is zero point zero zero two two five moles. Half of that is carbonate, zero point zero zero one one two five, over zero point zero two five zero gives zero point zero four five zero again. | New board: "Check by moles" · Board: n(HCl) = 0.00225 mol · Board: n(Na₂CO₃) = 0.00225 ÷ 2 · Board: \phantom{n} = 0.001125 mol · Board: C = 0.001125 ÷ 0.0250 = 0.0450 ✓ | mole-route check |

## Chapter 7: From mol dm⁻³ to g dm⁻³ (about 50 s)
`ρ = C × M` with the molar mass of the substance in the solution.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 7.1 | Examiners also want grams per decimetre cubed. Multiply by the molar mass of the substance in that solution. Rho equals C times M. | New board: "Both units" · 📷 BOARD SHOT · Board: ρ = C × M · Box · Highlight rho | formula |
| 7.2 | The jerrycan is sodium hydroxide, molar mass forty. Zero point zero eight zero zero times forty is three point two zero grams per decimetre cubed. | Board: ρ = 0.0800 × 40 = 3.20 g dm⁻³ | jerrycan ρ |
| 7.3 | Soda ash is sodium carbonate, molar mass one hundred and six. Zero point zero four five zero times one hundred and six is four point seven seven. | Board: ρ = 0.0450 × 106 = 4.77 g dm⁻³ | carbonate ρ |
| 7.4 | Use the molar mass of the solution you are describing, never the one in the burette. | Board: M of the unknown (note: not the acid's) | rule |

## Chapter 8: Sulfuric acid, one to two (worked example 3, about 1 min 20 s)
02 WE3, and what the wrong formula would have given.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 8.1 | Now the acid is the unknown. Twenty-five point zero of sulfuric acid is neutralised by thirty point zero zero of zero point one zero zero sodium hydroxide. | New board: "Sulfuric acid, 1 : 2" · 📷 BOARD SHOT · Board: Vₐ = 25.0 cm³ · Board: C_b = 0.100, V_b = 30.00 cm³ | givens |
| 8.2 | Step one. The base product. Zero point one zero zero times thirty point zero zero is three point zero zero. | Board: C_bV_b = 0.100 × 30.00 = 3.00 | step 1 |
| 8.3 | Step two. The ratio is one half, so one acid needs two base. C A equals C B V B over two times V A. | Board: Cₐ = (C_bV_b) ÷ (2 × Vₐ) · Highlight ratio | step 2 |
| 8.4 | Step three. Three point zero zero over fifty point zero gives zero point zero six zero zero moles per decimetre cubed. | New board: "Sulfuric acid (2)" · Board: Cₐ = 3.00 ÷ (2 × 25.0) · Board: \phantom{C} = 3.00 ÷ 50.0 · Board: \phantom{C} = 0.0600 mol dm⁻³ · Box | step 3 |
| 8.5 | Step four. Molar mass of sulfuric acid is ninety-eight. Zero point zero six zero zero times ninety-eight is five point eight eight grams per decimetre cubed. | Board: ρ = 0.0600 × 98 = 5.88 g dm⁻³ | step 4 |
| 8.6 | Leave out the two, and you get three point zero zero over twenty-five point zero, zero point one two zero. Exactly twice too big. | Board: ✗ 3.00 ÷ 25.0 = 0.120 (note: twice too big) | the factor-2 trap |

## Chapter 9: Running the chain backwards (worked example 4, about 1 min)
Volume of acid needed for the soda ash, which must give back the titre; the leftover picture.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 9.1 | A good chemist checks by running the chain backwards. What volume of the acid neutralises twenty-five point zero of the soda ash? | New board: "Backwards check" · 📷 BOARD SHOT · Board: Vₐ = ? (C_b = 0.0450, V_b = 25.0) | set-up |
| 9.2 | The ratio is two to one, so more acid is needed: the two goes on top. V A equals two times C B V B, over C A. | Board: Vₐ = (2 × C_bV_b) ÷ Cₐ · Highlight ratio | rearrange |
| 9.3 | Two times zero point zero four five zero times twenty-five point zero is two point two five. Over zero point one zero zero, twenty-two point five centimetres cubed. | Board: Vₐ = (2 × 0.0450 × 25.0) ÷ 0.100 · Board: \phantom{V} = 2.25 ÷ 0.100 = 22.5 cm³ · Box | evaluate |
| 9.4 | That is the titre we started from. The chain closes. | Board: ✓ matches 22.50 cm³ · 📷 WIDE | check closes |
| 9.5 | And if acid keeps flowing past the end-point? Six acid into four base: four react, two are left over. The extra volume measures nothing. | New board: "Past the end-point" · Kit: scene=ratio, pair=hcl-naoh, base=4, acid 0→6, react 0→1, leftover=1, wrongRatio=0, chip=1 · 📷 WIDE → leftover | why we stop at the end-point |

## Chapter 10: Common mistakes (about 1 min)
Each shown wrong then right.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 10.1 | Mistake one. Calling the titre a strength. Twenty point zero zero is a volume in centimetres cubed. | New board: "Common mistakes" · Kit: panel off · 📷 WIDE · Board: ✗ titre = strength · Board: ✓ titre = volume (cm³) | mistake 1 |
| 10.2 | Mistake two. Using C A V A equals C B V B for one to two or two to one. The answer is out by a factor of two. | Board: ✗ CₐVₐ = C_bV_b for 1 : 2 · Board: ✓ use nₐ/n_b (note: factor 2) | mistake 2 |
| 10.3 | Mistake three. Swapping the volumes. For the jerrycan, that gives zero point one two five, not zero point zero eight zero zero. | New board: "Common mistakes (2)" · Board: ✗ (0.100 × 25.0) ÷ 20.00 = 0.125 · Board: ✓ (0.100 × 20.00) ÷ 25.0 = 0.0800 | mistake 3 |
| 10.4 | Mistake four. Using the wrong molar mass. The jerrycan is sodium hydroxide, forty, not the acid's thirty-six point five. | Board: ✗ 0.0800 × 36.5 · Board: ✓ 0.0800 × 40 = 3.20 g dm⁻³ | mistake 4 |

## Chapter 11: Summary and your turn (about 2 min)
Five board lines, then a fresh 1 : 2 question with a pause and a full solution, and the Bridge's clue.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 11.1 | Here is the whole lesson. Write the balanced equation, and read the ratio, acid first. | New board: "Summary" · 📷 WIDE · Board: 1. equation → nₐ : n_b | summary 1 |
| 11.2 | Moles of the known times the ratio give moles of the unknown. Divide by its volume for its strength. | Board: 2. n = C × V, use the ratio · Board: 3. C = n ÷ V (dm³) | summary 2 |
| 11.3 | Or use the formula, with the ratio in it. Then multiply by the molar mass for grams per decimetre cubed. | Board: 4. (CₐVₐ) ÷ (C_bV_b) = nₐ ÷ n_b · Board: 5. ρ = C × M | summary 3 |
| 11.4 | Your turn. Twenty-five point zero of Mr Ayo's dilute sulfuric acid needs twenty-three point zero zero of zero point one zero zero sodium hydroxide. Find its strength in both units. Pause and try. | New board: "Your turn" · Board: Vₐ = 25.0 cm³ H₂SO₄ · Board: V_b = 23.00 cm³, C_b = 0.100 · Board: Cₐ = ? ρ = ? (M = 98) · hold 15 s | practice |
| 11.5 | The ratio is one to two. C A equals zero point one zero zero times twenty-three point zero zero, over two times twenty-five point zero. | New board: "Solution" · Board: Cₐ = (0.100 × 23.00) ÷ (2 × 25.0) · Highlight ratio | solution 1 |
| 11.6 | That is two point three zero zero over fifty point zero, zero point zero four six zero moles per decimetre cubed. | Board: \phantom{C} = 2.300 ÷ 50.0 · Board: \phantom{C} = 0.0460 mol dm⁻³ · Box | solution 2 |
| 11.7 | Times ninety-eight is four point five one grams per decimetre cubed. If you got zero point zero nine two zero, you forgot the two. | Board: ρ = 0.0460 × 98 = 4.51 g dm⁻³ · Board: ✗ 0.0920 = no factor 2 | solution 3 + trap |
| 11.8 | And Mama Sade's jerrycan? She wanted zero point four zero zero. It holds zero point zero eight zero zero, one fifth as strong. That is the first clue. Now, on to Apply. | New board: "The first clue" · Kit: scene=titre, strength="0.0800 mol dm⁻³" · Board: wanted 0.400 · Board: found 0.0800 mol dm⁻³ · Board: 0.400 ÷ 0.0800 = 5 · 📷 WIDE → flask | close the hook, lead to the Bridge |

## Build checks and kit gaps

All values recomputed with a script (atomic masses H 1, C 12, O 16, Na 23, S 32, Cl 35.5).

| Check | Computed | Expected |
| --- | --- | --- |
| M(NaOH), M(HCl), M(Na₂CO₃), M(H₂SO₄) | 23+16+1 · 1+35.5 · 46+12+48 · 2+32+64 | 40 · 36.5 · 106 · 98 g mol⁻¹ |
| titre from burette | 20.00 − 0.00 | 20.00 cm³ |
| WE1 n(HCl) | (0.100 × 20.00) ÷ 1000 = 2.00 ÷ 1000 | 0.00200 mol |
| WE1 n(NaOH) (1 : 1) | 0.00200 × 1 | 0.00200 mol |
| WE1 V in dm³ | 25.0 ÷ 1000 | 0.0250 dm³ |
| WE1 C by moles | 0.00200 ÷ 0.0250 | 0.0800 mol dm⁻³ |
| WE1 C by formula | (0.100 × 20.00) ÷ 25.0 = 2.00 ÷ 25.0 | 0.0800 mol dm⁻³ |
| WE1 ρ | 0.0800 × 40 | 3.20 g dm⁻³ |
| mistake: swapped volumes | (0.100 × 25.0) ÷ 20.00 = 2.50 ÷ 20.00 | 0.125 mol dm⁻³ |
| WE2 CₐVₐ | 0.100 × 22.50 | 2.250 |
| WE2 2 × V_b | 2 × 25.0 | 50.0 |
| WE2 C_b | 2.250 ÷ 50.0 | 0.0450 mol dm⁻³ |
| WE2 n(HCl), n(Na₂CO₃), C | 2.250 ÷ 1000; ÷ 2; ÷ 0.0250 | 0.00225 mol; 0.001125 mol; 0.0450 mol dm⁻³ |
| WE2 ρ | 0.0450 × 106 = 4.77 | 4.77 g dm⁻³ |
| WE3 C_bV_b | 0.100 × 30.00 | 3.00 |
| WE3 Cₐ | 3.00 ÷ 50.0 | 0.0600 mol dm⁻³ |
| WE3 ρ | 0.0600 × 98 = 5.88 | 5.88 g dm⁻³ |
| WE3 wrong formula | 3.00 ÷ 25.0 = 0.120 (= 2 × 0.0600) | 0.120 mol dm⁻³, twice |
| WE4 top line | 2 × 0.0450 × 25.0 | 2.25 |
| WE4 Vₐ | 2.25 ÷ 0.100 | 22.5 cm³ (= titre 22.50) |
| ratio counts (kit) | 1:1 4 + 4 · 1:2 2 H₂SO₄ + 4 NaOH · 2:1 4 HCl + 2 Na₂CO₃ · leftover 6 − 4 | all used; 2 acid left over |
| your turn C_bV_b | 0.100 × 23.00 | 2.300 |
| your turn Cₐ | 2.300 ÷ 50.0 | 0.0460 mol dm⁻³ |
| your turn ρ | 0.0460 × 98 = 4.508 | 4.51 g dm⁻³ |
| your turn trap | 2.300 ÷ 25.0 | 0.0920 mol dm⁻³ |
| hook close | 0.400 ÷ 0.0800 | 5 (one fifth as strong) |
| Mama Sade's target (story model) | (4.00 ÷ 40) ÷ 0.250 | 0.400 mol dm⁻³ |

**KIT GAP → requested: `titration`** (lesson-04 scenes in `06-videos/kit-requests/titration.lesson-04.md`, an addendum to the shared `titration.md`).
This video uses scenes `titre` (chapters 1, 2, 3, 11) and `ratio` (chapters 2, 5, 9). States used above: `scene, initial,
final, flow, indicator, endpoint, aliquot, strength, acidConc, bracket, titreLabel, labels, pair, base, acid, react, eq, chip,
wrongRatio, counters, leftover, focus`. Close-ups used: `burette`, `flask` (titre scene), `eq`, `particles`, `counters`, `leftover`. The
plan is written only once the kit exists, using the state names from its README (renamed in the plan if the README differs).
**Fallback if the kit cannot be built:** every calculation already lives on the board; chapters 2, 5 and 9.5 would use the
built-in `graph` kit as a counted-dot picture (two rows of `points`, acid red and base blue, joined by `line` items in the
ratio), and chapter 1 would name the burette and flask instead of showing them. This loses the titre-as-volume picture
(the hook), so the kit is strongly preferred.
