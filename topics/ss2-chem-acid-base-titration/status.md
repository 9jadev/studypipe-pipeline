# ss2-chem-acid-base-titration
state: AWAITING-REVIEW
theme: editorial-ink
videos: lesson-02,lesson-04,lesson-05   # confirmed 2026-11-12 (was auto)
video-cap: 3

| step | state | updated | note |
|---|---|---|---|
| 1 map | done | 2026-11-12 | 6 lessons; mystery: Mama Sade's soap works + unlabelled vinegar; chains checked 14/14 |
| 2 lesson | done | 2026-11-12 | 6 lessons, 64 chains checked 0 issues; videos auto: lesson-02, 04, 05 (lesson-03 scores 4, practical-led) |
| 3 questions | done | 2026-11-12 | 72 MCQs balanced 3/3/3/3, Part A + 30-mark Part B per lesson; 145 chains checked 0 issues |
| 4 review | done | 2026-11-12 | round 2: PASS (0 blocking, 10 minor non-blocking); round 1 FIX fully resolved. APPROVED by the human 2026-11-12 (02-lesson.md; videos lesson-02,04,05 frozen). Earlier:  round 1: FIX (10 blocking, 15 minor), all applied and re-verified by the director; round 2 with a fresh reviewer running (round 1 kept in 04-review.round1.md) |
| 5 render | done | 2026-11-13 | 5a done (hub, shared assets, retrieval bank, build plan); 5b done (4 kits shipped); 5c done (6 lessons built + apply-math PASS + apply-theme editorial-ink); UI repair pass 2026-11-13 (canvas wrappers, lesson 01/06 gutter + rail, lesson 04 addPart, lesson 02 framing, lesson 05 runaway 2D canvas, lesson 06 tables, paper-surface charts, phone readouts) |
| 5v videos | done | 2026-11-13 | shared video kit `titration` (6 scenes, 63 states, 3-screen QA PASS); plans + built/embedded videos for lesson-02 (12.3m), lesson-04 (11.4m), lesson-05 (10.6m), all 3-screen QA PASS |
| 6 kits | done | 2026-11-13 | titration-curves-2d, titration-zoom, soap-works-props, titration-bench, + video/titration all shipped & QA PASS |
| 7 qa | done | 2026-11-13 | round 1 FAIL (6 visual/video-title-card issues) → all 6 fixed; round 2 PASS; round 3 after UI repair PASS (6 lessons, 83 sections, 0 console/network errors, 0 fallbacks, 0 horizontal overflow; visual review appended to 05-qa-report.md) |
| 8 package | done | 2026-11-13 | exports/ss2-chem-acid-base-titration.zip packaged (137 files, 1.7 MB, manifest.json verified, unzip -t clean) |

## Assumptions
- Defaults taken by the director: syllabus-only (no uploaded sources), theme editorial-ink.
- Open [VERIFY] from step 1: official syllabus wording not seen (third-party mirror used); SS2 vs SS3 placement; practical mark split; burette 0.05 cm³ / concordance 0.10–0.20 cm³; indicator colour wording; data-sheet atomic masses; zobo as indicator; Lesson 06 "add about 11 %" rounding.
- New kits specified by step 2: titration-bench (3D), titration-zoom (3D), titration-curves-2d (Paper.js), soap-works-props (story sets), video kit titration. Reused: math-solver, study-graph, sort-dnd.
- Video picks are open for the human: topic map called lesson-03 (technique) the strongest candidate; rubric scores it 4 (-3 practical-led). Override with `videos: lesson-03` if wanted.
- (earlier note) New 3D titration bench kit needed (lessons 02–06); lesson 01 needs an indicator rack only.

- Exam-setter flagged two spots in 02 for the reviewer: L06 sort item "funnel left in the burette → high" (looks wrong: titre too low); L03 Part A zobo into sour water gives no colour change (exam-setter wrote a working variant in 03).

- Review round 1 rulings: funnel left in burette = titre too LOW; zobo-into-acid Part A cannot work (03's soapy-water version kept); headline value is 0.0889 mol dm⁻³ (not 0.0888); extra pellets 11.1 %; sample is anhydrous Na₂CO₃ soda ash (not washing soda); purity impurity must be inert; vinegar preset uses phenolphthalein; end-point vs equivalence to be taught; L2 competence to be assigned.
- [VERIFY] titration-curves-2d: an indicator "suits" a pair when its whole colour change falls within 0.50 cm³ of equivalence (kit engineer's threshold; litmus never suits); weak-acid pH at equivalence 8.70 is the hub's charge-balance model value.
- [VERIFY] titration-zoom: parallax geometry is a teaching model (burette bore 1.10 cm, eye 30 cm away, ±8 cm): eye above reads LOW (19.85), eye below HIGH (20.15) vs true 20.00; air bubble modelled as 0.20 cm³ (illustrative); indicator pKin taken as middle of range (MO 3.75, PP 9.15).
- [VERIFY] titration-bench: fault sizes are teaching choices (wet pipette 0.9×, funnel drip 0.40 cm³, boat loss 1 %, cooling 0.5 %); rack pH lime 2.2, soapy water 10.0, vinegar 0.800 mol dm⁻³ ethanoic acid (pH 2.42); zobo colour bands; carbonate Ka1 4.3e-7, Ka2 4.8e-11; H₂SO₄ treated as fully diprotic.

## Human feedback log
- 2026-11-12 17:20: "continue with acid-base titration" → resumed at step 5b (kits) + 5v (video scripts) with the agent team.
- 2026-11-12 19:30: human replied "continue" to the video-script approval gate → scripts lesson-02/04/05 approved; lesson-05 preview of the 4.44 g verdict cut (recommended default).
- 2026-11-13 08:15: human reported "most of the UI and the kit are not rendering properly" → UI repair pass. Confirmed content (6 lessons, 72 MCQs, 3 explainers, math PASS) and fixed 8 rendering/layout defects: lessons 01 & 06 missing gutter/rail (`.l-shell` → `.l-layout`), collapsed 3D canvases in 03/05/06 (missing `.stage-canvas` wrapper), lesson 04 `stage.addPart` TypeError + swallowed fallback, lesson 02 NaN camera framing (blank bench), lesson 05 32,357 px purity canvas feedback loop, lesson 06 unstyled `.tbl-paper` overflow, dark-surface colours on light Paper.js charts, and truncated 4-column bench readouts. Narrator pill compacted/right-aligned and hidden on the hub hero. QA round 3 PASS; package repacked.
