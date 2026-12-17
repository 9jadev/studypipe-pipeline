# 05 · Build Plan — `ss2-math-circle-theorems` (Circle Theorems · *The Oke-Ado Circular Stage Blueprint*)

Written by **unit-renderer** (step 5, Phase A) · 2026-11-28 · theme `exam-classic` · source of truth: approved `02-lesson.md` (7 lessons) + `03-questions.md` (04-review PASS, human approved).
Videos for **lesson-02, lesson-05, lesson-07** are planned separately in `06-videos/` (using a separate 2D SVG video kit `kits/video/circle-theorems` — NOT a step-6 lesson kit).
**CLAUDE.md Rule 5b:** Every planar geometry stage (Welcome Hub `#lab-canvas`, `#combo-canvas`, and all L01–L07 benches & zooms) MUST be **2D Paper.js** (`paper-core.min.js`), never Three.js. Only character story scenes (`story.js`) use 3D `StoryStage`.

---

## Already built (shared, owned by unit-renderer — never edit from a lesson)

| Path | What it is |
|---|---|
| `html/index.html` | Welcome Hub: hero + 2D Paper.js Hero Proving Board (`#lab-canvas`), 12-term marquee, Oke-Ado mystery case file (4 clues + `.case-note` + `.case-card`), 3 exam-weight stats, 7 journey cards (`lessons/lesson-01/index.html` … `lesson-07/index.html`), 4-tab 2D Paper.js explorer (`#combo-canvas`), 6 outcomes, 6 StudyMath calculation archetypes (`data-tex`), 8-pill formula strip, 3 myth-buster flip cards, 5-step inquiry loop, kit summary, finale CTA |
| `html/assets/css/` | shell `style.css`, `lesson.css`, `narrator.css`, `lesson-video.css`, `math.css` + `hub.css` (**hub only**, tokens only). `fonts.css` is a placeholder; `apply-theme.mjs` (Phase B) installs `exam-classic` fonts, `fonts.css`, and `theme.css` |
| `html/assets/js/paper-core.min.js` · `three.min.js` | Paper.js (`window.paper`, offline) · three.js r160 + OrbitControls (`window.THREE`, offline, for `StoryStage` only) |
| `html/assets/js/scene-kit.js`, `study-graph.js`, `story-scene.js`, `lesson-kit.js`, `narrator.js`, `sort-dnd.js`, `welcome.js`, `video-embed.js` | shell engines, unchanged |
| `html/assets/js/welcome-lab.js` | 2D Paper.js Hero Workbench (`window.StudyLab`) on `#lab-canvas`: modes `centre` (Oke-Ado 108°/54°, Minor Arc reflex 252°/126°, Diameter 90°, bow-tie D), `cyclic-tangent` (Cyclic Quad 76°/104° + Non-Cyclic Trap `PXOY` 62°+124°=186° + Alternate Segment 64° sweep), and `solver` (Oke-Ado Final Audit 5-angle preview). Live `derive()` from coordinates; `rect(part)` / `highlight(part)` for `StudyNarrator`; emits `lab:result` |
| `html/assets/js/welcome-explorer.js` | 2D Paper.js Explorer (`#combo-canvas`, `#combo-marker`, `#combo-read`): 4 tabs (`centre-rim`, `same-opp`, `tangent-sweep`, `chord-dist`) paired with live slider + jump links to L02, L03, L05, L01 |
| `html/assets/js/welcome-narration.js` | Hub tour (`window.NARRATION`), 9 chapters in Nigerian English (`en-NG`), 2 `"Your turn!"` waits (`hub-lab` on `lab:result`, `explorer-tab` on `hub:tab`) |
| `html/assets/js/retrieval-bank.js` | `window.RETRIEVAL_BANK.l01` … `l07`: exact 4 Do Now cards per lesson (`02-lesson.md` § 0), 2 spaced-retrieval MCQs per lesson (`l02`–`l07`, verbatim from earlier lessons in `03-questions.md` Part 1), blank-page recall checklist (`02-lesson.md` § 5) |
| `html/assets/js/circle-theorems-2d.js` · `circle-stage-props.js` | **Placeholders (comment only).** The director overwrites both once the kit-engineer ships them |

---

## Lessons (7 parallel lesson-builders)

