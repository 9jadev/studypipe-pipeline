# 03 · Assessment Suite: Circle Theorems (`ss2-math-circle-theorems`)

Seven lessons × (12 interactive MCQs for `window.LESSON_QUIZ` + Part A hands-on home construction/measurement investigation + Part B 30-mark written paper with model solutions and examiner mark-scheme notes, locked until attempted). All stems, scenarios, diagrams, and numerical values are 100% original and recomputed from Euclidean geometry; every diagram is fully determined by point order, arc placement, and segment side. The tick symbol (`✓`) marks the correct option. Story numbers (*The Oke-Ado Circular Stage Blueprint (Ibadan)*, `r = 10 m`) match the anchor blueprint table in `02-lesson.md`: baffle chord `AB = 16 m` at `OM = 6 m`; speaker angle `∠AOB = 108°` (`∠OAB = 36°`, major-arc `∠ACB = 54°`, minor-arc `∠AEB = 126°`); canopy cyclic quad `PQRS` (`76° / 104°`, exterior `76°`) vs non-cyclic `PXOY` (`62° / 124°`); floodlight tower `OK = 26 m` (`KM = KN = 24 m`) and pole `G` (`52° / 128° / 64°`); safety tangent `∠UMP = 64°` (opposite `64°` vs same-side `116°`); buried conduits `6 × 4 = 3 × 8` and secant/tangent `PE = 4 m, EF = 5 m, PF = 9 m → PT = 6 m`; and City Inspector audit (`120°, 60°, 90°, 75°, 105°, 60°`). Standard WAEC bracketed reasons accompany every geometric deduction.

Answer-key balance: each lesson uses `A`, `B`, `C`, and `D` three times each (unit total: `A 21 · B 21 · C 21 · D 21`).

---

## Lesson 01 · Parts of a Circle, Subtended Angles & Chord–Centre Symmetry

### Part 1 · 12 Interactive MCQs (`window.LESSON_QUIZ`)

1. **[WAEC-style · Remember]** Which region of a circle is enclosed by two radii and an arc?
   - **A.** Minor segment
   - **B.** Chord
   - **C.** Sector ✓
   - **D.** Secant
   - *Explanation:* A sector is the wedge-shaped region bounded by two radii and the arc joining their endpoints. A segment is bounded by a chord and an arc; a chord is a straight line segment joining two points on the circumference; a secant is a straight line cutting the circle at two points and extending outside.

2. **[NECO-style · Remember]** A straight line cuts across a circular fishpond at two distinct points and continues past the bank on both sides. What is this line called?
   - **A.** A tangent
   - **B.** A secant ✓
   - **C.** A chord
   - **D.** A radius
   - *Explanation:* A secant is a straight line that passes right through a circle, cutting the circumference at two distinct points. A tangent touches the circle at one point only; a chord stops at its two endpoints on the circumference; a radius joins the centre to one point on the circumference.

3. **[JAMB-style · Understand]** Kemi writes: "Points P, Q, R, and S are concyclic, and chord PR subtends ∠PQR at Q." Which statement is true?
   - **A.** All four points lie on the same circumference, and straight lines from P and R meet at Q to form ∠PQR ✓
   - **B.** Chord PR must pass through the centre of the circle, while Q lies outside
   - **C.** P, Q, R, and S all lie on a single straight line
   - **D.** Angle ∠PQR must equal 90° because Q lies on the circle
   - *Explanation:* Concyclic points lie on the same circumference, and a chord PR subtends an angle at Q when segments QP and QR connect its endpoints to Q. B is false because any chord can subtend an angle at a rim point. C confuses concyclic with collinear. D holds only when PR is a diameter.

4. **[WAEC-style · Understand]** Straight line OK joins the centre O of a circle to point K on chord AB (not a diameter) so that AK = KB. What must be true about ∠OKA?
   - **A.** ∠OKA = 45°
   - **B.** OK equals half the radius
   - **C.** AK equals the radius OA
   - **D.** ∠OKA = 90° ✓
   - *Explanation:* By the converse of the chord-bisector theorem, the straight line joining the centre O to the midpoint K of a chord is perpendicular to that chord (proved by SSS congruence on △OAK and △OBK). A and C occur only for special chord lengths, and B has no general basis.

5. **[WAEC-style · Apply]** A circular roundabout in Enugu has radius 15 m and centre O. A straight safety barrier forms chord PQ of length 18 m. Calculate the perpendicular distance from O to the barrier.
   - **A.** 9 m
   - **B.** 12 m ✓
   - **C.** 6 m
   - **D.** 17.5 m
   - *Explanation:* The perpendicular from the centre bisects the chord, giving half-chord: h = 18 ÷ 2 = 9 m. Applying Pythagoras' theorem with radius 15 m as hypotenuse gives the distance: d = √(15² − 9²) = √(225 − 81) = √144 = 12 m. A (9 m) stops at half the chord. C subtracts 15 − 9 without squaring. D (√306 ≈ 17.5 m) adds the squares, treating the distance as the hypotenuse.

6. **[NECO-style · Apply]** A chord of length 48 cm sits at a perpendicular distance of 7 cm from the centre O of a circle. Calculate the radius of the circle.
   - **A.** 48.5 cm
   - **B.** 23.0 cm
   - **C.** 31 cm
   - **D.** 25 cm ✓
   - *Explanation:* Since the perpendicular from the centre bisects the chord, find the half-chord: h = 48 ÷ 2 = 24 cm. The radius is the hypotenuse of the right-angled triangle: r = √(24² + 7²) = √(576 + 49) = √625 = 25 cm. A (√(48² + 7²)) forgot to halve the chord before squaring. B subtracted 7² instead of adding. C added 24 + 7 without squaring.

7. **[JAMB-style · Apply]** A circular brass tray has diameter 34 cm. A straight scratch across the tray forms a chord 8 cm from the centre O. What is the length of the chord?
   - **A.** 15 cm
   - **B.** 30 cm ✓
   - **C.** 66.1 cm
   - **D.** 18 cm
   - *Explanation:* First halve the diameter to find the radius: r = 34 ÷ 2 = 17 cm. Next use Pythagoras' theorem for the half-chord: h = √(17² − 8²) = √(289 − 64) = √225 = 15 cm. Because the perpendicular from O bisects the chord, double h for the full chord: c = 2 × 15 cm = 30 cm. A stops at the half-chord. C uses the diameter (34 cm) in place of the radius. D uses 2 × (17 − 8) without squaring.

8. **[WAEC-style · Analyse]** Two parallel chords AB = 24 cm and CD = 10 cm lie on the **same side** of the centre O in a circle of radius 13 cm. What is the perpendicular distance between AB and CD?
   - **A.** 17 cm
   - **B.** 14 cm
   - **C.** 7 cm ✓
   - **D.** 3.5 cm
   - *Explanation:* Half-chords are 12 cm and 5 cm. Distance from O to AB: a = √(13² − 12²) = √(169 − 144) = √25 = 5 cm. Distance from O to CD: b = √(13² − 5²) = √(169 − 25) = √144 = 12 cm. Because both chords lie on the same side of O, subtract their distances: d = 12 cm − 5 cm = 7 cm. A (17 cm) adds 12 + 5, which is right only when the chords sit on *opposite* sides of O. B subtracts the chord lengths (24 − 10). D halves the correct distance.

9. **[WAEC-style · Analyse]** A surveyor tries to recover the hidden centre O of a circular ring by drawing the perpendicular bisectors of two chords PQ and RS, but the bisectors fail to cross at a single point. Why?
   - **A.** PQ and RS are parallel to each other ✓
   - **B.** The two chords are too short to reach the centre
   - **C.** Perpendicular bisectors of chords do not pass through the centre
   - **D.** Only chords of equal length have bisectors that meet at O
   - *Explanation:* Every perpendicular bisector of a chord passes through O. If PQ and RS are parallel, their perpendicular bisectors are parallel or lie along the exact same line (a single diameter), so they cannot intersect at one unique point. Any two *non-parallel* chords—even of unequal lengths—produce bisectors that meet cleanly at O.

10. **[NECO-style · Apply]** In a circle of centre O, chords EF and GH each have length 14 cm. Perpendicular OM from O to EF has length 6 cm, and ON is drawn perpendicular to GH. What are ON and GN?
    - **A.** ON = 7 cm and GN = 6 cm
    - **B.** ON = 6 cm and GN = 14 cm
    - **C.** ON = 6 cm and GN = 7 cm ✓
    - **D.** ON = 3 cm and GN = 7 cm
    - *Explanation:* Equal chords of a circle are equidistant from the centre, so ON = OM = 6 cm. Also, the perpendicular from O to GH bisects GH: g = 14 cm ÷ 2 = 7 cm (which gives GN). A swaps the two values. B forgets to halve GH. D wrongly halves OM.

11. **[WAEC-style · Understand]** Bola draws a line from centre O to point K on chord AB meeting AB at 70°, and claims AK = KB. Why is Bola wrong?
    - **A.** Only a line drawn perpendicular (90°) from O to AB creates two congruent triangles (RHS) and bisects the chord ✓
    - **B.** Only a tangent line through O can bisect a chord
    - **C.** A line from O bisects a chord only when the chord passes through O
    - **D.** The angle at K must be 60° so that △OAK becomes equilateral
    - *Explanation:* Radii OA and OB are equal, making △OAB isosceles. A segment from O splits AB into equal halves AK = KB only when it meets AB at 90°, giving △OAK ≡ △OBK by RHS congruence. A slanted line at 70° leaves one segment shorter than the other.

12. **[JAMB-style · Apply]** Chord XY is bisected at M by line OM from the centre O of a circle of radius 20 cm. If OM = 12 cm, calculate the area of △OXY.
    - **A.** 96 cm²
    - **B.** 384 cm²
    - **C.** 120 cm²
    - **D.** 192 cm² ✓
    - *Explanation:* Since M is the midpoint of XY, OM ⊥ XY. Find half-chord XM: h = √(20² − 12²) = √(400 − 144) = √256 = 16 cm. Double h for base XY: b = 2 × 16 cm = 32 cm. Area of △OXY with height 12 cm: A = (0.5 × 32 cm) × 12 cm = 16 cm × 12 cm = 192 cm². A uses half-chord 16 cm as the base. B omits the 0.5 factor (32 × 12). C uses radius 20 cm as the base.

---

### Part 2 · Home Investigation & 30-Mark Written Paper (Lesson 01)

**Part A · Home Investigation:** *Locating the hidden centre of a tin lid.*
You need: a round tin lid or small bowl (about 10–14 cm across), a sheet of plain paper, a pencil, a 30 cm ruler, and a pair of compasses (or careful paper folding).
1. Place the tin lid on the paper and trace neatly round its rim without marking any centre.
2. Using the ruler, draw two clearly **non-parallel** chords PQ and RS inside your traced circle.
3. Construct the perpendicular bisector of PQ and the perpendicular bisector of RS (with compass arcs wider than half each chord, or by folding P onto Q and R onto S). Mark their intersection as centre O.
4. Measure the radius r from O to the rim to the nearest 0.1 cm.
5. Draw three new chords across the circle at different distances from O. For each chord, draw the perpendicular from O (use the corner of a postcard or set-square), measure chord length c and distance d to the nearest 0.1 cm, and compute d² + (c/2)².

Sample results table (lid of radius r = 5.0 cm, so r² = 25.0 cm²):

| Trial | Chord length c (cm) | Half-chord c/2 (cm) | Distance d from O (cm) | d² + (c/2)² (cm²) |
|---|---|---|---|---|
| 1 | 8.0 | 4.0 | 3.0 | 25.0 |
| 2 | 6.0 | 3.0 | 4.0 | 25.0 |
| 3 | 9.2 | 4.6 | 1.9 | 24.8 |

*What a good answer shows:* the perpendicular bisectors of the two non-parallel chords intersect cleanly at one point O inside the circle; as the chord moves closer to O (smaller d), its length c grows larger; and d² + (c/2)² matches r² within small pencil-and-ruler rounding (±0.5 cm²). A strong answer links this to recovering the buried brass peg O on the Oke-Ado circular stage, and notes one practical error with its direction—for instance, measuring d along a slightly slanted line instead of a true 90° perpendicular made the recorded distance d slightly **too high**, pushing d² + (c/2)² above r².

---

**Part B · Written Paper (30 marks)**

**b1 · Circle Parts & Geometric Language (3 marks)**
(a) Distinguish clearly between a *sector* and a *segment* of a circle. (b) Distinguish between a *chord* and a *secant*. (c) Explain what is meant by *"chord AB subtends ∠ACB at C"*.
- *Model solution:* (a) A sector is the region bounded by two radii and an arc, whereas a segment is the region bounded by a chord and an arc. **(1)** (b) A chord is a finite straight line segment joining two points on the circumference, whereas a secant is a straight line that cuts the circle at two points and extends beyond the circumference. **(1)** (c) Two straight line segments drawn from the endpoints A and B of the chord meet at point C to form ∠ACB. **(1)**
- *Mark scheme note:* In (a) both boundary pairs (two radii + arc vs chord + arc) are needed; "a slice of a circle" alone earns zero. In (c) "makes an angle at C" without mentioning lines from *both endpoints* A and B is not credited.

**b2 · Equal Chords & SSS Converse Proof (3 marks)**
(a) State the theorem connecting equal chords of a circle and their distances from the centre. (b) Straight line OM joins the centre O of a circle to the midpoint M of chord PQ (which is not a diameter). Prove that OM ⊥ PQ.
- *Model solution:* (a) Equal chords of a circle are equidistant from the centre (and conversely, chords equidistant from the centre are equal in length). **(1)** (b) Join OP and OQ. In △OPM and △OQM: OP = OQ (radii of the same circle), PM = QM (given M is the midpoint), and OM = OM (common side), so △OPM ≡ △OQM (SSS). **(1)** Therefore ∠OMP = ∠OMQ; since PMQ is a straight line (angles on a straight line = 180°), ∠OMP = ∠OMQ = 90°, so OM ⊥ PQ. **(1)**
- *Mark scheme note:* Using RHS in (b) is circular (90° is what must be proved) and loses both proof marks; SSS must be used.

**b3 · Formal Proof: Perpendicular from Centre Bisects Chord (4 marks)**
Prove that a straight line drawn from the centre of a circle perpendicular to a chord bisects the chord.
- *Model solution:*
  - *Given:* A circle with centre O, chord AB, and OM ⊥ AB meeting AB at M. *To Prove:* AM = MB. *Construction:* Join OA and OB. **(1)**
  - *Proof:* In △OAM and △OBM: ∠OMA = ∠OMB = 90° (given OM ⊥ AB) **(1)**; OA = OB (radii of the same circle) and OM = OM (common side) **(1)**. Hence △OAM ≡ △OBM (RHS), so AM = MB. *Proved.* **(1)**
- *Mark scheme note:* All four headings (Given, To Prove, Construction, Proof) and explicit naming of the **RHS** congruence condition are required for full marks. Writing "by symmetry" without proving triangle congruence earns at most 1 mark.

**b4 · Parallel Chords on Opposite and Same Sides (4 marks)**
In a circle of centre O and radius 17 cm, two parallel chords PQ = 30 cm and RS = 16 cm are drawn. Calculate, giving reasons, the perpendicular distance between PQ and RS when they lie: (a) on **opposite** sides of O; (b) on the **same** side of O.
- *Model solution:* (a) Drop perpendiculars OM ⊥ PQ and ON ⊥ RS; each bisects its chord (*perpendicular from centre bisects chord*), giving half-chords 15 cm and 8 cm. **(1)** Distance OM in right-angled △OMP: a = √(17² − 15²) = √(289 − 225) = √64 = 8 cm. **(1)** Distance ON in right-angled △ONR: b = √(17² − 8²) = √(289 − 64) = √225 = 15 cm. Since the chords sit on opposite sides of O, add: D = 8 cm + 15 cm = 23 cm. **(1)** (b) On the same side of O, subtract the distances: s = 15 cm − 8 cm = 7 cm. **(1)**
- *Mark scheme note:* Halving the chords (15 cm and 8 cm) with the stated reason earns the first mark. Candidates who add 8 + 15 for both (a) and (b) lose the final mark. Error carried forward is allowed from (a) into (b).

**b5 · Chord Length, Perimeter, Area & Equal-Chord Distance (5 marks)**
In a circle with centre O and radius 15 cm, chord XY lies at a perpendicular distance OM = 9 cm from O. Calculate: (a) the length of chord XY; (b) the perimeter of △OXY; (c) the area of △OXY. (d) Another chord PQ in the same circle also measures 24 cm; state its perpendicular distance from O, giving a reason.
- *Model solution:* (a) Since OM ⊥ XY, M bisects XY (*perpendicular from centre bisects chord*). Half-chord XM: h = √(15² − 9²) = √(225 − 81) = √144 = 12 cm. **(1)** Full chord XY: c = 2 × 12 cm = 24 cm. **(1)** (b) Radii OX = OY = 15 cm, so perimeter of △OXY: P = 15 cm + 15 cm + 24 cm = 54 cm. **(1)** (c) Height OM = 9 cm and base XY = 24 cm, so area: A = (0.5 × 24 cm) × 9 cm = 12 cm × 9 cm = 108 cm². **(1)** (d) 9 cm (*equal chords of a circle are equidistant from the centre*). **(1)**
- *Mark scheme note:* Forgetting to double 12 cm in (a) loses the second mark; error carried forward applies in (b) and (c). In (d) stating "9 cm" without the reason scores zero.

**b6 · Practical Data Analysis: Checking Chord Distances (5 marks)**
Kemi tests four chords on a circular scale drawing of radius r = 10.0 cm (r² = 100.0 cm²) and records:

| Chord | Length c (cm) | Half-chord c/2 (cm) | Recorded d (cm) | d² + (c/2)² (cm²) |
|---|---|---|---|---|
| 1 | 12.0 | | 8.0 | |
| 2 | 16.0 | | 6.0 | |
| 3 | 19.2 | | 2.8 | |
| 4 | 10.0 | | 9.5 | |

