# Direction Script: Lesson 05 · Titration Calculations II — Purity, Mixtures & Back-reasoning

## Overview
The video answers the lesson's guiding question: was Mama Sade's "pure" sack really pure, and how strong is Mama Kemi's vinegar? It builds two ideas (a 25.0 cm³ portion has the same strength as the whole flask, so scale it up once; purity = mass found ÷ mass weighed × 100 %), then solves the pellets (90.0 %), the NaOH + NaCl mixture (1.60 g, 3.40 g, 32.0 %) and the vinegar (0.800 mol dm⁻³ = 48.0 g dm⁻³), explains the greasy soap and hands the "how much to weigh" question to Lesson 06 without its number, and closes with five mark-losing mistakes, a summary and a your-turn. It opens the **Make Sense** phase, after the `analysis` bench. Worked Example 4 (impure soda ash, 2:1 with scale-up) and the 12 quiz questions stay in Apply.

| Item | Decision |
| --- | --- |
| Running time | About 10 minutes, 10 chapters, 54 narration lines |
| Narrator | One teacher voice, Nigerian English |
| Level | SS2 Chemistry, WAEC / NECO / JAMB |
| Theme | Unit theme (`meta.theme` unset; the unit uses `editorial-ink`) |
| Kits used | **`titration`** (plug-in, NEW: scene `scaleup`, requested in `06-videos/kit-requests/titration.lesson-05.md`, an addendum to the shared `titration.md`) · board for every chain, the mistakes, the summary and your-turn. No `graph` |
| Camera | Wide by default; push-ins on the sack, burette, pipette windows, the flask's portions, the purity bar and the dilution; board shots for worked examples 1–3 and your-turn; no `kit` shot on a line that writes |
| End card | `meta.next: '#apply'`, `nextLabel: 'Continue to Apply →'` |

**Colour roles** (matched to the lesson-02 kit request so the three unit videos agree):

| Symbol | Meaning | Colour |
| --- | --- | --- |
| `C` (`C_b`) | concentration, mol dm⁻³ | green |
| `n` | moles (also the active NaOH dots in the kit) | gold |
| `m` | mass in g (`m_found`, `m_weighed`, balance LCD) | orange |
| `p` | percentage purity / percentage of a component (purity bar) | purple |
| `F` | scale factor (250 ÷ 25.0) and dilution factor (100 ÷ 10.0) | red |
| `ρ` | mass concentration, g dm⁻³ | pink |

Volumes stay uncoloured (the lesson-02 video gives `V` sky; nothing here conflicts).

