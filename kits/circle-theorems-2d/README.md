# `circle-theorems-2d` (v1)

Parametric, 100% offline **2D Paper.js** (`window.paper` via `kits/_vendor/paper-core.min.js`) circle-geometry engine built under `CLAUDE.md` Rule 5b.

## Key Engineering Features
- **Classic script** exposing `window.CircleTheorems2D` (no ES modules, no `fetch()`, no CDN).
- **Isolated `new paper.PaperScope()`** per instance — mount `#bench-canvas` and `#zoom-canvas` simultaneously on the same lesson page with zero collision.
- **Coordinate-driven `derive()`** — every angle and length is computed live from draggable point coordinates (never hardcoded text), with exact preset snapping for all Oke-Ado Circular Stage Blueprint values.
- **Theme-token aware** — reads `--ink-950`, `--fg`, `--muted`, `--amber`, `--teal`, `--crimson`, `--sky`, `--violet`, `--ok`, `--font-mono`, `--font-body` via `getComputedStyle(document.documentElement)` at draw time.
- **Phone-first touch UX** — `touch-action: none`, `>= 26 px` pointer hit radius, crisp non-overlapping labels at 360 px width.
- **StudyNarrator ready** — `highlight(partId)` and `rect(partId)` returning viewport `DOMRect`.

## 14 Modes (`opts.mode`)
- **Benches (7):** `parts-chords` (L01) · `angle-centre` (L02) · `cyclic-quad` (L03) · `tangent-kite` (L04) · `alt-segment` (L05) · `intersecting-chords` (L06) · `solver` (L07).
- **Proof Zooms (7):** `chord-proof` (L01) · `theorem1-proof` (L02) · `cyclic-proof` (L03) · `tangent-proof` (L04) · `alt-proof` (L05) · `chords-proof` (L06) · `auxiliary-clinic` (L07).

## API
```js
var k = window.CircleTheorems2D.create({
  canvas: document.getElementById("bench-canvas"), // or container element
  mode: "angle-centre",
  preset: "oke-ado",
  r_m: 10,
  onChange: function (reading) {}
});
k.setMode(mode, opts);
k.setState(patch);
k.action(name, payload);
k.reading();
k.highlight(partId);
k.rect(partId);
k.resize();
k.destroy();
```

## Verification
```bash
node scripts/qa.mjs kits/circle-theorems-2d/demo.html
```
