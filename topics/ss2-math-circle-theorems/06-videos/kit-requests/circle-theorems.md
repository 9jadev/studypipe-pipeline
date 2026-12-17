# Kit request: circle-theorems

**Status:** REQUESTED (`ss2-math-circle-theorems`: shared 2D circle-geometry video kit for Lessons 02, 05, and 07)

> Shared 2D SVG kit (`420×420` viewBox, pure `draw(t, P)` function of time, all labels via `tx()` with length ≤ 18 characters and design size ≥ 12). Coordinate convention: standard $y$-up polar angles (`x = cx + R cos φ`, `y = cy - R sin φ` in SVG space), with all angles and lengths computed dynamically from point positions — never hard-coded.
> *(Note for L02 & L07 directors: append your own `## Needs from lesson 02` / `## Needs from lesson 07` sections below rather than overwriting.)*

---

## Needs from lesson 05

**Needed for:** `lesson-05` video (The Alternate Segment Theorem & Tangent–Chord Riders), Chapters 1–7.

### Must show (3 scenes)

1. **`scene: 'alt-segment'` (Chapters 1, 2, 3, 4, 7 — Alternate Segment Sweep, Same-Side Trap, Formal Diameter Proof, Your Turn):**
   - Circle with subtle centre dot `O` (when `showO: 1`) and horizontal tangent line `TMU` touching the bottom of the circle at `M` (`270°` in polar coordinates; `T` on the left, `U` on the right).
   - Chord `MP` to rim point `P` at polar angle `pDeg` (default `38°`, giving `∠UMP = 64°`). Supports arbitrary `pDeg` (e.g. `38°` → `64°`, `6°` → `48°`, `320°` → `25°`, `300°` → `15°`, `166°` → left-side acute `∠XAB = 52°`).
   - Opposite-segment rim point `R` (`rDeg`, default `174°`, `showR: 0/1`) forming chords `MR`, `PR` and interior angle arc `∠MRP`.
   - Same-side minor-arc rim point `S` (`sDeg`, default `334°`, `showS: 0/1`) forming chords `MS`, `PS` and interior angle arc `∠MSP`.
   - Optional two-tone segment shading (`shadeSeg: 0/1`) splitting the circle cleanly across chord `MP` so the boundary between opposite and same-side segments is unmistakable.
   - Tangent–chord angle wedges (`showTangentWedge: 'none' | 'acute' | 'obtuse' | 'both'`): highlights acute `∠UMP` (or `∠XAB` when `pDeg` is on the left) in the `tan` role colour (`gold`), and/or obtuse `∠TMP` in the `same` role colour (`red`).
   - **Animated wedge sweep (`sweep: 'none' | 'acute' | 'obtuse'`):** Using `P.u` (the 1.4 s state-transition progress when entering `'acute'` or `'obtuse'`), a translucent copy of the tangent–chord wedge lifts off corner `M`, arcs smoothly *across* chord `MP`, and lands onto `∠MRP` (for `'acute'`) or `∠MSP` (for `'obtuse'`), resting cleanly on the target angle for `u = 1`.
   - **Misconception & trap overlays:**
     - `bolaTrap: 0/1` — shows a red crossed-out `64°? ✗` badge on same-side corner `S` to illustrate Bola's same-side mistake.
     - `secantTrap: 0/1` — tilts line `TMU` slightly (`~10°`) so it cuts *through* the circle at `M` and a second rim point `V`, marking `∠OMV ≠ 90°` in red to show why the theorem fails for a secant.
   - **Stepped formal proof overlay (`proofStep: 0..4`, `symbolMode: 0/1`):**
     - `proofStep: 1`: draws dashed vertical diameter `MD` (`M = 270°` through `O` to `D = 90°`) and chord `DP`.
     - `proofStep: 2`: adds right-angle square at `∠UMD = 90°`, marks `∠DMP = x` (`aux` green) and `∠UMP = 90° − x` (`tan` gold) when `symbolMode: 1`.
     - `proofStep: 3`: adds right-angle square at semicircle `∠MPD = 90°`, marks `∠MDP = 90° − x` (`tan` gold) inside `△MPD`.
     - `proofStep: 4`: highlights chord `MP` and arc `D–R`, copies/slides the `90° − x` wedge along the major arc from `∠MDP` onto `∠MRP` (`alt` sky), proving `∠UMP = ∠MRP`.
   - **Vertex-label preset (`vertexMap: 'TMUPRS' | 'XAYBC'`):**
     - `'TMUPRS'` (default): `T, M, U, P, R, S, D, O`
     - `'XAYBC'` (for Chapter 7 Your Turn, where `M`→`A`, `T`→`X`, `U`→`Y`, `P`→`B`, `R`→`C`).
   - **Angle readouts (`showAngles: 'none' | 'given' | 'all'`):** displays computed whole-degree labels (or symbolic `x`, `90° − x` when `symbolMode: 1`) positioned neatly beside each visible arc without overlapping chords.

