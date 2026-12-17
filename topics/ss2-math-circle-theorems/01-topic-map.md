---
slug: ss2-math-circle-theorems
subject: Mathematics
class: SS2
exams: [WAEC, NECO, JAMB]
practical: false
lessons_count: 7
duration_per_lesson_min: 80
---

# Topic Map: Circle Theorems — Chord Symmetry, Inscribed Angles, Cyclic Quadrilaterals, Tangents and Intersecting Chords

## 1. Paraphrased Syllabus Scope (WAEC | NECO | JAMB)

| Board | What candidates must be able to do (paraphrased) |
|---|---|
| **WAEC WASSCE (General Mathematics — Papers 1 & 2)** | Identify all parts of a circle (centre, radius, diameter, chord, minor/major arc, sector, segment, semicircle, tangent, secant) and use "subtends" and "concyclic" accurately. Prove and apply chord–centre properties (perpendicular from centre bisects a chord and its converse; equal chords are equidistant from the centre). Prove and apply the core circle theorems in both quick objective calculations and multi-step "find, with reasons" theory riders: (1) central angle equals twice the inscribed angle on the same arc; (2) angles subtended in the same segment are equal; (3) angle subtended by a diameter at the circumference is $90^\circ$; (4) opposite angles of a cyclic quadrilateral sum to $180^\circ$, and its exterior angle equals the interior opposite angle; (5) a tangent meets the radius at $90^\circ$, and two tangents from an external point have equal length; (6) the angle between a tangent and a chord equals any angle subtended by that chord in the opposite segment. Write formal deductive proofs (`Given / To Prove / Construction / Proof`) `[VERIFY: exact official syllabus PDF wording and which proofs carry standalone "Prove that…" marks in current sittings]`. |
| **NECO SSCE (General Mathematics — Papers 1 & 2)** | Same NERDC senior-secondary geometry scope and two-paper structure as WAEC: rapid calculations in Paper 1 (50 MCQs) and algebraic/multi-step geometric reasoning with bracketed theorem reasons and formal proofs in Paper 2 `[VERIFY: confirmed via NERDC/third-party summaries; primary NECO syllabus document not directly opened]`. |
| **JAMB UTME (Mathematics — Section III: Euclidean Geometry)** | Under Circles (angle properties, cyclic quadrilaterals, and intersecting chords): compute unknown angles and lengths quickly without written proofs, applying all core circle theorems, chord–Pythagoras links, internal intersecting chords ($AX \cdot XB = CX \cdot XD$), and external secant/tangent–secant extensions ($PT^2 = PA \cdot PB$, $PA \cdot PB = PC \cdot PD$) `[VERIFY: whether secant–secant is tested only in UTME/Post-UTME or also WAEC Paper 1]`. Mensuration cross-link: arc length $= \frac{\theta}{360^\circ}\times 2\pi r$ and chord length $= 2r\sin(\frac{\theta}{2})$. |

**Placement & boundaries:** Taught in SS2 (typically following *New General Mathematics* SS2 order: chord symmetry first, then angle theorems and cyclic quadrilaterals, then tangents, then synthesis/intersecting chords) and revised heavily for SS3 WASSCE/NECO/UTME. **Out of scope:** full Mensuration of 3D solids (cones, cylinders, spheres, frustums) and coordinate equation of a circle ($(x-a)^2 + (y-b)^2 = r^2$, which sits in Coordinate Geometry). Mathematics has no WAEC Paper 3 bench practical; Lesson Phase 2 uses interactive **2D Paper.js** constructions and live draggable theorem labs instead.

---

## 2. Unit Mystery Thread & 3D Story Cast

**The case: The Oke-Ado Circular Stage Blueprint (Ibadan).**
At the **Oke-Ado Youth Centre in Ibadan**, contractors are refitting an open-air **circular concrete amphitheatre stage** of radius **$r = 10\text{ m}$** (centred at a brass survey peg **$O$**) with overhead canopy anchors, floodlight poles, safety barriers, and underground cable trenches. Before cutting steel beams or pouring trench concrete, **Engr. Olatunji** (the site surveyor) rejects a sketch drawn by **Bola** (an SS2 apprentice who insists on guessing angles by eye) and challenges **Kemi** (an SS2 technical-drawing student) and Bola to prove every angle and length on the 2D floorplan using geometry—without climbing every beam with a protractor. **Uncle Musa**, the site foreman, brings one practical blueprint snag each day:

- **Bola's three false hunches:** *"Audience seats near the side of the curved back wall see a narrower view of the stage front than seats in the dead centre"*; *"Any four-cornered frame with three pins on the wall and one pin at the centre peg $O$ still has opposite angles adding to $180^\circ$"*; and *"If a tangent angle at the rim is $64^\circ$, the corner on the same side of the chord is also $64^\circ$."*

