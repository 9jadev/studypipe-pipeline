---
slug: ss2-math-circle-theorems
title: Circle Theorems — Chord Symmetry, Inscribed Angles, Cyclic Quadrilaterals, Tangents and Intersecting Chords
subject: Mathematics
class: SS2
exams: [WAEC, NECO, JAMB]
practical: false
lessons: 7
duration_min: 80
version: 1
---

# Multi-Lesson Unit Plan: Circle Theorems (`ss2-math-circle-theorems`)

> Contract: `topics/ss2-math-circle-theorems/01-topic-map.md` (7 lessons, anchor mystery *The Oke-Ado Circular Stage Blueprint (Ibadan)*, $r = 10\text{ m}$). All prose, story beats, worked examples, and exercises below are freshly authored and paraphrased. Every planar geometry visual (Welcome Hub hero lab, Welcome Hub explorer, Phase 2 investigation benches, Phase 3 proof/concept zooms, and the Lesson 07 solver) uses **2D Paper.js** (`paper-core.min.js`) per `CLAUDE.md` Rule 5b; only character story scenes use 3D `StoryStage`.

### Anchor Blueprint Model — Oke-Ado Circular Stage Numbers (shared across Lessons 01–07)

| Blueprint element | Exact value | Lesson |
|---|---|---|
| Circular concrete stage rim radius | `r = 10 m`, centre peg `O` | All |
| Front timber baffle chord `AB` | `c = 16 m` (`AM = MB = 8 m`), perpendicular distance `OM = 6 m` | L01 |
| Stage front pillar central angle | `∠AOB = 108°` (`∠OAB = ∠OBA = 36°`), major-arc seat `∠ACB = 54°`, minor-arc apron `∠AEB = 126°` (reflex `∠AOB = 252°`) | L02 |
| Diameter spotlight rig `PQ` | `∠POQ = 180°`, any rim camera `∠PRQ = 90°` | L02 |
| Canopy cyclic quad `PQRS` | `∠P = 76°`, opposite `∠R = 104°`, extended side exterior `∠SRT = 76°` | L03 |
| Bola's false centre-peg frame `PXOY` | `∠XPY = 62°`, facing central `∠XOY = 124°` (`62° + 124° = 186° ≠ 180°`; reflex interior `236°`) | L03 |
| External floodlight tower `K` | Distance `OK = 26 m`, tangent cable ducts `KM = KN = 24 m` | L04 |
| Secondary spotlight pole `G` | Tangent angle `∠MGN = 52°`, central `∠MON = 128°`, chord base `∠GMN = 64°` | L04 |
| Roof-truss safety tangent `TMU` + chord `MP` | Tangent–chord `∠UMP = 64°`, opposite-segment truss `∠MRP = 64°`, same-segment `∠MSP = 116°` | L05 |
| Buried floor conduits crossing at `X` | `AX = 6 m`, `XB = 4 m`, `CX = 3 m` → `XD = 8 m` | L06 |
| External secant duct `PEF` & tangent `PT` | Outer `PE = 4 m`, chord `EF = 5 m`, whole `PF = 9 m` → `PT = 6 m` | L06 |
| City Inspector's composite blueprint audit | `A=210°`, `B=330°`, `C=30°`, `D=120°` (Paper.js $y$-down clockwise; all internal angles identical in $y$-up); diameter `AC`; tangent `AT`; `∠AOB=120°`, `∠ACB=∠ADB=60°`, `∠ABC=∠ADC=90°`, `∠DAB=75°`, `∠BCD=105°`, `∠TAB=60°` | L07 |

*(Coordinate convention note for `kit-engineer`: Lesson 05 sets $M = 270^\circ, P = 38^\circ$ in standard $y$-up polar angles so $M$ sits at the bottom, whereas Lesson 07 sets $A = 210^\circ, B = 330^\circ, C = 30^\circ, D = 120^\circ$ in Paper.js $y$-down screen coordinates so $A\text{–}B\text{–}C\text{–}D$ trace clockwise. Convert consistently to Paper.js canvas coordinates when rendering; every computed internal angle is identical.)*

---

## Part I: Unit Welcome Hub (`html/index.html`)

### 1. Hero & 2D Paper.js Hero Workbench
- **Eyebrow:** `SS2 MATHEMATICS · WAEC · NECO · JAMB · 2D INTERACTIVE GEOMETRY`
- **Display title:** Circle Theorems: *The Oke-Ado Circular Stage Blueprint*
- **Lede:** Across Ibadan's new $10\text{ m}$-radius open-air stage at Oke-Ado, apprentice Bola keeps guessing beam distances and canopy angles by eye—and ordering steel to the wrong cuts. Drag points round the rim, watch angles lock into exact ratios, prove every theorem step by step, and master the diagnostic trick that cracks crowded WAEC diagrams in seconds.
- **CTAs:** `Start guided tour (en-NG) ▷` (`data-tour`) · `Begin Lesson 1 →` (`lessons/lesson-01/index.html`)
- **Hero meta:** `7 lessons · ~9 h 20 min` · `7 2D Paper.js labs + 7 proof zooms` · `84 quiz questions + 7 × 30-mark papers` · `WAEC · NECO · JAMB`
- **2D Paper.js Hero Workbench (`#lab-canvas`, `window.StudyLab`, `circle-theorems-2d` kit — Planar 2D Paper.js, Rule 5b):**
  - Renders a crisp architectural circular floorplan (centre peg $O$, radius $r$, rim circle, coordinate-snapped draggable pins $A, B, C, D$, and dynamic angle arcs/right-angle squares computed live by `derive()` from point positions and rounded to whole degrees).
  - **Three HUD modes:**
    1. `centre` (**Live Angle Ratio**): draggable rim points $A, B, C, D$; live arc fills for $\angle AOB$ and $\angle ACB$; switches automatically to the **reflex** central arc whenever $C$ crosses onto minor arc $AB$; shows $\angle ACB = \angle ADB$ in the same segment and locks $90^\circ$ when $AB$ passes through $O$.
    2. `cyclic-tangent` (**Cyclic & Alternate Segment**): four draggable rim vertices $P, Q, R, S$ showing opposite-angle pairs summing to $180^\circ$ (with an optional toggle pulling a vertex onto $O$ to flash red), OR switch sub-view to tangent $TMU$ + chord $MP$ showing the coloured $\angle UMP$ arc sweeping across the chord onto $\angle MRP$.
    3. `solver` (**Which-Theorem-Applies Preview**): loads the composite Oke-Ado blueprint ($A,B,C,D$ on rim, diameter $AC$, tangent $AT$). Tapping any unknown angle badge illuminates the active geometric shape (arrowhead, bow-tie, semicircle $90^\circ$, cyclic 4-gon, tangent–chord wedge) and displays its standard WAEC reason.
  - **HUD live readouts:** active mode, live angle values from `derive()`, active invariant equation (e.g. `108° = 2 × 54°` or `76° + 104° = 180°`), and WAEC reason banner.

### 2. Marquee (12 terms)
chord · subtend · radius ⊥ chord · angle at centre = 2 × rim · same segment · semicircle = 90° · concyclic · cyclic quad = 180° · exterior = interior opp. · tangent ⊥ radius · alternate segment · `AX·XB = CX·XD`

### 3. Unit Mystery Case File (`#mystery`)
- **Narrative:** At the Oke-Ado Youth Centre in Ibadan, site foreman **Uncle Musa** and surveyor **Engr. Olatunji** are overseeing the concrete floorplan of a circular amphitheatre stage ($r = 10\text{ m}$) centred at a brass peg **$O$**. Apprentice **Bola** trusts guesswork by eye, claiming side seats see a narrower stage, centre-touching four-sided frames still obey $180^\circ$, and tangent angles match corners on the *same* side of a chord. SS2 technical-drawing student **Kemi** must prove every measurement on paper using pure Euclidean circle geometry before steel beams are cut or cable trenches are dug.
- **Clue cards (`.case-card`, 4):**
  1. $16\text{ m}$ timber baffle chord sits $6\text{ m}$ from buried peg $O$.
  2. Every seat along the curved back wall sees the same $54^\circ$ stage view.
  3. Bola's inner frame $PXOY$ hits centre $O$ ($62^\circ + 124^\circ = 186^\circ \ne 180^\circ$).
  4. Roof-truss angle across the tangent equals $64^\circ$, catching Bola's $116^\circ$ error.
- **Exam-weight stats (`.stat`, 3):**
  - `Marks at stake`: Recurring WAEC Paper 2 Section B rider/proof topic (alongside Paper 1 objective items, with exact mark share varying by sitting), flagged across 2009–2021 Chief Examiner reports as a weak spot where missing reasons cost method marks.
  - `Exam boards`: **WAEC · NECO · JAMB** (Papers 1 & 2 proofs/riders; UTME rapid angles & intersecting chords).
  - `Core laws`: **7 core theorems + chord symmetry** (plus intersecting chords, secants & arc/chord mensuration).

### 4. Lesson Journey (`#journey`)
Seven `<article class="lesson reveal is-live">` cards linking to `lessons/lesson-01/index.html` … `lessons/lesson-07/index.html`, each `80 min`, with tags and a one-line promise:
1. **Parts of a Circle & Chord–Centre Symmetry** — recover the buried centre peg and find hidden chord distances. Tags: `vocabulary` `bisector` `Pythagoras`.
2. **Angle at Centre, Same Segment & Semicircle** — prove why every back-row seat sees an identical $54^\circ$. Tags: `Theorem 1` `reflex` `semicircle 90°`.
3. **Cyclic Quadrilaterals & Concyclic Points** — check four-corner canopy frames and spot centre-peg traps. Tags: `cyclic 180°` `exterior angle` `concyclic`.
4. **Tangents & External Point Symmetry** — measure twin floodlight cables and master kite symmetry. Tags: `tangent ⊥ radius` `equal tangents` `RHS`.
5. **The Alternate Segment Theorem** — sweep angles across a chord without falling into the same-side trap. Tags: `alternate segment` `diameter proof` `riders`.
6. **Intersecting Chords, Secants & Arc Links** — calculate buried trench and pipe lengths without digging. Tags: `AX·XB = CX·XD` `PT² = PE·PF` `JAMB`.
7. **The "Which-Theorem-Applies" Exam Clinic** — unlock five-theorem WAEC diagrams using *Mark, Match, Move*. Tags: `Mark Match Move` `auxiliary lines` `WAEC reasons`.
- **Thread note (`.thread-note`):** Every lesson's *Do Now* retrieves prior geometry rules from earlier lessons via `retrieval-bank.js`, while each Phase 4 *Bridge* resolves one more architectural snag on the Oke-Ado blueprint until Lesson 07 passes the final inspection audit.

### 5. Explorer (`#explorer` — 2D Paper.js `#combo-canvas`), Mastery (`#master`), Method (`#method`)
- **Explorer tabs (4, live 2D Paper.js `#combo-canvas` / `#combo-curve` + `#combo-marker` via `welcome-explorer.js`):**
  1. *Central vs Inscribed Angle* — dual panel: mini circle with draggable point $C$ on left, live graph plotting $\theta_{\text{rim}}$ against $\theta_{\text{centre}}$ on right (slope $\frac{1}{2}$, plus a discontinuous step jump when $C$ crosses $A$ or $B$ into the minor arc where the reflex central angle takes over). Detail card: Jump → Lesson 02 · `θ_centre = 2 × θ_rim` · Why: the central angle always doubles the circumference angle facing the *same arc*.
  2. *Same vs Opposite Segment* — mini circle with chord $AB$ and sliding rim point $C$ on left, angle step plot on right showing $\angle ACB$ held flat at $54^\circ$ across the whole major arc and jumping cleanly to $180^\circ - 54^\circ = 126^\circ$ the moment $C$ crosses $A$ or $B$. Jump → Lesson 03 · `∠C_major + ∠C_minor = 180°` · Why: sliding on one side preserves the angle; crossing the chord enters the supplementary opposite segment.
  3. *Tangent–Chord Sweep* — mini circle with tangent $TMU$, chord $MP$, and animated sweep wedge moving from $\angle UMP = 64^\circ$ across chord $MP$ onto $\angle MRP = 64^\circ$, paired with a bar gauge comparing $\angle MRP = 64^\circ$ vs same-segment $\angle MSP = 116^\circ$. Jump → Lesson 05 · `∠UMP = ∠MRP` · Why: the equal angle always sits across the chord in the *alternate* segment.
  4. *Chord Distance Curve* — live chord $AB$ sliding closer/farther from $O$ on left, paired with smooth curve $c = 2\sqrt{r^2 - d^2}$ against distance $d$ ($0 \le d \le 10\text{ m}$) on right, highlighting $(0, 20\text{ m})$ diameter, $(6\text{ m}, 16\text{ m})$ Oke-Ado baffle, and $(10\text{ m}, 0)$ tangent point. Jump → Lesson 01 · `c = 2√(r² − d²)` · Why: shorter distance from $O$ always produces a longer chord, reaching maximum length $2r$ at the diameter.
- **Mastery Outcomes (`01`–`06`):**
  1. Name every circle part accurately and distinguish *sector* from *segment* and *chord* from *secant*.
  2. Prove and compute chord lengths, radii, and centre distances using perpendicular-bisector symmetry and Pythagoras.
  3. Prove and apply the central-angle theorem (both standard and reflex), same-segment equality, and the $90^\circ$ semicircle rule.
  4. Apply opposite-angle and exterior-angle rules of cyclic quadrilaterals while rejecting non-cyclic centre-vertex shapes.
  5. Use tangent–radius perpendicularity, equal external tangents, and the alternate segment theorem in riders and proofs.
  6. Solve JAMB intersecting-chord/secant problems and decompose composite WAEC diagrams with *Mark, Match, Move* and exact bracketed reasons.
- **6 Calculation Archetypes (`#archetypes`, StudyMath v3 plain chains):**
  1. **Chord & Pythagoras:** `d = √(r² − h²) = √(10² − 8²) = √(100 − 64) = √36 = 6 m` (for $r = 10\text{ m}$, $h = c \div 2 = 8\text{ m}$).
  2. **Isosceles radii & central angle:** `a = 180° − (2 × 36°) = 180° − 72° = 108°`; then `b = 108° ÷ 2 = 54°` (or reflex `f = 360° − 108° = 252°`, `e = 252° ÷ 2 = 126°`).
  3. **Cyclic quad & exterior angle:** `r = 180° − 76° = 104°`; algebraic `y = (180 − 30) ÷ 5 = 150 ÷ 5 = 30`.
  4. **Twin tangents & kite:** `k = √(26² − 10²) = √(676 − 100) = √576 = 24 m`; base angle `b = (180° − 52°) ÷ 2 = 128° ÷ 2 = 64°`.
  5. **Alternate segment + triangle sum:** `x = 180° − (64° + 48°) = 180° − 112° = 68°`.
  6. **Intersecting chords & tangent–secant:** `d = (6 × 4) ÷ 3 = 24 ÷ 3 = 8 m`; `t = √(4 × 9) = √36 = 6 m`.
- **Formula strip (`.formula-strip`):** `c = 2√(r² − d²)` · `∠AOB = 2∠ACB` · `∠P + ∠R = 180°` · `∠OTP = 90°` · `PA = PB` · `∠TAB = ∠ACB` · `AX·XB = CX·XD` · `PT² = PE·PF`
- **Myth-Buster Flip Cards (`#myths`, 3 cards):**
  1. *"Walking nearer one side of a circular wall narrows the angle between two stage pillars."* → **False.** Anywhere along the same arc on one side of the chord, the subtended angle stays fixed (*angles in the same segment*).
  2. *"Every four-sided polygon drawn inside a circle has opposite angles adding to 180°."* → **False.** All **four** vertices must lie on the circumference; if one corner sits at centre $O$, it is **not** cyclic.
  3. *"In $PT^2 = PE \cdot PF$, $PF$ means only the chord segment $EF$ inside the circle."* → **False.** $PE$ is the outer portion and $PF = PE + EF$ is the **entire** secant from $P$ to the far point $F$.
- **Method (`#method` & `#kit`):** The 5-step inquiry loop (*1. Wonder → 2. Investigate → 3. Make sense → 4. Apply → 5. Reflect*), "What's inside every lesson" kit list (Do Now cards, 3D character story, Wonder Wall, drag-and-drop sort, interactive 2D Paper.js lab, Paper.js proof zoom, worked examples, the Bridge, 12-question quiz, self-rating, 30-mark assignment), and finale CTA to Lesson 1.

### 6. Spaced Retrieval Bank specification (`assets/js/retrieval-bank.js`)
Exports `l01` … `l07` with `donow` (4 spaced cards each with `from`), `quiz` pointers, and `recall` checklists matching every lesson's Phase 0 and Phase 5 below. Cards in `l02`–`l07` include one-tap *"Revisit Lesson X →"* links.

### 7. Kit Plan (for `lesson-renderer` / `kit-builder`)

| Kit | Status | Needed by | What must be built / reused |
|---|---|---|---|
| `circle-theorems-2d` (extends/pairs with `plane-geometry`) | **new 2D Paper.js kit** (Rule 5b; `kits/plane-geometry/` currently has only `README.md`) | Hub (`#lab-canvas`, `#combo-canvas`), L01–L07 benches & zooms, L07 solver | Parametric offline **Paper.js** (`window.paper` via `assets/js/paper-core.min.js`) planar stage with `derive()` computing every angle and length directly from draggable point coordinates (never hard-coded), whole-degree rounding, exact preset coordinate snapping, named highlightable parts/arcs (`highlight(part)`, `rect(part)`), modes: `parts-chords`, `chord-proof`, `angle-centre`, `theorem1-proof`, `cyclic-quad`, `cyclic-proof`, `tangent-kite`, `tangent-proof`, `alt-segment`, `alt-proof`, `intersecting-chords`, `chords-proof`, `solver`, `auxiliary-clinic`. |
| `circle-stage-props` | **new 3D StoryStage props** (characters/courtyard only, not geometry proofs) | Story L01–L07 (`story.js`) | Set 1 (*Oke-Ado Youth Centre circular concrete stage, brass peg $O$, timber baffle, canopy poles, floodlight tower, cable trench markers, drafting easel*) and Set 2 (*School Geometry & Technical Drawing Studio*); cast helpers for `kemi`, `bola`, `olatunji`, `musa`. |
| `math-solver` | reuse (no gap) | Hub archetypes, L01–L07 worked examples, exit tickets, quiz & assignment solutions | StudyMath v3 (`scripts/compile-math.mjs`) verifies and typesets every calculation chain. |
| `circle-theorems` (video kit) | **video kit gap** (backlog lists `geometry triangle`) | Explainer videos (L02, L05, L07) | 2D animated circle-theorem video kit (rotatable/draggable points, live arc sweeps, auxiliary dashed lines, WAEC proof overlay) to be added by `video-kit-engineer` in `kits/video/` when building L02/L05/L07 videos. |

---

## Part II: The Seven 5-Phase Lessons (`html/lessons/lesson-01/` … `lesson-07/`)

Shared lesson shell across all seven lessons: top navigation bar with breadcrumb `← Unit Overview` (`../../index.html`), sibling switcher `L1`–`L7`, previous/next footer links, and 12 phases/sections (`#donow`, `#story`, `#wonder`, `#sort`, `#practical`, `#concepts`, `#zoom`, `#examples`, `#bridge`, `#quiz`, `#reflect`, `#assignment`, `#teacher-notes`). Story cast keys: `kemi`, `bola`, `olatunji`, `musa`.

---

### LESSON 01: Parts of a Circle, Subtended Angles & Chord–Centre Symmetry
- **Folder:** `html/lessons/lesson-01/` · **Duration:** 80 min · **Competences:** L1, L2, L4, L5
- **Eyebrow:** Lesson 01 · Interactive 2D construction + inquiry · 80 minutes
- **Guiding Question:** Why does a $16\text{ m}$ straight timber baffle sit $6\text{ m}$ from the centre peg—and how can two chalk chords recover a buried centre?
- **Objectives:**
  1. **01** · Identify and distinguish all parts of a circle (*centre, radius, diameter, chord, minor/major arc, sector, segment, semicircle, tangent, secant*).
  2. **02** · Interpret geometric phrases accurately: explain what *"chord AB subtends angle ACB at C"* and *"concyclic points"* mean.
  3. **03** · State and prove (by RHS congruence) that the perpendicular from the centre bisects a chord, and apply its SSS converse.
  4. **04** · Apply the rule that equal chords are equidistant from the centre, and recover an unknown circle centre using perpendicular bisectors of two non-parallel chords.
  5. **05** · Calculate chord lengths, radii, and perpendicular distances using $r^2 = d^2 + (c/2)^2$.

#### 0. Warm-up · Do Now (5 min, `from: 0`)
1. **Q:** What is the sum of angles on a straight line, and the sum of interior angles in any triangle?
   **A:** Angles on a straight line sum to **$180^\circ$**; interior angles of a triangle sum to **$180^\circ$**.
2. **Q:** In triangle $OAB$, if $OA = OB$ and $\angle AOB = 100^\circ$, find $\angle OAB$.
   **A:** Equal sides make an **isosceles triangle** with equal base angles: `a = (180° − 100°) ÷ 2 = 80° ÷ 2 = 40°`.
3. **Q:** A right-angled triangle has hypotenuse $10\text{ m}$ and one shorter side $8\text{ m}$. Calculate the third side.
   **A:** By Pythagoras' theorem: `d = √(10² − 8²) = √(100 − 64) = √36 = 6 m`.
4. **Q:** Name the four conditions that prove two triangles are congruent.
   **A:** **SSS** (three sides), **SAS** (two sides and included angle), **ASA/AAS** (two angles and corresponding side), and **RHS** (right angle, hypotenuse, one other side).

#### 1. Wonder · The Story & Wonder Wall (9 min)
- **3D Story Scene (`#story-stage`, `story.js`, scene key: `story`), Set 1 (Oke-Ado Courtyard):**
  1. `shot: [[0, 2.5, 7.5], [0, 0.9, 0]]`, `who: "musa"` — pointing to the $10\text{ m}$-radius circular concrete apron where fresh mortar covers the central brass peg $O$: "The plasterers buried our brass centre peg before we chalked the stage layout. All we know is the rim radius is 10 metres and this front timber baffle chord $AB$ measures 16 metres." `caption: "Oke-Ado Youth Centre, Ibadan — r = 10 m stage."`
  2. `shot: [[3.2, 1.8, 5.2], [0, 0.5, 0]]`, `who: "bola"` — tapping the baffle plank carelessly with a chalk stick: "Easy! A radius is 10 metres, half the plank is 8 metres, and any line from the rim to the plank cuts it in two—so it sits about 4 metres from the middle."
  3. `who: "kemi"` — shaking her head and holding up a carpenter's square: "Only a line drawn **perpendicular** from the centre cuts a chord cleanly in half! A slanted line cuts it unevenly—and you didn't form a right-angled triangle."
  4. `who: "olatunji"` — stepping onto the rim with two long tape chords: "Before we break any fresh concrete looking for peg $O$, prove how far the baffle really sits from the centre—and show Uncle Musa how two chords on the rim pinpoint a lost centre."
  5. `shot: [[0, 2.1, 6.2], [0, 1.1, 0]]` (Set 2: Studio drafting board), `who: "kemi"` — projecting the 2D circle blueprint: "First let's lock down the exact names—chord, arc, sector, segment, secant, tangent—so nobody mixes them up."
- **Collapsible Text Transcript (`#story-text`):** Full dialogue accessible for low-end devices.
- **Wonder Wall (`#wonder`):**
  - **Prompt:** *Before measuring on the floorplan: what must be true about a line from the centre so it cuts a chord exactly in half—and can just two chords locate a hidden centre peg?*
  - **Seed Notes (4):**
    - *"Any line from the middle splits a chord in half? — Bola"*
    - *"It must meet the chord at 90 degrees so you get two matching right triangles. — Kemi"*
    - *"Is a segment the same slice as a pizza-wedge sector? — Tolu"*
    - *"If two chords are parallel, do their middle lines cross at the centre? — Ayo"*

