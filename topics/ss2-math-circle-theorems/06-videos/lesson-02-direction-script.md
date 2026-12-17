# Direction Script: Lesson 02 — Angle at the Centre, Same Segment & Semicircle

## Overview
Resolves why every back-row seat along the Oke-Ado circular stage sees an identical 54° stage view, proves Theorem 1 formally across inside, outside, and reflex cases, derives the same-segment and 90° semicircle corollaries, and solves the lesson's four worked examples plus a fresh practice problem. Sits at the start of Phase 3 **Make Sense** (`#concepts`), right after the 2D Angle-Ratio Lab.

| Item | Decision |
| --- | --- |
| Running time | About 12 minutes (1 686 words at ~2.4 words/s + 15 s hold), 10 chapters, 55 narration lines |
| Narrator | One teacher voice, Nigerian English |
| Level | SS2 Mathematics · WAEC / NECO / JAMB |
| Theme | Unit theme (default, follows `exam-classic`; `meta.theme` left unset) |
| Kits used | `circle-theorems` (requested in `06-videos/kit-requests/circle-theorems.md`) in scenes `centre`, `proof1`, `bowtie` + animated board |
| Camera | Wide by default; `WIDE → focus` on kit regions (`centreO`, `rimTop`, `rimBottom`, `crossX`); `KIT CLOSE-UP` for pure visual reveals; `BOARD SHOT` for multi-step calculations |
| End card | `meta.next: '#apply'`, `nextLabel: 'Continue to Apply →'` |

**Colour roles:**

| Role | Meaning | Colour |
| --- | --- | --- |
| `centre` | Central angle (`∠AOB`, `∠MON`, `∠POQ`, `2(x + y)`, reflex angle) | `gold` |
| `rim` | Circumference angle (`∠ACB`, `∠ADB`, `∠MKN`, `∠PRS`) | `sky` |
| `x` | First base angle & exterior part (`x`, `2x`, `∠OMN`, `∠QPR`) | `green` |
| `y` | Second base angle & exterior part (`y`, `2y`, `∠PXQ`, `∠BAD`) | `purple` |
| `semi` | Semicircle `90°` angle & diameter (`∠PRQ = 90°`, `∠ACB = 90°`) | `orange` |
| `trap` | Misconception or common exam error (`35° ?`, minor-arc trap) | `red` |

**Accuracy notes:**
- Coordinate convention: standard $y$-up polar angles (`x = cx + R cos φ`, `y = cy - R sin φ`), matching `02-lesson.md` Lesson 02 `#expected`: Oke-Ado stage `A = 216°`, `B = 324°` (`∠AOB = 108°`), major-arc seat `C = 90°` (`∠ACB = 54°`), flank `C = 20°` (`O` outside, `∠ACB = 54°`), minor-arc apron `E = 270°` (reflex `∠AOB = 252°`, `∠AEB = 126°`), bow-tie `C = 140°, D = 50°` (`54° = 54°`), diameter `P = 180°, Q = 0°` (`180° → 90°`).
- Chapter 2 uses an asymmetric arrowhead (`A = 216°, B = 324°, C = 118°`) in `symbolMode: 1` so `x` (`41°`) and `y` (`13°`) visibly differ and students never assume `x = y`.
- Chapter 3 uses `caseMode: 'outside'` (`C = 20°`) with exact integer angles (`x = 8°, y = 62°, 2x = 16°, 2y = 124°`, difference `108° = 2 × 54°`), then switches to `caseMode: 'reflex'` (`C = 256°`) symbolically (`2x + 2y = reflex ∠AOB`).
- Worked Examples 1–4 match `02-lesson.md` Lesson 02 § 4A numbers identically: WE1 (`132° → 66°, 228° → 114°`), WE2 (`28° → 124° → 62°`), WE3 (`34°, 106° → 34°, 74°, 72°, 72°`), WE4 (`37°, 58° → 53°, 32°`).
- Your Turn uses fresh numbers (`∠OPQ = 21°`, `R` major, `S` minor → `∠POQ = 138°`, `∠PRQ = 69°`, reflex `222°`, `∠PSQ = 111°`) that do not collide with any Lesson 02 MCQ, Exit Ticket, or Part B item in `03-questions.md`.
- Characters (Uncle Musa, Bola, Kemi) are named in narration only and not drawn by any kit. `captionFixes` in the plan will map spaced acronyms and vertex strings (`W A E C` → `WAEC`, `N E C O` → `NECO`, `A O B` → `AOB`, etc.) cleanly for captions.

