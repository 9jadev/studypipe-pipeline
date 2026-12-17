# Direction Script: Lesson 07 · The "Which-Theorem-Applies" Solver & Multi-Step Exam Clinic

## Overview
The video resolves the unit's final Oke-Ado inspection blueprint and teaches the three-step **Mark, Match, Move** diagnostic routine for crowded multi-theorem exam diagrams, auxiliary-line triggers (radii to $O$ on lone chords and intersecting circles, diameter from a tangent contact), exact WAEC bracketed reasons, and full multi-step riders. It opens the **Make Sense** phase in Lesson 07 (after the Sort Game and 2D Paper.js Solver bench); the Bridge interactive check, 12-question quiz, and written exam paper stay in Apply and Reflect.

| Item | Decision |
| --- | --- |
| Running time | About 12 minutes, 12 chapters, 70 narration lines (about 1 518 spoken tokens at 2.4/s plus a 15 s hold; inside the 6–12 min target) |
| Narrator | One teacher voice, Nigerian English |
| Level | SS2 Mathematics · WAEC / NECO / JAMB |
| Theme | Unit theme (`meta.theme` unset; follows `exam-classic`) |
| Kits used | **`circle-theorems`** (plug-in, requested in `06-videos/kit-requests/circle-theorems.md` → *Needs from lesson 07*): scenes `solver` (`audit`, `lone-chord`, `tan-proof`, `reflex`, `twin`, `otrap`, `yourturn`) and `intersecting` (`64° → 116° → 58°` and algebraic `a + 2b = 180°`). Board only in Chapters 4, 10 (part), and 11. |
| Camera | Wide by default; `WIDE → focus` on `centreO`, `cornerA`, `cornerC`, `circle1`, `circle2`, `tangentG`, `vertexP`, `trapZone`; `KIT CLOSE-UP` on two zero-board reveal lines (Ch 3 isolator, Ch 6 auxiliary snap); `BOARD SHOT` for formal proof and exam-trap checklist |
| End card | `meta.next: '#apply'`, `nextLabel: 'Continue to Apply →'` |

**Colour roles:**

| Role | Meaning | Colour |
| --- | --- | --- |
| `mark` | Equal marks (`OA = OB`, `PA = PB`) & matched shape | gold |
| `centre` | Central angles & `90°` corners | amber |
| `rim` | Circumference & alternate-segment angles | sky |
| `cyc` | Cyclic quadrilaterals & verified checks | green |
| `aux` | Auxiliary helper lines | purple |
| `trap` | Exam traps & non-cyclic errors | red |

**Accuracy notes:**
- All Oke-Ado Audit (`30°, 45° → 120°, 60°, 90°, 75°, 105°, 60°`) and Worked Riders (`WE4`, `WE2`, `WE3`) match `02-lesson.md` Lesson 07 word for word and number for number. (`WE1` stays in Apply.)
- **Polar coordinate equivalence:** `02-lesson.md` notes Paper.js $y$-down angles (`A=210°, B=330°, C=30°, D=120°`), whereas the `circle-theorems` SVG kit uses $y$-up polar angles (`A=150°, B=30°, C=330°, D=240°`), placing every vertex in the exact same screen quadrant and clockwise order with identical internal angles.
- **Intersecting circles (`WE4`, Ch 7):** At $\angle MPN = 64^\circ$, exact Euclidean geometry gives the circle centred at $O$ radius $R_2 = 2R_1 \sin 32^\circ \approx 1.06\,R_1$ (barely wider than the circle carrying $P$, because $R_2 < R_1$ requires $\angle MPN < 60^\circ$). The kit draws true scale, and the narration truthfully names **"the left circle"** and **"the right circle centred at O"** rather than calling either circle smaller or larger (flagged in `VERIFY` for approval). The theorem $64^\circ + 2(58^\circ) = 180^\circ$ and proof $a + 2b = 180^\circ$ remain exact.
- **Fresh `Your turn` numbers (Ch 12):** Clockwise $A, B, C, D$ around centre $O$ with tangent $AT$ ($B$-side), $\angle OAB = 27^\circ$, $\angle BCD = 107^\circ \to \angle AOB = 126^\circ$, $\angle ACB = 63^\circ$, $\angle TAB = 63^\circ$, $\angle BAD = 73^\circ$. Verified non-colliding with Lesson 07's Exit Ticket, Home Investigation, MCQs, and Written Paper (`b1`–`b8`), and $C = 292^\circ$ places chord $AC$ clearly away from centre $O$.
- **Spoken vertex letters & acronyms:** Multi-letter geometric labels (`O A`, `A O B`, `T prime G H`, etc.) and `W A E C` / `N E C O` / `J A M B` are spaced in Narration so speech engines pronounce every letter cleanly, and mapped back to compact notation (`OA`, `AOB`, `T'GH`, `WAEC`, `NECO`, `JAMB`) via `meta.captionFixes` in the plan.

