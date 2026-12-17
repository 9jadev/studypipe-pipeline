# Direction Script: Lesson 05 — The Alternate Segment Theorem

## Overview
Resolves why the roof-truss angle across the Oke-Ado circular stage equals 64° while the same-side bracket sits at 116°, proves the Alternate Segment Theorem via a diameter, and solves WAEC/NECO tangent–chord riders; sits at the start of Phase 3 **Make Sense** (`#concepts`), right after the 2D Sweep Lab.

| Item | Decision |
| --- | --- |
| Running time | About 11 minutes, 7 chapters, 58 narration lines |
| Narrator | One teacher voice, Nigerian English |
| Level | SS2 Mathematics · WAEC / NECO / JAMB |
| Theme | Unit theme (default, follows the lesson; `meta.theme` left unset) |
| Kits used | `circle-theorems` (requested in `06-videos/kit-requests/circle-theorems.md`) + animated board |

**Colour roles:**

| Role | Meaning | Colour |
| --- | --- | --- |
| `tan` | Tangent–chord angle (`∠UMP`, `∠TRP`, `∠PBA`, `∠XAB`) | `gold` |
| `alt` | Alternate (opposite) segment angle (`∠MRP`, `∠PQR`, `∠ACB`) | `sky` |
| `same` | Same-side supplement / trap (`∠MSP`, `∠TMP`, `180° − θ`) | `red` |
| `aux` | Construction angles, 90° marks, equal radii/tangents & Z-angles | `green` |

**Accuracy notes:**
- Coordinate convention: `M = 270°`, `P = 38°`, `R = 174°`, `S = 334°` in standard $y$-up polar coordinates so all internal angles obey exact Euclidean geometry (`∠UMP = 64°`, `∠MRP = 64°`, `∠MSP = 116°`, `∠MPR = 48°`, `∠RMP = 68°`).
- Chapter 3 proves the theorem using general algebraic angle `x` (`90° − x`) rather than specific degrees, matching WAEC Paper 2 proof requirements.
- In Chapter 5 (`#ex3`, twin tangents + parallel chord), `∠APB = 56°` fixes `PA = PB`, `AC ∥ PB`, and `∠BAC = ∠ACB = 62°`, `∠ABC = 56°` exactly.
- Characters (Uncle Musa, Bola, Kemi) are named in narration only and not drawn by any kit.

---

## Chapter 1: The roof-truss mystery (hook & objectives, about 1 min 05 s)
Sets up Uncle Musa's roof-truss puzzle at the Oke-Ado circular stage, exposes Bola's same-side misconception, and states the lesson goals.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 1.1 | Welcome back to the Oke-Ado circular stage in Ibadan, radius ten metres. Uncle Musa needs the angle for a steel roof truss anchored across tie chord M P. | New board: "The Oke-Ado Roof Truss"<br>Kit circle-theorems [alt-segment]: pDeg=38, rDeg=174, sDeg=334, showR=1, showS=1, showO=1, showTangentWedge=acute, showAngles=given, sweep=none<br>Board: Stage radius r = 10 m | Hook (story setup) |
| 1.2 | The safety rail tangent T M U touches the rim at M, and meets chord M P at sixty-four degrees. That is angle U M P. | Kit circle-theorems: focus=angleUMP<br>Board: ∠UMP = 64° (note: tangent–chord)<br>Highlight tan<br>📷 WIDE → angleUMP | Hook (givens) |
| 1.3 | Bracket S sits on the near side of chord M P, right beside ray M U. Bracket R sits across the chord on the far side. | Kit circle-theorems: focus=null, shadeSeg=1<br>📷 WIDE | Hook (two segments) |
| 1.4 | Bola taps bracket S and says, this corner is right next to sixty-four degrees, so angle M S P must be sixty-four, and angle M R P is one hundred and sixteen. | Kit circle-theorems: bolaTrap=1, focus=angleMSP<br>Board: Bola: ∠MSP = 64° ? (note: same side?)<br>Highlight same<br>📷 WIDE → angleMSP | Hook (misconception) |
| 1.5 | Kemi stops him immediately. You have them backwards, Bola! Cross the chord first. Bracket R is sixty-four degrees, and bracket S is one hundred and sixteen. | Kit circle-theorems: bolaTrap=0, sweep=acute, focus=null<br>Board: Kemi: ∠MRP = 64°, ∠MSP = 116°<br>Highlight alt<br>📷 WIDE | Hook (reveal) |
| 1.6 | By the end of this video, you will spot the alternate segment every time, prove why the theorem works, and solve W A E C tangent-chord riders without guessing. | New board: "By the end of this video"<br>Kit panel off<br>Board: ☐ Spot the alternate segment<br>Board: ☐ Prove it using a diameter<br>Board: ☐ Solve WAEC tangent riders | Objectives |

