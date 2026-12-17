# Kit request: titration · scene `scaleup` (lesson-05)
**Status: REQUESTED 2026-11-12** (ss2-chem-acid-base-titration, lesson-05 video). Addendum to `titration.md` (same kit id,
`kits/video/titration/`; written beside it because `titration.md` already existed). Build before the lesson-05 plan is written.
Reuse the `volumetric` / `dilute` glassware drawings (volumetric flask, bulb pipette, balance) from `titration.md`; do not redraw them.

Needed for: lesson-05 video, chapters 1–3 (the "pure" sack, 2.00 g to 250 cm³, pipetting a 25.0 cm³ portion, titrating to
22.50 cm³; a portion has the same strength as the flask; the flask holds 10 portions; inert other matter), chapters 4–5
(purity bar 90.0 %; mixture bar NaOH 32.0 % / NaCl 68.0 %), chapter 6 (vinegar 10.0 → 100 cm³, phenolphthalein end-point),
chapter 7 (bar used for back-reasoning).
Reusable for: any purity, mixture, scale-up, back-titration-style or dilution-factor video (SS2/SS3 volumetric analysis,
percentage composition, water of crystallisation by titration).

## Must show: scene `scaleup`

Left to right on one bench (phone panel ≈ 270 px wide: keep the volumetric flask and burette tall):