(a) Copy and complete the table. (b) Which chord's recorded distance d contains a measurement error? State whether the recorded d was too large or too small and explain how this happens geometrically. (c) Explain briefly why perpendicular bisectors of Chords 1 and 2 can locate O only if the chords are not parallel.
- *Model solution:* (a) Half-chords c/2: 6.0, 8.0, 9.6, 5.0 cm **(1)**; values of d² + (c/2)²: Chord 1 = 100.0, Chord 2 = 100.0, Chord 3 = 100.0, Chord 4 = 115.3 cm² (exact 115.25 cm²). **(1)** (b) Chord 4 contains an error because d² + (c/2)² = 115.25 cm² does not equal r² = 100.0 cm². **(1)** The recorded distance 9.5 cm is too large (true d = √(100 − 25) ≈ 8.66 cm); this happens when the distance from O is measured along a slanted line rather than a true 90° perpendicular, because the slanted hypotenuse is always longer than the perpendicular leg. **(1)** (c) Non-parallel chords have perpendicular bisectors with different directions that cross at one unique point O, whereas parallel chords have parallel or coinciding bisectors. **(1)**
- *Mark scheme note:* In (b) both the error direction ("too large") and the geometric reason ("slanted line is longer than the perpendicular") are required.

**b7 · Construction Precautions & Parallel-Bisector Pitfall (3 marks)**
(a) State **two** precautions taken when using ruler and compasses to locate the centre of a drawn circle from two chords. (b) Explain what happens to the intersection point O if the two chosen chords are nearly parallel (for example, 5° apart).
- *Model solution:* (a) Any two, written in the past tense: compass arcs for each perpendicular bisector were struck with a fixed radius greater than half the chord length **(1)**; two clearly non-parallel chords (meeting nearly at right angles) were drawn so their bisectors intersected sharply **(1)** (also accept: a sharp pencil was used and compass hinges were tightened so the radius did not slip). (b) Nearly parallel chords produce bisectors that cross at a very shallow angle, stretching the crossing into a long blur and making the location of O inaccurate. **(1)**
- *Mark scheme note:* Commands ("draw non-parallel chords") or future tense ("I will use a sharp pencil") score zero in (a). Vague answers ("I was neat") earn nothing.

