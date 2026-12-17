# Kit request: titration
**Status: REQUESTED 2026-11-12** (ss2-chem-acid-base-titration, lesson-02 video). Build before the lesson-02 plan is written.
Shared kit for the unit's three videos (05-build-plan.md § New kits → 5): lesson-02 (`mole`, `volumetric`, `dilute`),
lesson-04 (`ratio`), lesson-05 (`scaleup`). **Other directors (lesson-04, lesson-05): append a `## Scene … (lesson-0X)` section
here, or write `titration.lesson-0X.md` beside it; do not open a second kit id.** This section covers lesson-02 only.
The "calculation board" in the build plan is the runtime board itself (chains written line by line by the plan); no kit
scene is needed for it.

Needed for: lesson-02 video, chapters 1–3 (a mole as a counting unit, weighing counts particles, C = n/V), chapter 5 (making a
standard solution step by step, why pellets are not a primary standard, meniscus at eye level, two faults) and chapter 7
(dilution: same particles, ten times the volume).
Reusable for: any moles / concentration / standard-solution / dilution video (SS1 mole concept, SS2 titration, SS3 practical
revision), and the volumetric flask and pipette drawings for lesson-05's `scaleup`.

## Must show: scene `mole`

Two side-by-side panels (each ≥ 40 % of the panel width on a phone).

- **Left, the analogy:** a Nigerian **crate of eggs** (moulded tray, 5 × 6 = 30 eggs) with tag "1 crate = 30 eggs".
  `eggs: 0–1` fills the tray egg by egg (30 eggs, so the count is honest).
- **Right, the chemistry:** a **top-pan balance** with a live LCD (plan string `lcd`, e.g. `'4.00 g'`) and a weighing boat
  carrying a small heap of white NaOH pellets (or Na₂CO₃ powder, `solid: 'naoh' | 'na2co3'`). Heap size from `heap` 0–1.
- **Zoom bubble** (`zoomIn: 1`): a circular magnifier over the heap showing particles as many identical small dots (pre-computed,
  seeded), with a caption from the plan (`zoomLabel`, e.g. `'6.02 × 10²² particles'`). Not to scale: a "not to scale" tag shows
  whenever the bubble is on.
- Tags from plan strings: `tagL`, `tagR` (≤ 18 chars, e.g. `'1 mol = 6.02 × 10²³'`, `'0.100 mol = 4.00 g'`).

## Must show: scene `volumetric` (making a standard solution)

One bench, left to right: balance with boat and spatula · 250 cm³ beaker with glass stirring rod · **250 cm³ volumetric flask**
(round bulb, long thin neck, one etched ring **mark**, glass stopper) with a filter funnel in its neck · wash bottle · dropper.
A stock bottle beside the balance: `solid: 'na2co3'` = stoppered bottle labelled "anhydrous Na₂CO₃" (white powder);
`solid: 'naoh'` = open sack/jar of NaOH pellets.

`step` (integer, each step animates its action, then holds):

| step | What happens |
|---|---|
| 0 | Setup: everything empty, labels (`labels: 1`) on each item |
| 1 | Boat placed on the balance, LCD shows the boat mass, then **tare**: LCD resets to `0.00 g` |
| 2 | Spatula adds solid to the boat; LCD counts up to the plan string `mass` (e.g. `'5.30 g'`) |
| 3 | Solid tipped into the beaker, a little distilled water from the wash bottle, rod stirs, solid disappears (dissolves) |
| 4 | Solution poured down the rod into the funnel and flask |
| 5 | **Rinse:** wash bottle squirts the boat, beaker, rod and funnel, each rinse running into the flask (`rinse: 0/1` can skip it: residue stays in the boat for the fault) |
| 6 | Funnel removed; water added from the wash bottle to about 1 cm below the mark |
| 7 | Dropper adds the last drops one at a time until the **bottom of the meniscus sits on the mark** |
| 8 | Stopper in, flask **inverted** and righted 10 times (count pill 1 … 10); particles (dots) visibly spread from a dense lower layer to even |

Other states:

- `warm: 0/1`: heat shimmer and an orange "warm" glow on the beaker/flask; when switched back to 0 the glow fades ("cooled").
  Accuracy: a warm solution takes up more room, so filling it to the mark while warm leaves it below the mark once cool.
- `level`: flask liquid level in cm³ relative to the mark (0 = on the mark; e.g. `+2` = 2 cm³ above, `-10` = a centimetre
  below the line), animating; the neck is thin so 2 cm³ above is clearly visible. `tagFault` string (e.g. `'above the mark'`).
- `meniscus: 1`: a magnifier inset on the flask neck: concave meniscus with its **lowest point** marked, the etched ring, and an
  **eye** symbol with a sight line. `eye`: `-1` below · `0` level · `+1` above (sight line tilts, a small ✓ only at 0).
- `creep: 0/1` (with `solid: 'naoh'`, pellets in the open boat on the balance): the pellets get a wet sheen and the LCD reading
  drifts **upwards** slowly from `mass` by plan string `creepTo` (e.g. `'4.00 g'` → `'4.06 g'`), with small "H₂O" and "CO₂"
  arrows from the air into the pellets. This shows why pellets are not a primary standard. (The drift is illustrative; the tag
  "illustration" shows while `creep` is on.)