#### 2. Investigate · Sort Game & 2D Paper.js Virtual Lab (25 min)
- **2A. Interactive Sort Game (`#sort`, pure DOM `sort-dnd.js`):**
  - **Title & Intro:** *Know Your Circle Parts:* drag each geometric feature or description into the right category before proving any theorem.
  - **Bins (3):** `lines` (*Straight Lines & Line Segments*), `regions` (*2D Regions Inside the Circle*), `curves` (*Curved Boundary Parts*)
  - **Items (12):**
    1. `radius` — *Radius* (`📏` → `lines`): Straight segment joining centre $O$ to any point on the rim; every radius in one circle has equal length.
    2. `diameter` — *Diameter* (`↔️` → `lines`): Longest chord, passing straight through the centre ($= 2r$).
    3. `chord` — *Chord* (`➖` → `lines`): Straight line segment joining *any* two points on the circumference (not necessarily through $O$).
    4. `tangent` — *Tangent* (`📐` → `lines`): Straight line outside the circle that touches the circumference at **one** point only.
    5. `secant` — *Secant* (`✂️` → `lines`): Straight line that passes right through and cuts the circle at **two** distinct points.
    6. `minor-sector` — *Minor Sector* (`🍕` → `regions`): Wedge-shaped region bounded by **two radii** and a minor arc ("pizza slice").
    7. `major-sector` — *Major Sector* (`🥧` → `regions`): Larger wedge bounded by two radii and the major arc.
    8. `minor-segment` — *Minor Segment* (`🌙` → `regions`): Smaller region cut off between a **chord** and a minor arc (no centre inside if not a semicircle).
    9. `major-segment` — *Major Segment* (`🌗` → `regions`): Larger region bounded by a chord and the major arc.
    10. `semicircle` — *Semicircle* (`🌓` → `regions`): Half-circle bounded by a diameter and its arc (both a sector of $180^\circ$ and a segment!).
    11. `minor-arc` — *Minor Arc* (`⌒` → `curves`): Shorter curved piece of the circumference connecting two points ($< \text{half}$).
    12. `major-arc` — *Major Arc* (`⭕` → `curves`): Longer curved path around the circumference between two points ($> \text{half}$).
- **2B. Interactive 2D Paper.js Geometry Lab (`#practical`, scene key: `bench`, `circle-theorems-2d` kit, `parts-chords` mode — Rule 5b):**
  - **Method Cards (4, `.method`):**
    1. **Inspect parts & subtending arms:** Tap each vocabulary chip (*chord, radius, diameter, sector, segment, tangent, secant, subtend*) to watch it illuminate cleanly on the 2D stage and notice what forms its boundary.
    2. **Test the perpendicular vs slanted line:** Drag chord $AB$ to change its length $c$, then toggle **$OM$ slanted vs $OM \perp AB$**; observe when $AM$ and $MB$ become equal.
    3. **Compare two equal chords:** Switch on the second chord $CD$ and adjust its length to match $AB$; watch distances $OM$ and $ON$ update live.
    4. **Recover a hidden centre:** Hide $O$, draw two non-parallel chords $PQ$ and $RS$, and toggle their perpendicular bisectors to watch where they cross (also test parallel chords!).
  - **2D Paper.js Stage Specification (`bench`):**
    - Planar canvas (`r = 10.0 m` scale) showing centre $O$, draggable endpoints $A, B$, midpoint $M$, optional free point $K$ on $AB$ (for slanted $OK$), second draggable chord $CD$ with $ON \perp CD$, and interactive part-highlighter overlay (shaded sector vs shaded segment, arc highlight, dashed subtend rays to point $C$).
    - **Controls:** Mode switch (`Vocabulary Highlighter` / `Chord Bisector & Equal Chords` / `Recover Buried Centre`), part buttons (`chord`, `sector`, `segment`, `tangent`, `secant`, `subtend`), draggable endpoints $A, B, C, D$, toggle **Snap $OM \perp AB$**, toggle **Hide/Show Centre $O$**, **Record Row** button, **Reset**.
    - **Live `derive()` readouts:** `r` ($10.0\text{ m}$), chord length $c = |AB|$, halves $AM$ and $MB$, angle $\angle OMA$, centre distance $d = |OM|$, and $d_2 = |ON|$ for second chord.
    - **Named parts for `StudyNarrator`:** `centre-O`, `chord-AB`, `perp-OM`, `segment-shade`, `sector-shade`, `tangent-line`, `bisectors`.
    - **Events:** emits `l1:bench` per recorded chord test, `l1:bench-done` after recording 3 chord lengths + testing centre recovery.
  - **Interactive Investigation Table (`#results-table`):**
    - Columns: Trial · Chord length $c\text{ (m)}$ · Half-chord $AM = MB\text{ (m)}$ · Centre distance $d = OM\text{ (m)}$ · Check $d^2 + (c/2)^2\text{ (m}^2\text{)}$.
  - **Expected Results (`#expected`, $r = 10.0\text{ m}$):**
    - Trial 1: $c = 12.0\text{ m} \implies AM = 6.0\text{ m},\; d = 8.0\text{ m},\; 8^2 + 6^2 = 100\text{ m}^2 = r^2$.
    - Trial 2 (Oke-Ado baffle): $c = 16.0\text{ m} \implies AM = 8.0\text{ m},\; d = 6.0\text{ m},\; 6^2 + 8^2 = 100\text{ m}^2 = r^2$.
    - Trial 3: $c = 19.2\text{ m} \implies AM = 9.6\text{ m},\; d = 2.8\text{ m},\; 2.8^2 + 9.6^2 = 7.84 + 92.16 = 100\text{ m}^2 = r^2$.
    - Trial 4 (Diameter): $c = 20.0\text{ m} \implies AM = 10.0\text{ m},\; d = 0.0\text{ m},\; 0^2 + 10^2 = 100\text{ m}^2 = r^2$.
    - Pattern check: as chord $AB$ moves **closer** to centre $O$ ($d$ decreases), chord length $c = 2\sqrt{r^2 - d^2}$ **increases**, reaching maximum $2r$ at $d = 0$.
  - **Drafting Precautions (past tense) & Common Errors:**
    - *Precautions:* Construction arcs for each perpendicular bisector were drawn with a fixed compass radius greater than half the chord length; the two chosen chords were made non-parallel so their bisectors intersected cleanly at a single point; right angles and scale lengths were checked before taking readings.
    - *Common Errors (with consequence):* Using a slanted line $OK$ instead of the perpendicular $OM$ left $AK \ne KB$ and made the computed distance **smaller** than $r^2 - (c/2)^2$ allowed; using two nearly parallel chords made the intersection of their bisectors stretch along a wide smear, producing an inaccurate centre $O$; mixing up *sector* (two radii + arc) with *segment* (chord + arc) caused wrong boundary identification in word problems.
  - **Analysis Questions (5 `.aq` with locked `.solution`):**
    1. When $OK$ is slanted ($\angle OKA \ne 90^\circ$), why does $K$ fail to bisect $AB$?
    2. What happens to the chord length when $d$ shrinks towards $0$, and what special name does the chord take at $d = 0$?
    3. Two chords $AB$ and $CD$ both measure $14\text{ m}$ inside the same circle. What must be true about their distances from $O$?
    4. Why must the two chords used to recover a buried centre $O$ NOT be parallel?
    5. Explain in one clear sentence the difference between a **segment** and a **sector**, and explain what *"chord $PQ$ subtends $\angle PRQ$ at $R$"* means.

#### 3. Make sense · Core Concepts & 2D Paper.js Proof Zoom (15 min)
- **Key Language & Definitions (`#concepts`):**
  - *Subtends:* A chord $AB$ (or arc $AB$) **subtends** an angle $\angle ACB$ at point $C$ when two straight segments run from endpoints $A$ and $B$ to meet at $C$.
  - *Concyclic points:* Points that all lie on the **same circumference** are called **concyclic**.
  - *Chord vs Secant vs Tangent:* A **chord** stops on the rim (two endpoints on the circle); a **secant** extends beyond both intersection points; a **tangent** stays outside and kisses the rim at one point only.
- **Core Chord Theorems (`.callout.big` + Formal WAEC 4-Part Proofs):**
  - **Chord Theorem A:** *A straight line drawn from the centre of a circle perpendicular to a chord bisects the chord.* (**WAEC reason:** *perpendicular from centre bisects chord*.)
    - **Proof (Given / To Prove / Construction / Proof):**
      - *Given:* Circle centre $O$, chord $AB$, and $OM \perp AB$ at $M$.
      - *To Prove:* $AM = MB$.
      - *Construction:* Join $OA$ and $OB$.
      - *Proof:* In $\triangle OAM$ and $\triangle OBM$: (1) $\angle OMA = \angle OMB = 90^\circ$ (given $OM \perp AB$); (2) $OA = OB$ (radii of the same circle); (3) $OM = OM$ (common side). Hence $\triangle OAM \equiv \triangle OBM$ (**RHS**), so $AM = MB$. *Proved.*
  - **Converse:** *The line joining the centre of a circle to the midpoint of a chord is perpendicular to the chord.* (**SSS** congruence: $OA=OB$, $AM=BM$, $OM=OM$).
  - **Chord Theorem B:** *Equal chords of a circle are equidistant from the centre* (and conversely, chords equidistant from the centre are equal in length).
- **Equations (`.eq`):**
  - `r² = d² + (c ÷ 2)²` (`data-note="Pythagoras links the radius r (hypotenuse), centre distance d, and half-chord c/2."`)
  - `c = 2 × √(r² − d²)` (`data-note="Full chord length is twice the half-chord found by Pythagoras."`)
  - `d = √(r² − (c ÷ 2)²)` (`data-note="Perpendicular distance from the centre peg to the chord."`)
- **Comparison Table (`#props-table`):** *Segment vs Sector* and *Chord vs Secant vs Tangent* across Boundary lines, Passes through $O$?, Number of circle intersections, and Everyday Nigerian object (e.g., *calabash slice vs pizza/cake wedge*).
- **Interactive Preset Explorer (`#pos-explorer`):** Tap distance pins along the $r = 10\text{ m}$ stage (`d = 0, 2.8, 6.0, 8.0, 10.0 m`) to read live half-chord `c/2`, full chord `c`, and central angle status (diameter at $0\text{ m}$, tangent limit at $10\text{ m}$).
- **2D Paper.js Proof & Congruence Zoom (`#zoom`, scene key: `zoom`, `circle-theorems-2d` kit, `chord-proof` mode — Rule 5b):**
  - **Visual Specification:** Close-up on $\triangle OAM$ and $\triangle OBM$ inside the circle. A 4-step slider highlights: (1) right-angle squares at $M$, (2) matching hypotenuse ticks on radii $OA = OB$, (3) shared leg $OM$, (4) RHS overlay sliding $\triangle OAM$ onto $\triangle OBM$ so $AM = MB$ locks with matching tick marks. A second tab (`Buried Peg`) steps through perpendicular bisectors of two non-parallel chords crossing at $O$.
  - **Live `.counters`:** `OA (= OB)`, `∠OMA`, `AM`, `MB`, `OM (d)`.

#### 4. Apply · Worked Examples, The Bridge & Quiz (20 min)
- **4A. Step-by-Step Worked Examples (`#examples`):**
  1. **Worked Example 1 (`#ex1` · Stage Baffle Distance):** On the Oke-Ado circular stage of radius $10\text{ m}$ (centre $O$), straight baffle chord $AB$ has length $16\text{ m}$. Calculate the perpendicular distance $OM$ from $O$ to $AB$.
     1. Since $OM \perp AB$, $OM$ bisects $AB$ (*perpendicular from centre bisects chord*), giving half-chord $AM$: `h = 16 ÷ 2 = 8 m`.
     2. In right-angled $\triangle OMA$, apply Pythagoras' theorem with $OA = 10\text{ m}$: `d = √(r² − h²) = √(10² − 8²) = √(100 − 64) = √36 = 6 m`.
     - `.answer-line`: `OM = 6 m`.
  2. **Worked Example 2 (`#ex2` · Chord Length from Radius & Distance):** A circular courtyard fountain on an architect's scale plan has radius $13\text{ cm}$. A stone edging chord lies $5\text{ cm}$ from the centre $O$. Calculate the length of the chord.
     1. Drop $OM \perp PQ$ so $OM = 5\text{ cm}$ and $PQ = 2 \times PM$ (*perpendicular from centre bisects chord*).
     2. Find half-chord $PM$: `h = √(r² − d²) = √(13² − 5²) = √(169 − 25) = √144 = 12 cm`.
     3. Double the half-chord to get full chord $PQ$: `c = 2 × 12 cm = 24 cm`.
     - `.answer-line`: `Chord PQ = 24 cm`.
  3. **Worked Example 3 (`#ex3` · Distance Between Two Parallel Chords):** Two parallel chords of lengths $16\text{ cm}$ and $12\text{ cm}$ lie on **opposite** sides of the centre $O$ of a circle of radius $10\text{ cm}$. Find the perpendicular distance between the two chords.
     1. Half-length of the $16\text{ cm}$ chord: `h₁ = 16 ÷ 2 = 8 cm`. Its distance from $O$: `d₁ = √(10² − 8²) = √(100 − 64) = √36 = 6 cm` (*perpendicular from centre bisects chord*).
     2. Half-length of the $12\text{ cm}$ chord: `h₂ = 12 ÷ 2 = 6 cm`. Its distance from $O$: `d₂ = √(10² − 6²) = √(100 − 36) = √64 = 8 cm`.
     3. Because the chords sit on opposite sides of $O$, add their perpendicular distances: `D = 6 cm + 8 cm = 14 cm`. *(Note: if on the same side, subtract: $8 - 6 = 2\text{ cm}$.)*
     - `.answer-line`: `Distance between chords = 14 cm`.
  4. **Worked Example 4 (`#ex4` · Radius & Isosceles Chord Angle):** A chord $XY$ of length $30\text{ cm}$ lies $8\text{ cm}$ from the centre $O$ of a circle. Find (a) the radius of the circle, and (b) $\angle OXY$ if $\angle XOY = 124^\circ$.
     1. Half-chord $XM$: `h = 30 ÷ 2 = 15 cm` (*perpendicular from centre bisects chord*).
     2. Radius $OX$: `r = √(d² + h²) = √(8² + 15²) = √(64 + 225) = √289 = 17 cm`.
     3. Since $OX = OY$ (radii), $\triangle OXY$ is isosceles, so $\angle OXY = \angle OYX$: `a = (180° − 124°) ÷ 2 = 56° ÷ 2 = 28°`.
     - `.answer-line`: `r = 17 cm`, `∠OXY = 28°`.
- **4B. The Bridge: Solving the Anchor Mystery (`#bridge`):**
  - On the 2D Paper.js bench, switch to `Recover Buried Centre`, set two non-parallel rim chords on the $r = 10\text{ m}$ blueprint, and click **Construct Bisectors** to recover peg $O$ beneath the mortar; then place Uncle Musa's $16\text{ m}$ baffle chord $AB$ and drop $OM \perp AB$ to read $d = 6.0\text{ m}$ (catching Bola's $4\text{ m}$ guess).
  - Unlocks `.vt-verdict`: *Peg $O$ lies at the unique intersection of the perpendicular bisectors of any two non-parallel rim chords, and the $16\text{ m}$ baffle sits exactly $6\text{ m}$ from $O$ because $OM \perp AB$ forms a $6\text{–}8\text{–}10$ right triangle.*
  - `.callout.big#big-idea`: *Only the perpendicular from the centre bisects a chord—turning every chord problem into two congruent right-angled triangles with the radius as hypotenuse.*
- **4C. 12-Question WAEC/NECO/JAMB Quiz (`#quiz`):**
  - Rendered from `03-questions.md` § Lesson 01 (`window.LESSON_QUIZ`).

#### 5. Reflect & Assignment (10 min + 40 min home)
- **5A. Self-Assessment Rubric (`#reflect`, 1–4):**
  1. I can identify and distinguish *chord, diameter, arc, sector, segment, tangent,* and *secant* without mixing them up.
  2. I can explain precisely what *"chord AB subtends angle ACB"* and *"concyclic"* mean.
  3. I can prove and use the rule that the perpendicular from the centre bisects a chord (and its converse).
  4. I can calculate a radius, chord length, or distance from $O$ using $r^2 = d^2 + (c/2)^2$.
  5. I can recover the centre of any given circle or circular arc using perpendicular bisectors of two chords.
- **Exit Ticket (`.aq` · 2 marks, locked):** A chord of length $16\text{ cm}$ sits $15\text{ cm}$ from the centre $O$ of a circle. Calculate the radius of the circle.
  - *Locked Solution:* Half-chord `h = 16 ÷ 2 = 8 cm` (*perpendicular from centre bisects chord*, 1 mark); `r = √(15² + 8²) = √(225 + 64) = √289 = 17 cm` (1 mark).
- **Blank-Page Recall (`#recall-box`):** sector vs segment · chord vs secant vs tangent · meaning of *subtend* & *concyclic* · perpendicular from centre bisects chord (RHS) · converse (SSS) · equal chords equidistant from $O$ · $r^2 = d^2 + (c/2)^2$.
- **5B. Home Assignment (`#assignment`):**
  - **Part A · Practical Home Investigation (Compass / Tin-Lid Construction):** Trace round a circular tin lid or small bowl on plain paper, cut out or outline the circle *without* marking the centre, then fold (or draw with ruler and compass) two non-parallel chords and construct their perpendicular bisectors to pinpoint $O$. Measure $r$, draw a third chord, measure its length $c$ and distance $d$ from $O$, and verify $r^2 \approx d^2 + (c/2)^2$ within $\pm 1\text{ mm}$.
  - **Part B · Written Exam Questions (30 marks):** 8 structured WAEC/NECO questions (`b1`–`b8`) from `03-questions.md` § Lesson 01 with locked solutions and marking notes.
- **Teacher Notes (`#teacher-notes`):**
  - *Timetable (80 min):* 0–5 Do Now · 5–14 Wonder · 14–45 Investigate (Sort + 2D Paper.js Chord Lab) · **45–50 Active Movement Break** (*"Human Chord & Peg":* students stand in a large circle around one student acting as peg $O$; pairs hold a rope chord while a third student walks perpendicular from $O$ to check both rope halves match, then steps closer so the rope must lengthen) · 50–65 Make Sense · 65–75 Apply & Bridge · 75–80 Reflect.
  - *Support / Stretch:* Support with pre-drawn right-triangle templates highlighting $r$ as hypotenuse; Stretch with parallel-chords *same-side vs opposite-side* two-case problem.
  - *Transversal Competences:* **L1** (predicting before testing bisector conditions), **L2** (linking geometry vocabulary to clear English explanations and Ibadan stage layout), **L4** (reading 2D vector diagrams and tables), **L5** (manipulating live points on Paper.js).

---

### LESSON 02: Angle at the Centre, Angles in the Same Segment & Angle in a Semicircle
- **Folder:** `html/lessons/lesson-02/` · **Duration:** 80 min · **Competences:** L1, L2, L4, L5
- **Eyebrow:** Lesson 02 · Interactive 2D theorem lab + formal proof · 80 minutes
- **Guiding Question:** Why does every back-row seat along the curved wall see the exact same $54^\circ$ stage width—and why does a diameter lock every view at $90^\circ$?
- **Objectives:**
  1. **01** · State and formally prove Theorem 1 (*the angle subtended by an arc at the centre is twice the angle subtended at the circumference*), covering standard, outside-$O$, and **reflex** cases.
  2. **02** · Deduce and apply Corollary 1: angles subtended by the same arc/chord in the **same segment** are equal.
  3. **03** · Deduce and apply Corollary 2: the angle in a **semicircle** is $90^\circ$ (and its diameter converse).
  4. **04** · Spot hidden **isosceles triangles formed by two radii** ($OA = OB$) immediately whenever centre $O$ is marked.
  5. **05** · Write crisp calculations with standard WAEC bracketed reasons for every line.

#### 0. Warm-up · Do Now (5 min, `from: 1`)
1. **Q:** Why do two radii $OA$ and $OB$ meeting chord $AB$ always create an isosceles triangle? *(Revisit Lesson 1 →)*
   **A:** All radii of a circle are equal ($OA = OB$), so $\triangle OAB$ has two equal sides and equal base angles ($\angle OAB = \angle OBA$).
2. **Q:** Explain what *"arc AB subtends $\angle ACB$ at C"* means. *(Revisit Lesson 1 →)*
   **A:** Straight lines drawn from endpoints $A$ and $B$ of arc $AB$ meet at point $C$ on the circumference to form $\angle ACB$.
3. **Q:** On the $r = 10\text{ m}$ stage, chord $PQ$ sits $6\text{ m}$ from $O$. Find its length. *(Revisit Lesson 1 →)*
   **A:** Half-chord `h = √(10² − 6²) = √(100 − 36) = √64 = 8 m`; full chord `c = 2 × 8 m = 16 m`.
4. **Q:** In $\triangle XYZ$, exterior angle at $Z$ is adjacent to $\angle XZY$. How does it relate to $\angle X$ and $\angle Y$?
   **A:** The exterior angle of a triangle equals the **sum of the two interior opposite angles** ($\angle X + \angle Y$).

#### 1. Wonder · The Story & Wonder Wall (9 min)
- **3D Story Scene (`#story-stage`, `story.js`, scene key: `story`), Set 1 then Set 2:**
  1. `shot: [[0, 2.6, 8.0], [0, 0.8, 0]]`, `who: "musa"` — pointing to two front stage pillars $A$ and $B$ set so $\angle AOB = 108^\circ$ at peg $O$: "Our sound engineer wants the audience viewing angle between speakers $A$ and $B$ to stay fair across the back row." `caption: "Oke-Ado Stage — front speaker arc AOB = 108°."`
  2. `who: "bola"` — waving towards the far left corner of the curved back rim: "A seat dead centre at the back gets the wide $54^\circ$ view, obviously—but anyone sitting off to the side gets squeezed down to $30^\circ$ or $35^\circ$!"
  3. `who: "kemi"` — walking along the back rim with a sighting frame and laughing: "Wait until we measure it, Bola. Moving along this back arc doesn't shrink the angle by a single degree!"
  4. `who: "musa"` — pointing to the front apron (minor arc between $A$ and $B$) and to two diameter poles $P, Q$: "What about a VIP bench on the front apron—or a spotlight camera mounted anywhere on the rim facing diameter $PQ$?"
  5. `shot: [[0, 2.2, 6.2], [0, 1.1, 0]]` (Set 2: Drafting studio), `who: "olatunji"` — opening the 2D Paper.js circle prover: "One central-angle law explains all three—the back row, the front apron, and the $90^\circ$ diameter camera—as soon as you draw a line through centre $O$ and use equal radii."
- **Collapsible Text Transcript (`#story-text`):** Full dialogue fallback.
- **Wonder Wall (`#wonder`):**
  - **Prompt:** *If $\angle AOB = 108^\circ$, what happens to $\angle ACB$ as seat $C$ slides sideways along the back arc towards $A$—and what happens if $C$ hops onto the front apron between $A$ and $B$?*
  - **Seed Notes (4):**
    - *"Side seats must see a narrower angle than the middle seat! — Bola"*
    - *"I bet it stays 54° everywhere along the back curve. — Kemi"*
    - *"On the front apron between A and B, it looks wider than 90°. — Tolu"*
    - *"Wait—why does a diameter always give 90°? — Ayo"*

#### 2. Investigate · Sort Game & 2D Paper.js Virtual Lab (25 min)
- **2A. Interactive Sort Game (`#sort`, pure DOM `sort-dnd.js`):**
  - **Title & Intro:** *Which Rule Unlocks It?* Sort each geometric clue into the theorem that directly gives the next step.
  - **Bins (3):** `centre-twice` (*Angle at Centre = 2 × Rim*), `same-segment` (*Angles in the Same Segment*), `semicircle-90` (*Angle in a Semicircle = 90°*)
  - **Items (10):**
    1. *Given $\angle AOB = 124^\circ$ at centre $O$; find $\angle ACB$ on the major arc* → `centre-twice`
    2. *Seat $C$ lies on the minor arc $AB$ with $\angle ACB = 118^\circ$; find non-reflex $\angle AOB$* → `centre-twice` (use reflex central angle $= 236^\circ$, then $360^\circ - 236^\circ$)
    3. *Given $\angle OAB = 28^\circ$ with centre $O$; find $\angle ACB$* → `centre-twice` (first $OA = OB \implies \angle AOB = 124^\circ$, then halve)
    4. *Chords $PR$ and $QS$ cross inside a circle; $\angle QPR = 34^\circ$ and we need $\angle QSR$* → `same-segment` (both stand on arc $QR$ on the same side)
    5. *A "bow-tie" shape stands on base chord $AB$ with top vertices $C, D$ on the major arc* → `same-segment`
    6. *Sliding a rim point along one side of chord $AB$ without crossing $A$ or $B$* → `same-segment`
    7. *Chord $PQ$ passes straight through centre $O$; find $\angle PRQ$ at rim point $R$* → `semicircle-90`
    8. *A circle diagram marks diameter $WX$ and asks for $\angle WZX$ in $\triangle WZX$* → `semicircle-90`
    9. *Chord $AB$ subtends $\angle ACB = 90^\circ$ at the circumference; prove $AB$ passes through $O$* → `semicircle-90` (diameter converse)
    10. *In $\triangle DEF$ inside a circle, $DE$ is a diameter and $\angle FDE = 37^\circ$; find $\angle DEF$* → `semicircle-90` (first mark $\angle DFE = 90^\circ$, then subtract from $180^\circ$)
