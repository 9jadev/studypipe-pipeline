# `soap-works-props` (`window.SoapWorksProps`)

Story-world props for every `story.js` in the Acid–Base Titration unit (`ss2-chem-acid-base-titration`,
*The Jerrycan at Mama Sade's Soap Works*, Bodija, Ibadan). It turns the two `StoryStage` sets into:

- **Set 1:** Mama Sade's soap yard: a concrete work slab under a zinc lean-to, the soap table, the coal pot, the caustic soda sack, the low bench with the three unlabelled containers, and **Mama Kemi's stall** next door.
- **Set 2:** the **school chemistry laboratory**: bench, stools, chalkboard, indicator chart, and a titration set on the bench.

You can reuse it for any soap-making, market-stall, home chemical safety or school chemistry-lab story.

This is a classic script: it runs offline and uses three.js only (`window.THREE`). `window.StoryStage` is optional; `cast()` uses it to build Tobi, Uche and Mr Ayo.
Load it **after** `three.min.js` / `scene-kit.js` and **before** `story-scene.js` / `story.js`. Copy
`kits/soap-works-props/soap-works-props.js` to `html/assets/js/soap-works-props.js`.

**Scale:** 1 unit = 1 m, the StoryStage scale. Every prop stands on y = 0 at its own origin with its front facing +z.
Set 1 is built in the market group at world x = 0. Set 2 is built in the lab group at world x = 40, with the bench top at lab-local y = 0.99.

## Quick use in `story.js`
```js
var yard = null, lab = null, cast = null;
StoryStage.wire("story-stage", "story", beats, {
  names: { sade: "Mama Sade", ngozi: "Mama Sade", kemi: "Mama Kemi", cust2: "Mama Kemi", tobi: "Tobi", uche: "Uche", ayo: "Mr Ayo", amaka: "Mr Ayo" },
  setup: function (api) {
    if (window.SoapWorksProps) {                       // never throw: the stock sets stay if the kit is missing
      yard = SoapWorksProps.dressYard(api, {});        // replaces mSign with "MAMA SADE · BODIJA SOAP WORKS"
      lab = SoapWorksProps.dressLab(api, {});          // replaces lSign with "SCHOOL CHEMISTRY LABORATORY"
      cast = SoapWorksProps.cast(api, yard, lab, {});  // sade, kemi, tobi, uche, ayo placed at their spots
    }
  },
  onTick: function (api, dt, t) { if (yard) yard.update(dt, t); if (lab) lab.update(dt, t); }
});
// beat examples (use the kit's shots, not the rough coordinates in 02-lesson.md):
//   run: function (api) { api.shot.apply(null, yard.shots.yard); api.people.sade.set("talk"); }
//   run: function (api) { api.shot.apply(null, yard.shots.bottles); api.people.tobi.set("point"); api.highlight("bottles"); }
//   run: function (api) { yard.pour(true); api.people.sade.set("work"); }                 // L02 b1: pellets into the jerrycan
//   run: function (api) { yard.liftSack(api.people.sade); }                                // L05 b1: lifts the sack stamped PURE
//   run: function (api) { cast.toYard("ayo", "ayo"); }                                     // L01 b4 if Mr Ayo must appear in Set 1
//   run: function (api) { api.shot.apply(null, lab.shots.balance); lab.showBoat(true); lab.setBalance("4.00 g"); }
//   run: function (api) { api.shot.apply(null, lab.shots.burette); lab.setFlask("#f2d22e", "#f08a24"); lab.runTitre(20.00); }
//   run: function (api) { api.shot.apply(null, lab.shots.board); lab.setBoard(["HCl + NaOH → NaCl + H₂O", "1 : 1"]); }
//   run: function (api) { cast.toLab("kemi"); }                                           // L05 b5: Mama Kemi walks into the lab
```

### Cast (`cast(api, yard, lab, opts)`)
| key | who | how |
|---|---|---|
| `sade` | Mama Sade | the stock `ngozi` (ankara wrapper + gele), placed behind the soap table |
| `kemi` | Mama Kemi | the stock `cust2`, restyled with an orange and blue ankara (`opts.kemiC1/C2/C3`), placed behind her stall; `faceTarget` is cleared so she faces forward |
| `tobi` | Tobi (SS2) | new `StoryStage.person({ outfit: green school uniform, wrapper, hair: "bun" })` plus a white collar |
| `uche` | Uche | new `person({ outfit: white shirt, pants: khaki, hair: "short" })` |
| `ayo` | Mr Ayo | new `person({ coat, goggles, hair: "short" })`, starts at the lab bench |
| `cust1`, `amaka` | — | `visible = false` |

`sade` and `kemi` are stored on `api.people` as **non-enumerable** aliases. `say("sade", …)`, `rect("kemi")` and
`highlight("sade")` all work, but StoryStage's frame loop still updates each person **once**. A plain
`api.people.sade = api.people.ngozi` would run her animation twice per frame, so she would walk and talk at double speed.
`opts.start` (`"yard"` | `"lab"`) sets where Tobi and Uche start; the default is the yard.
`cast.move(name, "yard" | "lab", spotKey)`, `cast.toLab(name)` and `cast.toYard(name)` re-parent a cast member into a set and place them at the spot with that name.

### `dressYard(api, opts)` → Set 1 (market group, world origin)
It hides the stock stalls, jars, bottles and buildings, plus the grey world road. `keepMarketProps` and `hideStockRoad: false` keep them.
Options: `soap` `"soft"` (default) | `"firm"`, `stamp` (sack stamp text, default `"PURE"`), `litres` (25), `level` (jerrycan fill 0–1, default 0.72),
`sign: false`, `signText`, `quality`.

| prop key (`api.props`) | what |
|---|---|
| `jerrycan`, `cap` | 25 L white translucent HDPE jerrycan on the low bench. Its liquid level shows through the wall. Knurled blue screw cap. |
| `bottles` | the three unlabelled containers (jerrycan, Mama Kemi's glass bottle, PET water bottle). Use this for `rect` / `highlight`. |
| `kemiBottle`, `water`, `form` | the single bottles and the low bench |
| `sack`, `stamp`, `pellets` | woven sack printed *CAUSTIC SODA · SODIUM HYDROXIDE · PELLETS · NET WT 25 kg*, with a red **PURE** rubber stamp, a corrosive pictogram, pellets heaped in the open mouth and a scoop |
| `soap`, `moulds`, `soapTable`, `blackSoap` | tray of six soft, slumped, greasy bars; two wooden moulds of set soap scored into bars; black soap in a calabash |
| `stove`, `pot`, `paddle` | cast-iron coal pot with glowing coals (flicker), aluminium soap pot with soap mix and steam, stirring paddle |
| `stall`, `kemiBottles`, `ogi`, `umbrella` | Mama Kemi's stall: ankara skirt, eight-panel market umbrella, six unlabelled bottles of the clear sour liquid, enamel bowls of ogi, a basin |
| `shed`, `yard` | the lean-to and the whole set group |

Helpers: `pour(on)` (a pellet stream falls into the jerrycan neck; this also takes the cap off), `capOff(on)`, `setLevel(f)`, `setSoap("soft" | "firm")`,
`liftSack(person)` / `putSack()`, `highlighter(scene)`, `update(dt, t)`.
`spots` ([x, y, z], market-group space): `sade (−0.95, 0.07, −1.2)` on the slab, `kemi (2.95, −1.12)`, `tobi (1.6, 0.85)`, `uche (2.1, 0.7)`, `ayo (−1.85, 1.2)`, `sack`, `pot`. `facing` gives each spot's `rotation.y`.

### `dressLab(api, opts)` → Set 2 (lab group at world x = 40, bench top y = 0.99)
It hides the stock bench, balance, burette, flask, volumetric flask and reagent bottles (`keepLabProps: true` keeps them). The walls, window and the stock floor stay.
Options: `reading` (initial burette reading, cm³), `flaskColour` (`#f2d22e`, methyl orange in alkali), `endColour` (`#f08a24`, the end-point orange),
`balanceText`, `vfill`, `tubes` (five colours), `boardLines`, `sign: false`, `signText`, `quality`.

| prop key | what |
|---|---|
| `bench` | black worktop, wooden cupboards, sink with gooseneck tap, gas tap |
| `titrationSet`, `burette`, `tap`, `flask`, `tile` | retort stand, boss and burette clamp; a 50 cm³ burette (0 at the top, 0.52 m graduated length, numbers every 5 cm³) with a PTFE tap and jet; a 250 cm³ conical flask on a white tile on the stand base |
| `balance` | digital top-pan balance with a live display (`setBalance`) and a square weighing boat holding pellets (`showBoat`) |
| `vflask`, `beaker`, `pipette` | 250 cm³ volumetric flask with an etched mark and stopper, beaker, 25 cm³ bulb pipette with a red rubber filler |
| `tubes`, `tube-1` … `tube-5` | test-tube rack with five tubes; set the liquid colours with `setTubes([...])` |
| `indicator`, `washBottle`, `sample` | two amber dropper bottles, a wash bottle, a small unlabelled 2 L sample jerrycan |
| `board` | chalkboard; rewrite it with `setBoard(lines)` (the first line is the underlined heading) |
| `chart` | the INDICATORS wall chart (litmus red/blue, methyl orange red/yellow, phenolphthalein colourless/pink) |
| `stools` | three lab stools |

Helpers: `runTitre(to, { rate, endColour, onEnd })` opens the tap and the burette level falls at `rate` (2.5 cm³ s⁻¹) to `to`. Each drop flashes the end colour in the flask; in the last 0.35 cm³ the drip slows, the flash lingers longer, and at the end the colour stays.
Other helpers: `setLevel(r)`, `drip(on)`, `setFlask(colour, end)`, `resetTitration(r)`, `reading()` → `{ reading, tap, ended, colour }`,
`setBalance(text)`, `showBoat(on, pellets)`, `setBoard(lines)`, `setTube(i, c)`, `setTubes(arr)`, `fillVflask(f)`.
`spots`: `ayo (−1.15, −1.4)`, `tobi (0.55, −1.3)`, `uche (1.45, −1.15)`, `kemi (2.25, −0.95)`, `sade`, `ayoBoard`, `ayoBalance`.

### Shots (`yard.shots` = `lab.shots` = `SoapWorksProps.shots()`, `[camPos, lookAt]`, world space)
`yard` (= 02 beat 1 shot), `yardWide`, `soap`, `jerrycan`, `bottles`, `sack`, `stove`, `stall` · `lab`, `bench`, `burette`, `board`, `chart`,
`tubes`, `balance`, `vflask`. Both objects carry the same full map, so a beat can cut to either set.

## Builders (each returns a `THREE.Group` with `parts`, `update`, `setState`)
`createJerrycan({ litres, level, cap, body, liquid, opacity })` (with `setLevel`, `capOff`), `createSack({ stamp, height, mound })`,
`createBottle({ kind: "glass" | "pet", liquid, fill, cap })`, `createSoapTable({ soap })`, `createCoalPot()`, `createStall()`, `createUmbrella()`,
`createTable({ w, d, h })`, `createPaddle()`, `createTitrationSet({ reading, flaskColour, endColour })`, `createConical({ color, fill })`,
`createBalance({ text, boat })`, `createVolFlask({ fill })`, `createPipette()`, `createTubeRack({ n, colours })`, `createStool()`,
`createLabBench()`, `createBoard({ lines })`, `createChart()`. Utilities: `makeHighlighter(scene)`, `tagPart`, `bake(group)`,
`triangles(obj)`, `drawCalls(obj)`, `quality(q)`.

## Geometry (no primitive stacks)
- **Jerrycan:** an extruded side profile with a sloping shoulder, and a separate narrower extruded carry handle with a real hand hole (`Shape.holes`). The neck is a threaded lathe and the screw cap is a knurled lathe with a tamper ring. The liquid is an extruded block rebuilt to the fill level; it shows as a darker band through the 42 % opaque HDPE.
- **Sack:** a cylinder deformed analytically into a boxy superellipse cross-section, with a belly bulge, a narrowed mouth and wrinkles. It has a rolled rim (closed `TubeGeometry`), a pellet mound (a square grid mapped onto a disc and then onto the sack section) and 160 instanced pellets. The woven texture carries the print, stamp and pictogram on the front (u = 0.5).
- **Soap:** extruded mould frames with the cavity as a hole. The set soap is a sagging displaced plane scored into bars. The soft bars are bevelled extrusions with vertex slump (lower edges, bulging base), merged into one mesh, with low roughness for the greasy look. Black soap lumps are noise-displaced icosahedra in a lathe calabash.
- **Coal pot:** one lathe profile (flared foot, vented waist with painted vent holes, bowl, lip and inner bowl), extruded pot rests, instanced dark and emissive coals, an aluminium lathe pot with lug handles, soap mix, sprite steam, and an extruded paddle with a soap smear.
- **Stall:** plank table, a folded (displaced) ankara skirt, an eight-panel lathe umbrella with tube ribs, lathe bottles, enamel bowls (with a texture showing a blue rim and a floral band) and ogi surfaces.
- **Lab:** extruded worktop; a cabinet-door texture; lathe glassware (Erlenmeyer, volumetric, beaker, test tubes, bulb pipette, dropper bottles); an extruded rack top with holes; extruded clamp jaws and balance body; a canvas graduation sleeve on the burette; canvas chalkboard, chart and periodic table.

## Quality (level of detail) and budget
Every builder and both dress functions take `quality: "auto" | "high" | "low"`. The default is `"auto"`: **low** when the shorter side of the viewport is under 600 px or
`navigator.deviceMemory` ≤ 4, otherwise high. Low mode uses fewer lathe, tube, rod, extrude, corrugation and foliage segments, fewer pellets, coals and steam wisps, and no coal-pot point light.
Both modes **merge static meshes per material** (`bake`). Static props use shared, cached materials so they merge. Every prop group (`jerrycan`, `sack`, `burette`, …)
keeps its own bounds, so `rect()` / `highlight()` still work. Animated parts (cap, liquids, tap key, drop, titrant, coals, steam, soap bars, display) stay separate.

| measured in `demo.html` (StoryStage people not included) | high | low (phones) |
|---|---|---|
| jerrycan · sack · coal pot + pot | 2.2k / 6 · 9.0k / 7 · 4.4k / 14 | 1.0k / 6 · 3.1k / 7 · 2.5k / 11 |
| stall · soap table · shed · scenery | 8.6k / 13 · 5.1k / 8 · 1.3k / 8 · 3.6k / 8 | 4.9k / 13 · 2.6k / 8 · 0.7k / 8 · 1.6k / 8 |
| titration set · bench · tube rack · balance | 2.3k / 13 · 0.7k / 6 · 1.9k / 11 · 0.4k / 6 | 1.3k / 13 · 0.3k / 6 · 1.1k / 11 · 0.2k / 6 |
| **Set 1 (`dressYard`)** | **36.2k triangles / 73 draw calls** | **17.6k / 70** |
| **Set 2 (`dressLab`)** | **14.4k / 75** | **8.0k / 75** |

Both sets are well under the plan's ~80k triangles per set. Only objects inside the camera frustum are drawn.
Textures are small canvases (≤ 1024 × 640), created once and shared. The file is about 100 kB unminified.

## Demo
`demo.html` runs the real StoryStage with both sets and the full cast. Drag on the canvas to orbit around the current shot.
Shot buttons: Yard, Wide, Soap table, Jerrycan, Three bottles, Sack, Coal pot, Kemi's stall · Lab, Bench, Burette, Board, Chart, Tubes, Balance, Vol. flask.
Helper buttons: Pour pellets, Cap off, Soap firm, Sade lifts sack, Titrate to 20.00 (yellow → orange end-point), Reset burette, Indicator tubes,
Balance 4.00 g, Board: equation, Kemi to lab, Ayo to yard, Tobi + Uche to lab, Say (Sade), Highlight jerrycan, Detail high ↔ low (reloads with `?q=`).
The readout shows the burette reading, tap, flask colour, renderer calls and triangles, and the per-set budget.
`node scripts/qa.mjs kits/soap-works-props/demo.html` → PASS (0 console errors, 0 network requests); screenshots were reviewed at 360 × 740.