## Chapter 1: The tangled stage blueprint (hook & objectives, about 50 s)
Sets up Engr. Olatunji's Oke-Ado final inspection, Bola freezing at the crowded web, Kemi's *Mark, Match, Move* solution, and the four video objectives.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 1.1 | Final inspection at Oke-Ado stage in Ibadan. Engineer Olatunji spreads the blueprint with rim points A, B, C, D, diameter A C, and tangent A T. | New board: "Oke-Ado Final Audit" · Kit circle-theorems: scene='solver', preset='audit', marks=0, aux=0, isolate='none', step=0, labels=1 · Board: r = 10 m, diameter AC | hook, set the scene |
| 1.2 | Only two angles are given: O A B is thirty degrees, and A C D is forty-five degrees. Five audit angles wait. | Board: ∠OAB = 30°, ∠ACD = 45° · Board: 5 audit angles = ? | givens |
| 1.3 | Bola drops his pencil. With five theorems on one circle, how do you know which theorem comes first? | Board: Which theorem comes first? | the problem |
| 1.4 | Kemi grabs her highlighters. Never stare at the whole web. Run three steps in order: Mark, Match, Move. | Board: Mark → Match → Move · Box | core strategy |
| 1.5 | By the end, you will untangle crowded W A E C diagrams with Mark, Match, Move, add auxiliary lines, and write full reasons. | New board: "By the end of this video" · Kit panel off · Board: ☐ Mark lengths & 90° · Board: ☐ Match isolated shapes · Board: ☐ Add auxiliary lines · Board: ☐ Write WAEC reasons | objectives |

## Chapter 2: Step 1 — MARK before you calculate (core idea 1, about 40 s)
The 10-second marking habit: equal radii, right angles (semicircle and tangent $\perp$ radius), twin tangents, and parallel arrows.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 2.1 | Step one is Mark. Spend ten seconds ticking every equality and right angle before touching a calculator. | New board: "Step 1: MARK (10 s)" · Kit circle-theorems: scene='solver', preset='audit', marks=0, isolate='none', step=0, labels=1 | introduce step 1 |
| 2.2 | Check centre O first. Radii are equal, so O A equals O B, making triangle O A B isosceles immediately. | Kit: marks=1 · 📷 WIDE → centreO · Board: OA = OB (note: equal radii) · Highlight mark | mark equal radii |
| 2.3 | Next, spot diameters and tangents. Diameter A C locks ninety degrees at B and D. Tangent A T meets radius O A at ninety degrees. | 📷 WIDE → cornerA · Board: ∠ABC = ∠ADC = 90° · Board: ∠OAT = 90° · Highlight centre | mark 90° corners |
| 2.4 | Also tick equal tangents from one external point, and mark any parallel arrows. | 📷 WIDE · Board: PA = PB (note: twin tangents) | complete the mark list |
| 2.5 | Ten seconds of marking turns clutter into isosceles and right-angled triangles. | Board: triangles unlocked ✓ · Highlight cyc | payoff of marking |