---

## Chapter 2: Cross the chord (core idea, about 2 min 05 s)
Builds the Alternate Segment Theorem visually with the two-step finger check, acute and obtuse sweeps, and an extreme-tilt intuition check.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 2.1 | Let us see what Bola missed. Chord M P slices the circle into two separate regions, called segments, one on each side of the chord. | New board: "Crossing the chord"<br>Kit circle-theorems [alt-segment]: pDeg=38, rDeg=174, sDeg=334, showR=1, showS=0, showO=1, shadeSeg=1, showTangentWedge=acute, showAngles=given, sweep=none<br>Board: Chord MP splits the circle<br>📷 WIDE | Concept (chord boundary) |
| 2.2 | Angle U M P, sixty-four degrees, sits on the right side of chord M P, tucked against tangent ray M U. Its segment is the smaller minor segment on the right. | Kit circle-theorems: focus=angleUMP<br>Board: ∠UMP = 64° (minor side)<br>Highlight tan<br>📷 WIDE → angleUMP | Concept (tangent side) |
| 2.3 | Now watch the sixty-four degree wedge sweep straight across chord M P into the opposite, or alternate, segment. It lands exactly on angle M R P. | Kit circle-theorems: sweep=acute, focus=null<br>📷 KIT CLOSE-UP | Concept (sweep visual) |
| 2.4 | Even if point R slides anywhere along that major arc, angle M R P stays sixty-four degrees, because angles in the same segment are equal. | Kit circle-theorems: rDeg=132, sweep=none, showAngles=all<br>Board: ∠MRP = 64° (note: angle in alt. segment)<br>Highlight alt<br>📷 WIDE | Concept (arc invariance) |
| 2.5 | This is the Alternate Segment Theorem. The angle between a tangent and a chord equals the angle subtended by that chord in the opposite segment. | Board: ∠UMP = ∠MRP (note: angle in alt. segment)<br>Box thm1<br>Highlight tan, alt | Definition (WAEC rule) |
| 2.6 | So here is the two-step finger check. Put your finger inside the tangent-chord angle, then step straight across the chord to the circumference corner on the other side. | New board: "The finger check"<br>Board: 1. Finger on tangent–chord ∠<br>Board: 2. Cross chord to opposite ∠ | Strategy (finger check) |
| 2.7 | Now what about bracket S on the same side as ray M U? Points M, R, P, S form a cyclic quadrilateral, so opposite angles add to one hundred and eighty. | New board: "Same side vs obtuse sweep"<br>Kit circle-theorems: rDeg=174, showS=1, showR=1, showAngles=all, focus=angleMSP<br>Board: ∠MSP = 180° − 64° = 116° (note: opp. ∠s cyclic quad)<br>Highlight same<br>📷 WIDE → angleMSP | Concept (same-side trap) |
| 2.8 | Look at the obtuse tangent angle on the left, angle T M P. On straight line T M U, it also equals one hundred and eighty minus sixty-four, one hundred and sixteen. | Kit circle-theorems: showTangentWedge=obtuse, focus=angleTMP<br>Board: ∠TMP = 180° − 64° = 116° (note: straight line TMU)<br>Highlight same<br>📷 WIDE → angleTMP | Concept (obtuse tangent) |
| 2.9 | Sweep obtuse angle T M P across chord M P into its opposite segment on the right. It lands squarely on angle M S P, one hundred and sixteen degrees. | Kit circle-theorems: sweep=obtuse, focus=null<br>📷 KIT CLOSE-UP | Concept (obtuse sweep) |
| 2.10 | Try an extreme tilt to be certain. Squeeze chord M P down to fifteen degrees. Opposite angle M R P shrinks to fifteen, while same-side angle M S P opens wide to one hundred and sixty-five. | Kit circle-theorems: pDeg=300, showTangentWedge=acute, sweep=none, showAngles=all<br>Board: ∠UMP = 15° ⇒ ∠MRP = 15°<br>Board: ∠MSP = 180° − 15° = 165°<br>📷 WIDE | Concept (intuition check) |

