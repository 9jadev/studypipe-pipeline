# Direction Script: Lesson 02 · The Mole and Concentration — Making a Standard Solution

## Overview
The video answers the lesson's guiding question (how do we turn "strong" into a number, and how do we weigh and dissolve
exactly?). It builds the chain mole → `n = m/M` → `C = n/V` (with `cm³ → dm³`) → `ρ = C × M`, shows how a standard solution
is made and why each step protects the mass or the volume, works 02-lesson.md Worked Examples 2, 1, 3 and 4, and settles
Uche's "just pour to the line" and Mama Sade's "a handful". It opens the **Make Sense** phase, after the standard-solution
bench (2B). The 12-question quiz, the Bridge and the exit ticket stay in Apply / Reflect.

| Item | Decision |
| --- | --- |
| Running time | About 11 minutes, 10 chapters, 56 narration lines, plus one 15 s pause-and-try |
| Narrator | One teacher voice, Nigerian English |
| Level | SS2 Chemistry, WAEC / NECO / JAMB |
| Theme | Unit theme (`meta.theme` unset; the unit uses editorial-ink) |
| Kits used | `titration` (plug-in, **requested**: `06-videos/kit-requests/titration.md`), scenes `mole`, `volumetric`, `dilute` · board only for every calculation, the mistakes and the summary |
| Camera | Wide by default. Push-ins on the balance LCD, the flask neck and mark, the meniscus inset and the 1 cm³ windows. Board shots for the worked examples. Two kit close-ups (no board writing): the particle bubble and the inverting flask |
| End card | `meta.next: '#apply'`, `nextLabel: 'Continue to Apply →'` |
| Caption fixes | none needed (formulae are spoken as names: "sodium hydroxide", "sodium carbonate", "sulfuric acid") |

**Colour roles** (one meaning, one colour, for the whole video; the kit uses the same roles):

| Symbol | Meaning | Colour |
| --- | --- | --- |
| `m` | mass of solute, g | orange |
| `M` | molar mass, g mol⁻¹ | purple |
| `n` | amount of substance, mol | gold |
| `V` | volume of solution (cm³ and dm³) | sky |
| `C` | amount concentration, mol dm⁻³ | green |
| `ρ` | mass concentration, g dm⁻³ | pink |

**Accuracy notes:**
- **Story model.** 4.00 g of NaOH in 250 cm³ and 5.30 g of Na₂CO₃ in 250 cm³ are the unit's teaching model (02-lesson.md story-model
  table). Line 1.4 says so aloud; the first worked-example board carries the note "model".
- **Worked Example 2 is true only for pure pellets.** The video computes 0.400 mol dm⁻³ for "4.00 g of pure sodium hydroxide" and
  then (5.2) says real pellets absorb water and carbon dioxide, so a pellet solution is not a standard. Lesson 05 tests the
  pellets; the video does not reveal the 90.0 % purity.
- **Primary standard.** The sample is **dried anhydrous sodium carbonate (soda ash)**, kept in a stoppered bottle, not washing soda
  (review ruling). Line 5.2 says why washing-soda crystals are not used (they carry water of crystallisation).