## Chapter 3: Step 2 — MATCH one shape out of the clutter (core idea 2, about 55 s)
Isolating one theorem pattern around an unknown angle while fading background lines out.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 3.1 | Step two is Match. Pick one unknown angle and spot the theorem shape touching it, ignoring everything else. | New board: "Step 2: MATCH" · Kit: scene='solver', preset='audit', marks=1, isolate='none', step=0 | introduce step 2 |
| 3.2 | Watch as we fade the clutter out and light up just one shape at a time. | Kit: isolate='arrowhead' · 📷 KIT CLOSE-UP, drift .4 | visual isolation reveal |
| 3.3 | An arrowhead from O means central angle equals twice the rim angle. A bow-tie on one chord means same-segment angles match. | 📷 WIDE · Kit: isolate='bowtie' · Board: arrowhead: O = 2 × rim · Board: bow-tie: same segment = · Highlight mark | triggers 1 & 2 |
| 3.4 | Four corners on the rim form a cyclic quad, whose opposite angles sum to one hundred and eighty degrees. | Kit: isolate='cyclic' · Board: 4 on rim: opp. ∠s = 180° · Highlight cyc | trigger 3 |
| 3.5 | A diameter gives a ninety-degree semicircle. A tangent meeting a chord sweeps across into the opposite segment. | New board: "Match: More Shapes" · Kit: isolate='altseg' · Board: diameter → 90° · Board: tan + chord → alt. seg. · Highlight rim | triggers 4 & 5 |
| 3.6 | Twin tangents make a kite, and crossing chords or secants use segment products. Match one clear shape at a time. | Kit: isolate='none' · Board: kite / crossing chords | triggers 6 & 7 |

## Chapter 4: Step 3 — MOVE with exact WAEC reasons (core idea 3, about 45 s)
Writing one justified line per step and upgrading sloppy reasons to examiner-accepted WAEC wording.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 4.1 | Step three is Move. Write one step per line, with the exact W A E C reason in brackets beside it. | New board: "Step 3: MOVE" · Kit panel off · Board: Angle = value (reason) | introduce step 3 |
| 4.2 | Examiners penalise vague labels. Writing circle rule or tangent chord rule earns zero reason marks. | Board: × "circle rule" · Board: × "tangent chord rule" · Highlight trap | sloppy reasons fail |
| 4.3 | State the full rule: angle at centre equals two times angle at circumference, or angle in alternate segment. | New board: "Exact WAEC Reasons" · Board: ✓ angle at centre = · Board: = 2 × angle at circumference · Board: ✓ angle in alt. segment · Highlight cyc | exact WAEC wording |
| 4.4 | Never write only angles add to one hundred and eighty. State why: opposite angles of a cyclic quad, or angle sum of a triangle. | New board: "Why 180° applies" · Board: × "angles = 180°" · Board: ✓ opp. ∠s of cyclic quad · Board: ✓ angle sum of triangle · Highlight cyc | cyclic vs triangle 180° |
| 4.5 | Number plus exact reason protects every method mark. | Board: value + reason = full marks · Box | rule locked in |

