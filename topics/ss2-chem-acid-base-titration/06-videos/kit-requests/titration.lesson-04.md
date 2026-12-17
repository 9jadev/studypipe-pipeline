# Kit request: titration · scenes `titre` and `ratio` (lesson-04)
**Status: REQUESTED 2026-11-12** (ss2-chem-acid-base-titration, lesson-04 video). Addendum to `titration.md` (same kit id,
`kits/video/titration/`; written beside it because `titration.md` already existed). Build before the lesson-04 plan is written.
Share the burette / conical flask / white tile drawing with lesson-05's `scaleup` (`titration.lesson-05.md`): one drawing,
two scenes. Do not redraw it.

Needed for: lesson-04 video. Chapter 1 is the hook: the titre is a volume on the burette, not a strength. Chapter 2 counts
particles for 1 : 1 and shows the end-point (methyl orange yellow → orange). Chapter 3 shows the jerrycan's strength on the
flask tag. Chapter 5 shows 1 : 2 (H₂SO₄ with NaOH), 2 : 1 (HCl with Na₂CO₃), and "CₐVₐ = C_bV_b only for 1 : 1". Chapter 9.5
shows acid left over past the end-point. Chapter 11 closes the clue.
Reusable for: any stoichiometry / mole-ratio / limiting-reagent video, neutralisation, titration-technique videos (the `titre`
scene), and back-titration pictures.

## Must show: scene `titre`

Front view, as WAEC textbooks draw it (phone panel ≈ 270 px: keep the burette tall):

- **Burette**: a clamped 50 cm³ burette with tap and jet, over a **conical flask on a white tile**. Its scale is readable near the
  meniscus (graduations every 0.10 cm³, read to 0.05 cm³). The burette liquid is the acid: a faint tint in role colour `acid` so
  the level shows. The level falls from numeric `initial` to `final` (cm³, 2 d.p.) as `flow` goes 0 → 1. Drops fall from the
  jet only while flowing.
- **Acid bottle tag** beside the burette: plan string `acidConc` (e.g. `'0.100 mol dm⁻³'`).
- **Flask**: the flask liquid is the base (25.0 cm³ aliquot). Its tag is the plan strings `aliquot` + `strength` (e.g.
  `'25.0 cm³ · ?'`, later `'0.0800 mol dm⁻³'`).
- **Indicator**: the flask colour comes from `indicator` (`'mo' | 'pp'`) and `endpoint`:
  - methyl orange in alkali = **yellow**; `endpoint: 1` = **orange** (first permanent orange); `overshoot: 1` = **red**
  - phenolphthalein in alkali = **pink**; `endpoint: 1` = **colourless**
- **Titre bracket** (`bracket: 0/1`): a bracket on the burette from `initial` to `final`, labelled `'titre 20.00 cm³'`
  (plan string `titreLabel`). It is a **volume** and must never carry a concentration unit.

## Must show: scene `ratio`

A particle picture, not to scale, with a small "model" badge:

- **Equation banner** across the top (`eq: 0/1`), text from `pair`, exactly:
  - `HCl + NaOH → NaCl + H₂O`
  - `H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O`
  - `2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂`
- **Ratio chip** beside the banner (`chip: 0/1`, role colour `ratio`): `'1 : 1'` · `'1 : 2'` · `'2 : 1'`, always acid first.
  `wrongRatio: 1` crosses out a `'CₐVₐ = C_bV_b'` tag next to the chip. That tag is shown only when the pair is not 1 : 1; for
  `hcl-naoh` the tag gets a tick instead.
- **Flask**: a large flask outline below. Base particles (role colour `base`, blue) sit inside. Acid particles (role colour
  `acid`, red) drop in one by one from a jet at the top as numeric `acid` rises.
- **Particle shapes by formula**:
  - HCl: one red bead with **one** H⁺ knob
  - H₂SO₄: a larger red bead with **two** H⁺ knobs
  - NaOH: a blue bead with **one** OH⁻ knob
  - Na₂CO₃: a larger blue bead that takes **two** H⁺
- **Reaction** (`react` 0 → 1): each acid joins base partners in the equation's ratio and the group fades to a pale
  "salt + water" mark. Na₂CO₃ also releases one small CO₂ bubble that rises out.
- **Counters** (`counters: 0/1`) under the flask: `'acid used'`, `'base used'` and `'ratio'`. They are **computed** from the
  counts and the pair, never typed. An optional moles row shows plan strings `nA`, `nB` (empty string hides it).
- **Leftover** (`leftover: 0/1`): acid beyond the equivalent amount stays unreacted, glows, and is tagged `'left over'`.

## States it needs (lesson-04)