- **"Made up to", not "dissolved in".** Line 5.6 and mistake 8.3: the solid is dissolved first and the solution is made up to the
  mark, because dissolving changes the volume (Uche's seed on the Wonder Wall).
- **Warm solution.** Dissolving can warm the solution (strongly with NaOH, mildly with anhydrous Na₂CO₃). A warm liquid occupies
  more room, so filling it to the mark while warm leaves it short of the mark once cool: the concentration would come out too high.
  Line 5.5 states the rule (cool first) and the reason in that direction. 02-lesson.md lists "cool before making up" as a
  precaution and the `hotSolution` bench flag; it does not state the direction, so the video gives the physics only in words.
- **Overshoot fault** uses the bench's flagged run (02-lesson.md: liquid 2 cm³ above the mark → about 0.8 % too low): 0.0500 ÷ 0.252
  = 0.198 mol dm⁻³. It deliberately avoids MCQ 12's 260 cm³ (0.192), so no quiz answer is given away.
- **Pellet mass drift** (`creep`, 5.2) is an illustration (the kit shows the tag "illustration"); no number is spoken for it.
- **Mole bubble** is not to scale (kit tag). 0.100 mol = 6.02 × 10²² particles (formula units of NaOH); narration says "particles",
  as the lesson does.
- **Mistakes chapter** uses Worked Example 2's numbers (0.100 mol, 250 cm³, 16.0 g dm⁻³), never MCQ numbers; the wrong values
  shown (0.000400, 640) are not MCQ distractors.
- **Your-turn numbers are fresh:** 6.00 g of NaOH made up to 500 cm³ → 0.150 mol, 0.300 mol dm⁻³, 12.0 g dm⁻³. Grepped 02-lesson.md
  and 03-questions.md: "0.300 mol dm⁻³" and "12.0 g dm⁻³" appear nowhere; "6.00 g" appears only in Lesson 05 mixture/purity items
  (different questions). It mirrors the exit ticket's method (2.00 g in 500 cm³) without giving its answer.
- End-point vs equivalence point (review ruling) belongs to Lessons 03–05; this video does not mention indicators, so nothing clashes.
- British spelling, SI units, `mol dm⁻³`, `g dm⁻³`, `g mol⁻¹`; answers to 3 s.f. as in the lesson.

## Chapter 1: How strong is a handful? (hook and objectives, about 1 min 0 s)
Mama Sade's handful, Tobi's question and Mr Ayo's answer set up the problem; then the exam tasks.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 1.1 | At Bodija, Mama Sade pours caustic soda pellets into her jerrycan. A handful for a small bucket, two handfuls for a big one. That is how her mother did it. | New board: "How strong is a handful?" · Kit titration: scene volumetric, solid naoh, step 0, labels 0 · Board: Mama Sade: 1 handful = ? | Hook (story) |
| 1.2 | Tobi asks the real question. Mama, how strong is a handful? Your soap is different every week. | Board: soap different every week | Hook (the problem) |
| 1.3 | In the school lab, Mr Ayo answers. To a chemist, strong is a number: how many moles in each decimetre cubed. And Uche says, then just pour to the line! But a jerrycan has no line. | Board: strength = moles per dm³ · Board: jerrycan: no line ✗ · 📷 WIDE → flask (the mark) | Hook (misconception named) |
| 1.4 | A quick note. The masses in this video are a teaching model for our story, not measurements from Mama Sade's yard. | Board: story numbers = model | Accuracy |
| 1.5 | By the end of this video, you will use n equals m over M, find a concentration in moles per decimetre cubed and in grams per decimetre cubed, describe how to make a standard solution, and dilute one. | New board: "By the end of this video" · Board: ☐ n = m/M · Board: ☐ C = n/V, ρ = C × M · Board: ☐ make a standard solution · Board: ☐ dilute: C₁V₁ = C₂V₂ | Objectives |

## Chapter 2: The mole, a counting unit (about 1 min 20 s)
A mole is a number of particles; weighing counts them because one mole of a substance has a fixed mass, M.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 2.1 | At the market, nobody counts eggs one by one. You buy a crate, and everybody knows a crate is thirty eggs. A crate is a counting unit. | New board: "The mole" · Kit titration: scene mole, eggs 1, tagL "1 crate = 30 eggs", heap 0 · 📷 WIDE → crate | Analogy |
| 2.2 | Chemists count particles the same way. One mole is six point zero two times ten to the power twenty-three particles, of anything. | Kit: tagR "1 mol = 6.02 × 10²³" · Board: 1 mol = 6.02 × 10²³ particles | Definition (WAEC wording) |
| 2.3 | Particles are far too small to count, so we weigh them. The mass of one mole is the molar mass, M. For sodium hydroxide, twenty-three plus sixteen plus one gives forty grams per mole. | Kit: solid naoh, heap 1, lcd "40.00 g" · 📷 WIDE → balance · Board: M(NaOH) = 23 + 16 + 1 · Board: \phantom{M} = 40 g mol⁻¹ | Molar mass |
| 2.4 | So the number of moles is the mass divided by the molar mass. n equals m over M. | New board: "Moles from mass" · Board: n = m/M · Box | Formula (boxed) |
| 2.5 | Mr Ayo's balance reads four point zero zero grams. Four point zero zero over forty is zero point one zero zero moles. | Kit: heap 0.4, lcd "4.00 g", tagR "0.100 mol = 4.00 g" · 📷 WIDE → balance · Board: n = 4.00/40 · Board: \phantom{n} = 0.100 mol · Box | Step (WE2 step 1) |
| 2.6 | Look inside the heap. Zero point one zero zero moles is six point zero two times ten to the power twenty-two particles. The balance has counted them for us. | Kit: zoomIn 1, zoomLabel "6.02 × 10²² particles" · 📷 KIT CLOSE-UP → bubble, slow drift | Visualise (no board writing) |

## Chapter 3: Moles in every decimetre cubed (about 1 min 15 s)
Concentration is moles per dm³ of solution; volumes in cm³ are divided by 1000 first.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 3.1 | Strength is not the moles alone. The same zero point one zero zero moles in a bucket or in a cup gives two very different solutions. What matters is the volume. | New board: "Concentration" · 📷 WIDE · Board: same n, bigger V → weaker | Concept |
| 3.2 | Concentration, C, is the number of moles in each decimetre cubed of solution. C equals n over V, with V in decimetres cubed. | Board: C = n/V · Box · Board: unit: mol dm⁻³ (note: V in dm³) | Definition + formula |
| 3.3 | Our flask holds two hundred and fifty centimetres cubed. One decimetre cubed is one thousand centimetres cubed, so divide by one thousand. That gives zero point two five zero decimetres cubed. | New board: "Volume in dm³" · Kit titration: scene volumetric, step 8, labels 1 · 📷 WIDE → flask · Board: 1 dm³ = 1000 cm³ · Board: V = 250/1000 · Board: \phantom{V} = 0.250 dm³ | Step (unit conversion) |
| 3.4 | Now divide. Zero point one zero zero over zero point two five zero is zero point four zero zero moles per decimetre cubed. | Board: C = 0.100/0.250 · Board: \phantom{C} = 0.400 mol dm⁻³ · Box | Step (WE2 step 2) |
| 3.5 | So four point zero zero grams of pure sodium hydroxide, made up to two hundred and fifty centimetres cubed, is zero point four zero zero moles per decimetre cubed. Strong is now a number. | Kit: readout 1, readoutN "n = 0.100 mol", readoutC "C = 0.400 mol dm⁻³" · 📷 WIDE → flask | Answer (returns to the hook) |

## Chapter 4: Two units, one solution (about 1 min 20 s)
Grams per dm³ and moles per dm³ describe the same solution and differ by the molar mass. Worked Example 3.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 4.1 | Examiners also ask for the mass concentration, rho. That is grams in each decimetre cubed. Moles times molar mass gives grams, so rho equals C times M. | New board: "Mass concentration" · Kit panel off · 📷 WIDE · Board: ρ = C × M · Box · Board: unit: g dm⁻³ | Formula (boxed) |
| 4.2 | For our solution, zero point four zero zero times forty is sixteen point zero grams per decimetre cubed. | Board: ρ = 0.400 × 40 · Board: \phantom{ρ} = 16.0 g dm⁻³ · Box | Step (WE2 step 3) |
| 4.3 | Check it another way. Four point zero zero grams in zero point two five zero decimetres cubed is also sixteen point zero. Same solution, two numbers, linked by M. | Board: 4.00/0.250 = 16.0 g dm⁻³ ✓ (note: m ÷ V) | Check |
| 4.4 | Going from moles to grams, multiply by M. Mama Sade's jerrycan liquid is zero point zero eight zero zero moles per decimetre cubed. Times forty gives three point two zero grams per decimetre cubed. | New board: "Converting" · 📷 BOARD SHOT · Board: mol dm⁻³ × M → g dm⁻³ · Board: ρ = 0.0800 × 40 · Board: \phantom{ρ} = 3.20 g dm⁻³ | Step (WE3a) |
| 4.5 | Going from grams to moles, divide by M. Sulfuric acid at four point nine zero grams per decimetre cubed, with M ninety-eight, is zero point zero five zero zero moles per decimetre cubed. | New board: "Grams to moles" · Board: g dm⁻³ ÷ M → mol dm⁻³ · Board: C = 4.90/98 · Board: \phantom{C} = 0.0500 mol dm⁻³ | Step (WE3b) |
| 4.6 | Check by going back. Zero point zero five zero zero times ninety-eight gives four point nine zero again. It works. | 📷 WIDE · Board: 0.0500 × 98 = 4.90 ✓ | Check (WE3 step 3) |

## Chapter 5: Making a standard solution (about 2 min 20 s)
A standard solution has an accurately known concentration. Every step protects either the exact mass or the exact volume.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 5.1 | A standard solution is one whose concentration is known accurately. To make one, we need an exact mass and an exact volume. | New board: "Standard solution" · Kit titration: scene volumetric, solid naoh, step 1, mass "4.00 g", labels 1 · 📷 WIDE · Board: exact mass + exact volume | Definition |
| 5.2 | First, the right solid. Leave sodium hydroxide pellets in the air and they soak up water and carbon dioxide. Watch the balance creep up. The mass you weigh is not all sodium hydroxide. | Kit: step 2, creep 1, creepTo "4.06 g" · 📷 WIDE → balance · Board: NaOH pellets: take in H₂O, CO₂ ✗ | Why pellets fail (misconception) |
| 5.3 | So Mr Ayo uses dried anhydrous sodium carbonate, soda ash, from a stoppered bottle. It barely takes up water, so the mass weighed is the true mass. Not washing soda, whose crystals hold water. | Kit: creep 0, solid na2co3, step 1, mass "5.30 g" · Board: anhydrous Na₂CO₃ ✓ (note: primary standard) | Primary standard |
| 5.4 | Put the boat on the balance and tare it to zero. Weigh five point three zero grams. Tip it into a beaker and dissolve it in a little distilled water. | Kit: step 2, then (at 5 s) step 3 · 📷 WIDE → balance · Board: tare, weigh 5.30 g (note: protects mass) | Steps 1–2 |
| 5.5 | Pour it through a funnel into the two hundred and fifty centimetres cubed flask. Rinse the boat, the beaker, the rod and the funnel into the flask, so no solid is left behind. | Kit: step 4, then (at 4 s) step 5 · 📷 WIDE → funnel · Board: rinse everything in (note: protects mass) | Steps 3–4 |
| 5.6 | If the solution is warm, let it cool first. Warm liquid takes more room, so it would fall below the mark on cooling. And notice: we make the solution up to the mark. We never dissolve the solid in two hundred and fifty of water. | Kit: warm 1, then (at 3 s) warm 0 · Board: cool first (note: protects volume) · Board: made up to 250 cm³ | Precaution + "made up to" |
| 5.7 | Add water until the level is about a centimetre below the mark. Then use a dropper, one drop at a time, until the bottom of the meniscus sits on the mark. | Kit: step 6, then (at 4 s) step 7 · 📷 WIDE → neck · Board: dropper for the last drops | Steps 5–6 |
| 5.8 | Read it with your eye level with the mark. From above or below, the mark seems to move. | Kit: meniscus 1, eye 1, then (at 2.5 s) eye 0 · 📷 WIDE → meniscus · Board: bottom of meniscus, eye level (note: protects volume) | Technique |
| 5.9 | Finally, stopper the flask and turn it upside down about ten times, so the solution is the same all through. | Kit: meniscus 0, step 8 · 📷 KIT CLOSE-UP → flask, slow drift | Mixing (no board writing) |
| 5.10 | Five point three zero grams over one hundred and six is zero point zero five zero zero moles. Over zero point two five zero decimetres cubed, that is zero point two zero zero moles per decimetre cubed. | 📷 WIDE · Kit: readout 1, readoutN "n = 0.0500 mol", readoutC "C = 0.200 mol dm⁻³" · Board: n = 5.30/106 = 0.0500 mol · Board: C = 0.0500/0.250 · Board: \phantom{C} = 0.200 mol dm⁻³ · Box | Result (bench expected values) |

## Chapter 6: Worked example: how much to weigh? (about 1 min 5 s)
02-lesson.md Worked Example 1: the chain run backwards from C and V to the mass.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 6.1 | Worked example. What mass of anhydrous sodium carbonate, M one hundred and six, makes two hundred and fifty centimetres cubed of zero point two zero zero moles per decimetre cubed solution? | New board: "Example: mass to weigh" · Kit panel off · 📷 BOARD SHOT · Board: M = 106 g mol⁻¹ (note: model) · Board: V = 250 cm³, C = 0.200 · Board: m = ? | Givens |
| 6.2 | Step one. Volume in decimetres cubed. Two hundred and fifty over one thousand is zero point two five zero. | Highlight V · Board: V = 250/1000 = 0.250 dm³ | Step |
| 6.3 | Step two. Moles. n equals C times V. Zero point two zero zero times zero point two five zero is zero point zero five zero zero moles. | Highlight n · Board: n = C × V = 0.200 × 0.250 · Board: \phantom{n} = 0.0500 mol | Step |
| 6.4 | Step three. Mass. m equals n times M. Zero point zero five zero zero times one hundred and six is five point three zero grams. | Highlight m · Board: m = n × M = 0.0500 × 106 · Board: \phantom{m} = 5.30 g · Box | Answer |
| 6.5 | That is exactly what Mr Ayo weighed. Check: five point three zero over one hundred and six gives zero point zero five zero zero moles again. | 📷 WIDE · Board: 5.30/106 = 0.0500 mol ✓ | Check |

## Chapter 7: Dilution keeps the moles (about 1 min 40 s)
Adding water spreads the same particles through more volume: C₁V₁ = C₂V₂. Worked Example 4.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 7.1 | Sometimes a solution is too strong. We dilute it. A pipette takes twenty-five point zero centimetres cubed of our zero point four zero zero solution into a clean two hundred and fifty centimetres cubed flask. | New board: "Dilution" · Kit titration: scene dilute, stage 1, labelL "0.400 mol dm⁻³", vol "25.0 cm³ → 250 cm³" · 📷 WIDE → pipette · Board: 25.0 cm³ → 250 cm³ | Setup |
| 7.2 | Water to the mark, stopper, invert. Watch the particles. There are just as many as before, but they now fill ten times the volume. | Kit: stage 2, total 1 · 📷 KIT CLOSE-UP → flask, slow drift | Visualise (no board writing) |
| 7.3 | Count them in one centimetre cubed. Ten in the stock, one in the new flask. Ten times fewer per centimetre cubed, but the total has not changed. | Kit: stage 3, perLeft "10 per cm³", perRight "1 per cm³" · 📷 WIDE → windows · Board: moles unchanged · Board: volume × 10 → C ÷ 10 | Concept (dot counts are illustrative) |
| 7.4 | Because the moles do not change, C one V one equals C two V two. Here both volumes can stay in centimetres cubed, because they are on both sides. | New board: "C₁V₁ = C₂V₂" · 📷 BOARD SHOT · Board: C₁V₁ = C₂V₂ · Box · Board: (note: same units both sides) | Formula (boxed) |
| 7.5 | So C two equals zero point four zero zero times twenty-five point zero, over two hundred and fifty. That is ten point zero over two hundred and fifty, which is zero point zero four zero zero moles per decimetre cubed. | Highlight C · Board: C₂ = (0.400 × 25.0)/250 · Board: \phantom{C₂} = 10.0/250 · Board: \phantom{C₂} = 0.0400 mol dm⁻³ · Box | Step (WE4 step 1) |
| 7.6 | Turn it round. To make one hundred centimetres cubed of zero point one zero zero, you need zero point one zero zero times one hundred, over zero point four zero zero. That is twenty-five point zero centimetres cubed of stock. | New board: "How much stock?" · Board: V₁ = (0.100 × 100)/0.400 · Board: \phantom{V₁} = 10.0/0.400 · Board: \phantom{V₁} = 25.0 cm³ · Box | Step (WE4 step 2) |
| 7.7 | Check the moles. Zero point four zero zero times zero point zero two five zero is zero point zero one zero zero moles. And zero point zero four zero zero times zero point two five zero is the same. It works. | New board: "Check: moles" · Board: 0.400 × 0.0250 = 0.0100 mol · Board: 0.0400 × 0.250 = 0.0100 mol ✓ | Check (WE4 step 3) |

## Chapter 8: Mistakes that cost marks (about 1 min 10 s)
Each mistake shown wrong, then right, on Worked Example 2's numbers and the bench's flagged run.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 8.1 | Mistake one. Dividing by two hundred and fifty instead of zero point two five zero. The answer comes out a thousand times too small. Change centimetres cubed to decimetres cubed first. | New board: "Common mistakes" · Kit panel off · 📷 WIDE · Board: ✗ 0.100/250 = 0.000400 · Board: ✓ 0.100/0.250 = 0.400 | Mistake (unit) |
| 8.2 | Mistake two. Going the wrong way between units. From grams per decimetre cubed to moles per decimetre cubed, you divide by M. Never multiply. | Board: ✗ 16.0 × 40 = 640 · Board: ✓ 16.0/40 = 0.400 mol dm⁻³ | Mistake (direction) |
| 8.3 | Mistake three. Writing that the solid was dissolved in two hundred and fifty centimetres cubed of water. It was made up to two hundred and fifty centimetres cubed of solution. | New board: "Preparation mistakes" · Board: ✗ dissolved in 250 cm³ water · Board: ✓ made up to 250 cm³ | Mistake (wording) |
| 8.4 | Mistake four. Overshooting the mark. Two centimetres cubed too much spreads the same moles through two hundred and fifty-two, so the solution is about zero point eight percent too dilute. | Kit titration: scene volumetric, solid na2co3, step 7, level 2, tagFault "above the mark" · 📷 WIDE → neck · Board: 0.0500/0.252 = 0.198 mol dm⁻³ · Board: too low, about 0.8 % | Fault (direction) |
| 8.5 | And an unrinsed boat leaves solid behind. Fewer moles reach the flask, so that solution is too dilute as well. Pour it away and start again. | Kit: level 0, residue 1 · 📷 WIDE → boat · Board: solid left → C too low | Fault (direction) |

## Chapter 9: Summary (about 0 min 40 s)

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 9.1 | To sum up. n equals m over M. C equals n over V, with V in decimetres cubed. Rho equals C times M. | New board: "Summary" · Kit panel off · Board: n = m/M · Board: C = n/V (V in dm³) · Board: ρ = C × M | Summary |
| 9.2 | Weigh exactly, rinse everything in, cool, fill to the mark at eye level, and mix. On dilution the moles stay the same, so C one V one equals C two V two. A handful is not a strength. A number is. | Board: C₁V₁ = C₂V₂ · Box · Board: weigh, rinse, cool, mark, mix | Summary (returns to the hook) |

## Chapter 10: Your turn (about 1 min 20 s, plus the pause)
A fresh mass-to-concentration question with a pause, a full solution and a check.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 10.1 | Your turn. Six point zero zero grams of pure sodium hydroxide is made up to five hundred centimetres cubed. Find its concentration in moles per decimetre cubed and in grams per decimetre cubed. | New board: "Your turn" · Board: m = 6.00 g NaOH · Board: V = 500 cm³, M = 40 · Board: C = ? ρ = ? | Practice question |
| 10.2 | Pause and try it now. | Pause-and-try countdown 15 s (`hold`) | Thinking time |
| 10.3 | Step one. n equals six point zero zero over forty, zero point one five zero moles. Five hundred over one thousand is zero point five zero zero decimetres cubed. | New board: "Solution" · 📷 BOARD SHOT · Board: n = 6.00/40 = 0.150 mol · Board: V = 500/1000 = 0.500 dm³ | Step |
| 10.4 | Step two. C equals zero point one five zero over zero point five zero zero, which is zero point three zero zero moles per decimetre cubed. | Board: C = 0.150/0.500 · Board: \phantom{C} = 0.300 mol dm⁻³ · Box | Step |
| 10.5 | Step three. Rho equals zero point three zero zero times forty, twelve point zero grams per decimetre cubed. Check: six point zero zero over zero point five zero zero is twelve point zero too. Well done. | 📷 WIDE · Board: ρ = 0.300 × 40 = 12.0 g dm⁻³ · Box · Board: 6.00/0.500 = 12.0 ✓ | Answer + check |

## Build checks and kit gaps

Every number below was recomputed by script (`node`) before this script was written. Atomic masses H 1, C 12, O 16, Na 23, S 32.

| Check | Computed | Expected (as on board / spoken) |
| --- | --- | --- |
| M(NaOH) | 23 + 16 + 1 | 40 g mol⁻¹ |
| M(Na₂CO₃) | 2 × 23 + 12 + 3 × 16 | 106 g mol⁻¹ |
| M(H₂SO₄) | 2 + 32 + 64 | 98 g mol⁻¹ |
| Particles in 0.100 mol | 0.100 × 6.02 × 10²³ | 6.02 × 10²² |
| WE2 n | 4.00 ÷ 40 | 0.100 mol |
| 250 cm³ in dm³ | 250 ÷ 1000 | 0.250 dm³ |
| WE2 C | 0.100 ÷ 0.250 | 0.400 mol dm⁻³ |
| WE2 ρ | 0.400 × 40; check 4.00 ÷ 0.250 | 16.0 g dm⁻³ (both) |
| WE3a | 0.0800 × 40 | 3.20 g dm⁻³ |
| WE3b | 4.90 ÷ 98; check 0.0500 × 98 | 0.0500 mol dm⁻³; 4.90 |
| Bench Na₂CO₃ n, C | 5.30 ÷ 106; 0.0500 ÷ 0.250 | 0.0500 mol; 0.200 mol dm⁻³ |
| WE1 n, m | 0.200 × 0.250; 0.0500 × 106 | 0.0500 mol; 5.30 g |
| WE1 check | 5.30 ÷ 106 | 0.0500 mol |
| WE4 C₂ | 0.400 × 25.0 = 10.0; 10.0 ÷ 250 | 10.0; 0.0400 mol dm⁻³ |
| WE4 V₁ | 0.100 × 100 = 10.0; 10.0 ÷ 0.400 | 10.0; 25.0 cm³ |
| WE4 moles check | 0.400 × 0.0250; 0.0400 × 0.250 | 0.0100 mol (both) |
| Dilution factor (kit dots) | 250 ÷ 25.0 | 10 (10 per cm³ → 1 per cm³; total unchanged) |
| Mistake 1 wrong value | 0.100 ÷ 250 | 0.000400 |
| Mistake 2 wrong value | 16.0 × 40; right 16.0 ÷ 40 | 640; 0.400 mol dm⁻³ |
| Overshoot (bench flagged run) | 0.0500 ÷ 0.252 = 0.19841; (0.200 − 0.19841) ÷ 0.200 × 100 = 0.79 % | 0.198 mol dm⁻³; about 0.8 % too low |
| Your turn n, V | 6.00 ÷ 40; 500 ÷ 1000 | 0.150 mol; 0.500 dm³ |
| Your turn C | 0.150 ÷ 0.500 | 0.300 mol dm⁻³ |
| Your turn ρ | 0.300 × 40; check 6.00 ÷ 0.500 | 12.0 g dm⁻³ (both) |
| Egg crate | 5 × 6 | 30 eggs |

Not checked numbers (kit strings, illustrative only): the `creepTo` drift "4.06 g" (tagged "illustration", never spoken) and the
`40.00 g` LCD in 2.3 (one mole of NaOH on the balance, = M, spoken as "forty grams per mole").

**KIT GAP → kit request `titration`** (`06-videos/kit-requests/titration.md`; the "titration" gap on the video-kit backlog and
05-build-plan.md § New kits → 5). Chapters 1–3, 5, 7 and 8 need scene `mole` (egg crate vs a weighed heap with a particle bubble),
scene `volumetric` (tare, weigh, dissolve, transfer through a funnel, rinse, cool, fill, dropper to the mark, meniscus at eye level,
invert; pellet mass creep; overshoot and unrinsed-boat faults) and scene `dilute` (pipette 25.0 cm³ into 250 cm³, the same dots
spread ten times thinner, 1 cm³ counting windows). The states this script uses are in the request; lesson-04 (`ratio`) and lesson-05
(`scaleup`) directors append their scenes to the same request. Fallback if the kit cannot be built: board only, with the
preparation steps as a numbered board list. This is clearly weaker, because the order of the steps and the mark/meniscus are what
students lose marks on. **The plan will be written once the kit exists** (its README fixes the exact state names; the names above
are the requested ones).
