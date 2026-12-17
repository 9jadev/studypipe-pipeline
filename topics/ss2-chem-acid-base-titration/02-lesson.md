---
slug: ss2-chem-acid-base-titration
title: Acid–Base Titration — Standard Solutions, Technique, Indicators and Calculations
subject: Chemistry
class: SS2
exams: [WAEC, NECO, JAMB]
lessons: 6
duration_min: 80
theme: editorial-ink
version: 1
---

# Multi-Lesson Unit Plan: Acid–Base Titration (`ss2-chem-acid-base-titration`)

> Contract: `01-topic-map.md` (6 lessons, mystery *The Jerrycan at Mama Sade's Soap Works*). All prose, dialogue, examples and data below are original and paraphrased. Story numbers are a constructed teaching model, internally consistent, and every calculation chain was recomputed and machine-checked with the build's own chain checker. Atomic masses used (standard school data-sheet values): H 1, C 12, O 16, Na 23, S 32, Cl 35.5.

### Story model: the numbers every lesson must reuse (do not change one without changing all)

| Quantity | Value | How it follows |
|---|---|---|
| Molar masses | NaOH `40` · HCl `36.5` · Na₂CO₃ `106` · H₂SO₄ `98` · CH₃COOH `60` · NaCl `58.5` (all g mol⁻¹) | from atomic masses above |
| Standard solution made in Lesson 02 | `4.00 g` NaOH (pure) in `250 cm³` → `0.100 mol`, `0.400 mol dm⁻³`, `16.0 g dm⁻³` | `n = m/M`, `C = n/V` |
| Primary standard used on the bench in Lesson 02 | `5.30 g` anhydrous Na₂CO₃ in `250 cm³` → `0.200 mol dm⁻³`, `21.2 g dm⁻³` | |
| Standard acid | HCl, `0.100 mol dm⁻³`, from Mr Ayo's shelf | given |
| Jerrycan liquid (Lessons 03, 04) | titre `20.00 cm³` of the `0.100 mol dm⁻³` HCl for a `25.0 cm³` pipetted portion → `0.0800 mol dm⁻³` = `3.20 g dm⁻³` | formula and mole method |
| Tobi's first practice titres (Lesson 03) | `20.10`, `20.00`, `20.10 cm³`, mean `20.07 cm³` (would give `0.0803 mol dm⁻³`; Mr Ayo's class value is the rounder `20.00 cm³`; the difference is inside the `0.10 cm³` tolerance) | |
| Mole-ratio cases (Lesson 04) | Na₂CO₃ by HCl, titre `22.50 cm³` → `0.0450 mol dm⁻³` = `4.77 g dm⁻³` · H₂SO₄ by NaOH, `30.00 cm³` of `0.100 mol dm⁻³` for `25.0 cm³` → `0.0600 mol dm⁻³` = `5.88 g dm⁻³` | |
| Purity sample (Lesson 05) | `2.00 g` pellets in `250 cm³`; `25.0 cm³` needs `22.50 cm³` of `0.200 mol dm⁻³` HCl → `1.80 g` NaOH → `90.0 %` pure | |
| Mixture (Lesson 05) | `5.00 g` NaOH + NaCl in `500 cm³`; `25.0 cm³` needs `20.00 cm³` of `0.100 mol dm⁻³` HCl → `1.60 g` NaOH (`32.0 %`), `3.40 g` NaCl | |
| Mama Kemi's vinegar (Lesson 05) | `10.0 cm³` diluted to `100 cm³`; `25.0 cm³` needs `20.00 cm³` of `0.100 mol dm⁻³` NaOH → `0.800 mol dm⁻³` = `48.0 g dm⁻³` | |
| Verdict (Lesson 06) | pellets are `90.0 %` pure: to get `4.00 g` of real NaOH weigh `4.44 g` of pellets, about `11 %` (`11.1 %`) more by mass | `4.00 ÷ 0.900 = 4.444`, the extra is `11.1 %` (the lessons say "about 11 %") |
| Burette reading | to the nearest `0.05 cm³`; one drop ≈ `0.05 cm³`; tolerance for concordant titres `0.10 cm³` | `[VERIFY]` accepted tolerance (`0.10`–`0.20 cm³`) and reading step against the board |

Indicator facts used throughout: litmus red in acid, blue in alkali. Methyl orange red in acid, orange in between, yellow in alkali (transition about pH 3.1–4.4). Methyl red red in acid, yellow in alkali (about pH 4.4–6.2). Phenolphthalein colourless in acid, pink in alkali (about pH 8.3–10). Home-made zobo (hibiscus) extract is red in acid and greenish-blue in soapy water and green to yellow-green in strong alkali; record what you see, because the exact shade varies with the petals and tap water. Suitability: strong acid/strong base: methyl orange or phenolphthalein; strong acid/weak base (and HCl with Na₂CO₃): methyl orange; weak acid (ethanoic)/strong base: phenolphthalein; weak/weak: none gives a sharp change. Equivalence of ethanoic acid with NaOH is slightly alkaline, about pH 8.7 for `0.1 mol dm⁻³`. The impurity in every purity example is unreactive with HCl (sodium chloride, sand, dust, absorbed water); carbonate is never used as the "other matter" in NaOH pellets, because it would react with the acid and raise the apparent purity.

---

## Part I: Unit Welcome Hub (`html/index.html`)

### 1. Hero & 3D Hero Lab
- **Eyebrow:** `SS2 CHEMISTRY · WAEC · NECO · JAMB · PAPER 3 PRACTICAL`
- **Display title:** Acid–Base Titration: *The Jerrycan at Mama Sade's Soap Works*
- **Lede:** Mama Sade's last batch of soap came out soft and greasy. She blames the "pure" caustic soda pellets she dissolved in an unlabelled white jerrycan, and across the road Mama Kemi's sour water has no label either. Drop colour into a test tube, weigh a standard solution, drip an acid from a burette until the colour just turns, and turn one number from a glass tube into the exact strength of a liquid, then judge whether the pellets were telling the truth.
- **CTAs:** `Start guided tour (en-NG) ▷` (`data-tour`) · `Begin Lesson 1 →` (`lessons/lesson-01/index.html`)
- **Hero meta:** `6 lessons · ~8 h` · `3 practicals + 3 calculation benches` · `72 quiz questions + 6 × 30-mark papers` · `Paper 3: titration tabulation and calculation`
- **3D Hero Lab (`#lab-canvas`, `window.StudyLab`, kit NEW `titration-bench`):** one retort stand with a clamped burette over a conical flask on a white tile, a bulb pipette with its filler, a wash bottle, a funnel and a dropper bottle of indicator. Three HUD modes:
  - `indicator`: choose methyl orange or phenolphthalein, then drop it into three tubes (acid, alkali, water) and watch the colour appear; HUD shows the three colours and the word "acid / alkali / neutral".
  - `titrate`: `25.0 cm³` of the jerrycan liquid is in the flask with 2 drops of the chosen indicator; open the tap, watch the meniscus fall and the drops form, stop at the first permanent colour change; HUD shows initial reading, final reading, titre (to 2 d.p.) and a note when the end-point is overshot. The end-point appears at `20.00 cm³` of `0.100 mol dm⁻³` HCl.
  - `curve`: a live pH-against-volume dot follows the titration (drawn on the `#combo-curve` Paper.js panel); no pH calculation is asked of the student.
  - HUD readouts common to all modes: mode, indicator, colour, burette reading, titre, "moles of acid added".

### 2. Marquee (12 terms)
acid · alkali · salt · neutralisation · indicator · mole · `n = m/M` · `C = n/V` · titre · end-point · standard solution · percentage purity

### 3. Unit Mystery Case File (`#mystery`)
- **Narrative:** At Bodija, Ibadan, Mama Sade makes black soap and bar soap. Her niece Tobi, an SS2 student, brings the problem to the school lab: the latest batch will not lather, and Mama says the bag of caustic soda pellets is "lying" even though it says *pure*. In her yard the dissolved caustic soda sits in an unlabelled white jerrycan, and next to her stall Mama Kemi sells a clear sour liquid for ogi and salad, also unlabelled and "strong enough". Tobi's classmate Uche says a colour change means the acid is finished and the liquid is neutral. Their teacher Mr Ayo keeps repeating: "Do not taste, do not guess, measure."
- **Realism note (`.case-note`):** *Story numbers are a teaching model, chosen to be realistic and easy to work with, not measurements from a real soap works.*
- **Clue cards (`.case-card`, 4):** the soap is soft and greasy · the bag says "pure" · three unlabelled bottles (jerrycan liquid, vinegar-like liquid, water) · indicators turn different colours in each.
- **Exam-weight stats (`.stat`, qualitative):** `Titration appears in the WAEC and NECO practical papers` · `Exam boards: WAEC · NECO · JAMB` · `Core skill: mole ratio`. No numeric weighting is shown (none is published per topic).

### 4. Lesson Journey (`#journey`)
Six `<article class="lesson reveal is-live">` cards linking to `lessons/lesson-01/index.html` … `lesson-06/index.html`, each `80 min`, with tags and one promise:
1. **Acids, Bases, Salts & Indicators** — sort the three mystery bottles. Tags: `indicator` `neutralisation` `ions`.
2. **The Mole and Concentration** — make a standard solution. Tags: `n = m/M` `C = n/V` `practical`.
3. **The Titration Practical** — burette, pipette, end-point. Tags: `technique` `titre table` `practical`.
4. **Calculations I: Concentration from a Titre** — the first clue, 1:1, 1:2 and 2:1. Tags: `mole ratio` `formula` `moles method`.
5. **Calculations II: Purity, Mixtures & Back-reasoning** — the core reveal. Tags: `purity` `mixture` `scale-up`.
6. **Errors, Precautions & the Practical Clinic** — the verdict. Tags: `faults` `precautions` `Paper 3`.
- **Thread note (`.thread-note`):** every Do Now pulls cards from earlier lessons, and every lesson hands Tobi one more clue; by Lesson 06 the students can label the bottles, prepare the standard, run the titration, convert the titre to a concentration, find the percentage purity, and judge the faults.

### 5. Explorer (`#explorer`): 2D Paper.js (`welcome-explorer.js`, `#combo-canvas` / `#combo-curve` + `#combo-marker`)
Four `.combo-tab` buttons. Each tab redraws a Paper.js graphic; the marker runs along it; the detail card fields are `#combo-title`, `#combo-jump` (link to the lesson), `#combo-eq`, `#combo-ind`, `#combo-why`.
1. *Indicator ranges.* Horizontal colour bands against pH 0–14 for litmus, methyl orange, methyl red, phenolphthalein; a draggable pH marker shows the colour of each at that pH. Jump → Lesson 01. Why: each indicator changes colour in its own narrow band.
2. *Titration curve (`#combo-curve`).* pH against volume of acid added: strong acid/strong base (very steep rise through pH 7), then weak acid/strong base (jump centred above 7); the indicator bands lie across the jump as shaded strips; the marker is the live point. Jump → Lesson 03. Why: an indicator suits a pair when its band sits inside the steep part.
3. *Concentration converter.* g dm⁻³ ↔ mol dm⁻³ with a molar-mass selector (NaOH 40, HCl 36.5, Na₂CO₃ 106, H₂SO₄ 98, CH₃COOH 60); two linked bars. Jump → Lesson 02. Why: they differ by the molar mass.
4. *Meniscus reader.* A magnified burette scale; the student drags the eye-level line and reads the bottom of the curve to `0.05 cm³`; a wrong eye position shows the reading drifting. Jump → Lesson 03. Why: parallax moves the apparent reading.

### 6. Mastery (`#master`)
- **Outcomes (`01`–`06`):** sort acids, alkalis and salts and explain neutralisation · use `n = m/M` and `C = n/V` and convert between `g dm⁻³` and `mol dm⁻³` · carry out and describe a titration and tabulate it · pick the indicator for a given pair and say why · solve titration problems with the formula and with moles, for 1:1, 1:2 and 2:1 · find purity and mixture composition and judge errors.
- **6 calculation archetypes (`#archetypes`, StudyMath chains):**
  1. Moles from mass: `n = 4.00 ÷ 40 = 0.100 mol`.
  2. Concentration: `C = n ÷ V = 0.100 ÷ 0.250 = 0.400 mol dm⁻³`, then `× M` gives `16.0 g dm⁻³`.
  3. Dilution: `C₁V₁ = C₂V₂`.
  4. Titration with the formula: `(CₐVₐ)/(C_bV_b) = nₐ/n_b`.
  5. Titration by moles: moles of known → mole ratio → moles of unknown → concentration.
  6. Purity and mixtures: mass found by titration ÷ mass weighed × `100 %`.
- **Formula strip (`.formula-strip`):** `n = m/M` · `C = n/V` · `ρ = C × M` · `C₁V₁ = C₂V₂` · `(CₐVₐ)/(C_bV_b) = nₐ/n_b` · `p = (m_found ÷ m_weighed) × 100 %` (p is the percentage purity)
- **Myths (`#myths`, 3 flip cards):**
  1. *"The end-point is the same as neutral pH 7."* The end-point is where the chosen indicator turns; the equivalence point is where the amounts are in the equation ratio. For strong/strong they nearly coincide at about 7; for ethanoic acid with NaOH the solution at equivalence is slightly alkaline, which is why phenolphthalein is chosen.
  2. *"Always rinse the conical flask with the solution being titrated."* The burette and pipette are rinsed with the solution they will hold; the flask is rinsed with distilled water only, because extra water does not change the moles pipetted in.
  3. *"A bigger titre always means a stronger sample."* It depends which solution is in the burette; check where each solution is before reasoning.

### 7. Method (`#method`) & Kit (`#kit`)
The 5-step inquiry loop (1. Wonder → 2. Investigate → 3. Make sense → 4. Apply → 5. Reflect), the "What's inside every lesson" list (Do Now cards, 3D story, Wonder Wall, sort game, virtual bench, zoom, worked examples, the Bridge, 12-question quiz, self-rating, 30-mark assignment), finale CTA to Lesson 1.