---

## Chapter 3: Proving the theorem (formal WAEC proof, about 2 min 00 s)
Proves the Alternate Segment Theorem step by step using a diameter from the point of contact and general variable `x`, then extends to the obtuse case.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 3.1 | In W A E C Paper Two, examples with numbers never count as a proof. Let us prove the Alternate Segment Theorem using general angles. | New board: "Proof: Alternate Segment"<br>Kit circle-theorems [alt-segment]: pDeg=38, rDeg=174, showR=1, showS=0, showO=1, shadeSeg=0, showTangentWedge=acute, symbolMode=1, proofStep=0<br>Board: To prove: ∠UMP = ∠MRP<br>📷 WIDE | Proof (Given & To Prove) |
| 3.2 | First, the construction. Draw diameter M D straight through centre O, and join point D to P to form triangle M P D. | Kit circle-theorems: proofStep=1<br>Board: Constr: diameter MD, join DP (note: through centre O)<br>📷 WIDE | Proof (Construction) |
| 3.3 | Since tangent T M U meets diameter M D at ninety degrees, let angle D M P be x. Then angle U M P equals ninety degrees minus x. | Kit circle-theorems: proofStep=2, focus=angleUMD<br>Board: ∠UMD = 90° (note: tangent ⊥ radius)<br>Board: ∠UMP = 90° − x (note: let ∠DMP = x)<br>Highlight tan, aux<br>📷 WIDE → angleUMD | Proof step 1 |
| 3.4 | Now look at triangle M P D. Because M D is a diameter, angle M P D in the semicircle equals ninety degrees. | New board: "Proof: Inside triangle MPD"<br>Kit circle-theorems: proofStep=3, focus=angleMPD<br>Board: ∠MPD = 90° (note: angle in semicircle)<br>Highlight aux<br>📷 WIDE → angleMPD | Proof step 2 |
| 3.5 | Angles in triangle M P D add up to one hundred and eighty degrees. With one right angle and x, angle M D P is also ninety minus x. | Kit circle-theorems: focus=angleMDP<br>Board: ∠MDP = 90° − x (note: angle sum of △MPD)<br>Highlight tan, aux<br>📷 WIDE → angleMDP | Proof step 3 |
| 3.6 | Compare those two lines. Both angle U M P and angle M D P equal ninety degrees minus x. | Kit circle-theorems: focus=null<br>Board: ⇒ ∠UMP = ∠MDP<br>📷 WIDE | Proof step 4 |
| 3.7 | Finally, look at points D and R. Both sit on the same major arc facing chord M P, so angles in the same segment are equal. | Kit circle-theorems: proofStep=4<br>📷 KIT CLOSE-UP, slow drift | Proof step 5 (visual slide) |
| 3.8 | Angle M R P equals angle M D P. Therefore angle U M P equals angle M R P. That completes the acute proof. | New board: "Proof concluded"<br>Board: ∠MRP = ∠MDP (note: angles same segment)<br>Board: ∴ ∠UMP = ∠MRP (note: proved)<br>Box prf2<br>Highlight tan, alt<br>📷 WIDE | Proof conclusion |
| 3.9 | And for obtuse angle T M P, subtract from one hundred and eighty degrees. Using cyclic quadrilateral M R P S, it equals angle M S P. | Kit circle-theorems: showS=1, showTangentWedge=obtuse, proofStep=0<br>Board: ∠TMP = 180° − ∠UMP<br>Board: = 180° − ∠MRP = ∠MSP ✓ (note: opp. ∠s cyclic quad) | Proof (obtuse extension) |