## Chapter 5: Solving the Oke-Ado audit (solving the hook, about 75 s)
Applies Mark, Match, Move step by step to solve all five inspection angles on the composite stage blueprint.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 5.1 | Let us solve the Oke-Ado audit. Mark O A equals O B, so base angle O B A is thirty degrees. | New board: "Oke-Ado Audit" · Kit circle-theorems: scene='solver', preset='audit', marks=1, isolate='iso', step=0 · Board: OA = OB ⇒ ∠OBA = 30° (note: base ∠s isosceles) | mark + isosceles step |
| 5.2 | In triangle O A B, angle A O B equals one hundred and eighty minus sixty, one hundred and twenty degrees. | Kit: step=1 · 📷 WIDE → centreO · Board: ∠AOB = 180° − 60° = 120° (note: triangle sum) · Highlight centre | checkpoint 1 |
| 5.3 | Match the arrowhead and bow-tie on arc A B. Angles A C B and A D B both equal half of one hundred and twenty, sixty degrees. | 📷 WIDE · Kit: isolate='arrowhead', step=2 · Board: ∠ACB = 120° ÷ 2 = 60° (note: centre = 2×rim) · Board: ∠ADB = 60° (note: same segment) · Highlight rim | checkpoint 2 |
| 5.4 | Match diameter A C. Angles A B C and A D C sit in a semicircle, so both are ninety degrees. | Kit: isolate='semicircle', step=3 · Board: ∠ABC = ∠ADC = 90° (note: semicircle) · Highlight centre | checkpoint 3 |
| 5.5 | In right triangle A D C, angle D A C is ninety minus forty-five, forty-five degrees. Adding thirty gives angle D A B equals seventy-five degrees. | New board: "Audit: Cyclic & Tangent" · Kit: isolate='cyclic', step=4 · Board: ∠DAC = 90° − 45° = 45° · Board: ∠DAB = 45° + 30° = 75° · Highlight cyc | checkpoint 4a |
| 5.6 | Opposite angle B C D in cyclic quad A B C D is one hundred and eighty minus seventy-five, one hundred and five degrees. | Kit: step=5 · 📷 WIDE → cornerC · Board: ∠BCD = 180° − 75° = 105° (note: opp. ∠s cyclic quad) · Highlight cyc | checkpoint 4b |
| 5.7 | Tangent A T meets radius O A at ninety degrees, so angle T A B is ninety minus thirty, sixty degrees, matching A C B. Audit passed. | Kit: isolate='altseg', step=6 · 📷 WIDE → cornerA · Board: ∠TAB = 90° − 30° = 60° (note: tan ⊥ rad ✓) · Box · Highlight rim | checkpoint 5 + close hook |

## Chapter 6: Auxiliary lines — when the diagram is too empty (core idea 4, about 45 s)
The three auxiliary-line triggers that unlock under-drawn WAEC diagrams.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 6.1 | If no shape matches because lines are missing, add an auxiliary line. | New board: "Auxiliary Triggers" · 📷 WIDE · Kit: scene='solver', preset='lone-chord', marks=0, aux=0, isolate='none', step=0 | pose the problem |
| 6.2 | Trigger one. Centre O sits alone beside a chord: join radii O A and O B to unlock an isosceles triangle and central angle. | Kit: aux=1, marks=1 · Board: 1. Lone O → join OA, OB · Highlight aux | trigger 1 |
| 6.3 | Trigger two. Proving the alternate segment theorem: draw diameter A D from contact A to unlock two ninety-degree corners. | Kit: scene='solver', preset='tan-proof', aux=0 · Kit: aux=1, marks=1 (at 2.5 s) · Board: 2. Tan proof → diameter AD · Highlight aux | trigger 2 |
| 6.4 | Trigger three. Two circles cross at M and N, with centre O of one circle on the other: join radii O M and O N. | Kit: scene='intersecting', aux=0, step=0, symbolMode=0, trap=0 · Board: 3. 2 circles → join OM, ON · Highlight aux | trigger 3 |
| 6.5 | Watch what that single pair of radii unlocks across both circles. | Kit: aux=1 · 📷 KIT CLOSE-UP, drift .4 | visual bridge to Rider 1 |

