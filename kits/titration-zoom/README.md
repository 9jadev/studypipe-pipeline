# `titration-zoom` (`window.TitrationZoom`, v1)

Six 3D concept close-ups for SS2 *Acid–Base Titration*, one per lesson Make Sense zoom:
`ions` (L01) · `flask-neck` (L02) · `meniscus` (L03) · `ratio` (L04) · `scale-up` (L05) · `parallax` (L06).
This is a classic script: fully offline, no `fetch`, no modules, no external textures. It needs `window.THREE` (r160 bundle). `SceneKit` is optional.
The model loads without THREE too (`TitrationZoom.model` is available before the 3D code).

```html
<script src="three.min.js"></script><script src="scene-kit.js"></script><script src="titration-zoom.js"></script>
```
Lessons copy `kits/titration-zoom/titration-zoom.js` to `html/assets/js/titration-zoom.js`.

## Mount (zoom.js)
```js
var z = TitrationZoom.create({ mode: "ions", labels: window.innerWidth >= 560 });
stage.rig.add(z);                                   // SceneKit stage; onFrame: z.update(dt, t)
Object.keys(z.parts).forEach(function (id) { stage.addPart(id, z.parts[id], id); });   // re-run after setMode()
z.on("state", function (r) { /* paint r.rows into .bench-readout */ });
z.on("done", function (d) { document.dispatchEvent(new CustomEvent("l01:zoom", { detail: { mode: d.mode } })); });
```
`g.parts` belongs to the **current mode**. Re-read it after `setMode` and after a parallax `wet`/`bubble` change, because the burette is rebuilt when the scale window moves. Each mode is built lazily the first time it is shown. The kit never dispatches DOM events; `zoom.js` does that.

## API on the group
`setMode(mode)` · `setState(patch)` (returns `reading()`) · `reading()` · `counters()` (= `reading().rows`, at most 4 `[label, value]` tiles) ·
`action(name, data)` · `reset()` · `update(dt, t)` (= `tick`) · `highlight(part)` (pulsing glow, `null` clears) · `viewFor(part)` → `{ target, dist, pitch, yaw }` ·
`pickPart(raycaster)` · `triangles()` · `params()` · `on(event, fn)`. `TitrationZoom.makeHighlighter(scene)`, `.model`, `.defaults`, `.modes`, `.presets`.
Events: `mode {mode}` · `state` (detail = `reading()`) · `done {mode, action}` (an animation finished) · `reset {mode}`.

`setState` keys: `mode, labels, speed (0.1–4), dilute, eye, pair, acid, base, aliquot_cm3, flask_cm3, purity, indicator, mass_g, C_acid, titre_cm3, sample, solute, C_stock, start_cm3, initial_cm3, drops, bubble, wet, bubble_cm3, mixed, reset`.
Actions: `mix`, `dilute`, `addAcid`, `addBase`, `reset`. Mode-specific aliases: `drop` (= addAcid, meniscus), `undilute`, `lift` (scale-up), `flush` (parallax). `addAcid` in meniscus takes `{ n }` drops.

## Modes, counters (`reading()`), parts
Every number comes from `TitrationZoom.model` (`solveIons`, `solveFlaskNeck`, `solveMeniscus`, `solveRatio`, `solveScaleUp`, `solveParallax`, all pure functions).
The demo prints PASS/FAIL against all the Expected values below.

### `ions`: `{ acid: 6, base: 6 }` (0–12 each)
A graduated beaker at particle level. The left half holds H₃O⁺ and Cl⁻ (acid) and the right half holds Na⁺ and OH⁻ (alkali), with solvent water in both. A glass partition keeps the halves apart. **Mix** lifts the partition, then each H₃O⁺ meets an OH⁻ and hands over its H⁺. The H₃O⁺ becomes ordinary water and the OH⁻ becomes a **new, glowing water molecule**, so the net change is H⁺ + OH⁻ → H₂O and one new water forms per reaction. Na⁺ and Cl⁻ never react (spectator salt ions).
Ions carry 3D charge glyphs: gold **+** and cyan **−**.
Counters: `H_left, OH_left, water_formed, salt_ions (= Na⁺ + Cl⁻), solution` (acidic / alkaline / neutral). With 6 + 6: 0, 0, 6, 12. With 8 acid + 6 alkali: 2 H⁺ left, acidic.
Parts: `beaker, liquid, partition, hydronium, chloride, sodium, hydroxide, water, waterFormed`.