2. **`scene: 'twin-tangent-parallel'` (Chapter 5 — Worked Example 2: Twin Tangents + Parallel Chord Proof Rider):**
   - Circle with external point `P` on the bottom-left and two tangents `PA` and `PB` (`B` at `270°`, `PB` horizontal along the bottom, `A` at `270° − (180° − apbDeg)` so `PA = PB` and `∠APB = apbDeg`, default `56°`).
   - Chord `AB`, plus horizontal chord `AC` drawn parallel to tangent `PB` (`C = 180° − A`, so `AC ∥ PB` exactly), and chord `BC` closing `△ABC`.
   - Progressive visual cues:
     - `equalTangents: 0/1`: double tick marks on `PA = PB`.
     - `parallelArrows: 0/1`: matching chevron arrows on `AC` and `PB`.
     - `step: 0..4`:
       - `0`: given `∠APB = 56°`
       - `1`: highlights isosceles `△PAB` and base angles `∠PBA = ∠PAB = 62°` (`tan` gold)
       - `2`: highlights Z-transversal `PB–BA–AC` showing `∠BAC = 62°` (`aux` green)
       - `3`: sweeps/highlights alternate-segment wedge `∠PBA → ∠ACB = 62°` (`alt` sky) across chord `AB`
       - `4`: marks equal sides `BA = BC` ticks and shows third angle `∠ABC = 56°`.

3. **`scene: 'centre-tangent'` (Chapter 6 — Worked Example 3: Centre + Isosceles Radii + Alternate Segment):**
   - Circle with marked centre `O`, horizontal bottom tangent `SRT` touching at `R = 270°` (`S` left, `T` right), chord `PR` (`P` computed from `oprDeg`, default `23°` → central `∠POR = 134°` → `P = 44°`), and point `Q` on the opposite major arc (`160°`).
   - Progressive steps (`step: 0..4`):
     - `0`: given `∠OPR = 23°` with radii `OP`, `OR` and tangent `SRT`.
     - `1`: equal-radii tick marks on `OP = OR`, showing `∠ORP = 23°` (`aux` green).
     - `2`: right-angle square `∠ORT = 90°`, lighting `∠TRP = 67°` (`tan` gold).
     - `3`: alternate-segment sweep across chord `PR` onto `∠PQR = 67°` (`alt` sky).
     - `4`: highlights central angle `∠POR = 134°` (`aux` green) to confirm `134° ÷ 2 = 67°`.

### States it needs (Lesson 05)

| State | Scene(s) | Values / Meaning |
|---|---|---|
| `scene` | all | `'alt-segment' \| 'twin-tangent-parallel' \| 'centre-tangent'` |
| `pDeg`, `rDeg`, `sDeg` | `alt-segment` | numeric polar degrees (`0..360`), defaults `38, 174, 334`; animate smoothly via `mixN` |
| `showR`, `showS`, `showO` | `alt-segment` | `0 \| 1` |
| `shadeSeg` | `alt-segment` | `0 \| 1` two-tone shading across chord `MP` |
| `showTangentWedge` | `alt-segment` | `'none' \| 'acute' \| 'obtuse' \| 'both'` |
| `sweep` | `alt-segment` | `'none' \| 'acute' \| 'obtuse'` |
| `bolaTrap`, `secantTrap` | `alt-segment` | `0 \| 1` |
| `proofStep` | `alt-segment` | `0 \| 1 \| 2 \| 3 \| 4` |
| `symbolMode` | `alt-segment` | `0 \| 1` (displays `x` and `90° − x` instead of numeric degrees during formal proof) |
| `vertexMap` | `alt-segment` | `'TMUPRS' \| 'XAYBC'` |
| `showAngles` | all | `'none' \| 'given' \| 'all'` |
| `apbDeg` | `twin-tangent-parallel` | numeric degrees (default `56`) |
| `equalTangents`, `parallelArrows` | `twin-tangent-parallel` | `0 \| 1` |
| `oprDeg` | `centre-tangent` | numeric degrees (default `23`) |
| `step` | `twin-tangent-parallel`, `centre-tangent` | `0 \| 1 \| 2 \| 3 \| 4` |
| `labels` | all | `0 \| 1` (default `1`) |
| `focus` | all | `null` or region/ring id matching close-ups below |

