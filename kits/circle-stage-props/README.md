# `circle-stage-props` (`window.CircleStageProps`)

Reusable 3D `StoryStage` props and cast kit for the SS2 Circle Theorems unit (*The Oke-Ado Circular Stage Blueprint*, Ibadan).
Classic script (no ES modules, 100% offline), uses `window.THREE` and `window.StoryStage`.

## Sets
- **Set 1 — Oke-Ado Youth Centre Circular Concrete Stage Courtyard (`dressCourtyard`):**
  - `stageApron`: circular concrete apron ring ($r = 10\text{ m}$ architectural scale, $R = 3.05$ world units), bevelled curb lip, radial/concentric expansion-joint CanvasTexture, back amphitheatre bench.
  - `centrePeg`: turned brass surveyor monument `O` with engraved crosshair and toggleable fresh mortar cap (`setBuried(true/false)`).
  - `timberBaffle`: laminated hardwood acoustic baffle chord `AB` with steel end cleats and toggleable chalk perpendicular `OM` + $90^\circ$ corner (`setShowPerp`).
  - `canopyPoles`: four galvanized canopy anchor poles `P, Q, R, S` on bolted baseplates, front speaker stanchions `A, B` ($108^\circ$ arc), and toggleable cyclic floor tape (`setShowCyclic`, `setShowSpeakers`).
  - `floodlightTower`: lattice steel floodlight mast `K` outside the rim + toggleable armoured tangent ducts `KM, KN` (`tangentDucts`).
  - `safetyRail`: hazard-striped tangent safety rail `TMU` + toggleable tie-chord `MP` (`setShowTieChord`).
  - `conduitLines`: painted floor conduit lines `AB, CD`, cast-iron junction box `X`, manhole `D`, and toggleable external power box `P` + secant/tangent ducts (`setShowExternal`).
  - `draftingEasel`: wooden A-frame site easel with live lesson-specific Prussian blueprint sheet (`setBlueprint(1..7)`).
- **Set 2 — School Geometry & Technical Drawing Studio (`dressStudio`):**
  - `draftingTable`: tilted steel/wood architectural drafting table with parallel-motion straightedge, architect desk lamp, and live lesson blueprint sheet.
  - `pinboard`: framed cork pinboard with 4 pinned mini blueprints.
  - `drawingTools`: extruded translucent 30°–60°–90° set-square with cutout hole, 180° protractor, and brass/steel compass.
  - `chalkboard`: dark-slate wooden-framed school chalkboard with chalk tray, duster, and dynamic `setBoard(lines)`.

## Cast (`cast(api, opts)`)
- `musa` — Uncle Musa (site foreman: yellow hard hat, reflective vest stripes, rolled blueprint)
- `bola` — Bola (SS2 apprentice: sky workshop shirt, wooden clipboard)
- `kemi` — Kemi (SS2 technical-drawing student: green school uniform + white collar, translucent set-square)
- `olatunji` — Engr. Olatunji (site surveyor / teacher: olive field jacket, surveyor cap, measuring tape reel)

## Usage in `story.js`
```js
if (window.CircleStageProps) {
  var courtyard = CircleStageProps.dressCourtyard(api, { lesson: 1, beat: 0 });
  var studio    = CircleStageProps.dressStudio(api, { lesson: 1, beat: 0 });
  var cast      = CircleStageProps.cast(api, { start: "courtyard" });
  // Inside a beat:
  cast.setBeat(1, 3);
  cast.toStudio("kemi");
  api.shot(cast.shots.studio[0], cast.shots.studio[1], true);
}
```

## Named `shots` & `spots`
- **Courtyard shots:** `courtyard`, `courtyardWide`, `peg`, `baffle`, `canopy`, `tower`, `rail`, `conduits`, `easel`
- **Studio shots:** `studio`, `studioWide`, `table`, `board`, `pinboard`, `tools`
- **Courtyard spots:** `musa`, `bola`, `kemi`, `olatunji`, `peg`, `baffle`, `tower`, `rail`, `easel`, `rimBack`, `powerBox`
- **Studio spots:** `musa`, `bola`, `kemi`, `olatunji`, `board`, `table`