### 8. Spaced Retrieval Bank (`assets/js/retrieval-bank.js`)
`l01` … `l06`, each with `donow` (4 cards with `from`), `quiz` (12) and `recall` arrays, exactly as listed in each lesson's Phase 0 and Phase 5. Cards in `l02`–`l06` carry *"Revisit Lesson X →"* links. Retrieval matrix (from the topic map): L01 from 0 · L02 from 1 · L03 from 1–2 · L04 from 1–3 · L05 from 2–4 · L06 from 1–5, with every card mapped to one recalled skill (naming a formula, giving a colour, converting `cm³`, naming a rinse rule, choosing a mole ratio, stating a precaution).

### 9. Kit Plan (for `lesson-renderer` / `kit-builder`)
There is no chemistry bench kit in `kits/catalog.md`. Reuse `math-solver` (all calculation chains) and `study-graph` (titre-trend dot plots). Build these NEW kits (parametric, so the next volumetric or qualitative topic reuses them):

| Kit | Status | Needed by | Specification |
|---|---|---|---|
| `titration-bench` | **NEW** 3D (`SceneKit`, `window.TitrationBench`), HeartKit v2 laboratory fidelity | Hub lab, L01 (`rack` mode only), L02 (`standard`), L03 (`titrate`), L04 (`titrate` reading), L05 (`analysis`), L06 (`clinic`) | A parametric titration bench. Glassware is built with `LatheGeometry` profiles and glass materials (transmission, fresnel rim, slight thickness): a `50 cm³` burette with a printed graduated scale (`CanvasTexture` marks every `0.1 cm³`, numerals every `1 cm³`, the zero at the top, scale reading downwards), a PTFE tap with a turning key and a fine jet tip; a drop forms at the jet as a teardrop lathe that swells, necks and falls (one drop ≈ `0.05 cm³`); a true concave meniscus (a lathe cap whose dark band the student reads at its lowest point), with an optional white card with a black stripe behind it; a `25.0 cm³` bulb pipette (Lathe: long neck with one engraved ring mark, central bulb, tapered tip) with a rubber three-valve filler on a bulb (valves A, S, E), drawing liquid up to the mark; a `250 cm³` conical flask on a white tile with a swirl (the liquid surface rotates); a `250 cm³` volumetric flask with a long thin neck, a ring mark and a glass stopper; a top-pan balance with a live LCD (to `0.01 g`), weighing boat and spatula; beaker, glass stirring rod, funnel, wash bottle, dropper bottle with a rubber teat, retort stand with boss and clamp, and a six-tube rack for the indicator test. Liquids are meshes whose level follows volume. **Indicator colour is computed from the model**, never faked: for each indicator the kit holds a transition table (litmus 5.0–8.0 red→blue; methyl orange 3.1–4.4 red→orange→yellow; methyl red 4.4–6.2 red→yellow; phenolphthalein 8.3–10.0 colourless→pink; zobo red→green-blue) and interpolates the liquid colour from the current pH; pH comes from a closed-form strong/strong or weak-acid/strong-base titration model (qualitative only; the student never calculates pH). Modes: `rack`, `standard`, `titrate`, `analysis`, `clinic`. Story numbers to reproduce: jerrycan `25.0 cm³` against `0.100 mol dm⁻³` HCl gives a `20.00 cm³` end-point; purity sample `25.0 cm³` against `0.200 mol dm⁻³` HCl gives `22.50 cm³` (`1.80 g` of `2.00 g`). API: `setState`, `highlight(part)`, `viewFor(part)`, `reading()` → `{initial, final, titre, colour, atEndpoint, overshot, balance, flaskVolume, flags}`, `action(name)` (`rinse`, `fill`, `removeBubble`, `pipette`, `addIndicator`, `drip`, `open`, `swirl`, `read`). Error modes for the clinic: `bubble`, `wetBurette`, `wetPipette`, `noRinse` (burette not rinsed with its solution), `funnelLeft`, `parallax`, `overshoot`, `wrongIndicator`, `hotFlask`, `boatNotRinsed`. Events: `lN:bench` per reading and `lN:bench-done`. Phones: auto quality low (no refraction, simple transmission, merged drops). |
| `titration-zoom` | **NEW** 3D concept zoom (`SceneKit`, `window.TitrationZoom`) | L01–L06 zooms | Modes: `ions` (L01: a particle-scale beaker with H₃O⁺, OH⁻, Na⁺, Cl⁻ and water; mixing acid and alkali pairs H⁺ with OH⁻ into water and leaves salt ions) · `flask-neck` (L02: the volumetric flask neck cut away, the meniscus at the mark, solute ions spreading evenly as the flask is filled; a dilution toggle pours 25.0 cm³ of stock into 250 cm³ and shows the same particles spread ten times thinner) · `meniscus` (L03: burette scale at eye level with a lens; a drop falling at the end-point; indicator molecule in two coloured forms, un-ionised and ionised) · `ratio` (L04: counted particles for 1 HCl : 1 NaOH, 1 H₂SO₄ : 2 NaOH, 2 HCl : 1 Na₂CO₃, with live counters of acid and base particles used) · `scale-up` (L05: a `25.0 cm³` sample drawn from the `250 cm³` flask carrying the same particles per cm³, with the ×10 factor and a purity bar of NaOH against inert matter) · `parallax` (L06: eye above, level and below the meniscus, the reading shifting, and a trapped air bubble in the jet that reads a false volume). Live `.counters` come from the model. |
| `titration-curves-2d` | **NEW** 2D (Paper.js, `window.TitrationCurves2D`, rule 5b: planar graphs) | Hub explorer, L01 (ranges), L03 (curve, meniscus reader), L04–L06 optional panels | Scenes `ranges` (colour bands against pH with a draggable marker), `curve` (strong acid/strong base and weak acid/strong base, volume slider, indicator band overlays, equivalence marker, `#combo-curve`/`#combo-marker`), `meniscus` (2D burette scale and draggable eye-level, reading to `0.05 cm³`), `converter` (g dm⁻³ ↔ mol dm⁻³ bars), `purity` (stacked bar of active compound against the rest). `reading()`, `highlight(part)`. |
| `soap-works-props` | **NEW** story kit (`window.SoapWorksProps`) | Story L01–L06 | `StoryStage` Set 1 (Mama Sade's soap yard at Bodija) and Set 2 (school chemistry lab with the bench): an unlabelled white translucent jerrycan with a screw cap, a sack of caustic soda pellets with a "pure" stamp, soap moulds and stirring paddle, a charcoal stove and pot, Mama Kemi's stall with unlabelled bottles and ogi bowls, the school lab dressing (bench, stools, wall chart); `dressYard(api)` and `dressLab(api)`. Cast keys: `sade`, `tobi`, `ayo`, `uche`, `kemi`. |
| `titration` (video kit) | **NEW** video-2d kit (`kits/video/titration/`), built on the fly by the video-kit engineer | Lessons 02, 04, 05 videos | Scenes: `volumetric` (balance, weighing, dissolving, transfer with funnel, rinsing, meniscus to the mark, inverting) · `ratio` (counted particles for 1:1, 1:2, 2:1 with the equation) · `scaleup` (aliquot from the flask, ×10, purity bar) · a "calculation board" that writes each chain line by line in the plan's own chain text. Reuse `graph` and `blood`-style label conventions. |
| `sort-dnd.js` | existing shared DOM component | L01–L06 sorts | no change |
| `math-solver` | reuse | all lessons | worked examples, Do Now answers, quiz explanations, assignment solutions |
| `study-graph` | reuse | L03, L06 | titre-trend dot plots (readings against trial) |

---

## Part II: The Six Lessons

Shared lesson shell (all six): top nav with breadcrumb `← Unit Overview` (`../../index.html`), lesson switcher `L1`–`L6`, prev/next footer; phases `#donow`, `#story`, `#wonder`, `#sort`, `#practical`, `#concepts`, `#zoom`, `#examples`, `#bridge`, `#quiz`, `#reflect`, `#assignment`, `#teacher-notes`. Story sets: **Set 1** Mama Sade's soap yard at Bodija (with Mama Kemi's stall next door) and **Set 2** the school chemistry lab. Cast keys: `sade`, `tobi`, `ayo`, `uche`, `kemi`. Every locked solution (`.aq`, exit tickets, assignment) opens only after a typed attempt of at least 12 characters or a ticked "I've attempted this on paper". Every lesson's teacher notes carry the same 80-minute timetable: 0–5 Do Now · 5–15 Wonder · 15–45 Investigate · **45–50 movement break** · 50–65 Make sense · 65–80 Apply and Reflect (assignment at home). Every Reflect section has five "I can…" statements rated `1` (Not yet) to `4` (I could teach it).

---

### LESSON 01: Acids, Bases, Salts & Indicators — Sorting the Mystery Bottles
- **Folder:** `html/lessons/lesson-01/` · **Duration:** 80 min · **Competences:** L1, L2, L3, L4, L5
- **Guiding question:** Which bottle is the acid, which the alkali and which is neutral, and how do we know?
- **Objectives:**
  1. **01** · Describe acids, alkalis and salts by their behaviour and by the ions they release (H⁺ as H₃O⁺, OH⁻).
  2. **02** · State what an indicator does, and name the colours of litmus, methyl orange, methyl red and phenolphthalein in acid and alkali.
  3. **03** · Write word and balanced equations for neutralisation (acid + alkali, acid + carbonate) and the ionic equation `H⁺ + OH⁻ → H₂O`.
  4. **04** · Work out formula masses (`M`) for the unit's compounds.
  5. **05** · Explain why a colour change is a clue and not a measurement.

#### 0. Do Now (5 min, `from: 0`)
1. **Q:** Write the formula of sodium chloride and say what ions it is made of. **A:** `NaCl`; Na⁺ and Cl⁻ ions.
2. **Q:** What is a solution, and what are the solute and the solvent in salt water? **A:** A solution is a uniform mixture of a dissolved substance (the solute, salt) in a liquid (the solvent, water).
3. **Q:** Balance this: `Na + H₂O → NaOH + H₂`. **A:** `2Na + 2H₂O → 2NaOH + H₂`.
4. **Q:** What did litmus paper do in lime juice at JSS? **A:** Blue litmus turned red, because lime juice is acidic.

#### 1. Wonder · Story & Wonder Wall (10 min)
- **3D Story (`story.js`, scene key `story`), Set 1:**
  1. `shot: [[0, 2.4, 8.0], [0, 1.0, 0]]`, `who: "sade"`: beside a tray of soft soap: "Look at this, Tobi. Greasy, no foam. The caustic soda must be lying to me." `caption: "Mama Sade's soap yard, Bodija, Ibadan."`
  2. `who: "tobi"`: points at three unlabelled bottles on a bench: a white jerrycan with a cap, a bottle from Mama Kemi and a bottle of plain water. "Which of these is which? Nobody wrote anything on them."
  3. `who: "kemi"`: "Mine is only sour water, for my ogi. It is strong enough." She wrinkles her nose at the jerrycan.
  4. `who: "uche"`: "Easy. Taste a drop on your tongue." `who: "ayo"` (Set 2): stops him with a raised hand. "Never taste a chemical. We let colour talk for us."
  5. `shot: [[0, 2.2, 6.5], [0, 1.2, 0]]` (Set 2), `who: "ayo"`: drops indicator into a tube of lime juice; it turns a vivid colour. "An indicator is a dye that wears a different coat in acid and in alkali."
  6. `who: "ayo"`: "Today we sort the bottles by what the dyes say. But remember: a colour tells us acid or alkali, not how strong. That comes later."
- **Transcript (`#story-text`):** collapsible full dialogue.
- **Wonder Wall (`#wonder`) prompt:** *Without tasting or smelling, how could you tell whether a clear liquid is acidic, alkaline or neither?* Seed notes (4): "Use something that changes colour (Tobi)" · "Does zobo change colour? (Kemi)" · "Is a strong acid the same as a corrosive one? (Uche)" · "Does neutral mean harmless? (Sade)".

#### 2. Investigate · Sort Game & Virtual Bench (25 min)
- **2A Sort (`#sort`, `sort-dnd.js`):** *Acid, alkali or neutral?* Bins (3): `acid` · `alkali` · `neutral`. Items (10), each with a one-line *why* after checking:
  - lime juice → `acid` (citric acid; turns blue litmus red)
  - vinegar-like sour water → `acid` (ethanoic acid)
  - dilute hydrochloric acid → `acid`
  - zobo drink → `acid` (the red dye itself shows acid)
  - caustic soda solution → `alkali`
  - limewater → `alkali`
  - wood-ash lye → `alkali` (potassium carbonate; the traditional soap base)
  - distilled water → `neutral`
  - sugar solution → `neutral`
  - sodium chloride solution → `neutral` (a salt of a strong acid and a strong base)
- **2B Virtual Bench (`#practical`, scene key `bench`, 3D Three.js, NEW kit `titration-bench`, `rack` mode):**
  - **Method cards (4):**
    1. Place five clean tubes in the rack: dilute HCl, vinegar, NaOH solution, lime juice, distilled water.
    2. Test each with red and blue litmus and record the colours.
    3. Add 2 drops of methyl orange to a fresh sample of each tube, then 2 drops of phenolphthalein to another set, and record.
    4. Classify each liquid as acid, alkali or neutral and match the unlabelled bottles.
  - **Scene (`bench`):** `SceneKit.createStage`; parts `rack`, `tubeHCl`, `tubeVinegar`, `tubeNaOH`, `tubeLime`, `tubeWater`, `litmusRed`, `litmusBlue`, `dropperMO`, `dropperPP`, `zoboBottle`. Controls: choose indicator, **Drop**, **Reset**, and a "home-made zobo" toggle. Each tube's colour comes from the kit's pH-to-colour table. Emits `l1:bench` per test and `l1:bench-done` after all five liquids are tested with both indicators.
  - **Results table (`#results-table`):** Liquid · red litmus · blue litmus · methyl orange · phenolphthalein · verdict (acid / alkali / neutral).
  - **Expected results (`#expected`):** HCl and lime juice: blue litmus red, methyl orange red, phenolphthalein colourless. Vinegar: methyl orange red (it is acidic enough), phenolphthalein colourless. NaOH: red litmus blue, methyl orange yellow, phenolphthalein pink. Water: litmus unchanged (purple), methyl orange yellow-orange, phenolphthalein colourless. Zobo: red in the acid tube, greenish-blue in soapy water, green to yellow-green in strong NaOH (record what you see). Note: methyl orange is yellow in water and in alkali, so it cannot separate those two; phenolphthalein separates them. The unlabelled jerrycan liquid turns phenolphthalein pink: alkali.
  - **Precautions (past tense):** goggles were worn · nothing was tasted or smelled directly · a clean dropper was used for each liquid · only 2 drops of indicator were added · the NaOH solution was handled with care and spills were washed at once.
  - **Sources of error:** a dirty dropper carried acid into an alkali · too much indicator gave a muddy colour · a colour judged by eye under poor light.
  - **Analysis questions (5, locked):** Which two indicators did you need to tell all five liquids apart? · Why did methyl orange fail to tell water from NaOH? · What colour does phenolphthalein show in vinegar, and what does that tell you about its alkalinity? · Is a liquid that turns zobo green safe to taste? (no; alkali can burn) · What does an indicator tell you, and what can it not tell you?