---

## Chapter 1: The Oke-Ado back-row puzzle (hook & objectives, about 55 s)
Sets up Uncle Musa's circular stage puzzle, puts Bola's shrinking-angle claim on the table, teases the front apron and diameter rig, and states the objectives.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 1.1 | Welcome back to the Oke-Ado circular stage in Ibadan, radius ten metres. Front speakers A and B make angle A O B equal one hundred and eight degrees at peg O, giving centre seat C fifty-four degrees. | New board: "The Oke-Ado stage puzzle"<br>Kit circle-theorems [centre]: ptSet=OABCD, aDeg=216, bDeg=324, cDeg=90, showO=1, showC=1, showD=0, radii=1, chordAB=0, chordsC=1, arcMark=minor, angleO=1, reflex=0, angleC=1, stageTag=1, readout=1, showAngles=all<br>Board: Stage radius r = 10 m<br>Board: ∠AOB = 108°, ∠ACB = 54° | Hook (story setup) |
| 1.2 | Bola looks at a side seat near the flank and insists it must squeeze down to about thirty-five degrees. Kemi disagrees, saying the angle never shrinks at all. | Kit circle-theorems: bolaClaim=1<br>Board: Bola: side seat → 35° ?<br>Highlight trap | Hook (misconception) |
| 1.3 | Uncle Musa also asks what angle a front apron seat sees between A and B, and what angle a spotlight camera sees facing a straight diameter P Q. | Kit circle-theorems: bolaClaim=0<br>Board: Apron seat? Diameter PQ? | Hook (open questions) |
| 1.4 | By the end of this video, you will prove Theorem one across all three cases, use the same-segment and semicircle shortcuts, and write full W A E C solutions with reasons. | New board: "By the end of this video"<br>Kit panel off<br>Board: ☐ Prove Theorem 1 (3 cases)<br>Board: ☐ Same segment & 90° semicircle<br>Board: ☐ Solve WAEC riders + reasons | Objectives |

---

## Chapter 2: Proving the angle-at-the-centre law (core idea, about 1 min 35 s)
States Theorem 1 in WAEC wording and builds the formal four-part proof (`Given / To Prove / Construction / Proof`) for the standard arrowhead case (`O` inside).

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 2.1 | Theorem one states that the angle an arc subtends at the centre is twice the angle it subtends at any point on the remaining circumference. | New board: "Theorem 1: Angle at centre"<br>Kit circle-theorems [proof1]: caseMode=inside, step=0, symbolMode=1, labels=1<br>Board: ∠AOB = 2 × ∠ACB (note: same arc AB)<br>Highlight centre, rim | Formal statement |
| 2.2 | Now for the formal W A E C proof. First, our construction: join C to O and extend ray C O D straight across to the circumference. | Kit circle-theorems: step=1<br>Board: Draw ray COD through O (note: construction) | Construction |
| 2.3 | Look at triangle O A C on the left. Since O A and O C are both radii, the triangle is isosceles, so both base angles equal x. | Kit circle-theorems: step=2<br>Board: OA = OC ⇒ ∠OAC = ∠OCA = x (note: equal radii)<br>Highlight x | Proof step 1 (isosceles) |
| 2.4 | Look closely at centre O. Angle A O D is an exterior angle of triangle O A C, so it equals the sum of the two opposite angles: x plus x, which is two x. | Kit circle-theorems: focus=centreO<br>Board: ∠AOD = x + x = 2x (note: ext. ∠ of △)<br>Highlight x<br>📷 WIDE → centreO | Proof step 2 (exterior ∠) |
| 2.5 | By the exact same reasoning on the right, O B equals O C, giving base angles y and y, so exterior angle B O D equals two y. | New board: "Completing the proof"<br>Kit circle-theorems: step=3, focus=null<br>Board: OB = OC ⇒ ∠OBC = ∠OCB = y<br>Board: ∠BOD = y + y = 2y (note: ext. ∠ of △)<br>Highlight y<br>📷 WIDE | Proof step 3 (right side) |
| 2.6 | Add both parts at O. Angle A O B equals two x plus two y. Factorise out two to get two times x plus y, which is twice angle A C B. Proved! | Kit circle-theorems: step=4<br>Board: ∠AOB = 2x + 2y = 2(x + y)<br>Board: = 2∠ACB (note: proved)<br>Box pf6<br>Highlight centre, rim | Proof step 4 (conclude) |