**Driving unit question:** *How can we find exact lengths, hidden centres, and locked viewing angles across a circular stage blueprint—and read any crowded exam diagram in seconds—just from points, chords, and tangents?*

| Lesson | The piece of the mystery it unlocks |
|---|---|
| 01 | **Locating the beam & buried peg:** Uncle Musa fits a straight front baffle chord $AB = 16\text{ m}$ inside the $r = 10\text{ m}$ rim; Kemi proves its midpoint sits $d = \sqrt{10^2 - 8^2} = 6\text{ m}$ from $O$—and shows how two chord bisectors recover $O$ if covered. |
| 02 | **Why every back-row seat sees the same angle:** Two stage pillars $A, B$ subtend $108^\circ$ at $O$; dragging seat $C$ along the major arc leaves $\angle ACB = 54^\circ$ everywhere (and $126^\circ$ on the front apron via the reflex central angle $252^\circ$), while a diameter rig $PQ$ locks every rim camera at $90^\circ$. |
| 03 | **Checking the four-corner canopy:** True rim anchors $PQRS$ force $\angle P + \angle R = 180^\circ$ ($76^\circ$ and $104^\circ$, exterior $\angle = 76^\circ$), exposing Bola's inner frame $PXOY$ (which hits centre $O$: $62^\circ + 124^\circ = 186^\circ \ne 180^\circ$) as non-cyclic. |
| 04 | **Positioning the external floodlight tower:** Tower $K$ stands $26\text{ m}$ from $O$; tangent ducts $KM$ and $KN$ meet radii at $90^\circ$, giving equal lengths $\sqrt{26^2 - 10^2} = 24\text{ m}$ and symmetric kite angles ($\angle MGN + \angle MON = 180^\circ$). |
| 05 | **Bracing the roof truss across the tangent:** A safety rail tangent at $M$ meets tie-chord $MP$ at $64^\circ$; Kemi sweeps the angle into the *opposite* segment so truss corner $\angle MRP = 64^\circ$, catching Bola's $116^\circ$ same-segment error before steel is cut. |
| 06 | **Measuring buried trenches without digging:** Two floor conduits cross at $X$ ($AX = 6\text{ m}, XB = 4\text{ m}, CX = 3\text{ m} \implies XD = 8\text{ m}$); an external secant duct ($PE = 4\text{ m}, EF = 5\text{ m} \implies PF = 9\text{ m}$) fixes tangent duct $PT = 6\text{ m}$. |
| 07 | **The City Inspector's Final Sign-off:** Using the **"Mark, Match, Move"** routine on the composite blueprint ($A,B,C,D$ on rim, diameter $AC$, tangent at $A$), Kemi unlocks all five inspection angles with WAEC-valid reasons and passes the stage audit. |

**StoryStage cast:** `kemi` = Kemi (SS2 analytical problem-solver, the learner) · `bola` = Bola (apprentice holding classic misconceptions) · `olatunji` = Engr. Olatunji (site surveyor/teacher, the expert) · `musa` = Uncle Musa (site foreman who brings practical blueprint measurements). **Sets:** Set 1 — Oke-Ado Civic Centre circular stage courtyard (timber baffle, rim wall, chalk lines); Set 2 — School Geometry & Technical Drawing Studio (drafting table, blueprint pinboard, geometric sets).

---

## 3. Unit Welcome Hub Specification

> **CLAUDE.md Rule 5b Compliance:** All geometry visuals on the Welcome Hub (`#lab-canvas` and `#combo-canvas`) and across Lessons 01–07 MUST be rendered in **2D Paper.js** (`paper-core.min.js`), never Three.js.

- **2D Paper.js Hero Workbench (`#lab-canvas`, `window.StudyLab`):** An interactive planar **Circle Theorem Proving Board** (circular stage floorplan with draggable rim points $A, B, C, D$, centre $O$, tangent line, and live `derive()` degree readouts rounded to whole degrees). Three HUD modes:
  1. `centre` (**Live Angle Ratio:** drag $C$ and $D$ around the circumference; watch $\angle AOB = 2\angle ACB$ hold across arrowhead, outside-$O$, and reflex cases, plus $\angle ACB = \angle ADB$ and diameter $90^\circ$ lock).
  2. `cyclic-tangent` (**Cyclic & Alternate Segment:** drag 4 cyclic vertices to watch opposite pairs lock at $180^\circ$, or drag chord/tangent to watch the alternate-segment angle sweep across the chord).
  3. `solver` (**Which-Theorem-Applies Solver Preview:** tap any highlighted unknown angle on a composite diagram; the stage illuminates the active theorem shape—e.g. arrowhead, bow-tie, cyclic 4-gon, tangent–chord—and displays the exact WAEC reason).