---

## Chapter 4: Solving the Oke-Ado roof truss (Worked Example 1, about 1 min 15 s)
Applies the theorem plus triangle angle sum and straight-line supplementary angles to resolve Uncle Musa's stage truss problem (`02-lesson.md` Worked Example 1).

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 4.1 | Now let us solve Uncle Musa's full Oke-Ado truss problem. Tangent T M U meets chord M P at sixty-four degrees, and R sits across the chord with angle M P R forty-eight degrees. | New board: "Example 1: Oke-Ado roof truss"<br>Kit circle-theorems [alt-segment]: pDeg=38, rDeg=174, sDeg=334, showR=1, showS=1, showO=0, shadeSeg=1, showTangentWedge=both, symbolMode=0, proofStep=0, showAngles=given, sweep=none<br>Board: ∠UMP = 64°, ∠MPR = 48°<br>📷 WIDE | Worked Example 1 (givens) |
| 4.2 | We need three angles: M R P, R M P, and the obtuse outside angle T M P. Step one. Cross chord M P. | — | Worked Example 1 (plan) |
| 4.3 | Point R lies in the alternate segment to angle U M P. So angle M R P equals sixty-four degrees. Bola's guess is corrected. | Kit circle-theorems: sweep=acute, showAngles=all<br>Board: ∠MRP = 64° (note: angle in alt. segment)<br>Highlight tan, alt<br>📷 WIDE | Worked Example 1 (step 1) |
| 4.4 | Step two. Look inside triangle M R P. Sixty-four plus forty-eight equals one hundred and twelve. Subtract from one hundred and eighty to get angle R M P. | 📷 BOARD SHOT<br>Board: ∠RMP = 180° − (64° + 48°) (note: angle sum of △MRP)<br>Board (at 3.5 s): = 180° − 112° = 68° | Worked Example 1 (step 2) |
| 4.5 | Step three. On straight line T M U, obtuse angle T M P equals one hundred and eighty minus sixty-four, one hundred and sixteen degrees. | New board: "Example 1 · Check & answer"<br>Board: ∠TMP = 180° − 64° = 116° (note: angles on straight line)<br>Highlight same | Worked Example 1 (step 3) |
| 4.6 | Let us check on the stage plan. Triangle M R P adds to one hundred and eighty, and bracket S on the near arc reads one hundred and sixteen. | Kit circle-theorems: focus=angleMSP<br>Board: Check: 64 + 48 + 68 = 180° ✓<br>Board: Ans: 64°, 68°, 116°<br>Box ex1<br>📷 WIDE → angleMSP | Worked Example 1 (check & box) |

---