### `flask-neck`: `{ solute: "na2co3", C_stock: 0.200, aliquot_cm3: 25.0, flask_cm3: 250, dilute: false }`
A 25.0 cm³ bulb pipette holds the stock, with 12 Na₂CO₃ formula units drawn as 24 Na⁺ and 12 CO₃²⁻. It sits beside a cut-away 250 cm³ volumetric flask (lathe bulb, long neck, engraved ring mark, stopper, polished cut faces). **Dilute** swings the pipette over the neck and runs the ions in. Water then rises to the mark, with a concave meniscus sitting on the ring, and the same ions spread through the bulb. `solute: "naoh"` (0.400 mol dm⁻³) draws Na⁺ and OH⁻ instead.
Counters: `n_mol` (0.00500, unchanged), `C` (0.200 → **0.0200** mol dm⁻³), `ions_per_cm3` (3.61 × 10²⁰ → 3.61 × 10¹⁹), `factor` (10), `ions_shown` (same before and after).
`flask_cm3: 100` gives the L02 bench dilution 25.0 → 100 cm³: **0.0500 mol dm⁻³**.
The drawing is not to scale (the pipette bulb is drawn larger than 1/10 of the flask). The counters are exact.
Parts: `volFlask, mark, neck, liquid, meniscus, pipette, particles`.

### `meniscus`: `{ indicator: "mo", start_cm3: 19.80, initial_cm3: 0.00, drops: 0, C_acid: 0.100 }`
A burette section (18.9–21.1 cm³) with a printed `CanvasTexture` scale: 0.1 cm³ ticks, longer ticks every 0.5, numerals every 1, readings increasing **downwards**. Below a concave meniscus cup is the liquid, with its dark band at the bottom of the curve. A magnifier and a dashed eye-level line sit at the meniscus. Below the break marks are a PTFE tap with a turning key and a jet. Each drop is a teardrop that swells, falls and adds **0.05 cm³** of 0.100 mol dm⁻³ HCl to 25.0 cm³ of 0.0800 mol dm⁻³ NaOH in a conical flask on a white tile. The flask colour comes from the hub's indicator table at the modelled pH (strong/strong charge balance). A zoom bubble holds 18 indicator molecules, drawn as two rings joined by an –N=N– bridge. Their acid form (red for MO, colourless for PP) and base form (yellow for MO, pink for PP) are split in proportion to 1/(1 + 10^(pH − pKin)).
Counters: `reading_cm3` (2 d.p., 0.05 steps), `drops`, `n_acid`, `colour`, `pH` (for the teacher only), `acid_form_fraction`, `equivalence_cm3` (20.00), `endpoint_seen`.
Expected: 20.00 cm³ gives n(HCl) **0.00200 mol**, MO still yellow (pH 7.0); 20.05 cm³ gives orange (pH 3.95), so the **end-point is seen one drop after the equivalence point**. PP turns colourless at 20.00 cm³ (pH 10.05 at 19.95).
`addBase` removes a drop (undo).
Parts: `burette, scale, meniscus, tap, tapKey, jet, jetLiquid, lens, eyeLine, flask, tile, drop, indicator`.

### `ratio`: `{ pair: "hcl-naoh", acid: 4, base: 4 }` (0–8 each)
Counted formula units float above a white glazed porcelain spotting tile with three bays: acid | products | base. The models are vertex-coloured CPK: HCl, NaOH, H₂SO₄ (tetrahedral), Na₂CO₃, NaCl, Na₂SO₄, H₂O (104.5°), CO₂ (linear). **Mix** takes `a` acid and `b` base units at a time into the middle bay, where they turn into the products of the equation.
Pairs and their default counts: `hcl-naoh` 1 : 1 (4/4) · `h2so4-naoh` 1 : 2 (3/6) · `hcl-na2co3` 2 : 1 (6/3). `addAcid` / `addBase` add one unit, which shows the leftover.
Counters: `acid_used, base_used, ratio, acid_left, base_left, leftover, products`, and `note` when both are left over, e.g. 1 HCl + 1 Na₂CO₃ (the 1 : 1 hydrogencarbonate step is named but not drawn).
Parts: `tile, acid, base, water, salt, co2`.