### Close-ups (`focus` regions in 420×420 SVG space)

- `angleUMP`: lower-right tangent–chord corner around `M` and `MU` (e.g. `[145, 215, 220, 175]`)
- `angleTMP`: lower-left obtuse tangent–chord corner around `M` and `MT` (e.g. `[55, 215, 220, 175]`)
- `angleMRP`: opposite major-arc corner around `R` (e.g. `[40, 35, 210, 195]`)
- `angleMSP`: same-side minor-arc corner around `S` (e.g. `[185, 165, 205, 195]`)
- `angleUMD`: right-angle corner between tangent `MU` and diameter `MD` (e.g. `[155, 215, 200, 175]`)
- `angleMPD`: semicircle vertex `P` with right-angle square `∠MPD` (e.g. `[210, 65, 175, 175]`)
- `angleMDP`: top diameter vertex `D` with `∠MDP` (e.g. `[120, 20, 190, 170]`)
- `triPAB`: external point `P` and isosceles tangent triangle `PAB` (e.g. `[30, 85, 275, 260]`)
- `zAngle`: Z-shape along `PB–BA–AC` (e.g. `[90, 85, 295, 240]`)
- `angleACB`: vertex `C` in `△ABC` (e.g. `[200, 65, 195, 195]`)
- `radii`: centre `O` and equal radii `OP, OR` (e.g. `[115, 95, 220, 235]`)
- `angleORT`: right angle between radius `OR` and tangent `RT` (e.g. `[155, 215, 210, 175]`)
- `anglePQR`: major-arc vertex `Q` in `centre-tangent` (e.g. `[45, 55, 205, 195]`)

### Accuracy

- All angles computed from exact coordinates, rounded cleanly to integers at whole-degree presets:
  - Oke-Ado defaults (`M = 270°`, `P = 38°`, `R = 174°`, `S = 334°`): `∠UMP = 64°`, `∠MRP = 64°`, `∠MSP = 116°`, `∠TMP = 116°`, `∠MPR = 48°`, `∠RMP = 68°`.
  - Extreme tilt (`pDeg = 300°`): `∠UMP = 15°`, `∠MRP = 15°`, `∠MSP = 165°`.
  - Your Turn (`vertexMap = 'XAYBC'`, `pDeg = 166°`, `rDeg = 52°`): `∠XAB = 52°`, `∠ACB = 52°`, `∠ABC = 71°`, `∠BAC = 57°`.
  - Twin Tangents (`apbDeg = 56°`): `∠PBA = ∠PAB = 62°`, `∠BAC = 62°`, `∠ACB = 62°`, `∠ABC = 56°`, and `AC` is strictly horizontal parallel to `PB`.
  - Centre + Tangent (`oprDeg = 23°`): `∠ORP = 23°`, `∠TRP = 67°`, `∠PQR = 67°`, `∠POR = 134°`.
- In `secantTrap: 1`, the grazing line visibly slices the circle at two distinct points (`M` and `V`) and `∠OMV` is clearly marked `≠ 90°`.

### Look like

- Same dark card aesthetic, soft walls, and crisp contrast as `kits/video/reference-circle` and `kits/video/circuit-network`.
- Read colour roles dynamically via `COLOR('tan')`, `COLOR('alt')`, `COLOR('same')`, `COLOR('aux')` with fallbacks (`gold`, `sky`, `red`, `green`) so arcs and badges match the board's LaTeX colour coding.
- All labels via `tx()`, ≤ 18 characters, size ≥ 12, positioned outside angle wedges/chords so they never collide with lines or moving sweep arcs on a 270 px phone panel.

---

## Needs from lesson 02

**Needed for:** `lesson-02` video (Angle at the Centre, Angles in the Same Segment & Angle in a Semicircle), Chapters 1–10.

### Must show (3 additional scenes)

