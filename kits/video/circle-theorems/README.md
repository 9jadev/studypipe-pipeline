# Video kit · circle-theorems

Shared 2D SVG circle-geometry kit (`420×420` viewBox, standard $y$-up polar angles `x = cx + R cos φ`, `y = cy - R sin φ`) for WAEC/NECO SS2 Circle Theorems. Every angle, intersection, tangent, parallel chord, and circle radius is computed dynamically from point positions — never hard-coded.

## Scenes (`scene`, cross-fades)

- **`centre`** *(Lesson 02)*: Live central / same-segment / semicircle stage (`O, A, B, C, D` with 5 lettering presets `ptSet`), smooth polar animation via `mixN`, minor/reflex central wedge, shared arc highlight, equal-radius ticks, isosceles base angles, `90°` semicircle squares, triangle corner angles, stage badge, live computed readout pill, and Bola's `35° ? ✗` misconception badge.
- **`proof1`** *(Lesson 02)*: Stepped WAEC formal proof of Theorem 1 via construction ray `COD` across all three cases (`inside`, `outside`, `reflex`), supporting algebraic (`x, 2x, y, 2y, 2(x+y), 2y−2x`) and exact numeric degree modes.
- **`bowtie`** *(Lesson 02)*: Intersecting chords bow-tie rider (`P, Q, R, S` crossing at `X`, stepped `0..4` reveal of same-segment pairs, straight-line supplement, and triangle sum).
- **`alt-segment`** *(Lesson 05)*: Alternate Segment Theorem with horizontal tangent `TMU` (or `XAY`), chord `MP` (left or right tilt), opposite-segment `R`, same-side `S`, two-tone segment shading, animated wedge sweep across chord `MP` (`P.u`), Bola's same-side `✗` trap, tilted secant trap (`∠OMV ≠ 90° ✗`), and 4-step formal diameter proof (`MD`, `90°` squares, `x` and `90° − x`).
- **`twin-tangent-parallel`** *(Lesson 05)*: External point `P` with twin tangents `PA = PB`, horizontal parallel chord `AC ∥ PB` (computed strictly parallel), equal-tangent ticks, parallel chevron arrows, Z-transversal highlight, and stepped `0..4` proof that `△ABC` is isosceles.
- **`centre-tangent`** *(Lesson 05)*: Marked centre `O` with horizontal tangent `SRT` at `R`, chord `PR` computed from `oprDeg`, equal-radius ticks `OP = OR`, `90°` right-angle square `∠ORT`, alternate-segment sweep to `∠PQR`, and central-angle check `∠POR`.
- **`solver`** *(Lesson 07)*: Composite *Mark, Match, Move* diagnostic solver across 7 presets (`audit`, `lone-chord`, `tan-proof`, `reflex`, `twin`, `otrap`, `yourturn`) with `marks` (ticks + `90°` squares), `aux` (dashed purple helper lines), `isolate` (dims clutter to ~18% opacity and lights up one theorem sub-shape), `trap`, and progressive `step` (`0..6`).
- **`intersecting`** *(Lesson 07)*: Two true-scale overlapping circles intersecting at `M, N` with centre `O` of circle 2 on circle 1 (`R2 = |OM| = 2·R1·sin(∠MPN/2)` — slightly wider than circle 1 at `64°`), dashed auxiliary radii `OM, ON`, cyclic quad `MPNO`, arrowhead `M–O–N–Q`, numeric (`64°, 116°, 58°`) or algebraic (`a, 2b, b`) modes, check pill `a + 2b = 180° ✓`, and non-cyclic `MPQN` trap.

## States (`{ panel: 'circle-theorems', s: { … } }`)