- **Marquee (12 terms):** chord · subtend · radius $\perp$ chord · angle at centre $= 2\times$ rim · same segment · semicircle $= 90^\circ$ · concyclic · cyclic quad $= 180^\circ$ · exterior $=$ interior opp. · tangent $\perp$ radius · alternate segment · $AX\cdot XB = CX\cdot XD$.
- **Unit Mystery Case File (`#mystery`):** The Oke-Ado Circular Stage Blueprint case file, with 4 clue cards ($AB = 16\text{ m}$ chord · constant $54^\circ$ rim view · false centre-vertex quad $PXOY$ · $64^\circ$ vs $116^\circ$ truss corner) and 3 exam-weight stat cards (`Recurring WAEC Paper 2 weak spot (2009–2021 reports)` · `Exam boards: WAEC · NECO · JAMB` · `7 core theorems + chord rules`). *(Note: exact mark % per sitting varies by paper and is not given as a fixed quota `[VERIFY]`.)*
- **Explorer Tabs (4, live 2D Paper.js `#combo-canvas`):**
  1. *Central vs Inscribed Angle* (plots $\theta_{\text{centre}}$ vs $\theta_{\text{rim}}$ and shows the $2:1$ ratio plus the reflex jump when crossing $A$ or $B$).
  2. *Same vs Opposite Segment* (live chord divider: same-side angles stay equal; crossing the chord flips the angle to its supplement $180^\circ - \theta$).
  3. *Tangent–Chord Sweep* (shows $\angle TAB$ sweeping across chord $AB$ onto $\angle ACB$ while the adjacent chord angle matches the opposite segment).
  4. *Chord Distance Curve* (plots chord length $c = 2\sqrt{r^2 - d^2}$ against distance $d$ from centre, showing $c = 2r$ at $d = 0$ and $c = 0$ at tangent $d = r$).
- **6 Calculation Archetypes:**
  1. Chord & Pythagoras: $c = 2\sqrt{r^2 - d^2}$, e.g. $r = 10\text{ m}, d = 6\text{ m} \implies c = 16\text{ m}$.
  2. Angle at centre & isosceles radii: $\angle OAB = x \implies \angle AOB = 180^\circ - 2x \implies \angle ACB = 90^\circ - x$; reflex $\angle AOB = 360^\circ - \text{acute/obtuse}$.
  3. Cyclic quadrilateral & algebraic angles: $(2y + 10)^\circ + (3y - 5)^\circ = 180^\circ$; exterior $\angle = \text{interior opposite } \angle$.
  4. Tangents & right-triangle/kite geometry: $PT = \sqrt{OP^2 - r^2}$; $\angle APB + \angle AOB = 180^\circ$; base angle of $\triangle PAB = \frac{180^\circ - \angle APB}{2}$.
  5. Alternate segment + triangle sum: $\angle ACB = \angle TAB$, then third angle $= 180^\circ - (\angle ACB + \angle BAC)$.
  6. Intersecting chords & tangent–secant: $AX \cdot XB = CX \cdot XD$ (including quadratic split when total chord $CD$ is given); $PT^2 = PE \cdot PF$.
- **3 Myth-Buster Flip Cards:**
  1. *"Moving closer to one end of a chord shrinks your viewing angle."* — Anywhere along the same arc on one side of the chord, the subtended angle stays identical (*angles in the same segment*).
  2. *"Any four-sided figure inside a circle obeys opposite angles = 180°."* — Only when **all four corners lie on the circumference**. A quadrilateral touching the centre $O$ is not cyclic!
  3. *"In $PT^2 = PA \cdot PB$, $PB$ is just the chord segment inside the circle."* — $PA$ is the outer segment and **$PB$ is the entire secant from $P$ to the far edge** ($PA + AB$).

---

## 4. Multi-Lesson Breakdown

All interactive Lab Benches (`#bench-stage`) and Proof/Concept Zooms (`#zoom-stage`) below are built as **2D Paper.js** stages per CLAUDE.md rule 5b.

