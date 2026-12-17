# Video kit · titration

Titration and volumetric analysis across six scenes: `mole` (30-egg crate analogy, top-pan balance, particle zoom bubble), `volumetric` (250 cm³ standard solution bench steps 0–8, meniscus parallax inset, warm/cool, NaOH creep), `dilute` (25.0 cm³ → 250 cm³ dilution, 10:1 1 cm³ windows, total particles), `titre` (50 cm³ burette, conical flask on white tile, methyl orange / phenolphthalein indicator, titre bracket), `ratio` (1:1, 1:2, 2:1 particle stoichiometry, live counters, leftover glow), and `scaleup` (purity/mixture/vinegar bench, portion slices, same-density windows, carbonate trap, purity bar).

## States (`{ panel: 'titration', s: { … } }`)

| State | Meaning |
|---|---|
| `scene` | `'mole' \| 'volumetric' \| 'dilute' \| 'titre' \| 'ratio' \| 'scaleup'` |
| `solid` | `'na2co3' \| 'naoh'` (`mole`, `volumetric`) |
| `labels` | `0/1`: apparatus labels in the active scene |
| `focus` | part name for dashed pulsing ring, or `null` |
| `eggs` | `mole`, `0–1`: fills the 30-egg crate egg by egg |
| `heap` | `mole`, `0–1`: size of solid heap in the weighing boat |
| `lcd` | `mole` / `scaleup`: balance LCD string (e.g. `'4.00 g'`) |
| `zoomIn` | `mole`, `0/1`: circular particle magnifier bubble over the heap |
| `zoomLabel` | `mole`: caption under the particle bubble |
| `tagL`, `tagR` | `mole`: top tags over the egg crate and balance |
| `step` | `volumetric` `0–8` · `scaleup` `0–3`: animated preparation step |
| `mass` | `volumetric`: target balance LCD string (e.g. `'5.30 g'`) |
| `rinse`, `residue` | `volumetric`, `0/1`: rinse at step 5; grains left in unrinsed boat |
| `warm` | `volumetric`, `0/1`: warm glow and rising heat shimmer |
| `level`, `tagFault` | `volumetric`: cm³ relative to mark (`0` = on mark); fault tag string |
| `meniscus`, `eye` | `volumetric`: `0/1` neck magnifier inset; `-1` below / `0` level (✓) / `+1` above |
| `creep`, `creepTo` | `volumetric`: `0/1` NaOH moisture/CO₂ creep; drifted LCD string |
| `readout`, `readoutN`, `readoutC` | `volumetric`: `0/1` readout pill under flask; `n` and `C` strings |
| `stage` | `dilute`, `0–3`: `0` both · `1` pipette 25 cm³ · `2` dilute to mark · `3` 1 cm³ windows |
| `total` | `dilute`, `0/1`: show total-particles pill |
| `perLeft`, `perRight` | `dilute`: left and right 1 cm³ window count strings |
| `labelL`, `labelR`, `vol` | `dilute`: left/right flask labels and top volume-transfer tag |
| `initial`, `final`, `flow` | `titre`: initial/final burette readings (cm³) and `0–1` run progress |
| `indicator`, `endpoint`, `overshoot` | `titre`: `'mo' \| 'pp'`, `0/1` end-point, `0/1` overshot |
| `acidConc`, `aliquot`, `strength` | `titre`: acid bottle and flask concentration/aliquot strings |
| `bracket`, `titreLabel` | `titre`: `0/1` titre bracket on burette and bracket label |
| `pair` | `ratio`: `'hcl-naoh' \| 'h2so4-naoh' \| 'hcl-na2co3'` |
| `base`, `acid`, `react` | `ratio`: base (`0–8`), acid (`0–10`), `0–1` pairing progress |
| `eq`, `chip`, `wrongRatio` | `ratio`: `0/1` equation banner, ratio chip, crossed `CₐVₐ = C_bV_b` tag |
| `counters`, `nA`, `nB`, `leftover` | `ratio`: `0/1` live counters, optional moles strings, `0/1` unreacted acid glow |
| `sample`, `sackTag`, `sackDoubt`, `sampleTag` | `scaleup`: `'sack' \| 'mixture' \| 'vinegar'`, `0/1` PURE stamp & `?`, sample tag |
| `flaskV`, `pct` | `scaleup`: `250 \| 500 \| 100` cm³; `0–100` active dot share and purity-bar fill |
| `window`, `perFlask`, `perPortion` | `scaleup`: `0/1` same-density windows and count strings |
| `titrant`, `titre`, `reading`, `ind`, `end` | `scaleup`: burette titrant, reading (`0–50`), pill string, `'mo' \| 'pp'`, `0/1` end-point |
| `portions`, `factor` | `scaleup`: `0` or `N` ruled slices in volumetric flask; factor pill string |
| `bar`, `barA`, `barB` | `scaleup`: `0/1` purity bar and left/right labels |
| `dilute`, `dilTag`, `dilFactor`, `trap` | `scaleup`: `0/1` vinegar dilution + tags; `0/1` carbonate impurity illustration |

## Camera close-ups (`{ camera, focus: '…' }`)

- `mole`: `crate`, `moleBalance`, `bubble`
- `volumetric`: `balance`, `boat`, `beaker`, `funnel`, `neck`, `meniscus`, `flask`, `dropper`
- `dilute`: `stock`, `flask`, `pipette`, `windows`
- `titre`: `burette`, `tap`, `flask`
- `ratio`: `eq`, `particles`, `counters`, `leftover`
- `scaleup`: `sack`, `balance`, `volFlask`, `pipette`, `windows`, `burette`, `flask`, `bar`, `dilution`

## Used in

- `ss2-chem-acid-base-titration` (lessons 02, 04, 05 videos) · `kits/video/titration/`
