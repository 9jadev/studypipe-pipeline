# titration-curves-2d · `window.TitrationCurves2D` (Paper.js, 2D)

Five planar scenes for acid–base titration (rule 5b: graphs and scales are 2D). One classic script,
offline, needs `window.paper` (`kits/_vendor/paper-core.min.js` → `assets/js/paper-core.min.js`).
Each instance runs on its **own `new paper.PaperScope()`**. Colours come from theme CSS variables at draw
time (`--fg`, `--fg-soft`, `--muted`, `--line`, `--line-strong`, `--ink-950`, `--ink-800`, `--amber`, `--teal`,
`--sky`, `--pink-soft`, `--crimson`, `--ok`, font `--font-mono`); only indicator colours are literals.
`surface: "paper"` switches to the `--paper-*` tokens for light cards.

## Scenes and the hub slider `setState({ u })`

| scene | shows | `u` (0–1) maps to |
|---|---|---|
| `ranges` | litmus 5.0–8.0, methyl orange 3.1–4.4, methyl red 4.4–6.2, phenolphthalein 8.3–10.0 colour bars on pH 0–14, marker | pH = 14u (0.1 steps) |
| `curve` | pH against volume of acid added to 25.0 cm³ of 0.0800 mol dm⁻³ NaOH; 0.100 mol dm⁻³ HCl (amber) and ethanoic acid Ka 1.8 × 10⁻⁵ (teal dashed). **pH falls** as acid is added. Equivalence 20.00 cm³ (pH 7.00 HCl, 8.70 ethanoic). Indicator band strips, legend, live dot, lab dot (`setLive`), optional chips + zoom (19.5–20.5 cm³) + indicator verdict | V = 40u cm³ (0.01 cm³) |
| `converter` | ρ (g dm⁻³) = C (mol dm⁻³) × M, two linked bars, mass in 250 cm³; `mode: "volume"` (or scene `units`) = cm³ ↔ dm³ | C = 1.00u mol dm⁻³; `M` from `setState({ M })` |
| `meniscus` | burette scale 12.20–12.70 cm³, true reading 12.45 cm³, eye + sight line; eye above reads low, below reads high; reading to 0.05 cm³ | eye: 0 below → 0.5 level → 1 above |
| `purity` | stacked bar pure NaOH vs other matter (default 1.80 g of 2.00 g = 90.0 %); `titre`/`Cacid` compute it (22.50 cm³ × 0.200 mol dm⁻³, ×10, ×40) | purity = 100u % |

## API

```js
var k = TitrationCurves2D.create({ canvas, scene: "curve", /* optional */ chips: true, pair: "both", bands: ["mo","mr","pp"],
                                   indicator: null, zoom: false, height: 0, surface: "ink", drag: true, onChange: fn });
k.setScene(name, patch?)   // also setMode
k.setState({ u, M, V, pH, e, pct, titre, Cacid, pair, indicator, chips, zoom, mode, C, Vcm3, scene })
k.setLive({ V, pH } | null)
k.reading()  // { rows: [[label, value]…≤5], marker: {x, y} CSS px in the canvas, values: {...}, scene }
k.resize(); k.refreshTheme(); k.highlight(part | null); k.rect(part); k.parts(); k.state(); k.destroy();
TitrationCurves2D.model    // phStrong(V), phWeak(V), pH(V, weak, p), equivalence(p), volumeAtPH, suits(id, weak), colourAt(id, pH), purity(o), converter(C, M), units(cm3)
```
Canvas size = parent element size (height from the parent when ≥ 170 px, else `opts.height`, else a per-scene default);
a ResizeObserver on the parent redraws. Drag on the canvas moves the scene's variable; emits `opts.onChange(reading)` and
a bubbling `tc2d:change` event.

**Parts** (`highlight` / `rect`): ranges `bar-litmus bar-mo bar-mr bar-pp axis marker` · curve `axes curve-strong curve-weak
equivalence band-mo band-mr band-pp band-litmus legend dot chips window flask verdict lab` · converter `bar-C bar-rho value
line-cm3 line-dm3 arrow` · meniscus `scale tube meniscus level eye sightline reading` · purity `bar pure rest formula scale handle`.

## Model

pH from the charge balance [H⁺] + [Na⁺] = [OH⁻] + [A⁻] solved by bisection: identical to the hub's `hub-model.js`
(checked: max difference 0 over 0–40 cm³; indicator colour tables identical). Indicator suitability: the whole colour
change must happen within 0.50 cm³ of equivalence; litmus never suits (gradual change). Results: methyl orange suits HCl only,
phenolphthalein suits both, methyl red suits HCl only.

## Demo / QA
`demo.html`: six scene buttons (`units` = converter in volume mode), slider driving `setState({ u })`, `reading()` dump,
37 PASS/FAIL checks (story numbers + the hub `u` mappings + a second hub-style instance); any FAIL or a throwing `create`
is printed in red and sent to `console.error`, so `node scripts/qa.mjs kits/titration-curves-2d/demo.html` fails loudly.