1. **`scene: 'centre'` (Chapters 1, 4, 5, 6, 7, 9, 10 — Live Central / Same-Segment / Semicircle Stage & Riders):**
   - Circle centred at `O` (`cx = 210, cy = 210, R = 136`) with draggable/animated polar points `A` (`aDeg`), `B` (`bDeg`), `C` (`cDeg`, `showC: 0/1`), and optional `D` (`dDeg`, `showD: 0/1`), using `mixN` so changing `cDeg` smoothly slides point `C` around the circumference over 1.4 s.
   - `ptSet`: `'OABCD' | 'OABCE' | 'OPQR' | 'OMNK' | 'OPQRS'` selects the vertex lettering (`O, A, B, C, D` · `O, A, B, C, E` · `O, P, Q, R` · `O, M, N, K` · `O, P, Q, R, S`).
   - Line controls: `showO` (`0/1`), `radii` (`0/1`: radii `OA`, `OB`), `ticks` (`0/1`: equal-length tick marks on `OA = OB`), `chordAB` (`0/1`), `diameter` (`0/1`: highlights `AB` passing through `O`), `chordsC` (`0/1`, default `1`: `CA`, `CB`), `chordsD` (`0/1`: `DA`, `DB`), `arcMark` (`'none' | 'minor' | 'major'`: highlights shared arc `AB` so students see both angles stand on the same arc).
   - Angle wedges & markers (computed dynamically from `aDeg, bDeg, cDeg, dDeg`, rounded cleanly to integers):
     - `angleO` (`0/1`): central angle wedge at `O` (`centre` gold).
     - `reflex` (`0/1`): `0` = minor central wedge between `OA` and `OB`; `1` = **reflex** major central wedge (`360° − minor`) wrapping around the outside of `O`.
     - `angleC` (`0/1`): circumference angle wedge at `C` (`rim` sky).
     - `angleD` (`0/1`): circumference angle wedge at `D` (`rim` sky, or `x` green when opposite/distinct from `C`).
     - `rightC` (`0/1`), `rightD` (`0/1`): crisp `90°` right-angle square at `C` / `D` (`semi` orange; suppresses curved wedge at that vertex).
     - `baseAngles` (`0/1`): equal base-angle wedges inside isosceles `△OAB` (`x` green); with `showAngles: 'given'` displays only the first given base angle (`∠OMN` / `∠OPQ`), with `showAngles: 'all'` shows both equal base angles.
     - `triAngles` (`0/1`): displays computed corner angles in `△ABC` and `△ABD`; with `showAngles: 'given'` shows only `∠CAB` and `∠ABD` (`37°`, `58°`), with `showAngles: 'all'` reveals deduced `∠CBA` and `∠BAD` (`53°`, `32°`).
     - `bolaClaim` (`0/1`): red crossed-out `'35° ? ✗'` badge near side seat `C` (`trap` red) to show Bola's shrinking-view misconception.
     - `stageTag` (`0/1`): subtle `'Oke-Ado Stage r=10m'` header badge.
     - `readout` (`0/1`): compact top-left pill displaying exact computed values (`∠AOB = ...°`, `∠ACB = ...°`, and `∠ADB` if `angleD: 1`).

2. **`scene: 'proof1'` (Chapters 2 & 3 — Stepped WAEC Formal Proof of Theorem 1 via Ray `COD`):**
   - Draws circle (`cx = 210, cy = 210, R = 136`), centre `O`, points `A = 216°`, `B = 324°`, and `C` determined by `caseMode`:
     - `'inside'`: `C = 118°` (asymmetric arrowhead, opposite `D = 298°`: `x = 41°, y = 13°, 2x = 82°, 2y = 26°, ∠AOB = 108°, ∠ACB = 54°`)
     - `'outside'`: `C = 20°` (`O` outside `△ACB`, opposite `D = 200°`: `x = 8°, y = 62°, 2x = 16°, 2y = 124°, ∠AOB = 108°, ∠ACB = 54°`)
     - `'reflex'`: `C = 256°` (`C` on minor arc, opposite `D = 76°`: `x = 70°, y = 56°, 2x = 140°, 2y = 112°, reflex ∠AOB = 252°, ∠ACB = 126°`)
   - Stepped animation (`step: 0..4`):
     - `0`: setup (`O, A, B, C`, chords `CA, CB`, radii `OA, OB`, target wedges `∠AOB` and `∠ACB`).
     - `1`: construction — draws dashed diameter ray `COD` from `C` straight through `O` to `D` on the opposite rim.
     - `2`: shades `△OAC` (`x` green), marks equal ticks `OA = OC`, shows base angles `∠OCA = ∠OAC` (`x` or numeric degree), and extends exterior wedge `∠AOD` (`2x` or numeric degree) at `O`.
     - `3`: shades `△OBC` (`y` purple), marks equal ticks `OB = OC`, shows base angles `∠OCB = ∠OBC` (`y` or numeric degree), and extends exterior wedge `∠BOD` (`2y` or numeric degree) at `O`.
     - `4`: combines central wedges at `O` (`centre` gold): shows `2x + 2y = 2(x + y)` (`inside` / `reflex`) or overlap difference `2y − 2x = 2(y − x)` (`outside`).
   - `symbolMode` (`0 | 1`): `1` shows algebraic labels (`x`, `2x`, `y`, `2y`); `0` shows exact numeric degrees (`8°`, `16°`, `62°`, `124°`, `108°`, `54°`).