### `scale-up`: `{ sample: "pellets", mass_g: 2.00, flask_cm3: 250, aliquot_cm3: 25.0, C_acid: 0.200, purity: 0.900, titre_cm3: null }`
A volumetric flask full of evenly spread Na⁺/OH⁻ ions stands beside a bulb pipette and a conical flask. **Lift** draws the aliquot share of the ions (N × V_aliquot/V_flask) up the neck, through the pipette and into the conical flask. A gold ×F arrow then pulses from the portion back to the whole flask. Below them a purity bar shows NaOH (purple) against inert matter (grey), by mass.
`titre_cm3` given → % found from that titre. Otherwise the titre is computed from `purity` (impurity inert, 1 HCl : 1 NaOH).
Counters: `titre_cm3, n_aliquot, C_flask (= C_aliquot), factor, n_flask, m_found_g, inert_g, percent_found, ions_per_cm3` (the same in the flask and the portion).
Expected: pellets **22.50 cm³ → 1.80 g, 90.0 %** · mixture (5.00 g, 500 cm³, 0.100 mol dm⁻³) **20.00 cm³ → 1.60 g, 3.40 g inert, 32.0 %**, F = 20.
Parts: `volFlask, pipette, conical, scaleBar` (the ×F arrow), `purityBar, particles`.

### `parallax`: `{ eye: 0, bubble: false, wet: false, bubble_cm3: 0.20 }`
A burette section centred on the reading, with an eye (veined sclera, textured iris, cornea, eyelids) that moves above or below the meniscus and turns to look at it. A straight sight line runs from the eye through the scale (the orange ring marks where it crosses the printed scale) to the bottom of the meniscus on the tube axis. A dashed green line marks eye level. `bubble` puts an air bubble in the jet (`flush` animates it being pushed out). `wet` beads the inner wall with water droplets and dilutes the acid.
Counters: `apparent_reading` (0.05), `true_reading_read`, `error_cm3`, `direction`, `final_reading_effect`, `initial_reading_effect`, `titre_true`, `titre_recorded`, `C_calc`, `C_error_pct`, `uncertainty_pct` (0.50).

**Parallax sign, derived from geometry.** The scale is printed on the front of the glass, a distance d (outer radius) in front of the meniscus bottom on the tube axis. With the eye a height h above the meniscus and D in front of the glass, the sight line crosses the scale h·d/(D + d) **higher** than the meniscus. Burette numbers increase downwards, so a higher mark is a smaller number. The **eye above reads too low** and the **eye below reads too high**. This matches the hub contract and welcome-explorer ("eye above reads low, eye below reads high"). 02-lesson.md says only "too high or too low depending on the eye position", so there is no conflict.
For a **final** reading, eye above means titre too low. For an **initial** reading, eye above means titre too high.
Teaching-model dimensions [VERIFY]: internal diameter 1.10 cm (1.052 cm of tube per cm³), outer radius 0.65 cm, eye 30 cm away, eye moved ±8 cm. This gives a shift of 0.161 cm³, which reads 19.85 instead of 20.00 (eye above) or 20.15 (eye below). Refraction in the glass and water is ignored.
Expected (02 L06): no fault 20.00 cm³, 0.0800 mol dm⁻³ · wet burette (acid 0.0900) titre 22.222 cm³, read **22.20**, `C_calc` **0.0889** (computed from the unrounded titre, as 02 does), **+11.1 %** · bubble 0.20 cm³ (teaching value) gives titre 20.20 cm³, +1.0 %.
Parts: `eye, sightLine, hit, levelLine, bubble, film, burette, scale, meniscus, tap, tapKey, jet, jetLiquid`.

## Labels
Labels are short sprites (≤ 20 characters) placed on fixed ground beside the moving parts, never on particles or drops. They default to `labels: innerWidth >= 560`, so on phones the same numbers appear in the lesson's `.bench-readout` (`counters()`).

## Size and budget (phone)
Triangles of the visible mode, from `triangles()`: ions ≈ 28.7 k · flask-neck ≈ 30–33 k · meniscus ≈ 18.3 k · ratio ≈ 19.5 k · scale-up ≈ 39 k · parallax ≈ 8–15 k.
Particles are one `InstancedMesh` per species, with formula units merged into a single vertex-coloured geometry, so each mode uses about 6–10 particle draw calls.
Glass is `MeshPhysicalMaterial` with clearcoat and **no transmission or refraction**. Canvas textures are at most 256 × 1024. The script is ≈ 95 KB unminified. Only one mode is visible at a time. `dt` is capped at 0.1 s, so slow phones still finish an animation in about 4–6 s.