- **2B. Interactive 2D Paper.js Geometry Lab (`#practical`, scene key: `bench`, `circle-theorems-2d` kit, `angle-centre` mode — Rule 5b):**
  - **Method Cards (4, `.method`):**
    1. **Test the arrowhead (`O inside`):** Set $\angle AOB = 108^\circ$ ($\angle OAB = 36^\circ$); drag $C$ across the top major arc and watch both $\angle ACB$ and the ratio $\angle AOB \div \angle ACB$.
    2. **Cross the "O outside" boundary:** Drag $C$ close to $A$ or $B$ (without crossing them) so $O$ falls *outside* $\triangle ACB$; verify whether $\angle AOB = 2\angle ACB$ still holds.
    3. **Hop onto the minor arc (`Reflex case`):** Drag $C$ past $A$ onto the bottom minor arc; watch the shaded central arc flip to the **reflex** angle $252^\circ$ and read $\angle ACB$.
    4. **Bow-tie & Diameter presets:** Switch on second rim point $D$ to test same-side vs opposite-side chords, then tap **Diameter Preset** to lock $AB$ through $O$ and drag $C$ around both semicircles.
  - **2D Paper.js Stage Specification (`bench`):**
    - Planar stage showing circle, centre $O$, draggable points $A, B, C, D$ (snapping cleanly to whole-degree angles), filled colour-coded angle wedges (central wedge at $O$, inscribed wedges at $C$ and $D$), dashed auxiliary ray option (`C–O–extended`), and a live `derive()` banner computing $\angle AOB$ (matching arc), $\angle ACB$, $\angle ADB$, and ratio $\angle AOB / \angle ACB$.
    - **Controls:** Presets (`O inside / Arrowhead`, `O outside`, `Minor arc / Reflex`, `Bow-tie Same Segment`, `Diameter Semicircle`), toggle **Show point D**, toggle **Show reflex arc**, **Record View**, **Reset**.
    - **Named parts for `StudyNarrator`:** `centre-O`, `angle-AOB`, `angle-ACB`, `angle-ADB`, `reflex-arc`, `diameter-AB`, `chord-AB`.
    - **Events:** emits `l2:bench` per preset check, `l2:bench-done` after verifying all 4 presets + bow-tie check.
  - **Interactive Investigation Table (`#results-table`):**
    - Columns: Configuration · Central angle facing same arc ($^\circ$) · Circumference $\angle ACB$ ($^\circ$) · Ratio ($\text{centre} \div \text{rim}$) · Rule confirmed.
  - **Expected Results (`#expected`, $\angle AOB_{\text{minor}} = 108^\circ$):**
    - Arrowhead ($C$ at top, $90^\circ$): Central $= 108^\circ$, $\angle ACB = 54^\circ$, Ratio $= 2.00$ (*O inside*).
    - Slanted ($C$ at $20^\circ$, $O$ outside $\triangle ACB$): Central $= 108^\circ$, $\angle ACB = 54^\circ$, Ratio $= 2.00$ (*O outside*).
    - Minor arc ($C$ at bottom, $270^\circ$): Reflex central $= 252^\circ$, $\angle ACB = 126^\circ$, Ratio $= 2.00$ (*reflex case*).
    - Bow-tie ($C$ at $140^\circ$, $D$ at $50^\circ$, same side): Central $= 108^\circ$, $\angle ACB = 54^\circ$ ($\angle ADB = 54^\circ$), Ratio $= 2.00$ (*equal in same segment*).
    - Diameter ($A = 180^\circ, B = 0^\circ$): Central $= 180^\circ$, $\angle ACB = 90^\circ$ everywhere (*semicircle*).
  - **Diagram Reading Precautions (past tense) & Common Errors:**
    - *Precautions:* The arc that both angles stood upon was traced with two fingers from $A$ and $B$ before reading the central angle; whenever two radii met a chord at $O$, equal-length tick marks were added first; exam diagrams were never measured with a protractor because they are not drawn to scale.
    - *Common Errors (with consequence):* Using the non-reflex $108^\circ$ when $C$ sits on the minor arc gave $54^\circ$ instead of **$126^\circ$** (**too low** by $72^\circ$); forgetting $OA = OB$ hid the isosceles base angles and stalled multi-step questions; omitting bracketed reasons lost theory method marks even when the degree value was right.
  - **Analysis Questions (5 `.aq` with locked `.solution`):**
    1. When seat $C$ moved from dead centre ($90^\circ$) to the far flank ($20^\circ$) on the major arc, why did $\angle ACB$ stay $54^\circ$?
    2. Why did $\angle ACB$ jump from $54^\circ$ to $126^\circ$ as soon as $C$ crossed point $A$ onto the minor arc?
    3. Notice $54^\circ + 126^\circ = 180^\circ$. Using Theorem 1, why must a major-arc angle and a minor-arc angle on the same chord $AB$ always add to $180^\circ$?
    4. How does $\angle ACB = 90^\circ$ in a semicircle follow directly from Theorem 1?
    5. Suppose a surveyor draws chord $PQ$ and finds $\angle PRQ = 90^\circ$ at a rim point $R$. What can the surveyor conclude about $PQ$?

#### 3. Make sense · Core Concepts & 2D Paper.js Stepped Proof Zoom (15 min)
- **Theorem Statements & Standard WAEC Reasons (`#concepts`):**
  - **Theorem 1 (`.callout.big`):** *The angle an arc subtends at the centre of a circle is twice the angle it subtends at any point on the remaining part of the circumference.* (**WAEC reason:** *angle at centre = 2 × angle at circumference*.)
  - **Formal WAEC 4-Part Proof (`Given / To Prove / Construction / Proof`):**
    - *Given:* Circle centre $O$, arc $AB$ subtending $\angle AOB$ at $O$ and $\angle ACB$ at $C$ on the remaining circumference.
    - *To Prove:* $\angle AOB = 2\angle ACB$.
    - *Construction:* Join $C$ to $O$ and produce $CO$ straight through $O$ to $D$.
    - *Proof:* Let $\angle OCA = x$ and $\angle OCB = y$.
      1. $OA = OC$ (radii), so $\triangle OAC$ is isosceles and $\angle OAC = \angle OCA = x$ (*base angles of isosceles triangle*).
      2. $\angle AOD$ is an exterior angle of $\triangle OAC$, so $\angle AOD = x + x = 2x$ (*exterior angle = sum of interior opposite angles*).
      3. Similarly, $OB = OC$ (radii), so $\angle OBC = \angle OCB = y$ and exterior $\angle BOD = 2y$.
      4. Adding (for $O$ inside $\angle ACB$): $\angle AOB = \angle AOD + \angle BOD = 2x + 2y = 2(x + y) = 2\angle ACB$. *(Note: for $O$ outside $\angle ACB$, subtract: $2y - 2x = 2(y - x) = 2\angle ACB$; for $C$ on minor arc, $2x + 2y$ gives the **reflex** $\angle AOB$.) Proved.*
  - **Corollary 1:** *Angles in the same segment of a circle are equal.* Both $\angle ACB$ and $\angle ADB$ equal $\frac{1}{2}\angle AOB$, so $\angle ACB = \angle ADB$. (**WAEC reason:** *angles in the same segment*.)
  - **Corollary 2:** *The angle in a semicircle is a right angle ($90^\circ$).* When $AB$ is a diameter, $\angle AOB = 180^\circ$, so $\angle ACB = \frac{1}{2}(180^\circ) = 90^\circ$. (**WAEC reason:** *angle in a semicircle*.) *Converse:* If a chord subtends $90^\circ$ at the circumference, that chord is a diameter.
- **Equations (`.eq`):**
  - `∠AOB = 2 × ∠ACB` (`data-note="Both angles must stand on the same arc; use reflex ∠AOB if C lies on the minor arc."`)
  - `∠ACB = ∠ADB` (`data-note="Same-segment angles stand on the same chord from the same side."`)
  - `∠ACB = 90°` (`data-note="When AB passes through O (a diameter), any rim point C forms a 90° right angle."`)
- **Comparison Table (`#props-table`):** *Three Configurations of Theorem 1* (*Arrowhead: O inside*, *Slanted: O outside*, *Minor-arc: Reflex*) across Position of $C$, Formula with $x$ and $y$, Central angle used, and Common exam mistake.
- **Interactive Position Explorer (`#pos-explorer`):** Tap 6 stage presets along the $\angle AOB = 108^\circ$ circle (`C = 90°`, `C = 140°`, `C = 20°`, `C = 270°`, `D = 50°`, `Diameter 180°/0°`) to inspect exact $x$, $y$, $2x$, $2y$, and resulting $\angle ACB$.
- **2D Paper.js Stepped Proof Zoom (`#zoom`, scene key: `zoom`, `circle-theorems-2d` kit, `theorem1-proof` mode — Rule 5b):**
  - **Visual Specification:** 4-frame interactive proof canvas paired with frame buttons (`Step 1: Draw ray COD` · `Step 2: Shade isosceles △OAC (x, x) → 2x` · `Step 3: Shade isosceles △OBC (y, y) → 2y` · `Step 4: Combine 2(x + y) & switch Case [Inside / Outside / Reflex]`). Tapping each step draws the dashed ray $COD$, flashes equal-radius ticks on $OA = OC = OB$, animates the $x$ and $y$ base arcs sliding out into the exterior $2x$ and $2y$ wedges at $O$, and lets the student toggle directly into the two corollaries.
  - **Live `.counters`:** `x (∠OCA)`, `y (∠OCB)`, `∠AOD (2x)`, `∠BOD (2y)`, `∠AOB`, `∠ACB`.

#### 4. Apply · Worked Examples, The Bridge & Quiz (20 min)
- **4A. Step-by-Step Worked Examples (`#examples`):**
  1. **Worked Example 1 (`#ex1` · Major-Arc & Minor-Arc Central Angles):** Points $A, B$ on a circle with centre $O$ form non-reflex $\angle AOB = 132^\circ$. Calculate (a) $\angle ACB$ when $C$ lies on the major arc $AB$, and (b) $\angle AEB$ when $E$ lies on the minor arc $AB$.
     1. $\angle ACB$ faces minor arc $AB$, so halve the non-reflex central angle (*angle at centre = 2 × angle at circumference*): `c = 132° ÷ 2 = 66°`.
     2. $E$ sits on the minor arc $AB$, so $\angle AEB$ faces the **major** arc; first find reflex $\angle AOB$ (*angles at a point = $360^\circ$*): `r = 360° − 132° = 228°`.
     3. Halve reflex $\angle AOB$ (*angle at centre = 2 × angle at circumference*): `e = 228° ÷ 2 = 114°`.
     - `.answer-line`: `∠ACB = 66°`, `∠AEB = 114°`.
  2. **Worked Example 2 (`#ex2` · Hidden Isosceles Radii Pattern — WAEC Classic):** In a circle with centre $O$, point $K$ lies on the major arc $MN$ and $\angle OMN = 28^\circ$. Find, with reasons, $\angle MKN$.
     1. Mark equal radii $OM = ON$; $\triangle OMN$ is isosceles, so $\angle ONM = 28^\circ$ (*base angles of isosceles triangle*).
     2. Find central angle $\angle MON$ (*angle sum of a triangle = $180^\circ$*): `m = 180° − (2 × 28°) = 180° − 56° = 124°`.
     3. Find $\angle MKN$ (*angle at centre = 2 × angle at circumference*): `k = 124° ÷ 2 = 62°`.
     - `.answer-line`: `∠MKN = 62°`.
  3. **Worked Example 3 (`#ex3` · Same-Segment Bow-Tie & Intersecting Chords Angle):** Points $P, Q, R, S$ lie in clockwise order on a circle, and chords $PR$ and $QS$ intersect at $X$. Given $\angle QPR = 34^\circ$ and $\angle PXS = 106^\circ$, calculate (a) $\angle QSR$ and (b) $\angle PRS$.
     1. $\angle QSR$ and $\angle QPR$ stand on the same chord $QR$ on the same side (*angles in the same segment*): `q = 34°`.
     2. Since $QXS$ is a straight line, find $\angle PXQ$ (*angles on a straight line = $180^\circ$*): `x = 180° − 106° = 74°`.
     3. In $\triangle PXQ$, find $\angle PQS$ (*angle sum of a triangle = $180^\circ$*): `p = 180° − (34° + 74°) = 180° − 108° = 72°`.
     4. $\angle PRS$ stands on chord $PS$ in the same segment as $\angle PQS$ (*angles in the same segment*): `r = 72°`.
     - `.answer-line`: `∠QSR = 34°`, `∠PRS = 72°`.
  4. **Worked Example 4 (`#ex4` · Semicircle & Right-Triangle Angle Sum):** $AB$ is a diameter of a circle with $C$ on one semicircle and $D$ on the opposite semicircle. If $\angle CAB = 37^\circ$ and $\angle ABD = 58^\circ$, calculate $\angle CBA$ and $\angle BAD$.
     1. Since $AB$ is a diameter, $\angle ACB = 90^\circ$ and $\angle ADB = 90^\circ$ (*angle in a semicircle*).
     2. In $\triangle ABC$, find $\angle CBA$ (*angle sum of triangle*): `b = 180° − (90° + 37°) = 180° − 127° = 53°`.
     3. In $\triangle ABD$, find $\angle BAD$ (*angle sum of triangle*): `d = 180° − (90° + 58°) = 180° − 148° = 32°`.
     - `.answer-line`: `∠CBA = 53°`, `∠BAD = 32°`.