3. **`scene: 'bowtie'` (Chapter 8 — Worked Example 3: Intersecting Chords Bow-Tie):**
   - Circle with four clockwise rim points `P = 217°`, `Q = 143°`, `R = 75°`, `S = 1°`, chords `PQ`, `RS`, and crossing diagonals `PR`, `QS` intersecting internally at `X` (without centre `O`).
   - Progressive reveal (`step: 0..4`):
     - `0`: givens `∠QPR = 34°` (`x` green) and exterior `∠PXS = 106°` (`centre` gold).
     - `1`: highlights arc `QR` and reveals equal same-segment wedge `∠QSR = 34°` (`x` green).
     - `2`: highlights straight line `QXS` and reveals supplementary `∠PXQ = 74°` (`y` purple).
     - `3`: shades `△PXQ` and reveals third triangle angle `∠PQS = 72°` (`rim` sky).
     - `4`: highlights arc `PS` and reveals equal same-segment wedge `∠PRS = 72°` (`rim` sky).

### States it needs (Lesson 02)

| State | Scene(s) | Values / Meaning |
|---|---|---|
| `scene` | all | adds `'centre' \| 'proof1' \| 'bowtie'` |
| `aDeg`, `bDeg`, `cDeg`, `dDeg` | `centre` | numeric polar degrees (`0..360`), animate smoothly via `mixN` |
| `showO`, `showC`, `showD` | `centre` | `0 \| 1` |
| `ptSet` | `centre` | `'OABCD' \| 'OABCE' \| 'OPQR' \| 'OMNK' \| 'OPQRS'` |
| `radii`, `ticks` | `centre` | `0 \| 1` (draw `OA, OB`; equal-length tick marks) |
| `chordAB`, `diameter` | `centre` | `0 \| 1` (draw chord `AB`; highlight diameter through `O`) |
| `chordsC`, `chordsD` | `centre` | `0 \| 1` (draw `CA, CB` and `DA, DB`) |
| `arcMark` | `centre` | `'none' \| 'minor' \| 'major'` |
| `angleO`, `reflex` | `centre` | `0 \| 1` (central wedge at `O`; switch to reflex wedge) |
| `angleC`, `angleD` | `centre` | `0 \| 1` (circumference wedges at `C` and `D`) |
| `rightC`, `rightD` | `centre` | `0 \| 1` (`90°` square markers at `C` / `D`) |
| `baseAngles`, `triAngles` | `centre` | `0 \| 1` (isosceles `△OAB` base angles; `△ABC`/`△ABD` corner angles) |
| `bolaClaim`, `stageTag`, `readout` | `centre` | `0 \| 1` |
| `caseMode` | `proof1` | `'inside' \| 'outside' \| 'reflex'` |
| `step` | `proof1`, `bowtie` | `0 \| 1 \| 2 \| 3 \| 4` (reuses `step` key) |
| `symbolMode` | `proof1` | `0 \| 1` (reuses `symbolMode` key) |
| `showAngles`, `labels`, `focus` | all | reuses existing keys |

### Close-ups (Lesson 02 `focus` regions in 420×420 SVG space)

- `centreO`: `[110, 110, 200, 200]` — centre `O`, central angle wedges (`∠AOB`, `2x`, `2y`, reflex arc, `180°` diameter)
- `rimTop`: `[85, 25, 250, 195]` — upper circumference vertices `C`/`D`, semicircle `90°` square, upper bow-tie
- `rimBottom`: `[75, 205, 270, 195]` — lower chord `AB`/`MN`, minor-arc vertices `E`/`S`, equal-radii base angles
- `crossX`: `[105, 115, 210, 195]` — chord intersection `X`, straight line `QXS`, and `△PXQ` in `bowtie`

### Accuracy (Lesson 02)

- All angles computed dynamically from true polar coordinates and exact at presets:
  - Oke-Ado Stage (`aDeg=216, bDeg=324`): `∠AOB = 108°`, `∠ACB = 54°` at both `cDeg=90` (inside) and `cDeg=20` (outside), bow-tie `cDeg=140, dDeg=50` (`∠ACB = ∠ADB = 54°`), minor arc `cDeg=270, reflex=1` (`252°` → `126°`), diameter `180/0` (`180°` → `90°`).
  - `proof1`: `inside` (`41°, 13° → 82°, 26° → 108°, 54°`); `outside` (`8°, 62° → 16°, 124° → 108°, 54°`); `reflex` (`70°, 56° → 140°, 112° → 252°, 126°`).
  - Worked Examples: WE1 (`204/336`: `132° → 66°`, `228° → 114°`); WE2 (`208/332`: `28° → 124° → 62°`); WE3 `bowtie` (`217, 143, 75, 1`: `34°, 106° → 34°, 74°, 72°, 72°`); WE4 (`180, 0, 74, 296`: `90°, 37° → 53°` and `90°, 58° → 32°`); Your Turn (`201, 339, 90, 270`: `21° → 138° → 69°` and `222° → 111°`).