## Chapter 7: Worked rider 1 — Intersecting circles and a + 2b = 180° (worked example & proof, about 75 s)
Lesson 07 WE4: numeric calculation ($64^\circ \to 116^\circ \to 58^\circ$) followed by the general WAEC proof ($a + 2b = 180^\circ$) and check.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 7.1 | Rider one. Two circles cross at M and N. Centre O of the right circle lies on the left circle, and angle M P N is sixty-four degrees. | New board: "Rider 1: Intersecting Circles" · 📷 WIDE · Kit: scene='intersecting', aux=0, step=0, symbolMode=0, trap=0 · Board: ∠MPN = 64°, find ∠MQN | givens |
| 7.2 | Join radii O M and O N. All four points M, P, N, O lie on the left circle, forming cyclic quad M P N O. | Kit: aux=1, step=1 · 📷 WIDE → circle1 · Board: join OM, ON (note: aux. radii) · Highlight aux | auxiliary step |
| 7.3 | Opposite angles of cyclic quad M P N O sum to one hundred and eighty, so angle M O N equals one hundred and eighty minus sixty-four, one hundred and sixteen degrees. | Kit: step=2 · Board: ∠MON = 180° − 64° = 116° (note: opp. ∠s cyclic quad) · Highlight cyc | step 2 |
| 7.4 | In the right circle centred at O, central angle M O N is twice angle M Q N, so M Q N is fifty-eight degrees. | Kit: step=3 · 📷 WIDE → circle2 · Board: ∠MQN = 116° ÷ 2 = 58° (note: centre = 2×rim) · Box · Highlight rim | answer |
| 7.5 | Now prove the general rule. Let angle M P N equal a and angle M Q N equal b. Then angle M O N equals two b. | New board: "Prove: a + 2b = 180°" · 📷 WIDE · Kit: scene='intersecting', aux=1, step=3, symbolMode=1, trap=0 · Board: let ∠MPN = a, ∠MQN = b · Board: ∠MON = 2b (note: centre = 2×rim) | algebraic proof step 1 |
| 7.6 | In cyclic quad M P N O, a plus angle M O N equals one hundred and eighty. Substituting two b gives a plus two b equals one hundred and eighty. Proved. | 📷 BOARD SHOT · Board: a + ∠MON = 180° (note: cyclic quad MPNO) · Board: a + 2b = 180° ✓ · Box · Highlight cyc | algebraic proof step 2 |
| 7.7 | Check with our numbers: sixty-four plus two times fifty-eight is sixty-four plus one hundred and sixteen, which equals one hundred and eighty. | 📷 WIDE · Kit: symbolMode=0, step=4 · Board: 64° + 2(58°) = 180° ✓ | numerical check |

## Chapter 8: Worked rider 2 — Reflex central angle and alternate segment (worked example, about 75 s)
Lesson 07 WE2: combining reflex central angle ($228^\circ \to 132^\circ \to 66^\circ$), isosceles radii ($24^\circ$), tangent $\perp$ radius, and alternate segment ($30^\circ$).

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 8.1 | Rider two. E F G H is a circle with centre O, and H sits on minor arc E G. | New board: "Rider 2: Reflex + Tangent" · 📷 WIDE · Kit: scene='solver', preset='reflex', marks=0, isolate='none', step=0 · Board: H on minor arc EG | setup |
| 8.2 | Tangent S G T prime touches at G. Reflex angle E O G is two hundred and twenty-eight degrees, and angle E G H is thirty-six degrees. | Board: reflex ∠EOG = 228° · Board: ∠EGH = 36° | givens |
| 8.3 | Around centre O, non-reflex angle E O G is three hundred and sixty minus two hundred and twenty-eight, one hundred and thirty-two degrees. | New board: "Rider 2: Centre & Radii" · Kit: step=1 · 📷 WIDE → centreO · Board: ∠EOG = 360° − 228° = 132° (note: ∠s at a point) · Highlight centre | step 1 |
| 8.4 | Angle E F G on the same arc is half of one hundred and thirty-two, giving sixty-six degrees. | 📷 WIDE · Kit: isolate='arrowhead', step=2 · Board: ∠EFG = 132° ÷ 2 = 66° (note: centre = 2×rim) · Highlight rim | step 2 |
| 8.5 | Mark O E equals O G. Base angle O E G is one hundred and eighty minus one hundred and thirty-two, divided by two, twenty-four degrees. | Kit: marks=1, isolate='iso', step=3 · Board: ∠OEG = (180° − 132°) ÷ 2 · Board: \phantom{∠OEG} = 24° (note: base ∠s isosceles) · Highlight mark | step 3 |
| 8.6 | Since O G T prime is ninety degrees, angle T prime G E is ninety minus twenty-four, sixty-six degrees. | New board: "Rider 2: Tangent Steps" · Kit: isolate='tanrad', step=4 · 📷 WIDE → tangentG · Board: ∠OGT' = 90° (note: tangent ⊥ radius) · Board: ∠T'GE = 90° − 24° = 66° · Highlight centre | step 4 |
| 8.7 | Subtract thirty-six degrees to get T prime G H equals thirty degrees. Across chord G H, alternate angle G E H is thirty degrees too. | New board: "Rider 2: Alt. Segment" · 📷 WIDE · Kit: isolate='altseg', step=5 · Board: ∠T'GH = 66° − 36° = 30° · Board: ∠GEH = 30° (note: alternate segment) · Box · Highlight rim | step 5 + answer |
| 8.8 | Check in triangle E H G: H is half of two hundred and twenty-eight, one hundred and fourteen. Plus thirty-six plus thirty equals one hundred and eighty. | Kit: isolate='none' · Board: ∠EHG = 228° ÷ 2 = 114° · Board: 114° + 36° + 30° = 180° ✓ · Highlight cyc | verification |