- **4B. The Bridge: Solving the Anchor Mystery (`#bridge`):**
  - On the stage blueprint, set $\angle OAB = 36^\circ$ (so $OA = OB$ locks $\angle AOB = 108^\circ$). Drag back-row seat $C$ along the major arc to watch $\angle ACB = 54^\circ$ remain rock-steady (proving Bola's "side seats shrink" claim wrong); drag $C$ onto the front apron (minor arc) to measure $126^\circ$ from the reflex central angle $252^\circ$; then switch to the diameter rig $PQ$ to confirm every rim camera stays at $90^\circ$.
  - Unlocks `.vt-verdict`: *Every seat on the back major arc sees exactly $54^\circ$ (half of $108^\circ$), every apron seat sees $126^\circ$ (half of reflex $252^\circ$), and every diameter-rig camera locks at $90^\circ$.*
  - `.callout.big#big-idea`: *One law rules all three—central angle equals twice the rim angle on the same arc; same-segment invariance and the $90^\circ$ semicircle follow immediately.*
- **4C. 12-Question WAEC/NECO/JAMB Quiz (`#quiz`):**
  - Rendered from `03-questions.md` § Lesson 02 (`window.LESSON_QUIZ`).

#### 5. Reflect & Assignment (10 min + 40 min home)
- **5A. Self-Assessment Rubric (`#reflect`, 1–4):**
  1. I can state and prove Theorem 1 ($\angle AOB = 2\angle ACB$) using the ray $COD$ construction and isosceles radii.
  2. I know when to use the **reflex** angle at the centre for a point on the minor arc.
  3. I can spot equal angles in the **same segment** ("bow-tie") even when diagrams are rotated.
  4. I can recognise a diameter immediately to unlock a **$90^\circ$ semicircle angle** (and use the $90^\circ \implies \text{diameter}$ converse).
  5. I remember to mark $OA = OB$ as equal radii first and write full bracketed WAEC reasons.
- **Exit Ticket (`.aq` · 2 marks, locked):** $O$ is the centre of circle $XYZ$. Point $Y$ lies on the minor arc $XZ$ and $\angle XYZ = 118^\circ$. Calculate the non-reflex $\angle XOZ$, giving reasons.
  - *Locked Solution:* Reflex `r = 2 × 118° = 236°` (*angle at centre = 2 × angle at circumference*, 1 mark); non-reflex `x = 360° − 236° = 124°` (*angles at a point*, 1 mark).
- **Blank-Page Recall (`#recall-box`):** Theorem 1 statement & proof steps (`COD`, $x, y$, $2x, 2y$) · outside-$O$ & reflex cases · Corollary 1 (*same segment*) · Corollary 2 (*semicircle $= 90^\circ$* + converse) · mark equal radii first.
- **5B. Home Assignment (`#assignment`):**
  - **Part A · Practical Home Investigation (3-Pin Cardboard / String Sightline Check):** Mark three points $A, B, C$ around a drawn circle of radius $8\text{ cm}$ (using a bowl or compass) and verify with a protractor that $\angle AOB = 2\angle ACB$ for $C$ on the major arc, $C$ on the minor arc (checking reflex $\angle AOB$), and when $AB$ passes through $O$ ($\angle ACB = 90^\circ$). Record measured vs predicted angles in a 4-row table.
  - **Part B · Written Exam Questions (30 marks):** 8 WAEC/NECO questions (`b1`–`b8`) from `03-questions.md` § Lesson 02 (including a full `Prove that ∠AOB = 2∠ACB` rider).
- **Teacher Notes (`#teacher-notes`):**
  - *Timetable (80 min):* 0–5 Do Now · 5–14 Wonder · 14–45 Investigate (Sort + 2D Angle-Ratio Stage) · **45–50 Active Movement Break** (*"Walk the Same Segment":* mark two chalk spots $A, B$ at the front of the classroom; 3 students stand along a wide curve at the back pointing both arms at $A$ and $B$—class observes the arm-angle stays constant as a student slides along the curve, then snaps to a right angle when $A$–$B$ forms a diameter across the room) · 50–65 Make Sense · 65–75 Apply & Bridge · 75–80 Reflect.
  - *Support / Stretch:* Support with colour-coded arc tracing; Stretch with proving the *O-outside* subtraction case ($2y - 2x$) formally.
  - *Transversal Competences:* **L1** (testing predictions dynamically), **L2** (stage sightlines in civic design & formal English proof writing), **L4** (multi-diagram reasoning), **L5** (dragging constrained rim points).

---

### LESSON 03: Cyclic Quadrilaterals & Concyclic Points
- **Folder:** `html/lessons/lesson-03/` · **Duration:** 80 min · **Competences:** L1, L3, L4, L5
- **Eyebrow:** Lesson 03 · Interactive 2D theorem lab + formal proof · 80 minutes
- **Guiding Question:** Why do opposite canopy corners always add up to $180^\circ$, while Bola's centre-peg frame $PXOY$ breaks the rule?
- **Objectives:**
  1. **01** · Define **cyclic quadrilateral** and **concyclic points**, and prove from Theorem 1 that opposite angles of a cyclic quadrilateral are supplementary ($180^\circ$).
  2. **02** · Deduce and apply the exterior-angle rule: an exterior angle of a cyclic quadrilateral equals the interior opposite angle.
  3. **03** · Distinguish genuine cyclic quadrilaterals (4 vertices on the rim) from non-cyclic shapes touching centre $O$.
  4. **04** · Apply the converse test ($\angle A + \angle C = 180^\circ$ or $\angle ABD = \angle ACD$) to verify whether four points are concyclic.
  5. **05** · Combine diameter, central angle, and cyclic-quadrilateral rules in multi-step algebraic and numerical WAEC problems.

#### 0. Warm-up · Do Now (5 min, `from: 1, 2`)
1. **Q:** State Theorem 1 and its reflex rule. *(Revisit Lesson 2 →)*
   **A:** The angle at the centre is twice the angle at the circumference on the **same arc**; if the circumference vertex sits on the minor arc, use the **reflex** central angle.
2. **Q:** What is the sum of angles around a single point, and in any four-sided polygon? *(Revisit Lesson 1 →)*
   **A:** Around a point: **$360^\circ$**; interior angles of any quadrilateral: **$360^\circ$**.
3. **Q:** Diameter $PQ$ meets rim point $R$ with $\angle RPQ = 32^\circ$. Find $\angle RQP$. *(Revisit Lesson 2 →)*
   **A:** $\angle PRQ = 90^\circ$ (*angle in a semicircle*), so `q = 180° − (90° + 32°) = 180° − 122° = 58°`.
4. **Q:** What does *"concyclic points"* mean? *(Revisit Lesson 1 →)*
   **A:** Points through which a single circle can pass (all lying on the same circumference).

#### 1. Wonder · The Story & Wonder Wall (9 min)
- **3D Story Scene (`#story-stage`, `story.js`, scene key: `story`), Set 1 then Set 2:**
  1. `shot: [[0, 2.5, 7.6], [0, 0.9, 0]]`, `who: "musa"` — pointing to four steel canopy anchor bolts $P, Q, R, S$ around the stage rim: "Our welder cut corner plate $P$ to $76^\circ$. He wants to know corner $R$ directly opposite—plus the exterior brace angle where side $QR$ extends past $R$ to post $T$." `caption: "Oke-Ado Canopy Plan — four rim anchors P, Q, R, S."`
  2. `who: "kemi"` — marking $104^\circ$ at $R$ and $76^\circ$ at exterior $\angle SRT$: "Because all four anchors lie on the circular rim, opposite corners must total $180^\circ$, and extending side $QR$ copies corner $P$ straight outside."
  3. `who: "bola"` — holding up his own chalk sketch of an inner frame $PXOY$ linking rim points $P, X, Y$ straight to centre peg $O$: "Then my inner bracing frame $PXOY$ works the same way! Corner $P$ is $62^\circ$, so opposite corner $O$ must be $118^\circ$!"
  4. `who: "olatunji"` — shaking his head and drawing a quick central-angle check: "Measure $\angle XOY$ properly, Bola! Since $P, X, Y$ lie on the rim and $O$ is the **centre**, Theorem 1 forces $\angle XOY = 2 \times 62^\circ = 124^\circ$—not $118^\circ$!"
  5. `shot: [[0, 2.1, 6.2], [0, 1.1, 0]]` (Set 2: Studio drafting screen), `who: "kemi"` — "That's $62^\circ + 124^\circ = 186^\circ \ne 180^\circ$! Only four-corner figures with **every single vertex on the circle** obey the $180^\circ$ cyclic law."
- **Collapsible Text Transcript (`#story-text`):** Full dialogue fallback.
- **Wonder Wall (`#wonder`):**
  - **Prompt:** *Why does a four-corner frame on the rim ALWAYS lock opposite corners to $180^\circ$—and why does pulling just ONE corner inward to centre $O$ break that lock?*
  - **Seed Notes (4):**
    - *"Wait—any four-sided shape inside the circle adds to 180° opposite, right? — Bola"*
    - *"No! If one corner sits at O, that corner isn't on the circumference. — Kemi"*
    - *"If opposite corners sum to 180°, then the exterior straight-line angle must match the far corner! — Tolu"*
    - *"Can two opposite angles of a cyclic quad both be 90°? — Ayo"*

#### 2. Investigate · Sort Game & 2D Paper.js Virtual Lab (25 min)
- **2A. Interactive Sort Game (`#sort`, pure DOM `sort-dnd.js`):**
  - **Title & Intro:** *Cyclic or Trap?* Classify each quadrilateral claim or geometry test.
  - **Bins (3):** `cyclic-true` (*True Cyclic Quad Property*), `trap-false` (*Non-Cyclic / False Trap*), `concyclic-proof` (*Valid Test Proving Points Are Concyclic*)
  - **Items (10):**
    1. *Four vertices $P, Q, R, S$ all touch the circumference $\implies \angle P + \angle R = 180^\circ$* → `cyclic-true`
    2. *Extending side $QR$ to $T$ creates $\angle SRT = \angle SPQ$* → `cyclic-true`
    3. *A rectangle inscribed in a circle has opposite corners $90^\circ + 90^\circ = 180^\circ$* → `cyclic-true`
    4. *In cyclic quad $WXYZ$, adjacent corners $\angle W + \angle X = 180^\circ$* → `trap-false` (must be **opposite** corners, unless sides are parallel!)
    5. *Shape $PXOY$ has $P, X, Y$ on the circle and $O$ at the centre, so $\angle P + \angle O = 180^\circ$* → `trap-false` ($O$ is not on the circle!)
    6. *Any four-sided polygon drawn strictly inside a circle obeys opposite angles $= 180^\circ$* → `trap-false` (all four corners must sit ON the boundary)
    7. *In quad $ABCD$, we calculate $\angle A + \angle C = 180^\circ$; therefore $A, B, C, D$ lie on one circle* → `concyclic-proof`
    8. *In quad $ABCD$, diagonals $AC, BD$ satisfy $\angle ABD = \angle ACD$; therefore $A, B, C, D$ are concyclic* → `concyclic-proof` (converse of same segment)
    9. *An exterior angle of quad $KLMN$ equals the interior opposite angle; hence $KLMN$ is cyclic* → `concyclic-proof`
    10. *In cyclic quad $PQRS$, if one side $PQ$ is a diameter, $\angle PSQ = 90^\circ$ unlocks the first corner* → `cyclic-true`
- **2B. Interactive 2D Paper.js Geometry Lab (`#practical`, scene key: `bench`, `circle-theorems-2d` kit, `cyclic-quad` mode — Rule 5b):**
  - **Method Cards (4, `.method`):**
    1. **Drag the four rim anchors:** Move $P, Q, R, S$ along the rim; watch $\angle P + \angle R$ and $\angle Q + \angle S$ stay locked at $180^\circ$ even as individual angles change.
    2. **Extend a side for the exterior angle:** Toggle **Extend $QR \to T$** and compare exterior $\angle SRT$ directly against opposite interior corner $\angle SPQ$.
    3. **Set one side as a diameter:** Toggle **Diameter $PQ$** and verify the classic diameter + cyclic quad chain without stopping early.
    4. **Spring the Non-Cyclic Trap:** Toggle **Trap Mode ($PXOY$)** pulling the fourth vertex from $S$ onto centre $O$ (setting $\angle XPY = 62^\circ \implies$ facing $\angle XOY = 124^\circ$); watch the sum indicator flash red at $186^\circ \ne 180^\circ$.
  - **2D Paper.js Stage Specification (`bench`):**
    - Planar stage with draggable rim vertices $P, Q, R, S$, centre $O$, optional dashed ray $QR \to T$ highlighting exterior wedge $\angle SRT$ in the same colour as $\angle P$, and **Trap Mode** highlighting $PXOY$ in red warning stroke.
    - **Controls:** Presets (`Oke-Ado Canopy 76°/104°`, `Diameter Side`, `Non-Cyclic Trap PXOY`), toggle **Extend $QR \to T$**, toggle **Show Diagonals**, **Record Trial**, **Reset**.
    - **Live `derive()` readouts:** $\angle P$, $\angle Q$, $\angle R$, $\angle S$, $\angle P + \angle R$, $\angle Q + \angle S$, $\angle SRT$ (exterior), and status badge (`CYCLIC ✓` vs `NOT CYCLIC ✗ — vertex at O`).
    - **Named parts for `StudyNarrator`:** `quad-PQRS`, `angle-P`, `angle-R`, `ext-angle-SRT`, `trap-PXOY`, `centre-O`.
    - **Events:** emits `l3:bench` per configuration tested, `l3:bench-done` after testing general cyclic, exterior angle, and non-cyclic trap.
  - **Interactive Investigation Table (`#results-table`):**
    - Columns: Setup · $\angle P$ ($^\circ$) · Opposite $\angle R$ ($^\circ$) · Sum $\angle P + \angle R$ ($^\circ$) · Exterior $\angle SRT$ ($^\circ$) · Cyclic? (Yes/No).
  - **Expected Results (`#expected`):**
    - Oke-Ado Canopy: $\angle P = 76^\circ,\; \angle R = 104^\circ,\; \text{Sum} = 180^\circ,\; \angle SRT = 76^\circ$, Yes.
    - Rotated Rim Quad: $\angle P = 58^\circ,\; \angle R = 122^\circ,\; \text{Sum} = 180^\circ,\; \angle SRT = 58^\circ$, Yes.
    - Diameter-Side Quad ($PQ$ diameter, $\angle PQS = 22^\circ$, $QR$ extended to $T$): $\angle P = \angle QPS = 68^\circ$, $\angle R = \angle QRS = 112^\circ$ ($\angle PSQ = 90^\circ$), $\text{Sum} = 180^\circ$, $\angle SRT = 68^\circ$, Yes.
    - Non-Cyclic Trap ($PXOY$): $\angle XPY = 62^\circ$, facing $\angle XOY = 124^\circ$ (interior reflex $236^\circ$), $62^\circ + 124^\circ = 186^\circ \ne 180^\circ$, No.
  - **Diagram Reading Precautions (past tense) & Common Errors:**
    - *Precautions:* Every vertex of a suspected cyclic quadrilateral was checked to verify it touched the circumference before applying the $180^\circ$ rule; opposite pairs were paired diagonally across the quadrilateral rather than along shared sides; exterior angles were drawn only by extending a straight side cleanly past a vertex.
    - *Common Errors (with consequence):* Treating $PXOY$ (with $O$ at the centre) as cyclic gave a false angle ($118^\circ$ instead of $124^\circ$, **wrong** by $6^\circ$ or more); summing *adjacent* angles instead of *opposite* angles when sides are not parallel produced bogus equations; stopping halfway after finding $\angle QPS = 68^\circ$ on a diameter question instead of taking $180^\circ - 68^\circ = 112^\circ$ left the answer as the supplementary partner (a frequent Post-UTME key trap).
  - **Analysis Questions (5 `.aq` with locked `.solution`):**
    1. When $P, Q, R, S$ moved along the rim, why did $\angle P$ and $\angle R$ change individually while $\angle P + \angle R$ stayed locked at $180^\circ$?
    2. Why is exterior $\angle SRT$ always identical to interior opposite $\angle SPQ$?
    3. Why did Bola's frame $PXOY$ fail the $180^\circ$ test? What theorem *does* link $\angle XPY$ and $\angle XOY$?
    4. Can a non-rectangular parallelogram ever be a cyclic quadrilateral? Explain using opposite angles.
    5. How can you prove four given points $A, B, C, D$ lie on one circle if no circle is drawn?

#### 3. Make sense · Core Concepts & 2D Paper.js Two-Arc Proof Zoom (15 min)
- **Definitions & Theorem Statements (`#concepts`):**
  - **Theorem 2 (`.callout.big`):** *The opposite angles of a cyclic quadrilateral are supplementary (they add up to $180^\circ$).* (**WAEC reason:** *opposite angles of a cyclic quadrilateral* or *angles in opposite segments are supplementary*.)
  - **Formal WAEC 4-Part Proof (`Given / To Prove / Construction / Proof`):**
    - *Given:* Cyclic quadrilateral $PQRS$ inscribed in a circle with centre $O$.
    - *To Prove:* $\angle P + \angle R = 180^\circ$ (and $\angle Q + \angle S = 180^\circ$).
    - *Construction:* Join $OQ$ and $OS$.
    - *Proof:*
      1. Let $x$ be the central angle $\angle QOS$ facing minor arc $QRS$ (where $R$ sits), and $y$ be the reflex central angle $\angle QOS$ facing major arc $QPS$ (where $P$ sits).
      2. By Theorem 1 (*angle at centre = 2 × angle at circumference*): $x = 2\angle P$ and $y = 2\angle R$.
      3. Since the two central angles make one full turn around $O$ (*angles at a point*): $x + y = 360^\circ$, so $2\angle P + 2\angle R = 360^\circ$.
      4. Dividing through by $2$: $\angle P + \angle R = 180^\circ$. Similarly, joining $OP$ and $OR$ gives $\angle Q + \angle S = 180^\circ$. *Proved.*
  - **Corollary (Exterior Angle):** *If one side of a cyclic quadrilateral is produced, the exterior angle equals the interior opposite angle.* Since $\angle SRT + \angle QRS = 180^\circ$ (*angles on a straight line*) and $\angle SPQ + \angle QRS = 180^\circ$ (*opp. angles of cyclic quad*), $\angle SRT = \angle SPQ$. (**WAEC reason:** *exterior angle of a cyclic quadrilateral = interior opposite angle*.)
  - **Converse (Proving Concyclic Points):** Four points form a cyclic quadrilateral if **any** pair of opposite angles sums to $180^\circ$, OR if an exterior angle equals its interior opposite angle, OR if two equal angles stand on the same side of one segment ($\angle ABD = \angle ACD$).
- **Equations (`.eq`):**
  - `∠P + ∠R = 180°` (`data-note="Opposite corners of a cyclic quadrilateral sum to 180° — all four vertices must touch the rim."`)
  - `∠Q + ∠S = 180°` (`data-note="The second pair of opposite corners also totals 180°."`)
  - `∠SRT = ∠SPQ` (`data-note="Extending side QR to T gives an exterior angle equal to the opposite interior corner at P."`)
- **Comparison Table (`#props-table`):** *Cyclic Quad ($PQRS$) vs Centre-Vertex Quad ($PXOY$) vs General Quad* across Vertices on rim, Opposite angle sum, Valid theorem to apply, and Exterior angle property.
- **Interactive Radial Explorer (`#pos-explorer`):** Slide the 4th vertex $V_4$ radially along a ray from $O$ ($d = 0, 5, 10, 14\text{ m}$ on the $r = 10\text{ m}$ circle): observe $\angle P + \angle V_4$ shifting from $> 180^\circ$ inside the circle ($d = 0 \to O$, $d = 5$), hitting **exactly $180^\circ$** on the rim ($d = 10\text{ m}$), and dropping below $180^\circ$ outside the circle ($d = 14\text{ m}$)!
- **2D Paper.js Proof & Concyclic Zoom (`#zoom`, scene key: `zoom`, `circle-theorems-2d` kit, `cyclic-proof` mode — Rule 5b):**
  - **Visual Specification:** 3-step proof canvas showing: (1) radii $OQ, OS$ splitting the full $360^\circ$ at $O$ into green arc $2\angle P$ and teal reflex arc $2\angle R$; (2) full-turn ring closing $2\angle P + 2\angle R = 360^\circ \implies \angle P + \angle R = 180^\circ$; (3) straight-line cancellation sliding $\angle P$'s wedge onto exterior $\angle SRT$. Second toggle switches to **Concyclic Radial Slider** ($d/r$ from $0$ to $1.5$).
  - **Live `.counters`:** `∠P`, `∠R`, `2∠P`, `2∠R`, `∠P + ∠R`, `d / r`.

#### 4. Apply · Worked Examples, The Bridge & Quiz (20 min)
- **4A. Step-by-Step Worked Examples (`#examples`):**
  1. **Worked Example 1 (`#ex1` · Anchor Canopy & Exterior Brace):** In the cyclic canopy $PQRS$, $\angle SPQ = 76^\circ$, and side $QR$ is produced to $T$. Calculate (a) $\angle QRS$ and (b) exterior angle $\angle SRT$.
     1. Use opposite angles of cyclic quad $PQRS$ (*opp. angles of cyclic quad*): `r = 180° − 76° = 104°`.
     2. On straight line $QRT$ (*angles on a straight line*): `e = 180° − 104° = 76°` (directly matching $\angle SPQ = 76^\circ$ by *exterior angle = interior opposite angle*).
     - `.answer-line`: `∠QRS = 104°`, `∠SRT = 76°`.
  2. **Worked Example 2 (`#ex2` · Algebraic Opposite Angles):** In cyclic quadrilateral $KLMN$, $\angle K = (3y + 14)^\circ$ and $\angle M = (2y + 16)^\circ$. Calculate $y$, $\angle K$, and $\angle M$.
     1. Since $K$ and $M$ are opposite angles (*opp. angles of cyclic quad*), $(3y + 14) + (2y + 16) = 180$, simplifying to $5y + 30 = 180$.
     2. Solve for $y$: `y = (180 − 30) ÷ 5 = 150 ÷ 5 = 30`.
     3. Find $\angle K$: `k = 3 × 30° + 14° = 90° + 14° = 104°`.
     4. Find $\angle M$: `m = 2 × 30° + 16° = 60° + 16° = 76°`.
     - `.answer-line`: `y = 30`, `∠K = 104°`, `∠M = 76°`.
  3. **Worked Example 3 (`#ex3` · Diameter + Cyclic Quad — Avoiding the Half-Way Trap):** Cyclic quadrilateral $WXYZ$ has $WX$ as a diameter and $\angle WXZ = 22^\circ$. Calculate, with reasons, $\angle ZWX$ and $\angle ZYX$.
     1. Since $WX$ is a diameter, $\angle WZX = 90^\circ$ (*angle in a semicircle*).
     2. In $\triangle WZX$, find $\angle ZWX$ (*angle sum of triangle*): `w = 180° − (90° + 22°) = 180° − 112° = 68°`.
     3. Because $WXYZ$ is cyclic and $Y$ sits opposite $W$ (*opp. angles of cyclic quad*): `y = 180° − 68° = 112°`.
     - `.answer-line`: `∠ZWX = 68°`, `∠ZYX = 112°`.
  4. **Worked Example 4 (`#ex4` · Centre Angle + Cyclic Quad):** Points $A, B, C, D$ lie in order around a circle with centre $O$, where $B$ lies on the minor arc $AC$. Given non-reflex $\angle AOC = 142^\circ$, calculate $\angle ADC$ and $\angle ABC$.
     1. $D$ lies on the major arc facing $\angle AOC = 142^\circ$ (*angle at centre = 2 × angle at circumference*): `d = 142° ÷ 2 = 71°`.
     2. Since $ABCD$ is cyclic (*opp. angles of cyclic quad*): `b = 180° − 71° = 109°`.
     - `.answer-line`: `∠ADC = 71°`, `∠ABC = 109°`.
- **4B. The Bridge: Solving the Anchor Mystery (`#bridge`):**
  - On the Paper.js stage, verify the true rim canopy $PQRS$ ($\angle P = 76^\circ \implies \angle R = 104^\circ$, exterior $\angle SRT = 76^\circ$), then toggle Bola's inner frame $PXOY$ ($\angle P = 62^\circ \implies$ facing central $\angle XOY = 124^\circ$, flashing $62^\circ + 124^\circ = 186^\circ \ne 180^\circ$ in red).
  - Unlocks `.vt-verdict`: *Rim canopy $PQRS$ is truly cyclic, locking $\angle R = 104^\circ$ and exterior $\angle SRT = 76^\circ$. Bola's inner frame $PXOY$ touches centre $O$, so Theorem 1—not the cyclic quad law—controls $\angle XOY = 124^\circ$, exposing his $118^\circ$ guess as invalid.*
  - `.callout.big#big-idea`: *Opposite angles of a cyclic quad sum to $180^\circ$ (and exterior equals interior opposite)—but ONLY when all four vertices sit on the circumference.*
- **4C. 12-Question WAEC/NECO/JAMB Quiz (`#quiz`):**
  - Rendered from `03-questions.md` § Lesson 03 (`window.LESSON_QUIZ`).

#### 5. Reflect & Assignment (10 min + 40 min home)
- **5A. Self-Assessment Rubric (`#reflect`, 1–4):**
  1. I can prove $\angle P + \angle R = 180^\circ$ for a cyclic quadrilateral using Theorem 1.
  2. I can find an unknown opposite angle or solve an algebraic cyclic-quad equation.
  3. I can spot and apply *exterior angle = interior opposite angle* correctly.
  4. I can verify whether four vertices are truly on the circumference before using the $180^\circ$ rule (rejecting $O$-vertex traps).
  5. I can use $\angle P + \angle R = 180^\circ$ or $\angle ABD = \angle ACD$ to test if four points are concyclic.
- **Exit Ticket (`.aq` · 2 marks, locked):** In cyclic quadrilateral $EFGH$, $\angle EFG = 83^\circ$ and side $GH$ is produced to $J$. Calculate $\angle EHG$ and $\angle EHJ$, stating reasons.
  - *Locked Solution:* `g = 180° − 83° = 97°` (*opp. angles of cyclic quad*, 1 mark); `j = 180° − 97° = 83°` (*angles on a straight line* or *exterior angle = interior opposite angle*, 1 mark).
- **Blank-Page Recall (`#recall-box`):** cyclic quad definition & proof ($2A + 2C = 360^\circ$) · opposite angles $= 180^\circ$ · exterior $=$ interior opposite · concyclic tests · centre-vertex trap ($PXOY$ is NOT cyclic).
- **5B. Home Assignment (`#assignment`):**
  - **Part A · Practical Home Investigation:** Draw a circle of radius $7\text{ cm}$, mark 4 rim points $P, Q, R, S$ in any uneven layout, extend $QR$ to $T$, and measure $\angle P, \angle Q, \angle R, \angle S, \angle SRT$ with a protractor. Then mark centre $O$, draw $PXOY$ (replacing $S$ with $O$), and record why the sum fails $180^\circ$.
  - **Part B · Written Exam Questions (30 marks):** 8 structured WAEC/NECO questions (`b1`–`b8`) from `03-questions.md` § Lesson 03 with locked solutions.
- **Teacher Notes (`#teacher-notes`):**
  - *Timetable (80 min):* 0–5 Do Now · 5–14 Wonder · 14–45 Investigate (Sort + Cyclic Quad & Trap Bench) · **45–50 Active Movement Break** (*"Concyclic Freeze":* four students hold corner cards around a circular chalk ring; when one steps inward to the centre $O$, the class shouts "NOT CYCLIC!" and points to the broken rule; when all four step onto the rim, they shout "180!" and pair up diagonally across the ring) · 50–65 Make Sense · 65–75 Apply & Bridge · 75–80 Reflect.
  - *Support / Stretch:* Support by highlighting opposite pairs with matching coloured highlighters; Stretch by proving that any cyclic trapezium must be isosceles.
  - *Transversal Competences:* **L1** (testing non-examples/counterexamples), **L3** (verifying structural safety tolerances), **L4** (translating between diagrams, equations, and proofs), **L5** (operating the concyclic radial slider).

---

### LESSON 04: Tangents to a Circle — Radius Perpendicularity & Equal Tangents
- **Folder:** `html/lessons/lesson-04/` · **Duration:** 80 min · **Competences:** L1, L3, L4, L5, L6
- **Eyebrow:** Lesson 04 · Interactive 2D theorem lab + formal RHS proof · 80 minutes
- **Guiding Question:** How long are the two floodlight cable ducts running from tower $K$ to the stage rim—and why must both lengths match?
- **Objectives:**
  1. **01** · State and apply the tangent–radius rule: a tangent to a circle is perpendicular ($90^\circ$) to the radius drawn to the point of contact.
  2. **02** · Prove by RHS congruence that two tangents drawn from an external point to a circle have equal length ($KM = KN$).
  3. **03** · Use the symmetry of the twin-tangent kite ($OMKN$): $OK$ bisects $\angle MKN$ and $\angle MON$, $\angle MKN + \angle MON = 180^\circ$, and $\triangle KMN$ is isosceles.
  4. **04** · Calculate unknown tangent lengths and angles using Pythagoras' theorem and kite angle sums.
  5. **05** · Apply equal-tangents reasoning to inscribed circles in triangles and polygons.

#### 0. Warm-up · Do Now (5 min, `from: 1, 2, 3`)
1. **Q:** In right-angled $\triangle OMK$ ($\angle OMK = 90^\circ$), hypotenuse $OK = 26\text{ m}$ and $OM = 10\text{ m}$. Find $KM$. *(Revisit Lesson 1 →)*
   **A:** `k = √(26² − 10²) = √(676 − 100) = √576 = 24 m`.
2. **Q:** State what **RHS congruence** requires for two triangles. *(Revisit Lesson 1 →)*
   **A:** A **$90^\circ$ right angle**, equal **hypotenuses**, and one pair of equal **corresponding sides**.
3. **Q:** In quadrilateral $OMGN$, $\angle OMG = 90^\circ$, $\angle ONG = 90^\circ$, and $\angle MGN = 52^\circ$. Find $\angle MON$. *(Revisit Lesson 3 →)*
   **A:** Interior angles of a quad sum to $360^\circ$, leaving `m = 180° − 52° = 128°` (notice $OMGN$ is also cyclic!).
4. **Q:** What distinguishes a **tangent** from a **secant**? *(Revisit Lesson 1 →)*
   **A:** A tangent touches the circle at **one** point only; a secant cuts across the circle at **two** points.

#### 1. Wonder · The Story & Wonder Wall (9 min)
- **3D Story Scene (`#story-stage`, `story.js`, scene key: `story`), Set 1 then Set 2:**
  1. `shot: [[2.0, 2.6, 8.2], [0, 0.8, 0]]`, `who: "musa"` — standing beside floodlight tower $K$, measured $26\text{ m}$ from centre peg $O$ of the $r = 10\text{ m}$ rim: "We have to bury two armoured floodlight ducts straight from tower $K$ so each one just skims the circular rim—one at $M$ on the left, one at $N$ on the right." `caption: "Oke-Ado Stage — Floodlight tower K, OK = 26 m."`
  2. `who: "bola"` — squinting at his clipboard: "Tower $K$ looks angled towards the north fence—maybe duct $KM$ needs $22\text{ m}$ of steel conduit and $KN$ needs $25\text{ m}$?"
  3. `who: "kemi"` — holding a set-square against the tangent line at $M$: "Every tangent meets the radius to its contact point at $90^\circ$. Look at the two right triangles $\triangle OMK$ and $\triangle ONK$—they share the exact same $26\text{ m}$ hypotenuse and $10\text{ m}$ radius!"
  4. `who: "olatunji"` — "And check the secondary spotlight pole $G$ where both tangent rails meet at $52^\circ$. Can you find the central angle $\angle MON$ and chord angle $\angle GMN$ without stepping off the drafting bench?"
  5. `shot: [[0, 2.1, 6.2], [0, 1.1, 0]]` (Set 2: Studio), `who: "kemi"` — "Once you see the twin-tangent kite, every side and angle falls straight out!"
- **Collapsible Text Transcript (`#story-text`):** Full dialogue fallback.
- **Wonder Wall (`#wonder`):**
  - **Prompt:** *If an external tower $K$ sits closer to one side of a fence than another, could one tangent to the circular stage ever be longer than the other?*
  - **Seed Notes (4):**
    - *"If the tower sits tilted to one side, one tangent looks longer! — Bola"*
    - *"No—the circle is symmetric from every direction around O, so both tangents must match! — Kemi"*
    - *"Wait: does a tangent always make 90° with EVERY chord at the contact point, or only the radius? — Tolu"*
    - *"Is kite OMKN always a cyclic quadrilateral too? — Ayo"*

#### 2. Investigate · Sort Game & 2D Paper.js Virtual Lab (25 min)
- **2A. Interactive Sort Game (`#sort`, pure DOM `sort-dnd.js`):**
  - **Title & Intro:** *Tangent Facts vs Traps:* classify each property of tangents from an external point.
  - **Bins (3):** `tangent-radius` (*Tangent ⊥ Radius Rule*), `twin-tangents` (*Equal Tangents & Kite Symmetry*), `false-trap` (*False Statement / Trap*)
  - **Items (10):**
    1. *Angle between radius $OM$ and tangent $KM$ at contact point $M$ equals $90^\circ$* → `tangent-radius`
    2. *Right-angled $\triangle OMK$ lets you compute $KM = \sqrt{OK^2 - r^2}$* → `tangent-radius`
    3. *Diameter drawn from contact point $M$ is perpendicular to the tangent at $M$* → `tangent-radius`
    4. *Two tangents from external point $K$ satisfy $KM = KN$* → `twin-tangents`
    5. *Joining $K$ to $M$ and $N$ forms an isosceles triangle $\triangle KMN$ with $\angle KMN = \angle KNM$* → `twin-tangents`
    6. *Line $OK$ bisects both $\angle MKN$ and $\angle MON$, and meets chord $MN$ at $90^\circ$* → `twin-tangents`
    7. *In kite $OMKN$, $\angle MKN + \angle MON = 180^\circ$* → `twin-tangents`
    8. *A tangent makes $90^\circ$ with any chord drawn from the point of contact* → `false-trap` (only with the **radius/diameter**, never an off-centre chord!)
    9. *If external point $K$ sits lower than $O$, tangent $KN$ is longer than tangent $KM$* → `false-trap` (always equal!)
    10. *Hypotenuse of right triangle $\triangle OMK$ is tangent $KM$* → `false-trap` ($OK$ is opposite the $90^\circ$ angle, so $OK$ is ALWAYS the hypotenuse!)
- **2B. Interactive 2D Paper.js Geometry Lab (`#practical`, scene key: `bench`, `circle-theorems-2d` kit, `tangent-kite` mode — Rule 5b):**
  - **Method Cards (4, `.method`):**
    1. **Test single-tangent perpendicularity:** Drag contact point $M$ round the rim and verify the right-angle square at $\angle OMK = 90^\circ$; note that $OK$ is the shortest distance to the line only at $M$.
    2. **Slide external tower $K$ radially:** Move $K$ from $OK = 12\text{ m}$ to $OK = 30\text{ m}$ (or click $OK = 26\text{ m}$ preset); record $KM$ and $KN$ side by side.
    3. **Rotate $K$ around the circle:** Swing $K$ all the way around $O$ and test whether rotating the angle of approach changes $KM = KN$.
    4. **Inspect the kite angles & chord $MN$:** Toggle chord $MN$ and symmetry axis $OK$; check $\angle MKN + \angle MON$ and compare base angles $\angle KMN = \angle KNM$.
  - **2D Paper.js Stage Specification (`bench`):**
    - Planar stage showing circle ($r = 10\text{ m}$), centre $O$, draggable external point $K$ (constrained outside circle $OK > r$), automatically computed exact tangent points $M, N$ from $K$, right-angle squares at $M, N$, tick marks on $KM = KN$, toggleable chord $MN$ and bisector $OK$.
    - **Controls:** Slider/preset for $OK$ (`12–30 m`, presets `OK = 26 m` and `Pole G (52°)`), drag $K$ freely in 2D, toggle **Symmetry Axis $OK$**, toggle **Chord $MN$**, **Record Case**, **Reset**.
    - **Live `derive()` readouts:** $r$, $OK$, $KM$, $KN$, $\angle OMK$, $\angle ONK$, $\angle MKN$, $\angle MON$, $\angle KMN$, and $\angle MKN + \angle MON$.
    - **Named parts for `StudyNarrator`:** `radius-OM`, `tangent-KM`, `tangent-KN`, `right-angle-M`, `axis-OK`, `chord-MN`, `kite-OMKN`.
    - **Events:** emits `l4:bench` per recorded point, `l4:bench-done` after recording 3 distances + testing the $52^\circ$ pole preset.
  - **Interactive Investigation Table (`#results-table`):**
    - Columns: Setup / $OK\text{ (m)}$ · $KM\text{ (m)}$ · $KN\text{ (m)}$ · $\angle MKN$ ($^\circ$) · $\angle MON$ ($^\circ$) · $\angle KMN$ ($^\circ$).
  - **Expected Results (`#expected`, $r = 10.0\text{ m}$):**
    - Tower $K$ ($OK = 26.0\text{ m}$): $KM = 24.0\text{ m}$, $KN = 24.0\text{ m}$, $\angle MKN = 45^\circ$ (exact $2\arcsin(10/26) \approx 45.24^\circ$), $\angle MON = 135^\circ$ (exact $134.76^\circ$), $\angle KMN = 67^\circ$ (exact $67.38^\circ$).
    - Scaled $3\text{–}4\text{–}5$ setup ($OK = 12.5\text{ m}$): $KM = 7.5\text{ m}$, $KN = 7.5\text{ m}$, $\angle MKN = 106^\circ$ (exact $2\arcsin(0.8) \approx 106.26^\circ$), $\angle MON = 74^\circ$ (exact $73.74^\circ$), $\angle KMN = 37^\circ$ (exact $36.87^\circ$).
    - Pole $G$ preset ($OG \approx 22.8\text{ m}$, $\angle MGN = 52^\circ$): $GM = 20.5\text{ m}$, $GN = 20.5\text{ m}$, $\angle MGN = 52^\circ$, $\angle MON = 128^\circ$, $\angle GMN = 64^\circ$ ($\angle MGN + \angle MON = 180^\circ$).
  - **Diagram Reading Precautions (past tense) & Common Errors:**
    - *Precautions:* The $90^\circ$ right-angle symbol was marked at the contact point before applying Pythagoras; the hypotenuse was identified as the side **opposite $90^\circ$** ($OK$, from centre to external point); equal-length tick marks were placed on both tangents $KM = KN$ as soon as two tangents met outside the circle.
    - *Common Errors (with consequence):* Treating tangent $KM$ as the hypotenuse instead of $OK$ gave an impossible $\sqrt{r^2 + OK^2}$ value (**too large**); missing $KM = KN$ failed to spot isosceles $\triangle KMN$ and stalled base-angle calculations; assuming $\angle OMK = 90^\circ$ applies to any chord instead of the radius produced false $90^\circ$ triangles.
  - **Analysis Questions (5 `.aq` with locked `.solution`):**
    1. Why is $OK$ always the hypotenuse in $\triangle OMK$, never $KM$ or $OM$?
    2. Explain why swinging external point $K$ around the circle never changes $KM = KN$.
    3. Why do $\angle MKN$ and $\angle MON$ always sum to $180^\circ$ (making $OMKN$ cyclic too)?
    4. In kite $OMKN$, what single triangle fact immediately gives $\angle KMN = \frac{180^\circ - \angle MKN}{2}$?
    5. Why does the symmetry line $OK$ cross chord $MN$ at $90^\circ$ and cut $MN$ in half?

#### 3. Make sense · Core Concepts & 2D Paper.js RHS Proof Zoom (15 min)
- **Theorem Statements & Standard WAEC Reasons (`#concepts`):**
  - **Tangent Fact 1 (`.callout.big`):** *A tangent to a circle is perpendicular to the radius at the point of contact.* (**WAEC reason:** *tangent $\perp$ radius at point of contact*, $\angle OMK = 90^\circ$.)
  - **Tangent Fact 2 (`.callout.big`):** *The lengths of two tangents drawn from an external point to a circle are equal ($KM = KN$).* (**WAEC reason:** *tangents from an external point are equal*.)
  - **Formal WAEC 4-Part Proof of Fact 2 (`Given / To Prove / Construction / Proof`):**
    - *Given:* Circle centre $O$; tangents $KM$ and $KN$ from external point $K$ touching the circle at $M$ and $N$.
    - *To Prove:* $KM = KN$.
    - *Construction:* Join $OM$, $ON$, and $OK$.
    - *Proof:* In $\triangle OMK$ and $\triangle ONK$:
      1. $\angle OMK = \angle ONK = 90^\circ$ (*tangent $\perp$ radius at point of contact*).
      2. $OK = OK$ (common hypotenuse).
      3. $OM = ON$ (radii of the same circle).
      Therefore $\triangle OMK \equiv \triangle ONK$ (**RHS**), so $KM = KN$, $\angle MKO = \angle NKO$, and $\angle MOK = \angle NOK$. *Proved.*
  - **Kite Symmetry Corollaries:**
    1. $\angle MKN + \angle MON = 180^\circ$ (since $\angle OMK + \angle ONK = 180^\circ$ in quadrilateral $OMKN$, so $OMKN$ is also cyclic with diameter $OK$).
    2. $\triangle KMN$ is **isosceles** ($KM = KN$), so base angles $\angle KMN = \angle KNM = \frac{1}{2}(180^\circ - \angle MKN)$.
    3. $OK$ is the perpendicular bisector of chord $MN$.
- **Equations (`.eq`):**
  - `k = √(d² − r²)` (`data-note="With radius r perpendicular to tangent k at contact point, distance d from O is the hypotenuse."`)
  - `KM = KN` (`data-note="Two tangents from the same external point K have equal length, making △KMN isosceles."`)
  - `∠MKN + ∠MON = 180°` (`data-note="Right angles at both contact points leave the remaining two angles of kite OMKN supplementary."`)
- **Comparison Table (`#props-table`):** *Comparing $\triangle OMK$ (Right Triangle), $\triangle KMN$ (Isosceles Tangent Triangle), and Kite $OMKN$* across Key Equality, Key Angle Rule, Symmetry Property, and Typical Unknown Asked.
- **Interactive Angle Explorer (`#pos-explorer`):** Tap external tangent-angle pins (`∠MGN = 40°, 52°, 68°, 90°`) to view the matching central angle $\angle MON$, base angle $\angle GMN$, and radius–chord angle $\angle OMN$.
- **2D Paper.js RHS Congruence & Kite Symmetry Zoom (`#zoom`, scene key: `zoom`, `circle-theorems-2d` kit, `tangent-proof` mode — Rule 5b):**
  - **Visual Specification:** 3-step congruence proof folding $\triangle OMK$ across axis $OK$ onto $\triangle ONK$ showing matching $90^\circ$ squares, equal radii ticks $OM = ON$, shared hypotenuse $OK$, and locking equal ticks on $KM = KN$. Toggle **Isosceles $\triangle KMN$ Mode** to reveal chord $MN$, $\angle MKN$, $\angle MON$, and $\angle KMN$ updating live as external point $K$ moves.
  - **Live `.counters`:** `OM (= ON)`, `OK`, `KM (= KN)`, `∠MKN`, `∠MON`, `∠KMN`.

#### 4. Apply · Worked Examples, The Bridge & Quiz (20 min)
- **4A. Step-by-Step Worked Examples (`#examples`):**
  1. **Worked Example 1 (`#ex1` · Stage Floodlight Cable Length):** Floodlight tower $K$ stands $26\text{ m}$ from stage centre $O$ ($r = 10\text{ m}$). Two cable ducts $KM$ and $KN$ run tangent to the rim at $M$ and $N$. Calculate the length of each duct.
     1. By *tangent $\perp$ radius at point of contact*, $\angle OMK = 90^\circ$, making $OK = 26\text{ m}$ the hypotenuse of right-angled $\triangle OMK$.
     2. Calculate $KM$: `k = √(26² − 10²) = √(676 − 100) = √576 = 24 m`.
     3. By *tangents from an external point are equal*, $KN = KM = 24\text{ m}$.
     - `.answer-line`: `KM = 24 m`, `KN = 24 m`.
  2. **Worked Example 2 (`#ex2` · Twin-Tangent Kite & Base Angles):** Tangents $PQ$ and $PR$ from external point $P$ touch a circle (centre $O$) at $Q$ and $R$. Given $\angle QPR = 52^\circ$, calculate (a) $\angle QOR$, (b) $\angle PQR$, and (c) $\angle OQR$.
     1. $\angle OQP = \angle ORP = 90^\circ$ (*tangent $\perp$ radius*). In quadrilateral $OQPR$ (*angle sum of quad = $360^\circ$*): `x = 180° − 52° = 128°` (gives $\angle QOR$).
     2. Since $PQ = PR$ (*tangents from an external point are equal*), $\triangle PQR$ is isosceles: `b = (180° − 52°) ÷ 2 = 128° ÷ 2 = 64°` (gives $\angle PQR$).
     3. Since $\angle OQP = 90^\circ$, subtract $\angle PQR$ to get $\angle OQR$: `c = 90° − 64° = 26°` (checks with $\frac{1}{2}(180^\circ - 128^\circ) = 26^\circ$ in isosceles $\triangle OQR$).
     - `.answer-line`: `∠QOR = 128°`, `∠PQR = 64°`, `∠OQR = 26°`.
  3. **Worked Example 3 (`#ex3` · Twin Tangents + Circumference Angle):** Tangents $TA$ and $TB$ from $T$ touch a circle (centre $O$) at $A$ and $B$, and $C$ lies on the major arc $AB$. If $\angle ATB = 44^\circ$, calculate $\angle AOB$ and $\angle ACB$.
     1. $\angle OAT = \angle OBT = 90^\circ$ (*tangent $\perp$ radius*). In quad $OATB$: `a = 180° − 44° = 136°` (gives $\angle AOB$).
     2. Since $C$ lies on the major arc facing minor arc $AB$ (*angle at centre = 2 × angle at circumference*): `c = 136° ÷ 2 = 68°`.
     - `.answer-line`: `∠AOB = 136°`, `∠ACB = 68°`.
  4. **Worked Example 4 (`#ex4` · Inscribed Circle Triangle Perimeter — JAMB Classic):** A circle is inscribed inside $\triangle PQR$, touching sides $PQ$, $QR$, and $RP$ at $X$, $Y$, and $Z$ respectively. Given $PX = 5\text{ cm}$, $QY = 7\text{ cm}$, and $RZ = 4\text{ cm}$, calculate the perimeter of $\triangle PQR$.
     1. Pair equal tangents from each vertex (*tangents from an external point are equal*): $PZ = PX = 5\text{ cm}$, $QX = QY = 7\text{ cm}$, and $RY = RZ = 4\text{ cm}$.
     2. Sum all six segments around the perimeter: `p = 2 × (5 + 7 + 4) = 2 × 16 = 32 cm` (or `12 cm + 11 cm + 9 cm = 32 cm`).
     - `.answer-line`: `Perimeter = 32 cm`.
- **4B. The Bridge: Solving the Anchor Mystery (`#bridge`):**
  - On the Paper.js Tangent–Kite bench, select `OK = 26 m` ($r = 10\text{ m}$) to confirm $KM = KN = 24.0\text{ m}$ (catching Bola's $22\text{ m}$ / $25\text{ m}$ order), then load `Secondary Pole G (52°)` to verify $\angle MON = 128^\circ$ and $\angle GMN = 64^\circ$.
  - Unlocks `.vt-verdict`: *Both armoured floodlight ducts from tower $K$ measure an identical $24\text{ m}$ ($5\text{–}12\text{–}13$ scaled by $2$), and pole $G$'s $52^\circ$ twin tangents lock $\angle MON = 128^\circ$ and $\angle GMN = 64^\circ$.*
  - `.callout.big#big-idea`: *A tangent meets its radius at $90^\circ$, and twin tangents from any external point are equal—creating a symmetric kite whose angles are completely locked.*
- **4C. 12-Question WAEC/NECO/JAMB Quiz (`#quiz`):**
  - Rendered from `03-questions.md` § Lesson 04 (`window.LESSON_QUIZ`).

#### 5. Reflect & Assignment (10 min + 40 min home)
- **5A. Self-Assessment Rubric (`#reflect`, 1–4):**
  1. I always mark $\angle OMK = 90^\circ$ at a tangent's point of contact and treat $OK$ as the hypotenuse.
  2. I can prove $KM = KN$ using **RHS congruence** ($\triangle OMK \equiv \triangle ONK$).
  3. I recognise twin tangents immediately as forming an **isosceles triangle** $\triangle KMN$ and supplementary kite angles.
  4. I can link external tangent angles to central and circumference angles on the same chord.
  5. I can solve perimeter problems involving an inscribed circle in a triangle.
- **Exit Ticket (`.aq` · 2 marks, locked):** A tangent $PA$ of length $15\text{ cm}$ touches a circle of radius $OA = 8\text{ cm}$ at $A$. Calculate $OP$.
  - *Locked Solution:* $\angle OAP = 90^\circ$ (*tangent $\perp$ radius*, 1 mark); `d = √(15² + 8²) = √(225 + 64) = √289 = 17 cm` (1 mark).
- **Blank-Page Recall (`#recall-box`):** tangent $\perp$ radius ($90^\circ$) · $KM = KN$ (RHS proof) · $\triangle KMN$ isosceles · $\angle MKN + \angle MON = 180^\circ$ · $OK$ bisects $\angle MKN$, $\angle MON$, and $\perp$ bisects $MN$ · inscribed circle triangle perimeter.
- **5B. Home Assignment (`#assignment`):**
  - **Part A · Practical Home Investigation (String & Circular Object Tangent Test):** Place a circular plate or lid on paper and trace it; pick an external pin point $K$ roughly $2.5r$ from the centre, pull a taut thread from $K$ to graze each side of the circle, mark contact points $M$ and $N$, measure $KM$ and $KN$ with a ruler, and check $\angle OMK$ and $\angle ONK$ with a protractor.
  - **Part B · Written Exam Questions (30 marks):** 8 structured WAEC/NECO questions (`b1`–`b8`) from `03-questions.md` § Lesson 04 with locked solutions.
- **Teacher Notes (`#teacher-notes`):**
  - *Timetable (80 min):* 0–5 Do Now · 5–14 Wonder · 14–45 Investigate (Sort + Tangent–Kite Lab) · **45–50 Active Movement Break** (*"Twin-Tangent Kite":* one student stands as tower $K$ holding two equal lengths of string stretched just grazing a circular chalk stage on the floor to left/right partners $M, N$; a fourth student stands at $O$ holding two equal radii sticks to $M$ and $N$ to form the live $90^\circ$ corners and symmetric kite) · 50–65 Make Sense · 65–75 Apply & Bridge · 75–80 Reflect.
  - *Support / Stretch:* Support by highlighting right triangles in colour before using Pythagoras; Stretch by proving $OMKN$ is always cyclic with diameter $OK$.
  - *Transversal Competences:* **L1** (testing invariance under rotation), **L3** (safe electrical duct routing), **L4** (diagrams + RHS proof), **L6** (preventing waste in conduit ordering).

---

### LESSON 05: The Alternate Segment Theorem & Tangent–Chord Riders
- **Folder:** `html/lessons/lesson-05/` · **Duration:** 80 min · **Competences:** L1, L2, L4, L5, L6
- **Eyebrow:** Lesson 05 · Interactive 2D sweep lab + formal diameter proof · 80 minutes
- **Guiding Question:** Why does the roof truss across the stage match the $64^\circ$ safety-rail tangent angle while Bola's same-side corner reads $116^\circ$?
- **Objectives:**
  1. **01** · State the **Alternate Segment Theorem** accurately and distinguish the *alternate (opposite)* segment from the *adjacent (same-side)* segment for both acute and obtuse tangent–chord angles.
  2. **02** · Formally prove the Alternate Segment Theorem using a diameter from the point of contact, tangent $\perp$ radius, semicircle $= 90^\circ$, and angles in the same segment.
  3. **03** · Apply the fast **"finger-on-the-angle, cross-the-chord"** visual check so $180^\circ - \theta$ same-segment errors never happen.
  4. **04** · Chain the Alternate Segment Theorem with isosceles twin tangents, parallel chords, and central angles in WAEC riders.
  5. **05** · Write rigorous bracketed reasons (*angle in alternate segment*) in every multi-step deduction.

#### 0. Warm-up · Do Now (5 min, `from: 2, 3, 4`)
1. **Q:** What angle does a tangent $TMU$ make with diameter $MD$ drawn from point of contact $M$? *(Revisit Lesson 4 →)*
   **A:** **$90^\circ$** (*tangent $\perp$ radius/diameter at point of contact*).
2. **Q:** If diameter $MD$ subtends $\angle DRP$ at rim point $R$, what is $\angle DRP$? *(Revisit Lesson 2 →)*
   **A:** **$90^\circ$** (*angle in a semicircle*).
3. **Q:** In cyclic quad $MRPS$, $\angle MRP = 64^\circ$. Find opposite corner $\angle MSP$. *(Revisit Lesson 3 →)*
   **A:** `s = 180° − 64° = 116°` (*opposite angles of a cyclic quadrilateral*).
4. **Q:** If $FK \parallel HG$, name the angle relationship between $\angle HGF$ and $\angle GFK$ on opposite sides of transversal $FG$.
   **A:** **Alternate interior angles**, so they are **equal** ($\angle GFK = \angle HGF$).

#### 1. Wonder · The Story & Wonder Wall (9 min)
- **3D Story Scene (`#story-stage`, `story.js`, scene key: `story`), Set 1 then Set 2:**
  1. `shot: [[0, 2.5, 7.6], [0, 0.9, 0]]`, `who: "musa"` — pointing to a safety rail tangent $TMU$ touching the stage at $M$, and diagonal tie-chord $MP$ sloping up-right across the floorplan: "The safety-rail tangent meets tie-chord $MP$ at $\angle UMP = 64^\circ$. We need the steel roof truss corner angle inside the circle standing on $MP$—one bracket at $R$ on the far upper rim, one at $S$ on the near lower rim." `caption: "Oke-Ado Stage — Safety tangent TMU meets chord MP at 64°."`
  2. `who: "bola"` — tapping bracket $S$ right next to tangent ray $MU$: "Easy! Bracket $S$ sits right on the same side of chord $MP$ as that $64^\circ$ angle, so $\angle MSP = 64^\circ$—and bracket $R$ on the far side must be $116^\circ$!"
  3. `who: "kemi"` — quickly blocking Bola from marking the steel truss: "Stop! You've got them completely backwards, Bola! Bracket $S$ on the near side is $116^\circ$, and bracket $R$ across the chord is $64^\circ$!"
  4. `who: "olatunji"` — "Remember why WAEC examiners say candidates lose more marks on this theorem than any other: they pick the **same** side of the chord instead of crossing into the **alternate** segment."
  5. `shot: [[0, 2.1, 6.2], [0, 1.1, 0]]` (Set 2: Studio), `who: "kemi"` — launching the 2D Paper.js sweep stage: "Watch the $64^\circ$ angle sweep *across* chord $MP$ onto $R$—and let's prove why using one diameter!"
- **Collapsible Text Transcript (`#story-text`):** Full dialogue fallback.
- **Wonder Wall (`#wonder`):**
  - **Prompt:** *When tangent $TMU$ makes $64^\circ$ with chord $MP$ on the right side, why does the equal $64^\circ$ circumference angle sit on the OPPOSITE side of chord $MP$ rather than the same side?*
  - **Seed Notes (4):**
    - *"Closer to the tangent ray should mean the same 64°, shouldn't it? — Bola"*
    - *"Wait—in Lesson 3, angles on opposite sides of a chord added to 180°, so one must be 64° and the other 116°! — Kemi"*
    - *"If we tilt chord MP down closer to the tangent MU, does ∠UMP shrink while ∠MSP opens wider towards 180°? — Tolu"*
    - *"Drawing a diameter from M turns both angles into 90° minus the same corner! — Ayo"*

#### 2. Investigate · Sort Game & 2D Paper.js Virtual Lab (25 min)
- **2A. Interactive Sort Game (`#sort`, pure DOM `sort-dnd.js`):**
  - **Title & Intro:** *Same Side or Alternate Segment?* Tangent $TMU$ touches the circle at $M$; acute $\angle UMP = 64^\circ$ lies on the right side of chord $MP$ (minor segment), with point $R$ on the major arc (left) and point $S$ on the minor arc (right). Sort each angle!
  - **Bins (3):** `equals-64` (*Equals 64° (Alternate Segment / Derived)*), `equals-116` (*Equals 116° (Supplement / Same-Side Arc)*), `not-fixed` (*Depends on R's Position / Not Fixed*)
  - **Items (10):**
    1. *Angle $\angle MRP$ subtended by chord $MP$ on the left major arc* → `equals-64` (opposite side of chord $MP$ from $\angle UMP$)
    2. *Obtuse tangent–chord angle $\angle TMP$ on the left ray* → `equals-116` (straight line $TMU$: $180^\circ - 64^\circ$)
    3. *Angle $\angle MSP$ subtended by chord $MP$ on the right minor arc* → `equals-116` (opposite segment to $\angle TMP$, cyclic supplement of $\angle MRP$)
    4. *Angle $\angle MKP$ at another point $K$ sliding along the major arc with $R$* → `equals-64` (same segment as $R$!)
    5. *Angle $\angle MLP$ at another point $L$ on the right minor arc with $S$* → `equals-116` (same segment as $S$!)
    6. *Half of central angle $\angle MOP$ facing minor arc $MP$* → `equals-64` (Theorem 1 matches $\angle MRP$)
    7. *Half of reflex central angle $\angle MOP$ facing major arc $MP$* → `equals-116` (Theorem 1 matches $\angle MSP$)
    8. *Triangle corner $\angle MPR$ inside $\triangle MRP$* → `not-fixed` (changes as $R$ slides along the major arc!)
    9. *Triangle corner $\angle RMP$ inside $\triangle MRP$* → `not-fixed` (changes as $R$ slides, though $\angle MPR + \angle RMP = 116^\circ$)
    10. *Angle between chord $PM$ and the tangent at $P$ that meets ray $MU$ outside the circle* → `equals-64` (by symmetry of equal tangents $KM = KP$ / alternate segment on chord $MP$)
- **2B. Interactive 2D Paper.js Geometry Lab (`#practical`, scene key: `bench`, `circle-theorems-2d` kit, `alt-segment` mode — Rule 5b):**
  - **Method Cards (4, `.method`):**
    1. **Spot the chord boundary:** Highlight chord $MP$ splitting the circle into a minor segment (right, $U$-side) and major segment (left, $T$-side).
    2. **Run the Sweep Animation:** Click **Sweep $\angle UMP$** and watch the amber $64^\circ$ wedge lift out from between tangent $MU$ and chord $MP$, jump *across* chord $MP$, and land squarely on $\angle MRP = 64^\circ$!
    3. **Compare with the same-side trap:** Check $\angle MSP$ on the $U$-side ($116^\circ$), then test the **Obtuse Sweep ($\angle TMP$)** to see $116^\circ$ sweep across onto $\angle MSP$.
    4. **Drag $P$ and $R$ dynamically:** Drag $P$ to vary $\angle UMP$ (from $20^\circ$ to $85^\circ$), then slide $R$ anywhere along the major arc to confirm $\angle MRP$ always equals $\angle UMP$.
  - **2D Paper.js Stage Specification (`bench`):**
    - Planar stage showing circle, tangent $TMU$ horizontal at bottom point $M$ ($270^\circ$), draggable endpoint $P$ (default $38^\circ$ so $\angle UMP = 64^\circ$), draggable point $R$ on the opposite major arc ($130^\circ$, $\angle MRP = 64^\circ$), and draggable point $S$ on the same-side minor arc ($330^\circ$, $\angle MSP = 116^\circ$).
    - **Controls:** Presets (`Oke-Ado Truss 64°`, `Steep Chord 48°`, `Shallow Chord 25°`), **Sweep Acute ($\angle UMP \to \angle MRP$)** button, **Sweep Obtuse ($\angle TMP \to \angle MSP$)** button, toggle **Show Diameter Helper $MD$**, **Record Setting**, **Reset**.
    - **Live `derive()` readouts:** $\angle UMP$, $\angle TMP$, $\angle MRP$, $\angle MSP$, $\angle UMP - \angle MRP$ ($0^\circ$), and $\angle MRP + \angle MSP$ ($180^\circ$).
    - **Named parts for `StudyNarrator`:** `tangent-TMU`, `chord-MP`, `angle-UMP`, `angle-MRP`, `angle-MSP`, `sweep-wedge`.
    - **Events:** emits `l5:bench` per sweep/drag check, `l5:bench-done` after running both sweeps and recording 3 chord angles.
  - **Interactive Investigation Table (`#results-table`):**
    - Columns: Trial · $\angle UMP$ ($^\circ$) · Opposite-segment $\angle MRP$ ($^\circ$) · Same-side $\angle MSP$ ($^\circ$) · Obtuse $\angle TMP$ ($^\circ$) · Match check.
  - **Expected Results (`#expected`):**
    - Oke-Ado Truss: $\angle UMP = 64^\circ$, $\angle MRP = 64^\circ$, $\angle MSP = 116^\circ$, $\angle TMP = 116^\circ$.
    - Steep Chord: $\angle UMP = 48^\circ$, $\angle MRP = 48^\circ$, $\angle MSP = 132^\circ$, $\angle TMP = 132^\circ$.
    - Shallow Chord: $\angle UMP = 25^\circ$, $\angle MRP = 25^\circ$, $\angle MSP = 155^\circ$, $\angle TMP = 155^\circ$.
    - Extreme test ($\angle UMP \to 0^\circ$): as $P$ approaches $M$, $\angle MRP \to 0^\circ$ while same-side $\angle MSP$ opens to $180^\circ$—visual proof that the **same** side cannot equal $\angle UMP$!
  - **Diagram Reading Precautions (past tense) & Common Errors:**
    - *Precautions:* The chord dividing the circle was traced from the contact point before choosing the circumference angle; both endpoints of that chord were checked to confirm the triangle corner sat on the **opposite** side of the chord from the tangent ray; for obtuse tangent–chord angles, the target angle was confirmed to lie in the smaller opposite segment.
    - *Common Errors (with consequence):* Equating $\angle UMP$ to the same-side angle $\angle MSP$ gave $180^\circ - \theta$ (**$116^\circ$ instead of $64^\circ$**); forgetting that the theorem only applies when the line truly **touches as a tangent** at the chord's vertex led to misapplying it on secants; forgetting the third step in $\triangle MRP$ left questions unfinished.
  - **Analysis Questions (5 `.aq` with locked `.solution`):**
    1. When $P$ slides very close to $M$ along the right side so $\angle UMP = 15^\circ$, why is it obvious visually that $\angle MSP$ on the right cannot equal $15^\circ$?
    2. State the exact two-step **"finger check"** for identifying the angle in the alternate segment on any rotated diagram.
    3. Why do $\angle MRP$ and $\angle MSP$ always add to $180^\circ$?
    4. Suppose $\angle UMP = 90^\circ$ (chord $MP$ passes through $O$). What are $\angle MRP$ and $\angle MSP$, and which earlier theorem agrees?
    5. Explain how adding an extra parallel chord $PQ \parallel TMU$ creates an isosceles triangle inside the circle.

#### 3. Make sense · Core Concepts & 2D Paper.js Diameter Proof Zoom (15 min)
- **Theorem Statement & Formal Proof (`#concepts`):**
  - **Theorem 3 — Alternate Segment Theorem (`.callout.big`):** *The angle between a tangent and a chord drawn from the point of contact equals the angle subtended by that chord in the alternate (opposite) segment.* (**WAEC reason:** *angle in alternate segment*.)
  - **Formal WAEC 4-Part Proof (`Given / To Prove / Construction / Proof`):**
    - *Given:* Circle with tangent $TMU$ touching at $M$, chord $MP$, and point $R$ in the opposite (alternate) segment to $\angle UMP$.
    - *To Prove:* $\angle UMP = \angle MRP$.
    - *Construction:* Draw diameter $MD$ through centre $O$, and join $D$ to $P$ and $R$ (or construct $\triangle MDP$ and use same-segment $\angle MDP = \angle MRP$).
    - *Proof:*
      1. $\angle UMD = 90^\circ$ (*tangent $\perp$ radius/diameter at point of contact*), so $\angle UMP = 90^\circ - \angle DMP$.
      2. $\angle MPD = 90^\circ$ (*angle in a semicircle*, since $MD$ is a diameter).
      3. In right-angled $\triangle MPD$, $\angle MDP = 90^\circ - \angle DMP$ (*angle sum of triangle = $180^\circ$*).
      4. Hence $\angle UMP = \angle MDP$.
      5. Finally, since $D$ and $R$ lie on the same side of chord $MP$, $\angle MRP = \angle MDP$ (*angles in the same segment*).
      Therefore $\angle UMP = \angle MRP$. *Proved.* *(Note: for obtuse $\angle TMP$, take $180^\circ - \angle UMP = 180^\circ - \angle MRP = \angle MSP$ by cyclic quad $MRPS$.)*
- **Equations (`.eq`):**
  - `∠UMP = ∠MRP` (`data-note="R sits on the opposite (alternate) side of chord MP from tangent ray MU."`)
  - `∠TMP = ∠MSP` (`data-note="Obtuse tangent angle on the T-side equals the angle in its opposite (minor) segment at S."`)
  - `∠MRP + ∠MSP = 180°` (`data-note="Same-side and opposite-side angles on chord MP are supplementary because MRPS is cyclic."`)
- **Comparison Table (`#props-table`):** *Acute vs Obtuse vs Parallel-Chord Rider* across Tangent angle, Opposite segment location, Proof path, and Classic WAEC pairing.
- **Interactive Angle Explorer (`#pos-explorer`):** Tap chord angles (`25°, 48°, 64°, 72°, 90°`) to view the complementary angle $\angle DMP = 90^\circ - \theta$ inside the semicircle proof triangle $\triangle MPD$ and the resulting alternate-segment angle.
- **2D Paper.js Diameter Proof & Parallel-Chord Zoom (`#zoom`, scene key: `zoom`, `circle-theorems-2d` kit, `alt-proof` mode — Rule 5b):**
  - **Visual Specification:** 3-frame stepped proof: (Frame 1) draw dashed diameter $MD$ and highlight $\angle UMD = 90^\circ$ minus $\angle DMP$; (Frame 2) join $DP$, highlight semicircle $\angle MPD = 90^\circ$ so $\angle MDP = 90^\circ - \angle DMP$; (Frame 3) slide $\angle MDP$ around the major arc onto $\angle MRP$ (*same segment*). Second toggle loads **Twin Tangents + Parallel Chord** ($AC \parallel PB$), lighting up alternating Z-angles and alternate-segment sweep to show $\triangle ABC$ turns isosceles.
  - **Live `.counters`:** `∠UMD`, `∠DMP`, `∠UMP`, `∠MDP`, `∠MRP`.

#### 4. Apply · Worked Examples, The Bridge & Quiz (20 min)
- **4A. Step-by-Step Worked Examples (`#examples`):**
  1. **Worked Example 1 (`#ex1` · Roof-Truss Tangent & Triangle Sum):** Tangent $TMU$ touches circle $MPR$ at $M$. Chord $MP$ forms $\angle UMP = 64^\circ$ on the minor-arc side, and $R$ sits in the opposite segment with $\angle MPR = 48^\circ$. Calculate $\angle MRP$, $\angle RMP$, and $\angle TMP$.
     1. By *angle in alternate segment*, $\angle MRP = \angle UMP$: `r = 64°`.
     2. In $\triangle MRP$, find $\angle RMP$ (*angle sum of triangle*): `m = 180° − (64° + 48°) = 180° − 112° = 68°`.
     3. On straight line $TMU$ (*angles on a straight line*): `t = 180° − 64° = 116°`.
     - `.answer-line`: `∠MRP = 64°`, `∠RMP = 68°`, `∠TMP = 116°`.
  2. **Worked Example 2 (`#ex2` · Diameter + Tangent–Chord):** $AB$ is a diameter of circle $ABC$, and $TAU$ is a tangent at $A$, with $C$ on the $U$-side of diameter $AB$. Given $\angle CAB = 34^\circ$, calculate $\angle UAC$ and $\angle ABC$.
     1. Since $AB$ is a diameter through contact point $A$ (*tangent $\perp$ radius*): `u = 90° − 34° = 56°` (gives $\angle UAC$).
     2. Point $B$ sits in the alternate segment to $\angle UAC$ across chord $AC$ (*angle in alternate segment*): `b = 56°` (checks via semicircle $\angle ACB = 90^\circ \implies 180^\circ - 90^\circ - 34^\circ = 56^\circ$).
     - `.answer-line`: `∠UAC = 56°`, `∠ABC = 56°`.
  3. **Worked Example 3 (`#ex3` · Twin Tangents + Parallel Chord Proof Rider):** Tangents $PA$ and $PB$ from external point $P$ touch a circle at $A$ and $B$. Chord $AC$ is drawn parallel to $PB$ (with $C$ on the major arc $AB$). Given $\angle APB = 56^\circ$, calculate $\angle BAC$ and prove that $\triangle ABC$ is isosceles.
     1. Since $PA = PB$ (*tangents from an external point are equal*), $\triangle PAB$ is isosceles, so $\angle PBA = \angle PAB$: `p = (180° − 56°) ÷ 2 = 124° ÷ 2 = 62°`.
     2. Since $AC \parallel PB$, $\angle BAC = \angle PBA = 62^\circ$ (*alternate interior angles*, transversal $AB$).
     3. Since $C$ lies in the opposite segment to tangent angle $\angle PBA$ across chord $AB$ (*angle in alternate segment*), $\angle ACB = \angle PBA = 62^\circ$.
     4. Find the third angle $\angle ABC$: `b = 180° − (62° + 62°) = 180° − 124° = 56°`.
     5. Because $\angle BAC = \angle ACB = 62^\circ$, sides $BC = BA$, so $\triangle ABC$ is **isosceles**. *Proved.*
     - `.answer-line`: `∠BAC = 62°`, `∠ACB = 62°` ($\triangle ABC$ is isosceles).
  4. **Worked Example 4 (`#ex4` · Centre + Isosceles Radii + Alternate Segment):** Circle $PQR$ has centre $O$ and tangent $SRT$ touching at $R$, with $T$ on the minor-arc side of chord $PR$ and $Q$ on the major arc $PR$. Given $\angle OPR = 23^\circ$, calculate $\angle TRP$ and $\angle PQR$.
     1. Mark equal radii $OP = OR$, so $\triangle OPR$ is isosceles and $\angle ORP = 23^\circ$ (*base angles of isosceles triangle*).
     2. Since $ORT$ is a right angle (*tangent $\perp$ radius*), find $\angle TRP$: `t = 90° − 23° = 67°`.
     3. By *angle in alternate segment* (since $Q$ lies on the opposite side of $PR$ from $T$): `q = 67°` (checks via central $\angle POR = 180^\circ - 46^\circ = 134^\circ \implies 134^\circ \div 2 = 67^\circ$).
     - `.answer-line`: `∠TRP = 67°`, `∠PQR = 67°`.
- **4B. The Bridge: Solving the Anchor Mystery (`#bridge`):**
  - On the Paper.js Alternate-Segment bench, lock $\angle UMP = 64^\circ$, trigger the sweep animation to see $64^\circ$ jump across tie-chord $MP$ onto roof-truss corner $\angle MRP = 64^\circ$, while Bola's same-side corner $\angle MSP$ sits at $116^\circ$.
  - Unlocks `.vt-verdict`: *Steel truss corner $\angle MRP$ in the opposite segment equals $64^\circ$ (matching $\angle UMP$), whereas same-side corner $\angle MSP$ equals $116^\circ$—stopping Bola's $116^\circ$ cutting mistake before fabrication.*
  - `.callout.big#big-idea`: *Put your finger on the tangent–chord angle, cross the chord into the opposite segment, and land on the equal circumference angle—never stay on the same side.*
- **4C. 12-Question WAEC/NECO/JAMB Quiz (`#quiz`):**
  - Rendered from `03-questions.md` § Lesson 05 (`window.LESSON_QUIZ`).

#### 5. Reflect & Assignment (10 min + 40 min home)
- **5A. Self-Assessment Rubric (`#reflect`, 1–4):**
  1. I can identify the alternate segment accurately for both acute and obtuse tangent–chord angles.
  2. I can state and write the WAEC reason (*angle in alternate segment*) in calculation riders.
  3. I can prove the Alternate Segment Theorem cleanly using a diameter from the point of contact.
  4. I do not confuse same-segment ($180^\circ - \theta$) with alternate-segment ($\theta$).
  5. I can combine twin tangents, parallel chords, and alternate-segment steps to prove a triangle is isosceles.
- **Exit Ticket (`.aq` · 2 marks, locked):** $PQ$ is a tangent at $A$ to circle $ABC$. If $\angle QAB = 58^\circ$ (with $C$ in the alternate segment to $\angle QAB$) and $\angle ABC = 69^\circ$, calculate $\angle ACB$ and $\angle BAC$.
  - *Locked Solution:* `c = 58°` (*angle in alternate segment*, 1 mark); `a = 180° − (58° + 69°) = 180° − 127° = 53°` (*angle sum of triangle*, 1 mark).
- **Blank-Page Recall (`#recall-box`):** alternate segment statement · finger-across-chord rule · diameter proof ($90^\circ - \theta$ twice + same segment) · obtuse vs acute sweep · parallel chord + twin tangent rider.
- **5B. Home Assignment (`#assignment`):**
  - **Part A · Practical Home Investigation (Paper Cut-Out Sweep Check):** Draw a $7\text{ cm}$-radius circle, draw a tangent at the bottom and a chord slanting up at $55^\circ$ (measured with a protractor). Mark an opposite-segment triangle $\triangle MRP$ and cut out a paper wedge matching the $55^\circ$ tangent–chord corner; physically slide it across the chord to verify it fits identically over $\angle MRP$ and fails to fit $\angle MSP$ ($125^\circ$).
  - **Part B · Written Exam Questions (30 marks):** 8 structured WAEC/NECO questions (`b1`–`b8`) from `03-questions.md` § Lesson 05 with locked solutions (including a formal proof rider).
- **Teacher Notes (`#teacher-notes`):**
  - *Timetable (80 min):* 0–5 Do Now · 5–14 Wonder · 14–45 Investigate (Sort + Alternate-Segment Sweep Bench) · **45–50 Active Movement Break** (*"Cross the Chord!":* stretch a long rope diagonally across the classroom as chord $MP$ and place a metre-stick along the front wall as tangent $TMU$; one student stands in the acute corner holding an arm angle, then students on the *same* side crouch low while students on the *opposite* side stand tall and mirror the exact arm angle across the rope) · 50–65 Make Sense · 65–75 Apply & Bridge · 75–80 Reflect.
  - *Support / Stretch:* Support with shaded two-colour highlighters dividing the two segments of the chord; Stretch with proving the converse of the Alternate Segment Theorem.
  - *Transversal Competences:* **L1** (catching & correcting directional misconceptions), **L2** (precise justification prose), **L4** (multi-step proof translation), **L6** (preventing expensive truss fabrication error).

---

### LESSON 06: Intersecting Chords, Tangent–Secant & Arc–Chord Links (JAMB Focus)
- **Folder:** `html/lessons/lesson-06/` · **Duration:** 80 min · **Competences:** L1, L4, L5, L6, L7
- **Eyebrow:** Lesson 06 · Interactive 2D area-product lab + UTME speed drill · 80 minutes
- **Guiding Question:** How can Uncle Musa calculate the exact lengths of buried floor trenches and an external tangent pipe—without breaking open the concrete slab?
- **Objectives:**
  1. **01** · Prove by similar triangles ($\triangle AXC \sim \triangle DXB$) and apply the **Internal Intersecting Chords Theorem**: $AX \cdot XB = CX \cdot XD$.
  2. **02** · Prove by similar triangles ($\triangle PTE \sim \triangle PFT$) and apply the **Tangent–Secant** ($PT^2 = PE \cdot PF$) and **Secant–Secant** ($PE \cdot PF = PG \cdot PH$) rules—always measuring to the **far rim** ($PF = PE + EF$).
  3. **03** · Solve JAMB-style quadratic chord-split problems when total chord length $CD$ is given.
  4. **04** · Connect Euclidean chords to circle mensuration: calculate arc length $s = \frac{\theta}{360^\circ} \times 2\pi r$ and chord length $c = 2r\sin(\frac{\theta}{2})$.
  5. **05** · Distinguish internal vs external intersection products rapidly under UTME time pressure.

#### 0. Warm-up · Do Now (5 min, `from: 1, 2, 4, 5`)
1. **Q:** State the condition that makes two triangles **similar** (equiangular), and what follows for their sides.
   **A:** If two triangles have two pairs of equal angles (**AAA**), they are similar, and the **ratios of corresponding sides are equal**.
2. **Q:** If chords $AC$ and $BD$ appear in a circle with chords $AB$ and $CD$ meeting at $X$, which angles equal $\angle CAX$ and $\angle AXC$? *(Revisit Lesson 2 →)*
   **A:** $\angle CAX = \angle BDX$ (*angles in the same segment*, standing on $BC$), and $\angle AXC = \angle DXB$ (*vertically opposite angles*).
3. **Q:** In $\triangle PTE$, $PT$ is tangent at $T$ and $PEF$ is a secant. Which circumference angle equals $\angle PTE$? *(Revisit Lesson 5 →)*
   **A:** $\angle PTE = \angle PFT$ (*angle in alternate segment*, standing on chord $TE$).
4. **Q:** A chord of length $24\text{ cm}$ sits $5\text{ cm}$ from centre $O$. Find the radius. *(Revisit Lesson 1 →)*
   **A:** Half-chord `h = 24 ÷ 2 = 12 cm`; radius `r = √(12² + 5²) = √(144 + 25) = √169 = 13 cm`.

#### 1. Wonder · The Story & Wonder Wall (9 min)
- **3D Story Scene (`#story-stage`, `story.js`, scene key: `story`), Set 1 then Set 2:**
  1. `shot: [[0, 2.7, 7.6], [0, 0.8, 0]]`, `who: "musa"` — pointing to painted chalk lines over the cured concrete stage floor where two straight underground conduits $AB$ and $CD$ cross at junction box $X$, while one manhole covers end $D$: "We know $AX = 6\text{ m}$, $XB = 4\text{ m}$, and $CX = 3\text{ m}$. My crew refuses to jackhammer the whole floor just to find $XD$." `caption: "Oke-Ado Stage — Buried conduits crossing at X."`
  2. `who: "musa"` — walking outside the rim to power box $P$: "And outside the stage, secant duct $PEF$ enters the rim at $E$ ($PE = 4\text{ m}$) and runs $5\text{ m}$ inside to $F$. How long is a straight tangent pipe $PT$ from $P$?"
  3. `who: "bola"` — scribbling on his pad: "Easy! $6 + 4 = 10$, so $3 + XD = 10 \implies XD = 7\text{ m}$! And for the outside pipe, $PT^2 = 4 \times 5 = 20$, so $PT \approx 4.47\text{ m}$!"
  4. `who: "kemi"` — groaning and shaking her head: "Two classic traps in ten seconds, Bola! Inside a circle, chord pieces multiply—they don't add! And outside, $PT^2$ uses the **whole** distance $PF = 4 + 5 = 9\text{ m}$, not just the $5\text{ m}$ inside!"
  5. `shot: [[0, 2.1, 6.2], [0, 1.1, 0]]` (Set 2: Studio), `who: "olatunji"` — launching the 2D Paper.js Area-Product Lab: "Wait till you see the two shaded rectangles lock to the exact same area—every time $X$ moves!"
- **Collapsible Text Transcript (`#story-text`):** Full dialogue fallback.
- **Wonder Wall (`#wonder`):**
  - **Prompt:** *When two chords cross inside a circle, why do their two sub-segments MULTIPLY to give equal products ($AX \cdot XB = CX \cdot XD$) rather than adding—and why does an outside tangent use the WHOLE secant $PF$?*
  - **Seed Notes (4):**
    - *"Wait—adding $6 + 4$ and $3 + 7$ seemed sensible! Why multiply? — Bola"*
    - *"Similar triangles give ratios like AX/DX = CX/BX, and cross-multiplying turns division into products! — Kemi"*
    - *"Is PT² = PE × EF wrong because △PTE is similar to the big triangle △PFT, whose side is the WHOLE PF? — Tolu"*
    - *"What happens when one chord passes through the centre O? Does the same rule work? — Ayo"*

#### 2. Investigate · Sort Game & 2D Paper.js Virtual Lab (25 min)
- **2A. Interactive Sort Game (`#sort`, pure DOM `sort-dnd.js`):**
  - **Title & Intro:** *Which Length Formula Fits?* Match each geometric diagram clue to its exact length law.
  - **Bins (3):** `internal-chords` (*Internal Chords: AX·XB = CX·XD*), `external-secant` (*Tangent–Secant / Secant–Secant: whole length!*), `mensuration-chord` (*Arc & Chord Mensuration Link*)
  - **Items (10):**
    1. *Two chords $AB$ and $CD$ cross at $X$ inside the circle; find $XD$* → `internal-chords`
    2. *Chords intersect at $X$; total length $CD = 13\text{ cm}$ is given with $PX = 3\text{ cm}, XQ = 12\text{ cm}$* → `internal-chords` (leads to $x(13 - x) = 36$)
    3. *A diameter $AB$ cuts perpendicular chord $CD$ at $M$; $AM \cdot MB = CM^2$* → `internal-chords` (special case $CM = MD$!)
    4. *Tangent $PT$ meets secant $PEF$ outside at $P$; given $PE = 4\text{ m}$ and $EF = 5\text{ m}$* → `external-secant` (use $PF = 4 + 5 = 9\text{ m}$, so $PT^2 = 36$)
    5. *Two secants $PEF$ and $PGH$ meet outside at $P$; find $GH$* → `external-secant` ($PE \cdot PF = PG \cdot PH$)
    6. *Why $4 \times 5 = 20$ is a fatal MCQ trap when $PE = 4, EF = 5$* → `external-secant` (forgets outer + inner = whole secant)
    7. *Given $r = 21\text{ cm}$ and central angle $60^\circ$; find the curved rim length* → `mensuration-chord` ($s = \frac{\theta}{360}\cdot 2\pi r$)
    8. *Given $r = 10\text{ m}$ and central angle $108^\circ$; find straight chord length via trigonometry* → `mensuration-chord` ($c = 2r\sin(\theta/2)$)
    9. *Given arc length $s$ and radius $r$, recover central angle $\theta$ first, then find chord $c$* → `mensuration-chord`
    10. *A secant passes straight through centre $O$ from external point $P$ (distance $d$ from $O$); $PT^2 = (d - r)(d + r)$* → `external-secant` (matches $d^2 - r^2$!)
- **2B. Interactive 2D Paper.js Geometry Lab (`#practical`, scene key: `bench`, `circle-theorems-2d` kit, `intersecting-chords` mode — Rule 5b):**
  - **Method Cards (4, `.method`):**
    1. **Drag junction $X$ inside the circle:** Move $X$ and endpoints $A, B, C, D$; watch the two side-by-side shaded rectangles ($AX \times XB$ in teal, $CX \times XD$ in amber) stretch in shape while locking to the **exact same area**.
    2. **Load Uncle Musa's floor conduit preset:** Click **Stage Conduits Preset** ($AX = 6, XB = 4, CX = 3$) and confirm $XD = 8.0\text{ m}$ and both area rectangles $= 24.0\text{ m}^2$.
    3. **Toggle External Tangent–Secant Mode:** Drag external point $P$ outside the rim; observe a true square of side $PT$ ($PT^2$) matching the rectangle $PE \times PF$ (highlighted with a thick bracket showing **whole secant** $PF = PE + EF$).
    4. **Check the classic trap overlay:** Toggle **Show Trap ($PE \times EF$)** to see visually why the short rectangle $PE \times EF$ is noticeably *smaller* than square $PT^2$!
  - **2D Paper.js Stage Specification (`bench`):**
    - Dual-region planar canvas: circle with draggable chords $AB, CD$ intersecting at $X$ (in `Internal` mode) OR draggable external point $P$ with tangent $PT$ and secant $PEF$ (in `External` mode), paired with live geometric area boxes on the right margin ($AX \times XB$ vs $CX \times XD$, or $PT^2$ vs $PE \times PF$ vs false $PE \times EF$).
    - **Controls:** Mode switch (`Internal Chords` / `External Tangent–Secant` / `Secant–Secant`), Presets (`Oke-Ado Conduits 6·4 / 3·8`, `Quadratic Split 3·12 / 4·9`, `Oke-Ado Tangent–Secant 4·5 → 6`), toggle **Show Trap $PE \cdot EF$**, **Record Case**, **Reset**.
    - **Live `derive()` readouts:** `AX`, `XB`, `AX·XB`, `CX`, `XD`, `CX·XD` (Internal) OR `PE`, `EF`, `PF (PE+EF)`, `PT`, `PT²`, `PE·PF` (External).
    - **Named parts for `StudyNarrator`:** `chord-AB`, `chord-CD`, `junction-X`, `area-box-1`, `area-box-2`, `tangent-PT`, `whole-secant-PF`.
    - **Events:** emits `l6:bench` per recorded test, `l6:bench-done` after testing both Internal and External modes.
  - **Interactive Investigation Table (`#results-table`):**
    - Columns: Mode & Trial · Segment 1 (`AX` or `PE`) · Segment 2 (`XB` or `PF`) · Product 1 (`AX·XB` or `PE·PF`) · Segment 3 (`CX` or `PT`) · Segment 4 (`XD` or `PT`) · Product 2.
  - **Expected Results (`#expected`):**
    - Internal 1 (Stage conduits): $AX = 6.0\text{ m},\; XB = 4.0\text{ m} \implies 24.0\text{ m}^2$; $CX = 3.0\text{ m},\; XD = 8.0\text{ m} \implies 24.0\text{ m}^2$.
    - Internal 2 (Quadratic split): $PX = 3.0\text{ cm},\; XQ = 12.0\text{ cm} \implies 36.0\text{ cm}^2$; $RX = 4.0\text{ cm},\; XS = 9.0\text{ cm} \implies 36.0\text{ cm}^2$.
    - External 1 (Stage duct): $PE = 4.0\text{ m},\; EF = 5.0\text{ m} \implies PF = 9.0\text{ m},\; PE \cdot PF = 36.0\text{ m}^2,\; PT = 6.0\text{ m},\; PT^2 = 36.0\text{ m}^2$.
    - External 2 (Secant–Secant): $PE = 4.0\text{ m},\; PF = 9.0\text{ m}$ ($36.0\text{ m}^2$) matches $PG = 3.0\text{ m},\; PH = 12.0\text{ m}$ ($GH = 9.0\text{ m}$, $36.0\text{ m}^2$).
  - **Diagram Reading Precautions (past tense) & Common Errors:**
    - *Precautions:* Every sub-segment was measured strictly from the **intersection point** ($X$ or $P$) to the circumference; for external secants, the inner chord segment $EF$ was added to the outer segment $PE$ to form the total secant $PF$ before multiplying; units were checked across every product.
    - *Common Errors (with consequence):* Using $PE \cdot EF$ instead of $PE \cdot PF$ made $PT$ come out **too short** ($\sqrt{20} \approx 4.47\text{ m}$ instead of $6\text{ m}$); adding chord segments ($AX + XB = CX + XD$) instead of multiplying gave completely false lengths; picking the larger or smaller root blindly in quadratic chord-split items reversed $CX$ and $XD$.
  - **Analysis Questions (5 `.aq` with locked `.solution`):**
    1. When $X$ moves closer to $A$ (shrinking $AX$ while lengthening $XB$), why do the two shaded rectangles keep matching areas?
    2. In external tangent–secant mode, explain why $PT^2$ equals $PE \cdot PF$ rather than $PE \cdot EF$.
    3. What happens to $PT^2 = PE \cdot PF$ when the secant passes straight through centre $O$ (so $PE = d - r$ and $PF = d + r$)? Link to Lesson 04!
    4. Suppose two chords meet inside a circle at $X$, and $CD$ happens to be bisected perpendicularly by diameter $AB$ at $X$. Write the simplified formula for $CX^2$.
    5. In a mensuration question giving $r = 14\text{ cm}$ and central angle $\theta = 90^\circ$, why is chord length $2r\sin 45^\circ$ shorter than arc length $\frac{90}{360}\cdot 2\pi r$?

#### 3. Make sense · Core Concepts & 2D Paper.js Similar-Triangles Proof Zoom (15 min)
- **Theorem Statements & Proofs (`#concepts`):**
  - **Theorem 4A — Internal Intersecting Chords (`.callout.big`):** *When two chords $AB$ and $CD$ intersect inside a circle at $X$, the products of their segments are equal:* $AX \cdot XB = CX \cdot XD$.
    - **Proof (Similar Triangles):** Join $AC$ and $BD$. In $\triangle AXC$ and $\triangle DXB$: (1) $\angle CAX = \angle BDX$ (*angles in the same segment*, standing on chord $BC$); (2) $\angle AXC = \angle DXB$ (*vertically opposite angles*); (3) third angles $\angle ACX = \angle DBX$. Hence $\triangle AXC \sim \triangle DXB$ (**AAA**), so $\frac{AX}{DX} = \frac{CX}{BX} \implies AX \cdot XB = CX \cdot XD$. *Proved.*
  - **Theorem 4B — Tangent–Secant & Secant–Secant (`.callout.big`):** *From an external point $P$, if tangent $PT$ touches the circle at $T$ and secant $PEF$ cuts it at $E$ and $F$, then* $PT^2 = PE \cdot PF$ (where $PF = PE + EF$). Likewise for two secants $PEF, PGH$: $PE \cdot PF = PG \cdot PH$.
    - **Proof (Similar Triangles):** Join $TE$ and $TF$. In $\triangle PTE$ and $\triangle PFT$: (1) $\angle P$ is common; (2) $\angle PTE = \angle PFT$ (*angle in alternate segment*, standing on chord $TE$). Hence $\triangle PTE \sim \triangle PFT$ (**AAA**), so $\frac{PT}{PF} = \frac{PE}{PT} \implies PT^2 = PE \cdot PF$. *Proved.*
  - **Mensuration Cross-Link (JAMB):** For central angle $\theta$ and radius $r$, minor arc length $s = \frac{\theta}{360^\circ} \times 2\pi r$ and straight chord length $c = 2r\sin\left(\frac{\theta}{2}\right)$ (from splitting $\triangle OAB$ down the perpendicular bisector of $AB$).
- **Equations (`.eq`):**
  - `AX × XB = CX × XD` (`data-note="For chords crossing inside a circle, multiply the two pieces of each chord from X."`)
  - `PT² = PE × PF` (`data-note="PF is the WHOLE secant PE + EF from external point P to the far circumference point F."`)
  - `PE × PF = PG × PH` (`data-note="Two external secants from P satisfy the same outer × whole product."`)
  - `c = 2 × r × sin(θ ÷ 2)` (`data-note="Chord length from radius r and central angle θ (with arc s = (θ ÷ 360°) × 2πr)."`)
- **Comparison Table (`#props-table`):** *Internal Chords vs Tangent–Secant vs Secant–Secant vs Perpendicular Chord–Centre* across Intersection location, Segments multiplied, Similar triangles used, and Key UTME trap.
- **Interactive Ratio Explorer (`#pos-explorer`):** Tap 5 JAMB ratio setups (`AX=6, XB=4, CX=3`, `PX=3, XQ=12, CD=13`, `PE=4, EF=5`, `PT=12, PB=8`, `r=21, θ=60°`) to inspect the matching similar-triangle ratio pairs and solved missing lengths.
- **2D Paper.js Similar-Triangles Proof Zoom (`#zoom`, scene key: `zoom`, `circle-theorems-2d` kit, `chords-proof` mode — Rule 5b):**
  - **Visual Specification:** Toggle between **Internal ($\triangle AXC \sim \triangle DXB$)**, **Tangent–Secant ($\triangle PTE \sim \triangle PFT$)**, and **Arc–Chord Triangle ($r, \theta/2$)**. In Internal mode, clicking step buttons flashes same-segment angles at $A$ and $D$, vertically opposite angles at $X$, pulls $\triangle DXB$ out beside $\triangle AXC$ rotated so matching angles align, and highlights $AX/DX = CX/BX \implies AX \cdot XB = CX \cdot XD$. In Tangent–Secant mode, pulls $\triangle PTE$ beside $\triangle PFT$ with $\angle PTE = \angle PFT$ highlighted to show $PT/PF = PE/PT$.
  - **Live `.counters`:** `AX/DX`, `CX/BX`, `AX·XB`, `CX·XD` (or `PT`, `PE`, `PF`, `PT²`, `PE·PF`).

#### 4. Apply · Worked Examples, The Bridge & Quiz (20 min)
- **4A. Step-by-Step Worked Examples (`#examples`):**
  1. **Worked Example 1 (`#ex1` · Buried Stage Conduits):** Conduits $AB$ and $CD$ cross at $X$ inside the Oke-Ado stage. Given $AX = 6\text{ m}$, $XB = 4\text{ m}$, and $CX = 3\text{ m}$, calculate $XD$ and total conduit length $CD$.
     1. Apply the internal intersecting chords rule ($AX \cdot XB = CX \cdot XD$): $3 \times XD = 6 \times 4$, so: `d = (6 × 4) ÷ 3 = 24 ÷ 3 = 8 m`.
     2. Add the two pieces to find total conduit $CD$: `c = 3 m + 8 m = 11 m`.
     - `.answer-line`: `XD = 8 m`, `CD = 11 m`.
  2. **Worked Example 2 (`#ex2` · Quadratic Chord Split — JAMB Classic):** Chords $PQ$ and $RS$ intersect inside a circle at $X$. Given $PX = 3\text{ cm}$, $XQ = 12\text{ cm}$, and total length $RS = 13\text{ cm}$ with $RX < XS$, find $RX$ and $XS$.
     1. Set $RX = x\text{ cm}$, so $XS = (13 - x)\text{ cm}$. By intersecting chords, $x(13 - x) = 3 \times 12 = 36$.
     2. Rearrange into a quadratic: $x^2 - 13x + 36 = 0$, which factorises to $(x - 4)(x - 9) = 0$, giving $x = 4$ or $x = 9$.
     3. Since $RX < XS$, take the smaller root $RX = 4\text{ cm}$ and check $XS$: `s = 13 cm − 4 cm = 9 cm` (check: `4 × 9 = 36`, matching `3 × 12 = 36`).
     - `.answer-line`: `RX = 4 cm`, `XS = 9 cm`.
  3. **Worked Example 3 (`#ex3` · External Tangent–Secant & Secant–Secant):** From power junction $P$ outside the rim, tangent duct $PT$ touches at $T$ and secant duct $PEF$ cuts the rim at $E$ and $F$ with $PE = 4\text{ m}$ and $EF = 5\text{ m}$. (a) Find $PT$. (b) A second secant $PGH$ from $P$ has outer segment $PG = 3\text{ m}$; find inner chord $GH$.
     1. Find whole secant $PF$ first (*outer + inner*): `f = 4 m + 5 m = 9 m`.
     2. Apply $PT^2 = PE \cdot PF$: `t = √(4 × 9) = √36 = 6 m`.
     3. For secant $PGH$, $PG \cdot PH = PE \cdot PF = 36$: `h = (4 × 9) ÷ 3 = 36 ÷ 3 = 12 m` (whole secant $PH$).
     4. Subtract outer segment $PG$ to find inner chord $GH$: `g = 12 m − 3 m = 9 m`.
     - `.answer-line`: `PT = 6 m`, `GH = 9 m`.
  4. **Worked Example 4 (`#ex4` · Arc Length & Chord Length Mensuration Link):** On a circular water basin of radius $r = 21\text{ cm}$, two water jets subtend a central angle of $60^\circ$. Taking $\pi = \frac{22}{7}$, calculate (a) the minor arc length and (b) the chord length.
     1. First compute circumference: `C = 2 × (22 ÷ 7) × 21 cm = 2 × 66 cm = 132 cm`.
     2. Minor arc length $s$: `s = (60° ÷ 360°) × 132 cm = (1 ÷ 6) × 132 cm = 22 cm`.
     3. Half the central angle: `h = 60° ÷ 2 = 30°`, then chord length $c$: `c = 2 × 21 cm × sin(30°) = 42 cm × sin(30°) = 42 cm × 0.5 = 21 cm`. *(Note: at $60^\circ$, $\triangle OAB$ is equilateral so chord $= r = 21\text{ cm}$.)*
     - `.answer-line`: `Arc = 22 cm`, `Chord = 21 cm`.
- **4B. The Bridge: Solving the Anchor Mystery (`#bridge`):**
  - Load Uncle Musa's floorplan presets in the Paper.js bench: first verify conduits $AX = 6, XB = 4, CX = 3 \implies XD = 8.0\text{ m}$ (area $24 = 24$), then switch to external mode ($PE = 4, EF = 5 \implies PF = 9 \implies PT = 6.0\text{ m}$, exposing Bola's $4 \times 5 = 20$ error).
  - Unlocks `.vt-verdict`: *Buried segment $XD$ measures exactly $8\text{ m}$ and external tangent pipe $PT$ measures $6\text{ m}$—determined without breaking a single centimetre of concrete.*
  - `.callout.big#big-idea`: *For crossing chords, multiply the two pieces from the junction ($AX \cdot XB = CX \cdot XD$); for external tangents and secants, always multiply the outer part by the **whole** distance to the far rim ($PT^2 = PE \cdot PF$).*
- **4C. 12-Question WAEC/NECO/JAMB Quiz (`#quiz`):**
  - Rendered from `03-questions.md` § Lesson 06 (`window.LESSON_QUIZ`).

#### 5. Reflect & Assignment (10 min + 40 min home)
- **5A. Self-Assessment Rubric (`#reflect`, 1–4):**
  1. I can prove $AX \cdot XB = CX \cdot XD$ and $PT^2 = PE \cdot PF$ using similar triangles.
  2. I can solve internal intersecting-chord problems, including quadratic splits when total chord length is given.
  3. I never fall for the $PE \cdot EF$ trap—I always add $PE + EF$ to get the whole secant $PF$.
  4. I can chain secant–secant and tangent–secant lengths from one external point.
  5. I can compute both arc length $\frac{\theta}{360^\circ}\cdot 2\pi r$ and chord length $2r\sin(\theta/2)$ accurately.
- **Exit Ticket (`.aq` · 2 marks, locked):** From external point $P$, tangent $PA = 12\text{ cm}$ touches a circle and secant $PBC$ cuts it at $B$ and $C$ with $PB = 8\text{ cm}$. Calculate chord length $BC$.
  - *Locked Solution:* Whole secant `w = 12² ÷ 8 = 144 ÷ 8 = 18 cm` (1 mark); inner chord `c = 18 cm − 8 cm = 10 cm` (1 mark).
- **Blank-Page Recall (`#recall-box`):** $AX \cdot XB = CX \cdot XD$ · $\triangle AXC \sim \triangle DXB$ · $PT^2 = PE \cdot PF$ (whole secant!) · $PE \cdot PF = PG \cdot PH$ · quadratic chord split · arc $\frac{\theta}{360}\cdot 2\pi r$ & chord $2r\sin(\theta/2)$.
- **5B. Home Assignment (`#assignment`):**
  - **Part A · Practical Home Investigation (Ruler & Bowl Chord-Product Check):** Trace a large bowl ($d \approx 18\text{–}22\text{ cm}$), draw two random crossing chords $AB, CD$ meeting at $X$, measure $AX, XB, CX, XD$ to the nearest millimetre, and verify how closely $AX \times XB$ matches $CX \times XD$. Repeat with an external point $P$ drawing two secants and compare $PE \times PF$ vs $PG \times PH$.
  - **Part B · Written Exam Questions (30 marks):** 8 JAMB/WAEC-style structured items (`b1`–`b8`) from `03-questions.md` § Lesson 06 with locked solutions.
- **Teacher Notes (`#teacher-notes`):**
  - *Timetable (80 min):* 0–5 Do Now · 5–14 Wonder · 14–45 Investigate (Sort + Area-Product Lab) · **45–50 Active Movement Break** (*"Human Area Swap":* pairs act out $6 \times 4 = 3 \times 8$ by marching 6 steps forward & 4 right vs 3 steps forward & 8 right, and for external secants one student holds a ribbon showing $PE$ while a partner adds $EF$ so the whole class chants "Outer times WHOLE!" before squatting) · 50–65 Make Sense · 65–75 Apply & Bridge · 75–80 Reflect.
  - *Support / Stretch:* Support with highlighting the *whole* secant in red before writing the formula; Stretch with deriving $PT^2 = PE \cdot PF$ from intersecting chords as the intersection point moves outside, or solving $c = 2r\sin(\theta/2)$ backwards for $\theta$.
  - *Transversal Competences:* **L1** (testing algebraic and area invariants), **L4** (linking geometric lengths, area rectangles, and trigonometry), **L6** (non-destructive civil surveying), **L7** (avoiding wasteful demolition).

---

### LESSON 07: The "Which-Theorem-Applies" Solver & Multi-Step Exam Clinic
- **Folder:** `html/lessons/lesson-07/` · **Duration:** 80 min · **Competences:** L1, L2, L3, L4, L5, L6, L7
- **Eyebrow:** Lesson 07 · Interactive 2D Theorem Solver + WAEC/JAMB Exam Clinic · 80 minutes
- **Guiding Question:** When five lines crowd a single WAEC diagram, how do we spot which theorem unlocks the first angle—and pass the City Inspector's final stage audit?
- **Objectives:**
  1. **01** · Apply the 3-step **"Mark, Match, Move"** diagnostic strategy on crowded multi-theorem diagrams without freezing.
  2. **02** · Match visual shape cues (*arrowhead, bow-tie, cyclic 4-gon, $90^\circ$ semicircle/tangent, alternate-segment wedge, twin-tangent kite*) instantaneously to the exact theorem.
  3. **03** · Know when and how to add missing **auxiliary lines** (radii to centre $O$, common chord in intersecting circles, diameter from tangent contact point).
  4. **04** · Write complete, well-ordered WAEC Paper 2 solutions with valid bracketed reasons at every step and zero $O$-vertex cyclic errors.
  5. **05** · Complete the composite Oke-Ado Stage Inspection Audit and tackle timed WAEC/JAMB problems confidently.

#### 0. Warm-up · Do Now (5 min, `from: 1, 2, 3, 4, 5, 6`)
1. **Q:** Centre $O$ or an external tangent point $P$ is marked on a circle diagram alongside chord $AB$ (or tangents $PA, PB$). What equalities and right angles should you mark before calculating anything? *(Revisit Lessons 1, 2 & 4 →)*
   **A:** Tick **$OA = OB$** (equal radii $\implies$ isosceles triangle), check whether any chord through $O$ is a **diameter** ($90^\circ$ semicircle), and mark **$PA = PB$** plus **$\angle OAP = \angle OBP = 90^\circ$** (*tangent $\perp$ radius*).
2. **Q:** Give the exact WAEC-acceptable bracketed reasons for: (i) $\angle AOB = 2\angle ACB$; (ii) $\angle P + \angle R = 180^\circ$; (iii) $\angle TAB = \angle ACB$. *(Revisit Lessons 2, 3, 5 →)*
   **A:** (i) *angle at centre = 2 × angle at circumference*; (ii) *opposite angles of a cyclic quadrilateral*; (iii) *angle in alternate segment*.
3. **Q:** In an intersecting-circles diagram, the centre $O$ of one circle lies on the circumference of the first circle, and the two circles cross at $M$ and $N$. With $P$ on the first circle (through $O$) and $Q$ on the circle with centre $O$, which four-sided figure is cyclic—and which is NOT? *(Revisit Lesson 3 →)*
   **A:** $MPNO$ (four vertices on the **first circle**) is cyclic; $MQNO$ ($O$ is the **centre** of that circle, not on its rim) is **not** cyclic!
4. **Q:** Two chords $AB$ and $CD$ meet internally at $X$, while outside the circle tangent $PT$ meets secant $PEF$ at $P$. Write the two segment-product laws and explain what $PF$ stands for. *(Revisit Lesson 6 →)*
   **A:** Internally **$AX \cdot XB = CX \cdot XD$**; externally **$PT^2 = PE \cdot PF$**, where $PF = PE + EF$ is the **whole** secant from $P$ to the far circumference point $F$ (never just the inner chord $EF$).

#### 1. Wonder · The Story & Wonder Wall (9 min)
- **3D Story Scene (`#story-stage`, `story.js`, scene key: `story`), Set 1 then Set 2:**
  1. `shot: [[0, 2.8, 8.0], [0, 0.9, 0]]`, `who: "olatunji"` — spreading the full composite blueprint over the stage drafting table ($A, B, C, D$ around the rim, diameter $AC$ through peg $O$, tangent rail $AT$, given $\angle OAB = 30^\circ$ and $\angle ACD = 45^\circ$): "The City Structural Inspector arrives at noon. He needs five locked blueprint angles verified—with written geometric reasons—before signing off the Oke-Ado stage." `caption: "Oke-Ado Stage — Final Composite Blueprint Audit."`
  2. `who: "bola"` — staring at the crisscrossing lines and dropping his pencil: "Sir, there are triangles inside circles, a tangent on the corner, and a diameter across the middle! How do you even know which theorem to try first?"
  3. `who: "kemi"` — pulling out a three-colour highlighter set: "That's why Engr. Olatunji taught us **Mark, Match, Move**! Don't stare at the whole web—**Mark** equal radii and right angles first, **Match** one shape around the unknown angle, and **Move** one justified line at a time!"
  4. `who: "musa"` — pointing to a tricky auxiliary sheet beside the main plan: "And what about that twin-circle fountain annex where there aren't enough lines drawn yet?"
  5. `shot: [[0, 2.1, 6.2], [0, 1.1, 0]]` (Set 2: Studio), `who: "olatunji"` — launching the 2D Paper.js Theorem Solver: "If centre $O$ sits empty, join radii to $O$! Let's train your eyes to unlock any WAEC diagram in seconds."
- **Collapsible Text Transcript (`#story-text`):** Full dialogue fallback.
- **Wonder Wall (`#wonder`):**
  - **Prompt:** *When a crowded exam diagram mixes centre $O$, a diameter, a cyclic quad, and a tangent all at once—what single habit stops you from getting stuck or guessing the wrong theorem?*
  - **Seed Notes (4):**
    - *"Guess which number looks close to 60° or 90° and work backwards? — Bola"*
    - *"Mark all equal radii, equal tangents, and 90° corners first—half the triangles solve themselves! — Kemi"*
    - *"Look at the visual shape around the angle: arrowhead, bow-tie, 4-gon on the rim, or tangent-chord! — Tolu"*
    - *"If there's a centre O or two crossing circles with missing lines, draw radii to O! — Ayo"*

#### 2. Investigate · Sort Game & 2D Paper.js "Which-Theorem-Applies" Solver (25 min)
- **2A. Interactive Sort Game (`#sort`, pure DOM `sort-dnd.js`):**
  - **Title & Intro:** *Mark, Match, Move Diagnostic Drill:* sort each crowded-diagram clue into the right tactical category.
  - **Bins (3):** `shape-match` (*Visual Shape Trigger (Match)*), `aux-move` (*Auxiliary Line Move*), `waec-reason` (*Examiner-Accepted Reason vs Invalid*)
  - **Items (10):**
    1. *Centre $O$ + two points $A, B$ + rim point $C$ facing the same arc ("arrowhead")* → `shape-match` (Theorem 1: central $= 2\times$ rim)
    2. *Two vertices $C, D$ on the same side of chord $AB$ ("bow-tie")* → `shape-match` (Corollary 1: angles in same segment)
    3. *All four corners $P, Q, R, S$ sitting on the circle boundary* → `shape-match` (Theorem 2: opposite angles $= 180^\circ$)
    4. *A line touches the rim at $A$ and meets chord $AB$ heading to $\triangle ABC$* → `shape-match` (Theorem 3: angle in alternate segment)
    5. *Centre $O$ is shown with no lines joining it to two rim intersection points $M, N$* → `aux-move` (join radii $OM, ON$!)
    6. *Two circles intersect at $X, Y$ and centre $O$ of one lies on the other* → `aux-move` (join $OX, OY$ to link cyclic quad and central angle!)
    7. *A tangent meets chord $AB$ at $A$, and you need to prove $\angle TAB = \angle ACB$* → `aux-move` (draw diameter $AD$ from contact point!)
    8. *"$\angle ABC = 90^\circ$ (angle in a semicircle)"* → `waec-reason` (valid!)
    9. *"$\angle O = 2 \times \angle C$ (circle rule)"* → `waec-reason` (watch out: too vague—must state *angle at centre = 2 × angle at circumference*!)
    10. *"$\angle MKN = \angle MON$ because they face each other"* → `waec-reason` (invalid! Twin tangents satisfy $\angle MKN + \angle MON = 180^\circ$)
- **2B. Interactive 2D Paper.js Theorem Solver & Blueprint Rebuilder (`#practical`, scene key: `bench`, `circle-theorems-2d` kit, `solver` mode — Rule 5b):**
  - **Method Cards (4, `.method`):**
    1. **Choose a Composite Preset:** Load Preset 1 (*Oke-Ado Final Sign-Off*), then work through Presets 2–6 (*Centre + Cyclic Bow-Tie*, *Reflex Centre + Minor Tangent*, *Twin Tangents + Chord*, *Intersecting Circles ($O$ on Rim)*, *Diameter + Secants*).
    2. **Step 1 — MARK:** Click **Mark Equal Lengths & 90°** to automatically tick equal radii ($OA = OB = \dots$), equal tangents ($PA = PB$), and right angles ($\angle \text{semicircle} = 90^\circ$, $\angle \text{radius–tangent} = 90^\circ$).
    3. **Step 2 — MATCH:** Tap any unknown angle badge (`?`) on the diagram; the solver illuminates ONLY the active theorem sub-shape (arrowhead, bow-tie, cyclic 4-gon, $90^\circ$ corner, alternate-segment wedge, or twin-tangent kite) while dimming clutter lines!
    4. **Step 3 — MOVE:** Enter the degree value AND pick the exact bracketed WAEC reason from the reason dropdown to unlock the next chained angle until all unknowns turn green.
  - **2D Paper.js Stage Specification (`bench`):**
    - High-clarity interactive 2D Paper.js diagnostic solver with 6 exact coordinate-snapped composite diagrams (all values live from `derive()`), shape-isolator overlay layer (lights up active triangle/quad/wedge in gold while fading background chords to 20% opacity), **Mark Mode** toggle, **Auxiliary Line** hint toggle, and **Number + WAEC Reason** step validator.
    - **Controls:** Preset selector (`1. Oke-Ado Final Audit` · `2. Centre + Cyclic Bow-Tie` · `3. Reflex + Tangent` · `4. Twin Tangents + Parallel` · `5. Intersecting Circles` · `6. Diameter + Cyclic`), **Mark Equal Radii/Tangents** button, **Hint: Auxiliary Line** button, clickable unknown angle nodes, numerical input + WAEC reason picker, **Reset**.
    - **Live `derive()` readouts:** active preset, given facts, tapped unknown angle, active shape pattern name, unlocked chain steps count (`k / N`).
    - **Named parts for `StudyNarrator`:** `preset-picker`, `mark-btn`, `aux-btn`, `shape-overlay`, `reason-picker`, `audit-board`.
    - **Events:** emits `l7:bench` per solved angle step, `l7:bench-done` after completing Preset 1 (*Oke-Ado Audit*) plus at least two other presets.
  - **Interactive Audit Table (`#results-table`):**
    - Columns: Audit Step · Target Angle · Unlocked Value ($^\circ$) · Visual Pattern Matched · Valid WAEC Reason Stated.
  - **Expected Results (`#expected`, Oke-Ado Final Sign-Off Preset: $A=210^\circ, B=330^\circ, C=30^\circ, D=120^\circ$ in Paper.js $y$-down clockwise coordinates [identical internal angles in $y$-up], diameter $AC$, tangent $AT$, given $\angle OAB = 30^\circ$ and $\angle ACD = 45^\circ$):**
    1. $\angle AOB$: $OA = OB \implies \angle OBA = 30^\circ \implies 180^\circ - 60^\circ = \mathbf{120^\circ}$ (*base angles of isosceles $\triangle OAB$, angle sum of triangle*).
    2. $\angle ACB$ & $\angle ADB$: $\mathbf{60^\circ}$ (*angle at centre $= 2\times$ angle at circumference*; *angles in the same segment*).
    3. $\angle ABC$ & $\angle ADC$: $\mathbf{90^\circ}$ (*angle in a semicircle*, diameter $AC$).
    4. $\angle DAB$ & $\angle BCD$: in $\triangle ADC$, $\angle DAC = 90^\circ - 45^\circ = 45^\circ$, in $\triangle ABC$, $\angle CAB = 30^\circ$, so $\angle DAB = 45^\circ + 30^\circ = \mathbf{75^\circ}$, and $\angle BCD = 180^\circ - 75^\circ = \mathbf{105^\circ}$ (*opp. angles of cyclic quad $ABCD$*).
    5. $\angle TAB$: $\angle OAT = 90^\circ$ (*tangent $\perp$ radius*), so $\angle TAB = 90^\circ - 30^\circ = \mathbf{60^\circ}$ (checks with $\angle ACB = 60^\circ$ by *angle in alternate segment*!).
  - **Exam Paper Precautions (past tense) & Chief Examiner Pitfalls:**
    - *Precautions:* Equal radii and equal tangents were marked immediately before any calculation; every step was written on its own numbered line with a complete bracketed WAEC reason beside it; complex intersecting-circle figures had missing radii drawn to $O$ first.
    - *Common Errors (with consequence):* Freezing without auxiliary lines left whole Section B questions unattempted (`0` marks); writing bare numbers like `x = 60°` without a valid geometric reason forfeited method/reason marks; mistaking a centre-touching quadrilateral ($OXBY$) for a cyclic quad produced false $180^\circ$ equations.
  - **Analysis Questions (5 `.aq` with locked `.solution`):**
    1. In the Oke-Ado Final Audit, why does marking $OA = OB$ at the very start unlock $\angle AOB = 120^\circ$ without needing any extra angle?
    2. Name the two *independent* theorems that both prove $\angle TAB = 60^\circ$ on the Final Audit diagram.
    3. When two circles intersect at $M$ and $N$ and the centre $O$ of one lies on the other, why is joining $OM$ and $ON$ the single best first move?
    4. Explain why `"opposite angles add up to 180°"` is incomplete as a WAEC reason compared with `"opposite angles of a cyclic quadrilateral"`.
    5. Under JAMB CBT timing (~35 s per question), why should you skip drawing long proof words and go straight to **Mark → Match → Compute**?

#### 3. Make sense · Master Decision Map & 2D Paper.js Auxiliary-Line Clinic Zoom (15 min)
- **The "Mark, Match, Move" Master Checklist (`#concepts`, `.callout.big`):**
  1. **MARK (10 seconds):**
     - Centre $O$ given? Mark **equal radii** ($OA = OB = OC$) $\implies$ hidden isosceles triangles!
     - Line passes through $O$? Mark **diameter** $\implies$ $90^\circ$ semicircle corners!
     - Line kisses rim at $T$? Mark **$90^\circ$ radius $\perp$ tangent**; two tangents from $P$? Mark **$PA = PB$**!
     - Arrows on chords/tangents? Mark **parallel-line** alternate/corresponding/co-interior angles!
  2. **MATCH (Pick the shape around the unknown angle):**
     - Centre + rim facing same arc $\implies$ **Theorem 1** (remember reflex for minor arc!).
     - Bow-tie on same chord $\implies$ **Same segment**.
     - All 4 vertices on rim $\implies$ **Cyclic quad** ($180^\circ$ opposite; exterior $=$ interior opp.).
     - Tangent + chord meeting at contact $\implies$ **Alternate segment** (cross the chord!).
     - Crossing chords inside / secant outside $\implies$ **$AX \cdot XB = CX \cdot XD$** or **$PT^2 = PE \cdot PF$**.
  3. **MOVE (Chain one justified step per line):**
     - Write `Angle = value (WAEC reason)` on every line; never combine three theorems invisibly.
- **Comparison Table (`#props-table`):** *Shape Cue → Theorem → Exact WAEC Reason Wording → Classic Trap to Watch* (all 7 core theorems + chord symmetry + intersecting chords in one crisp reference table).
- **Interactive Diagnostic Explorer (`#pos-explorer`):** Tap 5 *"What's Missing?"* trigger cards (`No lines to centre O`, `Two intersecting circles`, `Diameter + tangent proof`, `Chord + parallel tangent`, `Reflex minor-arc vertex`) to see the exact dashed auxiliary line appear and hear the one-line rule.
- **2D Paper.js Auxiliary-Line & Proof-Rider Clinic Zoom (`#zoom`, scene key: `zoom`, `circle-theorems-2d` kit, `auxiliary-clinic` mode — Rule 5b):**
  - **Visual Specification:** Side-by-side "Unmarked Exam Diagram" vs "After Auxiliary Lines & Marks": toggling **Add Auxiliary Lines** smoothly draws dashed radii $OM, ON$ on intersecting circles (revealing cyclic $MPNO$ in green vs non-cyclic $MQNO$ in red), OR draws diameter $MD$ from a tangent contact point, OR draws common chord $XY$. A live reason-grader panel pairs each numerical step with valid vs sloppy WAEC reasons.
  - **Live `.counters`:** `Auxiliary lines added`, `Active triangles unlocked`, `Active cyclic quads`, `Steps verified`.

#### 4. Apply · Worked Examples, The Bridge & Quiz (20 min)
- **4A. Step-by-Step Worked Examples (`#examples` — 4 Original Multi-Theorem WAEC Riders):**
  1. **Worked Example 1 (`#ex1` · Centre + Same Segment + Cyclic Quad):** Points $K, L, M, N$ lie in order around a circle with centre $O$. Given $\angle KOL = 136^\circ$, $\angle LNM = 35^\circ$, and $\angle NKM = 39^\circ$, calculate with reasons: (a) $\angle KNL$, (b) $\angle KLM$, and (c) $\angle LMN$.
     1. Find $\angle KNL$ on arc $KL$ (*angle at centre = 2 × angle at circumference*): `n = 136° ÷ 2 = 68°`.
     2. Add $\angle KNL + \angle LNM$ to get whole corner $\angle KNM$: `k = 68° + 35° = 103°`.
     3. In cyclic quad $KLMN$ (*opp. angles of cyclic quad*): `l = 180° − 103° = 77°` (gives $\angle KLM$).
     4. Find $\angle MKL$ on chord $LM$ (*angles in the same segment*, equal to $\angle LNM$): `a = 35°`.
     5. Combine $\angle NKM + \angle MKL$ to get whole corner $\angle NKL$: `b = 39° + 35° = 74°`.
     6. Opposite angle $\angle LMN$ in cyclic quad $KLMN$ (*opp. angles of cyclic quad*): `m = 180° − 74° = 106°`.
     - `.answer-line`: `∠KNL = 68°`, `∠KLM = 77°`, `∠LMN = 106°`.
  2. **Worked Example 2 (`#ex2` · Reflex Central Angle + Isosceles Radii + Alternate Segment):** $O$ is the centre of circle $EFGH$ (points in order, with $H$ on the minor arc $EG$). Tangent $SGT'$ touches the circle at $G$ ($T'$ on the $H$-side). Given reflex $\angle EOG = 228^\circ$ and $\angle EGH = 36^\circ$, calculate with reasons: (a) $\angle EFG$, (b) $\angle OEG$, and (c) $\angle T'GH$ and $\angle GEH$.
     1. Find non-reflex $\angle EOG$ (*angles at a point*): `c = 360° − 228° = 132°`.
     2. Find $\angle EFG$ (*angle at centre = 2 × angle at circumference*): `f = 132° ÷ 2 = 66°`.
     3. In $\triangle OEG$, $OE = OG$ (radii), so $\angle OEG = \angle OGE$ (*base angles of isosceles triangle*): `e = (180° − 132°) ÷ 2 = 48° ÷ 2 = 24°`.
     4. Since $\angle OGT' = 90^\circ$ (*tangent $\perp$ radius*), find $\angle T'GE$: `g = 90° − 24° = 66°` (which also equals $\angle EFG = 66^\circ$ by *angle in alternate segment*).
     5. Subtract $\angle EGH = 36^\circ$ to find $\angle T'GH$: `h = 66° − 36° = 30°`.
     6. By *angle in alternate segment* on chord $GH$, $\angle GEH = \angle T'GH$: `x = 30°` (checks in $\triangle EHG$: $\angle EHG = 228^\circ \div 2 = 114^\circ$, and $114^\circ + 36^\circ + 30^\circ = 180^\circ$).
     - `.answer-line`: `∠EFG = 66°`, `∠OEG = 24°`, `∠T'GH = 30°`, `∠GEH = 30°`.
  3. **Worked Example 3 (`#ex3` · Twin Tangents + Alternate Segment + Triangle Sum):** Two tangents $PA$ and $PB$ from external point $P$ touch circle $ABC$ at $A$ and $B$, with $C$ on the major arc $AB$. Given $\angle APB = 48^\circ$ and $\angle BAC = 52^\circ$, calculate with reasons $\angle ACB$ and $\angle ABC$.
     1. Since $PA = PB$ (*tangents from an external point are equal*), $\triangle PAB$ is isosceles: `a = (180° − 48°) ÷ 2 = 132° ÷ 2 = 66°` (gives $\angle PAB = \angle PBA$).
     2. Since $C$ lies in the opposite segment to $\angle PAB$ across chord $AB$ (*angle in alternate segment*): `c = 66°` (gives $\angle ACB$).
     3. In $\triangle ABC$ (*angle sum of triangle*): `b = 180° − (66° + 52°) = 180° − 118° = 62°` (gives $\angle ABC$).
     - `.answer-line`: `∠ACB = 66°`, `∠ABC = 62°`.
  4. **Worked Example 4 (`#ex4` · Intersecting Circles with Auxiliary Radii — WAEC Rider Pattern):** Two circles intersect at $M$ and $N$. The centre $O$ of the second circle lies on the circumference of the first circle. Point $P$ sits on the major arc $MN$ of the first circle (through $O$) and point $Q$ sits on the major arc $MN$ of the circle with centre $O$. Given $\angle MPN = 64^\circ$, find $\angle MQN$ with reasons (and verify the general rule $\angle MPN + 2\angle MQN = 180^\circ$).
     1. **Auxiliary move:** Join $M$ and $N$ to $O$. Points $M, P, N, O$ all lie on the first circle (through $O$), so $MPNO$ is a **cyclic quadrilateral**.
     2. Find $\angle MON$ (*opp. angles of cyclic quad $MPNO$*): `m = 180° − 64° = 116°`.
     3. In the circle with centre $O$, $\angle MON$ is the central angle facing minor arc $MN$, while $Q$ lies on the major arc $MN$ (*angle at centre = 2 × angle at circumference*): `q = 116° ÷ 2 = 58°`.
     4. Check general link $\angle MPN + 2\angle MQN$: `s = 64° + 2 × 58° = 64° + 116° = 180°`.
     - `.answer-line`: `∠MQN = 58°` (general link: $\angle MPN + 2\angle MQN = 180^\circ$).
- **4B. The Bridge: Solving the Anchor Mystery (`#bridge`):**
  - On the Paper.js Theorem Solver, open **Preset 1: Oke-Ado Final Sign-Off** ($A=210^\circ, B=330^\circ, C=30^\circ, D=120^\circ$; diameter $AC$, tangent $AT$, given $\angle OAB = 30^\circ$ and $\angle ACD = 45^\circ$). Run **Mark** $\to$ **Match** $\to$ **Move** to unlock all five inspection checkpoints ($120^\circ$, $60^\circ$, $90^\circ$, $75^\circ$ & $105^\circ$, $60^\circ$) with every bracketed WAEC reason accepted.
  - Unlocks `.vt-verdict`: *City Inspector Audit Passed! Marking equal radii, matching diameter/cyclic/tangent patterns, and stating exact WAEC reasons turned a tangled composite stage plan into five rock-solid steps.*
  - `.callout.big#big-idea`: *Never guess on a crowded circle diagram—**Mark** equal lengths and $90^\circ$ corners, **Match** the theorem shape (adding radii if $O$ stands alone), and **Move** one reasoned line at a time.*
- **4C. 12-Question WAEC/NECO/JAMB Quiz (`#quiz`):**
  - Rendered from `03-questions.md` § Lesson 07 (`window.LESSON_QUIZ`).

#### 5. Reflect & Assignment (10 min + 40 min home)
- **5A. Self-Assessment Rubric (`#reflect`, 1–4):**
  1. I can run the **Mark, Match, Move** routine calmly on any crowded 4- or 5-theorem diagram.
  2. I recognise immediately when to add missing auxiliary lines (radii to $O$, common chord, diameter from tangent).
  3. I can quote clear, standard WAEC bracketed reasons beside every single line of working.
  4. I avoid all five Chief Examiner traps (forgetting reflex $O$, treating $O$-vertex quads as cyclic, wrong alternate segment, $PE\cdot EF$ error, missing $OA=OB$).
  5. I can switch between rigorous Paper 2 proofs and rapid JAMB UTME numerical calculations.
- **Exit Ticket (`.aq` · 2 marks, locked):** $A, B, C, D$ lie in order on a circle with centre $O$ and diameter $AC$. Tangent $AT$ meets the circle at $A$ (on the $B$-side of $AC$), and $\angle OAB = 35^\circ$. Find $\angle ACB$ and $\angle TAB$, giving reasons.
  - *Locked Solution:* $OA = OB \implies \angle OBA = 35^\circ \implies$ central $\angle AOB = 180^\circ - 70^\circ = 110^\circ$, so `c = 110° ÷ 2 = 55°` (*angle at centre = 2 × angle at circumference*, 1 mark); $\angle OAT = 90^\circ$ (*tangent $\perp$ radius*), so `t = 90° − 35° = 55°` (*or angle in alternate segment*, 1 mark).
- **Blank-Page Recall (`#recall-box`):** Mark (radii, tangents, $90^\circ$, parallel) · Match (arrowhead, bow-tie, cyclic 4-gon, $90^\circ$ semicircle, alt-segment wedge, twin-tangent kite, crossing chords) · Move (one reason per line) · 3 auxiliary triggers · 5 Chief Examiner traps.
- **5B. Home Assignment (`#assignment`):**
  - **Part A · Practical Home Investigation ("Blueprint Designer Challenge"):** Draw a composite circle ($r = 7\text{ cm}$) containing one diameter, one inscribed cyclic quadrilateral, and one tangent at a diameter endpoint. Assign *two* measured angles cleanly, compute every remaining angle using Mark–Match–Move with full WAEC reasons, and then verify your predictions with a protractor.
  - **Part B · Written Exam Questions (30 marks):** Full synoptic WAEC/NECO/JAMB Paper 2 clinic (`b1`–`b8`) from `03-questions.md` § Lesson 07 with locked solutions and examiner marking scheme.
- **Teacher Notes (`#teacher-notes`):**
  - *Timetable (80 min):* 0–5 Do Now · 5–14 Wonder · 14–45 Investigate (Sort + Which-Theorem-Applies Solver) · **45–50 Active Movement Break** (*"Theorem Freeze Charades":* teacher calls out a theorem name—"Arrowhead!", "Bow-tie!", "Alternate Segment!", "Twin-Tangent Kite!", "Non-Cyclic Trap!"—and groups of 4–5 students form the exact human geometry pose with straight arms in 5 seconds, freezing while one volunteer names the WAEC reason) · 50–65 Make Sense · 65–75 Apply & Bridge · 75–80 Reflect.
  - *Support / Stretch:* Support with the printed *Mark–Match–Move* laminated prompt card; Stretch with a multi-circle common-tangent proof rider.
  - *Transversal Competences:* **L1** (metacognitive problem decomposition), **L2** (precise logical communication in formal English), **L3** (verifying engineering sign-offs), **L4** (diagram–algebra–proof synthesis), **L5** (operating the 2D theorem solver), **L6** (surveying/inspection discipline), **L7** (durable architectural design).

---

## 6. Narrator Choreography Blueprint (`window.NARRATION`, Nigerian English `en-NG` ranked #1)
- **Welcome Hub (`welcome-narration.js`, ~12 steps):**
  - Hero title & Oke-Ado stage overview → 2D Paper.js Hero Lab (`centre` → `cyclic-tangent` → `solver` modes, with live `action` dragging $C$ across the arc and loading the composite blueprint) → Mystery Case File (Bola's 3 false hunches vs Kemi's blueprint proofs) → Journey cards (L1–L7) → Explorer tabs 1–4 (`#combo-canvas`, wait `combo` once) → 6 Calculation Archetypes → Formula strip → Myth flip cards (wait `myth` flip) → 5-Step Inquiry Method → Finale CTA (*"Begin Lesson 1"*).
- **Each Lesson (`lessons/lesson-01/narration.js` … `lesson-07/narration.js`, ~26–30 steps):**
  - Chapters: `Welcome`, `Do Now`, `The Story`, `Wonder Wall`, `Sort Game`, `2D Geometry Lab`, `Make Sense`, `Proof Zoom`, `Worked Examples`, `Solving the Mystery`, `Quiz & Reflection`.
  - Step sequence: Hero & Guiding Question → Do Now (wait `donow`) → 3D Story playback (`story:0`–`story:4/5`) → Wonder Wall (wait `note`) → Interactive Sort (`#sort`, wait `sort`) → 2D Paper.js Lab Bench (`bench.setMode`, demo `action` triggering live dragging/sweep/bisectors, spotlighting named 2D parts `{ scene: 'bench', part: '...' }`, wait `lX:bench-done`) → Investigation Table & Precautions → Make Sense definitions, formal proofs, `.eq` banners, and Position Explorer (`#pos-explorer`) → 2D Paper.js Proof Zoom (`zoom.setMode`, stepped proof actions + live `.counters`) → Worked Examples → Explainer Video card (embedded in **Lessons 02, 05, 07**) → The Bridge (wait `bridge`) → 12-Question Quiz (wait `quiz`) → Self-Rating & Assignment.
  - **Every `wait` pauses with `"Your turn!"`** and dynamic score reactions on quiz/sort completion.
  - **Voice & Pronunciation Notes (`en-NG`):** Speak `"angle A-O-B"` for $\angle AOB$, `"is perpendicular to"` for $\perp$, `"P-T squared equals P-E times P-F"` for $PT^2 = PE \cdot PF$, `"degrees"` for $^\circ$, stress **"subtends"** and **"concyclic"** clearly, and read bracketed WAEC reasons in full.

---

## 7. Explainer Video Plan
video_cap: 3

Scored with `.agents/skills/lesson-designer/references/video-criteria.md`; each score equals the sum of its `+N` / `−N` reasons. Six lessons reach $\ge 5$; `video_cap: 3` keeps the three highest-scoring lessons (**lesson-02**, **lesson-05**, **lesson-07**, all scoring **9**), dropping lessons **06** (8), **03** (5), and **04** (5).

| lesson | score | recommend | reasons | video would cover |
|---|---|---|---|---|
| lesson-01 | 2 | no | +3 multi-step calculations · +2 frequently examined · +2 misconception · −3 practical-led · −2 recall or revision | — mainly circle vocabulary and chord–centre Pythagoras, which the 2D Chord Lab already demonstrates interactively |
| lesson-02 | 9 | yes | +3 multi-step calculations · +2 frequently examined · +2 misconception · +1 staged process · +1 derivation | Theorem 1 stepped formal WAEC proof (ray COD, two isosceles radii triangles, 2x + 2y) across arrowhead, outside-O and minor-arc reflex cases, deriving same-segment and 90° semicircle corollaries, plus worked examples · kits: graph, board; KIT GAP: circle-theorems 2D video kit |
| lesson-03 | 5 | yes | +3 multi-step calculations · +2 frequently examined · +2 misconception · +1 derivation · −3 practical-led | cyclic quad two-arc proof, exterior angle link, and the PXOY centre-vertex trap — dropped by cap (bench already shows vertex dragging and red trap live) · kits: board; circle-theorems video kit gap |
| lesson-04 | 5 | yes | +3 multi-step calculations · +2 frequently examined · +2 misconception · +1 derivation · −3 practical-led | tangent ⊥ radius, RHS twin-tangent congruence proof, and kite symmetry — dropped by cap (Tangent–Kite bench already displays 90° squares and equal ticks live) · kits: board; circle-theorems video kit gap |
| lesson-05 | 9 | yes | +3 multi-step calculations · +2 frequently examined · +2 misconception · +1 staged process · +1 derivation | Alternate Segment Theorem sweep across the chord (undoing the same-side 116° vs 64° mistake), 3-step finger-across-chord routine for acute and obtuse cases, stepped diameter-semicircle proof, and twin-tangent parallel-chord worked examples · kits: board; KIT GAP: circle-theorems 2D video kit |
| lesson-06 | 8 | yes | +3 multi-step calculations · +2 frequently examined · +2 misconception · +1 derivation | similar-triangles proofs of AX·XB = CX·XD and PT² = PE·PF, contrasting whole secant PF against inner chord EF, plus quadratic chord-split worked examples — dropped by cap (lower score than lessons 02, 05, 07) · kits: board; circle-theorems video kit gap |
| lesson-07 | 9 | yes | +3 multi-step calculations · +2 frequently examined · +2 misconception · +1 staged process · +1 derivation | the 3-step Mark–Match–Move diagnostic routine on crowded 5-theorem WAEC diagrams, auxiliary-line triggers (joining radii to O on intersecting circles, deriving a + 2b = 180°), exact WAEC bracketed reason writing, and worked composite riders · kits: board; KIT GAP: circle-theorems 2D video kit |