- Colour role lookup: read `COLOR('centre')` (fallback `gold`), `COLOR('rim')` (fallback `sky`), `COLOR('x')` (fallback `green`), `COLOR('y')` (fallback `purple`), `COLOR('semi')` (fallback `orange`), `COLOR('trap')` (fallback `red`).

---

## Needs from lesson 07

**Needed for:** `lesson-07` video (The "Which-Theorem-Applies" Solver & Multi-Step Exam Clinic), Chapters 1–3 and 5–12.

### Must show (2 additional scenes)

1. **`scene: 'solver'` (Chapters 1, 2, 3, 5, 6, 8, 9, 10, 12 — Composite "Mark, Match, Move" Diagnostic Solver, Auxiliary Triggers, and Worked Riders):**
   - Renders one circle (`cx = 210, cy = 210, R = 136`, except `'twin'` which shifts `cx = 265, cy = 215, R = 92` so external point `P = (39, 215)` and tangents `PA, PB` fit cleanly) using the same $y$-up polar convention (`x = cx + R cos φ`, `y = cy - R sin φ`), controlled by `preset`:
     - `'audit'` (**Oke-Ado Final Audit**, Ch 1–3, 5): centre `O`, rim points `A = 150°`, `B = 30°`, `C = 330°`, `D = 240°` (clockwise `A–B–C–D`), diameter `AC`, chords `AB, BC, CD, DA, BD`, radii `OA, OB`, tangent `AT` at `A` on the `B`-side (`60°` up-right). Givens: `∠OAB = 30°`, `∠ACD = 45°`. Progressive `step: 0..6`:
       - `0`: givens only (`30°`, `45°`, `?` badges on targets)
       - `1`: `∠OBA = 30°`, `∠AOB = 120°`
       - `2`: `∠ACB = 60°` and `∠ADB = 60°`
       - `3`: `∠ABC = 90°` and `∠ADC = 90°`
       - `4`: `∠DAC = 45°`, whole `∠DAB = 75°`
       - `5`: `∠BCD = 105°`
       - `6`: `∠OAT = 90°`, `∠TAB = 60°` (matching `∠ACB = 60°`).
     - `'lone-chord'` (**Auxiliary Trigger 1**, Ch 6): centre `O`, chord `AB` (`A = 150°, B = 30°`). When `aux: 0`, `O` sits disconnected above `AB`; when `aux: 1`, dashed purple radii `OA, OB` draw in with equal-radius ticks and central wedge `∠AOB`.
     - `'tan-proof'` (**Auxiliary Trigger 2**, Ch 6): bottom tangent `TAU` (`A = 270°`), chord `AB` (`B = 38°`), alternate-segment point `C = 174°`, chords `AC, BC`. When `aux: 1`, dashed purple diameter `AD` (`D = 90°`) and chord `BD` draw in with `90°` squares at `∠TAD` and `∠ABD`.
     - `'reflex'` (**Worked Rider 2 / WE2**, Ch 8): centre `O`, rim points `G = 0°`, `H = 300°`, `E = 228°`, `F = 114°` (`H` on minor arc `EG`, `F` on major arc `EG`), vertical tangent `SGT'` at `G` (`S` up, `T'` down), chords `EG, GH, EF, FG, EH`, radii `OE, OG`. Givens: reflex `∠EOG = 228°` (outer reflex arc), `∠EGH = 36°`. Progressive `step: 0..5`:
       - `0`: givens (`228°` reflex, `36°`)
       - `1`: non-reflex `∠EOG = 132°`
       - `2`: `∠EFG = 66°`
       - `3`: `OE = OG` ticks, `∠OEG = ∠OGE = 24°`
       - `4`: `∠OGT' = 90°`, `∠T'GE = 66°`, `∠T'GH = 30°`
       - `5`: `∠GEH = 30°` (alternate segment across `GH`) and `∠EHG = 114°` check.
     - `'twin'` (**Worked Rider 3 / WE3**, Ch 9): circle at `(265, 215), R = 92`, external point `P = (39, 215)`, tangents `PA` (`A = 114°`) and `PB` (`B = 246°`), point `C = 350°` on major arc `AB`, chords `AB, BC, CA`. Givens: `∠APB = 48°`, `∠BAC = 52°`. Progressive `step: 0..3`:
       - `0`: givens (`48°`, `52°`)
       - `1`: `PA = PB` ticks, `∠PAB = ∠PBA = 66°`
       - `2`: alternate segment across `AB`, `∠ACB = 66°`
       - `3`: `∠ABC = 62°`.
     - `'otrap'` (**Non-Cyclic Centre-Vertex Trap**, Ch 10): centre `O`, rim points `A = 140°`, `B = 35°`, chords `AC` (`C = 305°`) and `BD` (`D = 225°`) crossing internally at `X`, with quadrilateral `OXAB` highlighted in `trap` red and red `✗ O, X not on rim` tag.
     - `'yourturn'` (**Chapter 12 Practice Question**): centre `O`, rim points `A = 150°`, `B = 24°`, `C = 292°`, `D = 238°` (note `AC` clearly misses `O`), chords `AB, BC, CD, DA, AC`, radii `OA, OB`, tangent `AT` at `A` (`60°` up-right). Givens: `∠OAB = 27°`, `∠BCD = 107°`. Progressive `step: 0..4`:
       - `0`: givens (`27°`, `107°`, `?` badges on `∠AOB, ∠ACB, ∠TAB, ∠BAD`)
       - `1`: `OA = OB` ticks, `∠OBA = 27°`, `∠AOB = 126°`
       - `2`: `∠ACB = 63°`
       - `3`: `∠OAT = 90°`, `∠TAB = 63°`
       - `4`: cyclic `ABCD`, `∠BAD = 73°`.
   - **Shared `solver` toggles:**
     - `marks: 0 | 1`: displays equal-radius ticks (`OA = OB`, `OE = OG`), equal-tangent ticks (`PA = PB`), and `90°` right-angle squares (`∠OAT, ∠ABC, ∠ADC, ∠OGT'`).
     - `aux: 0 | 1`: draws dashed purple auxiliary lines (`OA, OB` in `'lone-chord'`; diameter `AD + BD` in `'tan-proof'`).
     - `isolate: 'none' | 'iso' | 'arrowhead' | 'bowtie' | 'semicircle' | 'cyclic' | 'tanrad' | 'altseg' | 'kite' | 'trap'`: **Shape-Isolator Overlay** — fades inactive chords/lines to ~18% opacity and lights up ONLY the active sub-shape edges and wedges in the role colour so the pattern pops cleanly out of crowded diagrams.
     - `trap: 0 | 1`: displays red `✗` warning highlight on non-cyclic or wrong same-side picks.