---

## Chapter 3: Outside the triangle and on the minor arc (core cases, about 1 min 25 s)
Shows why Theorem 1 still holds when `O` sits outside `△ACB` (subtracting `2y − 2x`) and when `C` moves onto the minor arc (using the reflex central angle).

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 3.1 | What if C slides far to the side so centre O falls outside triangle A C B? Does the two-to-one rule still work? Let us test with real numbers. | New board: "Case 2: O outside △ACB"<br>Kit circle-theorems [proof1]: caseMode=outside, step=1, symbolMode=0, labels=1<br>Board: Let ∠OCA = 8°, ∠OCB = 62° | Case 2 setup |
| 3.2 | Here, ray C O D sits outside triangle A C B. Angle O C A is eight degrees and angle O C B is sixty-two degrees, so angle A C B is sixty-two minus eight, fifty-four degrees. | Kit circle-theorems: step=3<br>Board: ∠ACB = 62° − 8° = 54°<br>Highlight x, y, rim | Case 2 circumference ∠ |
| 3.3 | Look at centre O. The two exterior angles are sixteen degrees and one hundred and twenty-four degrees. Subtract them: one hundred and twenty-four minus sixteen is one hundred and eight degrees. Still twice fifty-four! | Kit circle-theorems: step=4, focus=centreO<br>Board: ∠AOB = 124° − 16° = 108°<br>Board: 108° = 2 × 54° ✓ (note: 2y − 2x)<br>Highlight centre<br>📷 WIDE → centreO | Case 2 subtraction check |
| 3.4 | Now watch Case three, when C moves onto the minor arc between A and B. Adding two x plus two y builds the big reflex angle wrapping around the top of O, facing the major arc. | Kit circle-theorems: caseMode=reflex, step=4, symbolMode=1, focus=null<br>📷 KIT CLOSE-UP | Case 3 reflex reveal |
| 3.5 | Always match both angles to the same arc. When C sits on the minor arc, it faces the major arc, so you must double it to get the reflex central angle. | New board: "Case 3: C on minor arc"<br>Board: C on minor arc → faces major arc<br>Board: reflex ∠AOB = 2∠ACB (note: crucial exam rule)<br>Box r2<br>Highlight centre, rim<br>📷 WIDE | Case 3 rule |

---

## Chapter 4: Solving the Oke-Ado back row and front apron (bridge check, about 1 min 15 s)
Returns to the Oke-Ado stage hook, watches `C` glide across the back wall to disprove Bola, and solves the front apron (`126°`).

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 4.1 | Now let us settle the Oke-Ado stage puzzle. Watch seat C glide from dead centre at ninety degrees all the way over to the side flank. Angle A C B never budges from fifty-four degrees! | Kit circle-theorems [centre]: ptSet=OABCD, aDeg=216, bDeg=324, cDeg=90, showO=1, showC=1, showD=0, radii=1, chordAB=0, chordsC=1, arcMark=minor, angleO=1, reflex=0, angleC=1, stageTag=1, readout=1, showAngles=all<br>Kit circle-theorems (at 1.2 s): cDeg=20<br>📷 KIT CLOSE-UP | Disprove Bola visually |
| 4.2 | Bola's thirty-five degree claim fails completely. Every back-row seat stands on the same minor arc A B, so every seat sees half of one hundred and eight degrees: fifty-four degrees. | New board: "Back row: Oke-Ado stage"<br>Board: Back row (major arc):<br>Board: ∠ACB = 108° ÷ 2 = 54° (note: same everywhere)<br>Highlight centre, rim<br>📷 WIDE | Back-row verdict |
| 4.3 | Next, put VIP seat E on the front apron, the minor arc. Look at centre O: three hundred and sixty minus one hundred and eight gives a reflex central angle of two hundred and fifty-two degrees. | New board: "Front apron (minor arc)"<br>Kit circle-theorems: ptSet=OABCE, cDeg=270, reflex=1, arcMark=major, focus=centreO<br>Board: reflex ∠AOB = 360° − 108°<br>Board: = 252° (note: angles at a point)<br>Highlight centre<br>📷 WIDE → centreO | Apron reflex central ∠ |
| 4.4 | Halve two hundred and fifty-two degrees. Every seat on the front apron sees one hundred and twenty-six degrees! | Kit circle-theorems: focus=null<br>Board: ∠AEB = 252° ÷ 2 = 126°<br>Box b5<br>Highlight rim<br>📷 WIDE | Apron verdict |
| 4.5 | Notice that fifty-four plus one hundred and twenty-six equals one hundred and eighty degrees. Angles on opposite sides of a chord always add to one hundred and eighty degrees. | Board: 54° + 126° = 180° ✓ (note: opposite arcs sum 180°) | Link opposite arcs |

