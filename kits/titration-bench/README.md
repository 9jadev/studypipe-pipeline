# `titration-bench` v1 (`window.TitrationBench`)

A parametric 3D acid–base titration bench for the `ss2-chem-acid-base-titration` unit (L01 `rack` · L02 `standard` · L03/L04 `titrate` · L05 `analysis` · L06 `clinic`; hub swap optional).
Classic script, 100 % offline, `window.THREE` only (`kits/_vendor/three-bundle.min.js`, r160); `window.SceneKit` only for the optional label sprites.
**Every number comes from `TitrationBench.model`:** pH comes from a charge balance, titres from stoichiometry plus the indicator edge, and colours from the transition tables. No number is typed in.

File: `kits/titration-bench/titration-bench.js`. Copy it to `html/assets/js/titration-bench.js`. Demo: `demo.html` (opens over `file://`; it has a mode selector, presets, a live `reading()` dump and a **PASS/FAIL self-test of 94 Expected-value checks**, also exposed as `window.TB_SELFTEST`).
Check: `node scripts/qa.mjs kits/titration-bench/demo.html` (PASS).

## Apparatus (HeartKit v2 fidelity, no primitive soup)
- **Burette (50 cm³):**
  - glass `LatheGeometry` with a flared rim
  - printed `CanvasTexture` scale ticked every 0.1 cm³, numerals every 1 cm³, 0 at the top reading downwards, plus a calibration band ("50 cm³, 20 °C ±0.05, Class B")
  - liquid column, and a tapered lower section into the PTFE tap: a glass barrel and a lathed key with a nut and an extruded lever (across the jet = closed; turns while the liquid runs)
  - fine jet, with liquid inside it
  - **concave meniscus**: a closed lathe ring whose lowest point is the reading line, with a dark band
  - teardrop drop (lathe) that swells, necks and falls; a stream when the tap is fully open
  - an air bubble in the jet (`bubble`) and a wall film of droplets (`film`, wet burette)
- **Retort stand:** bevelled base, rod, knurled-screw boss and a clamp with cork-lined jaws.
- **Conical flask (250 cm³):** lathe with enamel graduations, standing on a bevelled **white tile**. The liquid lathe is rebuilt from a volume table, so its level follows volume. The surface texture rotates when swirled, and a streak of the end colour shows where drops land until it is swirled away.
- **Bulb pipette (25.0 cm³):** red ring mark and a printed "25 cm³" label. The liquid drains from the mark. A **three-valve filler** (A on the bulb, S on the stem, E on the side arm, colour-coded) sits on top.
- **Volumetric flask (250 cm³):**
  - flat-bottomed bulb, long neck, etched **ring mark**, its own neck meniscus and a glass stopper
  - scaled to 500 cm³ or 100 cm³ (and relabelled) for the L05 samples
- **Top-pan balance:**
  - extruded body, angled panel with a **live LCD to 0.01 g**, brushed pan
  - square weighing boat (4-segment lathe) holding a powder mound (Na₂CO₃) or instanced pellets (NaOH)
  - extruded steel spatula
- **Other glassware and bottles:**
  - 250 cm³ beaker with a pulled pour spout, printed graduations and a glass stirring rod
  - funnel, which drips when it is left in the burette
  - wash bottle with a tubed nozzle
  - amber dropper bottles with teats: methyl orange, phenolphthalein, methyl red, and the chosen "indicator"
  - teat dropper
- **Rack (L01):**
  - wooden rack with an **extruded top plate with six holes** and six test tubes (HCl, vinegar, NaOH, lime juice, water, soapy water)
  - litmus strip vials (red and blue), with result strips laid on the tile
  - zobo bottle
- **Boards and indicators:**
  - framed wall board with the balanced equation and a ratio plaque (`board: true`)
  - scale-up plaque (`250 ÷ 25.0 = 10`, ten portions)
  - purity column (NaOH against inert matter, graduated 0–100 %)
  - eye with a dashed sight line (parallax)
  - white card with a black stripe behind the meniscus

**Phone budget** (`kit.triangles()` / `kit.drawCalls()`, quality low → high):

| mode | triangles (low → high) | draw calls |
|---|---|---|
| rack | 9.1k → 10.2k | 56 |
| standard | 5.8k → 8.6k | 29 |
| titrate (+ board) | 11.4k → 15.6k | 67 |
| analysis | 12.4k → 17.2k | 77 |
| clinic | 11.1k → 15.0k | 65 |