2. **`scene: 'intersecting'` (Chapters 6, 7, 10 — Intersecting Circles with `O` on Rim, `a + 2b = 180°` Proof, and `MPQN` Trap):**
   - Two overlapping circles intersecting at `M` (top) and `N` (bottom):
     - Left circle (circle 1, `C1 = (150, 210), R1 = 100`) passes through `M` (`64°` from `C1` = `(193.8, 120.1)`), `N` (`296°` = `(193.8, 299.9)`), `P` (`195°` = `(53.4, 184.1)`), and `O` (`0°` = `(250, 210)`).
     - Right circle (circle 2, centred at `O = (250, 210)`, radius `R2 = |OM| = 2·R1·sin 32° ≈ 106.0`) passes through `M, N`, and `Q` (`340°` from `O` = `(349.6, 173.8)`). *(Note: at `64°`, `R2 ≈ 1.06 R1`, so draw exact radii to true scale without calling either circle "smaller/larger".)*
     - Chords `PM, PN, QM, QN` always drawn; dashed purple radii `OM, ON` draw in when `aux: 1` (with equal ticks `OM = ON`).
     - `symbolMode: 0 | 1`: `0` shows numeric degrees (`64°`, `116°`, `58°`); `1` shows algebraic labels (`a`, `2b`, `b`) for the general proof `a + 2b = 180°`.
     - Progressive `step: 0..4`:
       - `0`: bare intersecting circles with `P, M, N, O, Q` and given `∠MPN = 64°` (or `a`).
       - `1`: `aux: 1` draws dashed purple radii `OM, ON`.
       - `2`: highlights cyclic quad `MPNO` in `cyc` green (`∠MON = 116°` or `180° − a` / `2b`).
       - `3`: highlights arrowhead `M–O–N–Q` in circle 2 (`rim` sky, `∠MQN = 58°` or `b`).
       - `4`: check badge `64° + 2(58°) = 180° ✓` (or `a + 2b = 180° ✓`).
     - `trap: 0 | 1`: highlights false quadrilateral `MPQN` in `trap` red with `✗ Q not on circle 1` (showing why `MPQN` is not cyclic).