## Chapter 5: Twin tangents and a parallel chord (Worked Example 2, about 1 min 35 s)
Combines equal tangents from an external point, alternate interior parallel angles, and the Alternate Segment Theorem (`02-lesson.md` Worked Example 3).

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 5.1 | Here is a favourite W A E C proof rider. Tangents P A and P B from external point P touch a circle at A and B, making fifty-six degrees. | New board: "Example 2: Twin tangents"<br>Kit circle-theorems [twin-tangent-parallel]: apbDeg=56, step=0, equalTangents=0, parallelArrows=0, showAngles=given<br>Board: ∠APB = 56°, AC ∥ PB<br>📷 WIDE | Worked Example 2 (setup) |
| 5.2 | Chord A C is drawn parallel to tangent P B. Calculate angle B A C, and prove that triangle A B C is isosceles. | Kit circle-theorems: parallelArrows=1<br>Board: Prove △ABC is isosceles | Worked Example 2 (targets) |
| 5.3 | Step one. Tangents from an external point are equal, so P A equals P B. That makes triangle P A B isosceles with equal base angles at A and B. | Kit circle-theorems: equalTangents=1, step=1, focus=triPAB<br>Board: PA = PB (note: equal tangents)<br>Highlight aux<br>📷 WIDE → triPAB | Worked Example 2 (step 1) |
| 5.4 | Subtract fifty-six from one hundred and eighty to get one hundred and twenty-four. Divide by two. Angle P B A and angle P A B both equal sixty-two degrees. | 📷 BOARD SHOT<br>Board: ∠PBA = (180° − 56°) ÷ 2 (note: base ∠s isos. △)<br>Board (at 3.5 s): = 124° ÷ 2 = 62°<br>Highlight tan | Worked Example 2 (step 2) |
| 5.5 | Step two. Since chord A C is parallel to P B, look at the Z shape along A B. Angle B A C equals angle P B A, sixty-two degrees. | New board: "Finishing Example 2"<br>Kit circle-theorems: step=2, focus=zAngle<br>Board: ∠BAC = 62° (note: alt. interior ∠s)<br>Highlight aux<br>📷 WIDE → zAngle | Worked Example 2 (step 3) |
| 5.6 | Step three. Now use the alternate segment theorem across chord A B. Corner C sits on the opposite side from tangent ray B P, so angle A C B also equals sixty-two. | Kit circle-theorems: step=3, focus=angleACB<br>Board: ∠ACB = ∠PBA = 62° (note: angle in alt. segment)<br>Highlight alt<br>📷 WIDE → angleACB | Worked Example 2 (step 4) |
| 5.7 | Step four. In triangle A B C, sixty-two plus sixty-two is one hundred and twenty-four. Subtract from one hundred and eighty, and angle A B C is fifty-six degrees. | Board: ∠ABC = 180° − (62° + 62°) (note: angle sum of △ABC)<br>Board (at 3.5 s): = 180° − 124° = 56°<br>📷 WIDE | Worked Example 2 (step 5) |
| 5.8 | Because angle B A C equals angle A C B at sixty-two degrees, sides B C and B A are equal. Triangle A B C is isosceles. Proved. | Kit circle-theorems: step=4, focus=null<br>Board: ∠BAC = ∠ACB ⇒ △ABC isos. ✓<br>Box ex2<br>📷 WIDE | Worked Example 2 (proved & box) |

---