## Chapter 9: Worked rider 3 — Twin tangents and alternate segment (worked example, about 45 s)
Lesson 07 WE3: marking equal external tangents $PA = PB$ before sweeping across chord $AB$ into $\triangle ABC$.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 9.1 | Rider three. Tangents P A and P B touch circle A B C from P. Angle A P B is forty-eight degrees, and B A C is fifty-two degrees. | New board: "Rider 3: Twin Tangents" · 📷 WIDE · Kit: scene='solver', preset='twin', marks=0, isolate='none', step=0 · Board: ∠APB = 48°, ∠BAC = 52° | givens |
| 9.2 | Mark first: external tangents are equal, so P A equals P B and triangle P A B is isosceles. | Kit: marks=1, isolate='kite' · 📷 WIDE → vertexP · Board: PA = PB (note: equal tangents) · Highlight mark | mark equal tangents |
| 9.3 | Base angle P A B equals one hundred and eighty minus forty-eight, divided by two, sixty-six degrees. | Kit: step=1 · Board: ∠PAB = 132° ÷ 2 = 66° (note: base ∠s isosceles) · Highlight mark | step 1 |
| 9.4 | Across chord A B, point C sits in the alternate segment, so angle A C B equals sixty-six degrees. | 📷 WIDE · Kit: isolate='altseg', step=2 · Board: ∠ACB = 66° (note: alternate segment) · Highlight rim | step 2 |
| 9.5 | In triangle A B C, sixty-six plus fifty-two is one hundred and eighteen, leaving angle A B C equal to sixty-two degrees. | Kit: isolate='none', step=3 · Board: ∠ABC = 180° − 118° = 62° (note: triangle sum) · Box | step 3 + answer |