---

## Chapter 5: Two quick corollaries — same segment and semicircle (core ideas, about 1 min 20 s)
Derives Corollary 1 (`angles in the same segment`) and Corollary 2 (`angle in a semicircle = 90°` plus its diameter converse).

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 5.1 | Theorem one gives two instant shortcuts. First, place two rim points C and D on the same side of chord A B, forming a bow-tie shape. | New board: "Corollary 1: Same segment"<br>Kit circle-theorems [centre]: ptSet=OABCD, aDeg=216, bDeg=324, cDeg=140, dDeg=50, showO=0, showC=1, showD=1, radii=0, chordAB=1, chordsC=1, chordsD=1, arcMark=minor, angleO=0, angleC=1, angleD=1, stageTag=0, readout=1, showAngles=all<br>Board: Same chord AB, same side | Corollary 1 setup |
| 5.2 | Both angle A C B and angle A D B equal half of the same central angle, so they must equal each other! Angles in the same segment are always equal. | Board: ∠ACB = ∠ADB = ½∠AOB (note: angles in same segment)<br>Box c2<br>Highlight rim | Corollary 1 rule |
| 5.3 | Second shortcut: make chord P Q pass straight through centre O as a diameter. Look at O: a straight line has a central angle of one hundred and eighty degrees. | New board: "Corollary 2: Semicircle"<br>Kit circle-theorems [centre]: ptSet=OPQR, aDeg=180, bDeg=0, cDeg=115, showO=1, showC=1, showD=0, radii=0, chordAB=1, diameter=1, chordsC=1, chordsD=0, arcMark=none, angleO=1, reflex=0, angleC=1, rightC=0, readout=0, showAngles=all, focus=centreO<br>Board: Diameter PQ ⇒ ∠POQ = 180° (note: straight line)<br>Highlight centre<br>📷 WIDE → centreO | Corollary 2 central 180° |
| 5.4 | Halve one hundred and eighty degrees, and look at rim camera R: it locks at ninety degrees! The angle in a semicircle is always a right angle. | Kit circle-theorems: rightC=1, angleC=0, focus=rimTop<br>Board: ∠PRQ = 180° ÷ 2 = 90° (note: angle in semicircle)<br>Box s2<br>Highlight semi<br>📷 WIDE → rimTop | Corollary 2 rule |
| 5.5 | And the converse works too. If a surveyor hides centre O and measures ninety degrees at the rim on chord P Q, then P Q must be a diameter through O. | New board: "The diameter converse"<br>Kit circle-theorems: showO=0, angleO=0, diameter=0, rightC=1, focus=null<br>Kit circle-theorems (at 4.5 s): showO=1, diameter=1<br>Board: ∠PRQ = 90° ⇒ PQ is diameter (note: passes through O)<br>Box cv1<br>Highlight semi<br>📷 WIDE | Diameter converse |

---