`quality: "auto"` picks low below 560 px or above DPR 2.5: fewer lathe segments, standard transparent glass in place of clearcoat physical glass, and fewer film droplets. The textures are canvases (the burette scale is 256 × 2048).

## Usage
```js
var kit = TitrationBench.create({ mode: "titrate", pair: "hcl-naoh", indicator: "mo" });
stage.rig.add(kit);                        // 1 unit = 1 m, bench top y = 0 (a wooden bench slab is included; bench:false removes it)
kit.update(dt, t);                         // every frame (= kit.tick)
stage.addPart("burette", kit.parts.burette, "Burette");   // kit.parts = the current mode's parts (each tagged userData.partId)
kit.action("run"); var r = kit.reading();  // bench.js emits lN:bench with r (the kit never dispatches events)
```
Logic is **instant**: `action()` changes the model state at once, and the visuals animate after it (`kit.busy()`, `kit.finish()` completes them; add `{ instant: true }` to any payload). The tap flow (`open`) is the only logic driven by time.

### opts / `setState(patch)`
`mode` (`rack | standard | titrate | analysis | clinic`, each switch resets that mode) · `indicator` (`litmus | mo | mr | pp | zobo`) · `pair` (`hcl-naoh | hcl-na2co3 | h2so4-naoh | ethanoic-naoh`; aliases `naoh-h2so4`, `vinegar`) · `sample` (`jerrycan | pellets | mixture | vinegar`) · `solid` (`na2co3 | naoh`) · `mass_g` · `fault` (`none | bubble | wetBurette | noRinse | wetPipette | funnelLeft | parallax | overshoot | wrongIndicator | hotFlask | boatNotRinsed | hotSolution`) · `eye_cm` (parallax, + above / − below the meniscus, default +5) · `zobo` · `board` · `card` · `quality` (`auto | high | low`) · `labels` (3D sprites ≤ 20 characters; hide them below 560 px) · `holdTime_s` (default 30) · `bench`.

### Methods
`reading()` · `action(name, payload)` · `highlight(part)` (emissive pulse on that part only; `highlight(null)` clears; `TitrationBench.makeHighlighter(scene)` also exists) · `viewFor(part | "all", { fov, aspect })` → `{ target, size, dist, pitch, yaw }` · `partsFor(mode)` · `finish()` · `busy()` · `reset()` · `settings()` · `triangles()` · `drawCalls()` · `actions` (list of names).

### Actions
- **Bench:**
  - `rinse {what: burette | pipette | both}`, `fill`, `runToJet` (alias `removeBubble`), `removeFunnel`, `pipette`, `addIndicator {indicator}`
  - `open {rate: fast | slow | cm³ s⁻¹, to | by}`, `close`, `drip {n}`, `runTo {reading}`
  - `swirl`, `wait {s}`, `read`, `record`, `refill`
  - `run` (a full clean titration; in `clinic` it is run with the chosen fault), `preset {tobi: 0–3 | pair | sample}`
- **Analysis:** `dissolve`, `titrate`, `showScaleUp`, `calculate`. Each one runs any missing step before it.
- **Standard:** `weigh {mass_g, solid}`, `dissolve`, `transfer`, `rinse` (boat, beaker and funnel rinsed into the flask), `fill` (to about 1 cm below the mark), `toMark` (the dropper sets the meniscus bottom on the mark), `invert` (stopper on, inverted), `dilute`.
- **Rack:** `test {tube, indicator}` (aliases `drop`, `addIndicator`; with no tube it goes to the next untested tube), `dip {tube}` (both litmus strips), `clearRack`.

If you skip a step, the model applies its real consequence. An unrinsed burette or pipette dilutes its solution to 0.9 ×, the bubble stays in the jet, and a funnel left in drips 0.40 cm³ into the burette. `prepIfNeeded` does the clean steps only when the burette was never filled.

### `reading()`
- **`titrate` / `analysis` / `clinic`:**
  - `{ mode, pair, sample, indicator, initial, final, titre, titreExact, delivered, equivalence, endpoint, indicatorSuitable, classTitre, colour, colourHex, colourCss, pH, atEndpoint, overshot, permanent, flaskVolume, n, C, rho, ratio, unknown, burette, flask, rows[], mean, Cmean, concordant[], flags, fmt{…} }`
  - `analysis` adds `analysis` (`C_aliquot`, `scaleMoles`, `scaleConc`, `massFound`, `pct`, `otherMass`, `C_original`, `rho`) and `fmt.analysis`.
  - `clinic` adds `fault`, `Ctrue`, `errPct`, `direction` (`higher | lower | none`), `trueTitre`, `uncertainty {perReading 0.05, titre 0.10, pct}`, and `expected` (= `model.faultRun`).