## Chapter 10: Common mistakes — Chief Examiner traps (about 50 s)
The five classic traps that cost marks in WAEC, NECO, and JAMB circle questions.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 10.1 | Here are five examiner traps that cost marks in W A E C, N E C O, and J A M B. | New board: "Common Mistakes" · 📷 WIDE · Kit: scene='solver', preset='otrap', marks=0, trap=1, isolate='trap', step=0 | introduce traps |
| 10.2 | Trap one. Treating a shape with a corner at centre O or crossing X as cyclic. Only four corners on the rim sum to one hundred and eighty. | 📷 WIDE → trapZone · Board: × OXAB cyclic · Board: ✓ 4 on rim = 180° · Highlight trap | trap 1a: O-vertex quad |
| 10.3 | On intersecting circles, M P N O is cyclic on the left circle, whereas M P Q N is not cyclic at all. | 📷 WIDE · Kit: scene='intersecting', aux=1, step=2, symbolMode=0, trap=1 · Board: ✓ MPNO cyclic · Board: × MPQN not cyclic · Highlight trap | trap 1b: crossing circles |
| 10.4 | Trap two. Halving the acute central angle when the rim point lies on the minor arc. Always use the reflex central angle. | New board: "More Exam Traps" · Kit panel off · 📷 BOARD SHOT · Board: minor-arc → use reflex O | trap 2: reflex central angle |
| 10.5 | Trap three. Picking the same-side corner in the alternate segment theorem instead of crossing the chord. | Board: × same side · ✓ cross the chord · Highlight rim | trap 3: wrong segment side |
| 10.6 | Trap four, bare numbers without reasons. Trap five, using inner chord E F instead of whole secant P F in P T squared equals P E times P F. | Board: × bare number · ✓ value + reason · Board: ✓ PF = PE + EF (note: whole secant) · Highlight trap | traps 4 & 5 |

## Chapter 11: Summary (about 30 s)
The entire diagnostic toolkit on one crisp board.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 11.1 | To sum up. On any crowded diagram, never guess. Run Mark, Match, Move. | New board: "Summary" · Kit panel off · Board: Mark → Match → Move | core routine |
| 11.2 | Mark equal radii, equal tangents, ninety-degree corners, and parallel arrows in ten seconds. | Board: 1. Mark: radii, tan, 90°, ∥ | step 1 summary |
| 11.3 | Match one isolated shape, adding auxiliary radii or a diameter whenever lines are missing. | Board: 2. Match 1 shape (+ aux) | step 2 + aux summary |
| 11.4 | Move one justified line at a time, with exact W A E C reasons beside each step. | Board: 3. Move: value + reason · Box | step 3 summary |

## Chapter 12: Your turn (pause-and-try & solution, about 80 s)
A fresh composite Mark–Match–Move problem ($\angle OAB = 27^\circ, \angle BCD = 107^\circ$) with a 15-second pause, full reasoned solution, and hand-off to Apply.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 12.1 | Your turn. A, B, C, D lie clockwise on a circle with centre O, and tangent A T meets A on the B side. | New board: "Your Turn" · 📷 WIDE · Kit circle-theorems: scene='solver', preset='yourturn', marks=0, isolate='none', step=0, trap=0 · Board: ∠OAB = 27°, ∠BCD = 107° | practice setup |
| 12.2 | Angle O A B is twenty-seven degrees and B C D is one hundred and seven degrees. Find A C B, T A B, and B A D with reasons. Pause and try now. | Board: Find ∠ACB, ∠TAB, ∠BAD · hold 15 s | pause-and-try |
| 12.3 | Solution. Mark O A equals O B, so angle O B A is twenty-seven degrees and angle A O B is one hundred and eighty minus fifty-four, one hundred and twenty-six degrees. | New board: "Solution" · Kit: marks=1, isolate='iso', step=1 · 📷 WIDE → centreO · Board: ∠AOB = 180° − 54° = 126° (note: isosceles + △ sum) · Highlight mark | worked step 1 |
| 12.4 | Match the arrowhead on arc A B. Angle A C B is half of one hundred and twenty-six, sixty-three degrees, by angle at centre equals two times angle at circumference. | 📷 WIDE · Kit: isolate='arrowhead', step=2 · Board: ∠ACB = 126° ÷ 2 = 63° (note: centre = 2×rim) · Highlight rim | worked step 2 |
| 12.5 | Tangent A T meets O A at ninety degrees, so angle T A B is ninety minus twenty-seven, sixty-three degrees, matching A C B by alternate segment. | Kit: isolate='tanrad', step=3 · 📷 WIDE → cornerA · Board: ∠TAB = 90° − 27° = 63° (note: tan ⊥ rad ✓) · Highlight centre | worked step 3 |
| 12.6 | Match cyclic quad A B C D. Angle B A D is one hundred and eighty minus one hundred and seven, seventy-three degrees, by opposite angles of a cyclic quadrilateral. | 📷 WIDE · Kit: isolate='cyclic', step=4 · Board: ∠BAD = 180° − 107° = 73° (note: opp. ∠s cyclic quad) · Box · Highlight cyc | worked step 4 + answer |
| 12.7 | Well done. Continue to Apply for the Bridge audit and the twelve-question quiz. | — | hand-off to Apply |