## Chapter 6: Centre, radii and alternate segment (Worked Example 3, about 1 min 10 s)
Chains equal radii, tangent perpendicular to radius, and the Alternate Segment Theorem, then verifies with Theorem 1 (`02-lesson.md` Worked Example 4).

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 6.1 | One more classic exam combination: a circle with a marked centre O. Tangent S R T touches at R, chord P R meets radius O P at angle O P R equals twenty-three degrees. | New board: "Example 3: Centre + tangent"<br>Kit circle-theorems [centre-tangent]: oprDeg=23, step=0, showAngles=given<br>Board: Centre O, tangent SRT at R<br>Board: ∠OPR = 23°<br>📷 WIDE | Worked Example 3 (setup) |
| 6.2 | Remember the first rule of any diagram with centre O: mark equal radii immediately. O P equals O R, so triangle O P R is isosceles. | Kit circle-theorems: step=1, focus=radii<br>Board: OP = OR ⇒ ∠ORP = 23° (note: equal radii)<br>Highlight aux<br>📷 WIDE → radii | Worked Example 3 (step 1) |
| 6.3 | Next, radius O R meets tangent R T at ninety degrees. Subtract twenty-three from ninety. Tangent-chord angle T R P equals sixty-seven degrees. | Kit circle-theorems: step=2, focus=angleORT<br>Board: ∠TRP = 90° − 23° = 67° (note: tangent ⊥ radius)<br>Highlight tan<br>📷 WIDE → angleORT | Worked Example 3 (step 2) |
| 6.4 | Now cross chord P R into the opposite major arc to point Q. By the alternate segment theorem, angle P Q R also equals sixty-seven degrees. | Kit circle-theorems: step=3, focus=anglePQR<br>Board: ∠PQR = 67° (note: angle in alt. segment)<br>Highlight alt<br>📷 WIDE → anglePQR | Worked Example 3 (step 3) |
| 6.5 | Here is a quick check using Theorem One. Twenty-three plus twenty-three is forty-six, so central angle P O R equals one hundred and eighty minus forty-six, one hundred and thirty-four. | New board: "Example 3 · Check"<br>Kit circle-theorems: step=4, focus=null<br>📷 BOARD SHOT<br>Board: ∠POR = 180° − 46° = 134° (note: check via centre) | Worked Example 3 (check) |
| 6.6 | Half of one hundred and thirty-four is sixty-seven degrees. Both methods agree cleanly. | Board: ∠PQR = 134° ÷ 2 = 67° ✓<br>Box ex3<br>📷 WIDE | Worked Example 3 (confirm & box) |

---

## Chapter 7: Common mistakes, summary and your turn (about 2 min 30 s)
Addresses four mark-losing WAEC/NECO mistakes, summarises the core laws, and ends with a 15-second pause-and-try rider and full solution.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 7.1 | Before you try one yourself, watch out for four mistakes that cost marks in W A E C and N E C O. | New board: "Common mistakes"<br>Kit circle-theorems [alt-segment]: pDeg=38, rDeg=174, sDeg=334, showR=1, showS=1, showO=0, shadeSeg=1, showTangentWedge=acute, showAngles=given, bolaTrap=1, secantTrap=0, vertexMap=TMUPRS<br>📷 WIDE | Mistakes intro |
| 7.2 | One. Equating the tangent angle to the same-side corner, like choosing one hundred and sixteen instead of sixty-four. Always put your finger on the angle and cross the chord. | Kit circle-theorems: focus=angleMSP<br>Board: 1. ✗ Same side · ✓ Cross chord<br>Highlight same, alt<br>📷 WIDE → angleMSP | Mistake 1 (same-side trap) |
| 7.3 | Two. Using the theorem when the line is a secant, cutting twice through the circle. Because a secant is not perpendicular to the radius, the ninety-degree proof breaks down. | Kit circle-theorems: bolaTrap=0, secantTrap=1, focus=angleUMP<br>Board: 2. ✗ Secant cuts twice (≠ 90°)<br>Highlight same<br>📷 WIDE → angleUMP | Mistake 2 (secant trap) |
| 7.4 | Three. Writing only the final number without the bracketed reason. Always write angle in alternate segment beside your step, and finish the third triangle angle when asked. | Kit panel off<br>Board: 3. Write reason (alt. segment) (note: include brackets)<br>Board: 4. Finish all triangle angles<br>📷 WIDE | Mistakes 3 & 4 (reasons & completion) |
| 7.5 | Let us summarise the lesson. One. Tangent-chord angle equals the angle subtended by that chord in the opposite segment, written angle in alternate segment. | New board: "Summary"<br>Board: 1. ∠UMP = ∠MRP (alt. segment)<br>Highlight tan, alt | Summary 1 |
| 7.6 | Two. The same-side angle is its supplement, one hundred and eighty degrees minus the alternate angle, and matches the obtuse tangent angle. | Board: 2. Same side = 180° − θ<br>Highlight same | Summary 2 |
| 7.7 | Three. Proving it takes three steps: tangent perpendicular to diameter, angle in a semicircle, and angles in the same segment. | Board: 3. Proof: 90° + 90° + same seg. | Summary 3 |
| 7.8 | Four. Watch for classic partners: equal radii and equal tangents form isosceles triangles, and parallel chords bring alternate interior Z-angles. | Board: 4. Pair with radii, tangents, ∥<br>Highlight aux | Summary 4 |
| 7.9 | Now it is your turn. Tangent X A Y touches circle A B C at A. Chord A B makes angle X A B equals fifty-two degrees, with C opposite, and angle A B C is seventy-one degrees. | New board: "Your turn"<br>Kit circle-theorems [alt-segment]: pDeg=166, rDeg=52, showR=1, showS=0, showO=0, shadeSeg=1, showTangentWedge=acute, symbolMode=0, proofStep=0, secantTrap=0, vertexMap=XAYBC, showAngles=given, sweep=none<br>Board: ∠XAB = 52°, ∠ABC = 71°<br>📷 WIDE | Your turn (setup) |
| 7.10 | Calculate angle A C B and angle B A C, giving reasons. Pause the video and try it. | Board: Find ∠ACB and ∠BAC (reasons)<br>Pause-and-try countdown 15 s | Your turn (pause & try) |
| 7.11 | Here is the solution. Point C sits across chord A B in the opposite segment, so angle A C B equals fifty-two degrees. | New board: "Your turn · Solution"<br>Kit circle-theorems: sweep=acute, showAngles=all, focus=angleMRP<br>Board: ∠ACB = 52° (note: angle in alt. segment)<br>Highlight tan, alt<br>📷 WIDE → angleMRP | Your turn (step 1) |
| 7.12 | Now inside triangle A B C, add fifty-two and seventy-one to get one hundred and twenty-three. Subtract from one hundred and eighty. Angle B A C is fifty-seven degrees. | Kit circle-theorems: focus=null<br>Board: ∠BAC = 180° − (52° + 71°) (note: angle sum of △ABC)<br>Board (at 3.5 s): = 180° − 123° = 57°<br>Board (at 7 s): Check: 52 + 71 + 57 = 180° ✓<br>Box yt3<br>📷 WIDE | Your turn (step 2 & check) |
| 7.13 | Well done if you got both angles. Continue to the Apply phase to practise the worked examples, the Bridge challenge, and the quiz. | Kit panel off<br>📷 WIDE | End card (`#apply`) |