| Lesson | Title | Driving question | 2D Paper.js Lab Bench (`#bench-stage`) | 2D Paper.js Proof / Concept Zoom (`#zoom-stage`) | Bridge | Retrieval |
|---|---|---|---|---|---|---|
| **01** | **Parts of a Circle, Subtended Angles & Chord–Centre Symmetry** | Why does a $16\text{ m}$ straight beam sit $6\text{ m}$ from the peg, and how can we recover a lost centre? | **Circle Anatomy & Chord Lab:** tap terms (*chord, secant, segment, sector, tangent, arc*) to highlight & distinguish; drag chord $AB$ closer/farther from $O$ and toggle perpendicular $OM \perp AB$ to verify $AM = MB$ and equal chords equidistant | **Congruence & Buried-Peg Zoom:** stepped RHS proof ($\triangle OAM \equiv \triangle OBM$) + SSS converse; two perpendicular bisectors intersecting at $O$; right-triangle $r^2 = d^2 + (c/2)^2$ breakdown | Find $d = 6\text{ m}$ for Uncle Musa's $16\text{ m}$ baffle on the $r = 10\text{ m}$ stage and locate buried $O$ | from: 0 (straight line $180^\circ$, triangle $180^\circ$, isosceles base angles, Pythagoras) |
| **02** | **Angle at the Centre, Same Segment & Angle in a Semicircle** | Why does every seat along the back curve see the exact same $54^\circ$ stage width? | **Live Angle-Ratio Stage:** drag $A, B, C, D$ round the rim; presets for *O inside (arrowhead)*, *O outside*, *C on minor arc (reflex)*, and *diameter (semicircle)*; live $\angle AOB / \angle ACB = 2.00$ readout and "bow-tie" equality vs crossing-chord flip | **Stepped Theorem-1 Proof Animation:** 4-frame WAEC proof (draw ray $COD$, colour two isosceles radii triangles $x, y$, exterior angles $2x, 2y \implies 2(x+y)$) + direct corollaries (*same segment* and *$90^\circ$ semicircle*) | Verify $54^\circ$ on the major arc and $126^\circ$ on the front apron for $\angle AOB = 108^\circ$, plus $90^\circ$ diameter spotlight | from: 1 (radii equal $\implies$ isosceles, chord vs arc, "subtends") |
| **03** | **Cyclic Quadrilaterals & Concyclic Points** | Why do opposite canopy corners always total $180^\circ$, while Bola's centre-peg frame breaks the rule? | **Cyclic Quad & Trap Bench:** drag four vertices $P, Q, R, S$ around the rim; extend side $QR \to T$ for exterior angle; toggle **"Non-Cyclic Trap ($PXOY$)"** pulling one vertex onto centre $O$ so $62^\circ + 124^\circ = 186^\circ \ne 180^\circ$ flashes red | **Two-Arc Proof & Converse Zoom:** proof from Theorem 1 ($2\angle P + 2\angle R = 360^\circ \implies \angle P + \angle R = 180^\circ$); straight-line link $\angle SRT = \angle P$; concyclic test slider checking if 4th point sits on circle | Compute $\angle R = 104^\circ$ and exterior $\angle SRT = 76^\circ$ for the canopy, and reject Bola's $PXOY$ sketch | from: 1, 2 (angle at centre, reflex angle, diameter = $90^\circ$) |
| **04** | **Tangents to a Circle — Radius Perpendicularity & Equal Tangents** | How long are the two floodlight cables from tower $K$, and why must they match? | **Tangent–Kite Bench:** drag tangent contact $M$ and external tower $K$ ($OK$ adjustable); live $90^\circ$ right-angle square at $\angle OMK$, equal-length tick marks on $KM = KN$, and live $\angle MKN + \angle MON = 180^\circ$ readout | **RHS Twin-Tangent Proof & Symmetry Zoom:** stepped congruence $\triangle OMK \equiv \triangle ONK$ ($OM=ON$, $OK$ common, $90^\circ$); symmetry bisector $OK$; isosceles $\triangle KMN$ base-angle solver | Calculate $KM = KN = 24\text{ m}$ for $OK = 26\text{ m}, r = 10\text{ m}$, and find kite angles for the $52^\circ$ secondary pole | from: 1, 2, 3 (Pythagoras, RHS congruence, quad sum $360^\circ$, isosceles) |
| **05** | **The Alternate Segment Theorem & Tangent–Chord Riders** | Why does the roof truss across the stage match the $64^\circ$ barrier angle while Bola's side gives $116^\circ$? | **Alternate-Segment Sweep Bench:** tangent $TMU$ at $M$, chord $MP$, draggable rim points $R$ (opposite segment) and $S$ (same segment); tap angle $\angle TMP$ to watch an arc sweep across chord $MP$ and land onto $\angle MRP = 64^\circ$ (while $S$ flips to $116^\circ$) | **Diameter-Semicircle Proof & Parallel-Chord Rider:** stepped 3-frame proof (construct diameter $MD$, $\angle DMT = 90^\circ$, $\angle DRP = 90^\circ$, same segment) + acute vs obtuse sweep + parallel-chord isosceles rider | Prove $\angle MRP = 64^\circ$ and expose Bola's $116^\circ$ same-segment error on the stage roof truss | from: 2, 3, 4 (same segment, semicircle $90^\circ$, tangent $\perp$ radius, alternate interior parallel angles) |
| **06** | **Intersecting Chords, Tangent–Secant & Arc–Chord Links (JAMB Focus)** | How can Uncle Musa calculate the hidden floor trench and secant pipe lengths without digging? | **Intersecting Chords & Secant Area Lab:** drag chords $AB, CD$ and junction $X$ inside the circle—live paired area rectangles $AX \times XB$ and $CX \times XD$ stay identical in area; toggle **External Tangent–Secant mode** showing $PT^2 = PE \cdot PF$ (contrasting whole $PF$ vs inner $EF$) | **Similar-Triangles Proof & Mensuration Link:** highlight $\triangle AXC \sim \triangle DXB$ via same-segment angles + vertically opposite; highlight $\triangle PTE \sim \triangle PFT$ via alternate segment; quick arc/chord link ($2r\sin(\theta/2)$) | Solve $6 \times 4 = 3 \times XD \implies XD = 8\text{ m}$ and $PT^2 = 4 \times (4+5) = 36 \implies PT = 6\text{ m}$ | from: 1, 2, 4, 5 (same segment, alternate segment, similar triangles, Pythagoras) |
| **07** | **The "Which-Theorem-Applies" Solver & Multi-Step Exam Clinic** | When five lines crowd a single exam diagram, how do we know which theorem unlocks the first angle? | **"Which-Theorem-Applies" Solver & Blueprint Rebuilder:** choose 6 composite WAEC-style blueprint presets (incl. diameter + centre + cyclic + tangent, intersecting circles, twin tangents + parallel chord); tap any unknown angle—the solver prompts **Mark** (equal radii/tangents/given), **Match** (illuminates the active shape: arrowhead, bow-tie, cyclic 4-gon, $90^\circ$ radius/semicircle, alt-segment), and **Move** (accepts step + WAEC reason) | **Auxiliary-Line & Proof-Rider Clinic:** interactive toggle revealing hidden helper lines ("Is there a centre $O$? Join radii!" / "Intersecting circles? Join common chord to $O$!"); side-by-side step-and-reason checker grading both number AND bracketed WAEC justification | Complete Engr. Olatunji's 5-angle stage audit ($120^\circ, 60^\circ, 90^\circ, 75^\circ, 105^\circ, 60^\circ$) and pass the timed JAMB/WAEC clinic | from: 1–6 (all theorems, converses, WAEC reason wording, auxiliary lines) |