- `residue: 0/1`: a few grains left in the boat (unrinsed boat fault).
- `readout: 1`: one pill under the flask from plan strings `readoutN`, `readoutC` (e.g. `'n = 0.0500 mol'`, `'C = 0.200 mol dm⁻³'`);
  the plan owns every number.
- `focus`: dashed pulsing ring on `'balance' | 'beaker' | 'funnel' | 'mark' | 'meniscus' | 'boat' | 'flask' | 'dropper'` or `null`.

## Must show: scene `dilute`

Two flasks side by side: left a **stock** flask (liquid tinted, particle dots dense), right an empty **250 cm³ volumetric flask**.

- `stage`: 0 both shown · 1 a **bulb pipette** (25.0 cm³, one ring on the stem) draws stock and delivers it into the right
  flask (the delivered liquid carries a counted number of dots, e.g. 40) · 2 water added to the mark and inverted: the same dots
  spread through the whole flask, so they look ten times sparser · 3 a 1 cm³ cube "window" shown on each flask, counting the
  dots inside (plan strings `perLeft`, `perRight`, e.g. `'10 per cm³'`, `'1 per cm³'`).
- `total: 1`: pill "total particles" with a plan string under each (e.g. `'40'` and `'40'`), so the student sees the total
  is unchanged.
- Labels from plan strings: `labelL`, `labelR` (e.g. `'0.400 mol dm⁻³'`, `'0.0400 mol dm⁻³'`), `vol` (`'25.0 cm³ → 250 cm³'`).
- Dot counts must really be in the ratio the plan states (density right = density left × 25.0/250): pre-compute positions in
  `create` with a seeded generator; counted dots in the 1 cm³ windows must match the strings.
- `focus`: `'pipette' | 'stock' | 'flask' | 'windows'` or `null`.

## States it needs (lesson-02)

| State | Meaning |
|---|---|
| `scene` | `'mole'` · `'volumetric'` · `'dilute'` (lesson-04 adds `'ratio'`, lesson-05 `'scaleup'`) |
| `solid` | `'na2co3'` · `'naoh'` |
| `labels` | 0/1 apparatus labels |
| `eggs`, `heap`, `lcd`, `zoomIn`, `zoomLabel`, `tagL`, `tagR` | scene `mole` (above) |
| `step` | 0–8, scene `volumetric` |
| `mass` | LCD target string, e.g. `'5.30 g'` |
| `rinse`, `residue` | 0/1 |
| `warm` | 0/1 |
| `level`, `tagFault` | cm³ from the mark; fault tag string |
| `meniscus`, `eye` | 0/1 inset; −1 / 0 / +1 |
| `creep`, `creepTo` | 0/1; drifted LCD string |
| `readout`, `readoutN`, `readoutC` | 0/1; plan strings |
| `stage`, `total`, `perLeft`, `perRight`, `labelL`, `labelR`, `vol` | scene `dilute` |
| `focus` | dashed pulsing ring (names above) |

## Close-ups (camera `focus` regions)

`mole`: `crate` · `balance` · `bubble`.
`volumetric`: `balance` (LCD readable) · `beaker` · `funnel` · `neck` (flask neck with the mark and liquid level, room for
±3 cm³) · `meniscus` (the inset) · `flask` (whole flask, for the inverting) · `boat`.
`dilute`: `pipette` · `stock` · `flask` · `windows` (both 1 cm³ windows and their counts).

## Accuracy

- One mole = 6.02 × 10²³ particles; a Nigerian crate holds 30 eggs. The particle bubble is not to scale (tag).
- Volumetric flask: one mark only, on a thin neck; the solution is **made up to** 250 cm³ (solid dissolved first, then water to
  the mark), not dissolved in 250 cm³ of water. Read the **bottom** of the meniscus (colourless solutions) at **eye level**.
- Sequence exactly as 02-lesson.md L02 method cards and 03 b5: tare → weigh to 0.01 g → dissolve in a little distilled water →
  transfer through a funnel → rinse boat, beaker, rod, funnel into the flask → cool → fill to 1 cm below → dropper to the mark →
  stopper, invert about ten times. Water added after the mark is never "topped up" after inverting.
- Solutions of Na₂CO₃ and NaOH are **colourless**: show mixing with dots spreading, not with a colour.
- Anhydrous Na₂CO₃ (soda ash) kept dry in a stoppered bottle is the primary standard; NaOH pellets absorb water vapour and
  carbon dioxide from the air, so their mass on the balance rises (the drift amount is illustrative).
- Faults: above the mark → too dilute; boat not rinsed → fewer moles → too dilute; filled while warm → below the mark when cool.
- Dilution: moles unchanged, volume ×10, particles per cm³ ÷ 10 (25.0 cm³ → 250 cm³).

## Look like

Same look as `kits/video/microscope` and `membrane-transport` (dark card, soft walls, palette). Glassware drawn as clear glass
with highlights; liquids colourless with a faint tint only so the level is readable. Plan role colours when defined:
`m` orange (balance LCD, mass tags), `n` gold (mole tags, particle-count pills), `V` sky (volumes, the mark), `C` green
(concentration pills), `ρ` pink, `M` purple. Labels ≤ 18 characters, ≥ 12 units, never on top of the moving liquid, dropper or
pipette. On a 270 px phone panel keep the volumetric flask tall and the neck wide enough that 2 cm³ above the mark is visible
without a close-up.