---

## Build checks and kit gaps

### Build checks (every number shown or spoken)

| Check | Expression | Expected | Where used |
| --- | --- | --- | --- |
| Stage radius (context) | `10` | `10` | Ch 1 (`1.1`) |
| Oke-Ado central arc `MP` | `(38 - 270 + 360) % 360` | `128` | Ch 1–4 (`pDeg = 38°`) |
| Oke-Ado acute tangent–chord | `128 / 2` | `64` | Ch 1, 2, 4 (`∠UMP = ∠MRP = 64°`) |
| Oke-Ado same-side / obtuse angle | `180 - 64` | `116` | Ch 1, 2, 4 (`∠MSP = ∠TMP = 116°`) |
| Extreme tilt chord | `(300 - 270) / 2` | `15` | Ch 2 (`2.10`: `∠UMP = ∠MRP = 15°`) |
| Extreme tilt same-side | `180 - 15` | `165` | Ch 2 (`2.10`: `∠MSP = 165°`) |
| Formal proof right angles | `90`, `180` | `90`, `180` | Ch 3 (`3.3–3.5`, `3.9`) |
| Formal proof identity | `90 - x` equals `180 - 90 - x` | `true` (all `x`) | Ch 3 (`3.3–3.6`) |
| Ex 1 partial sum in `△MRP` | `64 + 48` | `112` | Ch 4 (`4.4`) |
| Ex 1 third angle `∠RMP` | `180 - (64 + 48)` | `68` | Ch 4 (`4.4`) |
| Ex 1 triangle sum check | `64 + 48 + 68` | `180` | Ch 4 (`4.6`) |
| Ex 2 remaining base sum | `180 - 56` | `124` | Ch 5 (`5.4`) |
| Ex 2 isosceles base angle `∠PBA` | `(180 - 56) / 2` | `62` | Ch 5 (`5.4–5.6`: `∠PBA = ∠BAC = ∠ACB = 62°`) |
| Ex 2 equal-angles sum | `62 + 62` | `124` | Ch 5 (`5.7`) |
| Ex 2 vertex angle `∠ABC` | `180 - (62 + 62)` | `56` | Ch 5 (`5.7`) |
| Ex 2 triangle sum check | `62 + 62 + 56` | `180` | Ch 5 (`5.8`) |
| Ex 3 tangent–chord `∠TRP` | `90 - 23` | `67` | Ch 6 (`6.3–6.4`: `∠TRP = ∠PQR = 67°`) |
| Ex 3 base angles sum | `23 + 23` | `46` | Ch 6 (`6.5`) |
| Ex 3 central angle check `∠POR` | `180 - (23 + 23)` | `134` | Ch 6 (`6.5`) |
| Ex 3 Theorem 1 half-check | `134 / 2` | `67` | Ch 6 (`6.6`) |
| Your Turn alternate angle `∠ACB` | `(270 - 166) / 2` | `52` | Ch 7 (`7.9–7.11`) |
| Your Turn partial triangle sum | `52 + 71` | `123` | Ch 7 (`7.12`) |
| Your Turn third angle `∠BAC` | `180 - (52 + 71)` | `57` | Ch 7 (`7.12`) |
| Your Turn triangle sum check | `52 + 71 + 57` | `180` | Ch 7 (`7.12`) |