## Build checks and kit gaps

| Check | Computed | Expected |
| --- | --- | --- |
| Audit `∠AOB` | `180 - 2 * 30` | `120` |
| Audit `∠ACB` and `∠ADB` | `120 / 2` | `60` |
| Audit `∠DAC` | `180 - (90 + 45)` | `45` |
| Audit `∠DAB` | `45 + 30` | `75` |
| Audit `∠BCD` | `180 - 75` (and `60 + 45`) | `105` |
| Audit `∠TAB` | `90 - 30` (matches `∠ACB = 60°`) | `60` |
| Rider 1 (`WE4`) `∠MON` | `180 - 64` | `116` |
| Rider 1 (`WE4`) `∠MQN` | `116 / 2` | `58` |
| Rider 1 (`WE4`) `a + 2b = 180°` check | `64 + 2 * 58` | `180` |
| Rider 1 (`WE4`) algebraic identity | `same: [(180 - a) / 2, (180 - a) / 2]` (`a + 2b = 180` across `a ∈ [20, 140]`) | exact |
| Rider 2 (`WE2`) non-reflex `∠EOG` | `360 - 228` | `132` |
| Rider 2 (`WE2`) `∠EFG` | `132 / 2` | `66` |
| Rider 2 (`WE2`) `∠OEG` | `(180 - 132) / 2` | `24` |
| Rider 2 (`WE2`) `∠T'GE` | `90 - 24` | `66` |
| Rider 2 (`WE2`) `∠T'GH` and `∠GEH` | `66 - 36` | `30` |
| Rider 2 (`WE2`) `∠EHG` & triangle check | `228 / 2 = 114`; `114 + 36 + 30` | `114`, `180` |
| Rider 3 (`WE3`) `∠PAB` and `∠ACB` | `(180 - 48) / 2` | `66` |
| Rider 3 (`WE3`) `∠ABC` | `180 - (66 + 52)` | `62` |
| Your Turn `∠AOB` | `180 - 2 * 27` | `126` |
| Your Turn `∠ACB` | `126 / 2` | `63` |
| Your Turn `∠TAB` | `90 - 27` (matches `∠ACB = 63°`) | `63` |
| Your Turn `∠BAD` | `180 - 107` | `73` |

**KIT GAP → kit request `circle-theorems`, scenes `solver` and `intersecting`** (appended to `topics/ss2-math-circle-theorems/06-videos/kit-requests/circle-theorems.md` under *Needs from lesson 07*):
- `solver` renders single-circle composite diagrams (`audit`, `lone-chord`, `tan-proof`, `reflex`, `twin`, `otrap`, `yourturn`) with `marks`, `aux`, `isolate` (shape-isolator overlay dimming clutter to ~18% opacity), `trap`, and progressive `step` reveals.
- `intersecting` renders the overlapping two-circle configuration (`M, N` intersections, centre `O` of the right circle on the left circle, dashed `aux` radii `OM, ON`, numeric `64°, 116°, 58°` and symbolic `a, 2b, b` modes, and `MPQN` trap highlight).
- *Fallback if the kit cannot be built:* Run the video on the board alone, writing each theorem name and given step line by line; students can still follow the arithmetic and WAEC reasons, though they lose the shape-isolation fade and visual auxiliary-line snap that teach *how* to pick a theorem out of a crowded figure.