## Chapter 6: Worked Example 1 — Major and minor arcs (worked example, about 55 s)
Works `02-lesson.md` Lesson 02 Worked Example 1 (`∠AOB = 132°` → `66°` and `114°`).

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 6.1 | Now let us solve four exam-style examples. Example one: non-reflex angle A O B is one hundred and thirty-two degrees. Find angle A C B on the major arc and angle A E B on the minor arc. | New board: "Example 1: Major & minor arcs"<br>Kit circle-theorems [centre]: ptSet=OABCE, aDeg=204, bDeg=336, cDeg=105, dDeg=270, showO=1, showC=1, showD=1, radii=1, chordAB=0, chordsC=1, chordsD=0, arcMark=minor, angleO=1, reflex=0, angleC=1, angleD=0, rightC=0, diameter=0, readout=0, showAngles=given<br>Board: Given: non-reflex ∠AOB = 132° | Example 1 givens |
| 6.2 | Part a: C sits on the major arc facing minor arc A B. Halve one hundred and thirty-two degrees to get sixty-six degrees, by angle at centre equals two times angle at circumference. | Kit circle-theorems: showAngles=all<br>Board: (a) ∠ACB = 132° ÷ 2 = 66° (note: centre = 2×rim)<br>Box e1a<br>Highlight centre, rim<br>📷 BOARD SHOT | Example 1(a) |
| 6.3 | Part b: E sits on the minor arc, so it faces the major arc. Subtract one hundred and thirty-two from three hundred and sixty to find the reflex central angle: two hundred and twenty-eight degrees. | New board: "Example 1 (part b)"<br>Kit circle-theorems: chordsC=0, angleC=0, chordsD=1, angleD=0, reflex=1, arcMark=major<br>Board: reflex ∠AOB = 360° − 132° = 228° (note: angles at a point)<br>Highlight centre<br>📷 WIDE | Example 1(b) reflex |
| 6.4 | Now halve two hundred and twenty-eight degrees: angle A E B equals one hundred and fourteen degrees. Quick check: sixty-six plus one hundred and fourteen equals one hundred and eighty. | Kit circle-theorems: angleD=1<br>Board: (b) ∠AEB = 228° ÷ 2 = 114° (note: centre = 2×rim)<br>Box e1b<br>Board: Check: 66° + 114° = 180° ✓<br>Highlight rim | Example 1(b) answer & check |

---

## Chapter 7: Worked Example 2 — Hidden isosceles radii (worked example, about 55 s)
Works `02-lesson.md` Lesson 02 Worked Example 2 (`∠OMN = 28°` → `∠MON = 124°` → `∠MKN = 62°`).

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 7.1 | Example two is a W A E C classic. Centre O is marked, angle O M N is twenty-eight degrees, and K lies on the major arc M N. Find angle M K N with reasons. | New board: "Example 2: Hidden radii"<br>Kit circle-theorems [centre]: ptSet=OMNK, aDeg=208, bDeg=332, cDeg=100, showO=1, showC=1, showD=0, radii=1, ticks=0, baseAngles=1, chordAB=1, chordsC=1, chordsD=0, arcMark=none, angleO=0, reflex=0, angleC=1, showAngles=given<br>Board: Given: centre O, ∠OMN = 28° | Example 2 givens |
| 7.2 | Step one: look at the bottom triangle O M N. Mark equal radii O M and O N immediately! That makes it isosceles, so angle O N M is also twenty-eight degrees. | Kit circle-theorems: ticks=1, showAngles=all, focus=rimBottom<br>Board: OM = ON ⇒ ∠ONM = 28° (note: isosc. △ base ∠s)<br>Highlight x<br>📷 WIDE → rimBottom | Example 2 step 1 |
| 7.3 | Step two: find central angle M O N using triangle angle sum. Two times twenty-eight is fifty-six. Subtract fifty-six from one hundred and eighty to get one hundred and twenty-four degrees. | Kit circle-theorems: angleO=1, focus=null<br>Board: ∠MON = 180° − 56° = 124° (note: angle sum of △)<br>Highlight centre<br>📷 BOARD SHOT | Example 2 step 2 |
| 7.4 | Step three: halve the central angle one hundred and twenty-four degrees. Angle M K N equals sixty-two degrees! | Board: ∠MKN = 124° ÷ 2 = 62° (note: centre = 2×rim)<br>Box e2<br>Highlight rim<br>📷 WIDE | Example 2 answer |

---