### Spoken acronyms (`meta.captionFixes` for plan)
- `'W A E C': 'WAEC'`
- `'N E C O': 'NECO'`
- `'T M U': 'TMU'`, `'U M P': 'UMP'`, `'M R P': 'MRP'`, `'M S P': 'MSP'`, `'T M P': 'TMP'`, `'R M P': 'RMP'`, `'M P R': 'MPR'`, `'M P D': 'MPD'`, `'U M D': 'UMD'`, `'D M P': 'DMP'`, `'M D P': 'MDP'`, `'M P': 'MP'`, `'M D': 'MD'`, `'D P': 'DP'`, `'M U': 'MU'`
- `'P A': 'PA'`, `'P B': 'PB'`, `'A P B': 'APB'`, `'A C': 'AC'`, `'A B': 'AB'`, `'B C': 'BC'`, `'B A': 'BA'`, `'P A B': 'PAB'`, `'P B A': 'PBA'`, `'B A C': 'BAC'`, `'A C B': 'ACB'`, `'A B C': 'ABC'`
- `'S R T': 'SRT'`, `'P R': 'PR'`, `'O P': 'OP'`, `'O R': 'OR'`, `'R T': 'RT'`, `'O P R': 'OPR'`, `'O R P': 'ORP'`, `'T R P': 'TRP'`, `'P Q R': 'PQR'`, `'P O R': 'POR'`
- `'X A Y': 'XAY'`, `'X A B': 'XAB'`

### Kit gap / request

```
KIT GAP: circle-theorems (2D circle-geometry explainer kit)
Request file: topics/ss2-math-circle-theorems/06-videos/kit-requests/circle-theorems.md
Needed for: Lesson 05 Chapters 1–7 (alt-segment, twin-tangent-parallel, centre-tangent)
Fallback if unbuilt: none — a 2D circle-theorem visual with sweeping wedges,
  shaded opposite vs same-side segments, diameter construction, and parallel-chord
  Z-angles is essential for teaching the Alternate Segment Theorem; wait for the
  video-kit-engineer to build kits/video/circle-theorems/ before writing lesson-05.plan.cjs.
```