| State | Scene(s) | Meaning |
|---|---|---|
| `scene` | all | `'centre' \| 'proof1' \| 'bowtie' \| 'alt-segment' \| 'twin-tangent-parallel' \| 'centre-tangent' \| 'solver' \| 'intersecting'` |
| `labels` | all | `0 \| 1` vertex and feature labels (default `1`) |
| `showAngles` | all | `'none' \| 'given' \| 'all'` (default `'all'`) |
| `step` | `proof1`, `bowtie`, `twin-tangent-parallel`, `centre-tangent`, `solver`, `intersecting` | integer `0..6` progressive reveal |
| `symbolMode` | `alt-segment`, `proof1`, `intersecting` | `0 \| 1` algebraic symbols (`x`, `90°−x`, `a`, `2b`, `b`) vs degrees |
| `focus` | all | close-up / pulsing ring id or `null` |
| `aDeg`, `bDeg`, `cDeg`, `dDeg` | `centre` | polar degrees (`0..360`), animated via `mixN` |
| `showO`, `showC`, `showD` | `centre`, `alt-segment` | `0 \| 1` toggle centre `O` and rim points `C`, `D` |
| `ptSet` | `centre` | `'OABCD' \| 'OABCE' \| 'OPQR' \| 'OMNK' \| 'OPQRS'` |
| `radii`, `ticks`, `chordAB`, `diameter`, `chordsC`, `chordsD` | `centre` | `0 \| 1` line and tick toggles |
| `arcMark` | `centre` | `'none' \| 'minor' \| 'major'` shared arc highlight |
| `angleO`, `reflex`, `angleC`, `angleD`, `rightC`, `rightD`, `baseAngles`, `triAngles` | `centre` | `0 \| 1` angle wedges & `90°` squares |
| `bolaClaim`, `stageTag`, `readout` | `centre` | `0 \| 1` misconception badge, stage header, computed readout pill |
| `caseMode` | `proof1` | `'inside' \| 'outside' \| 'reflex'` |
| `pDeg`, `rDeg`, `sDeg` | `alt-segment` | polar degrees (defaults `38, 174, 334`), animated via `mixN` |
| `showR`, `showS`, `shadeSeg` | `alt-segment` | `0 \| 1` opposite/same-side points and two-tone segment shading |
| `showTangentWedge` | `alt-segment` | `'none' \| 'acute' \| 'obtuse' \| 'both'` |
| `sweep` | `alt-segment` | `'none' \| 'acute' \| 'obtuse'` animated wedge sweep across chord `MP` |
| `bolaTrap`, `secantTrap` | `alt-segment` | `0 \| 1` same-side trap badge / tilted secant `∠OMV ≠ 90°` |
| `proofStep` | `alt-segment` | `0..4` formal diameter proof overlay |
| `vertexMap` | `alt-segment` | `'TMUPRS' \| 'XAYBC'` |
| `apbDeg`, `equalTangents`, `parallelArrows` | `twin-tangent-parallel` | `∠APB` degrees (default `56`), twin-tangent ticks, parallel chevrons |
| `oprDeg` | `centre-tangent` | `∠OPR` degrees (default `23`) |
| `preset` | `solver` | `'audit' \| 'lone-chord' \| 'tan-proof' \| 'reflex' \| 'twin' \| 'otrap' \| 'yourturn'` |
| `marks`, `aux`, `trap` | `solver`, `intersecting` | `0 \| 1` equality/90° marks, dashed purple auxiliary lines, red non-cyclic trap |
| `isolate` | `solver` | `'none' \| 'iso' \| 'arrowhead' \| 'bowtie' \| 'semicircle' \| 'cyclic' \| 'tanrad' \| 'altseg' \| 'kite' \| 'trap'` |

## Camera close-ups (`{ camera, focus: '…' }`)

- **Lesson 02 & shared:** `centreO`, `rimTop`, `rimBottom`, `crossX`
- **Lesson 05:** `angleUMP`, `angleTMP`, `angleMRP`, `angleMSP`, `angleUMD`, `angleMPD`, `angleMDP`, `triPAB`, `zAngle`, `angleACB`, `radii`, `angleORT`, `anglePQR`
- **Lesson 07:** `cornerA`, `cornerC`, `tangentG`, `vertexP`, `circle1`, `circle2`, `trapZone`

## Good for

WAEC/NECO/JAMB SS2 circle geometry: angle at the centre (inside, outside, reflex), same-segment bow-tie, angle in a semicircle, alternate segment theorem & formal diameter proof, twin tangents + parallel chords, composite multi-theorem riders, and intersecting circles.

## Used in

- `ss2-math-circle-theorems` (Lessons 02, 05, 07 explainer videos)
- Demo: `kits/video/circle-theorems/demo.plan.cjs` (QA clean on 360×740, 740×360, 1152×700)