**Explainer video candidates (for Lesson Designer scoring in Step 2; cap $\le 3$):**
- **Lesson 02** (Theorem 1 stepped proof across arrowhead, outside-$O$, and reflex cases — high exam frequency + misconception on reflex central angle).
- **Lesson 05** (Alternate Segment Theorem sweep animation & diameter proof — WAEC's most-forgotten theorem).
- **Lesson 07** (Multi-step "Mark, Match, Move" synthesis + auxiliary-line construction strategy on crowded WAEC Paper 2 riders).

---

## 5. Unit Learning Objectives

1. **LO1 (Remember, Understand):** Identify and distinguish all parts of a circle (especially chord vs radius, segment vs sector, tangent vs secant) and use "subtends" and "concyclic" precisely.
2. **LO2 (Understand, Apply):** Prove and apply chord–centre symmetry (perpendicular from centre bisects chord, converse, equal chords equidistant from centre) alongside Pythagoras' theorem to compute chord lengths, radii, and distances.
3. **LO3 (Understand, Apply):** State and prove the angle-at-the-centre theorem across standard and reflex cases, deduce its two corollaries (angles in the same segment; angle in a semicircle and its diameter converse), and solve problems using isosceles radii triangles.
4. **LO4 (Understand, Apply, Analyse):** Prove and apply the cyclic quadrilateral opposite-angles and exterior-angle properties, test four points for concyclicity, and distinguish true cyclic quadrilaterals from quadrilaterals with a vertex at the centre $O$.
5. **LO5 (Understand, Apply):** Apply tangent–radius perpendicularity, prove equal tangents from an external point via RHS congruence, and use kite symmetry in angle and length calculations.
6. **LO6 (Understand, Apply, Analyse):** Prove and apply the alternate segment theorem (identifying the correct opposite segment for both acute and obtuse angles) in numerical problems and geometric proof riders.
7. **LO7 (Apply, Analyse):** Apply internal intersecting chords ($AX \cdot XB = CX \cdot XD$), external secant/tangent–secant relations ($PT^2 = PE \cdot PF$), and arc/chord mensuration links in UTME-style rapid calculations.
8. **LO8 (Analyse, Evaluate):** Deconstruct multi-theorem WAEC/NECO diagrams using the "Mark, Match, Move" strategy, draw missing auxiliary lines (radii, diameters, common chords), and justify every calculation step with accepted geometric reasons.

---

## 6. Prerequisites & Spaced Retrieval Matrix

| Lesson | Retrieves from | Key retrieval points |
|---|---|---|
| 01 | Prerequisites (from: 0) | Angles on a straight line ($180^\circ$); angles in a triangle ($180^\circ$) and quadrilateral ($360^\circ$); base angles of an isosceles triangle; exterior angle of a triangle; Pythagoras' theorem; RHS/SSS congruence. |
| 02 | Lesson 01 | Chord vs diameter vs sector vs segment; meaning of "subtends"; two radii form an isosceles triangle; perpendicular from centre bisects chord. |
| 03 | Lessons 01–02 | $\angle AOB = 2\angle ACB$ (including reflex central angle); angles in the same segment; angle in a semicircle $= 90^\circ$; angles around a point ($360^\circ$). |
| 04 | Lessons 01–03 | Cyclic quadrilateral opposite angles $= 180^\circ$; exterior angle rule; Pythagoras' theorem; RHS triangle congruence; isosceles triangle symmetry. |
| 05 | Lessons 02–04 | Tangent $\perp$ radius ($90^\circ$); equal tangents from an external point; angle in a semicircle ($90^\circ$); angles in the same segment; parallel-line alternate and corresponding angles. |
| 06 | Lessons 01–05 | Chord bisector Pythagoras; angles in the same segment; alternate segment theorem; vertically opposite angles; similar triangles (AAA) ratio of sides. |
| 07 | Lessons 01–06 | Full theorem toolkit + exact bracketed WAEC reasons; marking equal radii and tangents first; distinguishing $O$-vertex quads from cyclic quads; auxiliary lines. |

---

## 7. Transversal Competences (L1–L7)

- **L1 · Thinking and learning to learn:** Forming predictions on the Wonder Wall before dragging vertices; verifying invariances dynamically; diagnosing why a step fails without an auxiliary line.
- **L2 · Cultural interaction and self-expression:** Situating deductive geometry in Ibadan civic construction and Yoruba architectural ring layouts; writing crisp, unambiguous geometric reasons in formal English.
- **L3 · Managing daily life and safety:** Understanding sightlines, safe barrier tangents, structural clearance of beams, and why verifying blueprint angles prevents costly site errors.
- **L4 · Multiliteracy:** Translating seamlessly among 2D Paper.js geometric diagrams, symbolic angle notation ($\angle ABC$), algebraic expressions, and formal four-part WAEC proofs.
- **L5 · Digital and simulation competence:** Dragging constrained points on a live Paper.js plane geometry canvas, switching theorem overlays, and operating the interactive "Which-Theorem-Applies" solver.
- **L6 · Working-life skills and entrepreneurship:** Surveying, technical drafting, carpentry/metal fabrication layout, and cost-saving structural checks before cutting materials.
- **L7 · Building a sustainable future:** Minimising timber, steel, and concrete waste through exact geometric planning and durable civic design.

---

## 8. Exam Emphasis & Chief Examiner Traps

**Paper Weighting & Format:**
- **WAEC WASSCE:** Paper 1 (50 MCQs, 90 min, 50 marks, 40% weight) includes 2–4 rapid circle/chord items; Paper 2 (150 min, 100 marks, 60% weight: 5 compulsory Section A questions for 40 marks + 5 of 8 Section B questions for 60 marks) routinely features a multi-step "find, with reasons" circle geometry problem or proof rider. Circle geometry is flagged across multiple WAEC Chief Examiner Reports (2009, 2010, 2011, 2013, 2014, 2020, 2021) as one of the most avoided and lowest-scoring topics `[VERIFY: exact per-sitting mark share]`.
- **NECO SSCE:** Paper 1 (50 MCQs, 90 min) and Paper 2 (Part I compulsory + Part II longer structured items, 150 min, 100 marks) follow the same theorem set and strict requirement for stated reasons `[VERIFY: confirm exact Part I / II question counts from a recent NECO paper]`.
- **JAMB UTME:** 40 Mathematics MCQs inside the 2-hour 4-subject CBT (~30–40 s per question). Speed-focused numerical/algebraic items; tests intersecting chords ($AX \cdot XB = CX \cdot XD$), tangent–secant, and arc/chord mensuration alongside all angle theorems, without requiring written proofs.

**Chief Examiner Traps & Remedies Built Into the Unit:**
1. **Unstated or sloppy reasons ("find, with reasons"):** Writing only `x = 54°` loses method/reason marks. Every worked step and quiz explanation pairs the arithmetic with standard WAEC reason text (e.g., *angle at centre = 2 × angle at circumference*, *opp. angles of cyclic quad*, *angle in alternate segment*). `[VERIFY exact current marking-scheme phrasing]`.
2. **Blind to equal radii & equal tangents:** Whenever centre $O$ is given, mark $OA = OB = OC$ immediately; whenever two tangents meet at $P$, mark $PA = PB$ immediately. Both unlock hidden isosceles triangles.
3. **Forgetting the reflex angle at the centre:** When the inscribed point sits on the *minor* arc, the matching central angle is the **reflex** angle ($360^\circ - \angle AOB$).
4. **Treating a centre-vertex quadrilateral as cyclic:** A four-sided figure touching $O$ (such as $AXOY$) is *not* cyclic; join $XY$ or look for a true 4-rim-vertex quadrilateral.
5. **Picking the wrong segment in the alternate segment theorem:** Students routinely equate the tangent–chord angle to the angle on the *same* side of the chord (producing $180^\circ - \theta$ instead of $\theta$). Lesson 05's sweep animation prevents this visually.
6. **Missing auxiliary lines:** Examiners note candidates stare at intersecting circles or chords without joining radii to $O$ or drawing the common chord/diameter. Lesson 07 trains explicit auxiliary-line triggers.
7. **Secant length error ($PE \cdot EF$ instead of $PE \cdot PF$):** In JAMB tangent–secant items, multiplying outer part by inner chord instead of outer part by **whole** secant is a perennial MCQ distractor.
8. **Weak prerequisite angle rules:** Parallel-line alternate/corresponding angles and triangle angle sums cause failures even when candidates recognise the circle rule.

**Verified Numerical Chains Used in Unit Exemplars:**
- Chord–Pythagoras (stage): $d = \sqrt{10^2 - 8^2} = \sqrt{100 - 64} = \sqrt{36} = 6\text{ m}$; alt. `5–12–13`: $c = 2\sqrt{13^2 - 5^2} = 2\sqrt{144} = 24\text{ cm}$.
- Angle at centre (stage): $\angle OAB = 36^\circ \implies \angle AOB = 180^\circ - 2(36^\circ) = 108^\circ \implies \angle ACB = 54^\circ$; reflex $= 360^\circ - 108^\circ = 252^\circ \implies \angle AEB = 126^\circ$.
- Cyclic + diameter: $\angle WXZ = 22^\circ$ with diameter $WX \implies \angle WZX = 90^\circ \implies \angle ZWX = 68^\circ \implies \angle ZYX = 180^\circ - 68^\circ = 112^\circ$.
- External tangents: $KM = \sqrt{26^2 - 10^2} = \sqrt{576} = 24\text{ m}$; pole $\angle MGN = 52^\circ \implies \angle MON = 128^\circ$, base $\angle GMN = (180^\circ - 52^\circ)/2 = 64^\circ$.
- Intersecting chords & secant: $6 \times 4 = 3 \times XD \implies XD = 8\text{ m}$; $PT^2 = 4 \times (4 + 5) = 36 \implies PT = 6\text{ m}$.
- Composite Lesson 07 stage blueprint (`A=210°, B=330°, C=30°, D=120°`, diameter $AC$, tangent $AT$): $\angle AOB = 120^\circ \implies \angle ACB = 60^\circ = \angle ADB$; $\angle ABC = \angle ADC = 90^\circ$; $\angle DAB = 75^\circ, \angle BCD = 105^\circ$ ($75^\circ + 105^\circ = 180^\circ$); $\angle OAT = 90^\circ, \angle TAB = 60^\circ$.

---

## 9. Known Misconceptions

| Misconception | What the unit teaches instead |
|---|---|
| *Sector* and *segment* mean the same thing. | A **sector** is bounded by two radii and an arc (wedge/slice); a **segment** is bounded by a chord and an arc. |
| Any four-sided polygon inside a circle is a cyclic quadrilateral. | All **four** vertices must lie on the circumference; a shape with a vertex at centre $O$ does not obey $\text{opp. }\angle\text{s} = 180^\circ$. |
| Angles subtended by an arc at the circumference change as you slide along the arc. | They stay strictly equal anywhere on the same side of the chord (*angles in the same segment*), jumping to $180^\circ - \theta$ only when you cross into the opposite segment. |
| The angle at the centre is always twice the *acute* angle shown, ignoring reflex angles. | Always match the inscribed point to the central angle facing the **same arc**; if the point sits on the minor arc, use the **reflex** central angle ($> 180^\circ$). |
| A tangent–chord angle equals the circumference angle on the *same* side of the chord. | It equals the angle in the **alternate (opposite)** segment across the chord. |
| Two tangents from an external point only mean the angle bisector is equal, not the lengths. | $PA = PB$ in length (proven by RHS congruence), making $\triangle PAB$ isosceles with equal base angles. |
| A line drawn from the centre to a chord always bisects it even at a slant. | Only the **perpendicular** from the centre bisects the chord (and conversely, joining to the midpoint gives $90^\circ$). |
| In $PT^2 = PA \cdot PB$, $PB$ is the chord length inside the circle. | $PA$ is the external segment and $PB$ is the **total** distance from $P$ to the far rim ($PA + AB$). |

---

## 10. Sources Consulted (paraphrased)

- `topics/ss2-math-circle-theorems/sources/Circle Theorems — Course Content (WAEC · NECO · JAMB).pdf`: internal curriculum brief summarising WAEC/NECO/JAMB alignment, WAEC Chief Examiner weakness themes (2009–2021 reports), five WAEC Paper 2 past-question walkthroughs (2009 Q5, 2010 Q7, 2011 Q4, 2013 Q5, 2014 Q12), common errors, a third-party Post-UTME answer-key warning (75° vs 105°), and 2D circle-stage build recommendations (`derive()` from coordinates, whole-degree snapping). Used for conceptual scope, trap synthesis, and kit design guidance only; all story scenarios, lesson breakdowns, and sample chains here are newly authored.
- Web confirmations: WAEC General Mathematics / Plane Geometry syllabus summaries (chord properties, 6–7 core theorems, Paper 1 50-MCQ / Paper 2 40+60-mark structure), NERDC SS2 formal proof standards (`Given / To Prove / Construction / Proof`), WAEC e-Learning Chief Examiner remedies (auxiliary lines, mandatory stated reasons, composite diagram fluency), *New General Mathematics for Senior Secondary Schools 2* chapter progression (chords $\to$ angles/cyclic $\to$ tangents), JAMB UTME Section III Euclidean Geometry & 40-question CBT timing, and NECO SSCE Paper 1/2 structure `[VERIFY primary official syllabus PDFs where noted]`.
- `kits/catalog.md` & `kits/plane-geometry/README.md` (read-only): checked existing kits; `kits/plane-geometry/` currently has only `README.md` (no `kit.js` yet).

### Build notes & kit gaps (for `lesson-renderer` / `kit-builder` / `lesson-architect`)
- **All mathematics visuals must use 2D Paper.js (`paper-core.min.js`), NOT Three.js (CLAUDE.md rule 5b).** Build a reusable **`circle-theorems-2d`** Paper.js kit (or complete `kits/plane-geometry/` + add a circle-theorem module) exposing `derive()` coordinate-driven geometry so every displayed angle/length is calculated live from draggable point coordinates (never hard-coded), angles round to integers, and presets snap to exact whole-degree coordinates.
- **Required Paper.js stage modes (`docs/demo-pack-topics.md` row 8):**
  1. **Draggable live theorem provers** across Lessons 01–06 (draggable chord $AB$, circumference points $C/D$, cyclic vertices $P/Q/R/S$ + centre-trap $O$, external tangent point $K$, tangent–chord sweep $M/P/R/S$, intersecting chords $X$ + area rectangles).
  2. **Stepped proof animations** (4-frame Theorem 1 proof, RHS chord/tangent proofs, 3-frame alternate-segment diameter proof, similar-triangles intersecting-chord proof).
  3. **"Which-Theorem-Applies" Solver** (Lesson 07 + Welcome Hub preview): tapping any unknown angle highlights the underlying geometric pattern (*arrowhead, bow-tie, cyclic 4-gon, $90^\circ$ radius/semicircle, alternate-segment sweep, twin-tangent kite, intersecting chords*), toggles optional auxiliary lines, and checks both numerical value and WAEC reason wording.
- **StoryStage (3D characters only):** `story.js` uses `StoryStage` for the Oke-Ado courtyard / drafting studio Nigerian cast (`kemi`, `bola`, `olatunji`, `musa`); keep all geometric proofs/diagrams in 2D Paper.js.
- **Interactive sort & calculation typesetting:** Keep Phase 2 sort games in pure DOM (`sort-dnd.js`) and all worked calculation chains compatible with `math-solver` (`scripts/compile-math.mjs`, `StudyMath v3`).
- **Video-kit gap:** No 2D circle-theorem explainer video kit exists in `kits/catalog.md` yet (`geometry triangle` is listed on the backlog); if Lessons 02, 05, or 07 are picked for explainer videos in Step 2, the video-kit-engineer can add a `circle-theorems` 2D video kit.