- **`standard`:** `{ solid, mass_g, balance, M, n, V_dm3, C, rho, Ctrue, errPct, primaryStandard, note, steps, flaskVolume, flags{overshoot, boatNotRinsed, hotSolution}, dilution, fmt }`.
- **`rack`:** `{ indicator, zobo, results{tube:{ind: result}}, last, tested, allTested (MO + PP on all five), tubes[] }`. Each result is `{ colour, hex, text, redLitmus, blueLitmus, pH, kind }`.

`fmt` holds strings rounded the way 02-lesson.md writes them (titres to 2 d.p., C and ρ to 3 s.f., masses to 2 d.p.). The student's `C` is calculated from the **recorded** titre (the reading to 0.05 cm³). In `clinic`, `C` uses `titreExact` (the unrounded scale change), per the review ruling (wet burette **0.0889**, not 0.0888).

### Parts per mode (`kit.parts`, all tagged `userData.partId`)
| mode | parts |
|---|---|
| rack | `rack tubeHCl tubeVinegar tubeNaOH tubeLime tubeWater tubeSoap litmusRed litmusBlue dropperMO dropperPP dropperMR zoboBottle dropper tile strips` |
| standard | `balance boat spatula beaker rod funnel volFlask mark washBottle dropper stopper meniscus` (the volumetric flask's) |
| titrate | `burette tap jet meniscus pipette filler flask tile indicator funnel washBottle clamp stand beaker card equationBoard ratioChips` |
| analysis | `balance volFlask pipette filler burette tap jet meniscus flask tile clamp stand indicator scaleBar purityBar` |
| clinic | `burette tap jet bubble film pipette filler flask tile meniscus funnel eye clamp stand indicator card` |

L04 `panelFormula` and `panelMoles` are DOM (built by L04 `bench.js` in `#calc-panel`), as the build plan says.

## Model (`TitrationBench.model`)
- **pH** `pH(sys, V)`: charge-balance bisection with Kw 1e-14. Strong acids are fully ionised (H₂SO₄ is treated as fully diprotic). Ethanoic acid Ka = 1.8 × 10⁻⁵. Carbonate Ka1 = 4.3 × 10⁻⁷, Ka2 = 4.8 × 10⁻¹¹; in the second stage the CO₂ formed is expelled by swirling above `CO2_CAP` = 1.0 × 10⁻³ mol dm⁻³. `phStrong(V)` and `phWeak(V)` match `hub-model.js` (equivalence pH 7.00 and 8.70).
- **Colours** `colourAt(id, pH)`:
  - hub tables: litmus 5.0–8.0, methyl orange 3.1–4.4, methyl red 4.4–6.2, phenolphthalein 8.3–10.0
  - zobo: red → purple → greenish-blue → green → yellow-green
  - the methyl orange and methyl red edge is tinted by the fraction of the red form (pKin 3.7 and 5.1), so the first permanent change *looks* orange
  - colour **names** keep the hub thresholds
- **Titration rules:**
  - `equivalenceV`, and `endpointV` = first V past the indicator edge (MO and MR 4.4 / 6.2 on the alkaline side, PP 8.3)
  - `titreFor`: a suitable indicator (edge within 0.10 cm³ of equivalence) stops at `max(equivalence, endpoint)`; an unsuitable one stops at its own end-point
  - this is how **end-point vs equivalence point** is shown (`reading().equivalence` / `.endpoint`)
  - burette read to 0.05 cm³; one drop = 0.05 cm³; concordant = within 0.10 cm³
- **Other functions:**
  - `calc(sys, titre)`: mole route
  - `standard(solid, m, fault)`
  - `analysis(sample, titre)` (forward truth: pellets 90.0 % NaOH plus inert matter, mixture 32.0 % NaOH plus NaCl, vinegar 0.800 mol dm⁻³ diluted 10.0 → 100 cm³)
  - `tobi(i)`: late drops 16 / 2 / 0 / 2 after the 20.00 end-point
  - `faultRun(fault, {eye_cm, indicator})`
  - `rackResult(tube, ind)`

### Reproduced exactly (self-test in `demo.html`, 94/94 PASS)
- **L01:**
  - HCl and lime juice: blue litmus red, MO red, PP colourless. Vinegar: MO red, PP colourless.
  - NaOH: red litmus blue, MO yellow, PP pink. Water: litmus unchanged (purple), MO yellow-orange, PP colourless.
  - Zobo: red in acid, greenish-blue in soapy water, yellow-green in strong NaOH.
- **L02:**
  - Na₂CO₃ 5.30 g → 0.0500 mol, 0.250 dm³, 0.200 mol dm⁻³, 21.2 g dm⁻³ (primary standard)
  - NaOH 4.00 g → 0.100 mol, 0.400 mol dm⁻³, 16.0 g dm⁻³ (not primary: hygroscopic)
  - 25.0 → 100 cm³ dilution → 0.0500 mol dm⁻³
  - overshoot 2 cm³ → −0.8 %
- **L03:**
  - Tobi's titres: rough 20.80 (overshot), then 20.10, 20.00, 20.10; mean 20.07 → 0.0803 mol dm⁻³
  - MO run 20.00 with an orange end colour, held for 30 s; PP run 20.00, pink → colourless
  - dropwise: 19.95 is yellow, 20.00, then 20.05 is orange
- **L04:**
  - HCl/NaOH 20.00 → 0.0800, 3.20
  - HCl/Na₂CO₃ 22.50 → 0.0450, 4.77
  - NaOH/H₂SO₄ 30.00 → 0.0600, 5.88
- **L05:**
  - pellets 22.50 of 0.200 HCl → 0.180, ×10 (mole route) / 1 (concentration route), 1.80 g, 90.0 %
  - mixture 20.00 → 0.0800, 1.60 g, 32.0 %, 3.40 g NaCl
  - vinegar (PP) 20.00 of NaOH → 0.0800, 0.800, 48.0 g dm⁻³
- **L06 (HCl in the burette, jerrycan NaOH in the flask, phenolphthalein by default):**

| fault | titre | C calculated | error | direction |
|---|---|---|---|---|
| none | 20.00 | 0.0800 | — | — |
| `wetBurette` / `noRinse` (acid → 0.0900) | 22.222, read 22.20 | **0.0889** | +11.1 % | higher |
| `wetPipette` (alkali → 0.0720) | 18.00 | 0.0720 | −10.0 % | lower |
| `funnelLeft` | 19.60 | 0.0784 | −2.0 % | **lower** |
| `bubble` | 20.20 | 0.0808 | +1.0 % | higher |
| `overshoot` | 20.80 | 0.0832 | +4.0 % | higher |
| `wrongIndicator` (PP, HCl/Na₂CO₃) | 11.25 of 22.50 (about half) | — | — | lower |
| `parallax` | eye +5 cm → 19.85 (lower); eye −5 cm → 20.15 (higher) | — | — | either |

  Burette uncertainty: ±0.05 per reading → ±0.10 cm³ = 0.50 % of 20.00 cm³.
- `hotFlask`, `boatNotRinsed` and `hotSolution` leave the clinic titre unchanged (direction `none`). The last two act in `standard` mode: 1.0 % of the solid left in the boat (C −1.0 %), and a solution made up warm that contracts by 0.5 % (C +0.5 %).

## [VERIFY]
- **Fault sizes I chose (02 gives only the direction):**
  - wet-pipette dilution to 0.9 × (the same exaggeration 02 uses for the burette)
  - funnel drip 0.40 cm³
  - boat loss 1.0 %; hot-solution contraction 0.5 %
  - bubble 0.20 cm³ and parallax ±0.15 cm³ at eye ±5 cm, aligned with `titration-zoom`
- **Rack pH values:** lime juice pH 2.2 (typical 2.0–2.4); soapy water pH 10.0; vinegar tube = 0.800 mol dm⁻³ ethanoic acid (pH 2.42).
- **Colours and names:**
  - zobo colour bands (02: "record what you see")
  - methyl orange "yellow-orange" for pH 4.4–7.5: 02 uses it for water; the hub calls that "yellow" (same hex)
  - pKin values and the ×2.5 red-form weighting are used only to tint the edge colour
  - litmus and zobo are not titration indicators (their edges, 6.5 and 7.0, are nominal)
- **Chemistry simplifications:** H₂SO₄ is treated as fully diprotic (HSO₄⁻ Ka2 ignored); the dissolved-CO₂ cap (1.0 × 10⁻³ mol dm⁻³) in the carbonate second stage; carbonic Ka1 and Ka2.
- **Inherited from 02:** reading step 0.05 cm³ and concordance 0.10 cm³ (0.10–0.20 accepted).
- **Clinic default indicator is phenolphthalein.** With methyl orange the end colour appears 0.02 cm³ after equivalence, so the wet-burette run would read 22.25 instead of 02's 22.20. `indicator: "mo"` is still allowed in the clinic.