#### 3. Make Sense · Concepts & 3D Zoom (15 min)
- **Definitions (`#concepts`):** an *acid* is a substance that releases hydrogen ions (H⁺, in water as H₃O⁺) and turns blue litmus red; an *alkali* is a base that dissolves in water and releases hydroxide ions (OH⁻), turning red litmus blue; a *salt* is a compound whose positive ion came from a base (a metal or NH₄⁺) and whose negative ion came from an acid; *neutralisation* is the reaction of an acid with a base to form a salt and water; an *indicator* is a dye whose colour depends on the acidity of the solution.
- **Equations (`.eq`):** `HCl + NaOH → NaCl + H₂O` · `H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O` · `2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂` · `H⁺ + OH⁻ → H₂O` (ionic).
- **`.callout.big`:** the colour change says which side of neutral the liquid is on. It does not say how much acid or alkali is in it. For that we need a measurement: a titration.
- **Comparison table (`#props-table`):** methyl orange, methyl red, phenolphthalein against colour in acid, colour in alkali, approximate range, best pair (strong/strong, strong acid/weak base, weak acid/strong base).
- **pH Explorer (`#ph-explorer`):** tap pH pins `1, 3, 5, 7, 9, 11, 13`; read each indicator's colour and the word acid / neutral / alkali.
- **3D Zoom (`#zoom`, scene key `zoom`, kit `titration-zoom` `ions`):** a beaker at particle level with an acid (H₃O⁺ and Cl⁻), an alkali (Na⁺ and OH⁻) and water; **Mix** pairs H₃O⁺ with OH⁻ into water while Na⁺ and Cl⁻ stay as the salt; counters: H⁺ left, OH⁻ left, water formed, salt ions.