- **Sample** (`sample: 'sack' | 'mixture' | 'vinegar'`):
  `sack` = a woven sack of white pellets with a stamped tag "PURE" (`sackTag: 0/1`; `sackDoubt: 1` adds a small "?" beside the
  tag) next to a **top-pan balance** whose LCD shows the plan string `lcd` (e.g. `'2.00 g'`).
  `mixture` = a weighing boat of white powder on the balance, tag "NaOH + NaCl".
  `vinegar` = an unlabelled clear bottle (Mama Kemi's), tag from `sampleTag` (e.g. `'vinegar'`).
- **Volumetric flask** whose size label comes from `flaskV` (`250 | 500 | 100`, label `'250 cm³'` etc.), filled to the mark
  when `step ≥ 1`. Inside, **particle dots**: `active` dots (role colour of `n`, gold) and `inert` dots (grey, hollow).
  The ratio of active : inert dots follows `pct` (e.g. 90 → 9 active for every 1 inert; 32 → about 1 in 3). Positions seeded in
  `create`, spread evenly after the flask is mixed.
- **Bulb pipette** (25.0 cm³, one ring mark). `step` 2 lifts a portion out of the flask: the dots inside the pipette are **the
  same density** (same dots per area) as in the flask. Optional `window: 1`: a small square window drawn on the flask and the
  same-size window on the pipette, each with a count pill (plan strings `perFlask`, `perPortion`, which must be equal).
- **Burette over a conical flask on a white tile**: burette solution label from `titrant` (e.g. `'HCl 0.200 mol dm⁻³'`,
  `'NaOH 0.100 mol dm⁻³'`); burette reading pill from plan string `reading` (e.g. `'22.50 cm³'`) and the liquid level falls with
  numeric `titre` (cm³, 0–50, animates). Indicator `ind: 'mo' | 'pp'`; `end: 0/1` sets the flask colour:
  methyl orange in NaOH = **yellow**, at the end-point = **orange** (first permanent orange, not red);
  phenolphthalein in the vinegar (acid in the flask) = **colourless**, at the end-point = **faint pink**.
  When acid enters, the active dots in the conical flask fade (react) one by one; inert dots stay unchanged (`step` 3).
- **Portions view** (`portions: N`, e.g. 10 or 20; 0 = off): the volumetric flask's liquid is ruled into N equal slices, each with
  the same dots, and a factor pill from plan string `factor` (e.g. `'× 10'`, `'250 ÷ 25.0 = 10.0'`). N must equal flaskV ÷ 25.
- **Purity bar** (`bar: 0/1`): a horizontal bar under the bench, filled to numeric `pct` (0–100, animates) in the role colour
  `p` (purple) for the active part and grey for the rest; bar labels from plan strings `barA`, `barB` (e.g. `'NaOH 90.0 %'`,
  `'other 10.0 %'`; `'NaOH 32.0 %'`, `'NaCl 68.0 %'`). A thin mark at 100 % labelled `'100 %'`.
- **Dilution** (`dilute: 0/1`, used with `sample: 'vinegar'`): a **10.0 cm³ graduated (or bulb) pipette** takes vinegar from the
  bottle into a **100 cm³ volumetric flask**; water to the mark; the same dots spread ten times sparser. Tags from plan strings
  `dilTag` (e.g. `'10.0 cm³ → 100 cm³'`) and `dilFactor` (e.g. `'× 10.0'`). Dot density must really fall by the factor.
- **Carbonate trap** (`trap: 0/1`, chapter 3 only): a few inert dots are redrawn as red "CO₃²⁻" dots that **also** fade when acid
  enters, and a tag `'counts as alkali!'` appears; `trap: 0` returns them to grey inert dots.
- `labels: 0/1` apparatus labels · `step` (0 setup · 1 dissolved and made up to the mark · 2 portion pipetted into the conical
  flask · 3 titrated to `titre` with the end-point colour if `end: 1`) · `focus` dashed pulsing ring on the close-up names below.

## States it needs (lesson-05)

| State | Meaning |
|---|---|
| `scene` | `'scaleup'` |
| `sample`, `sackTag`, `sackDoubt`, `sampleTag`, `lcd` | sample on the left |
| `flaskV` | 250 · 500 · 100 |
| `step` | 0–3 (above) |
| `pct` | 0–100: active share of dots and the purity-bar fill |
| `window`, `perFlask`, `perPortion` | same-density windows |
| `titrant`, `titre`, `reading`, `ind`, `end` | burette and end-point |
| `portions`, `factor` | N slices and factor pill |
| `bar`, `barA`, `barB` | purity bar |
| `dilute`, `dilTag`, `dilFactor` | vinegar dilution |
| `trap` | carbonate-impurity illustration |
| `labels`, `focus` | as above |

## Close-ups (camera `focus` regions)

`sack` (sack + tag) · `balance` (LCD readable) · `volFlask` (flask with portions/slices and factor pill) · `pipette` (pipette and
its window) · `windows` (both same-density windows and their pills) · `burette` (reading pill and meniscus) · `flask` (conical flask:
indicator colour, fading dots) · `bar` (whole purity bar with both labels) · `dilution` (10.0 cm³ pipette + 100 cm³ flask).

## Accuracy

- Story numbers are a teaching model (02-lesson.md story-model table): pellets 2.00 g → 250 cm³, 25.0 cm³ needs 22.50 cm³ of
  0.200 mol dm⁻³ HCl, 90.0 % · mixture 5.00 g → 500 cm³, 20.00 cm³ of 0.100 mol dm⁻³ HCl, NaOH 32.0 %, NaCl 3.40 g · vinegar
  10.0 → 100 cm³, 20.00 cm³ of 0.100 mol dm⁻³ NaOH. The kit shows no number of its own: every reading is a plan string.
- The other matter in the pellets is **inert** (water, NaCl, sand, dust): it never fades when acid is added. Carbonate appears
  only under `trap: 1`, as the wrong case.
- Pellets and mixture: methyl orange (HCl against NaOH, strong/strong; phenolphthalein would also do, but use methyl orange in
  this video). Vinegar: **phenolphthalein only** (weak acid/strong base, equivalence about pH 8.7). Methyl orange end-point is
  orange, not red; phenolphthalein end-point is the first permanent faint pink.
- A portion is a smaller sample of the **same** concentration: dot density in the pipette equals the flask's. Dilution keeps the
  particles and spreads them over ten times the volume.
- Sample is anhydrous sodium hydroxide pellets (never "washing soda"); NaOH and NaCl solutions and vinegar are colourless
  (show strength with dots, not tint).

## Look like

Same as the lesson-02 section of `titration.md` (dark card, glassware clear with highlights). Role colours: `n` gold (active
dots), `p` purple (purity bar), `F` red (factor pills), `m` orange (LCD), `C` green, `ρ` pink. Labels ≤ 18 characters, ≥ 12
units, never over the falling burette liquid or the moving pipette.