**b8 · The Bridge: Oke-Ado Baffle & Buried Peg (3 marks)**
On the Oke-Ado circular stage of radius r = 10 m, fresh mortar hides centre peg O, and Uncle Musa installs a straight timber baffle chord AB of length 16 m. Bola guesses AB sits 4 m from O. (a) Calculate the exact perpendicular distance OM from O to AB, stating the theorem used. (b) Describe how Kemi can pinpoint the buried peg O on the floorplan without digging up the whole mortar slab.
- *Model solution:* (a) Drop OM ⊥ AB; by *perpendicular from centre bisects chord*, half-chord: h = 16 ÷ 2 = 8 m. **(1)** In right-angled △OMA with OA = 10 m: d = √(10² − 8²) = √(100 − 64) = √36 = 6 m (so Bola's 4 m guess is 2 m too low). **(1)** (b) Draw any two non-parallel chords across the circular rim and construct their perpendicular bisectors; their single intersection point marks the buried peg O. **(1)**
- *Mark scheme note:* In (a) the reason *perpendicular from centre bisects chord* must be stated for full marks. In (b) saying "measure 10 m from one point" alone is insufficient because one point gives a whole circle of possibilities, not one unique point.

---

## Lesson 02 · Angle at the Centre, Angles in the Same Segment & Angle in a Semicircle

### Part 1 · 12 Interactive MCQs (`window.LESSON_QUIZ`)

1. **[WAEC-style · Remember]** Points A, B, and C lie on a circle with centre O, with C on the major arc AB. Which relation always holds?
   - **A.** ∠ACB = 2∠AOB
   - **B.** ∠AOB + ∠ACB = 180°
   - **C.** ∠AOB = 2∠ACB ✓
   - **D.** ∠AOB = ∠ACB
   - *Explanation:* Theorem 1 states that the angle an arc subtends at the centre is twice the angle it subtends at any point on the remaining circumference (*angle at centre = 2 × angle at circumference*). A reverses the factor of 2. B wrongly treats O as a rim vertex. D omits the 2 : 1 ratio.

2. **[NECO-style · Apply]** Points P, Q, and R lie on a circle with centre O, with R on the major arc PQ. If non-reflex ∠POQ = 146°, calculate ∠PRQ.
   - **A.** 73° ✓
   - **B.** 292°
   - **C.** 34°
   - **D.** 107°
   - *Explanation:* Because R sits on the major arc facing minor arc PQ, use *angle at centre = 2 × angle at circumference*: r = 146° ÷ 2 = 73°. B (292°) doubled 146° instead of halving. C subtracted from 180°. D (107°) is the angle on the minor arc (180° − 73°).

3. **[WAEC-style · Apply]** Points A, B, and E lie on a circle with centre O, with E on the **minor** arc AB. If non-reflex ∠AOB = 116°, calculate ∠AEB.
   - **A.** 58°
   - **B.** 122° ✓
   - **C.** 64°
   - **D.** 232°
   - *Explanation:* Since E sits on the minor arc AB, ∠AEB stands on the major arc AB, so first find the reflex central angle: f = 360° − 116° = 244°. By *angle at centre = 2 × angle at circumference*: e = 244° ÷ 2 = 122°. A halved the non-reflex 116° (the classic minor-arc trap). C took 180° − 116°. D doubled 116°.

4. **[JAMB-style · Apply]** In a circle with centre O, chord MN meets radius OM at ∠OMN = 31°, and K lies on the major arc MN. Calculate ∠MKN.
   - **A.** 31°
   - **B.** 118°
   - **C.** 62°
   - **D.** 59° ✓
   - *Explanation:* Equal radii OM = ON make △OMN isosceles, so ∠ONM = 31°. Find central ∠MON: m = 180° − (2 × 31°) = 180° − 62° = 118°. Now apply *angle at centre = 2 × angle at circumference*: k = 118° ÷ 2 = 59°. A copied 31°. B stopped at the central angle. C doubled 31° instead of finding 180° − 62° first.

5. **[WAEC-style · Understand]** On a circular theatre plan, spotlight C sits on the back major arc AB facing front chord AB, and spotlight D is moved along the same major arc closer to A. How does ∠ADB compare with ∠ACB?
   - **A.** ∠ADB = ∠ACB ✓
   - **B.** ∠ADB is smaller than ∠ACB because D is nearer to A
   - **C.** ∠ADB is larger than ∠ACB because chord DB is longer
   - **D.** ∠ADB + ∠ACB = 180°
   - *Explanation:* Both ∠ACB and ∠ADB stand on chord AB from the same side, so they stay strictly equal (*angles in the same segment*). B repeats Bola's misconception that side seats shrink. D applies only when C and D sit on *opposite* sides of chord AB.

6. **[NECO-style · Apply]** Points P, Q, R, and S lie in clockwise order on a circle. Chords PR and QS intersect inside the circle at X. Given ∠QPR = 29° and ∠PQS = 47°, calculate ∠QSR and ∠PXQ.
   - **A.** ∠QSR = 47° and ∠PXQ = 104°
   - **B.** ∠QSR = 29° and ∠PXQ = 76°
   - **C.** ∠QSR = 29° and ∠PXQ = 104° ✓
   - **D.** ∠QSR = 61° and ∠PXQ = 104°
   - *Explanation:* Angles ∠QSR and ∠QPR both stand on chord QR on the same side (*angles in the same segment*), so ∠QSR = 29°. In △PXQ, by *angle sum of triangle*: x = 180° − (29° + 47°) = 180° − 76° = 104°. A swapped 47° and 29°. B stopped at 29° + 47°. D took 90° − 29° without any diameter.

7. **[WAEC-style · Apply]** EF is a diameter of circle EFGH (points in clockwise order). If ∠GFE = 54°, calculate ∠GEF.
   - **A.** 54°
   - **B.** 36° ✓
   - **C.** 126°
   - **D.** 90°
   - *Explanation:* Since EF is a diameter, ∠EGF = 90° (*angle in a semicircle*). In △EFG, by *angle sum of triangle*: e = 180° − (90° + 54°) = 180° − 144° = 36°. A assumed △EFG is isosceles. C took 180° − 54°. D gave ∠EGF rather than ∠GEF.

8. **[JAMB-style · Understand]** On a blueprint whose centre is unmarked, Kemi picks three points A, B, and C on the circumference and measures ∠ACB = 90°. What can she conclude with certainty?
   - **A.** AB is a tangent to the circle
   - **B.** AB is a diameter passing through the centre O ✓
   - **C.** AB equals the radius of the circle
   - **D.** AC and BC must have equal length
   - *Explanation:* By the converse of the angle-in-a-semicircle rule, if chord AB subtends 90° at the circumference, its central angle is 180°, so AB is a straight diameter through O. A is false because both A and B lie on the rim. C mistakes diameter (2r) for radius (r). D holds only at the midpoint of the semicircle.

9. **[WAEC-style · Analyse]** In the *O-outside* case of Theorem 1 on a circle with centre O, diameter COD is drawn so that both A and B lie on the same side of COD, with ∠OCA = 50° and ∠OCB = 30°. What is ∠AOB?
   - **A.** 160°
   - **B.** 80°
   - **C.** 20°
   - **D.** 40° ✓
   - *Explanation:* Because A and B lie on the same side of ray COD, subtract to get ∠ACB: c = 50° − 30° = 20°. Alternatively, exterior angles give ∠AOD = 100° and ∠BOD = 60°, and subtracting gives ∠AOB: a = 2 × 20° = 40° (or 100° − 60° = 40°). A added 100° + 60° instead of subtracting. C found ∠ACB and forgot to double it.

10. **[NECO-style · Apply]** Points P, Q, and R lie on a circle with centre O, with R on the **minor** arc PQ. If ∠PRQ = 134°, calculate the non-reflex central angle ∠POQ.
    - **A.** 46°
    - **B.** 67°
    - **C.** 92° ✓
    - **D.** 268°
    - *Explanation:* Since R sits on the minor arc PQ, doubling ∠PRQ gives the reflex angle at O: r = 2 × 134° = 268°. Subtract from 360° (*angles at a point*) for non-reflex ∠POQ: p = 360° − 268° = 92°. A wrongly assumed P, Q, R, O form a cyclic quadrilateral (180° − 134°). B halved instead of doubling. D stopped at the reflex angle.

11. **[WAEC-style · Analyse]** Points W, X, Y, and Z lie in clockwise order on a circle, where WY is a diameter. Given ∠XWY = 26° and ∠WYZ = 41°, calculate ∠XYW and ∠WXZ.
    - **A.** ∠XYW = 64° and ∠WXZ = 41° ✓
    - **B.** ∠XYW = 64° and ∠WXZ = 26°
    - **C.** ∠XYW = 49° and ∠WXZ = 41°
    - **D.** ∠XYW = 52° and ∠WXZ = 49°
    - *Explanation:* Since WY is a diameter, ∠WXY = 90° (*angle in a semicircle*). In △WXY: y = 180° − (90° + 26°) = 180° − 116° = 64°. On chord WZ, both X and Y lie on the same arc WXYZ, so ∠WXZ = ∠WYZ = 41° (*angles in the same segment*). B picked the wrong same-segment pair. C gave ∠ZWY (90° − 41°) for ∠XYW.

12. **[JAMB-style · Apply]** Points A, B, and C lie on a circle with centre O, with C on the major arc AB. If ∠ACB = (x + 26)° and non-reflex ∠AOB = (3x + 14)°, calculate x and ∠AOB.
    - **A.** x = 6 and ∠AOB = 32°
    - **B.** x = 35 and ∠AOB = 119°
    - **C.** x = 38 and ∠AOB = 64°
    - **D.** x = 38 and ∠AOB = 128° ✓
    - *Explanation:* By *angle at centre = 2 × angle at circumference*, 3x + 14 = 2(x + 26) = 2x + 52, giving x = 38. Substitute x = 38 into ∠AOB: a = 3 × 38° + 14° = 114° + 14° = 128° (check: ∠ACB = 64° and 128° = 2 × 64°). A wrongly set the two angles equal. B wrongly set their sum equal to 180°. C found ∠ACB instead of ∠AOB.

---

### Part 2 · Home Investigation & 30-Mark Written Paper (Lesson 02)

**Part A · Home Investigation:** *Protractor sightline test on a circular stage plan.*
You need: a compass (or round plate), plain paper, a ruler, a sharp pencil, and a protractor.
1. Draw a circle of radius 8.0 cm, clearly marking centre O. Mark two rim points A and B so that ∠AOB = 100°.
2. Pick two points C₁ (near the middle) and C₂ (close to A) on the **major arc AB**. Draw lines from A and B to C₁ and C₂ and measure ∠AC₁B and ∠AC₂B with your protractor.
3. Pick a point E on the **minor arc AB**, draw AE and BE, and measure ∠AEB. Compare it with half of the reflex central angle (360° − 100° = 260°).
4. Draw a diameter PQ straight through O, mark any two rim points R₁ and R₂ on opposite semicircles, and measure ∠PR₁Q and ∠PR₂Q.

Sample results table:

| Configuration | Central angle facing same arc (°) | Measured rim angle (°) | Theoretical rim angle (°) | Ratio (centre ÷ rim) |
|---|---|---|---|---|
| C₁ (major arc middle) | 100 | 50 | 50 | 2.00 |
| C₂ (major arc near A) | 100 | 49 | 50 | 2.04 |
| E (minor arc) | 260 | 131 | 130 | 1.98 |
| R₁ on diameter PQ | 180 | 90 | 90 | 2.00 |

*What a good answer shows:* ∠AC₁B and ∠AC₂B both read close to 50°, confirming that moving along the major arc leaves the viewing angle unchanged; crossing onto the minor arc at E jumps the angle to ~130° (half the reflex 260°); and any point facing diameter PQ stays at 90°. A strong answer connects C₂ to Bola's back-row seat on the Oke-Ado blueprint and states one error direction—for example, aligning the protractor baseline slightly off ray AC₁ made the measured ∠AC₁B read 1° **too low** (49° instead of 50°).

---

**Part B · Written Paper (30 marks)**

**b1 · Theorem 1 & Corollaries (3 marks)**
State in full, and give the standard WAEC bracketed reason for: (a) Theorem 1 (the angle-at-the-centre theorem); (b) the same-segment corollary; (c) the semicircle corollary.
- *Model solution:* (a) The angle an arc subtends at the centre of a circle is twice the angle it subtends at any point on the remaining part of the circumference (*angle at centre = 2 × angle at circumference*). **(1)** (b) Angles subtended by the same arc (or chord) in the same segment of a circle are equal (*angles in the same segment*). **(1)** (c) The angle in a semicircle is a right angle, 90° (*angle in a semicircle*). **(1)**
- *Mark scheme note:* Each mark requires both the accurate theorem statement and its WAEC reason wording. Saying "angles on the same line" or omitting "remaining part of the circumference" in (a) loses the mark.

**b2 · Minor-Arc Sum & Diameter Converse (3 marks)**
(a) Chord AB splits a circle with centre O into a major arc (containing C) and a minor arc (containing E). Using Theorem 1, prove that ∠ACB + ∠AEB = 180°. (b) A surveyor places three pegs P, Q, R on a circular wall and measures ∠PRQ = 90°. What geometric feature must segment PQ be?
- *Model solution:* (a) Let non-reflex ∠AOB = x and reflex ∠AOB = y. By *angle at centre = 2 × angle at circumference*, x = 2∠ACB and y = 2∠AEB. **(1)** Around centre O (*angles at a point*), x + y = 360°, so 2∠ACB + 2∠AEB = 360°, giving ∠ACB + ∠AEB = 180°. **(1)** (b) PQ must be a diameter of the circle (passing through O). **(1)**
- *Mark scheme note:* In (a) quoting "opposite angles of a cyclic quad" without deriving it from Theorem 1 earns only 1 mark because Theorem 1 is explicitly requested.

**b3 · Formal Proof of Theorem 1 (Arrowhead Case) (5 marks)**
Prove that the angle subtended by an arc AB at the centre O of a circle is twice the angle it subtends at point C on the remaining circumference (for the case where O lies inside ∠ACB).
- *Model solution:*
  - *Given:* Circle centre O, arc AB subtending ∠AOB at O and ∠ACB at C on the major arc, with O inside ∠ACB. *To Prove:* ∠AOB = 2∠ACB. **(1)**
  - *Construction:* Join C to O and extend CO straight to point D. **(1)**
  - *Proof:* Let ∠OCA = x and ∠OCB = y. Since OA = OC (radii), △OAC is isosceles so ∠OAC = x (*base angles of isosceles triangle*); similarly OB = OC gives ∠OBC = y. **(1)** By *exterior angle of a triangle = sum of interior opposite angles*, ∠AOD = x + x = 2x and ∠BOD = y + y = 2y. **(1)** Adding gives ∠AOB = ∠AOD + ∠BOD = 2x + 2y = 2(x + y) = 2∠ACB. *Proved.* **(1)**
- *Mark scheme note:* Every geometric step (equal radii, isosceles base angles, exterior angle of triangle, and algebraic factoring) must be written explicitly.

**b4 · Hidden Isosceles Radii & Minor-Arc Rider (4 marks)**
Points K, L, M, and N lie in clockwise order on a circle with centre O, with L on the minor arc KM and N on the major arc KM. Given ∠OKM = 34°, calculate with reasons: (a) ∠KOM; (b) ∠KNM; (c) ∠KLM.
- *Model solution:* (a) Mark equal radii OK = OM, so △OKM is isosceles and ∠OMK = 34° (*base angles of isosceles triangle*). **(1)** In △OKM (*angle sum of triangle*): o = 180° − (2 × 34°) = 180° − 68° = 112° (giving ∠KOM). **(1)** (b) N sits on the major arc facing minor arc KM (*angle at centre = 2 × angle at circumference*): n = 112° ÷ 2 = 56°. **(1)** (c) L sits on the minor arc KM, facing reflex ∠KOM: r = 360° − 112° = 248° (*angles at a point*), so ∠KLM is l = 248° ÷ 2 = 124° (*angle at centre = 2 × angle at circumference*; also checks as 180° − 56° = 124°). **(1)**
- *Mark scheme note:* Missing the equal-radii step or omitting bracketed reasons loses method marks. Writing 56° for ∠KLM in (c) is the minor-arc reflex error and scores zero for (c).

**b5 · Diameter & Bow-Tie Composite Rider (5 marks)**
Points A, B, C, and D lie in clockwise order on a circle in which AC is a diameter, and diagonals AC and BD intersect at X inside the circle. Given ∠BAC = 38° and ∠ACD = 55°, calculate with reasons: (a) ∠BCA; (b) ∠ADB and ∠BDC; (c) ∠DXC.
- *Model solution:* (a) Since AC is a diameter, ∠ABC = 90° (*angle in a semicircle*). **(1)** In △ABC (*angle sum of triangle*): c = 180° − (90° + 38°) = 180° − 128° = 52° (giving ∠BCA). **(1)** (b) Both ∠ADB and ∠BCA stand on chord AB on the same side (*angles in the same segment*), so ∠ADB = 52°. **(1)** Also ∠ADC = 90° (*angle in a semicircle*), so ∠BDC is d = 90° − 52° = 38° (which also checks as ∠BDC = ∠BAC = 38° by *angles in the same segment*). **(1)** (c) In △DXC (*angle sum of triangle*): x = 180° − (38° + 55°) = 180° − 93° = 87°. **(1)**
- *Mark scheme note:* Reasons (*angle in a semicircle*, *angles in the same segment*, *angle sum of triangle*) must be written beside the steps. Error carried forward is allowed into (b) and (c).

**b6 · Theorem-1 Lab Table & Conceptual Check (5 marks)**
A student records central angles and circumference angles on a circle of centre O with chord AB:

| Trial | Position of rim point C | Non-reflex ∠AOB | Central angle facing same arc as C | ∠ACB |
|---|---|---|---|---|
| 1 | Major arc (middle) | 100° | 100° | 50° |
| 2 | Major arc (near A) | 100° | 100° | 50° |
| 3 | Minor arc | 100° | | 130° |
| 4 | Major arc | 128° | 128° | |
| 5 | Semicircle (AB diameter) | 180° | 180° | |

(a) Calculate the three missing entries in the table. (b) Explain why Trials 1 and 2 give identical values of ∠ACB even though C shifted near A. (c) Why would halving 100° in Trial 3 give a false answer?
- *Model solution:* (a) Trial 3 reflex central angle: r = 360° − 100° = 260° **(1)**; Trial 4 ∠ACB: c = 128° ÷ 2 = 64° **(1)**; Trial 5 ∠ACB: s = 180° ÷ 2 = 90°. **(1)** (b) In both trials, C remains on the same side of chord AB, so both angles equal half of the same 100° central angle (*angles in the same segment*). **(1)** (c) On the minor arc, C faces the **major** arc AB, whose central angle is the reflex angle 260°, not 100°. **(1)**
- *Mark scheme note:* Each missing entry earns 1 mark. In (c) "because C is on the minor arc" alone without mentioning the reflex central angle facing the major arc earns zero.

**b7 · Diagram Precautions & Error Direction (3 marks)**
(a) State **two** precautions taken when reading or solving Theorem 1 problems on printed exam diagrams. (b) On a diagram with non-reflex ∠AOB = 108°, Bola tries to find ∠AEB for point E on the minor arc AB, but forgets to use the reflex central angle. State the wrong value he obtains, and state whether it is too high or too low and by how many degrees.
- *Model solution:* (a) Any two, in the past tense: the arc that both angles stood upon was traced from endpoints A and B before choosing the central angle **(1)**; equal-length tick marks were added to every pair of radii from O before computing angles **(1)** (also accept: printed angles were never measured with a protractor because exam diagrams are not drawn to scale). (b) Bola halves 108° to get 54° instead of 126°, which is **too low by 72°**. **(1)**
- *Mark scheme note:* Present-tense commands in (a) earn zero. In (b) all three details (wrong value 54°, direction "too low", and difference 72°) are needed for the mark.

**b8 · The Bridge: Oke-Ado Back-Row & Apron Sightlines (2 marks)**
On the Oke-Ado stage floorplan, speakers A and B subtend non-reflex ∠AOB = 108° at centre peg O. (a) Explain why a side seat C on the back major arc sees the same 54° stage view as a seat dead centre. (b) Calculate the viewing angle ∠AEB from a VIP bench E on the minor-arc front apron, stating reasons.
- *Model solution:* (a) Any two seats on the major arc stand on the same chord AB on the same side, so both see half of 108°, which is 54° (*angles in the same segment* / *angle at centre = 2 × angle at circumference*). **(1)** (b) Reflex central angle at O: f = 360° − 108° = 252° (*angles at a point*); then ∠AEB is e = 252° ÷ 2 = 126° (*angle at centre = 2 × angle at circumference*). **(1)**
- *Mark scheme note:* In (b) stating 126° from "180° − 54° (opp. angles of cyclic quad AEBC)" is also fully credited if the cyclic quadrilateral AEBC is explicitly named.

---

## Lesson 03 · Cyclic Quadrilaterals & Concyclic Points

### Part 1 · 12 Interactive MCQs (`window.LESSON_QUIZ`)

1. **[WAEC-style · Remember]** Which definition correctly describes *concyclic points* and a *cyclic quadrilateral*?
   - **A.** Four points forming a square; opposite sides are equal
   - **B.** Points that all lie on the same circumference; a quadrilateral whose four vertices all lie on one circle ✓
   - **C.** Three points on a circle joined to a fourth point at the centre O
   - **D.** Any four-sided figure drawn completely inside a circle
   - *Explanation:* Points lying on a single circle are concyclic, and a cyclic quadrilateral has all four vertices on the circumference. C and D describe shapes like PXOY whose fourth vertex sits inside the circle rather than on the rim.

2. **[WAEC-style · Apply]** PQRS is a cyclic quadrilateral with ∠PQR = 113°, and side PS is extended past S to T. Calculate ∠PSR and exterior angle ∠RST.
   - **A.** ∠PSR = 67° and ∠RST = 113° ✓
   - **B.** ∠PSR = 113° and ∠RST = 67°
   - **C.** ∠PSR = 67° and ∠RST = 67°
   - **D.** ∠PSR = 77° and ∠RST = 103°
   - *Explanation:* Opposite angles of a cyclic quadrilateral sum to 180°, so ∠PSR is s = 180° − q = 180° − 113° = 67°. Because PST is a straight line (*angles on a straight line*), ∠RST is t = 180° − 67° = 113° (which equals interior opposite ∠PQR). B swaps the two answers; C makes the exterior angle equal its adjacent interior angle; D makes an arithmetic error from 180°.

3. **[NECO-style · Apply]** In cyclic quadrilateral ABCD, ∠A = (4y − 12)° and opposite angle ∠C = (2y + 30)°. Calculate y and ∠A.
   - **A.** y = 21 and ∠A = 72°
   - **B.** y = 33 and ∠A = 120°
   - **C.** y = 27 and ∠A = 96° ✓
   - **D.** y = 27 and ∠A = 84°
   - *Explanation:* By *opposite angles of a cyclic quadrilateral*, (4y − 12) + (2y + 30) = 180, giving 6y + 18 = 180. Solve for y: y = (180 − 18) ÷ 6 = 162 ÷ 6 = 27. Substitute to find ∠A: a = 4 × 27° − 12° = 108° − 12° = 96° (check: ∠C = 84° and 96° + 84° = 180°). A sets ∠A = ∠C. B makes a sign slip (6y − 18 = 180). D finds ∠C instead of ∠A.

4. **[JAMB-style · Analyse]** Points P, X, and Y lie on a circle with centre O (P on the major arc XY), and lines OX and OY complete quadrilateral PXOY. If ∠XPY = 58°, what is the facing non-reflex ∠XOY, and why does PXOY fail the cyclic quadrilateral rule?
   - **A.** 122°; because only O lies on the circle
   - **B.** 116°; because vertex O sits at the centre rather than on the circumference ✓
   - **C.** 58°; because opposite angles of any dart inside a circle are equal
   - **D.** 29°; because the central angle halves the circumference angle
   - *Explanation:* Since P, X, and Y lie on the circle and O is the centre, Theorem 1 gives ∠XOY: o = 2 × p = 2 × 58° = 116°. The cyclic-quadrilateral 180° law fails because O is not on the circumference (58° + 116° = 174°). A wrongly applies 180° − 58° as if PXOY were cyclic.

5. **[WAEC-style · Apply]** WXYZ is a cyclic quadrilateral in which WX is a diameter and ∠WXZ = 27°. Calculate ∠ZYX.
   - **A.** 63°
   - **B.** 117° ✓
   - **C.** 153°
   - **D.** 90°
   - *Explanation:* Since WX is a diameter, ∠WZX = 90° (*angle in a semicircle*). In △WZX, find ∠ZWX: w = 180° − (90° + 27°) = 180° − 117° = 63°. In cyclic quadrilateral WXYZ, ∠ZYX is opposite ∠ZWX (*opposite angles of a cyclic quadrilateral*): y = 180° − 63° = 117°. A (63°) is the halfway trap—stopping at ∠ZWX without taking its supplement. C took 180° − 27°. D assumed ∠ZYX is also in a semicircle.

6. **[NECO-style · Analyse]** Which condition alone guarantees that four vertices A, B, C, and D of a convex quadrilateral ABCD are concyclic?
   - **A.** The two diagonals AC and BD have equal length
   - **B.** Adjacent angles ∠ABC + ∠BCD = 180°
   - **C.** Opposite angles ∠BAD + ∠BCD = 180° ✓
   - **D.** Opposite sides AB = CD and BC = DA
   - *Explanation:* By the converse of Theorem 2, if a pair of opposite angles of a quadrilateral adds to 180°, the quadrilateral is cyclic and its four vertices are concyclic. A holds for some non-cyclic quadrilaterals with equal diagonals. B and D hold for every parallelogram—yet a non-rectangular parallelogram has opposite angles unequal to 90° and is not cyclic.

7. **[WAEC-style · Apply]** Points E, F, G, and H lie in clockwise order on a circle with centre O, with F on the minor arc EG and H on the major arc EG. If non-reflex ∠EOG = 152°, calculate ∠EHG and ∠EFG.
   - **A.** ∠EHG = 76° and ∠EFG = 104° ✓
   - **B.** ∠EHG = 104° and ∠EFG = 76°
   - **C.** ∠EHG = 76° and ∠EFG = 76°
   - **D.** ∠EHG = 152° and ∠EFG = 28°
   - *Explanation:* Vertex H sits on the major arc facing minor arc EG (*angle at centre = 2 × angle at circumference*): h = 152° ÷ 2 = 76°. Because EFGH is cyclic, opposite angle ∠EFG satisfies *opposite angles of a cyclic quadrilateral*: f = 180° − 76° = 104°. B reverses major and minor arcs. C equates opposite angles. D forgets to halve the central angle.

8. **[JAMB-style · Understand]** A parallelogram PQRS has all four vertices lying on a circle. Which special figure must PQRS be?
   - **A.** A rhombus with 60° and 120° corners
   - **B.** A trapezium with non-parallel sides
   - **C.** A kite with only one pair of equal opposite angles
   - **D.** A rectangle ✓
   - *Explanation:* In any parallelogram, opposite angles are equal (∠P = ∠R and ∠Q = ∠S). Because it is cyclic, opposite angles also sum to 180° (∠P + ∠R = 180°), forcing 2∠P = 180° and every corner to equal 90°, which defines a rectangle.

9. **[WAEC-style · Analyse]** In cyclic quadrilateral ABCD (points in clockwise order), side AB is extended past B to E. Given exterior angle ∠CBE = 82° and ∠BDC = 35°, calculate ∠ADC and ∠ACB.
   - **A.** ∠ADC = 98° and ∠ACB = 35°
   - **B.** ∠ADC = 82° and ∠ACB = 35°
   - **C.** ∠ADC = 82° and ∠ACB = 47° ✓
   - **D.** ∠ADC = 82° and ∠ACB = 63°
   - *Explanation:* By *exterior angle of a cyclic quadrilateral = interior opposite angle*, ∠ADC = ∠CBE = 82°. Subtract ∠BDC to find ∠ADB: d = 82° − 35° = 47°. Because ∠ACB and ∠ADB both stand on chord AB in the same segment (*angles in the same segment*), ∠ACB = 47°. A confuses interior ∠ABC (98°) with opposite ∠ADC. B pairs ∠ACB with ∠BDC on the wrong chord.

10. **[NECO-style · Apply]** In cyclic quadrilateral KLMN (points in clockwise order), side MN is extended past N to P, giving exterior ∠KNP = 74°. If KL = LM, calculate ∠KLM and ∠KML.
    - **A.** ∠KLM = 106° and ∠KML = 37°
    - **B.** ∠KLM = 74° and ∠KML = 37°
    - **C.** ∠KLM = 106° and ∠KML = 74°
    - **D.** ∠KLM = 74° and ∠KML = 53° ✓
    - *Explanation:* By *exterior angle of a cyclic quadrilateral = interior opposite angle*, ∠KLM = ∠KNP = 74°. Because KL = LM, △KLM is isosceles with ∠KML = ∠MKL: m = (180° − 74°) ÷ 2 = 106° ÷ 2 = 53°. A took 180° − 74° for ∠KLM. B divided 74° by 2 directly.

11. **[WAEC-style · Analyse]** In quadrilateral PQRS, ∠P = 78° and opposite ∠R = 104°. A single circle passes through P, Q, and S. Where must vertex R lie relative to this circle?
    - **A.** Inside the circle, because ∠P + ∠R = 182° is greater than 180° ✓
    - **B.** Exactly on the circle, because 78° and 104° are close enough to 180°
    - **C.** Outside the circle, because 104° exceeds 102°
    - **D.** Inside the circle, because ∠P is less than 90°
    - *Explanation:* If R sat on the circle through P, Q, and S, opposite angles would give ∠R = 180° − 78° = 102°. Moving R inward towards chord QS makes ∠R wider (104° > 102°), pushing ∠P + ∠R above 180°, whereas moving R outside the circle shrinks ∠R below 102°.

12. **[JAMB-style · Apply]** Points A, B, C, and D lie in clockwise order around a circle, and side AB is extended past B to E. Given ∠EBC = (3x + 10)° and ∠ADC = (2x + 30)°, calculate ∠ABC.
    - **A.** 70°
    - **B.** 94°
    - **C.** 20°
    - **D.** 110° ✓
    - *Explanation:* By *exterior angle of a cyclic quadrilateral = interior opposite angle*, ∠EBC = ∠ADC, so 3x + 10 = 2x + 30 and x = 20. Substitute x = 20 to find ∠EBC: e = 3 × 20° + 10° = 60° + 10° = 70°. On straight line ABE (*angles on a straight line*): b = 180° − 70° = 110°. A stops at exterior ∠EBC. B wrongly adds the two equal angles to 180° (5x + 40 = 180). C gives x instead of ∠ABC.

---

### Part 2 · Home Investigation & 30-Mark Written Paper (Lesson 03)

**Part A · Home Investigation:** *Protractor test of rim frames vs centre-peg frames.*
You need: a compass (or circular bowl), plain paper, a pencil, a ruler, and a protractor.
1. Draw a circle of radius 7.0 cm and mark centre O.
2. Mark four unevenly spaced points P, Q, R, and S in order around the rim, draw cyclic quadrilateral PQRS, and extend side QR straight past R to T.
3. Measure interior angles ∠P, ∠Q, ∠R, ∠S and exterior angle ∠SRT with your protractor. Record ∠P + ∠R and ∠Q + ∠S.
4. Now draw a second figure inside the same circle using three rim points P, X, Y and centre O (forming Bola's non-cyclic shape PXOY with P on the major arc XY). Measure ∠XPY and the non-reflex central angle ∠XOY facing it, and record ∠XPY + ∠XOY.

Sample results table:

| Figure | First angle (°) | Facing angle (°) | Sum (°) | Exterior ∠SRT (°) | Cyclic? |
|---|---|---|---|---|---|
| Rim quad PQRS (pair P, R) | 74 | 106 | 180 | 74 | Yes |
| Rim quad PQRS (pair Q, S) | 98 | 82 | 180 | — | Yes |
| Centre-peg frame PXOY | 52 | 104 | 156 | — | No |

*What a good answer shows:* in PQRS, both opposite pairs sum to 180° within protractor tolerance (±1–2°), and exterior ∠SRT matches opposite interior ∠P (~74°); in PXOY (with ∠XPY = 52°), the facing central angle is ~104° (twice 52° by Theorem 1), so their sum is ~156° rather than 180° (whereas interior reflex ∠XOY is ~256°, giving 308° ≠ 180°). *(Note why choosing ∠XPY = 60° would be misleading: 60° + 120° = 180° happens by arithmetic coincidence only at 60°.)* A strong answer links this directly to rejecting Bola's PXOY canopy sketch on the Oke-Ado blueprint, and states one drawing error—for instance, failing to draw ray QRT straight past R caused measured ∠SRT to differ from ∠P.

---

**Part B · Written Paper (30 marks)**

**b1 · Cyclic Definitions & Exterior-Angle Proof (3 marks)**
(a) Define *concyclic points*. (b) Define a *cyclic quadrilateral*. (c) In cyclic quadrilateral PQRS, side QR is extended past R to T. Show briefly why ∠SRT = ∠SPQ.
- *Model solution:* (a) Points that all lie on the circumference of the same circle. **(1)** (b) A quadrilateral whose four vertices all lie on the circumference of a circle. **(1)** (c) On straight line QRT, ∠SRT + ∠QRS = 180° (*angles on a straight line*), and ∠SPQ + ∠QRS = 180° (*opposite angles of a cyclic quadrilateral*); hence ∠SRT = ∠SPQ. **(1)**
- *Mark scheme note:* In (b) saying "a quadrilateral inside a circle" without specifying all four vertices on the circumference scores zero.

**b2 · Formal Proof of Theorem 2 (Opposite Angles Sum to 180°) (4 marks)**
Prove that the opposite angles of a cyclic quadrilateral PQRS are supplementary.
- *Model solution:*
  - *Given:* Cyclic quadrilateral PQRS inscribed in a circle with centre O. *To Prove:* ∠P + ∠R = 180°. *Construction:* Join radii OQ and OS. **(1)**
  - *Proof:* Let central angle ∠QOS facing minor arc QRS be x, and reflex central angle ∠QOS facing major arc QPS be y. By *angle at centre = 2 × angle at circumference*, x = 2∠P and y = 2∠R. **(1)** Around centre O, x + y = 360° (*angles at a point*), so 2∠P + 2∠R = 360°. **(1)** Dividing both sides by 2 gives ∠P + ∠R = 180°. *Proved.* **(1)**
- *Mark scheme note:* Using Theorem 1 on both the major arc and minor arc (with reflex angle) is essential. Candidates who fail to mention that x + y = 360° (*angles at a point*) lose the third mark.

**b3 · Proving Four Points Are Concyclic (Converse) (4 marks)**
In convex quadrilateral ABCD, diagonals AC and BD cross at X. Given ∠DAC = 37°, ∠DCA = 48°, and ∠DBC = 37° (with A and B on the same side of CD): (a) prove that A, B, C, and D are concyclic; (b) hence calculate ∠ABC, stating reasons.
- *Model solution:* (a) Both ∠DAC and ∠DBC stand on the same segment CD on the same side and are equal (37°). **(1)** By the converse of *angles in the same segment*, points A, B, C, and D lie on the same circle (are concyclic). **(1)** (b) In △ADC (*angle sum of triangle*): d = 180° − (37° + 48°) = 180° − 85° = 95° (giving ∠ADC). **(1)** Since ABCD is cyclic, opposite angle ∠ABC is b = 180° − 95° = 85° (*opposite angles of a cyclic quadrilateral*). **(1)**
- *Mark scheme note:* In (a) simply assuming ABCD is cyclic without using ∠DAC = ∠DBC = 37° earns zero.

**b4 · Diameter + Cyclic Quadrilateral Chain (4 marks)**
PQRS is a cyclic quadrilateral in which PQ is a diameter of the circle and ∠PQS = 26°. (a) Calculate ∠PSQ and ∠QPS, giving reasons. (b) Calculate ∠QRS, giving a reason. (c) Why do many students lose the mark on part (b) by answering 64°?
- *Model solution:* (a) Since PQ is a diameter, ∠PSQ = 90° (*angle in a semicircle*). **(1)** In △PQS (*angle sum of triangle*): p = 180° − (90° + 26°) = 180° − 116° = 64° (giving ∠QPS). **(1)** (b) In cyclic quadrilateral PQRS, ∠QRS is opposite ∠QPS (*opposite angles of a cyclic quadrilateral*): r = 180° − 64° = 116°. **(1)** (c) They stop after finding ∠QPS = 64° inside △PQS instead of taking its supplement (180° − 64°) for the opposite corner R. **(1)**
- *Mark scheme note:* Error carried forward is allowed from (a) into (b), provided the reason *opposite angles of a cyclic quadrilateral* is stated.

**b5 · Algebraic Cyclic Quadrilateral & Exterior Brace (5 marks)**
In cyclic quadrilateral EFGH (points in order), ∠E = (3y + 16)° and ∠G = (5y + 4)°. Side EH is extended past H to K, forming exterior angle ∠GHK = (4y + 28)°. Calculate: (a) y; (b) ∠E and ∠G; (c) ∠F and ∠EHG.
- *Model solution:* (a) By *opposite angles of a cyclic quadrilateral*, (3y + 16) + (5y + 4) = 180, so 8y + 20 = 180. **(1)** Solve for y: y = (180 − 20) ÷ 8 = 160 ÷ 8 = 20. **(1)** (b) Substitute y = 20 into ∠E: e = 3 × 20° + 16° = 60° + 16° = 76°; and into ∠G: g = 5 × 20° + 4° = 100° + 4° = 104°. **(1)** (c) By *exterior angle of a cyclic quadrilateral = interior opposite angle*, ∠F = ∠GHK: f = 4 × 20° + 28° = 80° + 28° = 108°. **(1)** On straight line EHK (*angles on a straight line*): h = 180° − 108° = 72° (giving ∠EHG; checks with 180° − ∠F). **(1)**
- *Mark scheme note:* Setting 3y + 16 = 5y + 4 loses both marks in (a); error carried forward is permitted into (b) and (c).

**b6 · Radial Concyclic Slider Data Analysis (4 marks)**
A circle of radius 10.0 cm passes through P, Q, and S with fixed angle ∠P = 70°. A student slides the fourth vertex V₄ along a ray from O and measures ∠V₄ (opposite ∠P in quadrilateral PQV₄S):

| Position of V₄ | Distance OV₄ (cm) | Measured ∠V₄ (°) | Sum ∠P + ∠V₄ (°) |
|---|---|---|---|
| Inside the circle | 4.0 | 128 | |
| On the rim | 10.0 | | 180 |
| Outside the circle | 14.0 | 94 | |

(a) Calculate the three missing entries in the table. (b) State the rule connecting the sum ∠P + ∠V₄ with whether V₄ lies inside, on, or outside the circle through P, Q, and S.
- *Model solution:* (a) Inside sum: a = 70° + 128° = 198° **(1)**; on-rim angle ∠V₄: v = 180° − 70° = 110° **(1)**; outside sum: b = 70° + 94° = 164°. **(1)** (b) The sum exceeds 180° when V₄ is inside the circle, equals 180° when V₄ lies on the circle, and is less than 180° when V₄ sits outside the circle. **(1)**
- *Mark scheme note:* All three transitions (inside > 180°, on rim = 180°, outside < 180°) are needed in (b).

**b7 · Precautions & Cyclic-Rule Errors (3 marks)**
(a) State **two** precautions taken when checking cyclic quadrilaterals on a diagram. (b) A student sets adjacent angles ∠P + ∠Q = 180° in a general cyclic quadrilateral PQRS (where PS is not parallel to QR). State why this is wrong and which pairs truly sum to 180°.
- *Model solution:* (a) Any two, in the past tense: every one of the four vertices was verified to lie directly on the circumference before using the 180° rule **(1)**; diagonally opposite angles were paired rather than adjacent angles **(1)** (also accept: exterior angles were checked along a straight produced side rather than a bent chord). (b) Adjacent angles of a cyclic quadrilateral sum to 180° only when the opposite sides between them are parallel; in general only opposite pairs (∠P + ∠R = 180° and ∠Q + ∠S = 180°) are supplementary. **(1)**
- *Mark scheme note:* Imperative statements in (a) score zero.

**b8 · The Bridge: Oke-Ado Canopy vs Bola's Frame PXOY (3 marks)**
On the Oke-Ado stage, canopy anchors P, Q, R, and S all sit on the circular rim with ∠P = 76°, and side QR extends past R to post T. Meanwhile Bola draws inner frame PXOY touching centre peg O, with rim angle ∠XPY = 62°, and claims facing corner ∠XOY = 118°. (a) Calculate ∠QRS and exterior brace angle ∠SRT on the true canopy, stating reasons. (b) Calculate the actual facing central angle ∠XOY in PXOY and show numerically why Bola's cyclic claim fails.
- *Model solution:* (a) By *opposite angles of a cyclic quadrilateral*, ∠QRS is r = 180° − 76° = 104° **(1)**; by *exterior angle of a cyclic quadrilateral = interior opposite angle* (or *angles on a straight line*), ∠SRT = 76°. **(1)** (b) Since P, X, and Y lie on the circle and O is the centre, Theorem 1 gives facing ∠XOY: o = 2 × 62° = 124°; then 62° + 124° = 186° (not 180°, and interior reflex ∠XOY = 236° gives 62° + 236° = 298°), proving PXOY is not cyclic because O is not on the rim. **(1)**
- *Mark scheme note:* Both the correct 124° value and the explicit numerical comparison showing why 180° fails are needed for the final mark.

---

## Lesson 04 · Tangents to a Circle — Radius Perpendicularity & Equal Tangents

### Part 1 · 12 Interactive MCQs (`window.LESSON_QUIZ`)

1. **[WAEC-style · Remember]** Straight line PQ touches a circle with centre O at a single point T. Which statement is always true?
   - **A.** Radius OT is perpendicular to tangent PQ at T (∠OTQ = 90°) ✓
   - **B.** Tangent PQ meets every chord through T at 90°
   - **C.** Radius OT bisects the infinite line PQ
   - **D.** Distance PT always equals radius OT
   - *Explanation:* By *tangent ⊥ radius at point of contact*, the radius (or diameter) drawn to the point of contact meets the tangent at 90°. B is false for any chord that does not pass through O. C is impossible for an infinite straight line. D holds only at one specific position of P.

2. **[NECO-style · Apply]** From external point P, tangent PT touches a circle of centre O and radius 9 cm at T. If OP = 41 cm, calculate the length of PT.
   - **A.** 32 cm
   - **B.** 42.0 cm
   - **C.** 40 cm ✓
   - **D.** 20 cm
   - *Explanation:* Because ∠OTP = 90° (*tangent ⊥ radius at point of contact*), OP = 41 cm is the hypotenuse of right-angled △OTP. By Pythagoras' theorem: t = √(41² − 9²) = √(1681 − 81) = √1600 = 40 cm. A simply subtracted 41 − 9. B (√(41² + 9²)) mistakenly treated tangent PT as the hypotenuse. D halved the correct answer.

3. **[JAMB-style · Apply]** Tangent AB of length 21 cm touches a circle with centre O at B. If OA = 29 cm, what is the radius of the circle?
   - **A.** 8 cm
   - **B.** 35.8 cm
   - **C.** 10 cm
   - **D.** 20 cm ✓
   - *Explanation:* Radius OB is perpendicular to tangent AB at B (∠OBA = 90°), making OA = 29 cm the hypotenuse. Find radius OB: r = √(29² − 21²) = √(841 − 441) = √400 = 20 cm. A subtracts without squaring. B adds the squares instead of subtracting. C halves 20 cm.

4. **[WAEC-style · Understand]** Two tangents KM and KN are drawn from external point K to touch a circle with centre O at M and N. Which congruence rule proves KM = KN?
   - **A.** AAA, using equal angles at K
   - **B.** RHS, using ∠OMK = ∠ONK = 90°, common hypotenuse OK, and radii OM = ON ✓
   - **C.** ASA, assuming ∠MKO = ∠NKO before proving congruence
   - **D.** SSS, assuming KM = KN directly
   - *Explanation:* Joining radii OM, ON and line OK forms △OMK and △ONK, which share hypotenuse OK, have equal radii OM = ON, and have ∠OMK = ∠ONK = 90° (*tangent ⊥ radius*), proving congruence by RHS and hence KM = KN. C and D assume what is to be proved; A shows only similarity.

5. **[NECO-style · Apply]** Tangents PA and PB from external point P touch a circle with centre O at A and B. If ∠APB = 68°, calculate ∠AOB and ∠PAB.
   - **A.** ∠AOB = 112° and ∠PAB = 56° ✓
   - **B.** ∠AOB = 68° and ∠PAB = 56°
   - **C.** ∠AOB = 112° and ∠PAB = 34°
   - **D.** ∠AOB = 122° and ∠PAB = 61°
   - *Explanation:* By *tangent ⊥ radius*, ∠OAP = ∠OBP = 90°. In quadrilateral OAPB (*angle sum of quadrilateral = 360°*): o = 360° − (180° + 68°) = 360° − 248° = 112° (giving ∠AOB). Since PA = PB (*tangents from an external point are equal*), △PAB is isosceles: a = (180° − 68°) ÷ 2 = 112° ÷ 2 = 56° (giving ∠PAB). B assumes ∠AOB = ∠APB. C halves 68° instead of subtracting from 180°.

6. **[WAEC-style · Apply]** Tangents TA and TB from external point T touch a circle with centre O at A and B, and point C lies on the major arc AB. If ∠ATB = 54°, calculate ∠ACB.
   - **A.** 126°
   - **B.** 27°
   - **C.** 63° ✓
   - **D.** 54°
   - *Explanation:* Since ∠OAT = ∠OBT = 90°, find central ∠AOB in quad OATB: a = 360° − (180° + 54°) = 360° − 234° = 126°. Because C lies on the major arc facing minor arc AB (*angle at centre = 2 × angle at circumference*): c = 126° ÷ 2 = 63°. A stops at central angle ∠AOB. B wrongly halves ∠ATB directly. D sets ∠ACB = ∠ATB.

7. **[JAMB-style · Apply]** A circle is inscribed inside △XYZ, touching sides XY, YZ, and ZX at P, Q, and R respectively. Given XY = 14 cm, YZ = 16 cm, and ZX = 12 cm, calculate XP.
   - **A.** 7 cm
   - **B.** 5 cm ✓
   - **C.** 9 cm
   - **D.** 6 cm
   - *Explanation:* By *tangents from an external point are equal*, XP = XR, YP = YQ, and ZQ = ZR. Each tangent length appears twice in the perimeter, so find the semiperimeter: s = (14 + 16 + 12) ÷ 2 = 42 ÷ 2 = 21 cm. Subtract side YZ = YQ + ZQ = YP + ZR = 16 cm to get XP: a = s − 16 cm = 21 cm − 16 cm = 5 cm. A wrongly assumes P is the midpoint of XY. C calculates YP instead of XP. D halves ZX.

8. **[WAEC-style · Analyse]** In twin-tangent kite OMKN (centre O, tangent contacts M and N, external point K), which statement is **false**?
   - **A.** Symmetry line OK meets chord MN at 90°
   - **B.** Points O, M, K, and N are concyclic on a circle with diameter OK
   - **C.** ∠MKN + ∠MON = 180°
   - **D.** Diagonal MN is always equal in length to diagonal OK ✓
   - *Explanation:* Congruence △OMK ≡ △ONK ensures OK bisects ∠MKN and ∠MON and is the perpendicular bisector of MN (A). Also ∠OMK + ∠ONK = 180°, so OMKN is cyclic with diameter OK (B, C). However, as K moves farther away from O, OK grows without limit while chord MN cannot exceed 2r, so MN ≠ OK in general.

9. **[NECO-style · Apply]** Tangents PQ and PR from external point P touch a circle with centre O at Q and R. If ∠OQR = 23°, calculate ∠QPR.
   - **A.** 23°
   - **B.** 67°
   - **C.** 46° ✓
   - **D.** 134°
   - *Explanation:* By *tangent ⊥ radius*, ∠OQP = 90°, so find base angle ∠PQR: b = 90° − 23° = 67°. Since PQ = PR (*tangents from an external point are equal*), △PQR is isosceles with ∠PRQ = 67°: p = 180° − (2 × 67°) = 180° − 134° = 46°. A copies 23°. B stops at the base angle. D gives central ∠QOR (180° − 46°).

10. **[WAEC-style · Apply]** A circle with centre O has radius 12 cm. External point K lies 15 cm from O, and tangents KM and KN touch the circle at M and N. Calculate the perimeter of quadrilateral OMKN.
    - **A.** 33 cm
    - **B.** 39 cm
    - **C.** 21 cm
    - **D.** 42 cm ✓
    - *Explanation:* Since ∠OMK = 90° (*tangent ⊥ radius*), find tangent KM: k = √(15² − 12²) = √(225 − 144) = √81 = 9 cm. By *tangents from an external point are equal*, KN = 9 cm, while OM = ON = 12 cm. Perimeter of OMKN: P = (2 × 12 cm) + (2 × 9 cm) = 24 cm + 18 cm = 42 cm. A omits one radius or tangent. B adds diagonal OK instead of the two tangents. C gives only the semiperimeter.

11. **[JAMB-style · Analyse]** Tangents KM and KN from external point K touch a circle with centre O and radius 15 cm at M and N, where OK = 25 cm. Line OK intersects chord MN at X. Calculate the length of chord MN.
    - **A.** 12 cm
    - **B.** 24 cm ✓
    - **C.** 20 cm
    - **D.** 30 cm
    - *Explanation:* First find tangent KM in right-angled △OMK: k = √(25² − 15²) = √(625 − 225) = √400 = 20 cm. By kite symmetry, OK ⊥ MN and bisects MN at X, so equating two area forms of △OMK gives half-chord MX: h = (15 × 20) ÷ 25 = 300 ÷ 25 = 12 cm. Full chord MN: c = 2 × 12 cm = 24 cm. A stops at half-chord MX. C gives tangent KM. D uses diameter 2r.

12. **[WAEC-style · Apply]** Tangents PA and PB from P touch a circle with centre O at A and B. If ∠APB = (2x + 12)° and ∠AOB = (3x + 38)°, calculate x and base angle ∠PAB.
    - **A.** x = 26 and ∠PAB = 58° ✓
    - **B.** x = 26 and ∠PAB = 64°
    - **C.** x = 26 and ∠PAB = 32°
    - **D.** x = 62 and ∠PAB = 22°
    - *Explanation:* Since ∠OAP = ∠OBP = 90°, ∠APB + ∠AOB = 180°, so 5x + 50 = 180. Solve for x: x = (180 − 50) ÷ 5 = 130 ÷ 5 = 26. Find ∠APB: p = 2 × 26° + 12° = 52° + 12° = 64°. Since PA = PB, base angle ∠PAB in isosceles △PAB is: a = (180° − 64°) ÷ 2 = 116° ÷ 2 = 58°. B stops at ∠APB. C halves ∠APB instead of subtracting from 180°. D wrongly sums 5x + 50 to 360° instead of 180°.

---

### Part 2 · Home Investigation & 30-Mark Written Paper (Lesson 04)

**Part A · Home Investigation:** *String-and-plate tangent symmetry check.*
You need: a round plate or saucer (radius about 9–12 cm), plain paper, a pencil, a ruler, a drawing pin or sharp pencil tip, a piece of taut thread (about 40 cm), and a protractor.
1. Trace round the plate onto paper and find its centre O using two perpendicular chord bisectors (Lesson 01). Measure radius r.
2. Mark an external point K about 2.5r from O (say 25 cm if r = 10 cm) and measure OK.
3. Stretch the taut thread from K so it just grazes the left rim of the circle without crossing inside; mark the single contact point M. Repeat on the right side to mark N.
4. Draw straight lines KM, KN, OM, ON, and OK, plus chord MN.
5. Measure KM, KN, ∠OMK, ∠ONK, ∠MKN, ∠MON, and ∠KMN, and compare KM with √(OK² − r²).

Sample results table (plate radius r = 10.0 cm, OK = 26.0 cm):

| Quantity measured | Left side (M) | Right side (N) | Expected from geometry |
|---|---|---|---|
| Tangent length (cm) | 24.1 | 23.9 | 24.0 |
| Radius–tangent angle (°) | 90 | 89 | 90 |
| Kite angles ∠MKN + ∠MON (°) | — | — | 45 + 135 = 180 |
| Base angles ∠KMN, ∠KNM (°) | 67 | 68 | 67.5 |

*What a good answer shows:* the two tangents KM and KN match within 1–2 mm, both radius–tangent corners measure close to 90°, ∠MKN + ∠MON sums to ~180°, and chord MN has matching base angles at M and N. A strong answer connects this to the equal floodlight ducts KM = KN = 24 m from tower K on the Oke-Ado blueprint, and states one error direction—for example, letting the thread cut slightly inside the circle at M instead of grazing it made line KM a secant rather than a tangent, so measured ∠OMK fell **below** 90°.

---

**Part B · Written Paper (30 marks)**

**b1 · Tangent Rules & Kite Symmetry (3 marks)**
(a) State the angle formed between a tangent and the radius drawn to its point of contact. (b) Explain why a tangent does *not* generally make 90° with a chord drawn from the contact point. (c) State two symmetry properties of the twin-tangent kite OMKN formed by tangents KM and KN from external point K to a circle with centre O.
- *Model solution:* (a) 90° (*tangent ⊥ radius at point of contact*). **(1)** (b) Only the radius (or diameter) through the contact point runs perpendicular to the tangent; any off-centre chord turns away from the radius by a non-zero angle, making its angle with the tangent acute or obtuse rather than 90°. **(1)** (c) Any two: OK bisects ∠MKN and ∠MON · OK is the perpendicular bisector of chord MN · ∠MKN + ∠MON = 180° · △KMN is isosceles with KM = KN. **(1)**
- *Mark scheme note:* In (c) two distinct properties are needed for the mark.

**b2 · Catching the Wrong-Hypotenuse Mistake (3 marks)**
A circle with centre O has radius 12 cm, and external point P lies 20 cm from O. Bola calculates tangent length PT as √(20² + 12²) ≈ 23.3 cm. (a) Identify the geometric error in Bola's working. (b) Calculate the exact length of PT and state whether Bola's result was too high or too low.
- *Model solution:* (a) Since ∠OTP = 90° (*tangent ⊥ radius*), OP (20 cm) is the hypotenuse opposite the right angle, not tangent PT; Bola wrongly treated PT as the hypotenuse. **(1)** (b) Calculate PT correctly: t = √(20² − 12²) = √(400 − 144) = √256 = 16 cm. **(1)** Bola's 23.3 cm value is **too high** (by 7.3 cm, exceeding even OP = 20 cm). **(1)**
- *Mark scheme note:* In (b) both the 16 cm calculation and the statement "too high" earn their separate marks.

**b3 · Formal Proof: Equal Tangents from an External Point (5 marks)**
Prove that two tangents KM and KN drawn from an external point K to a circle with centre O have equal length.
- *Model solution:*
  - *Given:* Circle centre O, tangents KM and KN from external point K touching at M and N. *To Prove:* KM = KN. *Construction:* Join OM, ON, and OK. **(1)**
  - *Proof:* In △OMK and △ONK: ∠OMK = ∠ONK = 90° (*tangent ⊥ radius at point of contact*) **(1)**; OK = OK (common hypotenuse) **(1)**; OM = ON (radii of the same circle) **(1)**. Therefore △OMK ≡ △ONK (**RHS**), giving KM = KN. *Proved.* **(1)**
- *Mark scheme note:* All three RHS conditions and the named **RHS** congruence test are mandatory. Assuming ∠MKO = ∠NKO before proving congruence scores zero for the proof.

**b4 · Twin Tangents, Isosceles Radii & Major-Arc Angle (4 marks)**
Tangents PA and PB from external point P touch a circle with centre O at A and B, and point C lies on the major arc AB. Given ∠OAB = 22°, calculate with reasons: (a) ∠AOB; (b) ∠APB; (c) ∠PAB; (d) ∠ACB.
- *Model solution:* (a) Mark equal radii OA = OB, so △OAB is isosceles and ∠OBA = 22° (*base angles of isosceles triangle*); central angle ∠AOB is o = 180° − (2 × 22°) = 180° − 44° = 136°. **(1)** (b) Since ∠OAP = ∠OBP = 90° (*tangent ⊥ radius*), in quad OAPB: p = 360° − (180° + 136°) = 360° − 316° = 44°. **(1)** (c) Since ∠OAP = 90°, subtract ∠OAB: a = 90° − 22° = 68° (checks via (180° − 44°) ÷ 2 = 68°). **(1)** (d) On major arc AB (*angle at centre = 2 × angle at circumference*): c = 136° ÷ 2 = 68°. **(1)**
- *Mark scheme note:* Each part carries 1 mark with its reason; error carried forward is allowed from (a) into (b) and (d).

**b5 · Inscribed Circle Perimeter & Side Lengths (4 marks)**
A circle is inscribed inside △PQR, touching sides PQ, QR, and RP at X, Y, and Z respectively. Given PX = 6 cm, QY = 8 cm, and the perimeter of △PQR is 38 cm, calculate: (a) RZ; (b) the lengths of sides PQ, QR, and RP.
- *Model solution:* (a) By *tangents from an external point are equal*, PZ = PX = 6 cm, QX = QY = 8 cm, and RY = RZ. **(1)** The six segments sum to 38 cm, so semiperimeter: s = 38 cm ÷ 2 = 19 cm, giving RZ: z = 19 cm − (6 cm + 8 cm) = 19 cm − 14 cm = 5 cm. **(1)** (b) Side lengths: PQ is p = 6 cm + 8 cm = 14 cm, QR is q = 8 cm + 5 cm = 13 cm **(1)**, and RP is r = 5 cm + 6 cm = 11 cm (check: 14 + 13 + 11 = 38 cm). **(1)**
- *Mark scheme note:* Error carried forward from (a) into (b) is allowed. Candidates must state the equal-tangents reason in (a).

**b6 · Twin-Tangent Kite Table & Concyclic Check (5 marks)**
On a circular stage of radius r = 10.0 m (centre O), engineers check four external tangent setups from external poles K:
- Setup A: OK = 26.0 m (find KM and KN).
- Setup B: OK = 12.5 m (find KM).
- Setup C: ∠MKN = 68° (find ∠MON and base angle ∠KMN).
- Setup D: State why quadrilateral OMKN is always cyclic.

Calculate the required values, giving reasons.
- *Model solution:* Setup A: Since ∠OMK = 90°, KM is k = √(26² − 10²) = √(676 − 100) = √576 = 24 m, and KN = 24 m (*tangents from an external point are equal*). **(1)** Setup B: KM is m = √(12.5² − 10²) = √(156.25 − 100) = √56.25 = 7.5 m. **(1)** Setup C: In quad OMKN, ∠MON is o = 360° − (180° + 68°) = 360° − 248° = 112° **(1)**; in isosceles △KMN, base angle ∠KMN is b = (180° − 68°) ÷ 2 = 112° ÷ 2 = 56°. **(1)** Setup D: Opposite angles ∠OMK + ∠ONK = 90° + 90° = 180°, so by the cyclic quadrilateral converse, O, M, K, and N are concyclic (with diameter OK). **(1)**
- *Mark scheme note:* Units (m) are required in Setups A and B. In Setup D, mentioning the 90° + 90° = 180° opposite-angles sum is required.

**b7 · Tangent Precautions & Secant Grazing Error (3 marks)**
(a) State **two** precautions taken when checking tangent properties using thread and a traced circle on paper. (b) If the line cuts the circle at two distinct points M and M' (0.5 cm apart, with M, M', and K in that order along the line) instead of touching at one single point, state whether ∠OMK (to the outer ray beyond M') is 90°, less than 90°, or greater than 90°, giving a geometric reason.
- *Model solution:* (a) Any two, in the past tense: the 90° right-angle square was placed squarely at the contact point before calculating Pythagoras lengths **(1)**; the hypotenuse was confirmed to be segment OK (joining centre O to external point K), opposite the 90° angle **(1)** (also accept: equal-length tick marks were marked on both tangents from the same external point; the centre O was located accurately from two chord bisectors before drawing OM). (b) Less than 90° (or not 90°: acute at one intersection and obtuse at the other), because the 90° perpendicular from O meets the midpoint of chord MM', leaving acute base angles at M and M' (hence ∠OMK at the chord endpoint cannot be 90°). **(1)**
- *Mark scheme note:* Past tense is mandatory in (a). In (b) stating simply "not 90°" without explaining that the perpendicular hits the chord midpoint earns zero.

**b8 · The Bridge: Oke-Ado Floodlight Tower K & Pole G (3 marks)**
On the Oke-Ado circular stage (radius r = 10 m, centre O), floodlight tower K stands 26 m from O with armoured tangent ducts KM and KN, while secondary pole G has tangent rays meeting at ∠MGN = 52°. (a) Calculate the lengths of KM and KN, explaining why Bola's unequal estimates (22 m and 25 m) are impossible. (b) Calculate ∠MON and chord base angle ∠GMN for pole G.
- *Model solution:* (a) Since ∠OMK = 90° (*tangent ⊥ radius*), KM is k = √(26² − 10²) = √(676 − 100) = √576 = 24 m **(1)**; by *tangents from an external point are equal*, KN = 24 m also, disproving Bola's unequal values. **(1)** (b) In kite OMGN, ∠MON is o = 360° − (180° + 52°) = 360° − 232° = 128°, and base angle ∠GMN in isosceles △GMN is b = (180° − 52°) ÷ 2 = 128° ÷ 2 = 64°. **(1)**
- *Mark scheme note:* In (b) both 128° and 64° must be correct for the mark.

---

## Lesson 05 · The Alternate Segment Theorem & Tangent–Chord Riders

### Part 1 · 12 Interactive MCQs (`window.LESSON_QUIZ`)

1. **[WAEC-style · Remember]** Line TA is a tangent at A to circle ABC, and point C lies in the alternate (opposite) segment to ∠TAB across chord AB. By the Alternate Segment Theorem, ∠TAB equals
   - **A.** ∠ABC
   - **B.** ∠ACB ✓
   - **C.** 180° − ∠ACB
   - **D.** ∠BAC
   - *Explanation:* The angle between a tangent and a chord through the point of contact equals the angle subtended by that chord in the alternate (opposite) segment, which is ∠ACB. C is the supplementary *same-side* angle; A and D sit at the chord's endpoints rather than opposite the chord.

2. **[NECO-style · Apply]** Tangent XMY touches circle MPR at M. Chord MP forms acute ∠YMP = 59° on the Y-side, with R on the opposite major arc (X-side) and S on the same-side minor arc (Y-side). Calculate ∠MRP and ∠MSP.
   - **A.** ∠MRP = 121° and ∠MSP = 59°
   - **B.** ∠MRP = 59° and ∠MSP = 59°
   - **C.** ∠MRP = 59° and ∠MSP = 121° ✓
   - **D.** ∠MRP = 31° and ∠MSP = 149°
   - *Explanation:* Point R lies across chord MP in the opposite segment to ∠YMP, so ∠MRP = 59° (*angle in alternate segment*). Because MRPS is cyclic, opposite angle ∠MSP is: s = 180° − r = 180° − 59° = 121°. A makes Bola's classic same-side error. B equates both segments. D wrongly subtracts from 90°.

3. **[WAEC-style · Apply]** Line PQR is a tangent to circle QST at Q, with chord QS forming ∠RQS = 53° on the R-side and T lying in the alternate segment (P-side). If ∠QST = 68°, calculate ∠SQT.
   - **A.** 59° ✓
   - **B.** 53°
   - **C.** 68°
   - **D.** 61°
   - *Explanation:* By *angle in alternate segment*, ∠QTS = ∠RQS = 53°. In △QST (*angle sum of triangle*): q = 180° − (53° + 68°) = 180° − 121° = 59°. B stops at ∠QTS. C copies ∠QST. D makes an arithmetic error subtracting from 180°.

4. **[JAMB-style · Understand]** In proving the Alternate Segment Theorem for tangent TA and chord AB, a diameter AD is drawn and BD is joined. Which three theorems form the proof?
   - **A.** Tangent ⊥ radius; opposite angles of cyclic quad; vertically opposite angles
   - **B.** Tangent ⊥ radius (90°); angle in a semicircle (90°); angles in the same segment ✓
   - **C.** Equal tangents; base angles of isosceles triangle; exterior angle of triangle
   - **D.** Perpendicular from centre bisects chord; Pythagoras; angle at centre = 2 × rim
   - *Explanation:* Diameter AD gives ∠DAT = 90° (*tangent ⊥ radius*), so ∠TAB = 90° − ∠DAB. Also ∠ABD = 90° (*angle in a semicircle*), leaving ∠ADB = 90° − ∠DAB = ∠TAB. Finally, ∠ADB = ∠ACB (*angles in the same segment*).

5. **[WAEC-style · Apply]** KL is a diameter of circle KLM, and tangent PKQ touches the circle at K (with M on the Q-side of KL). If ∠MKL = 38°, calculate ∠QKM and ∠KLM.
   - **A.** ∠QKM = 38° and ∠KLM = 52°
   - **B.** ∠QKM = 52° and ∠KLM = 38°
   - **C.** ∠QKM = 142° and ∠KLM = 38°
   - **D.** ∠QKM = 52° and ∠KLM = 52° ✓
   - *Explanation:* Since diameter KL meets tangent PKQ at 90° (*tangent ⊥ radius*): q = 90° − k = 90° − 38° = 52° (giving ∠QKM). Across chord KM, L sits in the alternate segment to ∠QKM, so ∠KLM = 52° (also confirmed by semicircle ∠KML = 90°). A copies 38° for ∠QKM; B swaps the two angles; C takes 180° − 38°.

6. **[NECO-style · Apply]** Tangents PA and PB from external point P touch a circle at A and B. Chord AC is drawn parallel to tangent PB, with C on the major arc AB. If ∠APB = 46°, calculate ∠ABC.
   - **A.** 67°
   - **B.** 88°
   - **C.** 113°
   - **D.** 46° ✓
   - *Explanation:* Since PA = PB (*tangents from an external point are equal*), △PAB is isosceles: a = (180° − 46°) ÷ 2 = 134° ÷ 2 = 67° (giving ∠PBA). Since AC ∥ PB, ∠BAC = 67° (*alternate interior angles*), and by *angle in alternate segment*, ∠ACB = ∠PBA = 67°. In △ABC: b = 180° − (67° + 67°) = 180° − 134° = 46°. A stops at ∠BAC or ∠ACB. B subtracts from 200° or doubles 44°. C gives 180° − 67°.

7. **[WAEC-style · Apply]** Circle DEF has centre O and tangent GDT touching at D, with T on the minor-arc side of chord DE and F on the major arc DE. Given ∠ODE = 29°, calculate ∠TDE and ∠DFE.
   - **A.** ∠TDE = 61° and ∠DFE = 61° ✓
   - **B.** ∠TDE = 29° and ∠DFE = 61°
   - **C.** ∠TDE = 61° and ∠DFE = 119°
   - **D.** ∠TDE = 58° and ∠DFE = 29°
   - *Explanation:* Radius OD is perpendicular to tangent GDT (*tangent ⊥ radius*): t = 90° − d = 90° − 29° = 61°. Since F lies in the opposite segment across chord DE from ray DT, *angle in alternate segment* gives ∠DFE = 61° (checking via isosceles radii: central ∠DOE = 122°, so 122° ÷ 2 = 61°). B confuses ∠ODE with ∠TDE; C takes the same-segment supplement.

8. **[JAMB-style · Analyse]** Points A, C, B, and D lie in clockwise order on a circle, with A at the bottom. Tangent XAY touches the circle at A (X to the left, Y to the right), and chord AB slopes up-left so obtuse ∠YAB = 118°, leaving C on the minor arc AB (X-side) and D on the major arc AB (Y-side). Which circumference angle equals 118°?
   - **A.** ∠ADB
   - **B.** ∠ABD
   - **C.** ∠ACB ✓
   - **D.** ∠DAB
   - *Explanation:* First find adjacent acute angle ∠XAB: a = 180° − x = 180° − 118° = 62°. Point D sits on the Y-side (alternate to ∠XAB), so ∠ADB = 62°. Cyclic quad ACBD then gives minor-arc angle ∠ACB: c = 180° − 62° = 118° (so obtuse ∠YAB equals ∠ACB in its opposite segment on the X-side). A gives the 62° partner.

9. **[WAEC-style · Understand]** Tangent TMU touches circle MPR at M, and point P sits close to M on the U-side so that ∠UMP = 14°. Point R lies on the major arc (T-side) and S lies on the small minor arc between M and P (U-side). Why can ∠MSP **not** equal 14°?
   - **A.** Because S lies on the same side of chord MP as ray MU, forcing ∠MSP to open wide to 166° while the 14° angle sits across the chord at ∠MRP ✓
   - **B.** Because ∠MSP must always equal 90°
   - **C.** Because chord MP is too short for the theorem to apply
   - **D.** Because ∠MRP and ∠MSP are always equal
   - *Explanation:* Moving P closer to M tilts chord MP towards tangent MU, shrinking ∠UMP to 14° while squeezing the minor arc into a nearly flat arc so ∠MSP opens to 180° − 14° = 166°. The equal 14° angle always sits across the chord in the opposite segment at R.

10. **[NECO-style · Apply]** Tangent EF touches circle FGH at F, with E and H on opposite sides of chord FG. If ∠EFG = 67° and ∠FGH = 55°, calculate ∠GFH.
    - **A.** 67°
    - **B.** 55°
    - **C.** 122°
    - **D.** 58° ✓
    - *Explanation:* Because E and H lie on opposite sides of chord FG, *angle in alternate segment* gives ∠FHG = ∠EFG = 67°. In △FGH (*angle sum of triangle*): f = 180° − (67° + 55°) = 180° − 122° = 58°. A stops at ∠FHG. B copies ∠FGH. C stops at 67° + 55°.

11. **[JAMB-style · Analyse]** Line AT is a tangent at A to circle ABC, with C in the alternate segment to ∠TAB across chord AB. Given ∠TAB = (2x + 18)°, ∠ACB = (3x − 7)°, and ∠ABC = (x + 32)°, calculate ∠BAC.
    - **A.** 68°
    - **B.** 57°
    - **C.** 55° ✓
    - **D.** 25°
    - *Explanation:* By *angle in alternate segment*, ∠ACB = ∠TAB, so 3x − 7 = 2x + 18, giving x = 25. Find ∠ACB: c = 3 × 25° − 7° = 75° − 7° = 68°. Find ∠ABC: b = 25° + 32° = 57°. In △ABC (*angle sum of triangle*): a = 180° − (68° + 57°) = 180° − 125° = 55°. A stops at ∠ACB; B gives ∠ABC; D gives x.

12. **[WAEC-style · Apply]** In circle PQR with centre O, tangent SPT touches at P, with R on the opposite side of chord PQ from ray PT. Given ∠PRQ = 49° and ∠QPR = 74°, calculate ∠TPQ and non-reflex ∠POQ.
    - **A.** ∠TPQ = 74° and ∠POQ = 98°
    - **B.** ∠TPQ = 49° and ∠POQ = 98° ✓
    - **C.** ∠TPQ = 57° and ∠POQ = 114°
    - **D.** ∠TPQ = 49° and ∠POQ = 131°
    - *Explanation:* Across chord PQ, R lies in the alternate segment to ∠TPQ, so ∠TPQ = ∠PRQ = 49° (*angle in alternate segment*). By *angle at centre = 2 × angle at circumference*: o = 2 × 49° = 98° (giving ∠POQ). A uses ∠QPR instead of ∠PRQ; C uses the third angle ∠PQR = 57°; D sets ∠POQ = 180° − 49°.

---

### Part 2 · Home Investigation & 30-Mark Written Paper (Lesson 05)

**Part A · Home Investigation:** *Paper-wedge sweep across the chord.*
You need: a compass (or round plate), plain paper, scissors, a ruler, a sharp pencil, and a protractor.
1. Draw a circle of radius 7.0 cm on paper and draw a horizontal tangent TMU touching the bottom of the circle at M.
2. Draw chord MP sloping up to the right so that acute ∠UMP = 55°. Mark a point R on the opposite major arc (left side of MP) and a point S on the minor arc (right side of MP).
3. On a scrap piece of paper, cut out an exact 55° triangular wedge that fits snugly inside the corner between tangent MU and chord MP.
4. Physically slide your 55° paper wedge across chord MP and test whether it fits exactly onto ∠MRP and onto ∠MSP.
5. Repeat with two other chord tilts (say ∠UMP = 35° and 72°), measuring ∠MRP, ∠MSP, and obtuse ∠TMP with your protractor.

Sample results table:

| Chord tilt | ∠UMP (°) | Wedge fits ∠MRP? | Measured ∠MRP (°) | Measured ∠MSP (°) | Obtuse ∠TMP (°) |
|---|---|---|---|---|---|
| Shallow | 35 | Yes | 35 | 145 | 145 |
| Medium | 55 | Yes | 55 | 125 | 125 |
| Steep | 72 | Yes | 72 | 108 | 108 |

*What a good answer shows:* the cut-out 55° wedge matches ∠MRP cleanly regardless of where R sits on the opposite arc, while ∠MSP on the same side is always supplementary (180° − ∠UMP) and matches obtuse ∠TMP instead. A strong answer connects this directly to catching Bola's 116° vs 64° mistake on the Oke-Ado roof truss, and names a practical error—for example, drawing line TMU slightly slanted instead of grazing horizontally at M changed ∠UMP relative to ∠MRP by ~2°.

---

**Part B · Written Paper (30 marks)**

**b1 · Statement, Finger Check & Opposite-Segment Sum (3 marks)**
(a) State the Alternate Segment Theorem and give its standard WAEC bracketed reason. (b) Describe the two-step "finger-on-the-angle, cross-the-chord" method for spotting the equal circumference angle on any rotated diagram. (c) For chord MP dividing a circle into two segments containing rim points R and S on opposite sides, explain why ∠MRP + ∠MSP = 180°.
- *Model solution:* (a) The angle between a tangent and a chord drawn through the point of contact equals the angle subtended by that chord in the alternate (opposite) segment (*angle in alternate segment*). **(1)** (b) Place one finger inside the angle formed by the tangent and the chord; then step straight across that chord to the circumference angle formed by lines from its two endpoints. **(1)** (c) Points M, R, P, and S all lie on the circumference, so MRPS is a cyclic quadrilateral and opposite angles ∠MRP and ∠MSP sum to 180° (*opposite angles of a cyclic quadrilateral*). **(1)**
- *Mark scheme note:* In (a) "angle in alternate segment" must be written. In (b) crossing *onto the opposite side of the chord* is essential.

**b2 · Acute vs Obtuse Tangent Sweep (3 marks)**
Tangent TMU touches circle MRPS at M. Chord MP forms acute ∠UMP = 64°, with R on the major arc (T-side) and S on the minor arc (U-side). Calculate, with reasons: (a) ∠TMP; (b) ∠MRP; (c) ∠MSP.
- *Model solution:* (a) On straight line TMU (*angles on a straight line*): t = 180° − 64° = 116° (giving ∠TMP). **(1)** (b) Across chord MP, R lies in the alternate segment to ∠UMP, so ∠MRP = 64° (*angle in alternate segment*). **(1)** (c) Since MRPS is cyclic (*opposite angles of a cyclic quadrilateral*): s = 180° − 64° = 116° (also equals obtuse ∠TMP by *angle in alternate segment*). **(1)**
- *Mark scheme note:* Every part requires both the degree value and its bracketed reason. Swapping 64° and 116° in (b) and (c) loses both marks.

**b3 · Formal Proof of the Alternate Segment Theorem (5 marks)**
Prove that the angle between a tangent TMU at M and chord MP equals the angle ∠MRP subtended by MP in the alternate segment (take acute ∠UMP).
- *Model solution:*
  - *Given:* Circle with tangent TMU at M, chord MP, and point R in the alternate segment to ∠UMP. *To Prove:* ∠UMP = ∠MRP. *Construction:* Draw diameter MD through centre O, and join D to P. **(1)**
  - *Proof:* ∠UMD = 90° (*tangent ⊥ radius at point of contact*), so ∠UMP = 90° − ∠DMP. **(1)** Since MD is a diameter, ∠MPD = 90° (*angle in a semicircle*). **(1)** In △MPD (*angle sum of triangle*), ∠MDP = 90° − ∠DMP, hence ∠UMP = ∠MDP. **(1)** Since D and R lie on the same side of chord MP, ∠MRP = ∠MDP (*angles in the same segment*), so ∠UMP = ∠MRP. *Proved.* **(1)**
- *Mark scheme note:* Drawing diameter MD and chaining the two 90° steps (*tangent ⊥ radius* and *angle in a semicircle*) plus *angles in the same segment* is the expected WAEC proof. Assuming ∠UMP = ∠MRP or testing with numerical degrees scores zero.

**b4 · Twin Tangents + Parallel Chord Proof Rider (4 marks)**
Tangents PA and PB from external point P touch a circle at A and B. Chord AC is drawn parallel to tangent PB, with C on the major arc AB. Given ∠APB = 52°: (a) find ∠PBA with a reason; (b) prove that △ABC is isosceles, stating reasons for every angle; (c) calculate ∠ABC.
- *Model solution:* (a) Since PA = PB (*tangents from an external point are equal*), △PAB is isosceles: a = (180° − 52°) ÷ 2 = 128° ÷ 2 = 64° (giving ∠PBA). **(1)** (b) Since AC ∥ PB, ∠BAC = ∠PBA = 64° (*alternate interior angles*, transversal AB). **(1)** Also, C sits in the alternate segment to ∠PBA across chord AB, so ∠ACB = ∠PBA = 64° (*angle in alternate segment*); hence ∠BAC = ∠ACB, making BA = BC and △ABC isosceles. *Proved.* **(1)** (c) In △ABC (*angle sum of triangle*): b = 180° − (64° + 64°) = 180° − 128° = 52°. **(1)**
- *Mark scheme note:* In (b) stating "△ABC is isosceles" without proving *two specific angles* (∠BAC and ∠ACB) are equal earns zero for that part.

**b5 · Centre + Radii + Alternate Segment Rider (5 marks)**
O is the centre of circle PQR, and tangent SRT touches the circle at R (with T on the minor-arc side of chord PR and Q on the major arc PR). Given ∠OPR = 26° and ∠QRP = 44°, calculate with reasons: (a) ∠ORP and ∠TRP; (b) ∠PQR; (c) ∠QPR and ∠ORQ.
- *Model solution:* (a) Equal radii OP = OR make △OPR isosceles, so ∠ORP = 26° (*base angles of isosceles triangle*). **(1)** Since ∠ORT = 90° (*tangent ⊥ radius*), subtract: t = 90° − 26° = 64° (giving ∠TRP). **(1)** (b) Across chord PR, Q lies in the alternate segment to ∠TRP, so ∠PQR = 64° (*angle in alternate segment*). **(1)** (c) In △PQR (*angle sum of triangle*): p = 180° − (64° + 44°) = 180° − 108° = 72° (giving ∠QPR). **(1)** Subtract ∠ORP from ∠QRP to find ∠ORQ: k = 44° − 26° = 18° (checks in △PQR: 64° + 44° + 72° = 180°). **(1)**
- *Mark scheme note:* Error carried forward is allowed throughout if reasons are stated cleanly. Note that in (c) checking ∠QPR via 180° − (64° + 44°) = 72° uses all positive triangle angles.

**b6 · Alternate-Segment Sweep Verification Table (4 marks)**
Copy and complete the table for tangent TMU at M, with point R on the opposite side of chord MP from ray MU and point S on the same side as ray MU:

| Chord | ∠UMP (°) | Alternate-segment ∠MRP (°) | Same-side ∠MSP (°) | Obtuse ∠TMP (°) |
|---|---|---|---|---|
| 1 | 42 | | | |
| 2 | | 73 | | |
| 3 | | | 131 | |
| 4 | 90 | | 90 | 90 |

(State also what special chord MP is in Row 4.)
- *Model solution:* Row 1: ∠MRP = 42°, ∠MSP = 138°, ∠TMP = 138°. **(1)** Row 2: ∠UMP = 73°, ∠MSP = 107°, ∠TMP = 107°. **(1)** Row 3: ∠MRP = 49°, ∠UMP = 49°, ∠TMP = 131°. **(1)** Row 4: ∠MRP = 90°; chord MP passes through the centre O and is a **diameter** of the circle. **(1)**
- *Mark scheme note:* All entries in each row must be correct to earn that row's mark; in Row 4 both "90°" and "diameter" are required.

**b7 · Diagram Precautions & Secant Limitation (3 marks)**
(a) State **two** precautions taken when applying the Alternate Segment Theorem to complex diagrams. (b) Explain why the theorem fails if line TMU cuts through the circle at M and another rim point V (making TMU a secant rather than a tangent).
- *Model solution:* (a) Any two, in the past tense: the chord dividing the circle was traced from the point of contact before locating the circumference angle **(1)**; the target vertex was confirmed to lie on the opposite side of that chord from the given tangent ray **(1)** (also accept: the touching line was checked to be a true tangent at that chord's endpoint rather than a secant). (b) A secant does not meet the radius OM at 90°, so the diameter-proof step ∠UMD = 90° fails and ∠UMP no longer equals ∠MRP. **(1)**
- *Mark scheme note:* In (b) saying "because it cuts twice" without linking to the loss of the 90° tangent–radius property earns nothing.

**b8 · The Bridge: Oke-Ado Roof Truss (64° vs 116°) (3 marks)**
On the Oke-Ado circular stage blueprint, safety rail tangent TMU touches at M and meets steel tie-chord MP at ∠UMP = 64°. Truss corner R sits on the opposite major arc with ∠MPR = 51°, while corner S sits on the minor arc on the U-side. (a) Calculate truss angles ∠MRP and ∠RMP, giving reasons. (b) Calculate ∠MSP and explain why Bola wrongly assigned 116° to R.
- *Model solution:* (a) Across chord MP, R lies in the opposite segment to ∠UMP, so ∠MRP = 64° (*angle in alternate segment*). **(1)** In △MRP (*angle sum of triangle*): m = 180° − (64° + 51°) = 180° − 115° = 65° (giving ∠RMP). **(1)** (b) Since MRPS is cyclic, ∠MSP is s = 180° − 64° = 116° (*opposite angles of a cyclic quadrilateral*); Bola wrongly equated ∠UMP to the angle on the *same* side of chord MP (giving 64° to S and 116° to R) instead of crossing into the alternate segment. **(1)**
- *Mark scheme note:* In (b) both 116° for ∠MSP and identifying Bola's same-side segment mistake are required.

---

## Lesson 06 · Intersecting Chords, Tangent–Secant & Arc–Chord Links (JAMB Focus)

### Part 1 · 12 Interactive MCQs (`window.LESSON_QUIZ`)

1. **[WAEC-style · Remember]** Two chords AB and CD intersect internally at point X inside a circle. Which equation is always true?
   - **A.** AX + XB = CX + XD
   - **B.** AX · XC = BX · XD
   - **C.** AX · XB = CX · XD ✓
   - **D.** AB² = CX · XD
   - *Explanation:* By similar triangles △AXC ~ △DXB, the products of the two parts of each chord measured from the junction X are equal: AX · XB = CX · XD. A repeats Bola's addition mistake; B mixes segments from two different chords; D applies to an external tangent squared rather than an internal chord.

2. **[JAMB-style · Apply]** Chords PQ and RS intersect inside a circle at X. Given PX = 9 cm, XQ = 4 cm, and RX = 6 cm, calculate the total length of chord RS.
   - **A.** 6 cm
   - **B.** 13 cm
   - **C.** 7 cm
   - **D.** 12 cm ✓
   - *Explanation:* Use intersecting chords (PX · XQ = RX · XS) to find XS: s = (9 × 4) ÷ 6 = 36 ÷ 6 = 6 cm. Add RX + XS for the total length of RS: c = 6 cm + 6 cm = 12 cm. A stops at XS without adding RX. B adds 9 + 4 = 13 directly. C takes 13 − 6.

3. **[JAMB-style · Apply]** Chords AB and CD cross internally at X. Given AX = 4 cm, XB = 10 cm, total chord CD = 13 cm, and CX < XD, calculate CX.
   - **A.** 8 cm
   - **B.** 5 cm ✓
   - **C.** 6.5 cm
   - **D.** 4 cm
   - *Explanation:* Let CX = x and XD = 13 − x. By intersecting chords, x(13 − x) = 4 × 10 = 40, giving x² − 13x + 40 = 0 and (x − 5)(x − 8) = 0. Since CX is the shorter segment: c = 13 cm − 8 cm = 5 cm (check: 5 × 8 = 40). A picks the larger root XD instead of CX. C halves CD. D assumes CX = AX.

4. **[JAMB-style · Apply]** From external point P, tangent PT touches a circle at T and secant PAB cuts the circle at A and B (with A between P and B). Given PA = 3 cm and AB = 9 cm, calculate PT.
   - **A.** 6 cm ✓
   - **B.** 5.2 cm
   - **C.** 18 cm
   - **D.** 3 cm
   - *Explanation:* First add the outer segment and inner chord to get the whole secant PB: b = 3 cm + 9 cm = 12 cm. Apply PT² = PA · PB: t = √(3 × 12) = √36 = 6 cm. B (√27 ≈ 5.2 cm) is the classic outer-times-inner trap (3 × 9 instead of 3 × 12). C forgets the square root and halves 36.

5. **[NECO-style · Apply]** From external point P, tangent PT = 10 cm touches a circle at T, and secant PQR cuts the circle at Q and R with outer segment PQ = 5 cm. Calculate the length of chord QR.
   - **A.** 20 cm
   - **B.** 25 cm
   - **C.** 15 cm ✓
   - **D.** 2 cm
   - *Explanation:* Using PT² = PQ · PR, find the whole secant PR: w = 10² ÷ 5 = 100 ÷ 5 = 20 cm. Subtract outer segment PQ to obtain chord QR: c = 20 cm − 5 cm = 15 cm. A stops at whole secant PR. B adds PQ instead of subtracting it. D divides 10 by 5 without squaring PT.

6. **[JAMB-style · Apply]** Two secants PAB and PCD meet outside a circle at P. Given PA = 4 cm, chord AB = 11 cm, and PC = 5 cm, calculate the inner chord CD.
   - **A.** 12 cm
   - **B.** 8.8 cm
   - **C.** 3.8 cm
   - **D.** 7 cm ✓
   - *Explanation:* Find whole secant PB: b = 4 cm + 11 cm = 15 cm. Use PA · PB = PC · PD for whole secant PD: d = (4 × 15) ÷ 5 = 60 ÷ 5 = 12 cm. Subtract outer segment PC for chord CD: c = 12 cm − 5 cm = 7 cm. A stops at whole secant PD. B and C multiply PA by inner chord AB (4 × 11) instead of whole secant PB.

7. **[WAEC-style · Understand]** To prove AX · XB = CX · XD for chords AB and CD crossing inside a circle at X, chords AC and BD are drawn. Why is △AXC similar to △DXB?
   - **A.** By AAA: ∠CAX = ∠BDX (angles in the same segment) and ∠AXC = ∠DXB (vertically opposite) ✓
   - **B.** By RHS: both triangles are right-angled at X
   - **C.** By SSS: the chords are always bisected at X
   - **D.** Because AB and CD are always equal in length
   - *Explanation:* Joining AC and BD shows ∠CAX = ∠BDX (*angles in the same segment* standing on chord BC) and ∠AXC = ∠DXB (*vertically opposite angles*), so the third angles match too, proving △AXC ~ △DXB (AAA) and giving AX/DX = CX/BX.

8. **[NECO-style · Understand]** Why does the tangent–secant theorem use the **whole** distance PF rather than the inner chord EF in PT² = PE · PF?
   - **A.** Because ∠PTF is always 90°
   - **B.** Because △PTE is similar to the whole triangle △PFT, whose side facing ∠PTE is PF ✓
   - **C.** Because EF is curved rather than straight
   - **D.** Because PE and EF always have equal lengths
   - *Explanation:* By *angle in alternate segment*, ∠PTE = ∠PFT, and ∠P is shared by △PTE and △PFT. Thus △PTE ~ △PFT (AAA), giving PT/PF = PE/PT and hence PT² = PE · PF.

9. **[JAMB-style · Apply]** Two points on the rim of a circular brass tray of radius 14 cm subtend a central angle of 90°. Taking π = 22/7, calculate the minor arc length and the straight chord length (to 1 d.p. for the chord).
   - **A.** Arc = 22 cm and chord = 14.0 cm
   - **B.** Arc = 44 cm and chord = 19.8 cm
   - **C.** Arc = 22 cm and chord = 19.8 cm ✓
   - **D.** Arc = 22 cm and chord = 28.0 cm
   - *Explanation:* First find full circumference: C = 2 × ((22 ÷ 7) × 14 cm) = 2 × 44 cm = 88 cm. Minor arc length: s = (90° ÷ 360°) × 88 cm = 0.25 × 88 cm = 22 cm. Half-angle is 45°, so chord length: c = (2 × 14 cm) × sin(45°) = 28 cm × sin(45°) = 28 cm × 0.7071 = 19.8 cm. A uses radius 14 cm for the chord. B uses 180° for the arc. D uses diameter 28 cm for the chord.

10. **[JAMB-style · Apply]** Diameter AB of a circle cuts a perpendicular chord CD at M. If AM = 4 cm and MB = 16 cm, calculate the full length of chord CD.
    - **A.** 8 cm
    - **B.** 10 cm
    - **C.** 20 cm
    - **D.** 16 cm ✓
    - *Explanation:* Because diameter AB is perpendicular to CD, it bisects CD so CM = MD. By intersecting chords, CM² = AM · MB, so half-chord CM is: h = √(4 × 16) = √64 = 8 cm. Full chord CD: c = 2 × 8 cm = 16 cm. A stops at half-chord CM. B gives the radius (20 ÷ 2). C gives the diameter (4 + 16).

11. **[WAEC-style · Analyse]** From external point P at distance d from centre O of a circle of radius r, a secant passes straight through O, cutting the near rim at E and the far rim at F. Which expression equals PT² for a tangent PT from P?
    - **A.** d² + r²
    - **B.** d² − r² ✓
    - **C.** 2dr − 2r²
    - **D.** (d + r)²
    - *Explanation:* The outer segment is PE = d − r and the whole secant is PF = d + r. Thus PT² = PE · PF = (d − r)(d + r) = d² − r², which agrees directly with Pythagoras' theorem in right-angled △OTP (Lesson 04). C is the outer-times-inner trap (d − r)(2r).

12. **[JAMB-style · Apply]** An arc of a circle of radius 12 cm has length 8π cm. Calculate the central angle θ subtended by the arc and the straight chord length (to 1 d.p.).
    - **A.** θ = 120° and chord = 20.8 cm ✓
    - **B.** θ = 120° and chord = 24.0 cm
    - **C.** θ = 60° and chord = 12.0 cm
    - **D.** θ = 240° and chord = 20.8 cm
    - *Explanation:* Full circumference is 2π × 12 = 24π cm, so central angle θ is: a = (8 ÷ 24) × 360° = (1 ÷ 3) × 360° = 120°. Half-angle is 60°, giving chord length: c = (2 × 12 cm) × sin(60°) = 24 cm × sin(60°) = 24 cm × 0.8660 = 20.8 cm. B uses the diameter instead of multiplying by sin 60°. C divides 8π by 48π or confuses chord with radius.

---

### Part 2 · Home Investigation & 30-Mark Written Paper (Lesson 06)

**Part A · Home Investigation:** *Bowl-rim intersecting chords & external secants check.*
You need: a large round plastic bowl or tray (diameter about 18–22 cm), plain paper, a pencil, and a 30 cm ruler.
1. Trace round the bowl on plain paper.
2. Draw two crossing chords AB and CD meeting at an arbitrary interior point X (avoiding the exact middle). Measure AX, XB, CX, and XD to the nearest 0.1 cm, and compute AX × XB and CX × XD.
3. Repeat with a second pair of crossing chords EF and GH meeting at another interior point Y.
4. Now pick an external point P roughly 6 cm outside the circle, draw two secants PEF and PGH cutting the rim twice, and measure PE, EF, PF (= PE + EF), PG, GH, and PH (= PG + GH). Compare PE × PF against PG × PH, and also compare against the wrong product PE × EF.

Sample results table (bowl diameter 20.0 cm):

| Mode & Trial | Part 1 (cm) | Part 2 (cm) | Product 1 (cm²) | Part 3 (cm) | Part 4 (cm) | Product 2 (cm²) |
|---|---|---|---|---|---|---|
| Internal X (AB, CD) | AX = 5.0 | XB = 12.0 | 60.0 | CX = 6.0 | XD = 10.0 | 60.0 |
| Internal Y (EF, GH) | EY = 4.0 | YF = 14.0 | 56.0 | GY = 7.0 | YH = 8.0 | 56.0 |
| External P (secants) | PE = 5.0 | PF = 18.0 | 90.0 | PG = 6.0 | PH = 15.0 | 90.0 |

*What a good answer shows:* the two internal area products match closely (typically within 1–2 cm² from millimetre rounding), showing that chord pieces multiply rather than add (5 + 12 = 17 ≠ 6 + 10 = 16); and outside at P, PE × PF matches PG × PH whereas PE × EF (5.0 × 13.0 = 65.0 cm²) is much too small. A strong answer links this to Uncle Musa's buried floor conduits and external secant pipe on the Oke-Ado stage, and notes one error—for instance, reading a chord end slightly inside the thick pencil line made both products differ by ~2 cm².

---

**Part B · Written Paper (30 marks)**

**b1 · Intersecting Chords vs Whole-Secant Rule (3 marks)**
(a) Write the length equations for (i) two chords AB and CD intersecting internally at X, and (ii) a tangent PT and secant PEF meeting externally at P. (b) Explain why computing PT² = PE × EF is wrong when PE = 4 m and EF = 5 m.
- *Model solution:* (a) (i) AX · XB = CX · XD **(1)**; (ii) PT² = PE · PF, where PF = PE + EF. **(1)** (b) EF (5 m) is only the inner chord segment inside the circle; the rule requires multiplying the outer segment PE (4 m) by the **whole** distance PF (9 m) from P to the far circumference point F. **(1)**
- *Mark scheme note:* In (a)(ii) writing PT² = PE · PF without defining PF (or clearly showing PF as whole secant) loses the second mark if ambiguous.

**b2 · Proof of Internal Intersecting Chords (4 marks)**
Two chords AB and CD intersect inside a circle at X. Prove by similar triangles that AX · XB = CX · XD.
- *Model solution:*
  - *Construction:* Join AC and BD. **(1)**
  - *Proof:* In △AXC and △DXB, ∠CAX = ∠BDX (*angles in the same segment* on chord BC) **(1)**, and ∠AXC = ∠DXB (*vertically opposite angles*), so the third angles match and △AXC ~ △DXB (**AAA**). **(1)** Corresponding sides are proportional: AX/DX = CX/BX; cross-multiplying gives AX · XB = CX · XD. *Proved.* **(1)**
- *Mark scheme note:* Naming the specific equal angles with bracketed reasons and matching corresponding sides in the ratio is required for full marks.

**b3 · Proof of Tangent–Secant Rule & Quadratic Split (5 marks)**
(a) From external point P, tangent PT touches a circle at T and secant PEF cuts it at E and F. Prove that PT² = PE · PF. (b) Chords PQ and RS intersect inside a circle at X. Given PX = 6 cm, XQ = 12 cm, total chord RS = 17 cm, and RX < XS, calculate RX and XS.
- *Model solution:* (a) Join TE and TF. In △PTE and △PFT: ∠P is common **(1)**, and ∠PTE = ∠PFT (*angle in alternate segment* on chord TE), so △PTE ~ △PFT (**AAA**). **(1)** Therefore PT/PF = PE/PT, giving PT² = PE · PF. *Proved.* **(1)** (b) Let RX = x and XS = 17 − x. By intersecting chords, x(17 − x) = 6 × 12 = 72, giving x² − 17x + 72 = 0 and (x − 8)(x − 9) = 0. **(1)** Since RX < XS, RX = 8 cm and XS: s = 17 cm − 8 cm = 9 cm. **(1)**
- *Mark scheme note:* In (a) citing *angle in alternate segment* is mandatory. In (b) swapping RX and XS violates RX < XS and loses the last mark.

**b4 · Chained Tangent–Secant & Secant–Secant Calculation (4 marks)**
From external point P, tangent PT = 12 cm touches a circle at T. Secant PAB has outer segment PA = 8 cm, and secant PCD has inner chord CD = 10 cm (with C between P and D). Calculate: (a) whole secant PB and inner chord AB; (b) outer segment PC.
- *Model solution:* (a) By PT² = PA · PB, whole secant PB is: b = 12² ÷ 8 = 144 ÷ 8 = 18 cm. **(1)** Subtract outer segment PA to find chord AB: c = 18 cm − 8 cm = 10 cm. **(1)** (b) Let PC = x, so PD = x + 10. Using PC · PD = PT² gives x(x + 10) = 144, or x² + 10x − 144 = 0. **(1)** Factorising gives (x + 18)(x − 8) = 0; since length is positive, PC = 8 cm (check: 8 × (8 + 10) = 8 × 18 = 144). **(1)**
- *Mark scheme note:* Rejecting the negative root x = −18 explicitly or choosing positive length earns the final mark. Error carried forward from (a) applies if PT² was computed wrongly.

**b5 · Arc Length, Chord Length & Centre Distance (5 marks)**
On a circular stage model of radius r = 21 cm, two rim pegs A and B subtend central angle θ = 120° at O. Taking π = 22/7, calculate: (a) the minor arc length AB; (b) the straight chord length AB using c = 2r sin(θ/2) (to 1 d.p.); (c) the perpendicular distance from O to chord AB.
- *Model solution:* (a) Circumference: C = 2 × ((22 ÷ 7) × 21 cm) = 2 × 66 cm = 132 cm. **(1)** Minor arc length: s = (120° ÷ 360°) × 132 cm = (1 ÷ 3) × 132 cm = 44 cm. **(1)** (b) Half-angle: h = 120° ÷ 2 = 60°; chord length: c = (2 × 21 cm) × sin(60°) = 42 cm × sin(60°) = 42 cm × 0.8660 = 36.4 cm. **(2)** (c) In right-angled △OMA (∠AOM = 60°), distance OM is: d = 21 cm × cos(60°) = 21 cm × 0.5 = 10.5 cm. **(1)**
- *Mark scheme note:* In (b) 1 mark is for halving 120° to 60° and substituting into 2r sin(θ/2), and 1 mark is for 36.4 cm (accept 21√3 cm). Units (cm) are required.

**b6 · Verification Table on a 10.0 cm Circle (4 marks)**
Copy and complete the table for a circle of radius 10.0 cm:

| Mode | Segment 1 (cm) | Segment 2 / Inner (cm) | Whole / Product | Unknown length (cm) |
|---|---|---|---|---|
| Internal chords | AX = 4.0, XB = 9.0 | CX = 3.0 | AX · XB = _____ | XD = _____ |
| External tangent–secant | PE = 5.0 | EF = 15.0 | PF = _____ | PT = _____ |

- *Model solution:* Internal product: p = 4.0 × 9.0 = 36.0 cm² **(1)**; XD: d = 36.0 ÷ 3.0 = 12.0 cm. **(1)** External whole secant PF: f = 5.0 cm + 15.0 cm = 20.0 cm **(1)**; tangent PT: t = √(5.0 × 20.0) = √100 = 10.0 cm. **(1)**
- *Mark scheme note:* Using EF = 15.0 cm instead of PF = 20.0 cm gives PT ≈ 8.66 cm and loses both external marks.

**b7 · Measurement Precautions & Error Direction (3 marks)**
(a) State **two** precautions taken when checking intersecting-chord and tangent–secant lengths experimentally on paper. (b) In an external tangent–secant measurement where PE = 4.0 cm and EF = 5.0 cm, a student forgets to add PE to EF and calculates PT = √(PE · EF). State whether the calculated PT is too high or too low and by how much.
- *Model solution:* (a) Any two, in the past tense: every sub-segment was measured directly from the intersection point (X or P) to the circumference **(1)**; the inner chord EF was added to outer segment PE to obtain whole secant PF before multiplying **(1)** (also accept: ruler zero marks were aligned cleanly with the centre of the crossing pencil lines). (b) The calculated value √(4 × 5) = √20 ≈ 4.47 cm is **too low** compared with the true 6.00 cm (by about 1.53 cm). **(1)**
- *Mark scheme note:* Present-tense commands in (a) earn zero. In (b) both the direction ("too low") and numerical evidence (≈ 4.47 cm vs 6 cm) are required.

**b8 · The Bridge: Oke-Ado Buried Conduits & Secant Duct (2 marks)**
Uncle Musa cannot dig up the cured Oke-Ado concrete floor where conduits AB and CD cross at X (AX = 6 m, XB = 4 m, CX = 3 m), nor uncover secant duct PEF (PE = 4 m, EF = 5 m). Calculate XD and tangent duct PT, explaining why Bola's values (XD = 7 m and PT ≈ 4.47 m) are wrong.
- *Model solution:* Inside the stage, intersecting segments multiply rather than add (disproving Bola's 6 + 4 = 3 + 7): d = (6 × 4) ÷ 3 = 24 ÷ 3 = 8 m (for XD). **(1)** Outside the stage, whole secant PF is: f = 4 m + 5 m = 9 m, so PT is t = √(4 × 9) = √36 = 6 m (exposing Bola's 4 × 5 = 20 mistake). **(1)**
- *Mark scheme note:* Both calculations and explicit refutations of Bola's two errors are required for full marks.

---

## Lesson 07 · The "Which-Theorem-Applies" Solver & Multi-Step Exam Clinic

### Part 1 · 12 Interactive MCQs (`window.LESSON_QUIZ`)

1. **[WAEC-style · Remember]** In the three-step **"Mark, Match, Move"** strategy on a crowded circle diagram, what do you do during the initial 10-second **Mark** step?
   - **A.** Guess the closest angle by eye and check backwards
   - **B.** Tick equal radii from O, equal tangents from any external point, 90° corners (semicircle / tangent ⊥ radius), and parallel arrows ✓
   - **C.** Label only the unknown angle x and start computing immediately
   - **D.** Draw a reflex arc even when no centre O is marked
   - *Explanation:* Marking equal radii, equal tangents, 90° right angles, and parallel lines immediately reveals hidden isosceles and right-angled triangles before any theorem matching begins.

2. **[WAEC-style · Understand]** Which bracketed reason would a WAEC examiner accept as complete and accurate?
   - **A.** "Circle theorem law"
   - **B.** "Angles add up to 180°"
   - **C.** "Angle at centre = 2 × angle at circumference" ✓
   - **D.** "Tangent equals chord"
   - *Explanation:* WAEC requires the full geometric rule name (*angle at centre = 2 × angle at circumference*). Vague phrases like "circle theorem law", omitting "cyclic quadrilateral" or "straight line" from a 180° step, or misstating the alternate segment rule lose method/reason marks.

3. **[NECO-style · Analyse]** Points A, B, C, and D lie in clockwise order on a circle with centre O. Given non-reflex ∠AOB = 114°, ∠BDC = 39°, and ∠DBC = 52°, calculate ∠ACB and ∠DAB.
   - **A.** ∠ACB = 57° and ∠DAB = 91° ✓
   - **B.** ∠ACB = 57° and ∠DAB = 89°
   - **C.** ∠ACB = 114° and ∠DAB = 91°
   - **D.** ∠ACB = 57° and ∠DAB = 123°
   - *Explanation:* C lies on the major arc facing minor arc AB (*angle at centre = 2 × angle at circumference*): c = 114° ÷ 2 = 57° (giving ∠ACB). In △BCD (*angle sum of triangle*): b = 180° − (39° + 52°) = 180° − 91° = 89° (giving ∠BCD). In cyclic quad ABCD (*opposite angles of a cyclic quadrilateral*): a = 180° − 89° = 91°. B gives ∠BCD instead of ∠DAB; C forgets to halve 114°.

4. **[WAEC-style · Apply]** Points K, L, M, and N lie in clockwise order on a circle with centre O, with N on the minor arc KM and L on the major arc KM. Tangent SMT touches the circle at M, with T on the N-side of chord KM. Given reflex ∠KOM = 236° and ∠KMN = 34°, calculate ∠KLM and ∠TMN.
   - **A.** ∠KLM = 118° and ∠TMN = 84°
   - **B.** ∠KLM = 62° and ∠TMN = 62°
   - **C.** ∠KLM = 62° and ∠TMN = 34°
   - **D.** ∠KLM = 62° and ∠TMN = 28° ✓
   - *Explanation:* First find non-reflex ∠KOM (*angles at a point*): o = 360° − 236° = 124°. Then ∠KLM is l = 124° ÷ 2 = 62° (*angle at centre = 2 × angle at circumference*). By *angle in alternate segment*, ∠TMK = ∠KLM = 62°. Subtract ∠KMN to obtain ∠TMN: t = 62° − 34° = 28°. A halves the reflex angle for ∠KLM. B stops at ∠TMK. C assumes ∠TMN = ∠KMN.

5. **[JAMB-style · Apply]** Two circles intersect at E and F, and the centre O of one circle lies on the circumference of the other circle. Point G sits on the major arc EF of the other circle (passing through O), and point H sits on the major arc EF of the circle with centre O. Given ∠EHF = 56°, calculate ∠EGF.
   - **A.** 112°
   - **B.** 124°
   - **C.** 68° ✓
   - **D.** 28°
   - *Explanation:* Auxiliary move: join radii OE and OF. In the circle with centre O, *angle at centre = 2 × angle at circumference* gives ∠EOF: o = 2 × 56° = 112°. Because E, G, F, and O all lie on the other circle, EGFO is cyclic (*opposite angles of a cyclic quadrilateral*): g = 180° − o = 180° − 112° = 68°. A stops at ∠EOF. B wrongly treats EHFG as cyclic (180° − 56°).

6. **[WAEC-style · Apply]** PRQS is a cyclic quadrilateral (vertices in order) in which PQ is a diameter, and tangent TPU touches the circle at P (T on the R-side, U on the S-side). Given ∠PQR = 54° and ∠RPS = 65°, calculate ∠TPR and ∠PQS.
   - **A.** ∠TPR = 54° and ∠PQS = 61° ✓
   - **B.** ∠TPR = 36° and ∠PQS = 61°
   - **C.** ∠TPR = 54° and ∠PQS = 29°
   - **D.** ∠TPR = 36° and ∠PQS = 54°
   - *Explanation:* By *angle in alternate segment* across chord PR, ∠TPR = ∠PQR = 54° (also checked from semicircle ∠PRQ = 90° and ∠QPR = 36°, then 90° − 36° = 54°). In cyclic quad PRQS (*opposite angles of a cyclic quadrilateral*): r = 180° − 65° = 115° (giving ∠RQS). Subtract ∠PQR to obtain ∠PQS: q = 115° − 54° = 61°. B reverses ∠TPR and ∠QPR; C gives ∠SPQ instead of ∠PQS.

7. **[NECO-style · Apply]** Tangents KA and KB from external point K touch circle ABC at A and B, with C on the major arc AB. If ∠AKB = 50° and ∠BAC = 57°, calculate ∠ACB and ∠ABC.
   - **A.** ∠ACB = 50° and ∠ABC = 73°
   - **B.** ∠ACB = 65° and ∠ABC = 58° ✓
   - **C.** ∠ACB = 65° and ∠ABC = 65°
   - **D.** ∠ACB = 58° and ∠ABC = 65°
   - *Explanation:* By *tangents from an external point are equal*, KA = KB, so △KAB is isosceles: a = (180° − 50°) ÷ 2 = 130° ÷ 2 = 65° (giving ∠KAB). By *angle in alternate segment*, ∠ACB = 65°. In △ABC (*angle sum of triangle*): b = 180° − (65° + 57°) = 180° − 122° = 58°. A uses ∠AKB directly instead of base angle ∠KAB; C assumes △ABC is isosceles.

8. **[WAEC-style · Analyse]** On a circle diagram with centre O, chords AC and BD intersect internally at X. Bola writes: "Quadrilateral OXAB is cyclic, so ∠AOB + ∠AXB = 180°." Why is Bola's equation invalid?
   - **A.** Because neither O nor X lies on the circumference; a cyclic quadrilateral must have all four vertices on the circle ✓
   - **B.** Because ∠AOB always equals ∠AXB
   - **C.** Because OXAB is always a rectangle
   - **D.** Because O and X must coincide
   - *Explanation:* A cyclic quadrilateral requires all four vertices to sit on the circumference. Here O (centre) and X (chord intersection) both lie inside the circle, so the 180° cyclic-quadrilateral law cannot be used on OXAB.

9. **[JAMB-style · Apply]** From external point P, tangent PT touches circle TEF at T and secant PEF cuts the circle at E and F (with E between P and F). If ∠TPE = 26° and ∠PTE = 38°, calculate ∠PFT and ∠TEF.
   - **A.** ∠PFT = 38° and ∠TEF = 52°
   - **B.** ∠PFT = 26° and ∠TEF = 64°
   - **C.** ∠PFT = 38° and ∠TEF = 64° ✓
   - **D.** ∠PFT = 38° and ∠TEF = 116°
   - *Explanation:* Across chord TE, F sits in the alternate segment to ∠PTE, so ∠PFT = 38° (*angle in alternate segment*). In △PTE, ∠TEF is the exterior angle (*exterior angle of triangle = sum of interior opposite angles*): e = 26° + 38° = 64°. D gives interior ∠PET (180° − 64° = 116°) instead of ∠TEF.

10. **[WAEC-style · Apply]** Points A, B, C, and D lie in clockwise order on a circle with centre O and diameter AC. Tangent AT touches the circle at A on the B-side of AC. Given ∠OAB = 32° and ∠ACD = 41°, calculate ∠TAB and ∠BCD.
    - **A.** ∠TAB = 32° and ∠BCD = 81°
    - **B.** ∠TAB = 58° and ∠BCD = 81°
    - **C.** ∠TAB = 58° and ∠BCD = 109°
    - **D.** ∠TAB = 58° and ∠BCD = 99° ✓
    - *Explanation:* Since diameter AC meets tangent AT at 90° (*tangent ⊥ radius*): t = 90° − 32° = 58° (giving ∠TAB). In semicircle ABC (*angle in a semicircle*), ∠ABC = 90°, so ∠BCA = 90° − 32° = 58° (also from *angle in alternate segment* = ∠TAB). Add ∠ACD to get whole corner ∠BCD: c = 58° + 41° = 99°. B finds ∠DAB = 81° instead of opposite corner ∠BCD.

11. **[NECO-style · Analyse]** On a circle diagram containing chord NP and tangent TNS touching at N, centre O is marked inside the circle with no lines drawn to it yet. Which **single auxiliary move** immediately unlocks central angles, isosceles triangles, and the 90° tangent corner?
    - **A.** Draw the perpendicular bisector of NP
    - **B.** Extend tangent TNS beyond S
    - **C.** Join N to an external point outside the circle
    - **D.** Join radii ON and OP ✓
    - *Explanation:* Joining radii ON and OP immediately creates isosceles △ONP (ON = OP), reveals central ∠NOP facing NP for Theorem 1, and gives ∠ONT = 90° (*tangent ⊥ radius*).

12. **[JAMB-style · Analyse]** On a circular park floorplan of radius 10 m and centre O, two walkways form chords AB and CD crossing internally at X (AX = 5 m, XB = 8 m, CX = 4 m), while a straight fence forms chord PQ = 12 m. Calculate the total length of walkway CD and the perpendicular distance d from O to fence PQ.
    - **A.** CD = 10 m and d = 8 m
    - **B.** CD = 14 m and d = 8 m ✓
    - **C.** CD = 14 m and d = 6 m
    - **D.** CD = 9 m and d = 8 m
    - *Explanation:* By intersecting chords (AX · XB = CX · XD), find XD: x = (5 × 8) ÷ 4 = 40 ÷ 4 = 10 m. Add CX + XD for total walkway CD: c = 4 m + 10 m = 14 m. For fence PQ = 12 m, half-chord is h = 12 ÷ 2 = 6 m, so distance from O is: d = √(10² − 6²) = √(100 − 36) = √64 = 8 m. A forgets to add CX = 4 m to XD. C stops at half-chord 6 m.

---

### Part 2 · Home Investigation & 30-Mark Written Paper (Lesson 07)

**Part A · Home Investigation:** *Blueprint Designer Challenge — Self-Checking Composite Audit.*
You need: a compass, plain paper, a pencil, a ruler, and a protractor.
1. Draw a circle of radius 7.0 cm and mark centre O.
2. Draw a diameter AC straight through O, pick rim point B on one semicircle and rim point D on the opposite semicircle, and draw cyclic quadrilateral ABCD plus chord OB. Draw tangent AT at A (on the B-side of AC).
3. Use your protractor to measure **only two** starting angles: ∠OAB and ∠ACD.
4. Before measuring anything else, apply **Mark, Match, Move** with full WAEC reasons to calculate and predict seven target angles: ∠AOB, ∠ACB, ∠ABC, ∠ADC, ∠DAB, ∠BCD, and ∠TAB.
5. Finally, measure each predicted angle with your protractor and compare against your calculation.

Sample results table (starting measurements ∠OAB = 34°, ∠ACD = 42°):

| Target angle | WAEC theorem & reason used | Predicted (°) | Protractor measured (°) | Difference (°) |
|---|---|---|---|---|
| ∠AOB | Isosceles radii OA = OB, △ sum | 112 | 113 | +1 |
| ∠ACB | Angle at centre = 2 × rim | 56 | 56 | 0 |
| ∠ABC & ∠ADC | Angle in a semicircle | 90 | 90 | 0 |
| ∠DAB | △ADC sum (48°) + 34° | 82 | 81 | −1 |
| ∠BCD | Opp. angles of cyclic quad | 98 | 99 | +1 |
| ∠TAB | Tangent ⊥ radius (90° − 34°) | 56 | 56 | 0 |

*What a good answer shows:* every predicted angle agrees with the protractor measurement within ±1–2°, proving that just two measured angles determine the entire composite blueprint mathematically without climbing every corner. A strong answer links this directly to Engr. Olatunji's Final Audit in Ibadan, and names one drawing error—for example, drawing tangent AT slightly tilted inside the rim at A made ∠OAT < 90°, causing measured ∠TAB to read **too low**.

---

**Part B · Written Paper (30 marks)**

**b1 · Upgrading Sloppy Reasons to WAEC Standard (3 marks)**
A candidate writes the three incomplete bracketed reasons below in a Paper 2 solution. Rewrite each one in crisp, examiner-accepted WAEC wording:
(a) `∠AOB = 2 × ∠ACB (circle rule)`
(b) `∠P + ∠R = 180° (angles add to 180°)`
(c) `∠TAB = ∠ACB (tangent and chord rule)`
- *Model solution:* (a) *angle at centre = 2 × angle at circumference*. **(1)** (b) *opposite angles of a cyclic quadrilateral* (or *angles in opposite segments are supplementary*). **(1)** (c) *angle in alternate segment*. **(1)**
- *Mark scheme note:* Each exact theorem phrasing earns 1 mark; incomplete shorthand such as "opp. angles = 180°" without mentioning *cyclic quadrilateral* is still penalised.

**b2 · Auxiliary-Line Triggers (3 marks)**
For each situation below, name the single missing auxiliary line to draw first and explain what geometric property it unlocks:
(a) Two circles intersect at M and N, and centre O of one circle lies on the circumference of the other circle (with no lines from O to M or N).
(b) Centre O is marked inside a circle alongside chord AB, with no lines joining O to A or B.
(c) You must prove the Alternate Segment Theorem for tangent AT at A and chord AB.
- *Model solution:* (a) Join radii OM and ON; this unlocks central ∠MON in the circle with centre O and forms a cyclic quadrilateral through M, N, and O on the other circle (such as MPNO for a point P on its major arc). **(1)** (b) Join radii OA and OB; this creates isosceles △OAB (OA = OB) and reveals the central angle ∠AOB facing chord AB. **(1)** (c) Draw diameter AD from contact point A (and join BD); this unlocks two 90° angles (tangent ⊥ diameter and angle in a semicircle). **(1)**
- *Mark scheme note:* Both the specific line(s) drawn and the theorem unlocked are required for each mark.

**b3 · Synoptic Proof Rider: Intersecting Circles (O on Rim) (5 marks)**
Two circles intersect at M and N, and the centre O of one circle lies on the circumference of the other circle. Point P lies on the major arc MN of the other circle (passing through O), and point Q lies on the major arc MN of the circle with centre O. Let ∠MPN = a and ∠MQN = b. Prove, stating reasons at each step, that a + 2b = 180°.
- *Model solution:*
  - *Construction:* Join radii OM and ON. **(1)**
  - In the circle with centre O, arc MN subtends ∠MON at O and ∠MQN = b at Q on the major arc; hence ∠MON = 2b (*angle at centre = 2 × angle at circumference*). **(1)**
  - Because M, P, N, and O all lie on the circumference of the other circle, MPNO is a **cyclic quadrilateral**. **(1)**
  - In cyclic quadrilateral MPNO, ∠MPN + ∠MON = 180° (*opposite angles of a cyclic quadrilateral*). **(1)**
  - Substituting ∠MPN = a and ∠MON = 2b gives a + 2b = 180°. *Proved.* **(1)**
- *Mark scheme note:* Treating MPQN as cyclic (when Q does NOT lie on the circle passing through M, P, N, and O) or skipping the *Join OM, ON* construction loses all marks beyond any valid isolated line.

**b4 · Multi-Theorem Paper 2 Rider (Find, with Reasons) (5 marks)**
Points E, F, G, and H lie in clockwise order on a circle with centre O, with H on the minor arc EG and F on the major arc EG. Tangent SGT touches the circle at G, with T on the H-side of chord EG. Given reflex ∠EOG = 220° and ∠EGH = 33°, calculate with reasons: (a) ∠EFG; (b) ∠OEG; (c) ∠TGH and ∠GEH.
- *Model solution:* (a) Find non-reflex ∠EOG (*angles at a point*): o = 360° − 220° = 140°. **(1)** Then ∠EFG is f = 140° ÷ 2 = 70° (*angle at centre = 2 × angle at circumference*). **(1)** (b) Since OE = OG (radii), △OEG is isosceles (*base angles of isosceles triangle*): e = (180° − 140°) ÷ 2 = 40° ÷ 2 = 20° (giving ∠OEG). **(1)** (c) Since ∠OGT = 90° (*tangent ⊥ radius*), ∠TGE = 90° − 20° = 70° (which checks with ∠EFG = 70° by *angle in alternate segment*). Subtract ∠EGH = 33° to get ∠TGH: g = 70° − 33° = 37°. **(1)** Across chord GH, E lies in the alternate segment to ∠TGH, so ∠GEH = 37° (*angle in alternate segment*; checks in △EHG: ∠EHG = 220° ÷ 2 = 110°, and 110° + 33° + 37° = 180°). **(1)**
- *Mark scheme note:* Every angle step requires its bracketed WAEC reason; error carried forward is allowed from (a) into (b) and (c).

**b5 · Twin Tangents + Alternate Segment + Cyclic Rider (4 marks)**
Tangents PA and PB from external point P touch circle ACBD at A and B (A, C, B, D in clockwise order, with C on the major arc AB and D on the minor arc AB). Given ∠APB = 56° and ∠BAC = 48°, calculate with reasons: (a) ∠PAB; (b) ∠ACB; (c) ∠ABC; (d) ∠ADB.
- *Model solution:* (a) Since PA = PB (*tangents from an external point are equal*), △PAB is isosceles: a = (180° − 56°) ÷ 2 = 124° ÷ 2 = 62° (giving ∠PAB). **(1)** (b) Across chord AB, C lies in the alternate segment to ∠PAB, so ∠ACB = 62° (*angle in alternate segment*). **(1)** (c) In △ABC (*angle sum of triangle*): b = 180° − (62° + 48°) = 180° − 110° = 70° (giving ∠ABC). **(1)** (d) In cyclic quadrilateral ACBD (*opposite angles of a cyclic quadrilateral*): d = 180° − 62° = 118° (giving ∠ADB). **(1)**
- *Mark scheme note:* Reasons must appear on every line; assuming ∠ACB = 56° (copying ∠APB) loses (b) and affects (d) unless error carried forward is applied clearly.

**b6 · UTME Rapid Mixed Clinic (4 marks)**
Calculate each unknown value quickly (show one clear line of working per part):
(a) Chords AB and CD cross internally at X with AX = 8 cm, XB = 9 cm, and CX = 6 cm; find XD.
(b) From external point P, tangent PT meets secant PEF with PE = 9 cm and EF = 16 cm; find PT.
(c) A chord of length 48 cm sits 7 cm from centre O; find the radius of the circle.
(d) In a circle of radius 21 cm (take π = 22/7), find the arc length subtending a central angle of 30°.
- *Model solution:* (a) By intersecting chords: d = (8 × 9) ÷ 6 = 72 ÷ 6 = 12 cm. **(1)** (b) Whole secant PF is f = 9 cm + 16 cm = 25 cm, so PT is t = √(9 × 25) = √225 = 15 cm. **(1)** (c) Half-chord is h = 48 ÷ 2 = 24 cm, so radius is r = √(24² + 7²) = √(576 + 49) = √625 = 25 cm. **(1)** (d) Circumference: C = 2 × ((22 ÷ 7) × 21 cm) = 2 × 66 cm = 132 cm; arc length: s = (30° ÷ 360°) × 132 cm = (1 ÷ 12) × 132 cm = 11 cm. **(1)**
- *Mark scheme note:* Units (cm) are required in every part; using √(9 × 16) = 12 cm in (b) scores zero for (b).

**b7 · Exam-Hall Precautions & Centre-Quad Trap (3 marks)**
(a) State **two** disciplined habits/precautions used before starting calculations on multi-theorem WAEC Paper 2 geometry questions. (b) Explain why a four-sided figure OXBY inside a circle (with O at the centre and X inside the circle) cannot use the 180° cyclic-quadrilateral rule, and state what should be checked at O instead.
- *Model solution:* (a) Any two, in the past tense: all equal radii, equal tangents, and 90° tangent or semicircle angles were marked directly onto a quick sketch before solving **(1)**; every calculation step was written on its own numbered line paired with a complete bracketed WAEC reason **(1)** (also accept: missing auxiliary radii to centre O were drawn in before attempting intersecting-circle riders). (b) Neither O nor X sits on the circumference, so OXBY is not cyclic; instead, check whether O connects to rim points to apply Theorem 1 (*angle at centre = 2 × angle at circumference*) or look for a true four-rim-vertex cyclic quadrilateral. **(1)**
- *Mark scheme note:* Imperative advice in (a) earns zero.

**b8 · The Bridge: City Inspector's Final Oke-Ado Stage Audit (3 marks)**
On the composite Oke-Ado stage blueprint, rim anchors A, B, C, and D sit in clockwise order around centre peg O, with diameter AC and safety tangent AT at A (on the B-side of AC). Engr. Olatunji supplies two starting angles: ∠OAB = 30° and ∠ACD = 45°. Using **Mark, Match, Move** with WAEC reasons, verify all five inspection angles: (a) ∠AOB and ∠ACB; (b) ∠ABC and ∠ADC; (c) ∠DAB, ∠BCD, and ∠TAB.
- *Model solution:* (a) Since OA = OB (radii), ∠OBA = 30° (*base angles of isosceles triangle*), so central ∠AOB is o = 180° − (2 × 30°) = 180° − 60° = 120° (*angle sum of triangle*), and ∠ACB is c = 120° ÷ 2 = 60° (*angle at centre = 2 × angle at circumference*). **(1)** (b) Since AC is a diameter, ∠ABC = 90° and ∠ADC = 90° (*angle in a semicircle*). **(1)** (c) In △ADC, ∠DAC is a = 180° − (90° + 45°) = 180° − 135° = 45°; add ∠OAB = 30° to get ∠DAB: d = a + 30° = 45° + 30° = 75°, leaving opposite angle ∠BCD: b = 180° − 75° = 105° (*opposite angles of a cyclic quadrilateral*). Finally, since ∠OAT = 90° (*tangent ⊥ radius*), ∠TAB is t = 90° − 30° = 60° (which also checks as ∠ACB = 60° by *angle in alternate segment*). **(1)**
- *Mark scheme note:* Every checkpoint must carry its valid WAEC reason; dropping reasons loses credit even when all degree values match.