#### 4. Apply · Worked Examples, The Bridge & Quiz (20 min)
- **Worked Example 1 (formula masses of the unit's compounds, 3 steps):** Find the molar mass `M` of NaOH, HCl and H₂SO₄ (H 1, O 16, Na 23, S 32, Cl 35.5).
  1. NaOH: `M = 23 + 16 + 1 = 40 g mol⁻¹`.
  2. HCl: `M = 1 + 35.5 = 36.5 g mol⁻¹`.
  3. H₂SO₄ has four oxygens: `4 × 16 = 64 g mol⁻¹`, then `M = 2 + 32 + 64 = 98 g mol⁻¹`.
  - **Answer:** `40`, `36.5` and `98 g mol⁻¹`.
- **Worked Example 2 (writing a neutralisation equation, 4 steps):** Write the balanced equation for sulfuric acid with sodium hydroxide. (1) Name the salt: sodium sulfate, Na₂SO₄. (2) Write the unbalanced skeleton `H₂SO₄ + NaOH → Na₂SO₄ + H₂O`. (3) Two sodium ions are needed, so `2NaOH`. (4) Count hydrogen and oxygen: `H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O`. **Answer:** acid : alkali = `1 : 2`.
- **Worked Example 3 (reading a colour table, 3 steps):** A bottle turns methyl orange yellow and phenolphthalein pink. (1) Yellow methyl orange means pH above about 4.4. (2) Pink phenolphthalein means pH above about 8.3 (fully pink by about 10). (3) Both together mean the liquid is an alkali. **Answer:** alkaline (the jerrycan).
- **Worked Example 4 (ions in neutralisation, 3 steps):** A strong acid and a strong alkali are mixed. Which ions form water and which stay as the salt? (1) The ions in the acid are H⁺ and Cl⁻. (2) The ions in the alkali are Na⁺ and OH⁻. (3) H⁺ joins OH⁻ to form H₂O; Na⁺ and Cl⁻ remain dissolved as NaCl. **Answer:** `H⁺ + OH⁻ → H₂O`.
- **The Bridge (`#bridge`):** label the three unlabelled bottles in Mama Sade's yard from the colours: the jerrycan liquid turns phenolphthalein pink (alkali), Mama Kemi's liquid turns methyl orange red (acid), the third gives no change (neutral). `.callout.big#big-idea`: *an indicator sorts liquids into sides of neutral; to say how strong, we must measure.* Verdict card: the jerrycan is an alkali; the strength is still unknown.
- **Quiz (`#quiz`), 12 topics (from `03-questions.md`):** properties of acids and alkalis · ions released by acids and alkalis · definition of a salt · litmus colours · methyl orange colours · phenolphthalein colours · indicator choice for a simple case · word equation for neutralisation · balanced equation (H₂SO₄ with NaOH) · acid with carbonate (CO₂ released) · formula masses · why a colour change is not a measurement.

#### 5. Reflect & Assignment (10 min + 40 min home)
- **I can (1–4):** name the colour of each indicator in acid and alkali · write a balanced neutralisation equation · explain neutralisation as `H⁺ + OH⁻ → H₂O` · classify liquids as acid, alkali or neutral from test results · calculate a molar mass.
- **Exit ticket (`.aq`, 2 marks):** Find the molar mass of Na₂CO₃. Locked solution: `2 × 23 = 46 g mol⁻¹`, `3 × 16 = 48 g mol⁻¹`, then `M = 46 + 12 + 48 = 106 g mol⁻¹`.
- **Blank-page recall (`#recall-box`, 6 points):** definition of acid, alkali, salt · three indicator colours · neutralisation equation · ionic equation · two precautions for handling alkali · what an indicator cannot tell you.
- **Home Assignment (`#assignment`):**
  - **Part A (practical home investigation, 0 marks, safety first):** make a zobo or hibiscus extract at home, test lime juice, vinegar-type sour water, soapy water and plain water with it, and record the colours in a table. No caustic soda at home; no tasting of unknown liquids.
  - **Part B (30 marks, written; `b1`–`b8`, locked model solutions with examiner notes):** b1 (4) classify eight liquids by given test results · b2 (4) indicator colours table · b3 (4) word and balanced equations for three neutralisations · b4 (4) ionic equation and spectator ions · b5 (4) formula masses of four compounds · b6 (4) acid with carbonate and the test for CO₂ · b7 (3) why a colour change is not a measurement · b8 (3) home-made indicator reasoning. Total 30.
- **Teacher notes (`#teacher-notes`):** timetable as in the shared shell. Competences: **L1** (predict a colour before dropping), **L2** (activity: students name the household liquids from their own kitchens, such as zobo, lime juice, Mama Kemi's ogi water and soap water, in their own words and in Yoruba, Igbo or Hausa as well as English, and say which they expect to be acid), **L3** (safe handling of caustic soda, never taste or smell chemicals, goggles), **L4** (read a colour table and write an equation), **L5** (use the virtual bench). Support: colour-table card. Stretch: why phenolphthalein does not change for acids of different strength.

---

### LESSON 02: The Mole and Concentration — Making a Standard Solution
- **Folder:** `html/lessons/lesson-02/` · **Duration:** 80 min · **Competences:** L1, L3, L4, L6
- **Guiding question:** How do we turn "strong" into a number, and how do we weigh and dissolve exactly?
- **Objectives:**
  1. **01** · Use the mole and `n = m/M`.
  2. **02** · Use `C = n/V` with `V` in `dm³` (converting from `cm³` by `÷ 1000`).
  3. **03** · Convert between `g dm⁻³` and `mol dm⁻³`.
  4. **04** · Describe how a standard solution is prepared and which steps protect the exact mass and the exact volume.
  5. **05** · Use `C₁V₁ = C₂V₂` for dilution.

#### 0. Do Now (5 min, `from: 1`)
1. **Q:** What is the product of an acid with an alkali? **A:** A salt and water. *(Revisit Lesson 1 →)*
2. **Q:** Write the formula of sulfuric acid and say how many H⁺ one formula unit releases. **A:** `H₂SO₄`; two. *(Revisit Lesson 1 →)*
3. **Q:** What colour is phenolphthalein in alkali? **A:** Pink. *(Revisit Lesson 1 →)*
4. **Q:** What is the molar mass of NaOH? **A:** `23 + 16 + 1 = 40 g mol⁻¹`. *(Revisit Lesson 1 →)*

#### 1. Wonder · Story & Wonder Wall (10 min)
- **3D Story (`story.js`), Set 1 then Set 2:**
  1. `who: "sade"`: pouring pellets from a sack into the jerrycan. "A handful for a small bucket, two handfuls for a big one. That is how my mother did it."
  2. `who: "tobi"`: "Mama, but how strong is a handful? Your soap is different every week."
  3. `who: "ayo"` (Set 2): at the balance, puts a weighing boat on the pan and tares it. "To a chemist 'strong' is a number: how many moles in each cubic decimetre."
  4. `who: "ayo"`: the balance reads `4.00 g`. "This much NaOH is `0.100 mol`. Dissolve it and make the volume exactly `250 cm³`, and the strength is fixed."
  5. `who: "uche"`: "Then just pour the pellets into the jerrycan until the line!" Ayo shakes his head: "The jerrycan has no line, and water added later dilutes it."
  6. `who: "ayo"`: "A volumetric flask has one line on a thin neck. That is how we get an exact volume."
- **Wonder Wall prompt:** *How would you make a liquid whose strength is known exactly, using only a balance and a flask?* Seeds: "Weigh exactly and fill to the line (Tobi)" · "Does dissolving change the volume? (Uche)" · "How can pellets that soak up water be weighed exactly? (Sade)" · "Is 0.4 per litre the same as 16 g per litre? (Kemi)".

#### 2. Investigate · Sort Game & Virtual Bench (25 min)
- **2A Sort (`#sort`):** *Which step protects the mass, which the volume, and which neither?* Bins (3): `mass` · `volume` · `neither`. Items (10): weighed the boat first and tared the balance → `mass` · transferred the pellets quickly to the beaker (they soak up water) → `mass` · rinsed the weighing boat into the beaker → `mass` · let the hot solution cool before filling → `volume` · rinsed the beaker and funnel into the flask → `mass` · filled to the line with a dropper for the last few drops → `volume` · read the bottom of the meniscus at the mark at eye level → `volume` · stoppered and inverted the flask to mix (the volume is not topped up afterwards) → `neither` · wrote the date on the flask label → `neither` · washed the stirring rod into the beaker → `mass`.
- **2B Virtual Bench (`#practical`, scene key `bench`, 3D Three.js, NEW kit `titration-bench`, `standard` mode):**
  - **Method cards (4):**
    1. Weigh `5.30 g` of dried anhydrous Na₂CO₃ (kept in a stoppered bottle) in a boat on the balance; record to `0.01 g`.
    2. Dissolve it in a little distilled water in a beaker, then pour it through a funnel into the `250 cm³` volumetric flask, rinsing the boat, beaker and funnel into the flask.
    3. Add distilled water until the liquid is a centimetre below the line, then use the dropper until the bottom of the meniscus sits on the mark at eye level.
    4. Stopper the flask and invert it ten times; calculate `n`, `C` in `mol dm⁻³` and in `g dm⁻³`.
  - **Scene (`bench`):** parts `balance`, `boat`, `spatula`, `beaker`, `funnel`, `volFlask`, `mark`, `washBottle`, `dropper`, `stopper`, `meniscus`. Controls: mass to weigh, solid (Na₂CO₃ / NaOH pellets), **Dissolve**, **Transfer**, **Rinse**, **Fill**, **Invert**, **Reset**; the display shows `n`, `C` (mol dm⁻³) and `ρ` (g dm⁻³) from the model, and error flags `overshoot` (liquid above the mark), `boatNotRinsed` and `hotSolution`. Emits `l2:bench` and `l2:bench-done` after one clean preparation and one flagged one.
  - **Results table (`#results-table`):** Solid · mass `m / g` (2 d.p.) · `M / g mol⁻¹` · `n / mol` (3 s.f.) · `V / dm³` · `C / mol dm⁻³` · `ρ / g dm⁻³`.
  - **Expected results (`#expected`):** Na₂CO₃ `5.30 g`, `M = 106`, `n = 0.0500 mol`, `V = 0.250 dm³`, `C = 0.200 mol dm⁻³`, `ρ = 21.2 g dm⁻³`. NaOH pellets `4.00 g`: `0.100 mol`, `0.400 mol dm⁻³`, `16.0 g dm⁻³`, but the bench states that pellets are not a primary standard: they are hygroscopic (they soak up water and carbon dioxide), so the true NaOH amount is less than the balance suggests. Dried Na₂CO₃ takes up very little moisture, so its weighed mass is the true mass. The `0.200 mol dm⁻³` carbonate stock is diluted (for example `25.0 cm³` to `100 cm³`, giving `0.0500 mol dm⁻³`) before it checks an acid, so a `25.0 cm³` portion needs under `50 cm³` of `0.100 mol dm⁻³` HCl. A flagged run (liquid above the mark by `2 cm³`) shows a concentration about `0.8 %` too low.
  - **Precautions (past tense):** the pellets were weighed quickly and the sack kept closed · the balance was tared with the boat on it · the solution was cooled before it was made up to the mark · the boat, beaker and funnel were rinsed into the flask · the meniscus was read at eye level · the flask was inverted to mix.
  - **Sources of error (with direction):** liquid above the mark gave a solution that was too dilute (concentration too low) · pellets that had absorbed water made the true mass of NaOH too low, so the solution was weaker than calculated · an unrinsed boat left solid behind, so the concentration came out too low.
  - **Analysis questions (5, locked):** Why is Na₂CO₃ a better standard than NaOH pellets? · Why was the boat rinsed into the beaker? · Why must the solution be cool when made up to the mark? · What happens to the concentration if the liquid goes above the line? · Why is `0.400 mol dm⁻³` the same strength as `16.0 g dm⁻³`?

#### 3. Make Sense · Concepts & 3D Zoom (15 min)
- **Definitions (`#concepts`):** a *mole* is a counting unit, like a dozen but far larger: one mole is `6.02 × 10²³` particles of anything; *molar mass* `M` is the mass of one mole (`g mol⁻¹`); *amount concentration* `C` is moles per `dm³` of solution (`mol dm⁻³`); *mass concentration* `ρ` is grams per `dm³` (`g dm⁻³`); a *standard solution* is one whose concentration is known accurately.
- **Equations (`.eq`):** `n = m/M` · `C = n/V` (`V` in `dm³`) · `ρ = C × M` · `1 dm³ = 1000 cm³` · `C₁V₁ = C₂V₂` (dilution: the moles do not change).
- **`.callout.big`:** `1 dm³` is `1000 cm³`, so `250 cm³` is `0.250 dm³`. Moles per dm³ and grams per dm³ differ only by the molar mass.
- **Comparison table (`#props-table`):** `mol dm⁻³` against `g dm⁻³`: symbol, unit, how found, example (`0.400` against `16.0`), what the exam asks.
- **Concentration Explorer (`#ph-explorer`):** pins for NaOH `0.100`, `0.200`, `0.400 mol dm⁻³` and Na₂CO₃ `0.0500`, `0.200 mol dm⁻³`; read `ρ` and the mass in `250 cm³`.
- **3D Zoom (`#zoom`, scene key `zoom`, kit `titration-zoom` `flask-neck`):** the volumetric flask neck cut away with the meniscus on the mark and solute ions spreading evenly; **Dilute** pours `25.0 cm³` of stock into `250 cm³` and shows ten times fewer particles per cm³ while the total number of particles is unchanged. Counters: ions per cm³, total particles, `C`.

#### 4. Apply · Worked Examples, The Bridge & Quiz (20 min)
- **Worked Example 1 (mass for a standard solution, 3 steps):** How much anhydrous Na₂CO₃ (`M = 106 g mol⁻¹`) makes `250 cm³` of `0.200 mol dm⁻³` solution?
  1. Volume in dm³: `250 cm³ = (250 ÷ 1000) dm³ = 0.250 dm³`.
  2. Moles: `n = 0.200 × 0.250 = 0.0500 mol`.
  3. Mass: `m = 0.0500 × 106 = 5.30 g`.
  - **Answer:** `5.30 g`.
- **Worked Example 2 (concentration of the pellet solution, 3 steps):** Mama Sade means to dissolve `4.00 g` of NaOH (`M = 40 g mol⁻¹`) and make it up to `250 cm³`. What strength is that in `mol dm⁻³` and `g dm⁻³`?
  1. Moles: `n = 4.00 ÷ 40 = 0.100 mol`.
  2. Concentration: `C = 0.100 ÷ 0.250 = 0.400 mol dm⁻³`.
  3. Mass concentration: `ρ = 0.400 × 40 = 16.0 g dm⁻³`.
  - **Answer:** `0.400 mol dm⁻³` = `16.0 g dm⁻³`. Note: this holds only if the pellets are pure; Lesson 05 tests that.
- **Worked Example 3 (converting between units, 3 steps):** (a) A jerrycan liquid is `0.0800 mol dm⁻³` NaOH: express it in `g dm⁻³`. (b) A sulfuric acid solution is `4.90 g dm⁻³`: express it in `mol dm⁻³`.
  1. (a) `ρ = 0.0800 × 40 = 3.20 g dm⁻³`.
  2. (b) `C = 4.90 ÷ 98 = 0.0500 mol dm⁻³`.
  3. Check (b) the other way: `0.0500 × 98 = 4.90 g dm⁻³`.
  - **Answer:** `3.20 g dm⁻³` and `0.0500 mol dm⁻³`.
- **Worked Example 4 (dilution, 3 steps):** `25.0 cm³` of the `0.400 mol dm⁻³` solution is made up to `250 cm³` with water. Find the new concentration, then the volume of stock needed to make `100 cm³` of `0.100 mol dm⁻³`.
  1. `C₂ = (0.400 × 25.0) ÷ 250 = 10.0 ÷ 250 = 0.0400 mol dm⁻³`.
  2. `V₁ = (0.100 × 100) ÷ 0.400 = 10.0 ÷ 0.400 = 25.0 cm³`.
  3. Moles unchanged check: `0.400 × 0.0250 = 0.0100 mol`, the same as `0.0400 × 0.250 = 0.0100 mol`.
  - **Answer:** `0.0400 mol dm⁻³`; `25.0 cm³`.
- **The Bridge (`#bridge`):** Mama Sade's "a handful" cannot be repeated, and pellets that soak up water cannot even be weighed exactly. Work out how much real NaOH she needs for a stated strength, and see why a chemist uses a primary standard first. `.callout.big#big-idea`: *a number needs a measured mass, a measured volume and a known molar mass, and a measured solution then measures every other solution.*
- **Quiz (`#quiz`), 12 topics:** mole definition · `n = m/M` · `M` of a compound · `C = n/V` · `cm³` to `dm³` · `g dm⁻³` to `mol dm⁻³` · `mol dm⁻³` to `g dm⁻³` · mass needed for a standard solution · why a primary standard · dilution `C₁V₁ = C₂V₂` · steps of making a standard solution · effect of overshooting the mark.

#### 5. Reflect & Assignment (10 min + 40 min home)
- **I can (1–4):** convert `cm³` to `dm³` · use `n = m/M` · use `C = n/V` · convert between `g dm⁻³` and `mol dm⁻³` · describe preparation of a standard solution with reasons.
- **Exit ticket (2 marks):** Find the concentration in `mol dm⁻³` of `2.00 g` of NaOH in `500 cm³`. Locked solution: `n = 2.00 ÷ 40 = 0.0500 mol`, `500 cm³ = (500 ÷ 1000) dm³ = 0.500 dm³`, `C = 0.0500 ÷ 0.500 = 0.100 mol dm⁻³`.
- **Blank-page recall:** definitions of `n`, `M`, `C`, `ρ` · the conversion `cm³` to `dm³` · the preparation steps · `C₁V₁ = C₂V₂` · why NaOH pellets are not a primary standard · the effect of overshooting.
- **Home Assignment (`#assignment`):**
  - **Part A (practical home investigation, 0 marks):** dissolve `5 g` and `10 g` of sugar or salt (kitchen scale) in one litre of water each and write each strength in `g dm⁻³` (written `ρ` here; some books write `c`, and `ρ` is also the density symbol in physics); predict which tastes stronger and taste a little only from clean cups and only if the water is safe to drink; no chemical products.
  - **Part B (30 marks, `b1`–`b8`):** b1 (4) molar masses and moles from mass · b2 (4) mass of solute for a stated `C` and `V` · b3 (4) `C` from mass and volume, in both units · b4 (4) `g dm⁻³` ↔ `mol dm⁻³` for three compounds · b5 (4) preparation of a standard solution, listed in past tense with reasons · b6 (4) dilution of a stock to a stated volume · b7 (3) effect of overshoot and of an unrinsed boat on the concentration · b8 (3) why a pellet solution is not a standard. Total 30.
- **Teacher notes:** timetable as in the shell. Competences: **L1** (check by running the chain backwards), **L3** (hot solution on dissolving NaOH, never touch pellets), **L4** (move between mass, moles and concentration), **L6** (a soap maker's quality-control step). Support: a conversion ladder card. Stretch: the effect of `1 %` water in pellets on `C`.

---

### LESSON 03: The Titration Practical — Apparatus, Technique & End-point
- **Folder:** `html/lessons/lesson-03/` · **Duration:** 80 min · **Competences:** L1, L3, L4, L5
- **Guiding question:** How do we add just enough liquid, one drip at a time, and see exactly when to stop?
- **Objectives:**
  1. **01** · Name each piece of titration apparatus and say what it does.
  2. **02** · Carry out the correct preparation: rinse, fill, remove the air bubble, pipette, add indicator.
  3. **03** · Perform a titration to the first permanent colour change and record readings to `2 d.p.`
  4. **04** · Tabulate rough and accurate titres, choose concordant titres and find their mean.
  5. **05** · Say which colour change to expect, and why, for each indicator and each solution in the burette.

#### 0. Do Now (5 min, `from: 1, 2`)
1. **Q:** What is a standard solution? **A:** One whose concentration is known accurately. *(Revisit Lesson 2 →)*
2. **Q:** Convert `25.0 cm³` to `dm³`. **A:** `25.0 cm³ = (25.0 ÷ 1000) dm³ = 0.0250 dm³`. *(Revisit Lesson 2 →)*
3. **Q:** Find the moles in `0.0250 dm³` of `0.100 mol dm⁻³` solution. **A:** `0.100 × 0.0250 = 0.00250 mol`. *(Revisit Lesson 2 →)*
4. **Q:** Give the colour of phenolphthalein in alkali. **A:** Pink. *(Revisit Lesson 1 →)*

#### 1. Wonder · Story & Wonder Wall (10 min)
- **3D Story (`story.js`), Set 2:**
  1. `who: "tobi"`: standing at the bench with a jerrycan sample. "The jerrycan is an alkali. Now how do I measure how strong?"
  2. `who: "ayo"`: points to the burette and pipette. "We use something we know, the standard `0.100 mol dm⁻³` HCl, and we count how much of it just cancels a known volume of the unknown."
  3. `who: "uche"`: "So pour acid in until it changes colour and then we stop." Ayo smiles: "Too fast: you will fly past the point. We go slowly, drop by drop."
  4. `who: "ayo"`: pipettes `25.0 cm³` of the jerrycan liquid into a flask on a white tile, adds two drops of methyl orange; the liquid is yellow. "Watch the colour as the acid lands."
  5. `who: "tobi"`: swirls and opens the tap; each drip makes a short orange streak that vanishes. Near the end the streak stays a moment. "It is nearly there."
  6. `who: "ayo"`: "The first colour that stays for half a minute: that is the end-point. Read the burette and write it down."
- **Wonder Wall prompt:** *Why must the acid be added drop by drop near the end, and how do we know exactly when to stop?* Seeds: "Add a lot at first then slow down (Tobi)" · "Does the flask need to be dry? (Uche)" · "What if there is air in the tube? (Kemi)" · "Why a white tile? (Sade)".

#### 2. Investigate · Sort Game & Virtual Bench (25 min)
- **2A Sort (`#sort`):** *Is this step right, wrong, or only optional?* Bins (3): `do` · `dont` · `optional`. Items (10): rinse the burette with the acid it will hold → `do` · rinse the pipette with the alkali it will draw → `do` · rinse the conical flask with distilled water → `do` · rinse the conical flask with the alkali → `dont` · leave the funnel in the burette during the titration → `dont` · remove the air bubble from the burette jet → `do` · read the bottom of the meniscus at eye level → `do` · place the flask on a white tile → `do` · add the indicator to the burette → `dont` · run a rough titration first → `optional` (recommended).
- **2B Virtual Bench (`#practical`, scene key `bench`, 3D Three.js, NEW kit `titration-bench`, `titrate` mode):**
  - **Method cards (4):**
    1. Rinse the burette with a little `0.100 mol dm⁻³` HCl, fill it, run a little out so the jet is full and bubble-free, remove the funnel and record the initial reading to the nearest `0.05 cm³`.
    2. Rinse the pipette with the jerrycan liquid; with the filler, draw it to the mark and run exactly `25.0 cm³` into a conical flask (rinsed with distilled water only); add 2 drops of methyl orange.
    3. Add acid from the burette while swirling, quickly for a rough titre, then drop by drop near the end-point to the first permanent colour change (yellow to orange); record the final reading.
    4. Repeat until two or more titres agree within `0.10 cm³`, then tabulate and find the mean.
  - **Scene (`bench`):** parts `burette`, `tap`, `jet`, `meniscus`, `pipette`, `filler`, `flask`, `tile`, `indicator`, `funnel`, `washBottle`, `clamp`. Controls: **Rinse**, **Fill**, **Run to jet**, **Pipette 25.0**, **Add indicator**, tap (**Slow / Fast / Single drop**), **Swirl**, **Read**, **Record**, **Reset**, and indicator choice (methyl orange / phenolphthalein). The liquid colour is computed from the model; a faint orange streak appears per drop; the end-point is detected when the colour stays for 30 s. Emits `l3:bench` per titration and `l3:bench-done` after a rough and at least two accurate titres within `0.10 cm³`.
  - **Results table (`#results-table`):** Titration (rough, 1, 2, 3) · final reading `/ cm³` · initial reading `/ cm³` · titre `/ cm³` (all 2 d.p.) · colour at end-point.
  - **Expected results (`#expected`):** rough `20.80 cm³` (overshot); accurate `20.10`, `20.00`, `20.10 cm³`; concordant; mean `20.07 cm³`. Phenolphthalein would turn the same alkali colourless at the same end-point (the other way round: from pink to colourless). The class value, `20.00 cm³`, is Mr Ayo's titre used in Lesson 04.
  - **Precautions (past tense):** the burette and pipette were rinsed with the solutions they held, the flask with distilled water only · the funnel was removed and the jet filled before the initial reading · the pipette was filled to the mark with the filler (never by mouth) · the flask was swirled all the time and placed on a white tile · the acid was added drop by drop near the end-point · readings were taken at eye level at the bottom of the meniscus · a rough titration was done first and the titration repeated.
  - **Sources of error (with direction):** an air bubble in the jet made the titre too high · overshooting the end-point made the titre too high · a wet burette diluted the acid and made the titre too high · reading the meniscus from the wrong eye level made the reading too high or too low.
  - **Analysis questions (5, locked):** Why was the flask rinsed only with distilled water? · Why was the first titration treated as a rough guide? · What does "first permanent colour change" mean? · Why were two or three titres within `0.10 cm³` needed? · Which solution was in the burette, and why does that matter for the colour change?

#### 3. Make Sense · Concepts & 3D Zoom (15 min)
- **Definitions (`#concepts`):** *titration* is adding one solution from a burette to a measured volume of another until the reaction is just complete. *Titre* is the volume delivered from the burette (`final − initial`). *End-point* is the point at which the indicator changes colour. *Concordant titres* are titres that agree within a small tolerance (about `0.10 cm³`). *Aliquot* is the measured volume taken by pipette. *Equivalence point* is the point where acid and alkali have been mixed in exactly the ratio of the balanced equation; the end-point is where the chosen indicator changes colour, and a good indicator makes the two almost the same. **Rule for choosing an indicator:** its colour-change range must lie inside the steep part of the curve for that pair (strong acid with strong alkali: methyl orange or phenolphthalein, equivalence about pH 7; HCl with Na₂CO₃: methyl orange; ethanoic acid with NaOH: phenolphthalein, equivalence about pH 8.7). Practised in the Lesson 06 bridge.
- **Equations (`.eq`):** `titre = final − initial` · `mean = (sum of concordant titres) ÷ (number of concordant titres)` · `n = C × V` (`V` in `dm³`).
- **Indicator colour table (`.tbl`):** burette contents and flask contents against indicator and colour change: acid in burette with methyl orange: yellow to orange (first permanent orange); acid in burette with phenolphthalein: pink to colourless; alkali in burette with phenolphthalein: colourless to faint pink; alkali in burette with methyl orange: red to orange. `[VERIFY]` against the board wording.
- **`.callout.big`:** the colour at the end-point depends on which solution is in the burette. Write down what changes to what, in that direction.
- **Comparison table (`#props-table`):** burette · pipette · volumetric flask · conical flask · white tile · filler: what each measures, accuracy, how it is rinsed.
- **Position Explorer (`#pos-explorer`):** pins at burette readings `0.00`, `10.00`, `19.50`, `20.00`, `20.50 cm³` for the jerrycan titration: colour of the flask, moles of acid added, and whether the end-point has been passed.
- **3D Zoom (`#zoom`, scene key `zoom`, kit `titration-zoom` `meniscus`):** the burette scale under a lens at eye level with the dark meniscus band; a drop falling at the end-point; the indicator molecule shown in its two forms (yellow ionised and red un-ionised for methyl orange), with the ratio shifting as H⁺ is added. Counters: reading (`0.05 cm³` steps), drops added, `n` of acid.

#### 4. Apply · Worked Examples, The Bridge & Quiz (20 min)
- **Worked Example 1 (titre from readings, 3 steps):** A burette reads `0.35 cm³` at the start and `20.35 cm³` at the end-point. Find the titre.
  1. Subtract the initial reading from the final reading.
  2. `V = 20.35 − 0.35 = 20.00 cm³`.
  3. Write it to two decimal places.
  - **Answer:** `20.00 cm³`.
- **Worked Example 2 (the mean of concordant titres, 4 steps):** Tobi's readings are rough `20.80`, then `20.10`, `20.00` and `20.10 cm³`. Find the mean titre.
  1. Reject the rough titre `20.80`, which was overshot.
  2. Check agreement: the three accurate titres are within `0.10 cm³`.
  3. Add them: `20.10 + 20.00 + 20.10 = 60.20 cm³`.
  4. Mean: `(20.10 + 20.00 + 20.10) ÷ 3 = 60.20 ÷ 3 = 20.07 cm³`.
  - **Answer:** `20.07 cm³`.
- **Worked Example 3 (moles of acid delivered, 3 steps):** At the end-point `20.00 cm³` of `0.100 mol dm⁻³` HCl has been added. Find the moles of HCl delivered.
  1. Convert: `20.00 cm³ = (20.00 ÷ 1000) dm³ = 0.02000 dm³`.
  2. Moles: `n = 0.100 × 0.02000 = 0.00200 mol`.
  3. State: the flask now holds `0.00200 mol` of NaOH that has just been neutralised.
  - **Answer:** `0.00200 mol`.
- **Worked Example 4 (the cost of one extra drop, 3 steps):** One drop is about `0.05 cm³`. Find the percentage error in a `20.00 cm³` titre if one extra drop is added past the end-point.
  1. Fraction: `0.05 ÷ 20.00 = 0.0025`.
  2. Percentage: `(0.05 ÷ 20.00) × 100 = 0.25 %`.
  3. Compare: this is small, but a whole `1 cm³` overshoot is `5.0 %`, which is why slow dropping near the end matters.
  - **Answer:** `0.25 %`.
- **The Bridge (`#bridge`):** run the practice titration of the jerrycan liquid against `0.100 mol dm⁻³` HCl, fill the table and give the mean. `.callout.big#big-idea`: *a good titre is one the whole class could repeat; the number we need is the mean of the concordant titres, and it still needs a calculation.* Verdict card: the jerrycan needs about `20 cm³` of acid per `25.0 cm³`; Lesson 04 turns that into a strength.
- **Quiz (`#quiz`), 12 topics:** apparatus names and uses · rinsing rules · why the funnel is removed · air bubble in the jet · why a white tile · reading the meniscus · end-point colour for each indicator and burette · definition of titre · concordant titres · mean of titres · reading to `0.05 cm³` · what a rough titration is for.

#### 5. Reflect & Assignment (10 min + 40 min home)
- **I can (1–4):** name each piece of apparatus and its role · give the rinsing rules and reasons · record a titre table to `2 d.p.` · find the mean of concordant titres · say which colour change to expect.
- **Exit ticket (2 marks):** Initial reading `1.10 cm³`, final `21.30 cm³`: find the titre. Locked solution: `V = 21.30 − 1.10 = 20.20 cm³`.
- **Blank-page recall:** rinsing rules · the steps of the titration in order · definition of end-point and titre · how the mean is chosen · two precautions with reasons · colour change for methyl orange.
- **Home Assignment (`#assignment`):**
  - **Part A (home investigation, 0 marks):** grate one level teaspoon of bar soap into `250 cm³` of warm water and let it cool. Put `5 cm³` in a clean cup, add 3 drops of zobo extract (the same 3 drops in every trial); it should turn green-blue or blue-grey (the shade varies with the petals and tap water, so write what you see). Using a needle-free syringe, add sour water (vinegar-type) drop by drop, swirling, and count the drops until the colour first turns red or pink and stays for 30 seconds. Soap with vinegar may go cloudy with white curds: look for the first stable pink-red, not a clear liquid. Do a rough trial, then two careful repeats, and take the mean of trials within one drop. Expect roughly 5 to 10 drops; the counts are illustrative only, so write your own. Nothing is tasted, soap stays away from eyes, and no bleach or toilet cleaners are used.
  - **Part B (30 marks, `b1`–`b8`):** b1 (4) name and describe the apparatus in a titration set-up · b2 (4) tabulate readings and find the titre · b3 (4) mean of concordant titres, rejecting the rough one · b4 (4) describe the procedure in the past tense · b5 (4) three precautions with reasons · b6 (4) end-point colour changes for four combinations · b7 (3) effect of an air bubble and of a wet burette · b8 (3) why the first titration is a guide. Total 30.
- **Teacher notes:** timetable as in the shell. Competences: **L1** (predict the colour change), **L3** (never pipette by mouth, goggles, spills), **L4** (move between the scale, the table and the mean), **L5** (operate the virtual tap and read the live meniscus). Tolerance for concordant titres is about `0.10 cm³` (some schemes allow `0.20`). Never mix bleach with any acid, including vinegar and toilet cleaners. Support: a pictured procedure strip. Stretch: sketch the shape of the titration curve and place the indicator band.

---

### LESSON 04: Titration Calculations I — Concentration from a Titre
- **Folder:** `html/lessons/lesson-04/` · **Duration:** 80 min · **Competences:** L1, L4, L5, L6
- **Guiding question:** How does a titre of `20.00 cm³` become the strength of the liquid in the jerrycan?
- **Objectives:**
  1. **01** · Write the balanced equation and read the mole ratio.
  2. **02** · Use `(CₐVₐ)/(C_bV_b) = nₐ/n_b` for 1:1, 1:2 and 2:1 cases.
  3. **03** · Solve the same question by moles, step by step, and check it against the formula.
  4. **04** · Give the answer in both `mol dm⁻³` and `g dm⁻³`.
  5. **05** · Say why `CₐVₐ = C_bV_b` fails unless the ratio is 1:1.

#### 0. Do Now (5 min, `from: 1, 2, 3`)
1. **Q:** Write the balanced equation for H₂SO₄ with NaOH. **A:** `H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O`. *(Revisit Lesson 1 →)*
2. **Q:** Find the moles in `25.0 cm³` of `0.0800 mol dm⁻³` solution. **A:** `n = (0.0800 × 25.0) ÷ 1000 = 2.00 ÷ 1000 = 0.00200 mol`. *(Revisit Lesson 2 →)*
3. **Q:** Which solution is rinsed into the conical flask? **A:** Neither; the flask is rinsed with distilled water only. *(Revisit Lesson 3 →)*
4. **Q:** Concordant titres `20.05`, `20.00`, `20.10 cm³`: what is the mean? **A:** `(20.05 + 20.00 + 20.10) ÷ 3 = 60.15 ÷ 3 = 20.05 cm³`. *(Revisit Lesson 3 →)*

#### 1. Wonder · Story & Wonder Wall (10 min)
- **3D Story (`story.js`), Set 2:**
  1. `who: "tobi"`: shows the titre table. "Twenty point zero zero. Is that the strength of the jerrycan?"
  2. `who: "uche"`: "It is twenty, so the liquid must be twenty something strong." Ayo raises an eyebrow.
  3. `who: "ayo"`: "Twenty cubic centimetres of acid. Of what strength, against how much alkali? One of those twenty is not a strength; it is a volume."
  4. `who: "ayo"`: writes `HCl + NaOH → NaCl + H₂O` on the board. "Count the particles. One acid cancels one alkali."
  5. `who: "tobi"`: "So the moles of acid I added equal the moles of alkali in the flask."
  6. `who: "ayo"`: "Yes. Now work out those moles from the acid, and divide by the `25.0 cm³` to get the jerrycan's strength."
- **Wonder Wall prompt:** *How could you turn a single volume reading from a burette into a concentration, and would the answer change if the acid were sulfuric?* Seeds: "Multiply the acid strength by the volume (Tobi)" · "Do I need the equation? (Uche)" · "What if two NaOH are needed per acid? (Sade)" · "Does it matter which is in the flask? (Kemi)".

#### 2. Investigate · Sort Game & Virtual Bench (25 min)
- **2A Sort (`#sort`):** *Which mole ratio?* Bins (3): `1:1` · `1:2 (acid:base)` · `2:1 (acid:base)`. Items (10): HCl with NaOH → `1:1` · HNO₃ with KOH → `1:1` · CH₃COOH with NaOH → `1:1` · H₂SO₄ with NaOH → `1:2 (acid:base)` · H₂SO₄ with KOH → `1:2 (acid:base)` · H₂SO₄ with NH₃ (to form (NH₄)₂SO₄) → `1:2 (acid:base)` · HCl with Na₂CO₃ (to NaCl, water and CO₂) → `2:1 (acid:base)` · HNO₃ with Na₂CO₃ → `2:1 (acid:base)` · HCl with Ca(OH)₂ → `2:1 (acid:base)` · HCl with KOH → `1:1`.
- **2B Virtual Bench (`#practical`, scene key `bench`, 3D Three.js, NEW kit `titration-bench`, `titrate` mode reading titres; plus calculation panel):**
  - **Method cards (4):**
    1. Choose the pair and write the balanced equation; read the mole ratio.
    2. Run (or load) the titration and read the titre.
    3. Enter the known concentration and volumes into the panel, and step through the formula route and the mole route side by side.
    4. Convert the answer to `g dm⁻³` with the molar mass and check by running the chain backwards.
  - **Scene (`bench`):** parts `burette`, `flask`, `equationBoard`, `ratioChips`, `panelFormula`, `panelMoles`. Controls: pair preset (HCl/NaOH · HCl/Na₂CO₃ · NaOH/H₂SO₄), titre entry, **Step formula**, **Step moles**, **Check**, **Reset**. The panel shows the ratio chip and, in two columns, each line of the working. Emits `l4:bench` per solved case and `l4:bench-done` after all three presets.
  - **Results table (`#results-table`):** Pair · ratio · titre `/ cm³` · `C` unknown `/ mol dm⁻³` (3 s.f.) · `ρ / g dm⁻³`.
  - **Expected results (`#expected`):** HCl/NaOH, titre `20.00 cm³`, `25.0 cm³` of jerrycan: `0.0800 mol dm⁻³`, `3.20 g dm⁻³`. HCl/Na₂CO₃, titre `22.50 cm³`: `0.0450 mol dm⁻³`, `4.77 g dm⁻³`. NaOH/H₂SO₄, `30.00 cm³` of `0.100 mol dm⁻³` for `25.0 cm³`: `0.0600 mol dm⁻³`, `5.88 g dm⁻³`. Tobi's own mean titre of `20.07 cm³` gives `0.0803 mol dm⁻³`, which agrees with the class value `0.0800 mol dm⁻³` to within `0.4 %`, inside the `0.10 cm³` tolerance.
  - **Precautions (past tense):** the equation was balanced before the ratio was read · the units of volume were converted or kept the same on both sides · the mean of concordant titres only was used · working was set out line by line.
  - **Sources of error (with direction):** using `CₐVₐ = C_bV_b` for a 1:2 or 2:1 case gave an answer wrong by the factor 2 · using the molar mass of the wrong compound gave the wrong `ρ` · using the rough titre in the mean gave an answer too high.
  - **Analysis questions (5, locked):** Why must the equation be written first? · How does the formula route agree with the mole route? · Which solution was the unknown in each case? · What happens to `C` if the mole ratio is inverted? · Why is the answer in `g dm⁻³` larger than in `mol dm⁻³` here?

#### 3. Make Sense · Concepts & 3D Zoom (15 min)
- **Definitions (`#concepts`):** the *mole ratio* is the ratio of acid moles to base moles in the balanced equation (`nₐ : n_b`). The *titration formula* is `(CₐVₐ)/(C_bV_b) = nₐ/n_b`, where `a` is the acid and `b` the base. The standard HCl on Mr Ayo's shelf is itself checked against the Na₂CO₃ standard from Lesson 02 (ratio `2 : 1`), which closes the thread that a measured solution measures every other. The *mole method* finds moles of the known (`n = C × V`), uses the ratio to find moles of the unknown, and divides by the volume of the unknown.
- **Equations (`.eq`):** `(CₐVₐ)/(C_bV_b) = nₐ/n_b` · `n = C × V` (`V` in `dm³`) · `ρ = C × M`.
- **`.callout.big`:** `CₐVₐ = C_bV_b` works only when the ratio is 1:1. For `H₂SO₄ + 2NaOH` the ratio is `1/2`; for `2HCl + Na₂CO₃` it is `2/1`.
- **Comparison table (`#props-table`):** pair · equation · `nₐ : n_b` · formula rearranged for the unknown base · formula rearranged for the unknown acid.
- **Ratio Explorer (`#pos-explorer`):** pins `1:1`, `1:2`, `2:1`: the formula's ratio factor and the particle picture.
- **3D Zoom (`#zoom`, scene key `zoom`, kit `titration-zoom` `ratio`):** counted particles: one HCl joins one NaOH; one H₂SO₄ joins two NaOH; two HCl join one Na₂CO₃; live counters of acid particles used, base particles used and the ratio. Add more acid and watch the leftover.

#### 4. Apply · Worked Examples, The Bridge & Quiz (20 min)
- **Worked Example 1 (the jerrycan, 1:1, formula route, 4 steps):** `25.0 cm³` of the jerrycan NaOH solution needs `20.00 cm³` of `0.100 mol dm⁻³` HCl. Find the concentration in `mol dm⁻³` and `g dm⁻³`. `HCl + NaOH → NaCl + H₂O`, ratio `1/1`.
  1. Rearrange the formula for the base: `C_b = (CₐVₐ) ÷ (V_b)` because the ratio is 1.
  2. `C_b = (0.100 × 20.00) ÷ 25.0 = 2.00 ÷ 25.0 = 0.0800 mol dm⁻³`.
  3. Mass concentration: `ρ = 0.0800 × 40 = 3.20 g dm⁻³`.
  4. Check by moles: `n(HCl) = (0.100 × 20.00) ÷ 1000 = 0.00200 mol`, then `C = 0.00200 ÷ 0.0250 = 0.0800 mol dm⁻³`.
  - **Answer:** `0.0800 mol dm⁻³` = `3.20 g dm⁻³`.
- **Worked Example 2 (2:1, Na₂CO₃ by HCl, 4 steps):** `25.0 cm³` of a Na₂CO₃ solution needs `22.50 cm³` of `0.100 mol dm⁻³` HCl. Find its concentration in both units. `2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂`, ratio `2/1`.
  1. Product of acid: `0.100 × 22.50 = 2.250`.
  2. Rearrange: `C_b = (CₐVₐ) ÷ (2 × V_b)` because `nₐ/n_b = 2`.
  3. `C_b = (0.100 × 22.50) ÷ (2 × 25.0) = 2.250 ÷ 50.0 = 0.0450 mol dm⁻³`.
  4. Mass concentration: `ρ = 0.0450 × 106 = 4.77 g dm⁻³`.
  - **Answer:** `0.0450 mol dm⁻³` = `4.77 g dm⁻³`.
- **Worked Example 3 (1:2, H₂SO₄ by NaOH, 4 steps):** `25.0 cm³` of a sulfuric acid solution is neutralised by `30.00 cm³` of `0.100 mol dm⁻³` NaOH. Find the acid concentration in both units. `H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O`, ratio `1/2`.
  1. Product of base: `0.100 × 30.00 = 3.00`.
  2. Rearrange: `Cₐ = (C_b × V_b) ÷ (2 × Vₐ)` because `nₐ/n_b = 1/2`.
  3. `Cₐ = (0.100 × 30.00) ÷ (2 × 25.0) = 3.00 ÷ 50.0 = 0.0600 mol dm⁻³`.
  4. Mass concentration: `ρ = 0.0600 × 98 = 5.88 g dm⁻³`.
  - **Answer:** `0.0600 mol dm⁻³` = `5.88 g dm⁻³`.
- **Worked Example 4 (volume needed, formula route, 3 steps):** What volume of `0.100 mol dm⁻³` HCl neutralises `25.0 cm³` of the `0.0450 mol dm⁻³` Na₂CO₃ solution?
  1. Ratio `2/1`, so `Vₐ = (2 × C_b × V_b) ÷ Cₐ`.
  2. `Vₐ = (2 × 0.0450 × 25.0) ÷ 0.100 = 2.25 ÷ 0.100 = 22.5 cm³`.
  3. This matches the titre of `22.50 cm³` in Example 2.
  - **Answer:** `22.5 cm³`.
- **The Bridge (`#bridge`):** find the strength of the jerrycan liquid: `0.0800 mol dm⁻³` (`3.20 g dm⁻³`). Mama Sade wanted `0.400 mol dm⁻³` from `4.00 g` in `250 cm³`; the jerrycan is much weaker because she diluted it. `.callout.big#big-idea`: *moles of the known times the equation's ratio gives moles of the unknown; divide by its volume to get its strength.* Verdict card: the first clue is a number, `0.0800 mol dm⁻³`.
- **Quiz (`#quiz`), 12 topics:** balanced equation for a pair · mole ratio from an equation · `CₐVₐ = C_bV_b` for 1:1 · formula with a 1:2 ratio · formula with a 2:1 ratio · mole route for a 1:1 case · concentration to `g dm⁻³` · volume of acid needed · titre to concentration (HCl/NaOH) · concentration of Na₂CO₃ · concentration of H₂SO₄ · common mole-ratio errors.

#### 5. Reflect & Assignment (10 min + 40 min home)
- **I can (1–4):** write the balanced equation and read the ratio · use the titration formula for 1:1 · use it for 1:2 and 2:1 · solve by the mole method · give the answer in both units.
- **Exit ticket (2 marks):** `25.0 cm³` of NaOH needs `15.00 cm³` of `0.100 mol dm⁻³` HCl. Find the concentration of the NaOH. Locked solution: `C_b = (0.100 × 15.00) ÷ 25.0 = 1.50 ÷ 25.0 = 0.0600 mol dm⁻³`.
- **Blank-page recall:** the formula · the three ratios · the mole route in four steps · the conversion to `g dm⁻³` · two common errors · the equation for each pair used.
- **Home Assignment (`#assignment`):**
  - **Part A (home investigation, 0 marks):** reading only, no experiments. Read the labels of three household products (vinegar, an antacid tablet pack, and toothpaste or baking soda), underline any acid or base you recognise, write the balanced equation you would use if each were titrated in the laboratory with HCl or NaOH, and write the mole ratio of acid to base under each.
  - **Part B (30 marks, `b1`–`b8`):** b1 (4) 1:1 concentration from a titre · b2 (4) 2:1 concentration from a titre · b3 (4) 1:2 concentration from a titre · b4 (4) the same question by moles, line by line · b5 (4) conversion to `g dm⁻³` · b6 (4) volume of acid needed · b7 (3) the effect of using `CₐVₐ = C_bV_b` for a 1:2 case · b8 (3) which solution is in the burette and why it matters. Total 30.
- **Teacher notes:** timetable as in the shell. Competences: **L1** (check by running the chain backwards), **L4** (equation, ratio, chain and table), **L5** (step the formula and moles side by side), **L6** (a lab technician reports a concentration). Support: ratio-chip card. Stretch: a ratio problem with Ca(OH)₂.

---

### LESSON 05: Titration Calculations II — Purity, Mixtures & Back-reasoning
- **Folder:** `html/lessons/lesson-05/` · **Duration:** 80 min · **Competences:** L1, L2, L4, L6, L7
- **Guiding question:** Was the "pure" bag really pure, and how strong is Mama Kemi's vinegar?
- **Objectives:**
  1. **01** · Scale a result from a `25.0 cm³` aliquot to the whole flask.
  2. **02** · Find the mass of the active compound and the percentage purity of an impure sample.
  3. **03** · Find the composition of a two-component mixture by difference.
  4. **04** · Find the original strength of a diluted sample (vinegar).
  5. **05** · Carry out the full chain with correct units and significant figures.

#### 0. Do Now (5 min, `from: 2, 3, 4`)
1. **Q:** State the titration formula. **A:** `(CₐVₐ)/(C_bV_b) = nₐ/n_b`. *(Revisit Lesson 4 →)*
2. **Q:** Find `n` in `0.250 dm³` of `0.180 mol dm⁻³`. **A:** `n = 0.180 × 0.250 = 0.0450 mol`. *(Revisit Lesson 2 →)*
3. **Q:** What is the mole ratio in `2HCl + Na₂CO₃`? **A:** `2 : 1`. *(Revisit Lesson 4 →)*
4. **Q:** What is an aliquot? **A:** The measured volume taken by pipette. *(Revisit Lesson 3 →)*

#### 1. Wonder · Story & Wonder Wall (10 min)
- **3D Story (`story.js`), Set 1 then Set 2:**
  1. `who: "sade"`: lifts the sack stamped "pure". "If the bag says pure, why is my soap so soft?"
  2. `who: "ayo"` (Set 2): weighs `2.00 g` of pellets, dissolves them and makes up to `250 cm³`. "We will measure how much of this is really caustic soda."
  3. `who: "tobi"`: pipettes `25.0 cm³` into a flask and titrates with `0.200 mol dm⁻³` HCl until the colour changes. The burette reads `22.50 cm³`. "It took twenty-two point five."
  4. `who: "uche"`: "Twenty-two point five of acid! So the sack is full of strong caustic soda!" Ayo: "Do not stop at the titre. The titre is a volume. Turn it into grams."
  5. `who: "kemi"`: walks in with her bottle. "Mine is sour water for my ogi. Can you tell how strong mine is?" Ayo: "Yes. But first dilute it tenfold, because it is too strong to titrate as it is."
  6. `who: "ayo"`: "Your vinegar was diluted from `10.0 cm³` to `100 cm³`, so the liquid we titrate is ten times weaker than the bottle. Multiply back by ten."
- **Wonder Wall prompt:** *If we titrate only `25.0 cm³` from a `250 cm³` flask, how do we find the mass in the whole flask, and how do we know what fraction of the weighed pellets is real NaOH?* Seeds: "Multiply by ten (Tobi)" · "Compare the mass found with the mass weighed (Uche)" · "What if the rest is something else that does not react? (Sade)" · "How do I undo my dilution? (Kemi)".

#### 2. Investigate · Sort Game & Virtual Bench (25 min)
- **2A Sort (`#sort`):** *Which line of working comes first, second or third?* Bins (3): `titration` (moles from the titration) · `scale` (scaling to the whole flask) · `final` (purity or composition). Items (10): `n(HCl) = C × V` for the titre → `titration` · apply the mole ratio to find the base moles in the aliquot → `titration` · `C_b = (CₐVₐ) ÷ V_b` → `titration` · multiply the aliquot moles by `250 ÷ 25.0` → `scale` · multiply `C_b` by the whole-flask volume in `dm³` → `scale` · multiply moles by `M` to get the mass → `final` · divide the found mass by the weighed mass → `final` · multiply by `100 %` → `final` · subtract from the sample mass to get the other component → `final` · multiply by the dilution factor to get the original strength → `scale`.
- **2B Virtual Bench (`#practical`, scene key `bench`, 3D Three.js, NEW kit `titration-bench`, `analysis` mode):**
  - **Method cards (4):**
    1. Weigh `2.00 g` of the sample, dissolve it and make it up to `250 cm³` in a volumetric flask.
    2. Pipette `25.0 cm³` into a conical flask, add 2 drops of methyl orange or phenolphthalein for the pellets and the mixture (HCl against NaOH), and phenolphthalein only for the vinegar (NaOH against ethanoic acid, equivalence about pH 8.7), then titrate.
    3. Find `C_b`, scale to the whole flask and find the mass of NaOH.
    4. Divide by the mass weighed and multiply by `100 %`; repeat with the mixture and the vinegar presets.
  - **Scene (`bench`):** parts `balance`, `volFlask`, `pipette`, `burette`, `flask`, `scaleBar`, `purityBar`. Controls: sample preset (**Pellets 2.00 g** · **NaOH + NaCl 5.00 g in 500 cm³** · **Vinegar 10.0 to 100 cm³**), **Dissolve**, **Pipette**, **Titrate**, **Show scale-up**, **Calculate**, **Reset**. The `scaleBar` shows `250 ÷ 25.0 = 10` and the `purityBar` fills to the percentage found. Emits `l5:bench` per preset and `l5:bench-done` after all three.
  - **Results table (`#results-table`):** Sample · titre `/ cm³` · `C` of the aliquot `/ mol dm⁻³` · scale factor · mass found `/ g` · mass weighed `/ g` · percentage.
  - **Expected results (`#expected`):** pellets: titre `22.50 cm³`, `0.180 mol dm⁻³`, scale factor `10` on the mole route and `1` on the concentration route (the concentration refers to the whole flask), `1.80 g` found, `2.00 g` weighed, `90.0 %`. Mixture: `20.00 cm³` of `0.100 mol dm⁻³`, `0.0800 mol dm⁻³`, `1.60 g` NaOH found, `32.0 %`, `3.40 g` NaCl. Vinegar (phenolphthalein only): `20.00 cm³` of `0.100 mol dm⁻³` NaOH, `0.0800 mol dm⁻³` diluted, `0.800 mol dm⁻³` original, `48.0 g dm⁻³`.
  - **Precautions (past tense):** the whole sample was dissolved and rinsed into the flask · the flask was made up to the mark and mixed · the aliquot was pipetted, not poured · the dilution factor was applied once, at the right stage · working was set out step by step.
  - **Sources of error (with direction):** pellets that had absorbed carbon dioxide held some sodium carbonate, which also used up hydrochloric acid, so the NaOH found and the purity came out too high (the method assumes the other matter is unreactive) · forgetting to scale up gave a mass ten times too small · using `25.0 cm³` instead of `250 cm³` for the flask gave the wrong mass.
  - **Analysis questions (5, locked):** Why is only `25.0 cm³` titrated and not the whole flask? · What does `90.0 %` tell Mama Sade about her sack? · How is the NaCl mass found in the mixture? · Why must the vinegar be diluted before titrating? · Which step needs the factor `100 ÷ 10.0`?

#### 3. Make Sense · Concepts & 3D Zoom (15 min)
- **Definitions (`#concepts`):** *percentage purity* is the mass of the active compound divided by the mass of the whole sample, times `100 %`. A *scale factor* is the ratio of the flask volume to the aliquot volume (for example `250 ÷ 25.0`). A *mixture* has two or more components; only one reacts, and the other is found by difference.
- **Equations (`.eq`):** `p = (m_found ÷ m_weighed) × 100 %` (p is the percentage purity) · `n = C × V` · `m = n × M` · `C(original) = C(diluted) × (V_final ÷ V_stock)`.
- **`.callout.big`:** the concentration in the flask already tells you the whole flask's content: `C × V(flask)`. The `25.0 cm³` only checks the concentration, it does not shrink the mass.
- **Comparison table (`#props-table`):** purity problem · mixture problem · dilution problem: what is weighed, what is titrated, what is found, what is subtracted or multiplied.
- **Scale Explorer (`#pos-explorer`):** pins `250 ÷ 25.0`, `500 ÷ 25.0`, `100 ÷ 10.0`: factor and what it scales.
- **3D Zoom (`#zoom`, scene key `zoom`, kit `titration-zoom` `scale-up`):** a `25.0 cm³` portion lifted from the flask carries the same particles per cm³ as the whole flask; a ×10 arrow; a purity bar showing NaOH against inert matter. Counters: particles per cm³, scale factor, `%` found.

#### 4. Apply · Worked Examples, The Bridge & Quiz (20 min)
- **Worked Example 1 (purity of the pellets, 5 steps):** `2.00 g` of impure NaOH is dissolved and made up to `250 cm³`; assume the other matter does not react with the acid. `25.0 cm³` needs `22.50 cm³` of `0.200 mol dm⁻³` HCl. Find the percentage purity.
  1. Concentration of the solution: `C_b = (0.200 × 22.50) ÷ 25.0 = 4.50 ÷ 25.0 = 0.180 mol dm⁻³`.
  2. Moles in the whole flask: `n = 0.180 × 0.250 = 0.0450 mol`.
  3. Mass of NaOH: `m = 0.0450 × 40 = 1.80 g`.
  4. Purity: `p = (1.80 ÷ 2.00) × 100 = 90.0 %`.
  5. Meaning: `0.20 g` of every `2.00 g` is not NaOH.
  - **Answer:** `90.0 %`.
- **Worked Example 2 (a mixture of NaOH and NaCl, 5 steps):** `5.00 g` of a mixture is made up to `500 cm³`. `25.0 cm³` needs `20.00 cm³` of `0.100 mol dm⁻³` HCl. Find the mass of each and the percentage of NaOH.
  1. Concentration: `C_b = (0.100 × 20.00) ÷ 25.0 = 2.00 ÷ 25.0 = 0.0800 mol dm⁻³`.
  2. Moles in `500 cm³`: `n = 0.0800 × 0.500 = 0.0400 mol`.
  3. Mass of NaOH: `m = 0.0400 × 40 = 1.60 g`.
  4. Mass of NaCl by difference: `m = 5.00 − 1.60 = 3.40 g`.
  5. Percentage of NaOH: `p = (1.60 ÷ 5.00) × 100 = 32.0 %`.
  - **Answer:** `1.60 g` NaOH (`32.0 %`), `3.40 g` NaCl.
- **Worked Example 3 (Mama Kemi's vinegar, 5 steps):** `10.0 cm³` of vinegar is diluted to `100 cm³`. The indicator is phenolphthalein, because ethanoic acid is weak and the equivalence point is about pH 8.7. `25.0 cm³` of the diluted liquid needs `20.00 cm³` of `0.100 mol dm⁻³` NaOH. Find the original strength of the ethanoic acid in both units (`M = 60 g mol⁻¹`; ratio 1:1).
  1. Diluted solution: `C = (0.100 × 20.00) ÷ 25.0 = 2.00 ÷ 25.0 = 0.0800 mol dm⁻³`.
  2. Dilution factor: `100 ÷ 10.0 = 10.0`.
  3. Original: `C = 0.0800 × 10.0 = 0.800 mol dm⁻³`.
  4. Mass concentration: `ρ = 0.800 × 60 = 48.0 g dm⁻³`.
  5. Per `100 cm³`: `48.0 g dm⁻³ ÷ 10 = 4.80 g` in `100 cm³`.
  - **Answer:** `0.800 mol dm⁻³` = `48.0 g dm⁻³`.
- **Worked Example 4 (impure sodium carbonate, 2:1 and scale-up, 6 steps):** `1.20 g` of impure anhydrous sodium carbonate (soda ash) is dissolved and made up to `250 cm³`. `25.0 cm³` needs `20.00 cm³` of `0.100 mol dm⁻³` HCl. assume the other matter does not react with the acid. Find the percentage of Na₂CO₃ (`2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂`, ratio `2/1`).
  1. Moles of acid: `n(HCl) = (0.100 × 20.00) ÷ 1000 = 0.00200 mol`.
  2. Moles of Na₂CO₃ in `25.0 cm³`: `n = 0.00200 ÷ 2 = 0.00100 mol`.
  3. Scale to `250 cm³`: `n = 0.00100 × (250 ÷ 25.0) = 0.00100 × 10.0 = 0.0100 mol`.
  4. Mass: `m = 0.0100 × 106 = 1.06 g`.
  5. Purity: `p = (1.06 ÷ 1.20) × 100 = 88.3 %`.
  6. The remaining `0.14 g` is not Na₂CO₃.
  - **Answer:** `88.3 %`.
- **The Bridge (`#bridge`):** solve the case: the pellets are `90.0 %` NaOH, so about `10 %` of what Mama Sade weighs is not caustic soda, which also explains the greasy soap (too little alkali for the oil). Mama Kemi's vinegar is `0.800 mol dm⁻³`, `48.0 g dm⁻³`. `.callout.big#big-idea`: *titrate a sample, scale it up, then compare what you found with what you weighed.* Verdict card: `90.0 %` pure.
- **Quiz (`#quiz`), 12 topics:** scale factor from an aliquot · mass found from moles · percentage purity · mass of the second component by difference · percentage of a component in a mixture · dilution factor · original concentration from a diluted sample · `g dm⁻³` of vinegar · impure Na₂CO₃ (2:1 with scale-up) · common errors (forgetting to scale) · significant figures in purity · interpreting a purity result.

#### 5. Reflect & Assignment (10 min + 40 min home)
- **I can (1–4):** scale an aliquot result to the whole flask · find the mass of a compound from a titre · calculate percentage purity · find the composition of a mixture by difference · undo a dilution.
- **Exit ticket (2 marks):** `3.00 g` of an impure solid has `2.40 g` of the compound. Find the percentage purity. Locked solution: `p = (2.40 ÷ 3.00) × 100 = 80.0 %`.
- **Blank-page recall:** the five-line chain for purity · the scale factor · the difference method · the dilution undo · why only a fraction is titrated · the units at each line.
- **Home Assignment (`#assignment`):**
  - **Part A (home investigation, 0 marks):** paper work only. Read the acidity on a vinegar label (many say about 5 %, meaning 5.0 g of ethanoic acid in each `100 cm³`), copy it, change it to `g dm⁻³` and then to `mol dm⁻³` (`M = 60 g mol⁻¹`), imagine diluting `10.0 cm³` of the vinegar to `100 cm³` and find the new concentration, and predict the titre of `0.100 mol dm⁻³` NaOH needed for a `25.0 cm³` portion of the diluted vinegar.
  - **Part B (30 marks, `b1`–`b8`):** b1 (4) purity of an impure NaOH sample (assume the other matter does not react with the acid) · b2 (4) purity of impure Na₂CO₃ · b3 (4) percentage of each component in a mixture · b4 (4) original strength of a diluted vinegar · b5 (4) scale-up from `25.0` to `250` and `500 cm³` · b6 (4) a full question set out as a WAEC-style table, calculation and equation · b7 (3) the mass of impure sample needed for a target mass of NaOH · b8 (3) interpret a purity result. Total 30.
- **Teacher notes:** timetable as in the shell. Competences: **L1** (check by a backwards chain), **L2** (activity: in pairs, explain the 90.0 % result to Mama Sade in plain words and a short role-play, as to a market trader, without using the word "mole"), **L4** (table, equation, chain, bar), **L6** (quality control for a soap maker), **L7** (correct dosing reduces waste). Support: chain skeleton card. Stretch: a three-component mixture.

---

### LESSON 06: Errors, Precautions & the WAEC Practical Clinic
- **Folder:** `html/lessons/lesson-06/` · **Duration:** 80 min · **Competences:** L1, L3, L4, L7
- **Guiding question:** What went wrong, what can we do about it, and how do we write it so it earns marks?
- **Objectives:**
  1. **01** · Predict the direction of the error caused by each common fault (bubble, wet burette, wet pipette, overshoot, wrong indicator, parallax).
  2. **02** · Write precautions in the past tense with reasons.
  3. **03** · Find the percentage uncertainty from burette readings.
  4. **04** · Complete a full WAEC-style titration question: table, mean, equation, calculation.
  5. **05** · Judge Mama Sade's case and give a recommendation.

#### 0. Do Now (5 min, `from: 1, 2, 3, 4, 5`)
1. **Q:** Write the formula for percentage purity. **A:** `(mass of the compound found ÷ mass weighed) × 100 %`. *(Revisit Lesson 5 →)*
2. **Q:** Name the solution used to rinse the conical flask. **A:** Distilled water only. *(Revisit Lesson 3 →)*
3. **Q:** What mole ratio does `H₂SO₄ + 2NaOH` give? **A:** `1 : 2`. *(Revisit Lesson 4 →)*
4. **Q:** What colour is methyl orange in alkali? **A:** Yellow. *(Revisit Lesson 1 →)*

#### 1. Wonder · Story & Wonder Wall (10 min)
- **3D Story (`story.js`), Set 2 then Set 1:**
  1. `who: "tobi"`: lays out a titre sheet. "Uche's titre is `22.20 cm³` (read to the nearest `0.05`). Mine is `20.00`. We used the same solutions."
  2. `who: "uche"`: "My burette was wet. I rinsed it with water to be clean." Ayo nods slowly.
  3. `who: "ayo"`: "A wet burette waters down the acid, so more is needed to do the same job. The titre comes out too big and your answer too high."
  4. `who: "tobi"`: "What other things can go wrong?" Ayo lists: "A bubble in the jet. A wet pipette. Reading from above. Going past the colour."
  5. `shot: [[0, 2.4, 8.0], [0, 1.0, 0]]` (Set 1), `who: "sade"`: "So the pellets are ninety per cent. What do I do?" Tobi: "Weigh a little more."
  6. `who: "ayo"`: "And weigh it, do not guess. Show your working, because the examiner follows the lines."
- **Wonder Wall prompt:** *If every titration has small errors, which ones make the answer too high, which too low, and which are harmless?* Seeds: "A wet flask (Tobi)" · "A bubble in the jet (Uche)" · "Reading from above (Kemi)" · "Too much indicator (Sade)".

#### 2. Investigate · Sort Game & Virtual Bench (25 min)
- **2A Sort (`#sort`):** *What does the fault do to the titre?* Bins (3): `high` (titre too high) · `low` (titre too low) · `none` (no effect). Items (10): air bubble in the burette jet that escaped during the titration → `high` · burette rinsed with water, not acid → `high` · conical flask rinsed with distilled water → `none` · pipette rinsed with water, not the alkali → `low` · overshoot past the end-point → `high` · phenolphthalein used for HCl with Na₂CO₃ (stops at half) → `low` · funnel left in the burette (drops fall in after the initial reading) → `low` (and the calculated concentration of the alkali is too low when the acid is in the burette) · a few drops of extra indicator → `none` (negligible; the indicator is itself a weak acid or base, and too much makes the colour hard to judge) · distilled water added to the flask during the titration → `none` · acid added until a deeper pink or red than the first change → `high`.
- **2B Virtual Bench (`#practical`, scene key `bench`, 3D Three.js, NEW kit `titration-bench`, `clinic` mode):**
  - **Method cards (4):**
    1. Run the clinic titration (HCl in the burette, jerrycan NaOH in the flask) with a chosen fault switched on.
    2. Record the titre, the mean and the calculated concentration, then compare with the true `0.0800 mol dm⁻³`.
    3. Switch the fault off, run again, and tabulate the difference.
    4. Write one precaution (past tense) that would have prevented the fault.
  - **Scene (`bench`):** parts `burette`, `jet`, `bubble`, `pipette`, `flask`, `tile`, `meniscus`, `funnel`, `eye`. Controls: fault selector (`bubble`, `wetBurette`, `wetPipette`, `funnelLeft`, `parallax`, `overshoot`, `wrongIndicator`, `none`), **Run**, **Read**, **Record**, **Reset**. A "predicted direction" dropdown (higher / lower / no effect) is checked against the result. Emits `l6:bench` per fault and `l6:bench-done` after five different faults.
  - **Results table (`#results-table`):** Fault · titre `/ cm³` · `C` calculated `/ mol dm⁻³` · true `C` · percentage error · direction.
  - **Expected results (`#expected`):** no fault: `20.00 cm³`, `0.0800 mol dm⁻³`. Wet burette (acid diluted to `0.0900 mol dm⁻³`, exaggerated on purpose; a real film of water dilutes far less): titre `22.222 cm³` (read as `22.20 cm³` to `0.05`), `C` calculated `0.0889 mol dm⁻³`, `11.1 %` too high. Wet pipette: titre too low. Phenolphthalein for HCl with Na₂CO₃: titre about half, because the colour change occurs at the hydrogencarbonate stage. Parallax: direction depends on which reading is wrong; the percentage uncertainty of two readings each `±0.05 cm³` is `±0.10 cm³`, which is `0.50 %` of `20.00 cm³`.
  - **Precautions (past tense):** the burette was rinsed with the acid · the jet was filled and the bubble removed · the pipette was rinsed with the alkali · the funnel was removed before the reading · the meniscus was read at eye level · the end-point was taken at the first permanent colour change · the titration was repeated until titres agreed.
  - **Sources of error (with direction):** a bubble in the jet made the titre too high · a wet burette made the titre too high · a wet pipette made the titre too low · overshoot made the titre too high · a funnel left in the burette let drops fall in after the initial reading, so the titre read was smaller than the volume delivered: titre too low and the calculated concentration of the alkali too low (acid in the burette) · wrong indicator (half-neutralisation) made the titre too low · parallax made the reading too high or too low depending on the eye position.
  - **Analysis questions (5, locked):** Why is a wet flask harmless but a wet burette not? · Which fault makes the answer too low? · Why does a bubble that is present at the start affect the titre? · Why is the percentage uncertainty smaller for a larger titre? · Rewrite "the burette was not rinsed" as a precaution.

#### 3. Make Sense · Concepts & 3D Zoom (15 min)
- **Definitions (`#concepts`):** a *precaution* is a step done to prevent an error (written in the past tense: "the funnel was removed"); a *source of error* is something that went wrong, with the direction of its effect; *percentage uncertainty* is the absolute uncertainty divided by the reading, times `100 %`; *accuracy* is closeness to the true value, *precision* is closeness of repeats to each other. **Indicator-choice table (revision of the Lesson 03 rule):** strong acid with strong alkali: methyl orange or phenolphthalein (equivalence about pH 7) · HCl with Na₂CO₃: methyl orange (equivalence slightly acidic; phenolphthalein stops at the hydrogencarbonate stage, about half the acid) · ethanoic acid with NaOH: phenolphthalein (equivalence about pH 8.7). The indicator's colour-change range must lie inside the steep part of the curve for that pair.
- **Equations (`.eq`):** burette uncertainty is ±0.05 cm³ at each reading and ±0.10 cm³ for a titre · percentage uncertainty is the absolute uncertainty divided by the reading, times 100.
- **`.callout.big`:** a wet conical flask does not change the moles you pipetted in, so it does no harm; a wet burette changes the concentration of the acid it delivers, so it does.
- **Comparison table (`#props-table`):** fault · effect on titre · effect on calculated `C` · precaution (a past-tense sentence) for each of the seven faults (bubble, wet burette, wet pipette, funnel left in, overshoot, wrong indicator, parallax); the `funnelLeft` row reads "titre too low, calculated C of the alkali too low".
- **Fault Explorer (`#pos-explorer`):** pins on each of the seven faults, including `funnelLeft` (titre too low, C too low): the titre and the calculated `C` against the true `0.0800 mol dm⁻³`.
- **3D Zoom (`#zoom`, scene key `zoom`, kit `titration-zoom` `parallax`):** the eye above, level and below the meniscus with the apparent reading shifting; a trapped air bubble in the jet that is pushed out and misreads the volume delivered; a wet burette wall carrying a film of water. Counters: apparent reading, true reading, error `/ cm³`.

#### 4. Apply · Worked Examples, The Bridge & Quiz (20 min)
- **Worked Example 1 (effect of a wet burette, 4 steps):** The acid in a wet burette is diluted from `0.100 mol dm⁻³` to `0.0900 mol dm⁻³`. The true NaOH is `0.0800 mol dm⁻³`, `25.0 cm³`. What titre is observed, what does the student calculate, and what is the percentage error?
  1. Titre observed (a real wet burette is only slightly diluted by a film of water; the dilution from `0.100` to `0.0900` is exaggerated on purpose so the effect is visible; the burette would be read as `22.20 cm³`, but keep the extra digits in the working): `Vₐ = (0.0800 × 25.0) ÷ 0.0900 = 2.00 ÷ 0.0900 = 22.222 cm³`.
  2. Student's calculation, using `0.100`: `C_b = (0.100 × 22.222) ÷ 25.0 = 2.2222 ÷ 25.0 = 0.0889 mol dm⁻³`.
  3. Percentage error: `((0.0889 − 0.0800) ÷ 0.0800) × 100 = (0.0089 ÷ 0.0800) × 100 = 11.1 %`.
  4. Direction: too high.
  - **Answer:** titre `22.222 cm³`, `C = 0.0889 mol dm⁻³`, `11.1 %` too high.
- **Worked Example 2 (the verdict for Mama Sade, 3 steps):** Mama Sade needs `4.00 g` of real NaOH. The pellets are `90.0 %` pure. How much pellet should she weigh, and by what percentage is that more than `4.00 g`?
  1. Mass of pellets: `m = 4.00 ÷ 0.900 = 4.444 g`.
  2. Extra mass: `4.444 − 4.00 = 0.444 g`.
  3. Percentage more: `(0.444 ÷ 4.00) × 100 = 11.1 %`.
  - **Answer:** `4.44 g`, about `11 %` more (`11.1 %`, from the ratio `1.111`).
- **Worked Example 3 (a full WAEC-style practical question, 6 steps):** `25.0 cm³` of NaOH solution A is titrated with `0.100 mol dm⁻³` HCl B. Titres: rough `20.40`, then `19.95`, `20.00`, `20.05 cm³`. (a) Find the mean titre. (b) Find the concentration of A in `mol dm⁻³` and `g dm⁻³`.
  1. Reject the rough titre; the three accurate titres agree within `0.10 cm³`.
  2. Mean: `(19.95 + 20.00 + 20.05) ÷ 3 = 60.00 ÷ 3 = 20.00 cm³`.
  3. Moles of acid: `n(HCl) = (0.100 × 20.00) ÷ 1000 = 0.00200 mol`.
  4. By the equation `HCl + NaOH → NaCl + H₂O` the moles of NaOH are the same, `0.00200 mol`.
  5. Concentration: `C = 0.00200 ÷ 0.0250 = 0.0800 mol dm⁻³`.
  6. Mass concentration: `ρ = 0.0800 × 40 = 3.20 g dm⁻³`.
  - **Answer:** mean `20.00 cm³`; `0.0800 mol dm⁻³`; `3.20 g dm⁻³`. Marks: tabulation and concordance, equation, moles of acid, ratio, concentration, unit (one mark per correct line; an assumption about the scheme, not a published split `[VERIFY]`).
- **Worked Example 4 (percentage uncertainty, 3 steps):** Each burette reading has an uncertainty of `±0.05 cm³`. Find the uncertainty in a titre of `20.00 cm³` and its percentage.
  1. Add the two reading uncertainties: `0.05 + 0.05 = 0.10 cm³`.
  2. Percentage: `(0.10 ÷ 20.00) × 100 = 0.50 %`.
  3. For a smaller titre of `10.00 cm³`: `(0.10 ÷ 10.00) × 100 = 1.0 %`, which is why a larger titre is more precise.
  - **Answer:** `±0.10 cm³`, `0.50 %`.
- **The Bridge (`#bridge`):** the final verdict for Mama Sade. The pellets are `90.0 %` pure and should be weighed as `4.44 g` for each `4.00 g` she needs, or she should buy laboratory-grade pellets. The greasy soap is a sign of weighing by guess and of impure pellets. Choose and justify the indicator for three pairs from the table above. A timed practical question follows (tabulation, mean, equation, calculation, two precautions, one source of error with direction). `.callout.big#big-idea`: *measure, repeat, show the working, and say which way each error pushes the answer.* Final verdict card.
- **Quiz (`#quiz`), 12 topics:** effect of a bubble · effect of a wet burette · effect of a wet pipette · effect of a wet flask · overshoot · wrong indicator · parallax and the meniscus · precautions in the past tense · percentage uncertainty · mean of concordant titres in a full question · full calculation (1:1) · choosing the indicator for a given pair.

#### 5. Reflect & Assignment (10 min + 40 min home)
- **I can (1–4):** predict the direction of each fault · write precautions in the past tense · find a percentage uncertainty · complete a full practical question · give a recommendation from titration evidence.
- **Exit ticket (2 marks):** A burette reading is `±0.05 cm³` and the titre is `25.00 cm³`. Find the percentage uncertainty in the titre. Locked solution: `0.05 + 0.05 = 0.10 cm³`, then `(0.10 ÷ 25.00) × 100 = 0.40 %`.
- **Blank-page recall:** six faults and their directions · five precautions in the past tense · the full practical layout (table, mean, equation, moles, ratio, concentration, unit) · percentage uncertainty · indicator choice for each pair · the final verdict for Mama Sade.
- **Home Assignment (`#assignment`):**
  - **Part A (home investigation, 0 marks):** take a recipe or a soap-making instruction and list in the past tense the precautions a careful cook or soap maker would take with measuring, mixing and labelling; no real chemicals needed; never mix bleach or toilet cleaners with vinegar or any acid.
  - **Part B (30 marks, `b1`–`b8`):** b1 (4) a full tabulation and the mean titre · b2 (4) concentration from the data in both units · b3 (4) the effect of each of four faults with directions · b4 (4) five precautions in the past tense with reasons · b5 (4) percentage purity from titration data · b6 (4) choice of indicator for three acid-base pairs with reasons · b7 (3) percentage uncertainty · b8 (3) a recommendation from the results. Total 30.
- **Teacher notes:** timetable as in the shell. Competences: **L1** (predict the direction of an error), **L3** (waste disposal, neutralising alkali before disposal), **L4** (table, chain, apparatus scale), **L7** (neutralising effluent before it reaches drains). Never mix bleach with acid (it releases chlorine gas). Support: error-direction card. Stretch: derive why half-neutralisation occurs with phenolphthalein for sodium carbonate.

---

## 6. Narrator Choreography Blueprint (`window.NARRATION`, voice priority `en-NG`)
Chapters for the hub (`welcome-narration.js`): `Welcome` · `Mystery Case File` · `Journey` · `Explorer (ranges, curve, converter, meniscus)` · `Mastery` · `Method`. Waits: `explorer-tab`, `hub-lab`.

Chapters for each lesson (`lessons/lesson-0X/narration.js`): `Do Now` · `The Story` · `Wonder Wall` · `Sort Game` · `Virtual Bench` · `Concepts` · `Zoom` · `Worked Examples` · `The Bridge` · `Quiz & Reflection`. Key `wait` triggers per lesson:
- **L01:** `note` · `sort` · `bench` (test five liquids with both indicators) · `bridge` (label the bottles) · `quiz`.
- **L02:** `note` · `sort` · `bench` (weigh, dissolve, fill to mark; one flagged run) · `bridge` (mass needed) · `quiz`.
- **L03:** `note` · `sort` · `bench` (rinse, fill, bubble out, pipette, rough then accurate titres) · `bridge` (fill the table) · `quiz`. Narrator spotlights `burette`, `tap`, `meniscus`, `flask`.
- **L04:** `note` · `sort` · `bench` (three presets, step formula and moles) · `bridge` (jerrycan strength) · `quiz`.
- **L05:** `note` · `sort` · `bench` (three presets) · `bridge` (solve the case) · `quiz`.
- **L06:** `note` · `sort` · `bench` (five faults with predictions) · `bridge` (final verdict and timed question) · `quiz`.

---

## 7. Explainer Video Plan
video_cap: 3

Scored with `.agents/skills/lesson-designer/references/video-criteria.md`. A lesson is recommended at 5 points or more, top `video_cap` only.

| lesson | score | recommend | reasons | video would cover |
|---|---|---|---|---|
| lesson-01 | 2 | no | +2 invisible mechanism · +2 misconception · −2 recall or revision | — the indicator rack and the ion zoom already show it |
| lesson-02 | 7 | yes | +3 multi-step calculations · +2 frequently examined · +2 misconception | mole to concentration to standard solution: weigh, dissolve, transfer, fill to the mark, then `n`, `C` and `ρ` in two worked examples, plus dilution · kits: NEW video kit `titration` (`volumetric` scene) |
| lesson-03 | 4 | no | +2 frequently examined · +2 misconception · +2 invisible mechanism · +1 staged process · −3 practical-led | — the technique is the 3D bench the student has just done; the human may overrule with `videos: lesson-03` |
| lesson-04 | 9 | yes | +3 multi-step calculations · +2 frequently examined · +2 misconception · +1 derivation · +1 staged process | titre to concentration by the formula and by moles side by side, with 1:1, 1:2 and 2:1 shown as counted particles, two worked examples · kits: NEW video kit `titration` (`ratio` scene) and calculation board |
| lesson-05 | 8 | yes | +3 multi-step calculations · +2 frequently examined · +2 misconception · +1 staged process | aliquot to whole flask, mass found against mass weighed, percentage purity and mixture by difference, two worked examples · kits: NEW video kit `titration` (`scaleup` scene) and calculation board |
| lesson-06 | 2 | no | +2 frequently examined · +2 misconception · +1 staged process · −3 practical-led | — the clinic bench shows each fault live |

Evidence (one line per point):
- **lesson-01:** +2 invisible mechanism: H⁺ and OH⁻ pairing cannot be seen in a test tube · +2 misconception: "colour change means neutral" and "indicator measures strength" · −2 recall or revision: mostly colours, definitions and formula masses.
- **lesson-02:** +3 multi-step: four worked examples, each with three steps and a unit conversion · +2 frequently examined: moles and concentration open every WAEC titration question (`01-topic-map.md` § 8) · +2 misconception: g dm⁻³ against mol dm⁻³, and `cm³` against `dm³`. Not scored: a staged-process point (the bench carries the preparation steps) and no practical-led penalty because half of the lesson is calculation.
- **lesson-03:** +2 frequently examined: Paper 3 titration technique and tabulation · +2 misconception: flask rinse and end-point colour reversed · +2 invisible mechanism: the indicator's two forms · +1 staged process: rinse, fill, bubble, pipette, indicator, drip, read · −3 practical-led: the lesson is the 3D bench itself and a video would repeat it.
- **lesson-04:** +3 multi-step: three worked examples of four steps and one of three · +2 frequently examined: the stoichiometric formula is a JAMB and WAEC staple · +2 misconception: `CₐVₐ = C_bV_b` always · +1 derivation: formula built from the mole route · +1 staged process: equation, ratio, moles, concentration, mass concentration.
- **lesson-05:** +3 multi-step: four worked examples of five or six steps · +2 frequently examined: purity and mixture questions recur in theory papers · +2 misconception: "a pure-looking bag is pure" and forgetting to scale up · +1 staged process: aliquot, scale, mass, purity. Not scored −2 repeats: it starts from a given concentration and adds scale-up and purity, a different chain from lesson-04.
- **lesson-06:** +2 frequently examined: errors and precautions appear in every practical report · +2 misconception: wet flask harmless, wet burette not · +1 staged process: the five-part practical layout · −3 practical-led: the clinic bench demonstrates every fault.

Kit gaps (for the director): no `titration` video kit exists (video kit backlog in `kits/catalog.md`) and no chemistry 3D kit exists; the new video kit `titration` and the new 3D kits are specified in Part I § 9. Resolve with `node scripts/video-picks.mjs topics/ss2-chem-acid-base-titration`.