**Accuracy notes:**
- All story numbers are the unit's **story model** (02-lesson.md § Story model), a teaching model: line 1.1 says so aloud and the first board carries the note "story model".
- Every purity example assumes the other matter is **inert** (water, sodium chloride, sand, dust). Sodium carbonate is never the impurity; line 3.4 says why (it would use acid and the purity would come out too high), matching the review ruling and 02's sources of error.
- The sample is **sodium hydroxide pellets**; the only sodium carbonate in the lesson is anhydrous soda ash in Worked Example 4, which the video leaves to Apply. "Washing soda" is never said.
- Indicators: pellets and mixture use **methyl orange** (yellow in the NaOH, first permanent **orange** at the end-point; 02 allows methyl orange or phenolphthalein for HCl/NaOH, the video shows one). The vinegar uses **phenolphthalein only** (weak acid/strong base, equivalence about pH 8.7), as the review ruling and 02 WE3 say.
- Two routes to the whole flask, both in 02: concentration route `n = C × V(flask)` (no factor) and mole route `n(portion) × F`. Line 4.8 checks one against the other so the student sees the factor is used **once**.
- Vinegar 0.800 mol dm⁻³ = 48.0 g dm⁻³ = 4.80 g per 100 cm³, close to the "about 5 %" on vinegar labels (02 Part A), so the story number is realistic.
- Chapter 7 (human edit, 2026-11-12) only explains the 90.0 % for the soap (less alkali than intended, oil left unchanged, as 03 L05 b8) and asks how much Mama Sade should weigh for a true 4.00 g. The answer (4.44 g, 11.1 % more) is **not** said or shown: Lesson 06 owns that reveal.
- The headline 0.0889 mol dm⁻³ (wet-burette fault) belongs to lesson 06 and is **not** used here.
- Mistake values recomputed: forgetting to scale (0.180 × 0.0250 = 0.00450 mol → 0.180 g → 9.00 %, the b1 mark-scheme trap); scaling twice (1.80 × 10 = 18.0 g from a 2.00 g sample); fraction inverted (2.00 ÷ 1.80 × 100 = 111 %); dividing by the dilution factor (0.0800 ÷ 10.0 = 0.00800 mol dm⁻³).
- **Your-turn numbers are fresh**: 1.50 g, 16.50 cm³ of 0.200 mol dm⁻³ HCl → 0.132 mol dm⁻³, 0.0330 mol, 1.32 g, 88.0 %. Grepped 02-lesson.md and 03-questions.md: 16.50, 0.132, 0.0330, 1.32 g and 88.0 % appear nowhere (the exit ticket's 3.00 g / 2.40 g / 80.0 % is not touched).
- Spoken numbers: a leading zero is said "nought" ("nought point one eight zero"), trailing zeros are said so the significant figures match the board; units follow the explainer convention ("centimetres cubed", "moles per decimetre cubed", "grams per decimetre cubed").
- Caption fixes: `'H C l'` → `'HCl'`, `'N a O H'` → `'NaOH'`, `'N a C l'` → `'NaCl'`, `'p H'` → `'pH'`, `'C b'` → `'C_b'` (caption shows Cb).

## Chapter 1: The sack that says "pure" (hook, about 70 s)
The case: a "pure" sack, greasy soap, and a titre that Uche misreads.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 1.1 | At Bodija, Mama Sade's new soap is soft and greasy, yet her sack of caustic soda pellets is stamped pure. Our numbers today are a teaching model. | New board: "The 'pure' sack" · Kit titration: scene scaleup, sample sack, sackTag 1, lcd '0.00 g', flaskV 250, step 0, pct 90, labels on · Board: sack says "pure" (note: story model) | hook, set the scene |
| 1.2 | Mr Ayo weighs two point zero zero grams of the pellets, dissolves them, and makes the solution up to two hundred and fifty centimetres cubed. | Kit: lcd '2.00 g', then step 1 (flask made up to the mark, dots spread evenly) · 📷 WIDE → volFlask · Board: m_weighed = 2.00 g · Board: made up to 250 cm³ | the sample |
| 1.3 | Tobi pipettes twenty-five point zero centimetres cubed into a conical flask, adds methyl orange, and titrates with nought point two zero zero moles per decimetre cubed hydrochloric acid. | Kit: step 2 (pipette lifts the portion into the conical flask; flask yellow), titrant 'HCl 0.200 mol dm⁻³' · 📷 WIDE (out of the push-in) · Board: portion: 25.0 cm³ · Board: HCl: 0.200 mol dm⁻³ | the titration |
| 1.4 | The colour turns orange and stays. The burette reads twenty-two point five zero centimetres cubed. | Kit: step 3, titre 22.50, reading '22.50 cm³', end 1 (yellow → orange) · 📷 WIDE → burette · Board: titre = 22.50 cm³ | the reading |
| 1.5 | Uche shouts, twenty-two point five of acid, so the sack is full of strong caustic soda! Mr Ayo says, the titre is a volume. Turn it into grams. | 📷 WIDE · New board: Uche: "a big titre = pure" ✗ · Board: titre is a volume, not a mass | misconception, the question |
| 1.6 | So, of those two point zero zero grams, how much is really sodium hydroxide? By the end, you will scale a portion up, find purity, find a mixture by difference, and undo a dilution. | Kit: sackDoubt 1 · New board: "By the end of this video" · Board: ☐ scale a portion up · ☐ percentage purity · ☐ mixture by difference · ☐ undo a dilution | objectives |

## Chapter 2: One portion, same strength (core idea 1, about 75 s)
A portion is a smaller sample of the same concentration, so the flask holds ten portions' worth.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 2.1 | First idea. The flask was shaken well, so every centimetre cubed of it carries the same number of sodium hydroxide particles. | New board: "One portion, same strength" · Kit: step 2, window 1, perFlask '9 dots', perPortion '9 dots' · 📷 WIDE → windows · Board: same C in portion and flask | even mixing |
| 2.2 | So the pipette does not take a weaker sample. It takes a smaller one. Same strength, but only part of the amount. | 📷 WIDE · Board: portion: smaller, not weaker | the key distinction |
| 2.3 | How many portions fit in the flask? Two hundred and fifty divided by twenty-five point zero. That is ten point zero. | Kit: portions 10, factor '250 ÷ 25.0 = 10.0' · 📷 WIDE → volFlask · Board: F = 250 ÷ 25.0 = 10.0 · Highlight F | scale factor |
| 2.4 | That number is the scale factor. Moles in one portion, times ten point zero, gives moles in the whole flask. | 📷 WIDE · Board: n(flask) = n(portion) × F · Box | mole route |
| 2.5 | There is a second road. The concentration already describes the whole flask. Multiply it by the flask's own volume, nought point two five zero decimetres cubed, and no factor is needed. | Board: n(flask) = C × V(flask) · Board: V(flask) = 0.250 dm³ · Box | concentration route (02 callout) |
| 2.6 | Either road works. Use the factor once. Never twice, and never forget it. | Board: scale up once! (note: one road only) | rule |

## Chapter 3: What "pure" means (core idea 2, about 55 s)
Purity compares the mass found by titration with the mass weighed; the other matter must not react.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 3.1 | Second idea. Percentage purity is the mass of the real compound found, divided by the mass of sample weighed, times one hundred percent. | New board: "Percentage purity" · Kit: bar 1, pct 0, barA 'NaOH ?', barB 'other ?' · Board: p = (m_found ÷ m_weighed) × 100 % · Box | definition (WAEC wording) |
| 3.2 | The titration gives the mass found. The balance gives the mass weighed. The found mass always goes on top. | Board: m_found ← titration · Board: m_weighed ← balance | which mass where |
| 3.3 | One condition. The other matter must not react with the acid. Water, salt, sand or dust use no acid, so the titre counts only sodium hydroxide. | Kit: step 3 replay, gold dots fade, grey dots stay · 📷 WIDE → flask · Board: other matter: inert | assumption |
| 3.4 | That is why we never take sodium carbonate as the impurity here. It would use up acid too, and the purity would come out too high. | Kit: trap 1 (red carbonate dots also fade, tag 'counts as alkali!'), then trap 0 at the end of the line · Board: carbonate uses acid → p too high ✗ | review ruling, misconception |

## Chapter 4: Is the sack pure? (worked example 1, about 105 s)
The pellets: 0.180 mol dm⁻³ → 0.0450 mol → 1.80 g → 90.0 %, checked by the mole route.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 4.1 | Now Mama Sade's case. Two point zero zero grams made up to two hundred and fifty. A twenty-five point zero portion needs twenty-two point five zero of nought point two zero zero acid. | New board: "Case: the pellets" · 📷 BOARD SHOT · Board: 2.00 g → 250 cm³ · Board: 25.0 cm³ needs 22.50 cm³ · Board: HCl 0.200 mol dm⁻³ | givens |
| 4.2 | The equation is H C l plus N a O H gives N a C l plus water. One to one. | Board: HCl + NaOH → NaCl + H₂O · Board: ratio 1 : 1 | equation, ratio |
| 4.3 | Step one. Concentration of the solution. C b equals nought point two zero zero times twenty-two point five zero, over twenty-five point zero. | New board (clear): "Step 1 · C of the solution" · Board: C_b = (0.200 × 22.50) ÷ 25.0 | step 1 |
| 4.4 | That is four point five zero over twenty-five point zero, which is nought point one eight zero moles per decimetre cubed. | Board: \phantom{C_b} = 4.50 ÷ 25.0 · Board (at +3 s): \phantom{C_b} = 0.180 mol dm⁻³ · Highlight C | step 1 result |
| 4.5 | Step two. Moles in the whole flask. n equals nought point one eight zero times nought point two five zero, which is nought point zero four five zero moles. | Board: n = 0.180 × 0.250 · Board: \phantom{n} = 0.0450 mol (note: whole flask) | step 2 |
| 4.6 | Step three. Mass of sodium hydroxide. m equals nought point zero four five zero times forty, which is one point eight zero grams. | New board (clear): "Steps 3–4" · Board: m = 0.0450 × 40 · Board: \phantom{m} = 1.80 g | step 3 |
| 4.7 | Step four. Purity. p equals one point eight zero over two point zero zero, times one hundred. Ninety point zero percent. | Board: p = (1.80 ÷ 2.00) × 100 · Board: \phantom{p} = 90.0 % · Box | step 4, answer |
| 4.8 | Check by the mole road. Acid moles are nought point zero zero four five zero in the portion. Times ten point zero gives nought point zero four five zero again. It works. | New board (clear): "Check: mole road" · Board: n(HCl) = (0.200 × 22.50) ÷ 1000 · Board: \phantom{n} = 0.00450 mol · Board: 0.00450 × 10.0 = 0.0450 ✓ | check, factor once |
| 4.9 | So in every two point zero zero grams Mama Sade weighs, nought point two zero grams is not caustic soda. The sack is not pure. | Kit: bar 1, pct 90, barA 'NaOH 90.0 %', barB 'other 10.0 %' · 📷 WIDE → bar · Board: 0.20 g in 2.00 g is not NaOH | meaning (02 WE1 step 5) |

## Chapter 5: A mixture, by difference (worked example 2, about 75 s)
NaOH + NaCl: 0.0800 mol dm⁻³ → 0.0400 mol in 500 cm³ → 1.60 g, NaCl 3.40 g, 32.0 %.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 5.1 | Now a mixture. Five point zero zero grams of sodium hydroxide and sodium chloride is made up to five hundred centimetres cubed. Only the hydroxide reacts with the acid. | New board: "Mixture: NaOH + NaCl" · Kit: sample mixture, lcd '5.00 g', flaskV 500, step 1, pct 32, portions 0, bar 0 · 📷 WIDE → volFlask · Board: 5.00 g → 500 cm³ · Board: 25.0 cm³ needs 20.00 cm³ · Board: HCl 0.100 mol dm⁻³ | givens |
| 5.2 | Concentration first. Nought point one zero zero times twenty point zero zero, over twenty-five point zero, is two point zero zero over twenty-five point zero. That is nought point zero eight zero zero. | New board (clear) · 📷 BOARD SHOT · Board: C_b = (0.100 × 20.00) ÷ 25.0 · Board: \phantom{C_b} = 2.00 ÷ 25.0 · Board: \phantom{C_b} = 0.0800 mol dm⁻³ | step 1 |
| 5.3 | Watch the flask. This one is five hundred, so use nought point five zero zero decimetres cubed. That gives nought point zero four zero zero moles. | Board: n = 0.0800 × 0.500 · Board: \phantom{n} = 0.0400 mol (note: 500, not 250) | step 2, trap named |
| 5.4 | Mass of sodium hydroxide. Nought point zero four zero zero times forty is one point six zero grams. | New board (clear) · Board: m(NaOH) = 0.0400 × 40 · Board: \phantom{m} = 1.60 g | step 3 |
| 5.5 | Sodium chloride used no acid, so we find it by difference. Five point zero zero minus one point six zero is three point four zero grams. | Board: m(NaCl) = 5.00 − 1.60 · Board: \phantom{m} = 3.40 g · Highlight m | step 4, difference |
| 5.6 | Percentage of sodium hydroxide: one point six zero over five point zero zero, times one hundred, is thirty-two point zero percent. | Board: p = (1.60 ÷ 5.00) × 100 · Board: \phantom{p} = 32.0 % · Box · Kit: bar 1, pct 32, barA 'NaOH 32.0 %', barB 'NaCl 68.0 %' · 📷 WIDE → bar | step 5, answer |

## Chapter 6: Mama Kemi's vinegar (worked example 3, about 95 s)
Undo a tenfold dilution: 0.0800 → × 10.0 → 0.800 mol dm⁻³ = 48.0 g dm⁻³.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 6.1 | Mama Kemi's sour water is too strong to titrate as it is. So ten point zero centimetres cubed is diluted to one hundred centimetres cubed. | New board: "Mama Kemi's vinegar" · Kit: sample vinegar, sampleTag 'vinegar', flaskV 100, dilute 1, dilTag '10.0 cm³ → 100 cm³', dilFactor '× 10.0', bar 0 · 📷 WIDE → dilution · Board: 10.0 cm³ → 100 cm³ | dilution set-up |
| 6.2 | Ethanoic acid is a weak acid, so the indicator is phenolphthalein. At the equivalence point the liquid is slightly alkaline, about p H eight point seven. | Kit: step 2, ind pp (flask colourless), titrant 'NaOH 0.100 mol dm⁻³' · 📷 WIDE · Board: indicator: phenolphthalein | indicator choice |
| 6.3 | Twenty-five point zero of the diluted vinegar needs twenty point zero zero of nought point one zero zero sodium hydroxide. The ratio is one to one. | Kit: step 3, titre 20.00, reading '20.00 cm³', end 1 (faint pink) · 📷 WIDE → flask · Board: 25.0 cm³ needs 20.00 cm³ NaOH · Board: ratio 1 : 1 | givens |
| 6.4 | Step one, the diluted liquid. Nought point one zero zero times twenty point zero zero, over twenty-five point zero, is nought point zero eight zero zero moles per decimetre cubed. | New board (clear) · 📷 BOARD SHOT · Board: C = (0.100 × 20.00) ÷ 25.0 · Board: \phantom{C} = 2.00 ÷ 25.0 · Board: \phantom{C} = 0.0800 mol dm⁻³ | step 1 |
| 6.5 | Step two. The dilution factor is one hundred over ten point zero, which is ten point zero. | Board: F = 100 ÷ 10.0 = 10.0 · Highlight F | step 2 |
| 6.6 | Step three. The bottle is ten times stronger than what we titrated, so multiply back. Nought point zero eight zero zero times ten point zero is nought point eight zero zero. | New board (clear) · Board: C = 0.0800 × 10.0 · Board: \phantom{C} = 0.800 mol dm⁻³ · Box | step 3 |
| 6.7 | Step four. In grams per decimetre cubed, nought point eight zero zero times sixty is forty-eight point zero. That is four point eight zero grams in every one hundred centimetres cubed. | Board: ρ = 0.800 × 60 = 48.0 g dm⁻³ · Board: = 4.80 g per 100 cm³ · Box | step 4, step 5 (realistic, about 5 %) |
| 6.8 | Notice, the twenty-five point zero portion needed no factor here, because we worked with concentration. Only the dilution was undone, once. | Board: only the dilution factor, once (note) | which factor, when |

## Chapter 7: What the 90.0 % means for the soap (bridge, about 30 s)
Explain the greasy soap and hand the "how much to weigh" question to Lesson 06, with no number.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 7.1 | Back to Mama Sade. Only ninety point zero percent of what she weighs is sodium hydroxide, so she used less alkali than she thought. Some oil stayed unchanged, and the soap came out soft and greasy. | New board: "Back to the soap" · Kit: sample sack, flaskV 250, dilute 0, bar 1, pct 90, barA 'NaOH 90.0 %', barB 'other 10.0 %' · 📷 WIDE → bar · Board: 90.0 % NaOH → too little alkali · Board: → soft, greasy soap | closes the hook (03 b8 idea) |
| 7.2 | So how much should Mama Sade weigh to get a true four point zero zero grams of sodium hydroxide? That is your job in Lesson six. | 📷 WIDE · Board: true 4.00 g NaOH: weigh how much? · Board: → Lesson 06 | bridge to Lesson 06 (no number) |

## Chapter 8: Where marks are lost (common mistakes, about 70 s)
Five mistakes, each wrong then right.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 8.1 | Mistake one. Forgetting to scale up. Using the twenty-five point zero portion as the flask gives nought point one eight zero grams, and only nine point zero zero percent. | New board: "Where marks are lost" · Kit off (panel null) · Board: ✗ n = 0.180 × 0.0250 → 9.00 % · Board: ✓ 0.180 × 0.250 → 90.0 % | mistake 1 (b1 trap) |
| 8.2 | Mistake two. Scaling twice. Multiplying by ten after using the flask volume gives eighteen point zero grams from a two gram sample. Impossible. | Board: ✗ 1.80 × 10 = 18.0 g > 2.00 g | mistake 2 |
| 8.3 | Mistake three. The fraction upside down. Two point zero zero over one point eight zero gives one hundred and eleven percent. Purity can never pass one hundred. | Board: ✗ (2.00 ÷ 1.80) × 100 = 111 % (note: never > 100 %) | mistake 3 (MCQ 1 idea) |
| 8.4 | Mistake four. Giving the impurity. The question asks for the purity, ninety point zero percent, not ten point zero. | New board (clear) · Board: ✗ 10.0 % (impurity) · Board: ✓ 90.0 % (purity) | mistake 4 |
| 8.5 | Mistake five. Dividing by the dilution factor. The bottle is stronger than the diluted liquid, so always multiply. | Board: ✗ 0.0800 ÷ 10.0 = 0.00800 · Board: ✓ 0.0800 × 10.0 = 0.800 | mistake 5 |

## Chapter 9: The chain on one board (summary, about 40 s)

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 9.1 | Here is the whole chain. Find the concentration from the titre. Then scale to the whole flask, once, by C times the flask volume, or by the factor. | New board: "Summary" · Board: 1 · C from the titre · Board: 2 · n = C × V(flask), or × F | summary 1–2 |
| 9.2 | Change moles to mass with the molar mass. Then purity is mass found over mass weighed, times one hundred. | Board: 3 · m = n × M · Board: 4 · p = (m_found ÷ m_weighed) × 100 % | summary 3–4 |
| 9.3 | For a mixture, find the other part by difference. For a diluted sample, multiply back by the dilution factor. | Board: mixture: by difference · Board: dilution: × F | summary extras |

## Chapter 10: Your turn (practice, about 75 s)

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 10.1 | Your turn. One point five zero grams of impure sodium hydroxide is made up to two hundred and fifty centimetres cubed. A twenty-five point zero portion needs sixteen point five zero of nought point two zero zero acid. | New board: "Your turn" · Board: 1.50 g → 250 cm³ · Board: 25.0 cm³ needs 16.50 cm³ · Board: HCl 0.200 mol dm⁻³ | question |
| 10.2 | The other matter does not react with the acid. Find the percentage purity. Pause the video and try it now. | Board: find p · hold 15 s | pause-and-try |
| 10.3 | Here is the solution. Nought point two zero zero times sixteen point five zero is three point three zero. Over twenty-five point zero, that is nought point one three two. | New board (clear): "Solution" · 📷 BOARD SHOT · Board: C_b = (0.200 × 16.50) ÷ 25.0 · Board: \phantom{C_b} = 3.30 ÷ 25.0 · Board: \phantom{C_b} = 0.132 mol dm⁻³ | worked answer, step 1 |
| 10.4 | The whole flask holds nought point one three two times nought point two five zero, which is nought point zero three three zero moles. Times forty gives one point three two grams. | New board (clear) · Board: n = 0.132 × 0.250 · Board: \phantom{n} = 0.0330 mol · Board: m = 0.0330 × 40 = 1.32 g | steps 2–3 |
| 10.5 | Purity: one point three two over one point five zero, times one hundred, is eighty-eight point zero percent. Now on to the Apply questions. | Board: p = (1.32 ÷ 1.50) × 100 · Board: \phantom{p} = 88.0 % · Box · 📷 WIDE | answer, hand-off to Apply |

## Build checks and kit gaps

All values recomputed with a script (NaOH 40, CH₃COOH 60 g mol⁻¹).

| Check | Computed | Expected |
| --- | --- | --- |
| aliquot scale factor | 250 ÷ 25.0 | 10.0 |
| WE1 product | 0.200 × 22.50 | 4.50 |
| WE1 C_b | 4.50 ÷ 25.0 | 0.180 mol dm⁻³ |
| WE1 n (flask) | 0.180 × 0.250 | 0.0450 mol |
| WE1 m | 0.0450 × 40 | 1.80 g |
| WE1 p | (1.80 ÷ 2.00) × 100 | 90.0 % |
| WE1 non-NaOH | 2.00 − 1.80 | 0.20 g (10.0 %) |
| WE1 mole-road portion | (0.200 × 22.50) ÷ 1000 | 0.00450 mol |
| WE1 mole-road flask | 0.00450 × 10.0 | 0.0450 mol |
| WE2 C_b | (0.100 × 20.00) ÷ 25.0 = 2.00 ÷ 25.0 | 0.0800 mol dm⁻³ |
| WE2 n (500 cm³) | 0.0800 × 0.500 | 0.0400 mol |
| WE2 m(NaOH) | 0.0400 × 40 | 1.60 g |
| WE2 m(NaCl) | 5.00 − 1.60 | 3.40 g |
| WE2 p | (1.60 ÷ 5.00) × 100 | 32.0 % (NaCl 68.0 %) |
| WE2 factor (kit portions, not on board) | 500 ÷ 25.0 | 20.0 |
| WE3 C diluted | (0.100 × 20.00) ÷ 25.0 | 0.0800 mol dm⁻³ |
| WE3 dilution factor | 100 ÷ 10.0 | 10.0 |
| WE3 C original | 0.0800 × 10.0 | 0.800 mol dm⁻³ |
| WE3 ρ | 0.800 × 60 | 48.0 g dm⁻³ |
| WE3 per 100 cm³ | 48.0 ÷ 10 | 4.80 g |
| ch7 bar (reuses WE1) | 100 − 90.0 | NaOH 90.0 %, other 10.0 % |
| ch7 target mass (stated, not computed) | given | 4.00 g (no answer shown; 4.44 g / 11.1 % are Lesson 06's) |
| mistake 1 | 0.180 × 0.0250 × 40; ÷ 2.00 × 100 | 0.180 g; 9.00 % |
| mistake 2 | 1.80 × 10 | 18.0 g |
| mistake 3 | (2.00 ÷ 1.80) × 100 | 111.1 → 111 % |
| mistake 5 | 0.0800 ÷ 10.0 | 0.00800 mol dm⁻³ |
| your-turn product | 0.200 × 16.50 | 3.30 |
| your-turn C_b | 3.30 ÷ 25.0 | 0.132 mol dm⁻³ |
| your-turn n | 0.132 × 0.250 | 0.0330 mol |
| your-turn m | 0.0330 × 40 | 1.32 g |
| your-turn p | (1.32 ÷ 1.50) × 100 | 88.0 % |

**KIT GAP → kit request `titration`, scene `scaleup`** (written to `06-videos/kit-requests/titration.lesson-05.md`, beside the shared `titration.md` from the lesson-02 director). Used in chapters 1–7 (chapter 7: purity bar only). Needs: the "pure" sack and balance LCD, volumetric flask (250 / 500 / 100 cm³) with seeded active (gold) and inert (grey) dots in the ratio `pct`, a bulb pipette lifting a portion of the same dot density (with matching windows), burette + conical flask with plan-string reading and computed indicator colour (methyl orange yellow → orange; phenolphthalein colourless → faint pink), active dots fading as acid enters while inert dots stay, N-slice portions view with a factor pill, purity bar with two labels, the 10.0 → 100 cm³ dilution, and a carbonate-trap toggle. Close-ups: `sack`, `balance`, `volFlask`, `pipette`, `windows`, `burette`, `flask`, `bar`, `dilution`.
*Fallback if the kit cannot be built:* board-only for chapters 4–8 (they already are board-led); chapters 1–3 and 6 would lose the "same strength, smaller sample" picture and the inert-dots idea, which are the heart of the lesson's misconception, so the kit is strongly preferred. A `graph` bar (two `polyline` rectangles) could stand in for the purity bar only.
