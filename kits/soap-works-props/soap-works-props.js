/* =========================================================
   StudyPipe · SoapWorksProps v1 — story-world props for the Acid–Base Titration unit
   ("The Jerrycan at Mama Sade's Soap Works", Bodija, Ibadan).
   Classic script (no modules), 100% offline, uses window.THREE only
   (window.StoryStage is optional: used by cast() to make Tobi, Uche and Mr Ayo).

   Scale: 1 unit = 1 metre, y up (the StoryStage scale: people ≈ 1.8 m tall, lab bench top
   y = 0.99 in lab-local space). Every prop stands on y = 0 at its own origin; fronts face +z.

   SoapWorksProps.
     createJerrycan(o)      white translucent HDPE jerrycan: extruded side profile with a moulded
                            carry-handle (real hand hole), lathe neck + knurled screw cap, liquid level
     createSack(o)          woven polypropylene sack (analytically deformed), printed "CAUSTIC SODA",
                            red "PURE" stamp, corrosive pictogram, open mouth heaped with NaOH pellets
     createBottle(o)        unlabelled reused glass bottle ("glass") or ribbed PET water bottle ("pet")
     createSoapTable(o)     trestle table: wooden soap moulds, tray of soft greasy bars, black soap
     createCoalPot(o)       cast-iron charcoal stove (coal pot) with glowing coals + soap pot + paddle
     createStall(o)         Mama Kemi's stall: plank table, ankara cloth, market umbrella,
                            unlabelled bottles, enamel bowls of ogi, basin
     createTitrationSet(o)  retort stand + clamp + graduated burette (0–50) + PTFE tap + conical
                            flask on a white tile; setLevel/drip/setFlask/runTitre
     createBalance, createVolFlask, createPipette, createTubeRack, createStool, createBoard, createChart
     dressYard(api, opts)   StoryStage Set 1 -> Mama Sade's soap yard + Mama Kemi's stall
     dressLab(api, opts)    StoryStage Set 2 -> school chemistry laboratory
     cast(api, yard, lab)   maps the cast: sade, kemi, tobi, uche, ayo (no double updates)
     makeHighlighter(scene), triangles(obj), drawCalls(obj), quality(q)
   Every builder returns a THREE.Group g with g.parts, g.update(dt, t), g.setState(o).
   ========================================================= */