### States it needs (Lesson 07)

| State | Scene(s) | Values / Meaning |
|---|---|---|
| `scene` | all | adds `'solver' \| 'intersecting'` |
| `preset` | `solver` | `'audit' \| 'lone-chord' \| 'tan-proof' \| 'reflex' \| 'twin' \| 'otrap' \| 'yourturn'` |
| `marks` | `solver` | `0 \| 1` (equal-radius / equal-tangent ticks and `90°` squares) |
| `aux` | `solver`, `intersecting` | `0 \| 1` (draw dashed auxiliary radii or diameter) |
| `isolate` | `solver` | `'none' \| 'iso' \| 'arrowhead' \| 'bowtie' \| 'semicircle' \| 'cyclic' \| 'tanrad' \| 'altseg' \| 'kite' \| 'trap'` |
| `trap` | `solver`, `intersecting` | `0 \| 1` (red non-cyclic / misconception highlight) |
| `step` | `solver`, `intersecting` | integer `0..6` (reuses `step` key) |
| `symbolMode` | `intersecting` | `0 \| 1` (`0` = numeric `64°, 116°, 58°`; `1` = algebraic `a, 2b, b`; reuses `symbolMode` key) |
| `labels`, `focus` | all | reuses existing keys |

### Close-ups (Lesson 07 `focus` regions in 420×420 SVG space)

- `centreO`: `[110, 110, 200, 200]` — reuses Lesson 02's centre region (`O`, central wedges, isosceles `△OAB` / `△OEG`)
- `cornerA`: `[30, 35, 195, 195]` — upper-left vertex `A`, tangent `AT`, `∠OAB`, `∠TAB`, `∠DAB` in `audit` / `yourturn`
- `cornerC`: `[190, 150, 195, 195]` — lower-right vertex `C`, `∠ACB`, `∠ACD`, `∠BCD` in `audit` / `yourturn`
- `tangentG`: `[210, 100, 195, 225]` — right vertex `G` and vertical tangent `SGT'` in `reflex`
- `vertexP`: `[15, 85, 225, 250]` — external point `P` and twin tangents `PA, PB` in `twin`
- `circle1`: `[35, 85, 240, 250]` — left circle and cyclic quad `MPNO` in `intersecting`
- `circle2`: `[145, 85, 250, 250]` — right circle centred at `O` with `∠MON`, `∠MQN` in `intersecting`
- `trapZone`: `[75, 95, 270, 230]` — interior non-cyclic trap zone (`OXAB` in `otrap`, `MPQN` in `intersecting`)

### Accuracy (Lesson 07)

- All angles computed dynamically from exact coordinates, identical to `02-lesson.md` Lesson 07:
  - `audit`: `A=150°, B=30°, C=330°, D=240°` → `∠OAB=30°, ∠AOB=120°, ∠ACB=∠ADB=60°, ∠ABC=∠ADC=90°, ∠DAB=75°, ∠BCD=105°, ∠TAB=60°`.
  - `reflex` (WE2): `G=0°, H=300°, E=228°, F=114°` → reflex `∠EOG=228°`, non-reflex `132°`, `∠EFG=66°`, `∠OEG=24°`, `∠T'GE=66°`, `∠T'GH=30°`, `∠GEH=30°`, `∠EHG=114°`.
  - `twin` (WE3): circle `(265, 215), R=92`, `P=(39, 215)`, `A=114°, B=246°, C=350°` → `∠APB=48°, ∠PAB=∠PBA=66°, ∠ACB=66°, ∠BAC=52°, ∠ABC=62°`.
  - `yourturn`: `A=150°, B=24°, C=292°, D=238°` → `∠OAB=27°, ∠AOB=126°, ∠ACB=63°, ∠TAB=63°, ∠BCD=107°, ∠BAD=73°`.
  - `intersecting` (WE4): `∠MPN=64°`, `∠MON=116°`, `∠MQN=58°`; `64° + 2(58°) = 180°`.
- Colour roles for Lesson 07: read `COLOR('mark')` (fallback `gold`), `COLOR('centre')` (fallback `amber`), `COLOR('rim')` (fallback `sky`), `COLOR('cyc')` (fallback `green`), `COLOR('aux')` (fallback `purple`), `COLOR('trap')` (fallback `red`).
- All labels via `tx()`, ≤ 18 characters, size ≥ 12, positioned cleanly outside wedges/chords so they stay readable on a 270 px phone panel.