## Chapter 8: Worked Example 3 — Bow-tie and crossing chords (worked example, about 1 min 05 s)
Works `02-lesson.md` Lesson 02 Worked Example 3 (`P, Q, R, S` clockwise, `∠QPR = 34°`, `∠PXS = 106°` → `34°, 74°, 72°, 72°`).

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 8.1 | Example three uses the bow-tie pattern. Chords P R and Q S cross at X inside circle P Q R S. Angle Q P R is thirty-four degrees, and angle P X S is one hundred and six degrees. | New board: "Example 3: Bow-tie chords"<br>Kit circle-theorems [bowtie]: step=0, labels=1, showAngles=given<br>Board: ∠QPR = 34°, ∠PXS = 106°<br>Board: Find ∠QSR and ∠PRS | Example 3 givens |
| 8.2 | Part a: notice angle Q S R and angle Q P R both stand on chord Q R on the same side. By angles in the same segment, angle Q S R equals thirty-four degrees straight away! | Kit circle-theorems: step=1, showAngles=all<br>Board: (a) ∠QSR = ∠QPR = 34° (note: same segment QR)<br>Box e3a<br>Highlight x | Example 3(a) |
| 8.3 | Part b: look closely at crossing point X on straight line Q X S. Angle P X Q is one hundred and eighty minus one hundred and six, which equals seventy-four degrees. | Kit circle-theorems: step=2, focus=crossX<br>Board: ∠PXQ = 180° − 106° = 74° (note: straight line QXS)<br>Highlight y<br>📷 WIDE → crossX | Example 3(b) straight line |
| 8.4 | Now inside triangle P X Q, thirty-four plus seventy-four is one hundred and eight. Subtract from one hundred and eighty to get angle P Q S equal to seventy-two degrees. | New board: "Example 3 (continued)"<br>Kit circle-theorems: step=3, focus=null<br>Board: ∠PQS = 180° − (34° + 74°)<br>Board: = 180° − 108° = 72° (note: angle sum of △)<br>Highlight rim<br>📷 BOARD SHOT | Example 3(b) triangle sum |
| 8.5 | Finally, spot the second bow-tie on chord P S: angle P R S stands in the same segment as angle P Q S, so angle P R S also equals seventy-two degrees! | Kit circle-theorems: step=4<br>Board: (b) ∠PRS = ∠PQS = 72° (note: same segment PS)<br>Box e3b<br>Highlight rim<br>📷 WIDE | Example 3(b) answer |

---

## Chapter 9: Worked Example 4 — Two semicircles on one diameter (worked example, about 55 s)
Works `02-lesson.md` Lesson 02 Worked Example 4 (diameter `AB`, `∠CAB = 37°`, `∠ABD = 58°` → `∠CBA = 53°`, `∠BAD = 32°`).

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 9.1 | Example four puts two triangles on opposite sides of diameter A B. Angle C A B is thirty-seven degrees, and angle A B D is fifty-eight degrees. Find angles C B A and B A D. | New board: "Example 4: Two semicircles"<br>Kit circle-theorems [centre]: ptSet=OABCD, aDeg=180, bDeg=0, cDeg=74, dDeg=296, showO=1, showC=1, showD=1, radii=0, ticks=0, baseAngles=0, chordAB=1, diameter=1, chordsC=1, chordsD=1, arcMark=none, angleO=0, angleC=0, angleD=0, rightC=0, rightD=0, triAngles=1, readout=0, showAngles=given<br>Board: AB diameter; ∠CAB = 37°<br>Board: ∠ABD = 58° | Example 4 givens |
| 9.2 | Because A B is a diameter, look at corners C and D: both angle A C B and angle A D B equal ninety degrees by angle in a semicircle. | Kit circle-theorems: rightC=1, rightD=1, focus=rimTop<br>Board: ∠ACB = ∠ADB = 90° (note: angle in semicircle)<br>Highlight semi<br>📷 WIDE → rimTop | Example 4 semicircle 90° |
| 9.3 | In top triangle A B C, ninety plus thirty-seven is one hundred and twenty-seven. Subtract from one hundred and eighty to get angle C B A equal to fifty-three degrees. | New board: "Example 4: solving angles"<br>Kit circle-theorems: focus=null, showAngles=all<br>Board: ∠CBA = 180° − (90° + 37°)<br>Board: = 180° − 127° = 53° (note: △ABC angle sum)<br>Box e4a<br>Highlight x<br>📷 BOARD SHOT | Example 4(a) |
| 9.4 | In bottom triangle A B D, ninety plus fifty-eight is one hundred and forty-eight. Subtract from one hundred and eighty to get angle B A D equal to thirty-two degrees. | Board: ∠BAD = 180° − (90° + 58°)<br>Board: = 180° − 148° = 32° (note: △ABD angle sum)<br>Box e4b<br>Highlight y<br>📷 WIDE | Example 4(b) |