(function (global) {
  "use strict";
  var THREE = global.THREE;
  if (!THREE) return;
  var TAU = Math.PI * 2, V3 = THREE.Vector3;

  /* ================================================================ quality */
  var QL = false, QD = 0;
  function autoLow() {
    var w = global.innerWidth || 1024, h = global.innerHeight || 768, mem = global.navigator && global.navigator.deviceMemory;
    return Math.min(w, h) < 600 || (mem != null && mem <= 4);
  }
  function resolveQ(q) { if (q === "low") return true; if (q === "high") return false; if (q == null && QD > 0) return QL; return autoLow(); }
  function withQ(q, fn) { var prev = QL; QL = resolveQ(q); QD++; try { return fn(); } finally { QD--; QL = prev; } }
  function S(high, low) { return QL ? low : high; }

  /* ================================================================ helpers */
  function rng(seed) { var s = (seed || 1) >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function srgb(t) {
    if ("colorSpace" in t && THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    else if ("encoding" in t && THREE.sRGBEncoding) t.encoding = THREE.sRGBEncoding;
    return t;
  }
  function canvasTex(w, h, draw, opts) {
    opts = opts || {};
    var c = document.createElement("canvas"); c.width = w; c.height = h;
    draw(c.getContext("2d"), w, h);
    var t = new THREE.CanvasTexture(c);
    if (opts.color !== false) srgb(t);
    t.anisotropy = 4;
    if (opts.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(opts.repeat[0], opts.repeat[1]); }
    t.userData = { canvas: c, draw: draw };
    return t;
  }
  function redraw(t, draw) { var c = t.userData.canvas, g = c.getContext("2d"); g.clearRect(0, 0, c.width, c.height); draw(g, c.width, c.height); t.needsUpdate = true; }
  function std(color, rough, metal, extra) {
    var o = { color: color, roughness: rough == null ? 0.6 : rough, metalness: metal || 0 };
    if (extra) for (var k in extra) o[k] = extra[k];
    return new THREE.MeshStandardMaterial(o);
  }
  function tex(map, rough, extra) { var o = { map: map, roughness: rough == null ? 0.7 : rough }; if (extra) for (var k in extra) o[k] = extra[k]; return new THREE.MeshStandardMaterial(o); }
  function glassMat(tint, op) {
    return new THREE.MeshPhysicalMaterial({ color: tint || 0xffffff, roughness: 0.06, metalness: 0, transparent: true, opacity: op || 0.3, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide });
  }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function damp(a, b, k, dt) { return a + (b - a) * (1 - Math.exp(-k * dt)); }
  function v3(a) { return Array.isArray(a) ? new V3(a[0], a[1], a[2]) : a; }
  function sgnpow(x, p) { return (x < 0 ? -1 : 1) * Math.pow(Math.abs(x), p); }

  function tagPart(obj, key) {
    if (!obj) return obj;
    obj.userData.partId = key;
    obj.traverse(function (c) { if (!c.userData.partId) c.userData.partId = key; });
    return obj;
  }
  function attachCompat(g, parts, updateFn, setStateFn) {
    g.userData.parts = parts; g.userData.update = updateFn; g.userData.setState = setStateFn || function () {};
    g.group = g; g.parts = parts; g.tick = updateFn; g.update = updateFn; g.setState = g.userData.setState;
    return g;
  }
  function makeHighlighter(scene) {
    var saved = [];
    function clear() { for (var i = 0; i < saved.length; i++) saved[i].mesh.material = saved[i].orig; saved.length = 0; }
    function highlight(partName, colorHex) {
      clear();
      if (!partName || !scene) return;
      var col = new THREE.Color(colorHex != null ? colorHex : 0xffd166);
      scene.traverse(function (o) {
        if (!o.isMesh || !o.material || o.userData.partId !== partName) return;
        var m = Array.isArray(o.material) ? o.material[0] : o.material;
        if (!m || !m.emissive) return;
        var c = m.clone(); c.emissive = col.clone(); c.emissiveIntensity = 0.65;
        saved.push({ mesh: o, orig: o.material }); o.material = c;
      });
    }
    return { highlight: highlight, clear: clear };
  }

  /* ---------- geometry ---------- */
  function gLathe(profile, segs, phi0, phiLen) {
    segs = segs || 24; if (QL) segs = Math.max(6, Math.round(segs * 0.55));
    var pts = profile.map(function (p) { return new THREE.Vector2(Math.max(0.0004, p[0]), p[1]); });
    return new THREE.LatheGeometry(pts, segs, phi0 == null ? Math.PI : phi0, phiLen || TAU);
  }
  function gTube(pts, r, segs, rad, closed) {
    var curve = new THREE.CatmullRomCurve3(pts.map(v3), !!closed);
    segs = segs || 24; rad = rad || 8;
    if (QL) { segs = Math.max(4, Math.round(segs * 0.5)); rad = Math.max(4, Math.round(rad * 0.67)); }
    return new THREE.TubeGeometry(curve, segs, r, rad, !!closed);
  }
  var _up = new V3(0, 1, 0);
  function gRod(a, b, r, seg, r2) {
    a = v3(a); b = v3(b);
    var d = new V3().subVectors(b, a), len = d.length();
    seg = seg || 10; if (QL) seg = Math.max(5, Math.round(seg * 0.6));
    var g = new THREE.CylinderGeometry(r2 == null ? r : r2, r, len, seg, 1, false);
    var q = new THREE.Quaternion().setFromUnitVectors(_up, d.clone().normalize());
    g.applyMatrix4(new THREE.Matrix4().compose(a.clone().addScaledVector(d, 0.5), q, new V3(1, 1, 1)));
    return g;
  }
  function Extrude(shape, o) {
    var q = {}; for (var k in o) q[k] = o[k];
    q.curveSegments = QL ? Math.max(3, Math.round((o.curveSegments || 10) * 0.45)) : (o.curveSegments || 10);
    if (q.bevelEnabled !== false && q.bevelSegments == null) q.bevelSegments = QL ? 1 : 2;
    return new THREE.ExtrudeGeometry(shape, q);
  }
  function rrect(target, w, h, r, cx, cy) {
    cx = cx || 0; cy = cy || 0; var x = cx - w / 2, y = cy - h / 2;
    target.moveTo(x + r, y); target.lineTo(x + w - r, y); target.quadraticCurveTo(x + w, y, x + w, y + r);
    target.lineTo(x + w, y + h - r); target.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    target.lineTo(x + r, y + h); target.quadraticCurveTo(x, y + h, x, y + h - r);
    target.lineTo(x, y + r); target.quadraticCurveTo(x, y, x + r, y);
    return target;
  }
  function rrShape(w, h, r, cx, cy) { return rrect(new THREE.Shape(), w, h, r, cx, cy); }
  function rrPath(w, h, r, cx, cy) { return rrect(new THREE.Path(), w, h, r, cx, cy); }
  function circlePath(cx, cy, r) { var p = new THREE.Path(); p.absarc(cx, cy, r, 0, TAU, true); return p; }
  /* a plank: rounded-edge box (extruded), length along x, centred, bottom at y = 0 */
  function gPlank(len, w, t, r) {
    var g = Extrude(rrShape(w, t, Math.min(r || 0.004, t / 3), 0, t / 2), { depth: len, bevelEnabled: false, curveSegments: 4 });
    g.translate(0, 0, -len / 2); g.rotateY(Math.PI / 2);
    return g;
  }
  function M(geo, mat, parent, x, y, z, rx, ry, rz) {
    var m = new THREE.Mesh(geo, mat);
    m.position.set(x || 0, y || 0, z || 0);
    if (rx || ry || rz) m.rotation.set(rx || 0, ry || 0, rz || 0);
    if (parent) parent.add(m);
    return m;
  }

  /* ---------- merge static meshes (fewer draw calls) ---------- */
  function mergeGeos(list) {
    var parts = [], total = 0;
    list.forEach(function (g) { var ng = g.index ? g.toNonIndexed() : g; if (!ng.attributes.normal) ng.computeVertexNormals(); parts.push(ng); total += ng.attributes.position.count; });
    var pos = new Float32Array(total * 3), nor = new Float32Array(total * 3), uv = new Float32Array(total * 2), o = 0;
    parts.forEach(function (g) {
      var n = g.attributes.position.count;
      pos.set(g.attributes.position.array.subarray(0, n * 3), o * 3);
      nor.set(g.attributes.normal.array.subarray(0, n * 3), o * 3);
      if (g.attributes.uv) uv.set(g.attributes.uv.array.subarray(0, n * 2), o * 2);
      o += n;
    });
    var out = new THREE.BufferGeometry();
    out.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    out.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
    out.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    out.computeBoundingSphere();
    return out;
  }
  /* bake(root): every plain, static, childless mesh under root (not flagged userData.dyn) is merged
     into one mesh per material + renderOrder. Animated meshes keep their own objects. */
  function bake(root) {
    root.updateMatrixWorld(true);
    var inv = root.matrixWorld.clone().invert(), groups = {}, keys = [], victims = [], rel = new THREE.Matrix4();
    function visit(obj) {
      if (obj.userData.dyn || obj.userData.noBake) return;
      if (obj.isMesh && !obj.isInstancedMesh && !Array.isArray(obj.material) && obj.visible && obj.children.length === 0 && !obj.geometry.attributes.color) {
        var key = obj.material.uuid + "|" + obj.renderOrder;
        if (!groups[key]) { groups[key] = { mat: obj.material, ro: obj.renderOrder, part: obj.userData.partId, geos: [] }; keys.push(key); }
        var g = obj.geometry.clone(); g.applyMatrix4(rel.multiplyMatrices(inv, obj.matrixWorld));
        groups[key].geos.push(g); victims.push(obj);
        return;
      }
      obj.children.slice().forEach(visit);
    }
    root.children.slice().forEach(visit);
    if (victims.length < 2) return root;
    victims.forEach(function (v) { if (v.parent) v.parent.remove(v); });
    keys.forEach(function (k) {
      var gr = groups[k], m = new THREE.Mesh(mergeGeos(gr.geos), gr.mat);
      m.renderOrder = gr.ro; m.userData.partId = root.userData.partId || gr.part; root.add(m);
    });
    return root;
  }

  var MATS = {};
  function cmat(key, make) { return MATS[key] || (MATS[key] = make()); }
  /* shared (cached) materials for static props: identical arguments -> one material, so bake() can merge them */
  function mkey(args) {
    return Array.prototype.map.call(args, function (a) {
      if (a && typeof a === "object") { if (a.uuid) return a.uuid; return Object.keys(a).map(function (k) { var v = a[k]; return k + "=" + (v && v.uuid ? v.uuid : v && v.isColor ? v.getHexString() : v); }).join(","); }
      return String(a);
    }).join("|");
  }
  function sstd() { var a = arguments; return cmat("s|" + mkey(a), function () { return std.apply(null, a); }); }
  function stex() { var a = arguments; return cmat("t|" + mkey(a), function () { return tex.apply(null, a); }); }
  function sglass() { var a = arguments; return cmat("g|" + mkey(a), function () { return glassMat.apply(null, a); }); }
  /* ================================================================ textures (shared, created once) */
  var TEX = {};
  function once(key, make) { return TEX[key] || (TEX[key] = make()); }
  function speckle(g, w, h, cols, n, seed, size, alpha) {
    var r = rng(seed);
    for (var i = 0; i < n; i++) {
      g.fillStyle = cols[Math.floor(r() * cols.length)]; g.globalAlpha = (alpha || 0.25) + r() * 0.5;
      var s = (size || 2) * (0.35 + r());
      g.beginPath(); g.arc(r() * w, r() * h, s, 0, TAU); g.fill();
    }
    g.globalAlpha = 1;
  }
  function grain(g, w, h, dark, n, seed) {
    var r = rng(seed); g.strokeStyle = dark;
    for (var i = 0; i < n; i++) {
      g.globalAlpha = 0.12 + r() * 0.3; g.lineWidth = 0.6 + r() * 1.6;
      var y = r() * h, a = r() * 6, f = 0.01 + r() * 0.03;
      g.beginPath(); for (var x = 0; x <= w; x += 8) g.lineTo(x, y + Math.sin(x * f + a) * (2 + r() * 2)); g.stroke();
    }
    g.globalAlpha = 1;
  }
  function texEarth() {
    return once("earth", function () {
      return canvasTex(512, 512, function (g, w, h) {
        g.fillStyle = "#a9673d"; g.fillRect(0, 0, w, h);
        var r = rng(3);
        for (var i = 0; i < 26; i++) { var gx = r() * w, gy = r() * h, gr = g.createRadialGradient(gx, gy, 2, gx, gy, 40 + r() * 90); gr.addColorStop(0, "rgba(120,62,30,0.35)"); gr.addColorStop(1, "rgba(120,62,30,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
        speckle(g, w, h, ["#7d4426", "#c98552", "#5f331c", "#d7a273", "#8c8172"], 2600, 5, 1.6, 0.2);
        speckle(g, w, h, ["#e3cfb2", "#6b6258"], 140, 9, 3.2, 0.3);
      }, { repeat: [7, 4] });
    });
  }
  function texConcrete() {
    return once("conc", function () {
      return canvasTex(512, 256, function (g, w, h) {
        g.fillStyle = "#9b978e"; g.fillRect(0, 0, w, h);
        speckle(g, w, h, ["#7f7b73", "#b3afa6", "#8a7a6a", "#6c675f"], 2200, 21, 1.3, 0.2);
        g.strokeStyle = "rgba(60,55,50,0.45)"; g.lineWidth = 1.2; var r = rng(23);
        for (var i = 0; i < 6; i++) { g.beginPath(); var x = r() * w, y = r() * h; g.moveTo(x, y); for (var k = 0; k < 7; k++) { x += (r() - 0.5) * 50; y += (r() - 0.3) * 30; g.lineTo(x, y); } g.stroke(); }
        g.fillStyle = "rgba(70,50,30,0.12)"; for (i = 0; i < 5; i++) { g.beginPath(); g.ellipse(r() * w, r() * h, 20 + r() * 40, 12 + r() * 20, r() * 3, 0, TAU); g.fill(); }
      }, { repeat: [2, 2] });
    });
  }
  function texWood(seed, base, dark) {
    return once("wood" + seed + base, function () {
      return canvasTex(256, 128, function (g, w, h) { g.fillStyle = base; g.fillRect(0, 0, w, h); grain(g, w, h, dark, 55, seed); speckle(g, w, h, [dark], 50, seed + 1, 1.2, 0.1); }, { repeat: [1, 1] });
    });
  }
  function texZinc() {
    return once("zinc", function () {
      return canvasTex(512, 256, function (g, w, h) {
        g.fillStyle = "#9da3a6"; g.fillRect(0, 0, w, h);
        var r = rng(31);
        for (var i = 0; i < 40; i++) { var x = r() * w, gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(140,70,30,0)"); gr.addColorStop(0.5 + r() * 0.4, "rgba(140,70,30," + (0.25 + r() * 0.4) + ")"); gr.addColorStop(1, "rgba(110,50,20,0.6)"); g.fillStyle = gr; g.fillRect(x, 0, 3 + r() * 14, h); }
        speckle(g, w, h, ["#7c3f1d", "#b9bec0", "#5e605f"], 900, 33, 1.5, 0.2);
      }, { repeat: [3, 1] });
    });
  }
  function texPlaster() {
    return once("plaster", function () {
      return canvasTex(512, 256, function (g, w, h) {
        g.fillStyle = "#dccaa4"; g.fillRect(0, 0, w, h);
        speckle(g, w, h, ["#c7b48c", "#ead9b6", "#b39e77"], 1500, 41, 1.6, 0.15);
        var gr = g.createLinearGradient(0, h * 0.72, 0, h); gr.addColorStop(0, "rgba(150,75,35,0)"); gr.addColorStop(1, "rgba(150,75,35,0.75)"); g.fillStyle = gr; g.fillRect(0, h * 0.7, w, h * 0.3);
        var r = rng(43); g.fillStyle = "rgba(90,80,60,0.18)";
        for (var i = 0; i < 12; i++) { var x = r() * w; g.fillRect(x, 0, 2 + r() * 6, h * (0.2 + r() * 0.5)); }
      }, { repeat: [2, 1] });
    });
  }
  function texBlocks() {
    return once("blocks", function () {
      return canvasTex(256, 256, function (g, w, h) {
        g.fillStyle = "#8d877b"; g.fillRect(0, 0, w, h);
        var bh = h / 8, bw = w / 3;
        for (var row = 0; row < 8; row++) for (var c = -1; c < 4; c++) {
          var x = c * bw + (row % 2) * bw / 2; g.fillStyle = ["#b5ad9d", "#aaa290", "#bdb6a6"][(row + c + 3) % 3]; g.fillRect(x + 2, row * bh + 2, bw - 4, bh - 4);
        }
        speckle(g, w, h, ["#7d776b", "#cfc8b8"], 800, 47, 1, 0.2);
      }, { repeat: [3, 1] });
    });
  }
  /* ankara wax print (Mama Kemi's cloth and the stall skirt) */
  function texAnkara(c1, c2, c3, seed) {
    return once("ank" + c1 + c2 + c3, function () {
      return canvasTex(256, 256, function (g, w, h) {
        g.fillStyle = c1; g.fillRect(0, 0, w, h);
        for (var y = 0; y < 4; y++) for (var x = 0; x < 4; x++) {
          var cx = x * 64 + 32 + (y % 2) * 32, cy = y * 64 + 32;
          g.fillStyle = c2; g.beginPath(); g.moveTo(cx, cy - 28); g.lineTo(cx + 24, cy); g.lineTo(cx, cy + 28); g.lineTo(cx - 24, cy); g.closePath(); g.fill();
          g.fillStyle = c3; g.beginPath(); g.ellipse(cx, cy, 9, 15, 0, 0, TAU); g.fill();
          g.strokeStyle = c3; g.lineWidth = 3;
          for (var k = 0; k < 4; k++) { var a = k * Math.PI / 2 + Math.PI / 4; g.beginPath(); g.ellipse(cx + Math.cos(a) * 34, cy + Math.sin(a) * 34, 5, 11, a, 0, TAU); g.stroke(); }
        }
        speckle(g, w, h, ["rgba(255,255,255,0.4)"], 300, seed || 51, 1, 0.15);
      }, { repeat: [2, 2] });
    });
  }
  function texStripes(cols) {
    return once("str" + cols.join(), function () {
      return canvasTex(256, 32, function (g, w, h) { var n = cols.length; for (var i = 0; i < n; i++) { g.fillStyle = cols[i]; g.fillRect(i * w / n, 0, w / n + 1, h); } });
    });
  }
  /* woven polypropylene sack with the print: CAUSTIC SODA · PURE stamp · corrosive pictogram (front = u 0.5) */
  function texSack(stamp) {
    return once("sack" + stamp, function () {
      return canvasTex(1024, 512, function (g, w, h) {
        g.fillStyle = "#ece8de"; g.fillRect(0, 0, w, h);
        g.globalAlpha = 0.22;
        for (var x = 0; x < w; x += 4) { g.fillStyle = x % 8 ? "#cfc9bb" : "#fffdf6"; g.fillRect(x, 0, 2, h); }
        for (var y = 0; y < h; y += 4) { g.fillStyle = y % 8 ? "#c8c2b2" : "#ffffff"; g.fillRect(0, y, w, 2); }
        g.globalAlpha = 1;
        speckle(g, w, h, ["#b9b2a0", "#8f8a7c"], 500, 61, 1.3, 0.15);
        // seam at the back (u = 0 / 1)
        g.fillStyle = "rgba(150,140,120,0.5)"; g.fillRect(0, 0, 6, h); g.fillRect(w - 6, 0, 6, h);
        var cx = w / 2;
        g.textAlign = "center"; g.textBaseline = "middle";
        g.fillStyle = "#1f4f9c"; g.font = "900 54px Arial Black, Arial, sans-serif"; g.fillText("CAUSTIC SODA", cx, h * 0.27);
        g.fillStyle = "#1f4f9c"; g.font = "700 25px Arial, sans-serif"; g.fillText("SODIUM HYDROXIDE · PELLETS", cx, h * 0.37);
        g.fillRect(cx - 190, h * 0.42, 380, 4);
        g.font = "700 28px Arial, sans-serif"; g.fillText("NET WT 25 kg", cx - 70, h * 0.62);
        // corrosive pictogram (red diamond; test tubes dripping onto a hand and a bar)
        g.save(); g.translate(cx + 120, h * 0.62); g.rotate(Math.PI / 4);
        g.fillStyle = "#fff"; g.fillRect(-36, -36, 72, 72); g.strokeStyle = "#d0202a"; g.lineWidth = 7; g.strokeRect(-36, -36, 72, 72); g.restore();
        g.fillStyle = "#111"; g.fillRect(cx + 98, h * 0.6 - 18, 8, 16); g.fillRect(cx + 132, h * 0.6 - 18, 8, 16);
        g.fillRect(cx + 96, h * 0.62 + 6, 18, 8); g.fillRect(cx + 126, h * 0.62 + 6, 20, 8);
        g.fillStyle = "#111"; g.font = "700 15px Arial, sans-serif"; g.fillText("CORROSIVE", cx + 120, h * 0.75);
        // red rubber stamp, slightly crooked
        if (stamp) {
          g.save(); g.translate(cx - 150, h * 0.70); g.rotate(-0.22);
          g.strokeStyle = "rgba(196,30,40,0.88)"; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 52, 0, TAU); g.stroke();
          g.lineWidth = 2.5; g.beginPath(); g.arc(0, 0, 43, 0, TAU); g.stroke();
          g.fillStyle = "rgba(196,30,40,0.9)"; g.font = "900 34px Arial Black, Arial, sans-serif"; g.fillText(stamp, 0, 2);
          g.restore();
        }
        g.fillStyle = "rgba(255,255,255,0.18)"; for (var i = 0; i < 260; i++) g.fillRect(Math.random() * w, Math.random() * h, 2, 2);
      });
    });
  }
  function texPellets() {
    return once("pellets", function () {
      return canvasTex(128, 128, function (g, w, h) {
        g.fillStyle = "#d9dcdd"; g.fillRect(0, 0, w, h);
        var r = rng(71);
        for (var i = 0; i < 260; i++) { var x = r() * w, y = r() * h, s = 2.5 + r() * 2.5; var gr = g.createRadialGradient(x - 1, y - 1, 0.5, x, y, s); gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.7, "#eef0f0"); gr.addColorStop(1, "rgba(150,155,158,0.9)"); g.fillStyle = gr; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }
      }, { repeat: [3, 3] });
    });
  }
  function texKnurl(col) {
    return once("knurl" + col, function () {
      return canvasTex(128, 16, function (g, w, h) { g.fillStyle = col; g.fillRect(0, 0, w, h); for (var x = 0; x < w; x += 4) { g.fillStyle = "rgba(0,0,0,0.28)"; g.fillRect(x, 0, 1.5, h); g.fillStyle = "rgba(255,255,255,0.25)"; g.fillRect(x + 2, 0, 1, h); } });
    });
  }
  function texHdpe() {
    return once("hdpe", function () {
      return canvasTex(128, 128, function (g, w, h) { g.fillStyle = "#f4f2ec"; g.fillRect(0, 0, w, h); speckle(g, w, h, ["#e3e0d6", "#ffffff"], 300, 81, 1.5, 0.2); g.fillStyle = "rgba(200,196,185,0.4)"; g.fillRect(0, h * 0.5, w, 1.5); }, { repeat: [4, 4] });
    });
  }
  function texSoap(base, seed) {
    return once("soap" + base, function () {
      return canvasTex(128, 128, function (g, w, h) { g.fillStyle = base; g.fillRect(0, 0, w, h); speckle(g, w, h, ["rgba(255,255,240,0.6)", "rgba(160,130,70,0.35)"], 260, seed || 91, 2, 0.15); }, { repeat: [3, 3] });
    });
  }
  function texMouldSoap() {
    return once("mouldsoap", function () {
      return canvasTex(256, 128, function (g, w, h) {
        g.fillStyle = "#e7d8a8"; g.fillRect(0, 0, w, h); speckle(g, w, h, ["rgba(255,255,235,0.7)", "rgba(170,140,80,0.3)"], 500, 93, 2.2, 0.15);
        g.strokeStyle = "rgba(120,95,50,0.55)"; g.lineWidth = 2; for (var i = 1; i < 4; i++) { g.beginPath(); g.moveTo(i * w / 4, 0); g.lineTo(i * w / 4, h); g.stroke(); } g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
        g.fillStyle = "rgba(255,250,220,0.35)"; for (i = 0; i < 6; i++) { g.beginPath(); g.ellipse(30 + i * 40, 30 + (i % 3) * 30, 18, 6, 0.3, 0, TAU); g.fill(); }
      });
    });
  }
  function texBlackSoap() {
    return once("blacksoap", function () { return canvasTex(128, 128, function (g, w, h) { g.fillStyle = "#3a2a1d"; g.fillRect(0, 0, w, h); speckle(g, w, h, ["#5b4430", "#24180f", "#8a7a63"], 900, 97, 1.6, 0.2); }, { repeat: [2, 2] }); });
  }
  function texIron(holes) {
    return once("iron" + holes, function () {
      return canvasTex(256, 128, function (g, w, h) {
        g.fillStyle = "#2c2a28"; g.fillRect(0, 0, w, h);
        speckle(g, w, h, ["#4a3a2e", "#6b4a32", "#1c1b1a", "#59524b"], 1400, 101, 1.4, 0.2);
        if (holes) { g.fillStyle = "#070605"; for (var i = 0; i < 8; i++) { g.beginPath(); g.ellipse((i + 0.5) * w / 8, h * holes, 7, 11, 0, 0, TAU); g.fill(); } }
      }, { repeat: [1, 1] });
    });
  }
  function texEnamel() {
    return once("enamel", function () {
      return canvasTex(256, 128, function (g, w, h) {
        g.fillStyle = "#f6f4ee"; g.fillRect(0, 0, w, h);
        g.fillStyle = "#1d4f9a"; g.fillRect(0, 0, w, h * 0.08);
        for (var i = 0; i < 8; i++) { var x = (i + 0.5) * w / 8, y = h * 0.4; g.fillStyle = "#d8344a"; for (var k = 0; k < 5; k++) { g.beginPath(); g.arc(x + Math.cos(k * 1.256) * 6, y + Math.sin(k * 1.256) * 6, 4, 0, TAU); g.fill(); } g.fillStyle = "#f2c230"; g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill(); g.fillStyle = "#3f8f3a"; g.beginPath(); g.ellipse(x + 10, y + 10, 7, 3, 0.7, 0, TAU); g.fill(); }
        speckle(g, w, h, ["#3b3b3b"], 12, 111, 1.5, 0.5);
      });
    });
  }
  function texOgi() {
    return once("ogi", function () { return canvasTex(64, 64, function (g, w, h) { g.fillStyle = "#efe6ce"; g.fillRect(0, 0, w, h); speckle(g, w, h, ["#fffaf0", "#d9cdb0"], 150, 113, 1.5, 0.3); }); });
  }
  function texCalabash() {
    return once("calabash", function () { return canvasTex(256, 64, function (g, w, h) { g.fillStyle = "#c9a35f"; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(90,60,25,0.6)"; g.lineWidth = 2; for (var x = 0; x < w; x += 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 8, h); g.stroke(); } speckle(g, w, h, ["#a37c3e", "#e0c084"], 200, 117, 1.4, 0.2); }); });
  }
  function texDrum() {
    return once("drum", function () { return canvasTex(64, 256, function (g, w, h) { g.fillStyle = "#2c69b0"; g.fillRect(0, 0, w, h); for (var y = 30; y < h; y += 52) { g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(0, y, w, 4); g.fillStyle = "rgba(255,255,255,0.18)"; g.fillRect(0, y + 4, w, 2); } speckle(g, w, h, ["#1d4c86"], 60, 119, 1, 0.2); }); });
  }
  function texFoliage() {
    return once("leaf", function () { return canvasTex(128, 128, function (g, w, h) { g.fillStyle = "#2f6b2a"; g.fillRect(0, 0, w, h); speckle(g, w, h, ["#4f8f3a", "#1f4a1c", "#6aa84a"], 900, 121, 2.4, 0.3); }, { repeat: [2, 2] }); });
  }
  /* lab textures */
  function texTerrazzo() {
    return once("terr", function () {
      return canvasTex(512, 512, function (g, w, h) {
        g.fillStyle = "#c9c5bb"; g.fillRect(0, 0, w, h);
        speckle(g, w, h, ["#8d877c", "#efece4", "#6f6a62", "#b3a58b", "#d8d2c4"], 3000, 131, 1.8, 0.4);
        g.strokeStyle = "rgba(90,90,90,0.5)"; g.lineWidth = 2; for (var i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * w / 4, 0); g.lineTo(i * w / 4, h); g.stroke(); g.beginPath(); g.moveTo(0, i * h / 4); g.lineTo(w, i * h / 4); g.stroke(); }
      }, { repeat: [3, 2] });
    });
  }
  function texCabinet() {
    return once("cab", function () {
      return canvasTex(1024, 256, function (g, w, h) {
        g.fillStyle = "#a8743f"; g.fillRect(0, 0, w, h); grain(g, w, h, "#6b4421", 110, 141);
        var n = 8, dw = w / n;
        for (var i = 0; i < n; i++) {
          var x = i * dw; g.strokeStyle = "rgba(50,28,10,0.85)"; g.lineWidth = 4; g.strokeRect(x + 6, 10, dw - 12, h - 20);
          g.strokeStyle = "rgba(255,230,190,0.25)"; g.lineWidth = 2; g.strokeRect(x + 14, 18, dw - 28, h - 36);
          g.fillStyle = "#c9ccd0"; g.fillRect(x + (i % 2 ? 22 : dw - 30), h * 0.42, 8, 34); g.fillStyle = "rgba(0,0,0,0.4)"; g.fillRect(x + (i % 2 ? 30 : dw - 22), h * 0.42, 2, 34);
        }
      });
    });
  }
  function boardDraw(lines) {
    return function (g, w, h) {
      g.fillStyle = "#24453a"; g.fillRect(0, 0, w, h);
      speckle(g, w, h, ["rgba(255,255,255,0.25)", "rgba(0,0,0,0.3)"], 700, 151, 1.6, 0.06);
      g.fillStyle = "rgba(255,255,255,0.07)"; for (var i = 0; i < 8; i++) { g.beginPath(); g.ellipse(80 + i * 120, 120 + (i % 3) * 120, 90, 30, 0.2, 0, TAU); g.fill(); }
      g.fillStyle = "#f3f1e6"; g.textAlign = "left"; g.textBaseline = "middle";
      var n = lines.length, lh = Math.min(96, (h - 60) / Math.max(1, n));
      lines.forEach(function (ln, k) {
        var big = k === 0, fs = big ? Math.min(58, lh * 0.72) : Math.min(50, lh * 0.62);
        g.font = (big ? "700 " : "500 ") + fs + "px 'Comic Sans MS', 'Segoe Print', cursive, sans-serif";
        g.fillText(ln, 44, 50 + lh * (k + 0.5));
        if (big) { g.fillRect(44, 50 + lh * 0.95, Math.min(w - 88, g.measureText(ln).width), 3); }
      });
    };
  }
  function texChart() {
    return once("chart", function () {
      return canvasTex(512, 640, function (g, w, h) {
        g.fillStyle = "#fbf7ec"; g.fillRect(0, 0, w, h);
        g.fillStyle = "#1f4f9c"; g.fillRect(0, 0, w, 86);
        g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "800 40px Arial, sans-serif"; g.fillText("INDICATORS", w / 2, 44);
        g.fillStyle = "#222"; g.font = "700 24px Arial, sans-serif"; g.fillText("in acid", w * 0.55, 120); g.fillText("in alkali", w * 0.82, 120);
        var rows = [["Litmus", "#d8344a", "#2c5fd8"], ["Methyl orange", "#e0342a", "#f2d22e"], ["Phenolphthalein", "#f6f4ee", "#ef4fa6"]];
        rows.forEach(function (r, i) {
          var y = 190 + i * 140;
          g.fillStyle = "#222"; g.textAlign = "left"; g.font = "700 26px Arial, sans-serif"; g.fillText(r[0], 20, y);
          [r[1], r[2]].forEach(function (c, k) { var x = w * (0.55 + k * 0.27); g.fillStyle = c; g.beginPath(); g.arc(x, y, 42, 0, TAU); g.fill(); g.strokeStyle = "#555"; g.lineWidth = 3; g.stroke(); });
          g.strokeStyle = "#d5cdb8"; g.lineWidth = 2; g.beginPath(); g.moveTo(14, y + 68); g.lineTo(w - 14, y + 68); g.stroke();
        });
        g.fillStyle = "#555"; g.textAlign = "center"; g.font = "italic 22px Georgia, serif"; g.fillText("A colour shows acid or alkali, not strength.", w / 2, h - 40);
      });
    });
  }
  function texPeriodic() {
    return once("ptable", function () {
      return canvasTex(512, 300, function (g, w, h) {
        g.fillStyle = "#fbf7ec"; g.fillRect(0, 0, w, h);
        g.fillStyle = "#222"; g.font = "800 22px Arial, sans-serif"; g.textAlign = "center"; g.fillText("THE PERIODIC TABLE", w / 2, 24);
        var cw = (w - 20) / 18, ch = 30, cols = ["#f2a65a", "#f6d365", "#a0d8ef", "#b8e0a8", "#e4b7e5", "#f7c6c7", "#cfd8dc"];
        function cell(c, r, col) { g.fillStyle = col; g.fillRect(10 + c * cw + 1, 40 + r * ch + 1, cw - 2, ch - 2); }
        cell(0, 0, cols[3]); cell(17, 0, cols[4]);
        for (var r = 1; r < 7; r++) {
          cell(0, r, cols[0]); cell(1, r, cols[1]);
          if (r >= 3) for (var c = 2; c < 12; c++) cell(c, r, cols[2]);
          for (c = 12; c < 18; c++) if (r >= 1) cell(c, r, c === 17 ? cols[4] : c >= 15 ? cols[5] : cols[6]);
        }
      });
    });
  }
  function texGrad() {
    return once("grad", function () {
      return canvasTex(256, 2048, function (g, w, h) {
        g.clearRect(0, 0, w, h);
        var top = h * 0.04, bot = h * 0.96;
        g.textAlign = "left"; g.textBaseline = "middle";
        for (var i = 0; i <= 500; i++) {
          var y = top + (bot - top) * i / 500, major = i % 10 === 0, mid = i % 5 === 0;
          if (!mid && i % 2) continue;
          g.fillStyle = "rgba(20,20,30,0.95)";
          var x0 = w * 0.38, len = major ? w * 0.24 : mid ? w * 0.16 : w * 0.1;
          g.fillRect(x0, y - (major ? 1.6 : 1), len, major ? 3.2 : 2);
          if (i % 50 === 0) { g.font = "700 34px Arial, sans-serif"; g.fillText(String(i / 10), w * 0.64, y); }
        }
      }, { color: true });
    });
  }
  function lcdDraw(text) {
    return function (g, w, h) {
      g.fillStyle = "#1a2a22"; g.fillRect(0, 0, w, h);
      g.fillStyle = "#a6f2c4"; g.textAlign = "right"; g.textBaseline = "middle"; g.font = "700 " + Math.round(h * 0.62) + "px 'Courier New', monospace";
      g.fillText(text, w - 14, h * 0.54);
    };
  }

  /* ================================================================ builders: Set 1 (soap yard) */

  /* JERRYCAN — side profile (x along the can, neck on +x) with a moulded hand hole; translucent white HDPE */
  function createJerrycan(o) {
    o = o || {};
    var s = Math.cbrt((o.litres || 25) / 25), g = new THREE.Group(), parts = {};
    var L = 0.30 * s, H = 0.44 * s, D = 0.22 * s, b = 0.012 * s;
    var shell = new THREE.MeshStandardMaterial({ color: o.body || "#f5f3ec", map: texHdpe(), roughness: 0.45, transparent: true, opacity: o.opacity || 0.42, depthWrite: false, side: THREE.DoubleSide });
    // body: rounded box with a sloping front shoulder up to the neck
    var bs = new THREE.Shape();
    var x0 = -L / 2 + b, x1 = L / 2 - b, yb = b, yt = H * 0.84 - b, r = 0.03 * s;
    bs.moveTo(x0 + r, yb); bs.lineTo(x1 - r, yb); bs.quadraticCurveTo(x1, yb, x1, yb + r);
    bs.lineTo(x1, yt - 0.05 * s); bs.quadraticCurveTo(x1, yt, x1 - 0.06 * s, yt);
    bs.lineTo(x0 + r, yt); bs.quadraticCurveTo(x0, yt, x0, yt - r); bs.lineTo(x0, yb + r); bs.quadraticCurveTo(x0, yb, x0 + r, yb);
    var bg = Extrude(bs, { depth: D - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, curveSegments: 10 });
    bg.translate(0, 0, -(D - 2 * b) / 2);
    var body = M(bg, shell, g); body.renderOrder = 3; parts.body = body;
    // moulded carry handle with a real hand hole (narrower in z than the body)
    var hs = new THREE.Shape(), hx0 = -L / 2 + 0.01 * s, hx1 = L * 0.18, hy0 = H * 0.76, hy1 = H;
    rrect(hs, hx1 - hx0, hy1 - hy0, 0.03 * s, (hx0 + hx1) / 2, (hy0 + hy1) / 2);
    hs.holes.push(rrPath((hx1 - hx0) - 0.06 * s, (hy1 - hy0) - 0.07 * s, 0.018 * s, (hx0 + hx1) / 2 + 0.002 * s, (hy0 + hy1) / 2 + 0.008 * s));
    var hd = 0.07 * s, hg = Extrude(hs, { depth: hd, bevelEnabled: true, bevelThickness: 0.008 * s, bevelSize: 0.006 * s, curveSegments: 8 });
    hg.translate(0, 0, -hd / 2);
    var handle = M(hg, shell, g); handle.renderOrder = 3; parts.handle = handle;
    // neck (threaded) + knurled screw cap + tamper ring, on the front shoulder
    var nx = L * 0.32, ny = H * 0.80;
    var neck = M(gLathe([[0.0004, 0], [0.026 * s, 0], [0.024 * s, 0.012 * s], [0.026 * s, 0.016 * s], [0.024 * s, 0.02 * s], [0.026 * s, 0.024 * s], [0.023 * s, 0.03 * s]], 20), shell, g, nx, ny, 0);
    neck.renderOrder = 3; parts.neck = neck;
    var capMat = std(o.cap || "#2a62b8", 0.45, 0, { map: texKnurl(o.cap || "#2a62b8") });
    var cap = new THREE.Group(); cap.position.set(nx, ny + 0.026 * s, 0); g.add(cap);
    M(gLathe([[0.0004, 0.034 * s], [0.026 * s, 0.034 * s], [0.03 * s, 0.03 * s], [0.031 * s, 0.004 * s], [0.03 * s, 0], [0.0004, 0]], 22), capMat, cap);
    M(new THREE.TorusGeometry(0.029 * s, 0.003 * s, 6, S(22, 12)), capMat, cap, 0, 0.001, 0, Math.PI / 2);
    tagPart(cap, "cap"); parts.cap = cap;
    // liquid inside (seen as a darker band through the wall)
    var liqMat = std(o.liquid || "#6d8594", 0.2, 0, { transparent: true, opacity: 0.85, depthWrite: false });
    var liq = new THREE.Mesh(new THREE.BufferGeometry(), liqMat); liq.renderOrder = 2; liq.userData.dyn = true; g.add(liq); parts.liquid = liq;
    var level = -1;
    function setLevel(f) {
      f = clamp(f, 0, 1); if (Math.abs(f - level) < 1e-4) return; level = f;
      var hh = Math.max(0.004, (H * 0.80 - 0.03 * s) * f);
      var lg = Extrude(rrShape(L - 0.04 * s, hh, Math.min(0.02 * s, hh / 2.1), 0, 0.012 * s + hh / 2), { depth: D - 0.05 * s, bevelEnabled: false, curveSegments: 4 });
      lg.translate(0, 0, -(D - 0.05 * s) / 2);
      liq.geometry.dispose(); liq.geometry = lg; liq.visible = f > 0.005;
    }
    setLevel(o.level == null ? 0.7 : o.level);
    // cap can come off and lie beside the can
    function capOff(on) {
      if (on) { cap.position.set(nx + 0.13 * s, 0.031 * s, 0.1 * s); cap.rotation.set(Math.PI, 0, 0.0); }
      else { cap.position.set(nx, ny + 0.026 * s, 0); cap.rotation.set(0, 0, 0); }
    }
    g.userData.neckLocal = new V3(nx, ny + 0.03 * s, 0);
    g.userData.dims = { L: L, H: H, D: D };
    tagPart(g, "jerrycan");
    attachCompat(g, parts, function () {}, function (st) { if (st.level != null) setLevel(st.level); if (st.capOff != null) capOff(st.capOff); });
    g.setLevel = setLevel; g.capOff = capOff;
    return g;
  }

  /* BOTTLES — "glass": a reused 60 cl bottle; "pet": ribbed water bottle. Never labelled. */
  function createBottle(o) {
    o = o || {};
    var g = new THREE.Group(), kind = o.kind || "glass", parts = {}, prof, liqTop;
    if (kind === "pet") {
      prof = [[0.0004, 0.004], [0.026, 0], [0.033, 0.006], [0.034, 0.03], [0.031, 0.04], [0.034, 0.05], [0.031, 0.06], [0.034, 0.07], [0.034, 0.15], [0.03, 0.17], [0.018, 0.195], [0.0135, 0.205], [0.0135, 0.215]];
      liqTop = 0.16;
    } else {
      prof = [[0.0004, 0.006], [0.03, 0], [0.0355, 0.006], [0.036, 0.15], [0.033, 0.172], [0.019, 0.205], [0.014, 0.24], [0.016, 0.244], [0.0145, 0.25]];
      liqTop = o.fill == null ? 0.17 : o.fill * 0.2;
    }
    var gl = M(gLathe(prof, 20), cmat("bg" + kind + (o.tint || ""), function () { return glassMat(kind === "pet" ? 0xf2fbff : (o.tint || 0xe4f0e4), kind === "pet" ? 0.28 : 0.34); }), g); gl.renderOrder = 3; parts.bottle = gl;
    var lp = []; for (var i = 0; i < prof.length; i++) { var p = prof[i]; if (p[1] > liqTop) break; lp.push([Math.max(0.0004, p[0] - 0.0025), p[1] + 0.001]); }
    lp.push([lp[lp.length - 1][0], liqTop]); lp.push([0.0004, liqTop]);
    var liq = M(gLathe(lp, 16), cmat("bl" + (o.liquid || "") + (o.liquidOpacity || ""), function () { return std(o.liquid || "#f2f0e4", 0.2, 0, { transparent: true, opacity: o.liquidOpacity || 0.42, depthWrite: false }); }), g); liq.renderOrder = 2; parts.liquid = liq;
    var top = prof[prof.length - 1][1];
    var capCol = o.cap || (kind === "pet" ? "#1f6fd1" : "#b8352a");
    var cap = M(gLathe([[0.0004, 0.02], [0.0155, 0.02], [0.0165, 0.017], [0.0165, 0], [0.0004, 0]], 14), cmat("bc" + capCol, function () { return std(capCol, 0.45, 0, { map: texKnurl(capCol) }); }), g, 0, top - 0.004, 0);
    parts.cap = cap;
    tagPart(g, o.part || "bottle");
    return attachCompat(g, parts, function () {});
  }

  /* SACK — woven PP sack, deformed analytically from a cylinder; heaped NaOH pellets in the open mouth */
  function createSack(o) {
    o = o || {};
    var g = new THREE.Group(), parts = {}, W = o.w || 0.25, Dp = o.d || 0.16, H = o.height || 0.62;
    var rs = S(44, 22), hsg = S(18, 9);
    var geo = new THREE.CylinderGeometry(1, 1, 1, rs, hsg, true, Math.PI, TAU);
    var p = geo.attributes.position;
    function section(a, v) {           // boxy superellipse cross-section with belly bulge and wrinkles
      var bul = 0.9 + 0.16 * Math.sin(Math.PI * Math.min(1, v * 1.08)), top = v > 0.86 ? 1 - (v - 0.86) * 0.45 : 1;
      var wr = 1 + 0.018 * Math.sin(a * 7 + v * 9) + 0.012 * Math.sin(a * 13 - v * 21) + (v > 0.8 ? 0.03 * Math.sin(a * 11) : 0);
      var k = bul * top * wr;
      return [W * sgnpow(Math.sin(a), 0.55) * k, Dp * sgnpow(Math.cos(a), 0.55) * k];
    }
    for (var i = 0; i < p.count; i++) {
      var x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(x, z), v = y + 0.5;
      var sc = section(a, v);
      p.setXYZ(i, sc[0], v * H - 0.012 * Math.sin(v * Math.PI) * Math.cos(a * 3), sc[1]);
    }
    geo.computeVertexNormals();
    var sackMat = tex(texSack(o.stamp == null ? "PURE" : o.stamp), 0.88, { side: THREE.DoubleSide });
    var body = M(geo, sackMat, g); parts.body = body;
    // bottom
    var bsh = new THREE.Shape(); for (i = 0; i <= 32; i++) { var aa = i / 32 * TAU, sc0 = section(aa, 0.02); if (i) bsh.lineTo(sc0[0], -sc0[1]); else bsh.moveTo(sc0[0], -sc0[1]); }
    var bot = new THREE.ShapeGeometry(bsh); bot.rotateX(-Math.PI / 2); M(bot, sackMat, g, 0, 0.004, 0);
    // rolled-down rim
    var ring = []; for (i = 0; i < 28; i++) { var ar = i / 28 * TAU, sr = section(ar, 1); ring.push([sr[0] * 1.02, H - 0.012, sr[1] * 1.02]); }
    M(gTube(ring, 0.017, 56, 8, true), sackMat, g);
    // pellet mound (grid mapped square→disc, then to the cross-section)
    var n = S(18, 9), mg = new THREE.PlaneGeometry(2, 2, n, n), mp = mg.attributes.position, mh = o.mound == null ? 0.05 : o.mound;
    function moundPt(u, w) {
      var dx = u * Math.sqrt(1 - w * w / 2), dz = w * Math.sqrt(1 - u * u / 2), rr = Math.min(1, dx * dx + dz * dz);
      var sc2 = section(Math.atan2(dx, dz), 0.95), rad = Math.sqrt(rr);
      return [sc2[0] * 0.93 * rad, H * 0.86 + mh * (1 - rr), sc2[1] * 0.93 * rad];
    }
    for (i = 0; i < mp.count; i++) { var mpt = moundPt(mp.getX(i), -mp.getY(i)); mp.setXYZ(i, mpt[0], mpt[1], mpt[2]); }
    mg.computeVertexNormals();
    var pelletMat = tex(texPellets(), 0.55);
    parts.pellets = M(mg, pelletMat, g);
    // loose pellets on top (instanced)
    var cnt = S(160, 60), pg = new THREE.SphereGeometry(0.0055, 6, 4); pg.scale(1, 0.6, 1);
    var im = new THREE.InstancedMesh(pg, std("#f7f8f8", 0.35), cnt), mt = new THREE.Matrix4(), rr2 = rng(77), q = new THREE.Quaternion(), e = new THREE.Euler();
    for (i = 0; i < cnt; i++) {
      var pu = rr2() * 1.6 - 0.8, pw = rr2() * 1.6 - 0.8, pp = moundPt(pu, pw);
      e.set(rr2() * 3, rr2() * 3, rr2() * 3); q.setFromEuler(e);
      mt.compose(new V3(pp[0], pp[1] + 0.003, pp[2]), q, new V3(1, 1, 1)); im.setMatrixAt(i, mt);
    }
    im.userData.dyn = true; g.add(im);
    // plastic scoop half-buried in the pellets
    var scoop = new THREE.Group(); scoop.position.set(0.06, H * 0.86 + mh * 0.6, 0.02); scoop.rotation.set(0.5, 0.3, -0.5); g.add(scoop);
    var scMat = std("#e8b42a", 0.45, 0, { side: THREE.DoubleSide });
    M(gLathe([[0.0004, 0], [0.035, 0], [0.042, 0.06], [0.044, 0.062]], 16), scMat, scoop);
    M(gRod([0.04, 0.05, 0], [0.12, 0.08, 0], 0.007, 8), scMat, scoop);
    parts.scoop = scoop;
    parts.stamp = body;
    tagPart(g, "sack");
    g.userData.top = H;
    return attachCompat(g, parts, function () {});
  }

  /* TABLE — plank top, apron, legs (wood). Used for the soap table, Kemi's stall and the bottle bench */
  function createTable(o) {
    o = o || {};
    var g = new THREE.Group(), w = o.w || 1.4, d = o.d || 0.6, h = o.h || 0.82, tt = 0.03;
    var wood = stex(texWood(o.seed || 7, o.base || "#9a6a3c", o.dark || "#5b3a1c"), 0.85);
    var n = Math.max(2, Math.round(d / 0.15)), pw = d / n;
    for (var i = 0; i < n; i++) M(gPlank(w, pw - 0.008, tt, 0.004), wood, g, 0, h - tt, -d / 2 + pw * (i + 0.5), 0, 0, 0);
    M(gPlank(w - 0.1, 0.02, 0.09), wood, g, 0, h - tt - 0.09, d / 2 - 0.05);
    M(gPlank(w - 0.1, 0.02, 0.09), wood, g, 0, h - tt - 0.09, -d / 2 + 0.05);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (c) {
      M(new THREE.BoxGeometry(0.05, h - tt, 0.05), wood, g, c[0] * (w / 2 - 0.07), (h - tt) / 2, c[1] * (d / 2 - 0.06));
    });
    if (o.stretcher !== false) {
      M(gPlank(w - 0.14, 0.03, 0.03), wood, g, 0, 0.12, 0);
      [-1, 1].forEach(function (s) { M(gPlank(d - 0.12, 0.03, 0.03), wood, g, s * (w / 2 - 0.07), 0.12, 0, 0, Math.PI / 2, 0); });
    }
    g.userData.top = h;
    return g;
  }

  /* SOAP TABLE — two wooden moulds of set soap (scored into bars), a tray of soft greasy bars, black soap in a calabash */
  function createSoapTable(o) {
    o = o || {};
    var g = new THREE.Group(), parts = {}, T = createTable({ w: 1.4, d: 0.62, h: 0.8, seed: 11 }); g.add(T);
    var top = 0.8, wood = tex(texWood(13, "#b88350", "#6e4523"), 0.8);
    function mould(x, z, rot) {
      var m = new THREE.Group(); m.position.set(x, top, z); m.rotation.y = rot || 0; g.add(m);
      var ow = 0.44, od = 0.27, iw = 0.4, id = 0.23, hh = 0.075;
      var sh = rrShape(ow, od, 0.006); sh.holes.push(rrPath(iw, id, 0.004));
      var fg = Extrude(sh, { depth: hh, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, curveSegments: 4 }); fg.rotateX(-Math.PI / 2);
      M(fg, wood, m, 0, 0.012, 0);
      M(new THREE.BoxGeometry(ow + 0.04, 0.012, od + 0.03), wood, m, 0, 0.006, 0);
      var sg = new THREE.PlaneGeometry(iw, id, S(12, 6), S(8, 4)); sg.rotateX(-Math.PI / 2);
      var sp = sg.attributes.position;
      for (var i = 0; i < sp.count; i++) { var sx = sp.getX(i) / (iw / 2), sz = sp.getZ(i) / (id / 2); sp.setY(i, 0.062 - 0.007 * (1 - sx * sx) * (1 - sz * sz)); }
      sg.computeVertexNormals();
      M(sg, tex(texMouldSoap(), 0.2, { metalness: 0.05 }), m);
      return m;
    }
    parts.moulds = new THREE.Group(); g.add(parts.moulds);
    parts.moulds.add(mould(-0.4, -0.1, 0.05)); parts.moulds.add(mould(0.08, -0.12, -0.04));
    tagPart(parts.moulds, "moulds");
    // tray of soft, slumped, greasy bars
    var tray = new THREE.Group(); tray.position.set(-0.15, top, 0.17); g.add(tray);
    var tsh = rrShape(0.46, 0.2, 0.015); tsh.holes.push(rrPath(0.44, 0.18, 0.012));
    var tg = Extrude(tsh, { depth: 0.025, bevelEnabled: false, curveSegments: 4 }); tg.rotateX(-Math.PI / 2);
    var alu = std("#c3c8cd", 0.4, 0.25);
    M(tg, alu, tray); M(new THREE.BoxGeometry(0.46, 0.004, 0.2), alu, tray, 0, 0.002, 0);
    var soapMat = tex(texSoap("#e6d6a4"), 0.18, { metalness: 0.04 });
    parts.soapMat = soapMat;
    var bars = new THREE.Group(); tray.add(bars);
    var r = rng(17), barGeos = [];
    for (var i = 0; i < 6; i++) {
      var bgeo = Extrude(rrShape(0.1, 0.06, 0.012), { depth: 0.04, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.005, curveSegments: 6 });
      bgeo.rotateX(-Math.PI / 2);
      var bp = bgeo.attributes.position;
      for (var k = 0; k < bp.count; k++) {
        var bx = bp.getX(k) / 0.06, bz = bp.getZ(k) / 0.04, by = bp.getY(k), hf = clamp(by / 0.05, 0, 1);
        var slump = 1 - 0.32 * Math.min(1, bx * bx + bz * bz) * hf;
        bp.setXYZ(k, bp.getX(k) * (1 + 0.1 * (1 - hf)), by * slump * 0.9, bp.getZ(k) * (1 + 0.12 * (1 - hf)));
      }
      bgeo.computeVertexNormals();
      bgeo.rotateY((r() - 0.5) * 0.25); bgeo.translate(-0.16 + (i % 3) * 0.16, 0.004, i < 3 ? -0.044 : 0.046);
      barGeos.push(bgeo);
    }
    var barMesh = M(mergeGeos(barGeos), soapMat, bars);
    parts.soap = bars; tagPart(bars, "soap"); bars.userData.noBake = true;
    // calabash of black soap
    var cal = new THREE.Group(); cal.position.set(0.5, top, 0.12); g.add(cal);
    M(gLathe([[0.0004, 0], [0.05, 0.004], [0.1, 0.03], [0.125, 0.07], [0.128, 0.085], [0.122, 0.085], [0.118, 0.07], [0.095, 0.034], [0.0004, 0.01]], 22), tex(texCalabash(), 0.75, { side: THREE.DoubleSide }), cal);
    var bs = tex(texBlackSoap(), 0.6), r2 = rng(19);
    for (i = 0; i < S(6, 4); i++) {
      var lg = new THREE.IcosahedronGeometry(0.035 + r2() * 0.012, 1), lp = lg.attributes.position;
      for (k = 0; k < lp.count; k++) { var vv = new V3(lp.getX(k), lp.getY(k), lp.getZ(k)), f = 1 + 0.25 * Math.sin(vv.x * 60 + i) * Math.cos(vv.z * 50); lp.setXYZ(k, vv.x * f, vv.y * f * 0.7, vv.z * f); }
      lg.computeVertexNormals();
      M(lg, bs, cal, (r2() - 0.5) * 0.12, 0.04 + r2() * 0.02, (r2() - 0.5) * 0.12);
    }
    parts.blackSoap = cal; tagPart(cal, "blackSoap");
    var soft = 1;
    function setSoap(state) {        // "soft" (greasy, slumped: the failed batch) | "firm"
      soft = state === "firm" ? 0 : 1;
      barMesh.scale.set(1 - 0.03 * soft, 1 + 0.2 * (1 - soft), 1 - 0.03 * soft);
      soapMat.roughness = soft ? 0.18 : 0.55; soapMat.color.set(soft ? "#f2e6c4" : "#fffaf0");
    }
    setSoap(o.soap || "soft");
    tagPart(T, "soapTable");
    g.setSoap = setSoap;
    return attachCompat(g, parts, function () {}, function (st) { if (st.soap) setSoap(st.soap); });
  }

  /* COAL POT — cast-iron charcoal stove (Nigerian coal pot) + soap pot + stirring paddle */
  function createPaddle() {
    var sh = new THREE.Shape();
    sh.moveTo(-0.014, 0); sh.lineTo(-0.014, 0.55); sh.quadraticCurveTo(-0.05, 0.58, -0.052, 0.64); sh.lineTo(-0.05, 0.8);
    sh.quadraticCurveTo(0, 0.83, 0.05, 0.8); sh.lineTo(0.052, 0.64); sh.quadraticCurveTo(0.05, 0.58, 0.014, 0.55); sh.lineTo(0.014, 0); sh.quadraticCurveTo(0, -0.01, -0.014, 0);
    var pg = Extrude(sh, { depth: 0.014, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, curveSegments: 8 }); pg.translate(0, 0, -0.007);
    var m = new THREE.Mesh(pg, stex(texWood(23, "#b88a55", "#6e4a26"), 0.8));
    // soap residue on the blade
    var res = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.12), sstd("#d9c48c", 0.3, 0, { side: THREE.DoubleSide }));
    res.position.set(0, 0.73, 0.012); m.add(res);
    tagPart(m, "paddle");
    return m;
  }
  function createCoalPot(o) {
    o = o || {};
    var g = new THREE.Group(), parts = {};
    var iron = tex(texIron(0.7), 0.7, { metalness: 0.35, side: THREE.DoubleSide });
    // profile: flared foot, vented waist (holes painted at v≈0.38), bowl, lip, inner bowl
    M(gLathe([[0.0004, 0.002], [0.155, 0], [0.16, 0.014], [0.13, 0.03], [0.088, 0.1], [0.082, 0.13], [0.1, 0.15], [0.15, 0.2], [0.172, 0.248], [0.184, 0.255], [0.178, 0.262], [0.16, 0.252], [0.11, 0.21], [0.0004, 0.19]], 28), iron, g);
    // three pot rests on the rim
    var restSh = new THREE.Shape(); restSh.moveTo(-0.02, 0); restSh.lineTo(0.02, 0); restSh.lineTo(0.012, 0.045); restSh.lineTo(-0.012, 0.045); restSh.closePath();
    for (var i = 0; i < 3; i++) {
      var a = i * TAU / 3 + 0.3, rg = Extrude(restSh, { depth: 0.012, bevelEnabled: false }); rg.translate(0, 0, -0.006);
      var m = M(rg, iron, g, Math.sin(a) * 0.165, 0.255, Math.cos(a) * 0.165); m.rotation.y = a + Math.PI / 2;
    }
    // coals: dark lumps + glowing lumps (instanced)
    var cn = S(36, 18), cg = new THREE.DodecahedronGeometry(0.024, 0), rr = rng(29), mt = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    var dark = new THREE.InstancedMesh(cg, std("#1c1a19", 0.95), cn), glowM = std("#3a1a0c", 0.8, 0, { emissive: new THREE.Color("#ff6a1a"), emissiveIntensity: 1 });
    var glow = new THREE.InstancedMesh(cg, glowM, Math.round(cn * 0.5));
    function place(im, k, n0) {
      for (var j = 0; j < im.count; j++) {
        var rad = Math.sqrt(rr()) * 0.14, an = rr() * TAU;
        e.set(rr() * 3, rr() * 3, rr() * 3); q.setFromEuler(e);
        var sc = 0.7 + rr() * 0.6;
        mt.compose(new V3(Math.sin(an) * rad, 0.215 + (0.14 - rad) * 0.35 + rr() * 0.02 + n0, Math.cos(an) * rad), q, new V3(sc, sc * 0.8, sc)); im.setMatrixAt(j, mt);
      }
    }
    place(dark, 0, 0); place(glow, 1, 0.006);
    dark.userData.dyn = glow.userData.dyn = true; g.add(dark); g.add(glow);
    parts.coals = glow;
    var pl = null; if (!QL && o.light !== false) { pl = new THREE.PointLight(0xff7a2a, 0.6, 1.4, 2); pl.position.set(0, 0.32, 0); g.add(pl); }
    // soap pot (aluminium) sitting on the rests
    var pot = new THREE.Group(); pot.position.y = 0.3; g.add(pot);
    var alu = std("#7d8287", 0.5, 0.3, { side: THREE.DoubleSide });
    M(gLathe([[0.0004, 0], [0.14, 0], [0.19, 0.03], [0.215, 0.1], [0.215, 0.22], [0.225, 0.233], [0.226, 0.243], [0.212, 0.243], [0.205, 0.228], [0.205, 0.1], [0.18, 0.036], [0.0004, 0.015]], 30), alu, pot);
    [-1, 1].forEach(function (sx) { var h = M(new THREE.TorusGeometry(0.035, 0.008, 8, 16, Math.PI), alu, pot, sx * 0.225, 0.2, 0, 0, 0, sx * Math.PI / 2); h.rotation.x = Math.PI / 2; });
    // soot on the pot base
    M(new THREE.CircleGeometry(0.16, 24).rotateX(Math.PI / 2), std("#141312", 0.95), pot, 0, -0.001, 0);
    var mix = M(new THREE.CircleGeometry(0.203, S(32, 16)).rotateX(-Math.PI / 2), tex(texSoap("#b48a4a", 33), 0.25), pot, 0, 0.19, 0);
    mix.userData.dyn = true; parts.mix = mix;
    parts.pot = pot; tagPart(pot, "pot");
    var paddle = createPaddle(); paddle.position.set(0.05, 0.08, -0.04); paddle.rotation.set(-0.38, 0.4, 0.28); pot.add(paddle); parts.paddle = paddle;
    // steam wisps (sprites)
    var steamTex = once("steam", function () { return canvasTex(64, 64, function (gg, w, h) { var gr = gg.createRadialGradient(32, 32, 2, 32, 32, 30); gr.addColorStop(0, "rgba(255,255,255,0.7)"); gr.addColorStop(1, "rgba(255,255,255,0)"); gg.fillStyle = gr; gg.fillRect(0, 0, w, h); }); });
    var steam = [];
    for (i = 0; i < S(6, 3); i++) { var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamTex, transparent: true, depthWrite: false, opacity: 0 })); sp.userData.phase = i / S(6, 3); pot.add(sp); steam.push(sp); }
    tagPart(g, "stove");
    bake(pot); pot.userData.noBake = true; bake(g);
    function update(dt, t) {
      glowM.emissiveIntensity = 0.85 + 0.35 * Math.sin(t * 7.3) * Math.sin(t * 3.1 + 1);
      if (pl) pl.intensity = 0.5 + 0.2 * Math.sin(t * 5.7);
      steam.forEach(function (sp, k) {
        var ph = (t * 0.22 + sp.userData.phase) % 1;
        sp.position.set(Math.sin(k * 2.1 + t * 0.6) * 0.06, 0.22 + ph * 0.7, Math.cos(k * 1.7) * 0.06);
        var s = 0.12 + ph * 0.3; sp.scale.set(s, s, s); sp.material.opacity = 0.45 * Math.sin(ph * Math.PI);
      });
      mix.rotation.y = t * 0.15;
    }
    return attachCompat(g, parts, update);
  }

  /* MARKET UMBRELLA — 8-panel lathe canopy, ribs, pole */
  function createUmbrella(o) {
    o = o || {};
    var g = new THREE.Group(), R = o.r || 1.05, Hp = o.h || 2.25;
    var cols = o.cols || ["#d8344a", "#fff4e0", "#1f6fd1", "#f2c230", "#d8344a", "#fff4e0", "#1f6fd1", "#f2c230"];
    var can = M(new THREE.LatheGeometry([[0.0004, 0.36], [0.25, 0.32], [0.6, 0.2], [0.92, 0.07], [R, 0.03]].map(function (p) { return new THREE.Vector2(p[0], p[1]); }), 8, Math.PI / 8), stex(texStripes(cols), 0.85, { side: THREE.DoubleSide }), g, 0, Hp - 0.36, 0);
    can.userData.partId = "umbrella";
    var steel = sstd("#a3a9af", 0.45, 0.3);
    M(gRod([0, 0, 0], [0, Hp + 0.02, 0], 0.016, 10), steel, g);
    for (var i = 0; i < 8; i++) {
      var a = Math.PI / 8 + i * TAU / 8 + Math.PI, sx = Math.sin(a), sz = Math.cos(a);
      M(gTube([[0, Hp - 0.02, 0], [sx * 0.5, Hp - 0.14, sz * 0.5], [sx * R * 0.99, Hp - 0.34, sz * R * 0.99]], 0.005, 8, 4), steel, g);
    }
    M(gLathe([[0.0004, 0], [0.02, 0], [0.02, 0.03], [0.008, 0.06], [0.0004, 0.07]], 10), steel, g, 0, Hp + 0.01, 0);
    return g;
  }

  /* MAMA KEMI'S STALL — plank table, ankara skirt cloth, umbrella, unlabelled bottles, enamel bowls of ogi, a basin */
  function createStall(o) {
    o = o || {};
    var g = new THREE.Group(), parts = {}, w = o.w || 1.5, d = o.d || 0.65, h = 0.82;
    var T = createTable({ w: w, d: d, h: h, seed: 37, base: "#8a5a32" }); g.add(T);
    // draped ankara skirt on the front, with folds
    var cg = new THREE.PlaneGeometry(w + 0.04, 0.6, S(48, 20), 2), cp = cg.attributes.position;
    for (var i = 0; i < cp.count; i++) cp.setZ(i, 0.012 * Math.sin(cp.getX(i) * 38) + 0.006 * Math.sin(cp.getX(i) * 91));
    cg.computeVertexNormals();
    M(cg, tex(texAnkara("#0f6b5c", "#f2c230", "#d8344a", 53), 0.85, { side: THREE.DoubleSide }), g, 0, h - 0.33, d / 2 + 0.02);
    // umbrella behind the table
    var um = createUmbrella({}); um.position.set(0.15, 0, -d / 2 - 0.05); g.add(um); parts.umbrella = um;
    // unlabelled bottles of the clear sour liquid
    var bottles = new THREE.Group(); g.add(bottles);
    for (i = 0; i < 6; i++) {
      var b = createBottle({ kind: "glass", liquid: "#f4f1e3", fill: 0.82 + (i % 3) * 0.04, cap: i % 2 ? "#b8352a" : "#2f7d3c", tint: 0xe8f1e8, part: "kemiBottles" });
      b.position.set(-w / 2 + 0.16 + (i % 3) * 0.1, h, -0.16 + Math.floor(i / 3) * 0.1); bottles.add(b);
    }
    parts.bottles = bottles; tagPart(bottles, "kemiBottles");
    // enamel bowls of ogi + a stack of empty bowls
    var enamel = tex(texEnamel(), 0.3, { side: THREE.DoubleSide }), ogi = tex(texOgi(), 0.55);
    var bowlProf = [[0.0004, 0], [0.05, 0], [0.08, 0.034], [0.095, 0.06], [0.099, 0.064], [0.094, 0.063], [0.077, 0.036], [0.048, 0.004], [0.0004, 0.004]];
    var bowls = new THREE.Group(); g.add(bowls);
    [[0.12, 0.08], [0.34, 0.1], [0.24, -0.12]].forEach(function (pp) {
      var bw = new THREE.Group(); bw.position.set(pp[0], h, pp[1]); bowls.add(bw);
      M(gLathe(bowlProf, 22, 0), enamel, bw);
      var s = new THREE.CircleGeometry(0.083, S(20, 10)); s.rotateX(-Math.PI / 2);
      var sp = s.attributes.position; for (var k = 0; k < sp.count; k++) { var rr = Math.hypot(sp.getX(k), sp.getZ(k)) / 0.083; sp.setY(k, 0.006 * (1 - rr * rr)); }
      s.computeVertexNormals(); M(s, ogi, bw, 0, 0.044, 0);
    });
    var stack = new THREE.Group(); stack.position.set(0.55, h, -0.05); bowls.add(stack);
    for (i = 0; i < 4; i++) M(gLathe(bowlProf, 18, 0), enamel, stack, 0, i * 0.014, 0);
    parts.bowls = bowls; tagPart(bowls, "ogi");
    // basin of ogi paste under the table
    var basin = new THREE.Group(); basin.position.set(-0.3, 0, 0.05); g.add(basin);
    M(gLathe([[0.0004, 0], [0.16, 0], [0.22, 0.1], [0.235, 0.12], [0.225, 0.12], [0.21, 0.1], [0.15, 0.006], [0.0004, 0.006]], 24), std("#2f8fd8", 0.4, 0, { side: THREE.DoubleSide }), basin);
    M(new THREE.CircleGeometry(0.205, S(24, 12)).rotateX(-Math.PI / 2), ogi, basin, 0, 0.09, 0);
    // low stool for Kemi
    var st = createStool({ wood: true, h: 0.4 }); st.position.set(0.5, 0, -0.62); g.add(st);
    tagPart(g, "stall");
    return attachCompat(g, parts, function () {});
  }

  function createDrum() {
    var g = new THREE.Group();
    M(gLathe([[0.0004, 0], [0.26, 0], [0.285, 0.03], [0.29, 0.45], [0.29, 0.85], [0.27, 0.9], [0.0004, 0.9]], 26), stex(texDrum(), 0.45), g);
    M(gLathe([[0.0004, 0.9], [0.28, 0.9], [0.285, 0.93], [0.0004, 0.935]], 26), sstd("#1d4c86", 0.5), g);
    return g;
  }
  function createBucket(col) {
    var g = new THREE.Group(), m = sstd(col || "#e0412b", 0.45, 0, { side: THREE.DoubleSide });
    M(gLathe([[0.0004, 0], [0.12, 0], [0.15, 0.28], [0.158, 0.29], [0.15, 0.29], [0.142, 0.28], [0.112, 0.008], [0.0004, 0.008]], 22), m, g);
    M(gTube([[-0.15, 0.27, 0], [-0.1, 0.4, 0], [0, 0.44, 0], [0.1, 0.4, 0], [0.15, 0.27, 0]], 0.004, 16, 4), sstd("#ccc", 0.4, 0.6), g);
    M(new THREE.CircleGeometry(0.14, 20).rotateX(-Math.PI / 2), sstd("#7fb2d8", 0.15, 0, { transparent: true, opacity: 0.8 }), g, 0, 0.22, 0);
    return g;
  }
  function createTree(seed, scale) {
    var g = new THREE.Group(), r = rng(seed || 5);
    var bark = sstd("#5a4330", 0.95);
    M(gTube([[0, 0, 0], [0.05, 1.2, 0.02], [-0.05, 2.2, 0.0], [0.1, 2.9, 0.05]], 0.13, 10, 8), bark, g);
    M(gTube([[-0.02, 2.0, 0], [-0.6, 2.6, 0.1], [-1.0, 2.9, 0.2]], 0.06, 8, 6), bark, g);
    M(gTube([[0.05, 2.3, 0], [0.6, 2.8, -0.1], [0.9, 3.2, 0.0]], 0.06, 8, 6), bark, g);
    var leaf = stex(texFoliage(), 0.9, { flatShading: true });
    [[0, 3.3, 0, 1.1], [-0.95, 3.05, 0.2, 0.8], [0.9, 3.3, -0.1, 0.85], [0.1, 3.9, 0, 0.8], [-0.4, 3.6, -0.5, 0.75]].forEach(function (c) {
      var fg = new THREE.IcosahedronGeometry(c[3], S(2, 1)), fp = fg.attributes.position;
      for (var i = 0; i < fp.count; i++) { var f = 1 + 0.12 * Math.sin(fp.getX(i) * 6 + seed) * Math.cos(fp.getZ(i) * 5) + (r() - 0.5) * 0.08; fp.setXYZ(i, fp.getX(i) * f, fp.getY(i) * f * 0.75, fp.getZ(i) * f); }
      fg.computeVertexNormals(); M(fg, leaf, g, c[0], c[1], c[2]);
    });
    g.scale.setScalar(scale || 1);
    return g;
  }
  /* corrugated zinc sheet (w along x, d along z), y = 0 plane, corrugations run along z */
  function gZinc(w, d) {
    var gg = new THREE.PlaneGeometry(w, d, S(110, 48), 1), p = gg.attributes.position;
    for (var i = 0; i < p.count; i++) p.setZ(i, 0.012 * Math.sin(p.getX(i) * TAU / 0.076));
    gg.computeVertexNormals(); gg.rotateX(-Math.PI / 2);
    return gg;
  }
  function createHouse(w, h, d) {
    var g = new THREE.Group();
    M(new THREE.BoxGeometry(w, h, d), stex(texPlaster(), 0.9), g, 0, h / 2, 0);
    var roof = M(gZinc(w + 0.4, d * 0.62), stex(texZinc(), 0.6, { metalness: 0.4, side: THREE.DoubleSide }), g, 0, h + 0.28, d * 0.22, 0.45, 0, 0);
    var roof2 = M(gZinc(w + 0.4, d * 0.62), roof.material, g, 0, h + 0.28, -d * 0.22, -0.45, 0, 0);
    var gable = new THREE.Shape(); gable.moveTo(-d / 2, 0); gable.lineTo(d / 2, 0); gable.lineTo(0, 0.55); gable.closePath();
    [-1, 1].forEach(function (s) { var gm = M(new THREE.ShapeGeometry(gable), sstd("#cbb894", 0.9, 0, { side: THREE.DoubleSide }), g, s * w / 2, h, 0); gm.rotation.y = Math.PI / 2; });
    for (var i = 0; i < Math.floor(w / 1.4); i++) {
      M(new THREE.BoxGeometry(0.6, 0.7, 0.04), sstd("#5a4a3a", 0.7), g, -w / 2 + 0.8 + i * 1.4, h * 0.55, d / 2 + 0.01);
      M(new THREE.BoxGeometry(0.5, 0.6, 0.02), sstd("#253447", 0.25), g, -w / 2 + 0.8 + i * 1.4, h * 0.55, d / 2 + 0.03);
    }
    return g;
  }

  /* ================================================================ builders: Set 2 (school lab) */
  function createStool(o) {
    o = o || {};
    var g = new THREE.Group(), h = o.h || 0.62;
    var wood = stex(texWood(43, "#a7713f", "#5e3b1c"), 0.7);
    M(gLathe([[0.0004, 0], [0.16, 0], [0.17, 0.012], [0.17, 0.03], [0.16, 0.04], [0.0004, 0.042]], 22), wood, g, 0, h - 0.04, 0);
    var leg = o.wood ? wood : sstd("#3d4450", 0.4, 0.6);
    for (var i = 0; i < 4; i++) { var a = i * TAU / 4 + Math.PI / 4, sx = Math.sin(a), sz = Math.cos(a); M(gRod([sx * 0.11, h - 0.04, sz * 0.11], [sx * 0.17, 0, sz * 0.17], o.wood ? 0.018 : 0.012, 8), leg, g); }
    var ring = M(new THREE.TorusGeometry(0.145, o.wood ? 0.012 : 0.008, 6, S(24, 12)), leg, g, 0, h * 0.35, 0, Math.PI / 2);
    ring.userData.partId = "stool";
    tagPart(g, "stool");
    return g;
  }
  function createLabBench(o) {
    o = o || {};
    var g = new THREE.Group(), w = o.w || 5, d = o.d || 1.1, TY = 0.99;
    var topG = Extrude(rrShape(w, d, 0.02), { depth: 0.045, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, curveSegments: 4 }); topG.rotateX(-Math.PI / 2);
    M(topG, sstd("#22262c", 0.32, 0.05), g, 0, TY - 0.051, 0);
    var cab = stex(texCabinet(), 0.75); cab.map.repeat.set(1, 1);
    M(new THREE.BoxGeometry(w - 0.12, TY - 0.15, d - 0.12), [sstd("#8a5d31", 0.8), sstd("#8a5d31", 0.8), sstd("#8a5d31", 0.8), sstd("#8a5d31", 0.8), cab, sstd("#8a5d31", 0.8)], g, 0, (TY - 0.15) / 2 + 0.1, 0);
    M(new THREE.BoxGeometry(w - 0.18, 0.1, d - 0.2), sstd("#1d1f22", 0.9), g, 0, 0.05, 0);
    // sink + gooseneck tap at the right end
    var sx = w / 2 - 0.35;
    M(new THREE.BoxGeometry(0.38, 0.004, 0.3), sstd("#3a3f45", 0.3, 0.3), g, sx, TY + 0.001, 0.05);
    var chrome = sstd("#cdd2d8", 0.25, 0.35);
    M(gTube([[sx, TY, -0.32], [sx, TY + 0.32, -0.32], [sx, TY + 0.4, -0.2], [sx, TY + 0.3, -0.08]], 0.012, 20, 8), chrome, g);
    M(gRod([sx - 0.06, TY + 0.12, -0.32], [sx + 0.06, TY + 0.12, -0.32], 0.01, 8), chrome, g);
    // gas tap
    M(gRod([-w / 2 + 0.25, TY, -0.45], [-w / 2 + 0.25, TY + 0.08, -0.45], 0.012, 8), sstd("#c9a54a", 0.3, 0.8), g);
    tagPart(g, "bench");
    return g;
  }
  function createTile() {
    var tg = Extrude(rrShape(0.15, 0.15, 0.006), { depth: 0.007, bevelEnabled: true, bevelThickness: 0.001, bevelSize: 0.001, curveSegments: 3 }); tg.rotateX(-Math.PI / 2);
    var m = new THREE.Mesh(tg, sstd("#fbfbf8", 0.12)); m.position.y = 0.0015; tagPart(m, "tile");
    return m;
  }
  /* conical flask 250 cm³ with a lathe-filled liquid; setFill(h) rebuilds the liquid */
  function createConical(o) {
    o = o || {};
    var g = new THREE.Group(), parts = {};
    var prof = [[0.0004, 0.002], [0.04, 0], [0.0435, 0.004], [0.044, 0.012], [0.02, 0.098], [0.0165, 0.108], [0.0165, 0.138], [0.0192, 0.141], [0.017, 0.143]];
    var gl = M(gLathe(prof, 26), sglass(0xf4fbff, 0.3), g); gl.renderOrder = 4; parts.glass = gl;
    var liqMat = std(o.color || "#f2d22e", 0.15, 0, { transparent: true, opacity: 0.86, depthWrite: false });
    var liq = new THREE.Mesh(new THREE.BufferGeometry(), liqMat); liq.renderOrder = 3; liq.userData.dyn = true; g.add(liq); parts.liquid = liq;
    function rAt(y) { return y < 0.012 ? 0.0415 : 0.0415 - (0.0415 - 0.0185) * (y - 0.012) / 0.086; }
    var lastH = -1;
    function setFill(h) {
      h = clamp(h, 0.004, 0.095); if (Math.abs(h - lastH) < 0.0006) return; lastH = h;
      liq.geometry.dispose();
      liq.geometry = gLathe([[0.0004, 0.003], [0.038, 0.003], [0.0405, 0.006], [rAt(0.012) - 0.0012, 0.012], [rAt(h) - 0.0012, h], [0.0004, h]], 22);
    }
    setFill(o.fill || 0.035);
    tagPart(g, "flask");
    g.liquidMat = liqMat; g.setFill = setFill;
    return attachCompat(g, parts, function () {});
  }
  /* TITRATION SET — retort stand, boss + burette clamp, 50 cm³ burette (0 at top) with PTFE tap,
     conical flask on a white tile. 1:1 scale: graduated length 0.52 m. */
  function createTitrationSet(o) {
    o = o || {};
    var g = new THREE.Group(), parts = {};
    var iron = std("#34463d", 0.55, 0.2), chrome = std("#c9ced4", 0.3, 0.35);
    // base plate + rod
    var bgeo = Extrude(rrShape(0.18, 0.28, 0.02), { depth: 0.018, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, curveSegments: 6 }); bgeo.rotateX(-Math.PI / 2);
    M(bgeo, iron, g, 0, 0.004, -0.02);
    var RX = -0.0, RZ = -0.11, rodTop = 0.92;
    M(gRod([RX, 0.02, RZ], [RX, rodTop, RZ], 0.0065, 12), chrome, g);
    M(gLathe([[0.0004, 0], [0.009, 0], [0.009, 0.008], [0.0004, 0.012]], 10), chrome, g, RX, rodTop, RZ);
    // boss head + clamp arm + jaws + wing nut
    var BY = 0.62, bx = 0.0, bz = RZ;
    M(new THREE.BoxGeometry(0.035, 0.04, 0.035), iron, g, bx, BY, bz);
    M(gLathe([[0.0004, 0], [0.008, 0], [0.008, 0.02], [0.016, 0.022], [0.016, 0.03], [0.0004, 0.03]], 10), chrome, g, bx - 0.017, BY, bz, 0, 0, Math.PI / 2);
    var BX = 0.0, BZ = 0.0;   // burette axis
    M(gRod([bx, BY, bz], [BX, BY, BZ - 0.016], 0.005, 8), chrome, g);
    var jaw = new THREE.Shape(); jaw.absarc(0, 0, 0.016, Math.PI * 0.15, Math.PI * 0.85, true); jaw.absarc(0, 0, 0.011, Math.PI * 0.85, Math.PI * 0.15, false); jaw.closePath();
    [-1, 1].forEach(function (s) {
      var jg = Extrude(jaw, { depth: 0.02, bevelEnabled: false, curveSegments: 8 }); jg.translate(0, 0, -0.01); jg.rotateX(-Math.PI / 2);
      var jm = M(jg, chrome, g, BX, BY, BZ); jm.rotation.y = s > 0 ? 0 : Math.PI;
    });
    M(gRod([BX + 0.02, BY, BZ - 0.016], [BX + 0.02, BY, BZ + 0.016], 0.0025, 6), chrome, g);
    M(new THREE.BoxGeometry(0.004, 0.012, 0.03), chrome, g, BX + 0.022, BY, BZ + 0.02);
    // burette: tube (lathe), tap barrel + handle, jet
    var Y50 = 0.27, Y0 = 0.79, TOP = 0.86, ro = 0.0068, ri = 0.0055;
    var bur = new THREE.Group(); g.add(bur); bur.position.set(BX, 0, BZ);
    var glass = glassMat(0xf6fbff, 0.32);
    var tubeG = M(gLathe([[0.0004, 0.165], [0.0016, 0.165], [0.003, 0.2], [0.0036, 0.215], [0.006, 0.222], [0.006, 0.24], [ro, 0.25], [ro, TOP - 0.006], [ro + 0.001, TOP - 0.003], [ro, TOP]], 16), glass, bur);
    tubeG.renderOrder = 4;
    var gradTex = texGrad();
    var grad = M(new THREE.CylinderGeometry(ro + 0.0004, ro + 0.0004, (Y0 - Y50) / 0.92, 16, 1, true, Math.PI, TAU), new THREE.MeshBasicMaterial({ map: gradTex, transparent: true, depthWrite: false }), bur, 0, (Y0 + Y50) / 2, 0);
    grad.renderOrder = 5;
    // PTFE tap: barrel (horizontal) + flat key; key rotates with the tap opening
    var tapY = 0.23;
    M(gLathe([[0.0004, -0.022], [0.0055, -0.022], [0.0065, -0.012], [0.0065, 0.012], [0.0055, 0.022], [0.0004, 0.022]], 12), glass, bur, 0, tapY, 0, 0, 0, Math.PI / 2);
    var key = new THREE.Group(); key.position.set(0.024, tapY, 0); bur.add(key); key.userData.dyn = true;
    var keyMat = std("#f2f2ee", 0.4);
    M(new THREE.BoxGeometry(0.006, 0.03, 0.012), keyMat, key, 0.004, 0, 0);
    M(gRod([-0.02, 0, 0], [0.002, 0, 0], 0.0028, 8), keyMat, key);
    tagPart(key, "tap"); parts.tap = key;
    // titrant inside the burette
    var titMat = std(o.titrant || "#c4dcff", 0.1, 0, { transparent: true, opacity: 0.65, depthWrite: false });
    var tit = new THREE.Mesh(new THREE.CylinderGeometry(ri, ri, 1, 12, 1), titMat); tit.renderOrder = 3; tit.userData.dyn = true; bur.add(tit); parts.titrant = tit;
    var men = M(new THREE.CircleGeometry(ri, 12).rotateX(-Math.PI / 2), std("#9fb8d8", 0.2, 0, { transparent: true, opacity: 0.85 }), bur); men.userData.dyn = true;
    var stem = M(new THREE.CylinderGeometry(0.0022, 0.0012, 0.05, 6), titMat, bur, 0, 0.195, 0); stem.renderOrder = 3; stem.userData.dyn = true;
    tagPart(bur, "burette"); parts.burette = bur;
    // white tile + conical flask under the jet
    var tile = createTile(); tile.position.set(BX, 0.026, BZ); g.add(tile); parts.tile = tile;
    var flask = createConical({ color: o.flaskColour || "#f2d22e", fill: 0.034 }); flask.position.set(BX, 0.035, BZ); g.add(flask); parts.flask = flask;
    // falling drop
    var drop = M(new THREE.SphereGeometry(0.0028, 8, 6), titMat, bur, 0, 0.16, 0); drop.visible = false; drop.userData.dyn = true; drop.scale.y = 1.4;

    var st = { reading: o.reading == null ? 0 : o.reading, shown: o.reading == null ? 0 : o.reading, tap: 0, drip: false, dropY: 0.16, flash: 0, base: new THREE.Color(o.flaskColour || "#f2d22e"), end: new THREE.Color(o.endColour || "#f08a24"), cur: new THREE.Color(o.flaskColour || "#f2d22e"), run: null, ended: false };
    function levelY(r) { return Y0 - (Y0 - Y50) * clamp(r, 0, 50) / 50; }
    function paintLevel() {
      var y = levelY(st.shown), bot = 0.245;
      tit.scale.y = Math.max(0.001, y - bot); tit.position.y = (y + bot) / 2; men.position.y = y - 0.002;
    }
    paintLevel();
    function setLevel(r) { st.reading = st.shown = clamp(r, 0, 50); paintLevel(); }
    function setTap(open) { st.tap = clamp(open, 0, 1); key.rotation.x = st.tap * Math.PI / 2; }
    function setFlask(c, end) { st.base.set(c); st.cur.set(c); if (end) st.end.set(end); st.ended = false; flask.liquidMat.color.copy(st.cur); }
    /* runTitre(to, { rate cm³/s, endColour }): open the tap, drip until the burette reads `to`;
       each drop flashes the end colour, the last 0.3 cm³ the flash lingers, then the end colour stays */
    function runTitre(to, opt) {
      opt = opt || {}; if (opt.endColour) st.end.set(opt.endColour);
      st.run = { to: clamp(to, 0, 50), rate: opt.rate || 2.5, onEnd: opt.onEnd }; st.ended = false; setTap(1); st.drip = true;
    }
    function reset(r) { st.run = null; st.drip = false; setTap(0); setLevel(r || 0); st.cur.copy(st.base); flask.liquidMat.color.copy(st.base); st.ended = false; flask.setFill(0.034); }
    var tmpC = new THREE.Color();
    function update(dt, t) {
      dt = Math.min(dt || 0, 0.05);
      if (st.run) {
        var left = st.run.to - st.shown, near = left < 0.35, rate = near ? 0.25 : st.run.rate;
        st.shown = Math.min(st.run.to, st.shown + rate * dt); st.reading = st.shown; paintLevel();
        flask.setFill(0.034 + 0.0009 * Math.max(0, st.shown - (o.reading || 0)));
        if (st.shown >= st.run.to - 1e-6) { var cb = st.run.onEnd; st.run = null; st.drip = false; setTap(0); st.ended = true; if (cb) cb(); }
      }
      if (st.drip) {
        drop.visible = true; st.dropY -= dt * (st.run && st.run.to - st.shown < 0.35 ? 0.35 : 0.8);
        if (st.dropY < 0.07) { st.dropY = 0.16; st.flash = 1; }
        drop.position.y = st.dropY;
      } else drop.visible = false;
      var near2 = st.run ? clamp(1 - (st.run.to - st.shown) / 0.35, 0, 1) : 0;
      st.flash = Math.max(0, st.flash - dt * (near2 > 0 ? 0.7 : 3.5));
      var mix = st.ended ? 1 : Math.min(0.85, st.flash * (0.35 + 0.5 * near2) + near2 * 0.25);
      tmpC.copy(st.base).lerp(st.end, mix); st.cur.lerp(tmpC, Math.min(1, dt * 10));
      flask.liquidMat.color.copy(st.cur);
    }
    tagPart(g, "titrationSet");
    bake(bur); bur.userData.noBake = true; flask.userData.noBake = true; tile.userData.noBake = true; bake(g);
    attachCompat(g, parts, update, function (s) { if (s.reading != null) setLevel(s.reading); if (s.tap != null) setTap(s.tap); if (s.flask) setFlask(s.flask, s.end); });
    g.setLevel = setLevel; g.setTap = setTap; g.setFlask = setFlask; g.runTitre = runTitre; g.reset = reset;
    g.drip = function (on) { st.drip = !!on; setTap(on ? 0.6 : 0); };
    g.reading = function () { return { reading: +st.shown.toFixed(2), tap: st.tap, ended: st.ended, colour: "#" + st.cur.getHexString() }; };
    g.jetLocal = new V3(BX, 0.165, BZ);
    return g;
  }
  /* digital top-pan balance; setText("4.00 g"); weighing boat (square, lathe with 4 sides) */
  function createBalance(o) {
    o = o || {};
    var g = new THREE.Group(), parts = {};
    var sh = new THREE.Shape(); sh.moveTo(-0.13, 0); sh.lineTo(0.13, 0); sh.lineTo(0.13, 0.075); sh.lineTo(0.06, 0.08); sh.lineTo(-0.11, 0.045); sh.quadraticCurveTo(-0.13, 0.04, -0.13, 0.03); sh.closePath();
    var bg = Extrude(sh, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, curveSegments: 4 }); bg.translate(0, 0, -0.11); bg.rotateY(Math.PI / 2);
    M(bg, std("#eceeef", 0.4), g);
    var lcdTex = canvasTex(256, 64, lcdDraw(o.text || "0.00 g"));
    var lcd = M(new THREE.PlaneGeometry(0.1, 0.026), new THREE.MeshBasicMaterial({ map: lcdTex }), g, 0, 0.0612, 0.065, -(Math.PI / 2 - Math.atan2(0.17, 0.035)), 0, 0);
    parts.display = lcd; lcd.userData.dyn = true;
    [-0.035, 0.035].forEach(function (x) { M(gLathe([[0.0004, 0], [0.007, 0], [0.007, 0.004], [0.0004, 0.005]], 10), std("#3b4a5a", 0.4), g, x, 0.0555, 0.1, -0.2, 0, 0); });
    var pan = M(gLathe([[0.0004, 0], [0.068, 0], [0.07, 0.004], [0.0004, 0.004]], 28), std("#cfd5db", 0.3, 0.3), g, 0, 0.088, -0.02);
    M(gRod([0, 0.075, -0.02], [0, 0.088, -0.02], 0.01, 8), std("#888", 0.4, 0.6), g);
    parts.pan = pan;
    var boat = new THREE.Group(); boat.position.set(0, 0.093, -0.02); boat.visible = !!o.boat; g.add(boat);
    M(new THREE.LatheGeometry([[0.0004, 0], [0.03, 0], [0.045, 0.014], [0.046, 0.015]].map(function (p) { return new THREE.Vector2(p[0], p[1]); }), 4, Math.PI / 4), std("#f4f4f4", 0.5, 0, { side: THREE.DoubleSide }), boat);
    var pel = new THREE.Group(); boat.add(pel); var r = rng(91);
    for (var i = 0; i < 14; i++) M(new THREE.SphereGeometry(0.0045, 6, 4).scale(1, 0.6, 1), std("#f7f8f8", 0.35), pel, (r() - 0.5) * 0.04, 0.004, (r() - 0.5) * 0.04);
    pel.visible = o.pellets !== false;
    boat.userData.dyn = true; parts.boat = boat;
    tagPart(g, "balance");
    g.setText = function (txt) { redraw(lcdTex, lcdDraw(txt)); };
    g.showBoat = function (on, pellets) { boat.visible = !!on; pel.visible = pellets !== false; };
    return attachCompat(g, parts, function () {});
  }
  /* 250 cm³ volumetric flask: pear bulb, long neck with an etched mark, stopper; fill(f) 0..1 (1 = to the mark) */
  function createVolFlask(o) {
    o = o || {};
    var g = new THREE.Group(), parts = {};
    var prof = [[0.0004, 0.001], [0.035, 0], [0.042, 0.006], [0.05, 0.03], [0.05, 0.06], [0.04, 0.09], [0.018, 0.112], [0.0085, 0.125], [0.0085, 0.23], [0.011, 0.236], [0.0095, 0.24]];
    var gl = M(gLathe(prof, 24), sglass(0xf4fbff, 0.3), g); gl.renderOrder = 4;
    M(new THREE.TorusGeometry(0.0088, 0.0007, 4, 18), std("#ffffff", 0.3), g, 0, 0.19, 0, Math.PI / 2);
    M(gLathe([[0.0004, 0], [0.0075, 0], [0.0095, 0.012], [0.012, 0.014], [0.012, 0.022], [0.0004, 0.024]], 12), std("#e8e8e2", 0.3), g, 0, 0.232, 0);
    var liqMat = std(o.liquid || "#e6f0ff", 0.1, 0, { transparent: true, opacity: 0.55, depthWrite: false });
    var liq = new THREE.Mesh(new THREE.BufferGeometry(), liqMat); liq.renderOrder = 3; g.add(liq); liq.userData.dyn = true;
    function fill(f) {
      f = clamp(f, 0, 1); liq.visible = f > 0.01; if (!liq.visible) return;
      var top = 0.004 + f * (0.19 - 0.004), lp = [];
      for (var i = 0; i < prof.length; i++) { var p = prof[i]; if (p[1] >= top) break; lp.push([Math.max(0.0004, p[0] - 0.0015), Math.max(0.003, p[1])]); }
      var last = lp[lp.length - 1]; lp.push([last[0], top]); lp.push([0.0004, top]);
      liq.geometry.dispose(); liq.geometry = gLathe(lp, 18);
    }
    fill(o.fill == null ? 1 : o.fill);
    tagPart(g, "vflask"); g.fill = fill; g.liquidMat = liqMat;
    return attachCompat(g, parts, function () {});
  }
  /* 25 cm³ bulb pipette + rubber filler, lying on the bench (along x) */
  function createPipette() {
    var g = new THREE.Group();
    var prof = [[0.0004, 0], [0.0012, 0], [0.0035, 0.03], [0.0035, 0.2], [0.012, 0.23], [0.013, 0.27], [0.012, 0.31], [0.0035, 0.34], [0.0035, 0.5], [0.0004, 0.5]];
    var gl = M(gLathe(prof, 14), sglass(0xf4fbff, 0.35), g); gl.renderOrder = 4;
    M(new THREE.TorusGeometry(0.0037, 0.0006, 4, 12), sstd("#ffffff", 0.3), g, 0, 0.43, 0, Math.PI / 2);
    M(gLathe([[0.0004, 0], [0.005, 0], [0.006, 0.02], [0.02, 0.05], [0.022, 0.075], [0.016, 0.1], [0.0004, 0.105]], 16), sstd("#c0262f", 0.55), g, 0, 0.48, 0);
    g.rotation.z = -Math.PI / 2; g.position.y = 0.014;
    var w = new THREE.Group(); w.add(g); tagPart(w, "pipette");
    return w;
  }
  function createTestTube(colour) {
    var g = new THREE.Group();
    var gl = M(gLathe([[0.0004, 0], [0.004, 0.0007], [0.007, 0.004], [0.008, 0.009], [0.008, 0.15], [0.0092, 0.152]], 14), sglass(0xf4fbff, 0.32), g); gl.renderOrder = 4;
    var mat = std(colour || "#f4f6f8", 0.15, 0, { transparent: true, opacity: 0.85, depthWrite: false });
    var lq = M(gLathe([[0.0004, 0.001], [0.0036, 0.0016], [0.0062, 0.0045], [0.0071, 0.009], [0.0071, 0.055], [0.0004, 0.055]], 12), mat, g); lq.renderOrder = 3; lq.userData.dyn = true;
    g.liquidMat = mat;
    return g;
  }
  function createTubeRack(o) {
    o = o || {};
    var g = new THREE.Group(), n = o.n || 5, w = 0.05 * n + 0.04, parts = {};
    var wood = stex(texWood(57, "#c08a52", "#6e4523"), 0.7);
    var topSh = rrShape(w, 0.06, 0.006); for (var i = 0; i < n; i++) topSh.holes.push(circlePath(-w / 2 + 0.045 + i * 0.05, 0, 0.0105));
    var tg = Extrude(topSh, { depth: 0.012, bevelEnabled: false, curveSegments: 10 }); tg.rotateX(-Math.PI / 2);
    M(tg, wood, g, 0, 0.09, 0);
    M(new THREE.BoxGeometry(w, 0.012, 0.07), wood, g, 0, 0.006, 0);
    [-1, 1].forEach(function (s) { M(new THREE.BoxGeometry(0.012, 0.1, 0.06), wood, g, s * (w / 2 - 0.006), 0.05, 0); });
    var cols = o.colours || ["#f4f6f8", "#f4f6f8", "#f4f6f8", "#f4f6f8", "#f4f6f8"], tubes = [];
    for (i = 0; i < n; i++) { var t = createTestTube(cols[i]); t.position.set(-w / 2 + 0.045 + i * 0.05, 0.012, 0); g.add(t); tubes.push(t); tagPart(t, "tube-" + (i + 1)); parts["tube-" + (i + 1)] = t; }
    tagPart(g, "tubes");
    tubes.forEach(function (t) { t.userData.noBake = true; }); bake(g);
    g.setTube = function (i, c) { if (tubes[i]) tubes[i].liquidMat.color.set(c); };
    g.setTubes = function (arr) { arr.forEach(function (c, i) { if (c) g.setTube(i, c); }); };
    g.tubes = tubes;
    return attachCompat(g, parts, function () {});
  }
  function createDropperBottle(col) {
    var g = new THREE.Group();
    var gl = M(gLathe([[0.0004, 0], [0.02, 0], [0.022, 0.004], [0.022, 0.05], [0.012, 0.062], [0.009, 0.068], [0.0004, 0.068]], 16), sstd("#7a3d12", 0.15, 0, { transparent: true, opacity: 0.8 }), g);
    gl.renderOrder = 3;
    M(gLathe([[0.0004, 0], [0.01, 0], [0.01, 0.01], [0.0004, 0.011]], 12), sstd("#202020", 0.5), g, 0, 0.066, 0);
    M(gLathe([[0.0004, 0], [0.006, 0], [0.007, 0.012], [0.006, 0.026], [0.0004, 0.03]], 12), sstd(col || "#202020", 0.55), g, 0, 0.076, 0);
    return g;
  }
  function createWashBottle() {
    var g = new THREE.Group();
    M(gLathe([[0.0004, 0], [0.035, 0], [0.038, 0.006], [0.038, 0.13], [0.02, 0.155], [0.0004, 0.158]], 18), sstd("#f1f3f1", 0.45, 0, { transparent: true, opacity: 0.85 }), g);
    M(gLathe([[0.0004, 0], [0.016, 0], [0.016, 0.02], [0.0004, 0.022]], 12), sstd("#e05a2a", 0.5), g, 0, 0.155, 0);
    M(gTube([[0, 0.17, 0], [0, 0.21, 0.0], [0.03, 0.22, 0.0], [0.06, 0.19, 0]], 0.0028, 12, 6), sstd("#f1f3f1", 0.4), g);
    return g;
  }
  function createBeaker(level, col) {
    var g = new THREE.Group();
    var gl = M(gLathe([[0.0004, 0.001], [0.034, 0], [0.036, 0.003], [0.036, 0.095], [0.039, 0.098]], 22), sglass(0xf4fbff, 0.3), g); gl.renderOrder = 4;
    var lq = M(gLathe([[0.0004, 0.003], [0.0345, 0.003], [0.0345, level || 0.05], [0.0004, level || 0.05]], 18), sstd(col || "#e6f0ff", 0.1, 0, { transparent: true, opacity: 0.5, depthWrite: false }), g); lq.renderOrder = 3;
    return g;
  }
  function createBoard(o) {
    o = o || {};
    var g = new THREE.Group(), w = o.w || 2.1, h = o.h || 1.15;
    var lines = o.lines || ["Acid + base → salt + water", "Do not taste. Do not guess.", "Measure."];
    var t = canvasTex(1024, 560, boardDraw(lines));
    var face = M(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }), g);
    var fr = rrShape(w + 0.12, h + 0.12, 0.01); fr.holes.push(rrPath(w, h, 0.002));
    M(Extrude(fr, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, curveSegments: 3 }), tex(texWood(61, "#8a5a32", "#4f3218"), 0.7), g, 0, 0, -0.012);
    M(new THREE.BoxGeometry(w, 0.025, 0.06), tex(texWood(61, "#8a5a32", "#4f3218"), 0.7), g, 0, -h / 2 - 0.05, 0.03);
    [[-0.5, "#f6f4ee"], [-0.42, "#f2c230"], [0.6, "#f6f4ee"]].forEach(function (c) { M(gRod([c[0], -h / 2 - 0.03, 0.03], [c[0] + 0.07, -h / 2 - 0.03, 0.035], 0.005, 6), std(c[1], 0.9), g); });
    tagPart(g, "board");
    g.setBoard = function (ls) { redraw(t, boardDraw(ls)); };
    return g;
  }
  function createPoster(texture, w, h, part) {
    var g = new THREE.Group();
    M(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: texture, roughness: 0.85, emissive: 0xffffff, emissiveMap: texture, emissiveIntensity: 0.3 }), g);
    var wood = sstd("#6b4421", 0.7);
    [h / 2 + 0.01, -h / 2 - 0.01].forEach(function (y) { M(gRod([-w / 2 - 0.02, y, 0.01], [w / 2 + 0.02, y, 0.01], 0.008, 8), wood, g); });
    tagPart(g, part || "poster");
    return g;
  }

  /* ================================================================ StoryStage dressing */
  function hide(o) { if (o) o.visible = false; }
  function collectPeople(api) { var s = []; Object.keys(api.people || {}).forEach(function (k) { s.push(api.people[k]); }); return s; }
  var LABX = 40;
  /* every shot is [camPos, lookAt] in world space; Set 1 at the origin, Set 2 at x = 40 */
  function allShots() {
    var X = LABX;
    return {
      yard: [[0, 2.4, 8.0], [0, 1.0, 0]],
      yardWide: [[0.2, 3.0, 10.5], [0.2, 1.1, -0.6]],
      soap: [[-0.95, 1.65, 1.35], [-0.85, 0.85, -0.35]],
      jerrycan: [[1.25, 1.2, 1.55], [0.75, 0.62, 0.05]],
      bottles: [[1.1, 1.35, 2.2], [0.95, 0.65, 0.1]],
      sack: [[-0.3, 1.15, 0.65], [0.05, 0.42, -0.95]],
      stove: [[-2.2, 1.35, 1.45], [-2.55, 0.5, -0.25]],
      stall: [[3.4, 1.75, 2.9], [3.0, 1.0, -0.5]],
      lab: [[X - 0.3, 2.2, 6.5], [X - 0.3, 1.2, -1.2]],
      bench: [[X - 0.4, 1.8, 1.4], [X - 0.4, 1.15, -2.3]],
      burette: [[X - 0.05, 1.5, -1.15], [X - 0.25, 1.4, -2.35]],
      board: [[X + 0.1, 1.95, 1.0], [X + 0.1, 1.95, -3.0]],
      chart: [[X - 2.55, 1.9, -0.6], [X - 2.55, 1.9, -3.0]],
      tubes: [[X + 1.05, 1.32, -1.35], [X + 1.0, 1.06, -2.2]],
      balance: [[X - 2.1, 1.38, -1.45], [X - 2.2, 1.05, -2.25]],
      vflask: [[X - 1.45, 1.35, -1.5], [X - 1.5, 1.1, -2.3]]
    };
  }
  function finish(api, props) { Object.keys(props).forEach(function (k) { if (props[k]) api.props[k] = props[k]; }); }
  function bakeEach(list) { list.forEach(function (g) { if (g) bake(g); }); }
  /* bake sub-groups that are props of their own first (they keep their bounds for rect/highlight), then the rest */
  function bakeParts(root, subs, keep) {
    subs.forEach(function (g) { if (g) { bake(g); g.userData.noBake = true; } });
    (keep || []).forEach(function (g) { if (g) g.userData.noBake = true; });
    bake(root);
  }

  /* Set 1: Mama Sade's soap yard at Bodija (market group, world origin), Mama Kemi's stall next door */
  function dressYard(api, o) {
    o = o || {};
    var Mk = api.props.market, P = api.props, out = {}, people = collectPeople(api);
    out.hidden = [];
    if (!o.keepMarketProps) Mk.children.forEach(function (c) { if (people.indexOf(c) < 0 && c !== P.mSign && c.visible) { c.visible = false; out.hidden.push(c); } });
    if (api.world && o.hideStockRoad !== false) api.world.children.forEach(function (c) { var pr = c.geometry && c.geometry.parameters; if (c.isMesh && pr && pr.width === 140 && pr.height === 3) { c.visible = false; out.hidden.push(c); } });
    var set = new THREE.Group(); set.name = "soap-yard-set"; Mk.add(set); out.set = set;
    if (P.mSign && o.sign !== false && api.sign) {
      var s = api.sign(o.signText || "MAMA SADE · BODIJA SOAP WORKS", "rgba(122,52,24,0.95)", "#fff", 0.32); s.position.set(-0.3, 3.05, 0.2); Mk.remove(P.mSign); Mk.add(s); P.mSign = s; out.sign = s;
    }
    // ground: laterite compound with a concrete work slab
    var gr = M(new THREE.PlaneGeometry(22, 13).rotateX(-Math.PI / 2), tex(texEarth(), 0.95), set, 0, 0.004, -1.5); gr.userData.partId = "ground";
    var slabG = Extrude(rrShape(4.2, 3.3, 0.05), { depth: 0.06, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, curveSegments: 3 }); slabG.rotateX(-Math.PI / 2);
    var slab = M(slabG, tex(texConcrete(), 0.9), set, -1.55, 0.0, -1.05);
    var Y0 = 0.07; // top of the slab
    // the shed: block wall behind, wooden posts, lean-to zinc roof
    var shed = new THREE.Group(); set.add(shed); out.shed = shed;
    M(new THREE.BoxGeometry(5.0, 2.9, 0.2), tex(texPlaster(), 0.9), shed, -1.3, 1.45, -2.8);
    var post = tex(texWood(71, "#7a5230", "#43301b"), 0.9);
    [[-3.55, -2.6], [0.45, -2.6], [-3.55, 0.45], [0.45, 0.45]].forEach(function (pp) { M(new THREE.BoxGeometry(0.1, pp[1] > 0 ? 2.38 : 2.75, 0.1), post, shed, pp[0], (pp[1] > 0 ? 2.38 : 2.75) / 2, pp[1]); });
    M(gPlank(4.2, 0.12, 0.08), post, shed, -1.55, 2.3, 0.45);
    var roof = M(gZinc(4.6, 3.6), tex(texZinc(), 0.55, { metalness: 0.45, side: THREE.DoubleSide }), shed, -1.55, 2.58, -1.08); roof.rotation.x = 0.13;
    // water drum + bucket by the wall
    var drum = createDrum(); drum.position.set(-3.2, Y0, -2.25); shed.add(drum);
    var bk = createBucket("#e0412b"); bk.position.set(-2.7, Y0, -2.35); shed.add(bk);
    tagPart(shed, "shed");
    // soap table (moulds, soft bars, black soap)
    out.table = createSoapTable({ soap: o.soap || "soft" }); out.table.position.set(-0.95, Y0, -0.55); set.add(out.table);
    out.soap = out.table.parts.soap; out.moulds = out.table.parts.moulds;
    // coal pot + soap pot + paddle
    out.stove = createCoalPot(); out.stove.position.set(-2.55, Y0, -0.25); set.add(out.stove);
    out.pot = out.stove.parts.pot; out.paddle = out.stove.parts.paddle;
    // caustic soda sack stamped PURE
    out.sack = createSack({ stamp: o.stamp == null ? "PURE" : o.stamp }); out.sack.position.set(0.05, Y0, -0.95); out.sack.rotation.y = 0.3; set.add(out.sack);
    // low bench with the three unlabelled containers: jerrycan, Kemi's bottle, plain water
    out.form = createTable({ w: 1.0, d: 0.32, h: 0.45, seed: 79, base: "#94683c", stretcher: false }); out.form.position.set(0.95, 0, 0.15); set.add(out.form); tagPart(out.form, "form");
    out.bottles = new THREE.Group(); set.add(out.bottles);   // rect("bottles") = the three unlabelled containers
    out.jerrycan = createJerrycan({ litres: o.litres || 25, level: o.level == null ? 0.72 : o.level }); out.jerrycan.position.set(0.66, 0.45, 0.15); out.jerrycan.rotation.y = -0.35; out.bottles.add(out.jerrycan);
    out.kemiBottle = createBottle({ kind: "glass", liquid: "#f4f1e3", part: "kemiBottle" }); out.kemiBottle.position.set(1.02, 0.45, 0.17); out.bottles.add(out.kemiBottle);
    out.water = createBottle({ kind: "pet", liquid: "#eaf4ff", part: "water", liquidOpacity: 0.3 }); out.water.position.set(1.26, 0.45, 0.13); out.bottles.add(out.water);
    // Mama Kemi's stall next door
    out.stall = createStall({}); out.stall.position.set(2.95, 0, -0.45); set.add(out.stall);
    // background: compound wall, neighbours' houses, trees
    var bgG = new THREE.Group(); set.add(bgG); bgG.userData.partId = "scenery";
    var cw = M(new THREE.BoxGeometry(16, 1.8, 0.2), tex(texBlocks(), 0.95), bgG, 0, 0.9, -5.6); cw.material.map.repeat.set(12, 1);
    var h1 = createHouse(4.2, 2.8, 3); h1.position.set(-5.8, 0, -4.0); h1.rotation.y = 0.15; bgG.add(h1);
    var h2 = createHouse(4.6, 3.0, 3); h2.position.set(5.6, 0, -4.4); h2.rotation.y = -0.2; bgG.add(h2);
    var t1 = createTree(5, 1.0); t1.position.set(4.6, 0, -2.4); bgG.add(t1);
    var t2 = createTree(9, 0.85); t2.position.set(-4.9, 0, -1.4); bgG.add(t2);
    out.scenery = bgG;
    bakeEach([shed, bgG, out.form]);
    bakeParts(out.stall, [out.stall.parts.bottles, out.stall.parts.bowls, out.stall.parts.umbrella]);
    bakeParts(out.table, [out.table.parts.moulds, out.table.parts.blackSoap]);
    // pellet stream for pour()
    var pn = 22, pgeo = new THREE.SphereGeometry(0.006, 6, 4); pgeo.scale(1, 0.6, 1);
    var stream = new THREE.InstancedMesh(pgeo, std("#f7f8f8", 0.35), pn); stream.visible = false; stream.frustumCulled = false; set.add(stream);
    var neckW = new V3(), mt = new THREE.Matrix4(), seeds = []; for (var i = 0; i < pn; i++) seeds.push(Math.random());
    var pouring = false;
    out.pour = function (on) { pouring = !!on; stream.visible = pouring; if (on) out.jerrycan.capOff(true); return out; };
    out.capOff = function (on) { out.jerrycan.capOff(on); return out; };
    out.setSoap = function (st) { out.table.setSoap(st); return out; };
    out.setLevel = function (f) { out.jerrycan.setLevel(f); return out; };
    // lift the sack in front of a person (L05 beat 1) / put it back
    var sackHome = { p: out.sack.position.clone(), r: out.sack.rotation.y, parent: set };
    out.liftSack = function (person) {
      if (!person) return out;
      person.add(out.sack); out.sack.position.set(0, 0.62, 0.32); out.sack.rotation.set(0, 0, 0); out.sack.scale.setScalar(0.8);
      if (person.set) person.set("work");
      return out;
    };
    out.putSack = function () { sackHome.parent.add(out.sack); out.sack.position.copy(sackHome.p); out.sack.rotation.set(0, sackHome.r, 0); out.sack.scale.setScalar(1); return out; };
    // spots: [x, 0, z] in market-group space; facing: rotation.y
    out.spots = { sade: [-0.95, 0.07, -1.2], kemi: [2.95, 0, -1.12], tobi: [1.6, 0, 0.85], uche: [2.1, 0, 0.7], ayo: [-1.85, 0, 1.2], sack: [0.45, 0, -0.55], pot: [-2.55, 0.07, 0.45] };
    out.facing = { sade: 0, kemi: 0, tobi: -0.55, uche: -0.45, ayo: 0.3 };
    out.shots = allShots();
    out.update = function (dt, t) {
      dt = Math.min(dt || 0, 0.05);
      out.stove.update(dt, t);
      if (pouring) {
        out.jerrycan.updateWorldMatrix(true, false); neckW.copy(out.jerrycan.userData.neckLocal).applyMatrix4(out.jerrycan.matrixWorld);
        set.worldToLocal(neckW);
        for (var k = 0; k < pn; k++) {
          var ph = (t * 1.6 + seeds[k]) % 1;
          mt.makeTranslation(neckW.x + (seeds[k] - 0.5) * 0.02, neckW.y + 0.45 * (1 - ph), neckW.z + (seeds[(k + 7) % pn] - 0.5) * 0.02);
          stream.setMatrixAt(k, mt);
        }
        stream.instanceMatrix.needsUpdate = true;
      }
    };
    out.update(0, 0);
    out.highlighter = function (scene) { return makeHighlighter(scene || set); };
    out.props = {
      jerrycan: out.jerrycan, cap: out.jerrycan.parts.cap, sack: out.sack, stamp: out.sack, pellets: out.sack.parts.pellets,
      stall: out.stall, kemiBottles: out.stall.parts.bottles, ogi: out.stall.parts.bowls, umbrella: out.stall.parts.umbrella,
      kemiBottle: out.kemiBottle, water: out.water, form: out.form, bottles: out.bottles,
      soap: out.soap, moulds: out.moulds, soapTable: out.table, blackSoap: out.table.parts.blackSoap,
      stove: out.stove, pot: out.pot, paddle: out.paddle, shed: shed, yard: set
    };
    finish(api, out.props);
    return out;
  }

  /* Set 2: the school chemistry laboratory (lab group at world x = 40, bench top y = 0.99) */
  function dressLab(api, o) {
    o = o || {};
    var L = api.props.lab, P = api.props, out = {}, people = collectPeople(api), TY = 0.99;
    out.hidden = [];
    if (!o.keepLabProps) {
      [P.balance, P.burette, P.flask, P.vflask, P.bench].forEach(function (x) { if (x && x.visible) { hide(x); out.hidden.push(x); } });
      L.children.forEach(function (c) { if (c.isGroup && people.indexOf(c) < 0 && Math.abs(c.position.y - TY) < 0.01 && c.position.x > 1.4 && c.position.x < 2.6 && c.visible) { c.visible = false; out.hidden.push(c); } });
    }
    if (P.lSign && o.sign !== false && api.sign) {
      var s = api.sign(o.signText || "SCHOOL CHEMISTRY LABORATORY", "rgba(31,79,156,0.95)", "#fff", 0.36); s.position.set(-0.4, 3.45, -3.05); L.remove(P.lSign); L.add(s); P.lSign = s; out.sign = s;
    }
    var set = new THREE.Group(); set.name = "chem-lab-set"; L.add(set); out.set = set;
    M(new THREE.PlaneGeometry(11.6, 6.4).rotateX(-Math.PI / 2), tex(texTerrazzo(), 0.55), set, 0, 0.016, 0).userData.partId = "floor";
    out.bench = createLabBench({ w: 5, d: 1.1 }); out.bench.position.set(-0.5, 0, -2.3); set.add(out.bench);
    // apparatus on the bench (left → right): balance, volumetric flask + beaker + funnel, titration set, pipette, indicators, rack, wash bottle, sample
    out.balance = createBalance({ text: o.balanceText || "0.00 g" }); out.balance.position.set(-2.2, TY, -2.25); set.add(out.balance);
    out.vflask = createVolFlask({ fill: o.vfill == null ? 1 : o.vfill }); out.vflask.position.set(-1.55, TY, -2.3); set.add(out.vflask);
    out.beaker = createBeaker(0.05); out.beaker.position.set(-1.32, TY, -2.18); set.add(out.beaker); tagPart(out.beaker, "beaker");
    out.titration = createTitrationSet({ reading: o.reading == null ? 0 : o.reading, flaskColour: o.flaskColour || "#f2d22e", endColour: o.endColour || "#f08a24" });
    out.titration.position.set(-0.3, TY, -2.25); set.add(out.titration);
    out.burette = out.titration.parts.burette; out.flask = out.titration.parts.flask; out.tile = out.titration.parts.tile; out.tap = out.titration.parts.tap;
    out.pipette = createPipette(); out.pipette.position.set(0.1, TY, -1.98); out.pipette.rotation.y = 0.12; set.add(out.pipette);
    out.indicators = new THREE.Group(); set.add(out.indicators);
    var mo = createDropperBottle("#202020"); mo.position.set(0.48, TY, -2.3); out.indicators.add(mo);
    var pp = createDropperBottle("#202020"); pp.position.set(0.55, TY, -2.4); out.indicators.add(pp);
    tagPart(out.indicators, "indicator");
    out.tubes = createTubeRack({ n: 5, colours: o.tubes }); out.tubes.position.set(1.0, TY, -2.2); set.add(out.tubes);
    out.washBottle = createWashBottle(); out.washBottle.position.set(1.42, TY, -2.4); set.add(out.washBottle); tagPart(out.washBottle, "washBottle");
    out.sample = createJerrycan({ litres: 2, level: 0.6 }); out.sample.position.set(1.62, TY, -2.05); out.sample.rotation.y = -0.5; set.add(out.sample); tagPart(out.sample, "sample");
    // stools
    out.stools = new THREE.Group(); set.add(out.stools);
    [[-2.45, -1.35], [-1.6, -1.25], [2.35, -1.3]].forEach(function (p) { var st = createStool({}); st.position.set(p[0], 0, p[1]); st.rotation.y = p[0]; out.stools.add(st); });
    tagPart(out.stools, "stools");
    // back wall: chalkboard, indicator chart, periodic table, reagent shelf
    out.board = createBoard({ lines: o.boardLines }); out.board.position.set(0.1, 1.95, -3.07); set.add(out.board);
    out.chart = createPoster(texChart(), 0.62, 0.78, "chart"); out.chart.position.set(-2.55, 1.9, -3.08); set.add(out.chart);
    out.ptable = createPoster(texPeriodic(), 0.9, 0.53, "periodicTable"); out.ptable.position.set(-4.3, 2.0, -3.08); set.add(out.ptable);
    var shelf = new THREE.Group(); shelf.position.set(-4.4, 1.3, -2.95); set.add(shelf);
    M(gPlank(1.2, 0.22, 0.025), tex(texWood(83, "#8a5a32", "#4f3218"), 0.7), shelf, 0, 0, 0);
    for (var i = 0; i < 5; i++) {
      var rb = new THREE.Group(); rb.position.set(-0.45 + i * 0.22, 0.025, 0); shelf.add(rb);
      M(gLathe([[0.0004, 0], [0.04, 0], [0.042, 0.005], [0.042, 0.11], [0.022, 0.14], [0.016, 0.16], [0.0004, 0.16]], 16), sstd(i % 2 ? "#6a3510" : "#dde5e8", 0.2, 0, { transparent: i % 2 === 0, opacity: 0.7 }), rb);
      M(gLathe([[0.0004, 0], [0.019, 0], [0.019, 0.025], [0.0004, 0.027]], 12), sstd("#1f1f1f", 0.5), rb, 0, 0.155, 0);
      M(new THREE.PlaneGeometry(0.05, 0.035), sstd("#fbf7ec", 0.8), rb, 0, 0.06, 0.0425);
    }
    tagPart(shelf, "shelf");
    bakeEach([out.bench, out.stools, shelf, out.chart, out.ptable, out.indicators, out.washBottle, out.pipette]);
    out.spots = { ayo: [-1.15, 0, -1.4], tobi: [0.55, 0, -1.3], uche: [1.45, 0, -1.15], kemi: [2.25, 0, -0.95], sade: [-1.9, 0, -0.9], ayoBoard: [-1.0, 0, -2.6], ayoBalance: [-2.1, 0, -1.5] };
    out.facing = { ayo: 0.15, tobi: -0.1, uche: -0.3, kemi: -0.45, sade: 0.3, ayoBoard: 0.4, ayoBalance: 0 };
    out.shots = allShots();
    out.setBalance = function (txt) { out.balance.setText(txt); return out; };
    out.showBoat = function (on, pellets) { out.balance.showBoat(on, pellets); return out; };
    out.setBoard = function (lines) { out.board.setBoard(lines); return out; };
    out.setTubes = function (arr) { out.tubes.setTubes(arr); return out; };
    out.setTube = function (i, c) { out.tubes.setTube(i, c); return out; };
    out.setLevel = function (r) { out.titration.setLevel(r); return out; };
    out.setFlask = function (c, end) { out.titration.setFlask(c, end); return out; };
    out.runTitre = function (to, opt) { out.titration.runTitre(to, opt); return out; };
    out.drip = function (on) { out.titration.drip(on); return out; };
    out.resetTitration = function (r) { out.titration.reset(r); return out; };
    out.fillVflask = function (f) { out.vflask.fill(f); return out; };
    out.reading = function () { return out.titration.reading(); };
    out.update = function (dt, t) { out.titration.update(dt, t); };
    out.highlighter = function (scene) { return makeHighlighter(scene || set); };
    out.props = {
      bench: out.bench, burette: out.burette, flask: out.flask, tile: out.tile, tap: out.tap, titrationSet: out.titration,
      board: out.board, chart: out.chart, tubes: out.tubes, balance: out.balance, vflask: out.vflask, pipette: out.pipette,
      indicator: out.indicators, washBottle: out.washBottle, sample: out.sample, beaker: out.beaker, stools: out.stools,
      "tube-1": out.tubes.parts["tube-1"], "tube-2": out.tubes.parts["tube-2"], "tube-3": out.tubes.parts["tube-3"], "tube-4": out.tubes.parts["tube-4"], "tube-5": out.tubes.parts["tube-5"]
    };
    finish(api, out.props);
    return out;
  }

  /* ================================================================ cast */
  /* cast(api, yard, lab, opts): sade = ngozi, kemi = cust2 (restyled), new tobi / uche / ayo; cust1 + amaka hidden.
     Alias keys (sade, kemi) are NON-enumerable on api.people, so StoryStage updates each person once per frame
     (a plain `api.people.sade = api.people.ngozi` would animate Mama Sade twice as fast). */
  function cast(api, yard, lab, o) {
    o = o || {};
    var SS = global.StoryStage, P = (SS && SS.person) || api.person, people = api.people, Mk = api.props.market, L = api.props.lab;
    function alias(k, v) { Object.defineProperty(people, k, { value: v, enumerable: false, configurable: true, writable: true }); }
    var c = {};
    function put(p, where, key) {
      var set = where === "lab" ? lab : yard, grp = where === "lab" ? L : Mk;
      if (!set || !p) return p;
      grp.add(p); var sp = set.spots[key]; if (sp) p.position.set(sp[0], sp[1] || 0, sp[2]);
      p.rotation.set(0, set.facing[key] || 0, 0); p.userData.faceTarget = null; p.userData.target = null; if (p.set) p.set("idle");
      p.userData.where = where;
      return p;
    }
    c.sade = people.ngozi; alias("sade", c.sade); if (yard) put(c.sade, "yard", "sade");
    c.kemi = people.cust2; alias("kemi", c.kemi);
    if (c.kemi) {
      var nt = texAnkara(o.kemiC1 || "#e46f1f", o.kemiC2 || "#1f4f9c", o.kemiC3 || "#fff4e0", 57);
      c.kemi.traverse(function (m) { if (m.isMesh && m.material && m.material.map) { m.material.map = nt; m.material.needsUpdate = true; } });
      if (yard) put(c.kemi, "yard", "kemi");
    }
    if (people.cust1) people.cust1.visible = false;
    if (people.amaka) people.amaka.visible = false;
    if (P) {
      c.tobi = P({ skin: "#6e4630", outfit: o.uniform || "#2f7d3c", wrapper: true, hair: "bun" });
      var collar = new THREE.Mesh(gLathe([[0.185, 0], [0.15, 0.045], [0.1, 0.075], [0.085, 0.08]], 16), std("#f6f6f2", 0.7, 0, { side: THREE.DoubleSide }));
      collar.position.y = 1.555; collar.scale.z = 0.8; c.tobi.userData.body.add(collar);
      c.uche = P({ skin: "#4a2e1f", outfit: "#f4f6f8", pants: "#b59a62", hair: "short" });
      c.ayo = P({ skin: "#3d2618", outfit: "#2b6cb0", pants: "#2b3446", coat: true, goggles: true, hair: "short" });
      people.tobi = c.tobi; people.uche = c.uche; people.ayo = c.ayo;
      var start = o.start || (yard ? "yard" : "lab");
      put(c.tobi, start, "tobi"); put(c.uche, start, "uche"); put(c.ayo, lab ? "lab" : "yard", "ayo");
    }
    /* move(name, "yard" | "lab", spotKey?) reparents a cast member into a set at its spot */
    c.move = function (name, where, key) { return put(people[name] || c[name], where, key || name); };
    c.toLab = function (name, key) { return c.move(name, "lab", key); };
    c.toYard = function (name, key) { return c.move(name, "yard", key); };
    return c;
  }

  /* ================================================================ counting */
  function triangles(obj) {
    var n = 0;
    obj.traverseVisible(function (o) {
      if (!o.isMesh || !o.geometry) return;
      var gg = o.geometry, t = (gg.index ? gg.index.count : gg.attributes.position.count) / 3;
      n += o.isInstancedMesh ? t * o.count : t;
    });
    return Math.round(n);
  }
  function drawCalls(obj) { var n = 0; obj.traverseVisible(function (o) { if (o.isMesh || o.isSprite) n++; }); return n; }

  function q1(fn) { return function (o) { var a = arguments; return withQ(o && o.quality, function () { return fn.apply(null, a); }); }; }
  function q2(fn) { return function (api, o) { var a = arguments; return withQ(o && o.quality, function () { var out = fn.apply(null, a); out.quality = QL ? "low" : "high"; return out; }); }; }

  global.SoapWorksProps = {
    version: 1,
    quality: function (q) { return resolveQ(q === "auto" ? undefined : q) ? "low" : "high"; },
    createJerrycan: q1(createJerrycan), createSack: q1(createSack), createBottle: q1(createBottle),
    createSoapTable: q1(createSoapTable), createCoalPot: q1(createCoalPot), createStall: q1(createStall),
    createUmbrella: q1(createUmbrella), createTable: q1(createTable), createPaddle: q1(createPaddle),
    createTitrationSet: q1(createTitrationSet), createConical: q1(createConical), createBalance: q1(createBalance),
    createVolFlask: q1(createVolFlask), createPipette: q1(createPipette), createTubeRack: q1(createTubeRack),
    createStool: q1(createStool), createLabBench: q1(createLabBench), createBoard: q1(createBoard),
    createChart: function (o) { return withQ(o && o.quality, function () { return createPoster(texChart(), 0.62, 0.78, "chart"); }); },
    dressYard: q2(dressYard), dressLab: q2(dressLab), cast: cast,
    shots: allShots,
    makeHighlighter: makeHighlighter, tagPart: tagPart, bake: bake,
    triangles: triangles, drawCalls: drawCalls
  };
})(window);
