---
slug: ss3-chem-qualitative-analysis
title: Qualitative Analysis — Naming the Invisible Ions
subject: Chemistry
class: SS3
exams: [WAEC, NECO, JAMB]
lessons: 7
duration_min: 80
theme: green-lab
version: 1
---

# Multi-Lesson Unit Plan: Qualitative Analysis (`ss3-chem-qualitative-analysis`)

> Contract: `01-topic-map.md` (7 lessons, mystery *The Rusty Sachet at Mallam Audu's Pure Water Factory*). All prose, dialogue, tables, examples and data below are original and paraphrased. Story numbers are a constructed teaching model, internally consistent, and every calculation chain is recomputed by hand here and machine-checked later by the build. Atomic masses used (standard school data-sheet values): H 1, C 12, N 14, O 16, Na 23, Mg 24, Al 27, S 32, Cl 35.5, K 39, Ca 40, Fe 56, Cu 64, Zn 65, Ag 108, Ba 137, Pb 207, I 127.

### Story model: the numbers every lesson must reuse (do not change one without changing all)

| Quantity | Value | How it follows |
|---|---|---|
| Molar masses | CaCO₃ `100` · MgSO₄ `120` · MgSO₄·7H₂O `246` · BaSO₄ `233` · AgCl `143.5` · PbI₂ `461` · Cu(OH)₂ `98` · CuSO₄·5H₂O `250` · NaCl `58.5` · CO₂ `44` · SO₄ `96` (all g mol⁻¹) | from the atomic masses above |
| Sample A (factory borehole) | `250 cm³` gives `0.466 g` BaSO₄ → `0.00200 mol` → `0.192 g` SO₄ → `0.00800 mol dm⁻³`, `0.768 g dm⁻³` | `n = m/M`, then `C = n/V` |
| Sample B (drainage) | Pb²⁺ confirmed by yellow PbI₂; Cu²⁺ gives the blue colour; Cl⁻ confirmed by AgCl | qualitative only |
| Sample C (treatment powder) | `2.00 g` sample leaves `0.44 g` inert residue → `1.56 g` CaCO₃ → `78.0 %` pure; `22.0 %` sand/clay | difference method |
| Sample D (rival sachet) | clear, neutral control; no cation or anion test positive | control |
| Sample E (well near dump) | nitrate confirmed by the brown ring | qualitative only |
| Factory store hydrate F | `4.92 g` MgSO₄·xH₂O heated to `2.40 g` anhydrous → `x = 7` | `x = n(H₂O) ÷ n(MgSO₄)` |
| Mock unknown X (Lesson 07) | `5.00 g` of CuSO₄·5H₂O + CaCO₃ leaves `2.00 g` residue → `3.00 g` CuSO₄·5H₂O → `60.0 %` | difference method |
| PbI₂ solubility product | `Ksp = 1.4 × 10⁻⁸ mol³ dm⁻⁹`; equal volumes of `0.0100 mol dm⁻³` Pb(NO₃)₂ and `0.0100 mol dm⁻³` KI give `Q = 1.25 × 10⁻⁷` → precipitate forms | dilution by 2, then `Q = [Pb²⁺][I⁻]²` |
| CaCO₃ + acid | `2.00 g` pure CaCO₃ → `0.0200 mol` CO₂ → `0.880 g` → `448 cm³` at s.t.p. | `n = m/M`, `1 mol = 22.4 dm³` |
| Cu(OH)₂ from CuSO₄ | `25.0 cm³` of `0.0200 mol dm⁻³` CuSO₄ → `0.000500 mol` Cu(OH)₂ → `0.0490 g` | 1:1 ratio |
| PbI₂ from Pb(NO₃)₂ | `50.0 cm³` of `0.0100 mol dm⁻³` Pb(NO₃)₂ → `0.000500 mol` PbI₂ → `0.2305 g` | 1:1 ratio |
| Gravimetric sulphate | `3.00 g` impure sample gives `2.33 g` BaSO₄ → `0.0100 mol` → `0.960 g` SO₄ → `32.0 %` | `n = m/M`, 1:1 |
| Gravimetric chloride | `2.00 g` impure sample gives `4.305 g` AgCl → `0.0300 mol` → `1.755 g` NaCl → `87.8 %` | `n = m/M`, 1:1 |
| Water in MgSO₄·7H₂O | `126 ÷ 246 × 100 = 51.2 %` | molar mass ratio |

Flame colours used throughout: Na⁺ persistent golden-yellow · K⁺ lilac (crimson through cobalt glass) · Ca²⁺ brick-red (light green through cobalt glass) · Cu²⁺ bluish-green · Ba²⁺ apple-green. Lead does not give a reliable school flame colour, so the unit does not use it as evidence.

---

## Part I: Unit Welcome Hub (`html/index.html`)

### 1. Hero & 3D Hero Lab
- **Eyebrow:** `SS3 CHEMISTRY · WAEC · NECO · JAMB · PAPER 3 PRACTICAL`
- **Display title:** Qualitative Analysis: *The Rusty Sachet at Mallam Audu's Pure Water Factory*
- **Lede:** Mallam Audu's sachets stain reddish-brown, his water tastes of metal, and one batch made children ill. Five samples sit on the bench: the factory borehole, the drainage beside the battery sheds, an unlabelled "treatment powder", a rival sachet and a well near the dump. No one may taste them. Add a drop of this, warm a little of that, read a flame, catch a gas, and make the invisible ions name themselves — then decide what Audu must do before Friday.
- **CTAs:** `Start guided tour (en-NG) ▷` (`data-tour`) · `Begin Lesson 1 →` (`lessons/lesson-01/index.html`)
- **Hero meta:** `7 lessons · ~9 h` · `5 practical benches + 1 organic bench` · `84 quiz questions + 7 × 30-mark papers` · `Paper 3: observation and inference`
- **3D Hero Lab (`#lab-canvas`, `window.StudyLab`, kit NEW `analysis-bench`):** a wooden analysis bench with a six-tube rack holding samples A–E and a blank, dropper bottles of NaOH, NH₃, HCl, BaCl₂ and AgNO₃, a Bunsen burner with a nichrome wire and cobalt glass, a hard-glass test tube in a holder, a filter funnel with paper, a white tile, a gas delivery tube and a trough. Four HUD modes:
  - `flame`: choose a known salt or a case sample, dip the wire, hold it in the flame and read the colour; a cobalt-glass toggle shows the potassium and calcium views. HUD names the metal and warns when the wire was not cleaned.
  - `cations`: choose a sample and a reagent (NaOH or NH₃), add **drops** or **excess**, and watch the precipitate form, settle, dissolve or change on standing; HUD records the observation and the ions still possible.
  - `anions`: add dilute HCl, BaCl₂/HCl or AgNO₃/HNO₃/NH₃, or set up the brown ring; the gas or precipitate appears and the HUD shows what is present and what is confirmed.
  - `gases`: choose a gas from the ten-gas library, collect it by the correct method, then choose a test; the HUD records litmus, odour and the confirmatory observation.
  - Readouts common to all modes: sample, reagent, drops/excess, observation, inference, and a "confirmed / not yet" badge.

### 2. Marquee (12 terms)
qualitative analysis · cation · anion · precipitate · filtrate · residue · observation · inference · confirmatory test · amphoteric · effervescence · acidify

### 3. Unit Mystery Case File (`#mystery`)
- **Narrative:** At Sabon Gari, Kaduna, Mallam Audu sells sachet water from a borehole beside a mechanic village. Since he moved the intake downstream of the drainage, the sachets stain reddish-brown, the water tastes metallic, and three children fell ill. His daughter Zainab, an SS3 student, carries five samples to Mr Eze's laboratory. Her classmate Chidi is certain that clear water is pure and that a white powder is just a white powder. Mr Eze keeps saying: "Do not taste, do not guess — make the ion show itself, then prove it." A second case waits at Mama Ngozi's stall, where the "pure honey" is thin and syrupy.
- **Realism note (`.case-note`):** *The ion concentrations, masses and flame colours are a teaching model chosen to be realistic and easy to calculate; they are not measurements from a real factory.*
- **Clue cards (`.case-card`, 4):** a brown film inside the sachet · a rotten-egg smell in the drainage · an unlabelled white "treatment powder" · a clear rival sachet that passes every test.
- **Exam-weight stats (`.stat`, qualitative):** `Paper 3, Question 2` · `Exam boards: WAEC · NECO · JAMB` · `Core skill: evidence, not guessing`. The exact mark allocation varies by paper, so no numeric weighting is shown.

### 4. Lesson Journey (`#journey`)
Seven `<article class="lesson reveal is-live">` cards linking to `lessons/lesson-01/index.html` … `lesson-07/index.html`, each `80 min`, with tags and one promise:
1. **The Case File Opens** — appearance, solubility, flame, dry heat. Tags: `preliminary tests` `flame` `evidence`.
2. **Two Alkalis, Two Fingerprints** — NaOH and NH₃ on the common cations. Tags: `NaOH` `NH₃` `precipitates`.
3. **The Amphoteric Three** — Zn²⁺, Al³⁺, Pb²⁺ and confirmatory tests. Tags: `amphoteric` `confirm` `lead`.
4. **Acid Radicals I** — gases from acid and the ten-gas library. Tags: `CO₂` `SO₂` `H₂S` `gas tests`.
5. **Acid Radicals II** — precipitation, acidification, brown ring. Tags: `SO₄²⁻` `halides` `NO₃⁻` `gravimetry`.
6. **The Organic Side** — functional groups, food tests, Mama Ngozi's honey. Tags: `carbonyl` `sugars` `starch` `protein`.
7. **The Full Unknown** — mixture analysis, calculations, verdict. Tags: `Paper 3` `mixture` `purity` `report`.
- **Thread note (`.thread-note`):** every Do Now pulls cards from earlier lessons, and every lesson hands Zainab one more line of evidence; by Lesson 07 the class can analyse a complete unknown, defend every inference, calculate purity and water of crystallisation, and write the report that tells Mallam Audu what is safe.

### 5. Explorer (`#explorer`): 2D Paper.js (`welcome-explorer.js`, `#combo-canvas` / `#combo-curve` + `#combo-marker`)
Four `.combo-tab` buttons. Each tab redraws a Paper.js graphic; the marker runs along it; the detail card fields are `#combo-title`, `#combo-jump` (link to the lesson), `#combo-eq`, `#combo-ind`, `#combo-why`.
1. *Flame and dry heat.* A flame-colour wheel for Na, K, Ca, Cu, Ba and Pb, with a cobalt-glass switch; below it, three hot/cold oxide bars (ZnO yellow→white, PbO reddish-brown→yellow, CuO black). Jump → Lesson 01. Why: a flame colour is a clue to the metal, and a hot/cold colour change is a clue to the oxide.
2. *Cation matrix.* A grid of the 11 cations against NaOH drops, NaOH excess, NH₃ drops, NH₃ excess and the confirmatory test; tap a cell to read the observation and the inference. Jump → Lessons 02–03. Why: the excess column and the confirmatory test are where the marks are.
3. *Anion decision tree.* A branching chart: Does acid give a gas? Does BaCl₂ give a precipitate that survives acid? Does AgNO₃ give a precipitate that dissolves in NH₃? Is there a brown ring? Jump → Lessons 04–05. Why: the order of the questions prevents false positives.
4. *Gas test cards.* Ten cards (H₂, O₂, CO₂, NH₃, SO₂, H₂S, Cl₂, HCl, NO₂, H₂O vapour): colour, odour, moist litmus, confirmatory test, drying agent and collection method. Jump → Lesson 04. Why: every gas needs four observations, not one.

### 6. Mastery (`#master`)
- **Outcomes (`01`–`06`):** read preliminary evidence and separate observation from inference · use NaOH and NH₃ in drops and excess, and confirm the cation · test the common anions and gases, with acidification and the brown ring · use the organic functional-group and food tests · solve gravimetric, purity, water-of-crystallisation and Ksp problems · write a complete practical table and an evidence-based report.
- **6 calculation archetypes (`#archetypes`, StudyMath chains):**
  1. Moles from a precipitate: `n = 0.466 ÷ 233 = 0.00200 mol`.
  2. Mass of the target ion: `m = 0.00200 × 96 = 0.192 g`.
  3. Percentage purity: `(1.56 ÷ 2.00) × 100 = 78.0 %`.
  4. Water of crystallisation: `x = 0.140 ÷ 0.0200 = 7.0`.
  5. Will a precipitate form? `Q = 0.0050 × (0.0050)² = 1.25 × 10⁻⁷`, compare with `Ksp = 1.4 × 10⁻⁸`.
  6. Mixture by difference: `5.00 − 2.00 = 3.00 g`, then `(3.00 ÷ 5.00) × 100 = 60.0 %`.
- **Formula strip (`.formula-strip`):** `n = m/M` · `m = n × M` · `% ion = (mass of ion ÷ mass of sample) × 100` · `x = n(H₂O) ÷ n(anhydrous salt)` · `Q = [Pb²⁺][I⁻]²` against `Ksp` · `% purity = (mass found ÷ mass weighed) × 100`.
- **Myths (`#myths`, 3 flip cards):**
  1. *"A clear solution is a pure solution."* Colourless only means the liquid does not absorb visible light strongly. Lead(II), nitrate and sulphate solutions can all be perfectly clear.
  2. *"A white precipitate tells you the ion."* Several ions give white precipitates. You must state the drops result, the excess result and the confirmatory test before you write "confirmed".
  3. *"The observation and the inference are the same sentence."* The observation is what you see, smell or hear; the inference is the ion or gas it proves. Examiners award them separately.

### 7. Method (`#method`) & Kit (`#kit`)
The 5-step inquiry loop (1. Wonder → 2. Investigate → 3. Make sense → 4. Apply → 5. Reflect), the "What's inside every lesson" list (Do Now cards, 3D story, Wonder Wall, sort game, virtual bench, zoom, worked examples, the Bridge, 12-question quiz, self-rating, 30-mark assignment), finale CTA to Lesson 1.

### 8. Spaced Retrieval Bank (`assets/js/retrieval-bank.js`)
`l01` … `l07`, each with `donow` (4 cards with `from`), `quiz` (12) and `recall` arrays, exactly as listed in each lesson's Phase 0 and Phase 5. Cards in `l02`–`l07` carry *"Revisit Lesson X →"* links. Retrieval matrix (from the topic map): L01 from 0 · L02 from 1 · L03 from 1–2 · L04 from 1–3 · L05 from 1–4 · L06 from 1–5 · L07 from 1–6, with every card mapped to one recalled skill (naming a colour, stating a solubility rule, giving an ion charge, choosing a reagent, writing an equation, reading a table).

### 9. Kit Plan (for `lesson-renderer` / `kit-builder`)
There is no chemistry qualitative-analysis bench in `kits/catalog.md`. Reuse `math-solver` (all calculation chains), `study-graph` (bar charts for purity and percentage composition) and `sort-dnd` (all sorts). Build these NEW kits (parametric, so the next salt-analysis or food-test topic reuses them):

| Kit | Status | Needed by | Specification |
|---|---|---|---|
| `analysis-bench` | **NEW** 3D (`SceneKit`, `window.AnalysisBench`), HeartKit v2 laboratory fidelity | Hub lab, L01 (`preliminary`), L02 (`cations-basic`), L03 (`cations-advanced`), L04 (`gases`), L05 (`anions`), L07 (`unknown`) | A wooden analysis bench with a test-tube rack, six labelled tubes, dropper bottles with rubber teats, a Bunsen burner with a blue cone, a nichrome wire in a holder, a cobalt-glass square, a hard-glass test tube, a filter funnel with folded paper, a white tile, a gas delivery tube and a trough. Glassware is built with `LatheGeometry` (test tubes, funnel, gas jar); liquids are meshes whose colour and level follow the model. Precipitates are particle systems that settle; a gelatinous precipitate has a soft, cloud-like look; a curdy precipitate has larger flocs. Gas bubbles rise and the gas can be routed to limewater, acidified KMnO₄/K₂Cr₂O₇ or lead(II) ethanoate paper. Modes: `preliminary`, `cations-basic`, `cations-advanced`, `anions`, `gases`, `unknown`. Every observation is computed from a small ion model (not hard-coded text), so the same reagent gives the same result in every lesson. |
| `analysis-zoom` | **NEW** 3D concept zoom (`SceneKit`, `window.AnalysisZoom`) | L01–L07 zooms | Modes: `hydrate` (MgSO₄·7H₂O lattice losing water on heating; the white anhydrous solid left behind) · `flame` (a metal ion in the flame, electrons excited and emitting a characteristic colour) · `hydroxide` (a metal aquo complex hit by OH⁻, the hydroxide lattice forming and settling) · `ammine` (NH₃ ligands replacing water around Cu²⁺ and Zn²⁺; the deep-blue copper complex) · `amphoteric` (the hydroxide solid reacting with excess OH⁻ and dissolving as a complex ion; Al³⁺ and Pb²⁺ compared) · `confirm` (Pb²⁺ + I⁻ forming the yellow PbI₂ lattice; Fe³⁺ + SCN⁻ giving the blood-red complex) · `gas-limewater` (CO₂ + Ca(OH)₂ → CaCO₃, then Ca(HCO₃)₂ in excess) · `gas-dichromate` (SO₂ reducing orange Cr₂O₇²⁻ to green Cr³⁺) · `gas-lead` (H₂S + Pb²⁺ → black PbS) · `acidify` (BaSO₃ dissolving in HCl while BaSO₄ does not; Ag₂CO₃ dissolving in HNO₃) · `brown-ring` (the [Fe(H₂O)₅(NO)]²⁺ complex at the acid layer interface) · `carbonyl` (Fehling's Cu²⁺ reduced to Cu₂O brick-red; Tollens' Ag⁺ to a silver mirror) · `sucrose` (hydrolysis of sucrose to glucose and fructose, then Fehling's) · `starch` (iodine molecules trapped in the amylose helix, blue-black) · `examiner` (observation versus inference, drops versus excess, present versus confirmed). Live `.counters` come from the model. |
| `analysis-2d` | **NEW** 2D (Paper.js, `window.Analysis2D`, rule 5b: planar charts and trees) | Hub explorer; L01 (flame wheel, oxide bars), L02–L03 (cation matrix), L05 (anion tree), L04 (gas cards), L07 (purity bar) | Scenes `flame` (colour wheel with cobalt-glass toggle), `oxides` (hot/cold bars), `cationMatrix` (interactive grid), `anionTree` (branching flowchart), `gasCards` (ten cards), `purity` (stacked bar of active compound against inert matter), `solubility` (a grid of soluble/insoluble salts). `reading()`, `highlight(part)`. |
| `case-props` | **NEW** story kit (`window.CaseProps`) | Story L01–L07 | `StoryStage` Set 1 (Mallam Audu's factory yard and drainage: sachet machine, borehole pipe, stacked sachets, battery sheds, oil drums, a sack of white powder), Set 2 (school chemistry lab: analysis bench, reagent shelf, wall chart of ions, fume cupboard), Set 3 (Mama Ngozi's market stall: honey jars, ladle, orange drink, upturned crate). Cast keys: `zainab`, `eze`, `audu`, `chidi`, `ngozi`. |
| `analysis` (video kit) | **NEW** video-2d kit (`kits/video/analysis/`), built on the fly by the video-kit engineer | Lessons 03, 04, 05 videos | Scenes: `cations` (the two alkalis, drops/excess, amphoteric dissolution, confirmatory colours) · `gases` (gas generation, the four observations, limewater/dichromate/lead ethanoate) · `anions` (acidification logic, BaSO₄ against BaSO₃, AgCl/AgBr/AgI, the brown ring) · a calculation board that writes each chain line by line in the plan's own chain text. Reuse `graph` and existing label conventions. |
| `math-solver` | reuse | all lessons | worked examples, Do Now answers, quiz explanations, assignment solutions |
| `study-graph` | reuse | L05, L07 | bar charts of percentage composition and purity |
| `sort-dnd.js` | existing shared DOM component | L01–L07 sorts | no change |

---

## Part II: The Seven Lessons

Shared lesson shell (all seven): top nav with breadcrumb `← Unit Overview` (`../../index.html`), lesson switcher `L1`–`L7`, prev/next footer; phases `#donow`, `#story`, `#wonder`, `#sort`, `#practical`, `#concepts`, `#zoom`, `#examples`, `#bridge`, `#quiz`, `#reflect`, `#assignment`, `#teacher-notes`. Every story has a collapsible `#story-text` transcript for low-end devices; L01 lists it explicitly and the other lessons use the same component. Story sets: **Set 1** Mallam Audu's factory yard, **Set 2** the school chemistry laboratory, **Set 3** Mama Ngozi's market stall. Cast keys: `zainab`, `eze`, `audu`, `chidi`, `ngozi`. Every locked solution (`.aq`, exit tickets, assignment) opens only after a typed attempt of at least 12 characters or a ticked "I've attempted this on paper". Every lesson's teacher notes carry the same 80-minute timetable: 0–5 Do Now · 5–15 Wonder · 15–45 Investigate · **45–50 movement break** · 50–65 Make sense · 65–80 Apply and Reflect (assignment at home). Every Reflect section has five "I can…" statements rated `1` (Not yet) to `4` (I could teach it).

---

### LESSON 01: The Case File Opens — Preliminary Tests and the Language of Evidence
- **Folder:** `html/lessons/lesson-01/` · **Duration:** 80 min · **Competences:** L1, L2, L3, L4, L5
- **Guiding question:** What can we learn about a sample before we add a single drop of reagent — and what can we never learn that way?
- **Objectives:**
  1. **01** · Define qualitative analysis, observation and inference, and explain why they are recorded separately.
  2. **02** · Describe the preliminary examination: appearance, smell (wafted), solubility, flame test and action of heat.
  3. **03** · Use solubility rules to decide what stays on the filter paper and what passes into the filtrate.
  4. **04** · Read flame colours and hot/cold oxide colours as clues to the metal.
  5. **05** · Calculate the water of crystallisation of a hydrated salt from a heating experiment.

#### 0. Do Now (5 min, `from: 0`)
1. **Q:** What is an ion? **A:** An atom or group of atoms that has gained or lost electrons, so it carries a charge.
2. **Q:** Write the formula of sodium sulphate and give the charge on each ion. **A:** `Na₂SO₄`; Na⁺ and SO₄²⁻.
3. **Q:** What colour does blue litmus turn in an acid, and red litmus in an alkali? **A:** Blue litmus turns red in acid; red litmus turns blue in alkali.
4. **Q:** Why must a chemical never be tasted in the laboratory? **A:** Many chemicals are toxic or corrosive even in tiny amounts, and taste cannot identify them safely.

#### 1. Wonder · Story & Wonder Wall (10 min)
- **3D Story (`story.js`, scene key `story`), Set 1 then Set 2:**
  1. `shot: [[0, 2.4, 8.0], [0, 1.0, 0]]`, `who: "zainab"`: holds up a sachet with a brown ring inside. "Papa, look at this. It was clear yesterday. Today it has a rust stain." `caption: "Mallam Audu's sachet factory, Sabon Gari, Kaduna."`
  2. `who: "audu"`: "The machine is clean. The water is clear when it leaves the borehole. Maybe the sachet film is bad."
  3. `who: "chidi"`: "Clear means pure. And this white powder in the sack is just powder. What else can it be?"
  4. `shot: [[0, 2.2, 6.5], [0, 1.2, 0]]` (Set 2), `who: "eze"`: sets five sample bottles on the bench. "Clear only means the liquid does not colour the light. It says nothing about what is dissolved. We must make the ions show themselves."
  5. `who: "zainab"`: labels the bottles A to E and reads her notes: "Borehole, drainage, treatment powder, rival sachet, well near the dump."
  6. `who: "eze"`: "Before any reagent, look, waft, dissolve, heat, flame. Write what you see. Do not write what you hope."
- **Transcript (`#story-text`):** collapsible full dialogue.
- **Wonder Wall (`#wonder`) prompt:** *Without tasting anything, what could the look, smell, solubility, flame and behaviour on heating tell you about these five samples — and what could they never prove?* Seed notes (4): "The brown stain means iron (Zainab)" · "A white powder could be anything (Chidi)" · "The powder dissolves only partly, so it is a mixture (Audu)" · "A flame colour can name a metal, but which metal? (Eze)".

#### 2. Investigate · Sort Game & Virtual Bench (25 min)
- **2A Sort (`#sort`, `sort-dnd.js`):** *What does the clue point to?* Bins (3): `transition metal` · `Group 1 or 2 metal` · `not enough on its own`. Items (10), each with a one-line *why* after checking:
  - a blue solid or blue solution → `transition metal` (Cu²⁺)
  - a pale green solid → `transition metal` (Fe²⁺)
  - a yellow-brown solid → `transition metal` (Fe³⁺)
  - a brick-red flame → `Group 1 or 2 metal` (Ca²⁺)
  - a golden-yellow flame → `Group 1 or 2 metal` (Na⁺)
  - a lilac flame → `Group 1 or 2 metal` (K⁺)
  - an apple-green flame → `Group 1 or 2 metal` (Ba²⁺)
  - a white solid that dissolves completely → `not enough on its own` (many salts are white)
  - a white residue left after filtration → `not enough on its own` (could be many insoluble salts)
  - a colourless solution with no flame colour → `not enough on its own` (most ions are colourless)
- **2B Virtual Bench (`#practical`, scene key `bench`, 3D Three.js, NEW kit `analysis-bench`, `preliminary` mode):**
  - **Method cards (4):**
    1. Record the appearance and smell of each sample: colour, whether it is a solid or a liquid, and any odour wafted towards the nose (never inhaled directly).
    2. Add about `2 cm³` of distilled water to a small portion, stir, and filter. Record what dissolves and what remains as the residue.
    3. Clean the nichrome wire in concentrated HCl, dip it into the sample, and hold it in the non-luminous flame. Record the colour, then repeat through cobalt glass.
    4. Heat a small portion in a dry hard-glass test tube. Record any gas, any colour change, and the colour of the residue hot and cold.
  - **Scene (`bench`):** `SceneKit.createStage`; parts `rack`, `tubeA`…`tubeE`, `tubeF`, `dropperWater`, `funnel`, `paper`, `residue`, `wire`, `flame`, `cobaltGlass`, `hardTube`, `burner`. Controls: choose sample (A–E, F), **Waft**, **Dissolve**, **Filter**, **Flame**, **Cobalt glass**, **Heat**, **Cool**, **Reset**. Emits `l1:bench` per test and `l1:bench-done` after all six samples have been examined by at least three methods.
  - **Results table (`#results-table`):** Sample · appearance · smell · solubility · flame · dry heat (hot / cold) · preliminary deduction.
  - **Expected results (`#expected`):**
    - A: colourless liquid, no smell, mixes completely, no useful flame colour, leaves a faint brown film on evaporation. Deduction: water containing a little iron; not proof.
    - B: dark liquid with an oil film, rotten-egg smell, mixes completely, no useful flame colour (a faint blue-green may appear if concentrated), blackens a little on heating. Deduction: polluted water; sulphur and possibly copper/lead; needs wet tests.
    - C: white powder, odourless, partly dissolves (the soluble part is a calcium salt; the rest is an insoluble calcium compound), brick-red flame, white residue hot and cold. Deduction: a calcium salt, probably a carbonate or an insoluble calcium compound mixed with something soluble.
    - D: clear liquid, no smell, mixes completely, no flame colour, no residue. Deduction: the control; no preliminary clue.
    - E: clear liquid, faint earthy smell, mixes completely, no flame colour, white residue on evaporation. Deduction: dissolved salts; nitrate suspected only after the brown-ring test.
    - F (store hydrate, MgSO₄·7H₂O): white crystals, odourless, dissolves completely, no flame colour; on heating, colourless droplets condense on the cool upper wall and the crystals crumble to a white powder. Deduction: a hydrated salt; the water of crystallisation can be calculated.
  - **Precautions (past tense):** odours were wafted, never inhaled directly · nothing was tasted · the nichrome wire was cleaned between samples · only a small portion was heated, with the tube mouth pointing away from people · the hard-glass tube was allowed to cool before it was touched · lead salts were handled with gloves or by the teacher.
  - **Sources of error:** a dirty wire carried sodium from one sample to the next and gave a yellow flame everywhere · a smoky flame hid a pale colour · too much sample made the heating violent · a cold tube cracked when it was heated too quickly.
  - **Analysis questions (5, locked):** Which samples were indistinguishable by appearance alone, and why does that matter? · Why is a flame test not a confirmatory test? · What does the brown film on A suggest, and what test would you do next? · Why does the residue stay on the filter paper while the salt passes through? · What does the heating of F prove about the original crystals?
- **3. Make Sense · Concepts & 3D Zoom (15 min)**
  - **Definitions (`#concepts`):** *qualitative analysis* is the identification of the substances present in a sample, without measuring how much; *quantitative analysis* measures how much. An *observation* is what you see, smell or hear; an *inference* is the ion, gas or substance that the observation proves. A *cation* is a positive ion; an *anion* is a negative ion; a *precipitate* is an insoluble solid formed in solution; the *filtrate* is the liquid that passes through the filter paper; the *residue* is the solid left on it. A *hydrated salt* contains water of crystallisation built into its crystal; heating drives it off and leaves the *anhydrous* salt.
  - **Solubility rules (`.tbl`):** all nitrates soluble · all sodium, potassium and ammonium salts soluble · chlorides soluble except AgCl, PbCl₂ (soluble in hot water) and Hg₂Cl₂ · sulphates soluble except BaSO₄, PbSO₄ and SrSO₄ (CaSO₄ sparingly soluble) · carbonates soluble only for Na⁺, K⁺ and NH₄⁺ · sulphides and sulphites soluble only for Na⁺, K⁺ and NH₄⁺ (with CaS and MgS noted as exceptions) · hydroxides soluble only for NaOH, KOH and NH₄OH (Ca(OH)₂ and Ba(OH)₂ moderately/sparingly soluble).
  - **Flame colours (`.eq`):** Na golden-yellow · K lilac · Ca brick-red · Cu bluish-green · Ba apple-green. Lead is not identified by a school flame test.
  - **Action of heat (`.tbl`):** ZnCO₃/Zn(NO₃)₂ → ZnO yellow hot, white cold · PbCO₃/Pb(NO₃)₂ → PbO reddish-brown hot, yellow cold · CuCO₃/Cu(NO₃)₂ → CuO black · FeSO₄·7H₂O → white anhydrous FeSO₄, then reddish-brown Fe₂O₃ with SO₂ and SO₃ · Group 1 nitrates → nitrite + O₂ · heavy-metal nitrates → oxide + NO₂ + O₂ · NH₄Cl/NH₄NO₃ sublime/recombine on the cool wall.
  - **Equations (`.eq`):** `MgSO₄·7H₂O(s) → MgSO₄(s) + 7H₂O(g)` · `CuSO₄·5H₂O(s) → CuSO₄(s) + 5H₂O(g)` · `2FeSO₄(s) → Fe₂O₃(s) + SO₂(g) + SO₃(g)`.
  - **`.callout.big`:** preliminary tests narrow the field. They never confirm an ion; confirmation needs a wet test with a known result.
  - **Comparison table (`#props-table`):** appearance · solubility · flame · dry heat: what each can tell you, what it cannot, and the next test it suggests.
  - **Position Explorer (`#ph-explorer`):** pins for the six samples showing the preliminary clue and the next reagent to use.
  - **3D Zoom (`#zoom`, scene key `zoom`, kit `analysis-zoom`, modes `hydrate` and `flame`):** the hydrate lattice with water molecules leaving as the tube is heated; then a metal ion in the flame, electrons excited to a higher level and dropping back with a characteristic colour. Counters: water molecules lost, temperature, flame colour.
- **4. Apply · Worked Examples, The Bridge & Quiz (20 min)**
  - **Worked Example 1 (molar mass and percentage water of MgSO₄·7H₂O, 4 steps):**
    1. `M(MgSO₄) = 24 + 32 + 4 × 16 = 24 + 32 + 64 = 120 g mol⁻¹`.
    2. `M(7H₂O) = 7 × 18 = 126 g mol⁻¹`.
    3. `M(MgSO₄·7H₂O) = 120 + 126 = 246 g mol⁻¹`.
    4. `% water = (126 ÷ 246) × 100 = 51.2 %`.
    - **Answer:** `246 g mol⁻¹`; `51.2 %` water.
  - **Worked Example 2 (finding x from a heating experiment, 5 steps):** `4.92 g` of hydrated magnesium sulphate leaves `2.40 g` of anhydrous salt. Find `x` in MgSO₄·xH₂O.
    1. `m(H₂O) = 4.92 − 2.40 = 2.52 g`.
    2. `n(MgSO₄) = 2.40 ÷ 120 = 0.0200 mol`.
    3. `n(H₂O) = 2.52 ÷ 18 = 0.140 mol`.
    4. `x = 0.140 ÷ 0.0200 = 7.0`.
    5. Formula: `MgSO₄·7H₂O`.
    - **Answer:** `x = 7`.
  - **Worked Example 3 (a solubility deduction, 3 steps):** `5.00 g` of a mixture of sodium chloride and calcium carbonate is stirred with water and filtered. The dry residue is `0.80 g`. Find the mass and percentage of sodium chloride.
    1. `m(NaCl) = 5.00 − 0.80 = 4.20 g`.
    2. `% NaCl = (4.20 ÷ 5.00) × 100 = 84.0 %`.
    3. The residue is `CaCO₃`, which is insoluble; the filtrate contains `NaCl`.
    - **Answer:** `4.20 g` NaCl, `84.0 %`; residue `0.80 g` CaCO₃.
  - **Worked Example 4 (reading a flame and a residue, 3 steps):** A white solid gives a brick-red flame; on strong heating it gives a colourless gas that turns limewater milky, and a white residue that is still white when cold. Deduce what you can.
    1. Brick-red flame → Ca²⁺ present.
    2. Gas turns limewater milky → CO₂, so a carbonate is present.
    3. White residue hot and cold → CaO (not ZnO or PbO, which change colour). The sample is likely CaCO₃.
    - **Answer:** calcium carbonate; the flame and the gas together are strong evidence, but a wet test on the residue is still needed before "confirmed".
  - **The Bridge (`#bridge`):** sort the five case samples on the evidence board: A and D are both clear, but A leaves a film; C is a calcium salt and only partly dissolves; B is polluted and smells of sulphur; E leaves a white residue. `.callout.big#big-idea`: *preliminary tests tell you where to look, not what is there; the next step is a wet test with a known result.* Verdict card: A needs a sulphate test; B needs cation tests; C needs an acid test; E needs the brown ring.
  - **Quiz (`#quiz`), 12 topics (from `03-questions.md`):** definition of qualitative analysis · observation versus inference · cation and anion definitions · precipitate, filtrate and residue · solubility of nitrates · solubility of chlorides · solubility of sulphates · solubility of carbonates · flame colour of Na, K, Ca and Cu · hot/cold colour of ZnO and PbO · water of crystallisation · what a preliminary test cannot prove.
- **5. Reflect & Assignment (10 min + 40 min home)**
  - **I can (1–4):** separate an observation from an inference · use the solubility rules · name the flame colour of the common metals · describe the action of heat on a hydrated salt · calculate `x` in a hydrate.
  - **Exit ticket (`.aq`, 2 marks):** `3.00 g` of a hydrate leaves `1.80 g` of anhydrous salt of molar mass `120 g mol⁻¹`. Find the moles of water lost. Locked solution: `m(H₂O) = 3.00 − 1.80 = 1.20 g`, then `n(H₂O) = 1.20 ÷ 18 = 0.0667 mol`.
  - **Blank-page recall (`#recall-box`, 6 points):** definition of qualitative analysis · observation versus inference · three solubility rules · four flame colours · what happens when a hydrate is heated · one precaution for heating and one for smelling.
  - **Home Assignment (`#assignment`):**
    - **Part A (practical home investigation, 0 marks, safety first):** with an adult, place a small sample of table salt, sugar, chalk dust, baking soda and detergent on separate clean saucers. Record appearance and solubility in water; waft (do not inhale) any smell; heat a tiny amount of each on a metal spoon held with a cloth, away from the face. Do not heat lead-containing or unknown materials, do not taste, and wash hands afterwards. Write one line on what each observation can and cannot prove.
    - **Part B (30 marks, written; `b1`–`b8`, locked model solutions with examiner notes):** b1 (4) observation versus inference in five table lines · b2 (4) solubility rules applied to six salts · b3 (4) flame colours and their limits · b4 (4) action of heat on four salts · b5 (4) hydrate calculation · b6 (4) filtrate and residue reasoning · b7 (3) why a clear solution is not necessarily pure · b8 (3) design a preliminary test order for a white powder. Total 30.
  - **Teacher notes (`#teacher-notes`):** timetable as in the shared shell. Competences: **L1** (predict before testing), **L2** (students describe the factory and market samples in their own words and in a Nigerian language, then translate), **L3** (wafting, goggles, lead safety), **L4** (read a table and a flame), **L5** (use the virtual bench). Support: a solubility-rule card. Stretch: why sodium contamination ruins a potassium flame test.

---

### LESSON 02: Two Alkalis, Two Fingerprints — Cations with NaOH and NH₃
- **Folder:** `html/lessons/lesson-02/` · **Duration:** 80 min · **Competences:** L1, L3, L4, L5
- **Guiding question:** How can two colourless reagents make different metal ions show themselves?
- **Objectives:**
  1. **01** · Describe the reaction of Ca²⁺, Cu²⁺, Fe²⁺, Fe³⁺ and NH₄⁺ with NaOH and NH₃, in drops and in excess.
  2. **02** · Explain why the excess result is as important as the drops result.
  3. **03** · Write ionic equations for the hydroxide precipitates and for the ammonium gas test.
  4. **04** · Use the results to identify the cations in the case samples.
  5. **05** · Calculate the mass of a hydroxide precipitate from a given amount of ion.

#### 0. Do Now (5 min, `from: 1`)
1. **Q:** What colour is a copper(II) salt in solution? **A:** Blue (or blue-green).
2. **Q:** What is a precipitate? **A:** An insoluble solid formed when two solutions react.
3. **Q:** What flame colour does calcium give? **A:** Brick-red. *(Revisit Lesson 1 →)*
4. **Q:** Which ions make a solution colourless? **A:** Ions of Group 1 and Group 2 metals, NH₄⁺, Zn²⁺, Al³⁺ and Pb²⁺ (when no coloured anion is present).

#### 1. Wonder · Story & Wonder Wall (10 min)
- **3D Story (`story.js`), Set 2:**
  1. `who: "zainab"`: lines up three filtrates from A, B and C. "A is clear, B is dark, C is cloudy. Where do I start?"
  2. `who: "eze"`: "Two alkalis. Sodium hydroxide gives every solution a dose of OH⁻. Ammonia gives a smaller dose, and it can also grab the metal as a ligand."
  3. `who: "chidi"`: "So if I see a white precipitate, it is calcium. White means calcium."
  4. `who: "eze"`: adds NaOH to A: a dirty-green precipitate appears, then turns brown at the surface. "Is that calcium?"
  5. `who: "zainab"`: "No. It is iron(II), and the air is turning it brown."
  6. `who: "eze"`: "Now add excess. The drops tell you a precipitate formed; the excess tells you whether it dissolves. Both lines earn marks."
- **Wonder Wall prompt:** *Why does the same reagent give different colours with different ions, and why must we record what happens in excess?* Seed notes (4): "Iron(II) is green, iron(III) is brown (Zainab)" · "Copper gives blue (Chidi)" · "Ammonia dissolves some precipitates (Eze)" · "A white precipitate could be calcium, zinc, aluminium or lead (Audu)".

#### 2. Investigate · Sort Game & Virtual Bench (25 min)
- **2A Sort (`#sort`):** *What do you see first with NaOH?* Bins (3): `coloured precipitate` · `white precipitate` · `no precipitate`. Items (10):
  - Cu²⁺ → `coloured precipitate` (blue)
  - Fe²⁺ → `coloured precipitate` (dirty green)
  - Fe³⁺ → `coloured precipitate` (reddish-brown)
  - Ca²⁺ → `white precipitate`
  - Zn²⁺ → `white precipitate`
  - Al³⁺ → `white precipitate`
  - Pb²⁺ → `white precipitate`
  - NH₄⁺ → `no precipitate`
  - Na⁺ → `no precipitate`
  - K⁺ → `no precipitate`
- **2B Virtual Bench (`#practical`, scene key `bench`, 3D Three.js, NEW kit `analysis-bench`, `cations-basic` mode):**
  - **Method cards (4):**
    1. Place `2 cm³` of each cation solution in a clean tube: Ca²⁺, Cu²⁺, Fe²⁺, Fe³⁺, NH₄⁺.
    2. Add NaOH solution **in drops**, record the colour, then add **in excess**, record whether the precipitate dissolves or changes.
    3. Repeat with NH₃ solution on fresh portions, in drops and then in excess.
    4. Warm the ammonium tube gently and test the gas with moist red litmus and a glass rod dipped in concentrated HCl.
  - **Scene (`bench`):** parts `rack`, `tubeCa`, `tubeCu`, `tubeFe2`, `tubeFe3`, `tubeNH4`, `dropperNaOH`, `dropperNH3`, `litmusRed`, `glassRod`, `burner`. Controls: choose cation, choose reagent, **Drops**, **Excess**, **Warm**, **Stand 1 min**, **Reset**. The precipitate colour and settling come from the ion model; the Fe²⁺ tube darkens on standing; the Cu²⁺ tube turns deep blue when NH₃ is in excess. Emits `l2:bench` per test and `l2:bench-done` after all five cations have been tested with both reagents.
  - **Results table (`#results-table`):** Cation · colour in solution · NaOH drops · NaOH excess · NH₃ drops · NH₃ excess · confirmatory note.
  - **Expected results (`#expected`):**
    - Ca²⁺: colourless; white ppt with NaOH, insoluble in excess; no precipitate with NH₃ (the OH⁻ concentration is too low); confirm by brick-red flame and white CaC₂O₄ with ammonium oxalate.
    - Cu²⁺: blue; blue ppt with NaOH, insoluble in excess; light-blue ppt with NH₃, soluble in excess to a deep-blue solution; confirm by the deep-blue ammine complex.
    - Fe²⁺: pale green; dirty-green ppt with NaOH, insoluble in excess, turning brown on standing; same with NH₃; confirm with K₃[Fe(CN)₆] (Turnbull's blue) and by decolourising acidified KMnO₄.
    - Fe³⁺: yellow-brown; reddish-brown ppt with NaOH, insoluble in excess; same with NH₃; confirm with KSCN (blood-red) or K₄[Fe(CN)₆] (Prussian blue).
    - NH₄⁺: colourless; no precipitate with NaOH, but on warming a colourless gas turns moist red litmus blue and gives dense white fumes with concentrated HCl; no visible reaction with NH₃; confirm with Nessler's reagent (brown ppt).
  - **Precautions (past tense):** fresh portions were used for each reagent · the dropper was not allowed to touch the solution · the tubes were shaken gently, not stoppered and inverted · the ammonium tube was warmed gently with the mouth pointing away · concentrated HCl was handled in the fume cupboard.
  - **Sources of error:** too much reagent at the start hid the drops observation · a dirty tube carried Fe³⁺ into the Fe²⁺ test · the Fe²⁺ precipitate was judged after it had already oxidised · ammonia fumes were mistaken for the gas from the ammonium salt.
  - **Analysis questions (5, locked):** Why is a white precipitate not enough to identify calcium? · Why does NH₃ give no precipitate with Ca²⁺? · What happens to Fe(OH)₂ on standing, and why? · Which cation gives a deep-blue solution in excess NH₃? · Why must the ammonium tube be warmed before the gas is tested?
- **3. Make Sense · Concepts & 3D Zoom (15 min)**
  - **Definitions (`#concepts`):** a *hydroxide precipitate* forms when OH⁻ ions from an alkali join metal ions in solution and the product is insoluble. *Drops* means a small amount of reagent, enough to start the precipitate; *excess* means more reagent than needed to react with all the ions. An *amphoteric* hydroxide dissolves in excess alkali; a *complex* ion forms when ligands such as NH₃ or OH⁻ bond to a metal ion.
  - **Equations (`.eq`):** `Ca²⁺ + 2OH⁻ → Ca(OH)₂(s)` · `Cu²⁺ + 2OH⁻ → Cu(OH)₂(s)` · `Cu(OH)₂(s) + 4NH₃ → [Cu(NH₃)₄]²⁺ + 2OH⁻` · `Fe²⁺ + 2OH⁻ → Fe(OH)₂(s)` · `4Fe(OH)₂(s) + O₂ + 2H₂O → 4Fe(OH)₃(s)` · `Fe³⁺ + 3OH⁻ → Fe(OH)₃(s)` · `NH₄⁺ + OH⁻ → NH₃(g) + H₂O`.
  - **`.callout.big`:** NaOH supplies a high concentration of OH⁻; NH₃ supplies a low concentration and can also act as a ligand. The drops tell you a precipitate formed; the excess tells you whether it dissolves.
  - **Comparison table (`#props-table`):** cation · colour in solution · NaOH drops · NaOH excess · NH₃ drops · NH₃ excess · confirmatory test.
  - **Cation Explorer (`#ph-explorer`):** pins for Ca²⁺, Cu²⁺, Fe²⁺, Fe³⁺ and NH₄⁺ showing the drops and excess results.
  - **3D Zoom (`#zoom`, scene key `zoom`, kit `analysis-zoom`, modes `hydroxide` and `ammine`):** a metal aquo complex in water; OH⁻ removes a water ligand and the hydroxide lattice grows and settles; then NH₃ ligands replace water around Cu²⁺, and the solution turns deep blue. Counters: OH⁻ added, precipitate particles, ligands attached, colour.
- **4. Apply · Worked Examples, The Bridge & Quiz (20 min)**
  - **Worked Example 1 (ionic equation for iron(III), 3 steps):** Write the ionic equation for Fe³⁺ with NaOH.
    1. Write the ions: `Fe³⁺` and `OH⁻`.
    2. Balance the charge: three OH⁻ are needed for one Fe³⁺.
    3. `Fe³⁺ + 3OH⁻ → Fe(OH)₃(s)`.
    - **Answer:** `Fe³⁺ + 3OH⁻ → Fe(OH)₃(s)`.
  - **Worked Example 2 (deducing a cation from a table, 3 steps):** A green solution gives a dirty-green precipitate with NaOH that turns brown on standing; with NH₃ it gives the same green precipitate. Name the cation.
    1. The green colour and the dirty-green precipitate point to Fe²⁺.
    2. The brown colour on standing is Fe(OH)₂ oxidising to Fe(OH)₃.
    3. NH₃ gives the same result because both reagents supply OH⁻; the confirmatory test is Turnbull's blue with K₃[Fe(CN)₆].
    - **Answer:** Fe²⁺.
  - **Worked Example 3 (mass of copper(II) hydroxide, 3 steps):** `25.0 cm³` of `0.0200 mol dm⁻³` CuSO₄ is treated with excess NaOH. Find the mass of Cu(OH)₂ precipitated (`M = 98 g mol⁻¹`).
    1. `n(CuSO₄) = 0.0200 × 0.0250 = 0.000500 mol`.
    2. Ratio 1:1, so `n(Cu(OH)₂) = 0.000500 mol`.
    3. `m = 0.000500 × 98 = 0.0490 g`.
    - **Answer:** `0.0490 g`.
  - **Worked Example 4 (why ammonia gives no precipitate with calcium, 3 steps):** Explain why NH₃(aq) gives no precipitate with Ca²⁺, while NaOH does.
    1. NH₃ is a weak base, so the concentration of OH⁻ is low.
    2. The ionic product of Ca²⁺ and OH⁻ does not reach the solubility product of Ca(OH)₂.
    3. NaOH supplies a high concentration of OH⁻, so Ca(OH)₂ precipitates.
    - **Answer:** the low [OH⁻] in ammonia is not enough to exceed Ksp(Ca(OH)₂).
  - **The Bridge (`#bridge`):** identify the cations in A, B and C. A gives a dirty-green precipitate turning brown (Fe²⁺) plus a white precipitate with NaOH that does not dissolve (Ca²⁺); B gives a blue precipitate (Cu²⁺); C gives a white precipitate that does not dissolve in excess (Ca²⁺). `.callout.big#big-idea`: *two alkalis, two doses, two lines of evidence per ion.* Verdict card: A is iron- and calcium-rich; B contains copper; C is a calcium salt.
  - **Quiz (`#quiz`), 12 topics:** colour of Cu²⁺, Fe²⁺, Fe³⁺ solutions · NaOH with Cu²⁺ · NaOH with Fe²⁺ · NaOH with Fe³⁺ · NaOH with Ca²⁺ · NH₃ with Cu²⁺ · NH₃ with Fe²⁺ · NH₃ with Ca²⁺ · the ammonium gas test · ionic equation for Fe³⁺ · meaning of excess · why a white precipitate is not enough.
- **5. Reflect & Assignment (10 min + 40 min home)**
  - **I can (1–4):** give the NaOH drops and excess result for five cations · give the NH₃ drops and excess result · write the ionic equation for a hydroxide precipitate · explain the ammonium gas test · calculate the mass of a precipitate.
  - **Exit ticket (2 marks):** `50.0 cm³` of `0.0100 mol dm⁻³` FeCl₃ is treated with excess NaOH. Find the moles of Fe(OH)₃ formed. Locked solution: `n(FeCl₃) = 0.0100 × 0.0500 = 0.000500 mol`; ratio 1:1, so `n(Fe(OH)₃) = 0.000500 mol`.
  - **Blank-page recall:** the five cation colours · NaOH drops/excess for each · NH₃ drops/excess for each · the ammonium gas test · two ionic equations · one precaution.
  - **Home Assignment (`#assignment`):**
    - **Part A (practical home investigation, 0 marks):** paper work only. Make a table of five household metal-containing solutions or solids (e.g., iron supplement, copper wire in vinegar left overnight with adult supervision, chalk slurry, salt water, cloudy limewater) and predict what NaOH and NH₃ would do. Do not test unknown household chemicals; do not handle lead or batteries.
    - **Part B (30 marks, `b1`–`b8`):** b1 (4) NaOH drops/excess table for five cations · b2 (4) NH₃ drops/excess table · b3 (4) ionic equations for four precipitates · b4 (4) ammonium gas test described in the past tense · b5 (4) deduction from a mixed observation table · b6 (4) mass of precipitate calculation · b7 (3) why excess matters · b8 (3) explain the Fe²⁺ colour change on standing. Total 30.
  - **Teacher notes:** timetable as in the shell. Competences: **L1** (predict a colour before adding), **L3** (NaOH and NH₃ are corrosive; goggles; fume cupboard for concentrated HCl), **L4** (table, colour, equation), **L5** (virtual bench). Support: a cation-colour strip. Stretch: write the equation for the copper ammine complex and explain the colour change.

---

### LESSON 03: The Amphoteric Three — Zn²⁺, Al³⁺ and Pb²⁺, and the Confirmatory Tests
- **Folder:** `html/lessons/lesson-03/` · **Duration:** 80 min · **Competences:** L1, L3, L4, L5, L7
- **Guiding question:** When three ions give the same white precipitate, how do we prove which one is there?
- **Objectives:**
  1. **01** · Describe the reactions of Zn²⁺, Al³⁺ and Pb²⁺ with NaOH and NH₃, in drops and in excess.
  2. **02** · Explain amphoteric behaviour and complex-ion formation.
  3. **03** · Use confirmatory tests (KI, K₂CrO₄, KSCN, K₄[Fe(CN)₆], K₃[Fe(CN)₆], Nessler's reagent) to separate ions that share an observation.
  4. **04** · Assemble the full cation matrix and use it on the case samples.
  5. **05** · Calculate the mass of a confirmatory precipitate.

#### 0. Do Now (5 min, `from: 1, 2`)
1. **Q:** What does "amphoteric" mean? **A:** A substance that can react with both an acid and an alkali.
2. **Q:** What is the colour of the precipitate Fe²⁺ gives with NaOH? **A:** Dirty green, turning brown on standing. *(Revisit Lesson 2 →)*
3. **Q:** What gas is released when an ammonium salt is warmed with NaOH? **A:** Ammonia, NH₃. *(Revisit Lesson 2 →)*
4. **Q:** Why is a white precipitate not enough to name an ion? **A:** Several ions give white precipitates; the excess result and a confirmatory test are needed. *(Revisit Lesson 2 →)*

#### 1. Wonder · Story & Wonder Wall (10 min)
- **3D Story (`story.js`), Set 1 then Set 2:**
  1. `shot: [[0, 2.4, 8.0], [0, 1.0, 0]]` (Set 1), `who: "zainab"`: holds a drainage sample. "The battery sheds are right there. If lead is in this water, the children are in danger."
  2. `who: "chidi"`: "But the white precipitate in excess NaOH dissolved. That means aluminium, and aluminium is not dangerous."
  3. `who: "eze"` (Set 2): "Zinc, aluminium and lead all dissolve in excess NaOH. The excess alone cannot tell them apart."
  4. `who: "eze"`: adds KI to the drainage filtrate: a bright yellow precipitate. "Lead(II) iodide. Now we have a name."
  5. `who: "zainab"`: "And C? It also gave a white precipitate. Is C lead too?"
  6. `who: "eze"`: "C's precipitate did not dissolve in excess, and KI gave no yellow. C is calcium, not lead. This is why we confirm."
- **Wonder Wall prompt:** *Three ions give a white precipitate that dissolves in excess NaOH. What extra tests would you design to tell them apart, and what would you use as a control?* Seed notes (4): "Add KI to find lead (Zainab)" · "Ammonia dissolves zinc but not aluminium (Eze)" · "A yellow precipitate is lead chromate (Chidi)" · "Test a known sample beside the unknown (Audu)".

#### 2. Investigate · Sort Game & Virtual Bench (25 min)
- **2A Sort (`#sort`):** *Which amphoteric ion is this?* Bins (3): `Zn²⁺` · `Al³⁺` · `Pb²⁺`. Items (10):
  - white ppt with NaOH, soluble in excess; white ppt with NH₃, soluble in excess → `Zn²⁺`
  - white ppt with NaOH, soluble in excess; white ppt with NH₃, insoluble in excess → `Al³⁺`
  - white ppt with NaOH, soluble in excess; white ppt with NH₃, insoluble in excess; yellow ppt with KI → `Pb²⁺`
  - white ppt with NaOH, soluble in excess; yellow ppt with K₂CrO₄ → `Pb²⁺`
  - white ppt with NaOH, soluble in excess; white ppt with NH₃, soluble in excess; no yellow with KI → `Zn²⁺`
  - white ppt with NaOH, soluble in excess; white ppt with NH₃, insoluble; no yellow with KI → `Al³⁺`
  - white ppt with dil. HCl, soluble on boiling and reappearing on cooling → `Pb²⁺`
  - white ppt with NaOH, soluble in excess; white ppt with NH₃, insoluble in excess; no yellow with K₂CrO₄ → `Al³⁺`
  - white ppt with NaOH, soluble in excess; white ppt with K₄[Fe(CN)₆] → `Zn²⁺`
  - white ppt with NaOH, soluble in excess; white ppt with NH₃, soluble in excess; no yellow with KI or K₂CrO₄ → `Zn²⁺`
- **2B Virtual Bench (`#practical`, scene key `bench`, 3D Three.js, NEW kit `analysis-bench`, `cations-advanced` mode):**
  - **Method cards (4):**
    1. Test fresh portions of Zn²⁺, Al³⁺ and Pb²⁺ with NaOH in drops and excess; record whether the precipitate dissolves.
    2. Test fresh portions with NH₃ in drops and excess; record whether the precipitate dissolves.
    3. Confirm lead with KI (yellow PbI₂) and K₂CrO₄ (yellow PbCrO₄); confirm zinc with excess NH₃; confirm aluminium by its insolubility in excess NH₃ and the negative KI/K₂CrO₄ tests.
    4. Run the same tests on the case filtrates, with a known sample beside each unknown as a control.
  - **Scene (`bench`):** parts `rack`, `tubeZn`, `tubeAl`, `tubePb`, `dropperNaOH`, `dropperNH3`, `dropperKI`, `dropperK2CrO4`, `yellowPpt`, `whitePpt`, `cobaltGlass`. Controls: choose ion, choose reagent, **Drops**, **Excess**, **Add KI**, **Add K₂CrO₄**, **Control**, **Reset**. The yellow PbI₂ appears as a dense, granular precipitate; the white hydroxides are gelatinous. Emits `l3:bench` per confirmatory test and `l3:bench-done` after Zn, Al and Pb have each been distinguished.
  - **Results table (`#results-table`):** Ion · NaOH drops · NaOH excess · NH₃ drops · NH₃ excess · KI · K₂CrO₄ · conclusion.
  - **Expected results (`#expected`):**
    - Zn²⁺: white gelatinous ppt with NaOH, soluble in excess → `[Zn(OH)₄]²⁻`; white ppt with NH₃, soluble in excess → `[Zn(NH₃)₄]²⁺`; no yellow with KI.
    - Al³⁺: white gelatinous ppt with NaOH, soluble in excess → `[Al(OH)₄]⁻`; white ppt with NH₃, insoluble in excess; no yellow with KI or K₂CrO₄. The negative confirmatory tests separate it from Pb²⁺.
    - Pb²⁺: white ppt with NaOH, soluble in excess → `[Pb(OH)₄]²⁻`; white ppt with NH₃, insoluble in excess; bright yellow PbI₂ with KI; yellow PbCrO₄ with K₂CrO₄; white PbCl₂ with dilute HCl, soluble on boiling and reappearing on cooling.
  - **Precautions (past tense):** lead salts were handled with gloves and not poured down the sink · fresh portions were used for each confirmatory reagent · the KI and K₂CrO₄ tests were done in the fume cupboard or with good ventilation · the control was run beside the unknown · the yellow precipitates were not confused with the yellow colour of the reagent.
  - **Sources of error:** excess reagent was added before the drops observation was recorded · a yellow colour from the reagent was mistaken for a precipitate · the control was omitted, so a contaminant looked like a positive result · lead salts were not disposed of safely.
  - **Analysis questions (5, locked):** Why can excess NaOH not separate Zn²⁺ from Al³⁺? · Which reagent confirms Pb²⁺, and what colour is the precipitate? · How does NH₃ separate Zn²⁺ from Al³⁺? · Why is a control important in a confirmatory test? · Why is lead contamination more serious than excess iron in drinking water?
- **3. Make Sense · Concepts & 3D Zoom (15 min)**
  - **Definitions (`#concepts`):** an *amphoteric hydroxide* dissolves in excess alkali because it reacts to form a soluble complex ion. A *ligand* is an ion or molecule that bonds to a metal ion; NH₃ and OH⁻ are ligands here. A *confirmatory test* is a test whose positive result is unique to one ion under the conditions used. *Present* means the observation is consistent with the ion; *confirmed* means the confirmatory test has also been positive.
  - **Equations (`.eq`):** `Zn(OH)₂(s) + 2OH⁻ → [Zn(OH)₄]²⁻` · `Zn(OH)₂(s) + 4NH₃ → [Zn(NH₃)₄]²⁺ + 2OH⁻` · `Al(OH)₃(s) + OH⁻ → [Al(OH)₄]⁻` · `Pb(OH)₂(s) + 2OH⁻ → [Pb(OH)₄]²⁻` · `Pb²⁺ + 2I⁻ → PbI₂(s)` · `Pb²⁺ + CrO₄²⁻ → PbCrO₄(s)` · `Fe³⁺ + SCN⁻ → [Fe(SCN)]²⁺`.
  - **`.callout.big`:** the excess result narrows the field; the confirmatory test names the ion. Never write "confirmed" from a shared observation.
  - **Comparison table (`#props-table`):** Zn²⁺, Al³⁺ and Pb²⁺ against NaOH excess, NH₃ excess, KI, K₂CrO₄, dilute HCl, and the confirmatory conclusion.
  - **Cation Explorer (`#ph-explorer`):** the full 11-cation matrix with the confirmatory column highlighted.
  - **3D Zoom (`#zoom`, scene key `zoom`, kit `analysis-zoom`, modes `amphoteric` and `confirm`):** the hydroxide solid at the particle scale; excess OH⁻ pulls the metal centres into solution as complex ions; then Pb²⁺ and I⁻ build the yellow PbI₂ lattice, while Fe³⁺ and SCN⁻ form the blood-red complex. Counters: OH⁻ added, complex ions formed, precipitate mass, colour.
- **4. Apply · Worked Examples, The Bridge & Quiz (20 min)**
  - **Worked Example 1 (separating the three, 4 steps):** A white precipitate dissolves in excess NaOH. How would you decide whether the ion is Zn²⁺, Al³⁺ or Pb²⁺?
    1. Add NH₃ to a fresh portion: if the precipitate dissolves in excess, Zn²⁺ is present.
    2. If it does not dissolve, test with KI: a yellow precipitate confirms Pb²⁺.
    3. If KI gives no yellow and NH₃ does not dissolve the precipitate, Al³⁺ is present.
    4. Confirm Al³⁺ by excluding the other two with a control and negative KI/K₂CrO₄ tests.
    - **Answer:** NH₃ separates Zn²⁺; KI confirms Pb²⁺; the remainder is Al³⁺.
  - **Worked Example 2 (amphoteric equation, 3 steps):** Write the equation for aluminium hydroxide dissolving in excess NaOH.
    1. The solid is `Al(OH)₃`.
    2. Excess OH⁻ reacts with it to form the aluminate complex.
    3. `Al(OH)₃(s) + OH⁻ → [Al(OH)₄]⁻`.
    - **Answer:** `Al(OH)₃(s) + OH⁻ → [Al(OH)₄]⁻`.
  - **Worked Example 3 (mass of lead(II) iodide, 4 steps):** `50.0 cm³` of `0.0100 mol dm⁻³` Pb(NO₃)₂ is treated with excess KI. Find the mass of PbI₂ precipitated (`Pb = 207`, `I = 127`).
    1. `n(Pb(NO₃)₂) = 0.0100 × 0.0500 = 0.000500 mol`.
    2. Ratio 1:1, so `n(PbI₂) = 0.000500 mol`.
    3. `M(PbI₂) = 207 + 2 × 127 = 207 + 254 = 461 g mol⁻¹`.
    4. `m = 0.000500 × 461 = 0.2305 g`.
    - **Answer:** `0.2305 g` (about `0.231 g`).
  - **Worked Example 4 (why ammonia separates zinc from aluminium, 3 steps):** Explain why excess NH₃ dissolves Zn(OH)₂ but not Al(OH)₃.
    1. Zn²⁺ can form a stable soluble ammine complex with NH₃.
    2. Al³⁺ does not form a soluble ammine complex under these conditions; its hydroxide stays insoluble.
    3. The difference is the stability of the complex, not the amount of OH⁻ alone.
    - **Answer:** Zn²⁺ forms `[Zn(NH₃)₄]²⁺`; Al³⁺ does not.
  - **The Bridge (`#bridge`):** confirm the dangerous ion in B: the white precipitate in excess NaOH plus the bright yellow KI precipitate is Pb²⁺. C's white precipitate does not dissolve in excess and gives no yellow with KI, so C is calcium, not lead. `.callout.big#big-idea`: *when ions share an observation, the confirmatory test is the only thing that earns the word "confirmed".* Verdict card: B contains lead(II); C is calcium carbonate; the factory's drainage is the hazard.
  - **Quiz (`#quiz`), 12 topics:** amphoteric definition · NaOH excess with Zn²⁺ · NH₃ excess with Zn²⁺ · NaOH excess with Al³⁺ · NH₃ excess with Al³⁺ · NaOH excess with Pb²⁺ · KI with Pb²⁺ · K₂CrO₄ with Pb²⁺ · PbCl₂ solubility on boiling · confirmatory test for Fe³⁺ · confirmatory test for Fe²⁺ · present versus confirmed.
- **5. Reflect & Assignment (10 min + 40 min home)**
  - **I can (1–4):** describe the amphoteric three with NaOH and NH₃ · explain complex-ion formation · choose a confirmatory test for Zn²⁺, Al³⁺, Pb²⁺, Fe²⁺ and Fe³⁺ · use a control · calculate the mass of a confirmatory precipitate.
  - **Exit ticket (2 marks):** A white precipitate dissolves in excess NaOH and gives a yellow precipitate with KI. Name the ion and write the equation for the yellow precipitate. Locked solution: Pb²⁺; `Pb²⁺ + 2I⁻ → PbI₂(s)`.
  - **Blank-page recall:** the amphoteric three table · the lead confirmatory tests · the iron confirmatory tests · the meaning of present and confirmed · one lead-safety rule · the zinc ammine equation.
  - **Home Assignment (`#assignment`):**
    - **Part A (practical home investigation, 0 marks):** paper work only. Design a flow chart that would separate a mixture of Zn²⁺, Al³⁺ and Pb²⁺ using NaOH, NH₃ and KI, with a control at each stage. Do not handle lead salts at home.
    - **Part B (30 marks, `b1`–`b8`):** b1 (4) complete the amphoteric table · b2 (4) equations for the three hydroxide dissolves · b3 (4) lead confirmatory tests and observations · b4 (4) iron confirmatory tests · b5 (4) a mixed-unknown deduction · b6 (4) mass of PbI₂ calculation · b7 (3) why excess alone is not enough · b8 (3) lead safety and disposal. Total 30.
  - **Teacher notes:** timetable as in the shell. Competences: **L1** (design a separation order), **L3** (lead salts are toxic; gloves, no sink disposal), **L4** (matrix, equation, confirmatory colour), **L5** (virtual bench), **L7** (protect the community water from battery waste). Support: a three-ion flow chart. Stretch: explain why PbCl₂ dissolves in hot water but PbI₂ does not.

---

### LESSON 04: Acid Radicals I — Gases from Acid, and How to Test a Gas
- **Folder:** `html/lessons/lesson-04/` · **Duration:** 80 min · **Competences:** L1, L3, L4, L5, L7
- **Guiding question:** What does a fizzing test tube actually prove — and how do we identify the gas that leaves it?
- **Objectives:**
  1. **01** · Describe the tests for CO₃²⁻/HCO₃⁻, SO₃²⁻ and S²⁻ using dilute acid.
  2. **02** · Identify the ten common gases from colour, odour, moist litmus and a confirmatory test.
  3. **03** · Choose a drying agent and a collection method for each gas, with a reason.
  4. **04** · Explain why a dry gas cannot change litmus.
  5. **05** · Calculate the mass and volume of a gas evolved from a known mass of solid.

#### 0. Do Now (5 min, `from: 1, 2, 3`)
1. **Q:** What gas turns limewater milky? **A:** Carbon dioxide, CO₂. *(Revisit Lesson 1 →)*
2. **Q:** What is the test for a carbonate with dilute acid? **A:** Effervescence; the gas turns limewater milky. *(Revisit Lesson 1 →)*
3. **Q:** What colour is moist blue litmus in an acid gas? **A:** Red (or faintly red for a weak acid gas). *(Revisit Lesson 1 →)*
4. **Q:** Why is a white precipitate not enough to identify a cation? **A:** Several cations give white precipitates; excess and a confirmatory test are needed. *(Revisit Lesson 3 →)*

#### 1. Wonder · Story & Wonder Wall (10 min)
- **3D Story (`story.js`), Set 1 then Set 2:**
  1. `who: "zainab"`: drops a pinch of the white treatment powder into dilute acid; it fizzes vigorously. "It is doing something. Is that good?"
  2. `who: "chidi"`: "Fizzing means carbon dioxide. Carbon dioxide is harmless. The powder is fine."
  3. `who: "eze"` (Set 2): "Fizzing means a gas. Which gas? We test it. And carbon dioxide is not harmless if it is coming from a powder that is supposed to purify water."
  4. `who: "zainab"`: opens the drainage sample; a rotten-egg smell rises. "This one smells like a bad egg."
  5. `who: "eze"`: "That is hydrogen sulphide. It is toxic. Waft it, do not breathe it. And notice: the gas tests use moist litmus, because a dry gas cannot make ions."
  6. `who: "chidi"`: "So I need more than one observation for every gas?" `who: "eze"`: "Four: effervescence, colour and odour, moist litmus, and the confirmatory test."
- **Wonder Wall prompt:** *A gas is colourless and smells of nothing. What tests would you run before you call it carbon dioxide?* Seed notes (4): "Limewater goes milky (Zainab)" · "Does it relight a splint? (Chidi)" · "Moist litmus first (Eze)" · "Could it be hydrogen? (Audu)".

#### 2. Investigate · Sort Game & Virtual Bench (25 min)
- **2A Sort (`#sort`):** *Which gas is this?* Bins (3): `CO₂` · `SO₂` · `H₂S`. Items (10):
  - turns limewater milky; colourless and odourless → `CO₂`
  - turns limewater milky; smells of burning matches → `SO₂`
  - turns acidified K₂Cr₂O₇ from orange to green; no precipitate → `SO₂`
  - blackens lead(II) ethanoate paper → `H₂S`
  - has a rotten-egg smell → `H₂S`
  - decolourises acidified KMnO₄ and turns dichromate green → `SO₂`
  - turns moist blue litmus faintly red only → `CO₂`
  - turns moist blue litmus red, then bleaches it → `SO₂`
  - gives a yellow deposit of sulphur with acidified dichromate → `H₂S`
  - is produced when dilute acid is added to a carbonate; the gas is colourless and odourless → `CO₂`
- **2B Virtual Bench (`#practical`, scene key `bench`, 3D Three.js, NEW kit `analysis-bench`, `gases` mode):**
  - **Method cards (4):**
    1. Add dilute HCl to a carbonate, a sulphite and a sulphide in separate tubes, and collect the gas.
    2. Test each gas with moist blue and red litmus, noting any bleaching.
    3. Run the confirmatory test: limewater for CO₂, acidified K₂Cr₂O₇ or KMnO₄ for SO₂, lead(II) ethanoate paper for H₂S.
    4. Choose a drying agent and a collection method: quicklime for NH₃, fused CaCl₂ or silica gel for H₂S, concentrated H₂SO₄ for CO₂ and SO₂; upward delivery for light gases, downward delivery for dense gases.
  - **Scene (`bench`):** parts `tubeCarbonate`, `tubeSulphite`, `tubeSulphide`, `dropperHCl`, `deliveryTube`, `gasJar`, `limewater`, `dichromate`, `permanganate`, `leadAcetate`, `litmusBlue`, `litmusRed`, `dryingTower`, `trough`. Controls: choose solid, **Add acid**, **Collect**, **Litmus**, **Limewater**, **Dichromate**, **Permanganate**, **Lead paper**, **Dry**, **Reset**. Gas bubbles and colour changes come from the model; a "dry gas" toggle shows litmus unchanged. Emits `l4:bench` per gas and `l4:bench-done` after CO₂, SO₂ and H₂S have each been identified with at least three observations.
  - **Results table (`#results-table`):** Gas · effervescence · colour · odour · moist litmus · confirmatory test · conclusion.
  - **Expected results (`#expected`):**
    - CO₂: vigorous effervescence; colourless; odourless; moist blue litmus faintly red; limewater milky, then clear in excess; no effect on acidified KMnO₄ or K₂Cr₂O₇.
    - SO₂: effervescence; colourless; smell of burning matches; moist blue litmus red, then bleached; acidified K₂Cr₂O₇ orange → green; acidified KMnO₄ decolourised; limewater milky, then clear.
    - H₂S: effervescence; colourless; rotten-egg smell; moist blue litmus faintly red; lead(II) ethanoate paper black; acidified K₂Cr₂O₇ green with a yellow sulphur deposit.
  - **Precautions (past tense):** the tube mouth was pointed away from the face · gases were wafted, never inhaled · H₂S and SO₂ tests were done in the fume cupboard · the delivery tube was removed from the liquid before heating stopped, to avoid suck-back · a dry gas was not expected to change litmus.
  - **Sources of error:** the gas was tested before the air in the apparatus was displaced · a dry delivery tube gave no litmus change · too much acid made the reaction violent · limewater was already cloudy, so the test was false.
  - **Analysis questions (5, locked):** Why must the litmus be moist? · Why does limewater turn milky and then clear? · How does SO₂ differ from CO₂ with acidified dichromate? · Why is H₂S dangerous even at low concentration? · Which drying agent would you choose for NH₃, and why not concentrated H₂SO₄?
- **3. Make Sense · Concepts & 3D Zoom (15 min)**
  - **Definitions (`#concepts`):** a *gas test* identifies a gas by its physical properties and a confirmatory reaction. *Effervescence* is the rapid production of bubbles of gas. A *drying agent* removes water vapour without reacting with the gas. *Upward delivery* (downward displacement of air) collects a gas lighter than air; *downward delivery* (upward displacement of air) collects a gas denser than air.
  - **Gas table (`.tbl`):** H₂, O₂, CO₂, NH₃, SO₂, H₂S, Cl₂, HCl, NO₂, H₂O vapour against colour, odour, moist litmus and confirmatory test.
  - **Equations (`.eq`):** `CO₃²⁻ + 2H⁺ → CO₂(g) + H₂O` · `HCO₃⁻ + H⁺ → CO₂(g) + H₂O` · `SO₃²⁻ + 2H⁺ → SO₂(g) + H₂O` · `S²⁻ + 2H⁺ → H₂S(g)` · `CO₂ + Ca(OH)₂ → CaCO₃(s) + H₂O` · `CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂` · `Cr₂O₇²⁻ + 3SO₂ + 2H⁺ → 2Cr³⁺ + 3SO₄²⁻ + H₂O` (orange to green). Hydrogencarbonates give the same CO₂ test as carbonates; the MgSO₄ distinction between CO₃²⁻ and HCO₃⁻ is not examined in this unit.
  - **Drying and collection (`.tbl`):** NH₃ quicklime, never concentrated H₂SO₄ or fused CaCl₂ · H₂S fused CaCl₂ or silica gel, never concentrated H₂SO₄ · CO₂/SO₂/HCl/Cl₂ concentrated H₂SO₄ · H₂/O₂ concentrated H₂SO₄ or fused CaCl₂ · upward delivery for H₂ and NH₃; downward delivery for CO₂, SO₂, Cl₂, HCl, H₂S and NO₂.
  - **`.callout.big`:** every gas needs four observations: effervescence, colour and odour, moist litmus, and the confirmatory test. A dry gas cannot change litmus because it cannot form H⁺ or OH⁻ ions.
  - **Comparison table (`#props-table`):** CO₂, SO₂ and H₂S against limewater, dichromate, permanganate, lead ethanoate, litmus, odour and safe handling.
  - **Gas Explorer (`#ph-explorer`):** ten gas cards; tap one to see its four observations and the correct collection method.
  - **3D Zoom (`#zoom`, scene key `zoom`, kit `analysis-zoom`, modes `gas-limewater`, `gas-dichromate` and `gas-lead`):** CO₂ joins Ca²⁺ and OH⁻ to build CaCO₃, then excess CO₂ forms soluble Ca(HCO₃)₂; SO₂ reduces orange dichromate to green Cr³⁺; H₂S joins Pb²⁺ to form black PbS. Counters: gas molecules, precipitate particles, colour.
- **4. Apply · Worked Examples, The Bridge & Quiz (20 min)**
  - **Worked Example 1 (mass of carbon dioxide, 3 steps):** `2.00 g` of pure calcium carbonate is treated with excess dilute HCl. Find the mass of CO₂ evolved (`CaCO₃ = 100`, `CO₂ = 44`).
    1. `n(CaCO₃) = 2.00 ÷ 100 = 0.0200 mol`.
    2. Ratio 1:1, so `n(CO₂) = 0.0200 mol`.
    3. `m(CO₂) = 0.0200 × 44 = 0.880 g`.
    - **Answer:** `0.880 g`.
  - **Worked Example 2 (volume of gas at s.t.p., 3 steps):** Find the volume of the CO₂ in Example 1 at s.t.p. (`1 mol = 22.4 dm³`).
    1. `V = n × 22.4`.
    2. `V = 0.0200 × 22.4 = 0.448 dm³`.
    3. Convert to `cm³`: `0.448 × 1000 = 448 cm³`.
    - **Answer:** `0.448 dm³` = `448 cm³`.
  - **Worked Example 3 (drying and collection, 3 steps):** Choose a drying agent and a collection method for ammonia, and explain each choice.
    1. Ammonia is alkaline and reacts with concentrated H₂SO₄, so quicklime (CaO) is used.
    2. Ammonia is lighter than air (Mr 17), so it is collected by upward delivery.
    3. Fused CaCl₂ is not used because it forms CaCl₂·8NH₃.
    - **Answer:** quicklime; upward delivery.
  - **Worked Example 4 (deducing an anion from gas tests, 3 steps):** A solid gives a colourless gas with dilute HCl. The gas smells of burning matches and turns acidified dichromate green. Name the anion.
    1. The smell and the dichromate colour change identify SO₂.
    2. SO₂ comes from a sulphite with acid.
    3. The anion is SO₃²⁻.
    - **Answer:** sulphite, SO₃²⁻.
  - **The Bridge (`#bridge`):** C fizzes with acid and gives CO₂, so it contains a carbonate; the "treatment powder" is not activated carbon or alum. B gives H₂S, so it contains sulphide from the anaerobic drainage. The factory's cleaning agent gives SO₂, so it contains a sulphite. `.callout.big#big-idea`: *a gas is identified by a set of observations, not by the fact that it fizzes.* Verdict card: C is a carbonate (later shown to be chalk); B contains sulphide; the cleaning agent contains sulphite.
  - **Quiz (`#quiz`), 12 topics:** gas from a carbonate · gas from a sulphite · gas from a sulphide · limewater test · limewater clearing in excess · acidified dichromate with SO₂ · acidified permanganate with SO₂ · lead ethanoate with H₂S · moist litmus rule · drying agent for NH₃ · collection of NH₃ · collection of CO₂.
- **5. Reflect & Assignment (10 min + 40 min home)**
  - **I can (1–4):** name the gas from each acid reaction · give four observations for a gas · choose a drying agent · choose a collection method · calculate the mass and volume of a gas.
  - **Exit ticket (2 marks):** `1.00 g` of CaCO₃ is treated with excess HCl. Find the moles of CO₂ evolved. Locked solution: `n(CaCO₃) = 1.00 ÷ 100 = 0.0100 mol`; ratio 1:1, so `n(CO₂) = 0.0100 mol`.
  - **Blank-page recall:** the three acid gases · four observations for a gas · the gas table for five gases · two drying-agent rules · two collection rules · why moist litmus is used.
  - **Home Assignment (`#assignment`):**
    - **Part A (practical home investigation, 0 marks):** with adult supervision, place a spoonful of baking soda in a cup, add a little vinegar, and hold a piece of moist blue litmus paper in the gas (do not inhale). Then bubble the gas through a little cloudy limewater if available. Record what happens; do not use bleach, ammonia or any unknown chemical.
    - **Part B (30 marks, `b1`–`b8`):** b1 (4) gas tests table for five gases · b2 (4) observations for CO₂, SO₂ and H₂S · b3 (4) drying agents and reasons · b4 (4) collection methods and reasons · b5 (4) mass and volume of CO₂ from a carbonate · b6 (4) deduce the anion from three gas tests · b7 (3) why a dry gas does not change litmus · b8 (3) safety with H₂S and SO₂. Total 30.
  - **Teacher notes:** timetable as in the shell. Competences: **L1** (predict the gas before testing), **L3** (H₂S and SO₂ are toxic; fume cupboard, wafting), **L4** (gas table, equation, observation), **L5** (virtual gas bench), **L7** (gas waste and air quality). Support: a four-observation card. Stretch: write the full ionic equation for the dichromate–SO₂ reaction.

---

### LESSON 05: Acid Radicals II — Precipitation, Acidification and the Brown Ring
- **Folder:** `html/lessons/lesson-05/` · **Duration:** 80 min · **Competences:** L1, L3, L4, L5, L6
- **Guiding question:** Why must we acidify before we believe a precipitate — and how does a brown ring prove a nitrate?
- **Objectives:**
  1. **01** · Test for SO₄²⁻, SO₃²⁻ and CO₃²⁻ with BaCl₂ followed by dilute HCl.
  2. **02** · Test for Cl⁻, Br⁻ and I⁻ with AgNO₃ after dilute HNO₃, then excess NH₃.
  3. **03** · Carry out and explain the brown-ring test for NO₃⁻.
  4. **04** · Explain why acidification prevents false positives.
  5. **05** · Calculate the percentage of an ion from a weighed precipitate and compare an ionic product with Ksp.

#### 0. Do Now (5 min, `from: 1, 2, 3, 4`)
1. **Q:** What gas turns limewater milky? **A:** CO₂. *(Revisit Lesson 4 →)*
2. **Q:** What colour is acidified dichromate when SO₂ passes through it? **A:** Orange to green. *(Revisit Lesson 4 →)*
3. **Q:** What is the test for a sulphide? **A:** Dilute acid gives H₂S, which blackens lead(II) ethanoate paper. *(Revisit Lesson 4 →)*
4. **Q:** What is a precipitate? **A:** An insoluble solid formed when two solutions react. *(Revisit Lesson 2 →)*

#### 1. Wonder · Story & Wonder Wall (10 min)
- **3D Story (`story.js`), Set 2:**
  1. `who: "zainab"`: adds BaCl₂ to sample A: a white precipitate. "Is that sulphate? It is white."
  2. `who: "chidi"`: "White precipitate with barium means sulphate. Everyone knows that."
  3. `who: "eze"`: adds dilute HCl to the precipitate; it stays. "Now sulphate is confirmed. If it had dissolved, it could have been a carbonate or a sulphite."
  4. `who: "zainab"`: tests B with AgNO₃ after nitric acid: a white curd that dissolves in ammonia. "Chloride."
  5. `who: "eze"`: sets up the brown ring on E: FeSO₄ solution, then concentrated H₂SO₄ down the wall. A brown ring appears at the junction. "Nitrate. And notice: we did not shake the tube."
  6. `who: "chidi"`: "So every precipitate needs an acid before I believe it?" `who: "eze"`: "Every precipitate needs a test that rules out the impostors."
- **Wonder Wall prompt:** *Why would a carbonate or a sulphite give a false positive with barium chloride, and how does adding acid remove the false positive?* Seed notes (4): "BaCO₃ dissolves in acid (Zainab)" · "BaSO₃ dissolves too (Eze)" · "BaSO₄ does not (Chidi)" · "Ag₂CO₃ dissolves in nitric acid (Audu)".

#### 2. Investigate · Sort Game & Virtual Bench (25 min)
- **2A Sort (`#sort`):** *Which anion is confirmed?* Bins (3): `SO₄²⁻` · `Cl⁻` · `NO₃⁻`. Items (10):
  - white ppt with BaCl₂, insoluble in dilute HCl → `SO₄²⁻`
  - white ppt with Ba(NO₃)₂, insoluble in dilute HNO₃ → `SO₄²⁻`
  - white ppt with BaCl₂, insoluble in HCl, and a brick-red flame from the same sample → `SO₄²⁻`
  - white ppt with BaCl₂, insoluble in HCl, with no gas evolved when acid is added → `SO₄²⁻`
  - white curd with AgNO₃ after dilute HNO₃, soluble in excess NH₃ → `Cl⁻`
  - white ppt with AgNO₃ that darkens in sunlight → `Cl⁻`
  - white curd with AgNO₃, soluble in NH₃, with no effervescence during acidification → `Cl⁻`
  - white ppt with AgNO₃ after HNO₃, soluble in NH₃, leaving a colourless solution → `Cl⁻`
  - brown ring at the interface with FeSO₄ and concentrated H₂SO₄ → `NO₃⁻`
  - brown ring that disappears when the tube is shaken → `NO₃⁻`
- **2B Virtual Bench (`#practical`, scene key `bench`, 3D Three.js, NEW kit `analysis-bench`, `anions` mode):**
  - **Method cards (4):**
    1. To a portion, add BaCl₂ solution, then excess dilute HCl. A white precipitate that remains is sulphate; one that dissolves may be sulphite or carbonate.
    2. To a fresh portion, add dilute HNO₃, then AgNO₃ solution, then excess NH₃. Record the colour and whether the precipitate dissolves.
    3. For nitrate, add freshly prepared FeSO₄ solution, tilt the tube, and pour concentrated H₂SO₄ slowly down the wall. Do not shake.
    4. Filter, wash, dry and weigh the BaSO₄ or AgCl precipitate; use the mass to calculate the percentage of the ion.
  - **Scene (`bench`):** parts `tube`, `dropperBaCl2`, `dropperHCl`, `whitePpt`, `dropperHNO3`, `dropperAgNO3`, `dropperNH3`, `curdyPpt`, `dropperFeSO4`, `dropperH2SO4`, `brownRing`, `balance`, `filterPaper`. Controls: choose anion, **Add BaCl₂**, **Acidify**, **Add AgNO₃**, **Add NH₃**, **Brown ring**, **Filter**, **Weigh**, **Reset**. The precipitate dissolves only when the model says it should; the brown ring forms at the interface and is destroyed by a **Shake** button. Emits `l5:bench` per anion and `l5:bench-done` after SO₄²⁻, Cl⁻ and NO₃⁻ are each confirmed.
  - **Results table (`#results-table`):** Anion · BaCl₂ · HCl added · AgNO₃ · HNO₃ · NH₃ · brown ring · conclusion.
  - **Expected results (`#expected`):**
    - SO₄²⁻: white BaSO₄, insoluble in dilute HCl; confirm.
    - SO₃²⁻: white BaSO₃, soluble in dilute HCl; the solid also gives SO₂ with acid; not a sulphate.
    - CO₃²⁻: white BaCO₃, soluble in dilute HCl with effervescence; the gas turns limewater milky.
    - Cl⁻: white curdy AgCl, soluble in excess NH₃; darkens in sunlight.
    - Br⁻: cream AgBr, sparingly soluble in excess NH₃.
    - I⁻: yellow AgI, insoluble in excess NH₃.
    - NO₃⁻: brown ring at the interface; the ring disappears on shaking.
  - **Precautions (past tense):** the precipitate was washed with distilled water before drying · the filter paper was dried at a low temperature to constant mass · the brown-ring tube was not shaken · concentrated H₂SO₄ was added slowly down the wall in the fume cupboard · silver nitrate stains were washed off the skin at once.
  - **Sources of error:** the precipitate was not washed, so soluble impurities added mass · the precipitate was not dried to constant mass · acid was not added, so a carbonate or sulphite was mistaken for sulphate · the brown ring was shaken away · old FeSO₄ had oxidised to Fe³⁺ and gave no ring.
  - **Analysis questions (5, locked):** Why is dilute HCl added after BaCl₂? · Why is dilute HNO₃ used before AgNO₃, and not HCl? · Why is the brown ring destroyed by shaking? · Why must the FeSO₄ be freshly prepared? · How does washing the precipitate improve the accuracy of the percentage?
- **3. Make Sense · Concepts & 3D Zoom (15 min)**
  - **Definitions (`#concepts`):** *acidification* is adding dilute acid to remove ions that would otherwise precipitate with the test reagent. A *gravimetric* determination finds the mass of an ion from the mass of a precipitate. The *ionic product* `Q` is the product of the ion concentrations at the moment of mixing; if `Q > Ksp`, a precipitate forms; if `Q < Ksp`, it does not.
  - **Equations (`.eq`):** `Ba²⁺ + SO₄²⁻ → BaSO₄(s)` · `Ba²⁺ + SO₃²⁻ → BaSO₃(s)` · `BaSO₃(s) + 2H⁺ → Ba²⁺ + SO₂(g) + H₂O` · `Ag⁺ + Cl⁻ → AgCl(s)` · `AgCl(s) + 2NH₃ → [Ag(NH₃)₂]⁺ + Cl⁻` · `Ag⁺ + Br⁻ → AgBr(s)` · `Ag⁺ + I⁻ → AgI(s)` · `NO₃⁻ + 3Fe²⁺ + 4H⁺ → NO(g) + 3Fe³⁺ + 2H₂O` (the brown ring is the `[Fe(H₂O)₅(NO)]²⁺` complex).
  - **`.callout.big`:** acidification removes the impostors: BaCO₃ and BaSO₃ dissolve in HCl, BaSO₄ does not; Ag₂CO₃ dissolves in HNO₃, AgCl does not (but AgCl does dissolve in NH₃).
  - **Comparison table (`#props-table`):** SO₄²⁻, SO₃²⁻, CO₃²⁻, Cl⁻, Br⁻, I⁻, NO₃⁻ against reagent, observation, acid behaviour and confirmatory note.
  - **Anion Explorer (`#ph-explorer`):** the decision tree with the acidification step locked in place.
  - **3D Zoom (`#zoom`, scene key `zoom`, kit `analysis-zoom`, modes `acidify` and `brown-ring`):** BaSO₃ dissolving in acid while BaSO₄ stays; Ag₂CO₃ dissolving in HNO₃ while AgCl remains; then the brown-ring complex forming at the interface and breaking apart when the tube is shaken. Counters: ions in solution, precipitate mass, ring intensity.
- **4. Apply · Worked Examples, The Bridge & Quiz (20 min)**
  - **Worked Example 1 (percentage sulphate from BaSO₄, 4 steps):** `3.00 g` of an impure sulphate gives `2.33 g` of BaSO₄. Find the percentage of SO₄²⁻ (`BaSO₄ = 233`, `SO₄ = 96`).
    1. `n(BaSO₄) = 2.33 ÷ 233 = 0.0100 mol`.
    2. Ratio 1:1, so `n(SO₄²⁻) = 0.0100 mol`.
    3. `m(SO₄²⁻) = 0.0100 × 96 = 0.960 g`.
    4. `% SO₄²⁻ = (0.960 ÷ 3.00) × 100 = 32.0 %`.
    - **Answer:** `32.0 %`.
  - **Worked Example 2 (percentage chloride from AgCl, 4 steps):** `2.00 g` of an impure chloride gives `4.305 g` of AgCl. Find the percentage of NaCl (`AgCl = 143.5`, `NaCl = 58.5`).
    1. `n(AgCl) = 4.305 ÷ 143.5 = 0.0300 mol`.
    2. Ratio 1:1, so `n(NaCl) = 0.0300 mol`.
    3. `m(NaCl) = 0.0300 × 58.5 = 1.755 g`.
    4. `% NaCl = (1.755 ÷ 2.00) × 100 = 87.75 %`, which is `87.8 %` to 3 s.f.
    - **Answer:** `87.8 %`.
  - **Worked Example 3 (will a precipitate form? 4 steps):** Equal volumes of `0.0100 mol dm⁻³` Pb(NO₃)₂ and `0.0100 mol dm⁻³` KI are mixed. `Ksp(PbI₂) = 1.4 × 10⁻⁸ mol³ dm⁻⁹`. Will PbI₂ precipitate?
    1. Equal volumes dilute each concentration by 2: `[Pb²⁺] = 0.0100 ÷ 2 = 0.00500 mol dm⁻³`.
    2. `[I⁻] = 0.0100 ÷ 2 = 0.00500 mol dm⁻³`.
    3. `Q = [Pb²⁺][I⁻]² = 0.00500 × (0.00500)² = 1.25 × 10⁻⁷`.
    4. `Q > Ksp` (`1.25 × 10⁻⁷ > 1.4 × 10⁻⁸`), so a precipitate forms.
    - **Answer:** yes, PbI₂ precipitates.
  - **Worked Example 4 (deducing an anion from a table, 3 steps):** A solution gives a white precipitate with BaCl₂ that dissolves in dilute HCl with effervescence; the gas turns limewater milky. Name the anion.
    1. The precipitate with Ba²⁺ could be a carbonate or a sulphite.
    2. The gas turns limewater milky and has no choking smell, so it is CO₂.
    3. The anion is CO₃²⁻.
    - **Answer:** carbonate, CO₃²⁻.
  - **The Bridge (`#bridge`):** A's white precipitate with BaCl₂ survives acid → SO₄²⁻ confirmed; the `0.466 g` from `250 cm³` gives `0.00800 mol dm⁻³` (`0.768 g dm⁻³`). B's white curd with AgNO₃ dissolves in NH₃ → Cl⁻ confirmed. E's brown ring → NO₃⁻ confirmed. `.callout.big#big-idea`: *acidify before you believe a precipitate; weigh it and the ion becomes a number.* Verdict card: A is sulphate-rich; B is chloride-rich; E is nitrate-polluted.
  - **Quiz (`#quiz`), 12 topics:** BaCl₂ with sulphate · BaCl₂ with sulphite and acid · BaCl₂ with carbonate and acid · AgNO₃ with chloride · AgNO₃ with bromide · AgNO₃ with iodide · solubility of AgCl in NH₃ · brown-ring test · why acidify · percentage sulphate from BaSO₄ · percentage chloride from AgCl · Ksp and ionic product.
- **5. Reflect & Assignment (10 min + 40 min home)**
  - **I can (1–4):** test for sulphate, sulphite and carbonate · test for the three halides · carry out the brown-ring test · explain acidification · calculate a percentage from a precipitate · compare Q with Ksp.
  - **Exit ticket (2 marks):** `1.165 g` of BaSO₄ is obtained from a sample. Find the moles of SO₄²⁻. Locked solution: `n(BaSO₄) = 1.165 ÷ 233 = 0.00500 mol`; ratio 1:1, so `n(SO₄²⁻) = 0.00500 mol`.
  - **Blank-page recall:** the sulphate test · the sulphite difference · the three halide colours · the brown-ring method · two acidification reasons · the gravimetric steps · the Ksp rule.
  - **Home Assignment (`#assignment`):**
    - **Part A (practical home investigation, 0 marks):** paper work only. Read the label of a bottled water and a fertiliser, list any sulphate, chloride or nitrate mentioned, and write the test you would use to confirm each. Do not test unknown substances at home.
    - **Part B (30 marks, `b1`–`b8`):** b1 (4) sulphate test with equations · b2 (4) halide tests and observations · b3 (4) brown-ring test explained · b4 (4) why acidification matters · b5 (4) percentage sulphate from BaSO₄ · b6 (4) percentage chloride from AgCl · b7 (3) Ksp/ionic-product prediction · b8 (3) a gravimetric method with washing and drying precautions. Total 30.
  - **Teacher notes:** timetable as in the shell. Competences: **L1** (predict the false positive and design the acid step), **L3** (concentrated H₂SO₄, silver nitrate stains, fume cupboard), **L4** (table, equation, precipitate mass), **L5** (virtual bench), **L6** (a water laboratory's gravimetric report). Support: an acidification flow chart. Stretch: why AgBr is only sparingly soluble in NH₃ while AgCl dissolves readily.

---

### LESSON 06: The Organic Side — Functional Groups, Food Tests and Mama Ngozi's Honey
- **Folder:** `html/lessons/lesson-06/` · **Duration:** 80 min · **Competences:** L1, L2, L3, L4, L5, L7
- **Guiding question:** How can a few drops of reagent tell sugar from starch, or an aldehyde from a ketone — and is Mama Ngozi's honey genuine?
- **Objectives:**
  1. **01** · Describe the tests for alkenes/alkynes, terminal alkynes, alkanols, alkanoic acids, alkanals and alkanones.
  2. **02** · Carry out the food tests for reducing and non-reducing sugars, starch, proteins and fats.
  3. **03** · Explain the chemistry of each positive result, including hydrolysis and neutralisation.
  4. **04** · Use a control and a panel of tests to build an evidence table.
  5. **05** · Calculate molar masses of the sugars and interpret a percentage composition.

#### 0. Do Now (5 min, `from: 1–5`)
1. **Q:** What is a functional group? **A:** A group of atoms in an organic molecule that gives it its characteristic reactions.
2. **Q:** What is a reducing sugar? **A:** A sugar that reduces Fehling's or Benedict's solution to brick-red copper(I) oxide.
3. **Q:** What colour does iodine give with starch? **A:** Blue-black. *(Revisit JSS food tests →)*
4. **Q:** Why must a confirmatory test be unique to one ion? **A:** Otherwise a positive result cannot prove which ion is present. *(Revisit Lesson 3 →)*

#### 1. Wonder · Story & Wonder Wall (10 min)
- **3D Story (`story.js`), Set 3 then Set 2:**
  1. `shot: [[0, 2.4, 8.0], [0, 1.0, 0]]` (Set 3), `who: "ngozi"`: lifts a jar of honey. "Pure honey, straight from the farm. Taste it, it is sweet."
  2. `who: "zainab"`: "I am not tasting it. I will test it. Sweetness is not a fingerprint."
  3. `who: "chidi"`: "If it is sweet, it is honey. What else can it be?"
  4. `who: "eze"` (Set 2): "Honey is mostly glucose and fructose, with a little protein and no starch. A sugar syrup can be sweet too. We need a panel, not one test."
  5. `who: "zainab"`: sets up glucose, sucrose, starch, albumen and palm oil beside the honey, each with its own control.
  6. `who: "eze"`: "A control tells you what a negative looks like. Without it, a faint colour is just a guess."
- **Wonder Wall prompt:** *Which tests would you run on a honey sample to decide whether it is genuine, and what would each result prove?* Seed notes (4): "Fehling's for reducing sugar (Zainab)" · "Iodine for starch (Eze)" · "Biuret for protein (Chidi)" · "A control for every test (Ngozi)".

#### 2. Investigate · Sort Game & Virtual Bench (25 min)
- **2A Sort (`#sort`):** *Which food class does this result point to?* Bins (3): `carbohydrate` · `protein` · `fat`. Items (10):
  - brick-red precipitate with Fehling's → `carbohydrate` (reducing sugar)
  - blue-black colour with iodine → `carbohydrate` (starch)
  - violet colour with Biuret → `protein`
  - translucent spot on filter paper → `fat`
  - red-stained oil layer with Sudan III → `fat`
  - no reaction with Fehling's until hydrolysed and neutralised, then brick-red → `carbohydrate` (non-reducing sugar)
  - white precipitate turning brick-red on warming with Millon's reagent → `protein`
  - silver mirror with Tollens → `carbohydrate` (reducing sugar/aldehyde)
  - yellow colour with concentrated HNO₃, then orange with NH₃ → `protein`
  - permanent greasy mark that does not dry → `fat`
- **2B Virtual Bench (`#practical`, scene key `bench`, 3D Three.js, NEW kit `analysis-bench`, `organic` mode):**
  - **Method cards (4):**
    1. Functional-group tests: bromine water and acidified KMnO₄ for unsaturation; sodium for alkanols; NaHCO₃ for alkanoic acids; 2,4-DNPH for carbonyls; Fehling's and Tollens to separate alkanals from alkanones.
    2. Food tests: Fehling's for reducing sugars; dilute HCl hydrolysis then NaOH neutralisation then Fehling's for sucrose; iodine for starch; Biuret for protein; filter-paper and Sudan III for fats.
    3. Run every test on the honey sample and on a known control beside it.
    4. Record the observation, the inference and whether the result is enough on its own or needs the rest of the panel.
  - **Scene (`bench`):** parts `rack`, `tubeHoney`, `tubeGlucose`, `tubeSucrose`, `tubeStarch`, `tubeAlbumen`, `tubeOil`, `dropperBromine`, `dropperKMnO4`, `dropperNaHCO3`, `dropperDNPH`, `dropperFehling`, `dropperTollens`, `dropperIodine`, `dropperBiuret`, `dropperSudan`, `waterBath`, `filterPaper`. Controls: choose specimen, choose test, **Add reagent**, **Warm**, **Hydrolyse**, **Neutralise**, **Control**, **Reset**. The brick-red Cu₂O, silver mirror, blue-black iodine and violet Biuret colours come from the model; sucrose stays blue with Fehling's until it is hydrolysed and neutralised. Emits `l6:bench` per test and `l6:bench-done` after the honey panel and at least three controls are complete.
  - **Results table (`#results-table`):** Specimen · unsaturation · alkanol · alkanoic acid · carbonyl · reducing sugar · starch · protein · fat · conclusion.
  - **Expected results (`#expected`):**
    - Honey: reducing sugar positive (glucose/fructose); starch positive (blue-black); protein negative or only a trace; fat negative. The starch result is the surprise: genuine honey should not give a strong blue-black.
    - Glucose: reducing sugar positive; no starch; no protein; no fat.
    - Sucrose: reducing sugar negative before hydrolysis; positive after hydrolysis and neutralisation; no starch.
    - Starch: iodine blue-black; no reducing sugar before hydrolysis.
    - Egg albumen: Biuret violet; Millon's white → brick-red; xanthoproteic yellow → orange; no reducing sugar.
    - Palm oil: translucent spot; Sudan III red-stained oil layer; no reducing sugar.
    - Hexene: bromine water decolourised; acidified KMnO₄ decolourised.
    - Ethanol: sodium gives effervescence (H₂); esterification gives a fruity smell.
    - Ethanoic acid: NaHCO₃ gives effervescence (CO₂); turns moist blue litmus red.
    - Ethanal: 2,4-DNPH yellow/orange; Fehling's brick-red; Tollens silver mirror.
    - Propanone: 2,4-DNPH yellow/orange; Fehling's and Tollens negative.
  - **Precautions (past tense):** bromine water and Tollens' reagent were handled in the fume cupboard · the water bath was kept below boiling · the sucrose solution was cooled and neutralised before Fehling's was added · a fresh control was run beside every test · the honey was not tasted.
  - **Sources of error:** Fehling's was added to an acidic solution, so no brick-red formed · the water bath was too hot and the colour was judged after it had darkened · the iodine was old and gave a weak colour · no control was run, so a faint colour was over-read.
  - **Analysis questions (5, locked):** Why does sucrose need hydrolysis before Fehling's? · Why must the hydrolysate be neutralised? · What does the starch result suggest about the honey? · Why is a single food test not enough to identify a food? · How does the Biuret test differ from the Millon's test in what it detects?
- **3. Make Sense · Concepts & 3D Zoom (15 min)**
  - **Definitions (`#concepts`):** a *functional group* is the reactive part of an organic molecule. *Unsaturation* means a multiple bond (C=C or C≡C) that can add bromine or be oxidised. A *reducing sugar* has a free aldehyde or ketone group that reduces Fehling's/Benedict's to Cu₂O. *Hydrolysis* breaks a glycosidic bond with water; *neutralisation* removes the acid so Fehling's can work.
  - **Functional-group table (`.tbl`):** alkene/alkyne (bromine water decolourised; KMnO₄ decolourised) · terminal alkyne (ammoniacal CuCl reddish-brown; ammoniacal AgNO₃ white/yellow) · alkanol (Na → H₂; esterification; Lucas) · alkanoic acid (NaHCO₃ → CO₂) · alkanal (2,4-DNPH; Fehling's brick-red; Tollens silver mirror) · alkanone (2,4-DNPH; no Fehling's/Tollens).
  - **Food-test table (`.tbl`):** reducing sugar (Fehling's/Benedict's, brick-red) · non-reducing sugar (hydrolyse, neutralise, Fehling's) · starch (iodine, blue-black) · protein (Biuret, violet; Millon's; xanthoproteic) · fat (translucent spot; Sudan III).
  - **Equations (`.eq`):** `C₆H₁₂O₆ + 2Cu²⁺ + 2H₂O → C₆H₁₂O₇ + Cu₂O(s) + 4H⁺` (qualitative) · `C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆` (sucrose → glucose + fructose) · `RCHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → RCOO⁻ + 2Ag(s) + 4NH₃ + 2H₂O` (Tollens, qualitative).
  - **`.callout.big`:** one test is a clue; a panel with controls is a case. Honey that gives a strong starch test and no protein is not what its label claims.
  - **Comparison table (`#props-table`):** glucose, sucrose, starch, protein and fat against the five food tests and the conclusion each supports.
  - **Food Explorer (`#ph-explorer`):** pins for the five food classes; tap to see the test, the positive result and the chemistry.
  - **3D Zoom (`#zoom`, scene key `zoom`, kit `analysis-zoom`, modes `carbonyl`, `sucrose` and `starch`):** Cu²⁺ is reduced to Cu₂O at the aldehyde group; sucrose is split into glucose and fructose; iodine slips into the amylose helix and the long chain turns blue-black. Counters: aldehyde groups, Cu₂O particles, glycosidic bonds broken, iodine molecules trapped.
- **4. Apply · Worked Examples, The Bridge & Quiz (20 min)**
  - **Worked Example 1 (molar masses of the sugars, 3 steps):** Find the molar mass of glucose (C₆H₁₂O₆) and sucrose (C₁₂H₂₂O₁₁).
    1. `M(glucose) = 6 × 12 + 12 × 1 + 6 × 16 = 72 + 12 + 96 = 180 g mol⁻¹`.
    2. `M(sucrose) = 12 × 12 + 22 × 1 + 11 × 16 = 144 + 22 + 176 = 342 g mol⁻¹`.
    3. Check: sucrose is two hexose units minus one water: `2 × 180 − 18 = 342 g mol⁻¹`.
    - **Answer:** `180` and `342 g mol⁻¹`.
  - **Worked Example 2 (deducing a functional group, 3 steps):** A liquid gives a yellow-orange precipitate with 2,4-DNPH, a brick-red precipitate with Fehling's, and a silver mirror with Tollens. Name the functional group.
    1. 2,4-DNPH positive → a carbonyl group (C=O).
    2. Fehling's and Tollens positive → the carbonyl is an aldehyde, not a ketone.
    3. The functional group is `–CHO` (alkanal).
    - **Answer:** aldehyde, `–CHO`.
  - **Worked Example 3 (distinguishing ethanal from propanone, 3 steps):** Describe one test that distinguishes ethanal from propanone, with the observation for each.
    1. Warm each with Fehling's solution.
    2. Ethanal gives a brick-red precipitate of Cu₂O; propanone gives no precipitate.
    3. Tollens' reagent is an alternative: ethanal gives a silver mirror; propanone does not.
    - **Answer:** Fehling's (or Tollens'); ethanal positive, propanone negative.
  - **Worked Example 4 (why sucrose needs two extra steps, 3 steps):** Explain why sucrose gives no brick-red precipitate with Fehling's until it has been boiled with dilute HCl and then neutralised.
    1. Sucrose is non-reducing; its glycosidic bond hides the aldehyde group.
    2. Dilute HCl hydrolyses sucrose to glucose and fructose, which are reducing.
    3. The acid must be neutralised with NaOH, because Fehling's needs an alkaline medium.
    - **Answer:** hydrolysis frees the reducing sugars; neutralisation lets Fehling's work.
  - **The Bridge (`#bridge`):** the honey panel: reducing sugar positive, starch strongly positive, protein absent, fat absent. Genuine honey is mainly reducing sugars with traces of protein and no starch, so this sample is consistent with a sugar syrup, not pure honey. The evidence is strong enough to refuse the label, but a full authenticity test needs a laboratory. `.callout.big#big-idea`: *a panel with controls turns a sweet taste into evidence.* Verdict card: the "pure honey" claim is not supported.
  - **Quiz (`#quiz`), 12 topics:** functional group definition · bromine water with an alkene · acidified KMnO₄ with an alkene · sodium with an alkanol · NaHCO₃ with an alkanoic acid · 2,4-DNPH with a carbonyl · Fehling's with an alkanal · Fehling's with an alkanone · Tollens with an alkanal · iodine with starch · Biuret with protein · why sucrose needs hydrolysis.
- **5. Reflect & Assignment (10 min + 40 min home)**
  - **I can (1–4):** name the test for each functional group · carry out the five food tests · explain hydrolysis and neutralisation · use a control · build an evidence table for a food sample.
  - **Exit ticket (2 marks):** A food sample gives a violet colour with Biuret and no brick-red precipitate with Fehling's. Name one food class present and one absent. Locked solution: protein is present (Biuret violet); a reducing sugar is absent or below the detection limit (no brick-red with Fehling's).
  - **Blank-page recall:** the functional-group tests · the five food tests · the sucrose hydrolysis steps · the meaning of a control · the chemistry of the Fehling's result · one safety rule for bromine water.
  - **Home Assignment (`#assignment`):**
    - **Part A (practical home investigation, 0 marks):** with adult supervision, test a little honey, sugar solution, starch solution (from rice water), egg white and cooking oil using iodine, Biuret (NaOH + a few drops of copper sulphate solution) and the filter-paper spot test. Do not use Fehling's or bromine water at home; do not taste unknown samples; wash hands.
    - **Part B (30 marks, `b1`–`b8`):** b1 (4) functional-group tests table · b2 (4) Fehling's/Tollens distinction · b3 (4) sucrose hydrolysis explained · b4 (4) five food tests and observations · b5 (4) honey evidence table and conclusion · b6 (4) molar masses of glucose and sucrose · b7 (3) why a control is needed · b8 (3) a consumer recommendation based on the evidence. Total 30.
  - **Teacher notes:** timetable as in the shell. Competences: **L1** (design a panel and a control), **L2** (explain the honey result to Mama Ngozi in plain language without insulting her), **L3** (bromine water and Tollens' reagent in the fume cupboard; no tasting), **L4** (table, colour, conclusion), **L5** (virtual organic bench), **L7** (honest food labelling and consumer protection). Support: a food-test colour strip. Stretch: why a ketone still gives a positive 2,4-DNPH test but no Fehling's test.

---

### LESSON 07: The Full Unknown — Mixture Analysis, Calculations and the Case Verdict
- **Folder:** `html/lessons/lesson-07/` · **Duration:** 80 min · **Competences:** L1, L2, L3, L4, L6, L7
- **Guiding question:** Can we analyse a completely unknown mixture, defend every conclusion, and tell Mallam Audu what is safe?
- **Objectives:**
  1. **01** · Plan and carry out a complete analysis of a mixture of a soluble salt and an insoluble carbonate.
  2. **02** · Record observations and inferences in a ruled table using examiner language.
  3. **03** · Distinguish "present" from "confirmed", and drops from excess.
  4. **04** · Calculate percentage composition, purity and water of crystallisation from practical data.
  5. **05** · Write an evidence-based report and recommendation for the factory and the honey seller.

#### 0. Do Now (5 min, `from: 1–6`)
1. **Q:** What is the difference between an observation and an inference? **A:** The observation is what you see, smell or hear; the inference is the ion or gas it proves. *(Revisit Lesson 1 →)*
2. **Q:** Why is the excess result important? **A:** It shows whether a precipitate dissolves, which helps identify the ion. *(Revisit Lesson 2 →)*
3. **Q:** What confirms Pb²⁺? **A:** A yellow precipitate with KI (PbI₂), or yellow PbCrO₄ with K₂CrO₄. *(Revisit Lesson 3 →)*
4. **Q:** Why is acid added before BaCl₂? **A:** To dissolve BaCO₃ and BaSO₃, so only BaSO₄ remains. *(Revisit Lesson 5 →)*
5. **Q:** Why does sucrose need hydrolysis before Fehling's? **A:** Sucrose is non-reducing; hydrolysis frees glucose and fructose. *(Revisit Lesson 6 →)*

#### 1. Wonder · Story & Wonder Wall (10 min)
- **3D Story (`story.js`), Set 1 then Set 2:**
  1. `shot: [[0, 2.4, 8.0], [0, 1.0, 0]]` (Set 1), `who: "audu"`: "The NAFDAC officer comes on Friday. Tell me plainly: is my water safe?"
  2. `who: "zainab"`: "We have evidence, Papa, but evidence must be written so someone else can follow it."
  3. `who: "eze"` (Set 2): "Then let us do a full unknown first. If you can analyse a mixture you have never seen, you can defend the real samples."
  4. `who: "chidi"`: "And if the unknown is blue, it is copper. No need for the table."
  5. `who: "eze"`: "The blue tells you copper is present. It does not tell you the anion, the mass, or whether the blue is from a mixture. Write the table."
  6. `who: "zainab"`: "Observation, inference, confirmation, calculation. Then the verdict."
- **Wonder Wall prompt:** *What is the smallest set of tests that would identify both the cation and the anion in an unknown mixture, and how would you prove each one?* Seed notes (4): "Dissolve and filter first (Zainab)" · "Test the filtrate and the residue separately (Eze)" · "Confirm with KI or BaCl₂ (Chidi)" · "Weigh the residue to find the percentage (Audu)".

#### 2. Investigate · Sort Game & Virtual Bench (25 min)
- **2A Sort (`#sort`):** *Is this a preliminary test, a wet test or a confirmatory test?* Bins (3): `preliminary` · `wet test` · `confirm`. Items (10):
  - record the colour and appearance of the solid → `preliminary`
  - test solubility in water → `preliminary`
  - flame test on the solid → `preliminary`
  - add NaOH in drops and then in excess → `wet test`
  - add NH₃ in drops and then in excess → `wet test`
  - add AgNO₃ after dilute HNO₃, then excess NH₃ → `wet test` (the acidification and the ammonia step are part of the test)
  - confirm Pb²⁺ with KI → `confirm`
  - confirm SO₄²⁻ with BaCl₂ and HCl → `confirm`
  - confirm CO₃²⁻ with acid and limewater → `confirm`
  - confirm NH₄⁺ with Nessler's reagent → `confirm`
- **2B Virtual Bench (`#practical`, scene key `bench`, 3D Three.js, NEW kit `analysis-bench`, `unknown` mode):**
  - **Method cards (4):**
    1. Weigh `5.00 g` of unknown X. Add water, stir and filter. Keep the filtrate and the residue; record the colour of each and the mass of the dried residue.
    2. Test the filtrate with NaOH and NH₃ in drops and excess; confirm the cation. Test another portion with BaCl₂ and dilute HCl; confirm the anion.
    3. Test the residue with dilute HCl; identify the gas with limewater. Test the resulting solution with NaOH, NH₃ and a flame test; confirm the cation.
    4. Calculate the percentage of the soluble salt and the insoluble carbonate; write the full observation/inference table.
  - **Scene (`bench`):** parts `balance`, `beaker`, `funnel`, `filterPaper`, `filtrate`, `residue`, `dropperNaOH`, `dropperNH3`, `dropperBaCl2`, `dropperHCl`, `limewater`, `flame`, `whiteTile`. Controls: **Weigh**, **Dissolve**, **Filter**, **Test filtrate**, **Test residue**, **Confirm**, **Weigh residue**, **Reset**. The unknown is generated from the model (CuSO₄·5H₂O + CaCO₃); the observations follow the ion model, not a script. Emits `l7:bench` per confirmed ion and `l7:bench-done` after both the cation and the anion of each part are confirmed.
  - **Results table (`#results-table`):** Test · observation · inference · confirmed? — with rows for the filtrate and the residue.
  - **Expected results (`#expected`):**
    - (a) `5.00 g` of X with water: a blue filtrate and a white residue; X is a mixture of a soluble copper salt and an insoluble compound.
    - (b)(i) filtrate + NaOH drops: blue gelatinous precipitate; excess: insoluble. Cu²⁺ present.
    - (b)(ii) filtrate + NH₃ drops: light-blue precipitate; excess: dissolves to deep blue. Cu²⁺ confirmed.
    - (b)(iii) filtrate + BaCl₂ then HCl: white precipitate, insoluble in acid. SO₄²⁻ confirmed.
    - (c)(i) residue + HCl: effervescence; colourless, odourless gas turns limewater milky. CO₃²⁻ confirmed.
    - (c)(ii) residue solution + NaOH: white precipitate, insoluble in excess. Ca²⁺ present.
    - (c)(iii) residue solution + NH₃: no precipitate. Ca²⁺ supported.
    - (c)(iv) flame test: brick-red. Ca²⁺ confirmed.
    - (d) mass of dried residue `2.00 g`; mass of soluble salt `5.00 − 2.00 = 3.00 g`; percentage `60.0 %`.
  - **Precautions (past tense):** the residue was washed with distilled water and dried to constant mass · fresh portions were used for each reagent · the flame test wire was cleaned between samples · lead and silver wastes were collected separately · the table was ruled and written in pen.
  - **Sources of error:** the residue was not dried to constant mass, so its mass was too high and the soluble salt percentage too low · the filtrate was not clear, so the residue mass included suspended solid · a dirty wire gave a false flame colour · a single test was treated as confirmation.
  - **Analysis questions (5, locked):** Why were the filtrate and the residue tested separately? · Which observation confirmed Cu²⁺, and which only showed it was present? · Why was the residue washed before drying? · How does the mass of the residue give the percentage of the soluble salt? · Which line of the table would change if the unknown were a mixture of two soluble salts?
- **3. Make Sense · Concepts & 3D Zoom (15 min)**
  - **Definitions (`#concepts`):** a *mixture* contains two or more substances that can be separated by physical means. A *soluble salt* passes into the filtrate; an *insoluble salt* stays as the residue. *Percentage composition* is the mass of a component divided by the mass of the sample, times `100 %`. *Percentage purity* compares the mass of the active compound found with the mass of the impure sample weighed.
  - **Examiner language (`.tbl`):** observation vs inference · present vs confirmed · drops vs excess · "no visible change" vs "no reaction" · "colourless" vs "white" · "precipitate" vs "residue" · "effervescence" and the four gas observations · acidification as its own line.
  - **Theory extensions (`.tbl`, JAMB and theory):** a *double salt* crystallises as one solid from two simple salts but gives the tests of all its ions in water, e.g. Mohr's salt `(NH₄)₂Fe(SO₄)₂·6H₂O` gives Fe²⁺, NH₄⁺ and SO₄²⁻, and potash alum `KAl(SO₄)₂·12H₂O` gives K⁺, Al³⁺ and SO₄²⁻. *Salt hydrolysis* makes a solution acidic when the salt comes from a strong acid and a weak base (AlCl₃, FeCl₃, NH₄Cl) and alkaline when it comes from a weak acid and a strong base (Na₂CO₃, CH₃COONa); a strong-acid/strong-base salt is neutral. The classical group separation uses dilute HCl for Group I (Ag⁺, Pb²⁺, Hg₂²⁺), H₂S in dilute HCl for Group II (Cu²⁺, Pb²⁺, Cd²⁺), NH₃/NH₄Cl for Group III (Al³⁺, Fe³⁺, Cr³⁺), H₂S in ammoniacal solution for Group IV (Zn²⁺, Mn²⁺, Fe²⁺, Co²⁺, Ni²⁺), (NH₄)₂CO₃ for Group V (Ca²⁺, Ba²⁺, Sr²⁺), and flame tests for Group VI (Na⁺, K⁺, NH₄⁺, Mg²⁺). NH₄Cl is added before NH₃ in Group III to suppress the ionisation of NH₃ by the common-ion effect, so only the Group III hydroxides precipitate. Group labels vary between textbooks; the reagent sequence is what matters, and students do not use H₂S gas in the school laboratory.
  - **Equations (`.eq`):** `CuSO₄·5H₂O(s) → CuSO₄(aq) + 5H₂O(l)` (dissolving) · `Cu²⁺ + 2OH⁻ → Cu(OH)₂(s)` · `Cu(OH)₂(s) + 4NH₃ → [Cu(NH₃)₄]²⁺ + 2OH⁻` · `Ba²⁺ + SO₄²⁻ → BaSO₄(s)` · `CaCO₃(s) + 2HCl → CaCl₂(aq) + H₂O(l) + CO₂(g)` · `CO₂ + Ca(OH)₂ → CaCO₃(s) + H₂O`.
  - **`.callout.big`:** the examiner marks the observation and the inference on separate lines, and "confirmed" only after the confirmatory test. Write the table as if someone else must repeat every step.
  - **Comparison table (`#props-table`):** observation · inference · confirmation · calculation: what each line of a full practical answer must contain.
  - **Examiner Explorer (`#ph-explorer`):** pins for weak and strong answers; tap to see the mark each would earn.
  - **3D Zoom (`#zoom`, scene key `zoom`, kit `analysis-zoom`, mode `examiner`):** a table line is built in three layers: the observation (what the eye sees), the inference (the ion it suggests), and the confirmation (the unique test). A "present" badge turns into "confirmed" only when the confirmatory layer is added. Counters: lines written, inferences, confirmations, marks.
- **4. Apply · Worked Examples, The Bridge & Quiz (20 min)**
  - **Worked Example 1 (percentage of the soluble salt in X, 4 steps):** `5.00 g` of X leaves `2.00 g` of dried residue. Find the mass and percentage of the soluble salt.
    1. `m(soluble salt) = 5.00 − 2.00 = 3.00 g`.
    2. `% soluble salt = (3.00 ÷ 5.00) × 100 = 60.0 %`.
    3. The residue is `2.00 g`, which is `(2.00 ÷ 5.00) × 100 = 40.0 %`.
    4. Check: `60.0 + 40.0 = 100.0 %`.
    - **Answer:** `3.00 g`, `60.0 %` soluble salt; `40.0 %` residue.
  - **Worked Example 2 (purity of the treatment powder C, 4 steps):** `2.00 g` of C leaves `0.44 g` of inert residue after acid treatment. Find the percentage of CaCO₃.
    1. `m(CaCO₃) = 2.00 − 0.44 = 1.56 g`.
    2. `% CaCO₃ = (1.56 ÷ 2.00) × 100 = 78.0 %`.
    3. `% inert matter = (0.44 ÷ 2.00) × 100 = 22.0 %`.
    4. Check: `78.0 + 22.0 = 100.0 %`.
    - **Answer:** `78.0 %` CaCO₃, `22.0 %` sand/clay.
  - **Worked Example 3 (water of crystallisation of F, 5 steps):** `4.92 g` of MgSO₄·xH₂O leaves `2.40 g` of anhydrous MgSO₄. Find `x`.
    1. `m(H₂O) = 4.92 − 2.40 = 2.52 g`.
    2. `n(MgSO₄) = 2.40 ÷ 120 = 0.0200 mol`.
    3. `n(H₂O) = 2.52 ÷ 18 = 0.140 mol`.
    4. `x = 0.140 ÷ 0.0200 = 7.0`.
    5. Formula: `MgSO₄·7H₂O`.
    - **Answer:** `x = 7`.
  - **Worked Example 4 (sulphate in A, 5 steps):** `250 cm³` of A gives `0.466 g` of BaSO₄. Find the concentration of SO₄²⁻ in `mol dm⁻³` and `g dm⁻³`.
    1. `n(BaSO₄) = 0.466 ÷ 233 = 0.00200 mol`.
    2. Ratio 1:1, so `n(SO₄²⁻) = 0.00200 mol`.
    3. `C = 0.00200 ÷ 0.250 = 0.00800 mol dm⁻³`.
    4. `m(SO₄²⁻) = 0.00200 × 96 = 0.192 g`.
    5. `ρ = 0.192 ÷ 0.250 = 0.768 g dm⁻³`.
    - **Answer:** `0.00800 mol dm⁻³` = `0.768 g dm⁻³`.
  - **The Bridge (`#bridge`):** write the report for Mallam Audu. **A:** clear but hard, with Fe²⁺/Ca²⁺ and `0.00800 mol dm⁻³` sulphate; the brown film is iron oxidation. **B:** drainage with Pb²⁺ (yellow KI) and Cu²⁺ (blue), plus Cl⁻ and sulphide; this is the dangerous sample. **C:** `78.0 %` CaCO₃ and `22.0 %` sand; it is chalk, not a purifier. **D:** the control, clean. **E:** nitrate-polluted. Recommendations: move the intake upstream of the battery sheds, stop using C as a treatment, have the water tested by a certified laboratory, report the battery recyclers, and do not rely on boiling to remove lead. The honey: reducing sugar positive, starch positive, protein absent — not pure honey. `.callout.big#big-idea`: *evidence, confirmation, calculation, recommendation — that is the whole practical.* Final verdict card.
  - **Quiz (`#quiz`), 12 topics:** observation vs inference · present vs confirmed · drops vs excess · filtrate vs residue · full mixture table · percentage of a soluble salt · percentage purity · water of crystallisation · gravimetric sulphate · acidification · lead contamination and boiling · the honey verdict.
- **5. Reflect & Assignment (10 min + 40 min home)**
  - **I can (1–4):** plan a full analysis of a mixture · write a complete observation/inference table · confirm each ion · calculate percentage composition and purity · write a clear recommendation from evidence.
  - **Exit ticket (2 marks):** `4.00 g` of an impure sample contains `3.20 g` of the active compound. Find the percentage purity. Locked solution: `(3.20 ÷ 4.00) × 100 = 80.0 %`.
  - **Blank-page recall:** the full practical layout · five examiner-language rules · the cation and anion confirmatory tests · three calculation types · the case verdict · one lead-safety rule.
  - **Home Assignment (`#assignment`):**
    - **Part A (practical home investigation, 0 marks):** paper work only. Write a one-page report for a family member explaining why a clear liquid is not necessarily safe, using the case samples as examples. Do not include any real medical advice; recommend a certified water test.
    - **Part B (30 marks, `b1`–`b8`):** b1 (4) a full observation/inference table for a mixture · b2 (4) confirmatory tests for four ions · b3 (4) percentage of a soluble salt · b4 (4) percentage purity of C · b5 (4) water of crystallisation of F · b6 (4) gravimetric sulphate calculation · b7 (3) examiner-language corrections · b8 (3) a recommendation to the factory owner. Total 30.
  - **Teacher notes:** timetable as in the shell. Competences: **L1** (plan the test order and check the logic), **L2** (present the report to a non-specialist in plain language), **L3** (lead and silver waste, acid handling), **L4** (table, equation, calculation), **L6** (a laboratory report for a client), **L7** (safe water and honest food labelling). Support: a blank table skeleton. Stretch: analyse a mixture of two soluble salts and explain why a residue test would fail.

---

## 6. Narrator Choreography Blueprint (`window.NARRATION`, voice priority `en-NG`)
Chapters for the hub (`welcome-narration.js`): `Welcome` · `Mystery Case File` · `Journey` · `Explorer (flame, cation matrix, anion tree, gas cards)` · `Mastery` · `Method`. Waits: `explorer-tab`, `hub-lab`.

Chapters for each lesson (`lessons/lesson-0X/narration.js`): `Do Now` · `The Story` · `Wonder Wall` · `Sort Game` · `Virtual Bench` · `Concepts` · `Zoom` · `Worked Examples` · `The Bridge` · `Quiz & Reflection`. Key `wait` triggers per lesson:
- **L01:** `note` · `sort` · `bench` (appearance, solubility, flame, dry heat) · `bridge` (classify the five samples) · `quiz`. Narrator spotlights `wire`, `flame`, `cobaltGlass`, `hardTube`.
- **L02:** `note` · `sort` · `bench` (NaOH and NH₃, drops and excess) · `bridge` (identify the cations in A, B, C) · `quiz`. Spotlights `dropperNaOH`, `dropperNH3`, `precipitate`, `litmusRed`.
- **L03:** `note` · `sort` · `bench` (amphoteric three, KI and K₂CrO₄, controls) · `bridge` (confirm Pb²⁺ in B) · `quiz`. Spotlights `yellowPpt`, `whitePpt`, `cobaltGlass`.
- **L04:** `note` · `sort` · `bench` (CO₂, SO₂, H₂S with four observations) · `bridge` (explain C's fizz and B's smell) · `quiz`. Spotlights `deliveryTube`, `limewater`, `dichromate`, `leadAcetate`.
- **L05:** `note` · `sort` · `bench` (BaCl₂/HCl, AgNO₃/NH₃, brown ring) · `bridge` (complete the anion report and the sulphate calculation) · `quiz`. Spotlights `whitePpt`, `brownRing`, `balance`.
- **L06:** `note` · `sort` · `bench` (functional groups and food tests, with controls) · `bridge` (the honey verdict) · `quiz`. Spotlights `dropperFehling`, `dropperIodine`, `dropperBiuret`, `filterPaper`.
- **L07:** `note` · `sort` · `bench` (full unknown, filtrate and residue) · `bridge` (the final report and verdict) · `quiz`. Spotlights `filtrate`, `residue`, `dropperBaCl2`, `flame`.

---

## 7. Explainer Video Plan
video_cap: 3

Scored with `.agents/skills/lesson-designer/references/video-criteria.md`. A lesson is recommended at 5 points or more, top `video_cap` only.

| lesson | score | recommend | reasons | video would cover |
|---|---|---|---|---|
| lesson-01 | 2 | no | +2 invisible mechanism · +2 misconception · +1 staged process · −3 practical-led | — the preliminary bench already shows the flame and the hydrate live |
| lesson-02 | 4 | no | +2 invisible mechanism · +2 misconception · +2 frequently examined · +1 staged process · −3 practical-led | — the two-alkali bench is the lesson; a video would repeat it |
| lesson-03 | 7 | yes | +3 multi-step calculations · +2 frequently examined · +2 misconception · +2 invisible mechanism · +1 staged process · −3 practical-led | the amphoteric three, the excess result, complex-ion dissolution and the lead/iron confirmatory colours, with the mass of PbI₂ worked through · kits: NEW video kit `analysis` (`cations` scene) |
| lesson-04 | 7 | yes | +3 multi-step calculations · +2 frequently examined · +2 misconception · +2 invisible mechanism · +1 staged process · −3 practical-led | the four observations for a gas, CO₂/SO₂/H₂S tests, drying and collection, with the CO₂ mass and volume worked through · kits: NEW video kit `analysis` (`gases` scene) |
| lesson-05 | 7 | yes | +3 multi-step calculations · +2 frequently examined · +2 misconception · +2 invisible mechanism · +1 staged process · −3 practical-led | acidification logic, BaSO₄ against BaSO₃, the halide colours, the brown ring, and percentage sulphate by gravimetry · kits: NEW video kit `analysis` (`anions` scene) |
| lesson-06 | 4 | no | +2 invisible mechanism · +2 misconception · +2 frequently examined · +1 staged process · −3 practical-led | — the organic bench is colourful and live; the honey verdict is better done in class |
| lesson-07 | 5 | yes | +3 multi-step calculations · +2 frequently examined · +2 misconception · +1 staged process · −3 practical-led | the full unknown, the report and the four calculations · kits: NEW video kit `analysis` (`anions` scene and calculation board) — recommended, but the cap keeps it out |

Evidence (one line per point):
- **lesson-01:** +2 invisible mechanism: electrons in a flame and water leaving a hydrate cannot be seen with the eye · +2 misconception: "clear means pure" and "white powder is just powder" · +1 staged process: look, dissolve, flame, heat · −3 practical-led: the lesson is the preliminary bench.
- **lesson-02:** +2 invisible mechanism: hydroxide precipitation at the ion scale · +2 misconception: "a white precipitate means calcium" · +2 frequently examined: NaOH/NH₃ tables are a Paper 3 staple · +1 staged process: drops then excess · −3 practical-led: the bench carries the lesson.
- **lesson-03:** +3 multi-step: four worked examples, including the PbI₂ mass calculation · +2 frequently examined: amphoteric and confirmatory tests recur in theory and practical papers · +2 misconception: "excess NaOH identifies the ion" and "white means one ion" · +2 invisible mechanism: complex-ion dissolution and the PbI₂ lattice · +1 staged process: drops, excess, confirm · −3 practical-led: the bench is central, but the video can show the particle mechanism the bench cannot.
- **lesson-04:** +3 multi-step: four worked examples, including mass and volume of CO₂ · +2 frequently examined: gas tests and drying/collection are common Paper 3 and JAMB items · +2 misconception: "effervescence means CO₂" and "a dry gas changes litmus" · +2 invisible mechanism: gas–limewater, dichromate and lead ethanoate reactions at the particle scale · +1 staged process: generate, test, dry, collect · −3 practical-led: the gas bench is central.
- **lesson-05:** +3 multi-step: gravimetric percentage and Ksp calculations · +2 frequently examined: sulphate, halide and nitrate tests are Paper 3 staples · +2 misconception: "a white precipitate with BaCl₂ is sulphate" and "acidification is optional" · +2 invisible mechanism: BaSO₃ dissolving while BaSO₄ does not, and the brown-ring complex · +1 staged process: acidify, precipitate, confirm, weigh · −3 practical-led: the bench is central.
- **lesson-06:** +2 invisible mechanism: Cu²⁺ reduction to Cu₂O, sucrose hydrolysis, iodine in the amylose helix · +2 misconception: "all sugars reduce Fehling's" and "sweet means honey" · +2 frequently examined: food tests and functional-group tests appear in Paper 3 and JAMB · +1 staged process: hydrolyse, neutralise, test · −3 practical-led: the organic bench is the lesson.
- **lesson-07:** +3 multi-step: four worked examples, including percentage composition, purity and gravimetric sulphate · +2 frequently examined: the full unknown is the Paper 3 question · +2 misconception: "observation equals inference" and "one test is confirmation" · +1 staged process: dissolve, filter, test, confirm, calculate · −3 practical-led: the full bench is the lesson. Recommended at 5, but the cap is filled by three lessons scoring 7.

Kit gaps (for the director): no chemistry qualitative-analysis kit exists in `kits/catalog.md`; the new `analysis-bench`, `analysis-zoom`, `analysis-2d`, `case-props` and video kit `analysis` are specified in Part I § 9. Resolve with `node scripts/video-picks.mjs topics/ss3-chem-qualitative-analysis`.