---

## Chapter 10: Mistakes, summary and your turn (review & practice, about 2 min 15 s)
Exposes the three top WAEC/NECO mark-losing mistakes, gives a crisp one-board summary, and runs a 15 s pause-and-try problem with a full checked solution.

| # | Narration | On screen | Purpose |
| --- | --- | --- | --- |
| 10.1 | Before we wrap up, watch out for three mistakes that cost students marks in W A E C and N E C O. | New board: "Common mistakes"<br>Kit panel off | Mistakes intro |
| 10.2 | One. Halving the inner central angle when a point sits on the minor arc. On the Oke-Ado stage, that gave fifty-four degrees instead of one hundred and twenty-six, seventy-two degrees too low! Always use the reflex central angle. | Board: ✗ minor arc: 108° ÷ 2 = 54°<br>Board: ✓ minor arc: 252° ÷ 2 = 126° (note: use reflex angle)<br>Highlight trap | Mistake 1 (minor arc) |
| 10.3 | Two. Ignoring equal radii when centre O is marked, or thinking side seats shrink along an arc. Mark O A equals O B first, and remember same-segment angles never change. | Board: ✗ ignoring OA = OB (note: mark equal radii) | Mistake 2 (radii & segment) |
| 10.4 | Three. Writing bare degree answers without bracketed geometric reasons. Every line in paper two needs its exact W A E C reason. | Board: ✗ no bracketed WAEC reason (note: state reason per step) | Mistake 3 (reasons) |
| 10.5 | Let us summarise Lesson two. Theorem one: angle at the centre equals twice the angle at the circumference on the same arc, using the reflex angle for minor-arc points. | New board: "Summary"<br>Board: 1. ∠AOB = 2∠ACB (note: reflex on minor arc)<br>Highlight centre, rim | Summary 1 |
| 10.6 | Angles in the same segment are equal, and the angle in a semicircle is ninety degrees. Whenever centre O appears, mark equal radii first. | Board: 2. Same segment: ∠ACB = ∠ADB<br>Board: 3. Semicircle: ∠ = 90°<br>Board: 4. Mark equal radii first | Summary 2–4 |
| 10.7 | Now it is your turn. Points P, Q, R, and S lie on a circle with centre O, with R on the major arc P Q and S on the minor arc. | New board: "Your turn"<br>Kit circle-theorems [centre]: ptSet=OPQRS, aDeg=201, bDeg=339, cDeg=90, dDeg=270, showO=1, showC=1, showD=1, radii=1, ticks=0, baseAngles=1, chordAB=1, chordsC=1, chordsD=1, arcMark=none, angleO=0, reflex=0, angleC=1, angleD=1, rightC=0, rightD=0, triAngles=0, readout=0, showAngles=given<br>Board: Centre O, ∠OPQ = 21°<br>Board: R major arc, S minor arc | Practice setup |
| 10.8 | Given angle O P Q equals twenty-one degrees, calculate angles P R Q and P S Q, giving reasons. Pause the video and try it. | Board: Find ∠PRQ and ∠PSQ<br>Pause-and-try countdown 15 s | Practice prompt (hold 15 s) |
| 10.9 | Here is the solution. Equal radii O P and O Q make triangle O P Q isosceles, so angle O Q P is also twenty-one degrees. | New board: "Your turn: solution"<br>Kit circle-theorems: ticks=1, showAngles=all<br>Board: OP = OQ ⇒ ∠OQP = 21° (note: isosc. △ base ∠s)<br>Highlight x | Solution step 1 |
| 10.10 | Look at centre O. Two times twenty-one is forty-two. Subtract forty-two from one hundred and eighty to get central angle P O Q equal to one hundred and thirty-eight degrees. | Kit circle-theorems: angleO=1, focus=centreO<br>Board: ∠POQ = 180° − 42° = 138° (note: angle sum of △)<br>Highlight centre<br>📷 WIDE → centreO | Solution step 2 |
| 10.11 | Point R sits on the major arc facing minor arc P Q, so halve one hundred and thirty-eight degrees. Angle P R Q equals sixty-nine degrees! | Kit circle-theorems: focus=null<br>Board: ∠PRQ = 138° ÷ 2 = 69° (note: centre = 2×rim)<br>Box yt1<br>Highlight rim<br>📷 WIDE | Solution part (a) |
| 10.12 | Point S sits on the minor arc, so find the reflex central angle first: three hundred and sixty minus one hundred and thirty-eight equals two hundred and twenty-two degrees. | New board: "Your turn: minor arc"<br>Kit circle-theorems: reflex=1<br>Board: reflex ∠POQ = 360° − 138°<br>Board: = 222° (note: angles at a point)<br>Highlight centre | Solution part (b) reflex |
| 10.13 | Halve two hundred and twenty-two degrees to get angle P S Q equal to one hundred and eleven degrees. Quick check: sixty-nine plus one hundred and eleven is one hundred and eighty. Well done! Continue to Apply for the Bridge challenge and quiz. | Board: ∠PSQ = 222° ÷ 2 = 111° (note: centre = 2×rim)<br>Box yt2<br>Board: Check: 69° + 111° = 180° ✓<br>Highlight rim | Solution part (b) & transition |