| State | Meaning |
|---|---|
| `scene` | `'titre'` · `'ratio'` |
| `initial`, `final`, `flow` | burette readings (cm³, 2 d.p.) and the 0–1 run between them |
| `indicator`, `endpoint`, `overshoot` | flask colour (above) |
| `acidConc`, `aliquot`, `strength`, `bracket`, `titreLabel` | tags and the titre bracket (plan strings) |
| `pair` | `'hcl-naoh'` · `'h2so4-naoh'` · `'hcl-na2co3'` |
| `base`, `acid` | particle counts (base 0–8, acid 0–10; animate one at a time) |
| `react` | 0–1 pairing progress |
| `eq`, `chip`, `wrongRatio` | banner, ratio chip, crossed `CₐVₐ = C_bV_b` tag |
| `counters`, `nA`, `nB` | live counters and the optional moles row |
| `leftover` | glow on unreacted acid |
| `labels`, `focus` | apparatus labels; close-ups below |

## Close-ups (camera `focus` regions)

- `titre` scene: `burette` (scale round the meniscus, with the bracket) · `tap` (tap and jet, falling drops) · `flask` (conical
  flask colour and its tag)
- `ratio` scene: `eq` (banner and chip) · `particles` (the flask; named differently from `flask` in case regions are per kit,
  not per scene, so rename if the engineer prefers) · `counters` · `leftover`

## Accuracy

- Story numbers are a teaching model (02-lesson.md story-model table): burette 0.100 mol dm⁻³ HCl, flask 25.0 cm³ of the
  jerrycan NaOH, initial 0.00, final 20.00, titre 20.00 cm³ → 0.0800 mol dm⁻³. The kit shows no concentration of its own:
  every string is from the plan.
- Counts the video sets, which the counters must reproduce:

  | Pair | Base | Acid | Result |
  |---|---|---|---|
  | 1 : 1 | 4 NaOH | 4 HCl | all used |
  | 1 : 2 | 4 NaOH | 2 H₂SO₄ | all used |
  | 2 : 1 | 2 Na₂CO₃ | 4 HCl | all used |
  | leftover (1 : 1) | 4 NaOH | 6 HCl | 4 react, 2 left over |

  If acid falls short of the ratio, the base left unreacted stays blue (not used by this video, but must not break).
- Methyl orange: red in acid, orange at the end-point, yellow in alkali (about pH 3.1–4.4). Phenolphthalein: pink in alkali,
  colourless in acid (about pH 8.3–10). For HCl into Na₂CO₃ the video uses **methyl orange only**: phenolphthalein would change
  at the hydrogencarbonate stage, where the ratio is not 2 : 1.
- The end-point (indicator changes) and the equivalence point (moles in the equation's ratio) are within about one drop with
  the right indicator. The kit must not label the end-point "neutral" or "pH 7".
- NaOH, HCl, Na₂CO₃ and H₂SO₄ solutions are colourless. The role-colour tint on the burette and flask liquids must stay faint,
  and the indicator colour must dominate the flask.

## Look like and colour roles

Same look as the lesson-02 section of `titration.md` (dark card, clear glassware with highlights, soft walls).

| Role | Colour | Used for |
|---|---|---|
| `acid` | red | acid particles, acid tint and tags (acid red, as red litmus in Lesson 01) |
| `base` | blue | base particles, base tint and tags (base blue, as blue litmus) |
| `ratio` | amber | ratio chip |
| `ρ` | pink | as lesson-02 |

**Clash check with the lesson-02 roles** (`m` orange, `M` purple, `n` gold, `V` sky, `C` green, `ρ` pink):
- No direct clash: lesson-04 does not use gold, green, sky, orange or purple.
- Blue (`base`) is a different palette entry from sky (`V`). Draw it a clearly deeper blue, so a base particle never reads as
  a volume tag.
- Lesson-04 needs `acid` red and `base` blue because the whole video colours the formula by substance (`Cₐ`, `Vₐ`, `nₐ` red;
  `C_b`, `V_b`, `n_b` blue), matching the litmus convention students met in Lesson 01. It does not colour by quantity type
  (`C`/`V`/`n`) as lesson-02 does.
- Lesson-05 uses red for its factor pill `F`. That is a different video and scene, so there is no on-screen clash. The kit
  should still take particle colours from `COLOR('acid')` / `COLOR('base')` (falling back to red/blue when a plan does not
  define them), not hard-code them, so each plan's roles drive its own scene.

Labels ≤ 18 characters and ≥ 12 units, never on moving particles or the falling burette liquid. Particles must be big enough
to count on a 270 px panel (at most 10 acid + 8 base on screen).