| lesson | title | story set + characters | bench: kit-id (reuse/new) | zoom: kit-id (reuse/new) | graph | video | prev / next |
|---|---|---|---|---|---|---|---|
| `lesson-01` | Parts of a Circle, Subtended Angles & Chord–Centre Symmetry | Set 1 (Oke-Ado stage courtyard) → Set 2 (drafting studio) · `musa`, `bola`, `kemi`, `olatunji` · 5 beats (buried peg O, 16 m baffle, slanted vs 90°) | **`circle-theorems-2d` (new)** `mode: "parts-chords"` (vocabulary highlighter, chord AB + slanted vs perp OM, equal chords CD, recover buried O) | **`circle-theorems-2d` (new)** `mode: "chord-proof"` (4-step RHS congruence $\triangle OAM \equiv \triangle OBM$ + Buried Peg 2-bisector tab) | no | no | ← Hub (`../../index.html`) · → `../lesson-02/index.html` |
| `lesson-02` | Angle at the Centre, Angles in the Same Segment & Angle in a Semicircle | Set 1 → Set 2 · `musa`, `bola`, `kemi`, `olatunji` · 5 beats (108° speaker arc, Bola's side-seat hunch, apron & diameter) | **`circle-theorems-2d` (new)** `mode: "angle-centre"` (draggable A,B,C,D; presets O inside 108°/54°, O outside, Minor arc reflex 252°/126°, Bow-tie, Diameter 90°) | **`circle-theorems-2d` (new)** `mode: "theorem1-proof"` (4-frame ray COD proof: $x,y \to 2x,2y \to 2(x+y)$ + Inside/Outside/Reflex + corollaries) | no | **yes** (separate lane) | ← `../lesson-01/index.html` · → `../lesson-03/index.html` |
| `lesson-03` | Cyclic Quadrilaterals & Concyclic Points | Set 1 → Set 2 · `musa`, `kemi`, `bola`, `olatunji` · 5 beats (76°/104° canopy anchors, Bola's PXOY centre-peg frame) | **`circle-theorems-2d` (new)** `mode: "cyclic-quad"` (draggable P,Q,R,S; extend QR→T exterior angle; Diameter PQ; Non-Cyclic Trap PXOY 62°+124°=186° red flash) | **`circle-theorems-2d` (new)** `mode: "cyclic-proof"` (3-step $2\angle P + 2\angle R = 360^\circ$ proof + exterior cancel + Concyclic radial slider $d/r$) | no | no | ← `../lesson-02/index.html` · → `../lesson-04/index.html` |
| `lesson-04` | Tangents to a Circle — Radius Perpendicularity & Equal Tangents | Set 1 → Set 2 · `musa`, `bola`, `kemi`, `olatunji` · 5 beats (tower K at OK=26 m, twin 24 m ducts, pole G 52°) | **`circle-theorems-2d` (new)** `mode: "tangent-kite"` (draggable external K, auto tangent points M/N, 90° squares, equal ticks, presets OK=26 m & Pole G 52°, axis OK & chord MN toggles) | **`circle-theorems-2d` (new)** `mode: "tangent-proof"` (3-step RHS fold $\triangle OMK \equiv \triangle ONK$ + Isosceles $\triangle KMN$ toggle) | no | no | ← `../lesson-03/index.html` · → `../lesson-05/index.html` |
| `lesson-05` | The Alternate Segment Theorem & Tangent–Chord Riders | Set 1 → Set 2 · `musa`, `bola`, `kemi`, `olatunji` · 5 beats (64° safety tangent TMU + chord MP, Bola's 116° same-side error) | **`circle-theorems-2d` (new)** `mode: "alt-segment"` (M=270°, P=38° for 64°, draggable P/R/S, Acute Sweep ∠UMP→∠MRP, Obtuse Sweep ∠TMP→∠MSP, diameter helper MD) | **`circle-theorems-2d` (new)** `mode: "alt-proof"` (3-frame diameter MD proof: 90°−∠DMP twice + same segment + Twin Tangents + Parallel Chord toggle) | no | **yes** (separate lane) | ← `../lesson-04/index.html` · → `../lesson-06/index.html` |
| `lesson-06` | Intersecting Chords, Tangent–Secant & Arc–Chord Links (JAMB Focus) | Set 1 → Set 2 · `musa`, `bola`, `kemi`, `olatunji` · 5 beats (buried conduits 6·4 = 3·8, external duct PE=4, EF=5 → PT=6, Bola's addition & outer×inner errors) | **`circle-theorems-2d` (new)** `mode: "intersecting-chords"` (Internal Chords with live paired area rectangles AX·XB = CX·XD; External Tangent–Secant PT²=PE·PF + trap PE·EF overlay; Secant–Secant) | **`circle-theorems-2d` (new)** `mode: "chords-proof"` (AAA similarity pull-out $\triangle AXC \sim \triangle DXB$, $\triangle PTE \sim \triangle PFT$, and Arc–Chord $2r\sin(\theta/2)$ tab) | no | no | ← `../lesson-05/index.html` · → `../lesson-07/index.html` |
| `lesson-07` | The “Which-Theorem-Applies” Solver & Multi-Step Exam Clinic | Set 1 → Set 2 · `olatunji`, `bola`, `kemi`, `musa` · 5 beats (City Inspector's 5-angle composite audit, Mark-Match-Move, twin-circle annex) | **`circle-theorems-2d` (new)** `mode: "solver"` (6 composite WAEC presets incl. Oke-Ado Final Audit A=210°, B=330°, C=30°, D=120°; Mark Equal Radii/90°, Auxiliary Line hint, clickable unknown nodes + shape isolator + Number & WAEC Reason validator) | **`circle-theorems-2d` (new)** `mode: "auxiliary-clinic"` (before/after auxiliary lines: intersecting circles joining OM, ON showing cyclic MPNO vs non-cyclic MQNO; diameter from tangent; common chord + reason grader) | no | **yes** (separate lane) | ← `../lesson-06/index.html` · → Hub (`../../index.html`, “Back to Unit Overview”) |

---

## Kit audit (reuse vs new)

- **`kits/plane-geometry/` (`PlaneGeometryKit`, v1):** Evaluated `README.md` and `plane-geom-kit.js`. It only draws a basic 3-vertex triangle (`mode: "triangle" | "pythagoras"` with only one side square and an unimplemented `"circle"` stub), hardcodes literal hex colours (`#6366f1`, `#06b6d4`), and has no circular rim constraints, no `derive()` angle engine, no central/reflex/cyclic/tangent/chord/solver modes, and no `rect(part)` / `highlight(part)` narrator hooks. **Not sufficient for Circle Theorems** — build a dedicated, parametric **`circle-theorems-2d`** Paper.js kit instead.
- **`kits/math-solver` (StudyMath v3):** **Reuse** across Hub archetypes and all 7 lessons (worked examples, `.eq` banners, Do Now answers, quiz explanations, assignment solutions). Run via `node scripts/apply-math.mjs topics/ss2-math-circle-theorems` in Phase B.
- **`assets/js/sort-dnd.js`:** **Reuse** unchanged for all 7 lessons' Phase 2A interactive sort games.
- **`assets/js/story-scene.js` (`StoryStage`):** **Reuse** for all 7 lessons' 3D character stories, dressed by the new **`circle-stage-props`** story kit.
- **Graphs:** No `study-graph` needed in L01–L07 (Mathematics unit; all interactive plots/area boxes live inside `circle-theorems-2d` Paper.js canvases).
- **Video kit (`kits/video/circle-theorems`):** Built separately in the video lane for L02, L05, L07 — **not** a step-6 kit-engineer deliverable.

---

## New kits (kit-engineer, step 6)

### 1. `circle-theorems-2d` · `window.CircleTheorems2D` · `kits/circle-theorems-2d/circle-theorems-2d.js` → `html/assets/js/circle-theorems-2d.js` · **new, 2D Paper.js (Rule 5b)**
- **Purpose:** Parametric 2D Paper.js circle-geometry engine powering all 7 lesson benches (`#bench-canvas`) and all 7 lesson proof zooms (`#zoom-canvas`), plus optional Hub upgrade.
- **Non-negotiable engineering rules:**
  - Classic script (offline, `window.paper` via `paper-core.min.js`), each instance creates its **own `new paper.PaperScope()`** so multiple canvases on one page (`bench` + `zoom`) never collide.
  - **Coordinate-driven `derive()`:** every displayed degree and length is computed directly from draggable point coordinates (never hard-coded text), with whole-degree rounding and exact preset coordinate snapping matching `02-lesson.md` Anchor Blueprint numbers.
  - **Theme tokens at draw time:** read `--ink-950`, `--fg`, `--muted`, `--amber`, `--teal`, `--crimson`, `--sky`, `--violet`, `--ok`, `--font-mono` from `getComputedStyle(document.documentElement)`. Zero literal colours in CSS; canvas strokes/fills read tokens.
  - **Touch-friendly phone UX:** 360 px width, `touch-action: none` on draggable canvases, generous ≥ 24 px hit radius on draggable pins, crisp short labels (no overlapping text at 360 px).
  - **Coordinate note (`02-lesson.md`):** Standardise polar coordinates (`0°` right, `90°` top, `180°` left, `270°` bottom) so Lesson 05 (`M = 270°, P = 38° → ∠UMP = 64°`) and Lesson 07 (`A = 210°, B = 330°, C = 30°, D = 120° → diameter AC, ∠AOB = 120°, ∠ACB = 60°, ∠DAB = 75°, ∠BCD = 105°, ∠TAB = 60°`) both produce exact whole-degree angles.
- **14 Modes (`opts.mode`):**
  - **Benches (7):** `parts-chords` (L01) · `angle-centre` (L02) · `cyclic-quad` (L03) · `tangent-kite` (L04) · `alt-segment` (L05) · `intersecting-chords` (L06) · `solver` (L07).
  - **Proof Zooms (7):** `chord-proof` (L01) · `theorem1-proof` (L02) · `cyclic-proof` (L03) · `tangent-proof` (L04) · `alt-proof` (L05) · `chords-proof` (L06) · `auxiliary-clinic` (L07).
- **Parametric API:**
  ```js
  var k = window.CircleTheorems2D.create({
    canvas: HTMLCanvasElement,   // or container element
    mode: "angle-centre",        // one of the 14 modes above
    preset: "oke-ado",           // optional mode-specific preset
    r_m: 10,                     // stage scale radius (default 10 m)
    onChange: function (reading) {} // fires on drag / state change
  });
  k.setMode(mode, opts);
  k.setState(patch);             // e.g. { preset, step, showD, trapO, extendQR, subMode, auxLines, marked, target }
  k.action(name, payload);       // e.g. "sweepAcute", "sweepObtuse", "constructBisectors", "nextStep", "markAll", "checkStep", "reset"
  k.reading();                   // returns live derive() object: angles, lengths, ratios, counters, activePattern, valid
  k.highlight(partId);           // pulses/highlights named part (matching 02-lesson.md part names)
  k.rect(partId);                // returns viewport DOMRect for StudyNarrator spotlighting
  k.resize();
  k.destroy();
  ```
- **Demo page:** `kits/circle-theorems-2d/demo.html` running offline with `kits/_vendor/paper-core.min.js`, mode switcher across all 14 modes, live `reading()` dump, and automated PASS/FAIL assertion against every Oke-Ado Anchor Blueprint value.

### 2. `circle-stage-props` · `window.CircleStageProps` · `kits/circle-stage-props/circle-stage-props.js` → `html/assets/js/circle-stage-props.js` · **new, 3D StoryStage props**
- **Purpose:** Dresses `StoryStage` Set 1 (*Oke-Ado Youth Centre circular concrete stage courtyard*: $r = 10\text{ m}$ concrete apron ring, brass centre peg $O$, timber baffle plank, canopy anchor poles, external floodlight tower $K$, safety rail tangent, painted floor conduit lines, drafting easel) and Set 2 (*School Geometry & Technical Drawing Studio*: drafting table, blueprint pinboard, set-squares/compass prop, chalkboard) for all 7 lessons' `story.js` character scenes.
- **Cast mapping (`StoryStage`):**
  - `musa` (Uncle Musa, site foreman — hard hat/reflective vest or workshop shirt)
  - `bola` (Bola, SS2 apprentice — school/workshop outfit, clipboard)
  - `kemi` (Kemi, SS2 technical-drawing student — school uniform, holding set-square/highlighter)
  - `olatunji` (Engr. Olatunji, site surveyor/teacher — collared shirt/field jacket, measuring tape)
- **API:** `CircleStageProps.dressCourtyard(api, opts)`, `CircleStageProps.dressStudio(api, opts)`, `CircleStageProps.cast(api, opts)` returning `{ props, spots, shots, setBeat(lessonNum, beatIdx) }`. Guarded in every `story.js` (`if (window.CircleStageProps)`) so stories never throw before the kit ships. Keep ≤ 65k triangles per set (auto low-poly on phones).
- **Demo page:** `kits/circle-stage-props/demo.html` showing both sets and all 4 cast members.

---

## Shared conventions (every lesson-builder must follow)

1. **Files per lesson (`html/lessons/lesson-0X/`):** `index.html`, `data.js`, `story.js`, `bench.js`, `zoom.js`, `lesson.js`, `narration.js`. (No `graph.js` needed; `math.js` is generated in Phase B by `apply-math.mjs`; `video.html` for L02/L05/L07 is added later by `apply-video.mjs`.) Never edit `html/index.html` or `html/assets/**`.
2. **Script order in `lessons/lesson-0X/index.html`:**
   `../../assets/js/three.min.js` → `../../assets/js/paper-core.min.js` → `../../assets/js/scene-kit.js` → `../../assets/js/circle-stage-props.js` → `../../assets/js/circle-theorems-2d.js` → `../../assets/js/retrieval-bank.js` → `data.js` → `../../assets/js/lesson-kit.js` → `../../assets/js/sort-dnd.js` → `../../assets/js/story-scene.js` → `story.js` → `bench.js` → `zoom.js` → `lesson.js` → `narration.js` → `../../assets/js/narrator.js`.
   Do **not** include `katex.min.js`, `math.js`, `study-math.js`, or `video-embed.js` (`apply-math` and `apply-video` inject them).
3. **CSS links in `lessons/lesson-0X/index.html`:**
   `../../assets/css/fonts.css`, `../../assets/css/style.css`, `../../assets/css/lesson.css`, `../../assets/css/narrator.css`, `../../assets/css/math.css`. Do **not** link `hub.css` or `theme.css` (`apply-theme.mjs` links `theme.css` last in Phase B). Use theme tokens only (`var(--paper-card)`, `var(--amber)`, `var(--font-mono)`).
4. **Body & Do Now:** `<body class="lesson-page" data-lesson="l0X">` (`l01` … `l07`). Do Now cards and the 2 review MCQs (L02–L07) come automatically from `window.RETRIEVAL_BANK.l0X` via `LessonKit.boot()` — never duplicate them in HTML.
5. **Fixed DOM section IDs (must match `retrieval-bank.js` Revisit links & QA):**
   - `#donow` (`#donow-list`)
   - `#story` (`#story-stage`, `#story-canvas`, `#story-text`)
   - `#wonder`
   - `#sort`
   - `#practical` (`#method-cards` `#m1`–`#m4`, `#bench-stage`, `#bench-canvas`, `#bench-readout`, `#results-table`, `#expected`)
   - `#concepts` (`#props-table`, `#pos-explorer`)
   - `#zoom` (`#zoom-stage`, `#zoom-canvas`)
   - `#examples` (`#ex1`–`#ex4`, `ol.steps-sol`)
   - `#bridge` (`#big-idea`, `.vt-verdict`)
   - `#quiz` (`#quiz-list`)
   - `#reflect` (`#rate-list`, `#recall-box`)
   - `#assignment` (Part A home investigation + Part B 30-mark locked questions `b1`–`b8`)
   - `#teacher-notes`
6. **CustomEvent names (`lesson.js`, `bench.js`, `zoom.js`, `narration.js`):**
   - `lN:bench` (per recorded trial/preset/step) and `lN:bench-done` (completion milestone) — emitted by `bench.js`, never by `CircleTheorems2D`.
   - `lN:zoom` (`{ mode, step }`) — emitted by `zoom.js`.
   - `lN:sort`, `lN:pin`, `lN:bridge` — emitted by `lesson.js`.
7. **Story & SceneKit contract:** `story.js` exposes `window.StudyScenes.story` and passes `autoFit: false, zoomUi: false, portraitPitch: 0` to `SceneKit.createStage`. `bench.js` exposes `window.StudyScenes.bench` (`rect(part)`, `highlight(part)`) and `zoom.js` exposes `window.StudyScenes.zoom`, both wrapping `window.CircleTheorems2D` with a safe non-throwing fallback if the kit is not yet copied in.
8. **Reserved CSS class names (prevent phone stretch):** Never reuse `.lab`, `.stage`, `.hud`, `.hero`, `.tbl`, `.seg`, `.chips` for small custom elements; prefix lesson-specific classes (e.g. `.ct-bar`, `.ct-chip`, `.ct-pill`). Keep every control bar under 260 px and everything below `#bench-canvas` compact (< 600 px at 360 px width).
9. **Explainer video readiness (L02, L05, L07 — and all lessons for consistency):** Keep `<span class="phase">Phase 3 · Make sense</span>` and an `<h2>` directly inside `#concepts` so `scripts/apply-video.mjs` embeds `video.html` cleanly at the start of Make Sense. Never modify `StudyNarrator.pause()`.
10. **StudyMath v3 rules (`.agents/skills/math-solver/SKILL.md`):** Write every calculation as one plain chain inside `<code>` (worked examples, solutions, exit tickets) or a plain sentence (quiz explanations, Do Now answers): formula → substitution → evaluation → boxed answer with unit (`d = √(10² − 8²) = √(100 − 64) = √36 = 6 m`). Every `=` must be numerically true; at most 3 operations per step; no prose words between `=` signs; use `×`, `÷`, `°`, `²`, `√(...)`; put `data-nomath` on non-math code snippets.
11. **Navigation:** Top nav links `← Unit Overview` (`../../index.html`) + sibling switcher `L1`–`L7`; footer prev/next matches the Lessons table above.