---

## Build checks and kit gaps

| Check | Expression | Expected |
| --- | --- | --- |
| Oke-Ado back row (`∠ACB`) | `108 / 2` | `54` |
| Oke-Ado reflex central (`252°`) | `360 - 108` | `252` |
| Oke-Ado front apron (`∠AEB`) | `(360 - 108) / 2` | `126` |
| Oke-Ado opposite arcs sum | `54 + 126` | `180` |
| Bola minor-arc error gap | `126 - 54` | `72` |
| `proof1` inside case `x + y` | `41 + 13` | `54` |
| `proof1` inside case `2x + 2y` | `2 * 41 + 2 * 13` | `108` |
| `proof1` outside case `y - x` | `62 - 8` | `54` |
| `proof1` outside case `2y - 2x` | `124 - 16` | `108` |
| `proof1` outside check `2 × 54` | `2 * 54` | `108` |
| `proof1` reflex case `2x + 2y` | `2 * 70 + 2 * 56` | `252` |
| Semicircle right angle | `180 / 2` | `90` |
| WE1(a) major arc `∠ACB` | `132 / 2` | `66` |
| WE1 reflex central `∠AOB` | `360 - 132` | `228` |
| WE1(b) minor arc `∠AEB` | `228 / 2` | `114` |
| WE1 sum check | `66 + 114` | `180` |
| WE2 central `∠MON` double base | `2 * 28` | `56` |
| WE2 central `∠MON` | `180 - 2 * 28` | `124` |
| WE2 rim `∠MKN` | `124 / 2` | `62` |
| WE3 `∠PXQ` straight line | `180 - 106` | `74` |
| WE3 `∠QPR + ∠PXQ` | `34 + 74` | `108` |
| WE3 `∠PQS` and `∠PRS` | `180 - (34 + 74)` | `72` |
| WE4 top sum `90 + 37` | `90 + 37` | `127` |
| WE4 `∠CBA` | `180 - (90 + 37)` | `53` |
| WE4 bottom sum `90 + 58` | `90 + 58` | `148` |
| WE4 `∠BAD` | `180 - (90 + 58)` | `32` |
| Your Turn double base `2 × 21` | `2 * 21` | `42` |
| Your Turn `∠POQ` | `180 - 2 * 21` | `138` |
| Your Turn `∠PRQ` (major) | `138 / 2` | `69` |
| Your Turn reflex `∠POQ` | `360 - 138` | `222` |
| Your Turn `∠PSQ` (minor) | `222 / 2` | `111` |
| Your Turn sum check | `69 + 111` | `180` |

**Kits used & gap:**
- **KIT GAP:** `circle-theorems` 2D video kit (not in `kits/catalog.md`; requested in `topics/ss2-math-circle-theorems/06-videos/kit-requests/circle-theorems.md` under `## Needs from lesson 02`, shared with Lessons 05 and 07).
- **Fallback if `circle-theorems` were unavailable:** `board` alone with step-by-step angle relations (cannot substitute for the animated sliding-seat `cDeg: 90 → 20` visual or the ray `COD` proof overlays, hence the kit request).
