/* =========================================================
   StudyPipe · SachetFactoryProps v1 — reusable 3D story-world props for
   SS3 Chemistry Qualitative Analysis ("The Rusty Sachet at Mallam Audu's
   Pure Water Factory", Sabon Gari, Kaduna + Mama Ngozi's Honey Stall +
   Mr Eze's School Chemistry Laboratory).

   Classic IIFE (no modules), 100% offline, uses window.THREE only.
   Scale: 1 unit = 1 metre, y up (StoryStage scale: people ≈ 1.8 m tall,
   lab bench top y = 0.99 in lab-local space). Every prop stands on y = 0
   at its own origin; fronts face +z.

   window.SachetFactoryProps:
     createWaterTank(opts)    Blue HDPE ribbed overhead tank ("AUDU PURE WATER")
                              on galvanized steel trestle stand + outlet pipe & brass tap
     createSachetCrate(opts)  Slotted plastic crate packed with plump translucent
                              pure-water sachets (clear or rusty-brown Fe³⁺ stained)
     createPowderSack(opts)   Deformed woven PP sack ("TREATMENT POWDER") with rolled
                              cuff heaped with white crystalline powder + scoop
     createHoneyStall(opts)   Mama Ngozi's stall: plank table, pleated Ankara skirt,
                              striped umbrella, 4 labelled glass honey jars, stool
     createLabStation(opts)   Lab bench station: wooden test-tube rack (Cu²⁺/Fe²⁺/Fe³⁺/
                              white ppt), labelled reagent bottles (NaOH, NH₃, HCl, BaCl₂),
                              animated Bunsen burner, qualitative analysis chalkboard
     dressFactory(api, opts)  StoryStage Set 1 -> Audu's factory + drainage channel + Honey Stall
     dressLab(api, opts)      StoryStage Set 2 -> Mr Eze's SS3 School Chemistry Lab
     makeHighlighter(scene), tagPart, bake, shots, triangles, drawCalls, quality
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
    var w = global.innerWidth || 1024, h = global.innerHeight || 768;
    var mem = global.navigator && global.navigator.deviceMemory;
    return Math.min(w, h) < 600 || (mem != null && mem <= 4);
  }
  function resolveQ(q) {
    if (q === "low") return true;
    if (q === "high") return false;
    if (q == null && QD > 0) return QL;
    return autoLow();
  }
  function withQ(q, fn) {
    var prev = QL; QL = resolveQ(q); QD++;
    try { return fn(); } finally { QD--; QL = prev; }
  }
  function S(high, low) { return QL ? low : high; }

  /* ================================================================ helpers */
  function rng(seed) {
    var s = (seed || 1) >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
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
    if (opts.repeat) {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(opts.repeat[0], opts.repeat[1]);
    }
    t.userData = { canvas: c, draw: draw };
    return t;
  }
  function redraw(t, draw) {
    var c = t.userData.canvas, g = c.getContext("2d");
    g.clearRect(0, 0, c.width, c.height);
    draw(g, c.width, c.height);
    t.needsUpdate = true;
  }
  function std(color, rough, metal, extra) {
    var o = { color: color, roughness: rough == null ? 0.6 : rough, metalness: metal || 0 };
    if (extra) for (var k in extra) o[k] = extra[k];
    return new THREE.MeshStandardMaterial(o);
  }
  function tex(map, rough, extra) {
    var o = { map: map, roughness: rough == null ? 0.7 : rough };
    if (extra) for (var k in extra) o[k] = extra[k];
    return new THREE.MeshStandardMaterial(o);
  }
  function glassMat(tint, op) {
    return new THREE.MeshPhysicalMaterial({
      color: tint || 0xffffff, roughness: 0.08, metalness: 0,
      transparent: true, opacity: op == null ? 0.3 : op,
      clearcoat: 1, depthWrite: false, side: THREE.DoubleSide
    });
  }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function v3(a) { return Array.isArray(a) ? new V3(a[0], a[1], a[2]) : a; }
  function sgnpow(x, p) { return (x < 0 ? -1 : 1) * Math.pow(Math.abs(x), p); }

  function tagPart(obj, key) {
    if (!obj) return obj;
    obj.userData.partId = key;
    obj.traverse(function (c) { if (!c.userData.partId) c.userData.partId = key; });
    return obj;
  }
  function attachCompat(g, parts, updateFn, setStateFn) {
    var up = updateFn || function () {};
    var st = setStateFn || function () {};
    g.userData.parts = parts; g.userData.update = up; g.userData.setState = st;
    g.group = g; g.parts = parts; g.tick = up; g.update = up; g.setState = st;
    return g;
  }
  function makeHighlighter(scene) {
    var saved = [];
    function clear() {
      for (var i = 0; i < saved.length; i++) saved[i].mesh.material = saved[i].orig;
      saved.length = 0;
    }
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

  /* ================================================================ geometry */
  function gLathe(profile, segs, phi0, phiLen) {
    segs = segs || 22; if (QL) segs = Math.max(6, Math.round(segs * 0.55));
    var pts = profile.map(function (p) { return new THREE.Vector2(Math.max(0.0004, p[0]), p[1]); });
    return new THREE.LatheGeometry(pts, segs, phi0 == null ? Math.PI : phi0, phiLen || TAU);
  }
  function gTube(pts, r, segs, rad, closed) {
    var curve = new THREE.CatmullRomCurve3(pts.map(v3), !!closed);
    segs = segs || 20; rad = rad || 8;
    if (QL) { segs = Math.max(4, Math.round(segs * 0.5)); rad = Math.max(4, Math.round(rad * 0.65)); }
    return new THREE.TubeGeometry(curve, segs, r, rad, !!closed);
  }
  var _up = new V3(0, 1, 0);
  function gRod(a, b, r, seg, r2) {
    a = v3(a); b = v3(b);
    var d = new V3().subVectors(b, a), len = d.length();
    if (len < 1e-5) len = 1e-5;
    seg = seg || 8; if (QL) seg = Math.max(5, Math.round(seg * 0.65));
    var g = new THREE.CylinderGeometry(r2 == null ? r : r2, r, len, seg, 1, false);
    var q = new THREE.Quaternion().setFromUnitVectors(_up, d.clone().normalize());
    g.applyMatrix4(new THREE.Matrix4().compose(a.clone().addScaledVector(d, 0.5), q, new V3(1, 1, 1)));
    return g;
  }
  function Extrude(shape, o) {
    var q = {}; for (var k in o) q[k] = o[k];
    q.curveSegments = QL ? Math.max(3, Math.round((o.curveSegments || 8) * 0.5)) : (o.curveSegments || 8);
    if (q.bevelEnabled !== false && q.bevelSegments == null) q.bevelSegments = QL ? 1 : 2;
    return new THREE.ExtrudeGeometry(shape, q);
  }
  function rrect(target, w, h, r, cx, cy) {
    cx = cx || 0; cy = cy || 0; var x = cx - w / 2, y = cy - h / 2;
    r = Math.min(r, w / 2.2, h / 2.2);
    target.moveTo(x + r, y); target.lineTo(x + w - r, y); target.quadraticCurveTo(x + w, y, x + w, y + r);
    target.lineTo(x + w, y + h - r); target.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    target.lineTo(x + r, y + h); target.quadraticCurveTo(x, y + h, x, y + h - r);
    target.lineTo(x, y + r); target.quadraticCurveTo(x, y, x + r, y);
    return target;
  }
  function rrShape(w, h, r, cx, cy) { return rrect(new THREE.Shape(), w, h, r, cx, cy); }
  function rrPath(w, h, r, cx, cy) { return rrect(new THREE.Path(), w, h, r, cx, cy); }
  function circlePath(cx, cy, r) { var p = new THREE.Path(); p.absarc(cx, cy, r, 0, TAU, true); return p; }
  function gPlank(len, w, t, r) {
    var g = Extrude(rrShape(w, t, Math.min(r || 0.004, t / 3), 0, t / 2), { depth: len, bevelEnabled: false, curveSegments: 3 });
    g.translate(0, 0, -len / 2); g.rotateY(Math.PI / 2);
    return g;
  }
  function gZinc(w, d) {
    var gg = new THREE.PlaneGeometry(w, d, S(64, 32), 1), p = gg.attributes.position;
    for (var i = 0; i < p.count; i++) p.setZ(i, 0.012 * Math.sin(p.getX(i) * TAU / 0.085));
    gg.computeVertexNormals(); gg.rotateX(-Math.PI / 2);
    return gg;
  }
  function M(geo, mat, parent, x, y, z, rx, ry, rz) {
    var m = new THREE.Mesh(geo, mat);
    m.position.set(x || 0, y || 0, z || 0);
    if (rx || ry || rz) m.rotation.set(rx || 0, ry || 0, rz || 0);
    if (parent) parent.add(m);
    return m;
  }

  /* ================================================================ merge / bake */
  function mergeGeos(list) {
    var parts = [], total = 0;
    list.forEach(function (g) {
      var ng = g.index ? g.toNonIndexed() : g;
      if (!ng.attributes.normal) ng.computeVertexNormals();
      parts.push(ng); total += ng.attributes.position.count;
    });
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
  function mkey(args) {
    return Array.prototype.map.call(args, function (a) {
      if (a && typeof a === "object") {
        if (a.uuid) return a.uuid;
        return Object.keys(a).map(function (k) {
          var v = a[k];
          return k + "=" + (v && v.uuid ? v.uuid : v && v.isColor ? v.getHexString() : v);
        }).join(",");
      }
      return String(a);
    }).join("|");
  }
  function sstd() { var a = arguments; return cmat("s|" + mkey(a), function () { return std.apply(null, a); }); }
  function stex() { var a = arguments; return cmat("t|" + mkey(a), function () { return tex.apply(null, a); }); }
  function sglass() { var a = arguments; return cmat("g|" + mkey(a), function () { return glassMat.apply(null, a); }); }

  /* ================================================================ textures */
  var TEX = {};
  function once(key, make) { return TEX[key] || (TEX[key] = make()); }
  function speckle(g, w, h, cols, n, seed, size, alpha) {
    var r = rng(seed);
    for (var i = 0; i < n; i++) {
      g.fillStyle = cols[Math.floor(r() * cols.length)];
      g.globalAlpha = (alpha || 0.25) + r() * 0.45;
      var s = (size || 2) * (0.35 + r());
      g.beginPath(); g.arc(r() * w, r() * h, s, 0, TAU); g.fill();
    }
    g.globalAlpha = 1;
  }
  function grain(g, w, h, dark, n, seed) {
    var r = rng(seed); g.strokeStyle = dark;
    for (var i = 0; i < n; i++) {
      g.globalAlpha = 0.12 + r() * 0.28; g.lineWidth = 0.6 + r() * 1.5;
      var y = r() * h, a = r() * 6, f = 0.01 + r() * 0.03;
      g.beginPath();
      for (var x = 0; x <= w; x += 8) g.lineTo(x, y + Math.sin(x * f + a) * (2 + r() * 2));
      g.stroke();
    }
    g.globalAlpha = 1;
  }

  function texEarth() {
    return once("sf_earth", function () {
      return canvasTex(512, 512, function (g, w, h) {
        g.fillStyle = "#b37345"; g.fillRect(0, 0, w, h);
        var r = rng(103);
        for (var i = 0; i < 24; i++) {
          var gx = r() * w, gy = r() * h, gr = g.createRadialGradient(gx, gy, 2, gx, gy, 38 + r() * 88);
          gr.addColorStop(0, "rgba(130,68,32,0.32)"); gr.addColorStop(1, "rgba(130,68,32,0)");
          g.fillStyle = gr; g.fillRect(0, 0, w, h);
        }
        speckle(g, w, h, ["#884d2a", "#d19360", "#6c3b20", "#deb082", "#8e8275"], 2400, 105, 1.6, 0.2);
      }, { repeat: [7, 4] });
    });
  }
  function texConcrete() {
    return once("sf_conc", function () {
      return canvasTex(512, 256, function (g, w, h) {
        g.fillStyle = "#9c988f"; g.fillRect(0, 0, w, h);
        speckle(g, w, h, ["#7e7a72", "#b5b1a8", "#8f7d6b", "#6b665e"], 1800, 121, 1.3, 0.2);
        var r = rng(123);
        g.fillStyle = "rgba(148,72,30,0.16)";
        for (var i = 0; i < 6; i++) { g.beginPath(); g.ellipse(r() * w, r() * h, 18 + r() * 36, 10 + r() * 20, r() * 3, 0, TAU); g.fill(); }
      }, { repeat: [2, 2] });
    });
  }
  function texWood(seed, base, dark) {
    return once("sf_wood|" + seed + base + dark, function () {
      return canvasTex(256, 256, function (g, w, h) {
        g.fillStyle = base || "#9b6b3e"; g.fillRect(0, 0, w, h);
        grain(g, w, h, dark || "#58371a", 65, seed || 17);
        speckle(g, w, h, [dark || "#58371a", "#c99b68"], 260, (seed || 17) + 3, 1.2, 0.14);
      });
    });
  }
  function texPlaster() {
    return once("sf_plaster", function () {
      return canvasTex(512, 256, function (g, w, h) {
        g.fillStyle = "#dfd2b8"; g.fillRect(0, 0, w, h);
        speckle(g, w, h, ["#c7b89c", "#ece2cb", "#a79276"], 1600, 131, 1.8, 0.18);
        var gr = g.createLinearGradient(0, h * 0.65, 0, h);
        gr.addColorStop(0, "rgba(110,72,42,0)"); gr.addColorStop(1, "rgba(110,72,42,0.34)");
        g.fillStyle = gr; g.fillRect(0, h * 0.65, w, h * 0.35);
      });
    });
  }
  function texBlocks() {
    return once("sf_blocks", function () {
      return canvasTex(256, 256, function (g, w, h) {
        g.fillStyle = "#9e988c"; g.fillRect(0, 0, w, h);
        g.strokeStyle = "#767065"; g.lineWidth = 3;
        for (var y = 0; y < h; y += 32) {
          g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
          var off = (y / 32) % 2 ? 32 : 0;
          for (var x = off; x < w; x += 64) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 32); g.stroke(); }
        }
        speckle(g, w, h, ["#7d786f", "#bab4a8"], 500, 141, 1.3, 0.18);
      }, { repeat: [10, 1] });
    });
  }
  function texZinc() {
    return once("sf_zinc", function () {
      return canvasTex(256, 256, function (g, w, h) {
        g.fillStyle = "#9aa1a8"; g.fillRect(0, 0, w, h);
        var r = rng(151);
        for (var i = 0; i < 40; i++) {
          g.fillStyle = i % 3 ? "rgba(148,74,34,0.22)" : "rgba(220,226,232,0.22)";
          g.fillRect(r() * w, r() * h, 6 + r() * 18, 20 + r() * 60);
        }
        speckle(g, w, h, ["#7d4322", "#6e757c", "#c6ccd2"], 700, 153, 1.4, 0.2);
      }, { repeat: [3, 2] });
    });
  }
  function texTerrazzo() {
    return once("sf_terrazzo", function () {
      return canvasTex(512, 512, function (g, w, h) {
        g.fillStyle = "#d9d4c8"; g.fillRect(0, 0, w, h);
        speckle(g, w, h, ["#6c6a64", "#9a9488", "#efeae0", "#b59b78", "#4d565f"], 1800, 161, 2.5, 0.45);
        g.strokeStyle = "#b5afa2"; g.lineWidth = 2;
        for (var i = 0; i <= w; i += 128) {
          g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke();
          g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke();
        }
      }, { repeat: [4, 2.5] });
    });
  }
  function texCabinet() {
    return once("sf_cab", function () {
      return canvasTex(512, 128, function (g, w, h) {
        g.fillStyle = "#8a5c32"; g.fillRect(0, 0, w, h);
        grain(g, w, h, "#5a391b", 40, 171);
        g.strokeStyle = "#482c12"; g.lineWidth = 3;
        var n = 6, cw = w / n;
        for (var i = 0; i < n; i++) {
          g.strokeRect(i * cw + 6, 8, cw - 12, h - 16);
          g.fillStyle = "#c8ccd0"; g.fillRect(i * cw + cw - 20, h * 0.42, 6, 22);
        }
      });
    });
  }
  function texFoliage() {
    return once("sf_foliage", function () {
      return canvasTex(128, 128, function (g, w, h) {
        g.fillStyle = "#3c6b32"; g.fillRect(0, 0, w, h);
        speckle(g, w, h, ["#284d22", "#558c42", "#6ea64f", "#2f5727"], 400, 181, 3.2, 0.45);
      });
    });
  }

  /* Blue HDPE overhead water tank texture with "AUDU PURE WATER" stencil */
  function texWaterTank(label) {
    label = label || "AUDU PURE WATER";
    return once("sf_tank|" + label, function () {
      return canvasTex(1024, 512, function (g, w, h) {
        var gr = g.createLinearGradient(0, 0, 0, h);
        gr.addColorStop(0, "#1457a8"); gr.addColorStop(0.5, "#1967c2"); gr.addColorStop(1, "#0f468a");
        g.fillStyle = gr; g.fillRect(0, 0, w, h);
        // subtle HDPE specular flecks + dusty lower weathering
        speckle(g, w, h, ["#2e82de", "#0d3e7a", "#4fa0f2"], 1200, 201, 1.5, 0.15);
        var dust = g.createLinearGradient(0, h * 0.78, 0, h);
        dust.addColorStop(0, "rgba(145,90,48,0)"); dust.addColorStop(1, "rgba(145,90,48,0.28)");
        g.fillStyle = dust; g.fillRect(0, h * 0.78, w, h * 0.22);
        // white stencil band on the front (u ≈ 0.5 faces +z when Lathe phi0 = Math.PI)
        var cx = w * 0.5, cy = h * 0.52;
        g.fillStyle = "rgba(255,255,255,0.92)";
        g.fillRect(cx - 210, cy - 68, 420, 6);
        g.fillRect(cx - 210, cy + 62, 420, 6);
        g.textAlign = "center"; g.textBaseline = "middle";
        g.font = "900 46px Arial, sans-serif";
        g.fillText(label, cx, cy - 16);
        g.font = "700 22px Arial, sans-serif";
        g.fillStyle = "#d9ecff";
        g.fillText("SABON GARI · KADUNA · 2000L", cx, cy + 30);
        // water droplet emblem on sides
        [w * 0.15, w * 0.85].forEach(function (dx) {
          g.fillStyle = "rgba(255,255,255,0.25)";
          g.beginPath(); g.moveTo(dx, cy - 40);
          g.bezierCurveTo(dx + 28, cy + 5, dx + 24, cy + 40, dx, cy + 40);
          g.bezierCurveTo(dx - 24, cy + 40, dx - 28, cy + 5, dx, cy - 40);
          g.fill();
        });
      });
    });
  }

  /* Pure water sachet film print */
  function texSachet(rusty) {
    return once("sf_sachet|" + (rusty ? "r" : "c"), function () {
      return canvasTex(256, 256, function (g, w, h) {
        g.fillStyle = rusty ? "rgba(218,162,118,0.48)" : "rgba(216,242,255,0.34)";
        g.fillRect(0, 0, w, h);
        if (rusty) {
          // rusty Fe(OH)3 stain concentrated along lower seam & corners
          var rg = g.createRadialGradient(w * 0.52, h * 0.65, 10, w * 0.5, h * 0.62, 110);
          rg.addColorStop(0, "rgba(148,58,18,0.72)");
          rg.addColorStop(0.55, "rgba(176,84,32,0.42)");
          rg.addColorStop(1, "rgba(190,115,60,0.08)");
          g.fillStyle = rg; g.fillRect(0, 0, w, h);
          speckle(g, w, h, ["#8a3410", "#b8551e", "#6e270b"], 180, 211, 2.2, 0.35);
        }
        // crisp blue sachet print
        g.strokeStyle = "#0e5ca8"; g.lineWidth = 4;
        g.strokeRect(26, 44, w - 52, h - 88);
        g.fillStyle = "#0b4c8c"; g.textAlign = "center"; g.textBaseline = "middle";
        g.font = "900 26px Arial, sans-serif"; g.fillText("AUDU", w / 2, h * 0.38);
        g.font = "700 18px Arial, sans-serif"; g.fillText("PURE WATER", w / 2, h * 0.51);
        g.font = "600 13px Arial, sans-serif"; g.fillText("50 cl · NAFDAC", w / 2, h * 0.64);
      });
    });
  }

  /* Woven polypropylene sack with "TREATMENT POWDER" stencil */
  function texPowderSack(label, stamp) {
    label = label || "TREATMENT POWDER";
    stamp = stamp == null ? "25 KG · WATER GRADE" : stamp;
    return once("sf_sack|" + label + "|" + stamp, function () {
      return canvasTex(512, 512, function (g, w, h) {
        g.fillStyle = "#ede6d6"; g.fillRect(0, 0, w, h);
        // woven PP cross-hatch fibres
        g.strokeStyle = "rgba(165,152,130,0.42)"; g.lineWidth = 1.6;
        for (var i = 0; i < w; i += 6) {
          g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke();
          g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke();
        }
        speckle(g, w, h, ["#d4c8b0", "#faf6ec", "#b8aa90"], 900, 221, 1.4, 0.22);
        // factory woven red & blue bands
        g.fillStyle = "#1b5ea8"; g.fillRect(0, h * 0.14, w, 12); g.fillRect(0, h * 0.84, w, 12);
        g.fillStyle = "#c9382b"; g.fillRect(0, h * 0.17, w, 5); g.fillRect(0, h * 0.81, w, 5);
        // stencil on front face (u ≈ 0.5)
        var cx = w * 0.5, cy = h * 0.48;
        g.fillStyle = "#183f6e"; g.textAlign = "center"; g.textBaseline = "middle";
        var parts = label.split(" ");
        if (parts.length > 1) {
          g.font = "900 34px Arial, sans-serif";
          g.fillText(parts[0], cx, cy - 36);
          g.fillText(parts.slice(1).join(" "), cx, cy + 4);
        } else {
          g.font = "900 36px Arial, sans-serif";
          g.fillText(label, cx, cy - 16);
        }
        // red boxed stamp
        if (stamp) {
          g.strokeStyle = "#b82d24"; g.lineWidth = 4;
          g.strokeRect(cx - 115, cy + 36, 230, 38);
          g.fillStyle = "#b82d24"; g.font = "800 17px Arial, sans-serif";
          g.fillText(stamp, cx, cy + 56);
        }
      });
    });
  }

  /* White crystalline powder texture */
  function texCrystals() {
    return once("sf_crystals", function () {
      return canvasTex(256, 256, function (g, w, h) {
        g.fillStyle = "#f2f3f0"; g.fillRect(0, 0, w, h);
        speckle(g, w, h, ["#ffffff", "#dce0dc", "#c8cdc8", "#f9faf8"], 1600, 231, 1.8, 0.55);
      });
    });
  }

  /* Procedural Nigerian Ankara fabric */
  function texAnkara(c1, c2, c3, seed) {
    return once("sf_ank|" + c1 + c2 + c3 + seed, function () {
      return canvasTex(512, 256, function (g, w, h) {
        g.fillStyle = c1 || "#b82e3c"; g.fillRect(0, 0, w, h);
        var step = 64;
        for (var y = 0; y < h; y += step) {
          for (var x = 0; x < w; x += step) {
            var cx = x + step / 2, cy = y + step / 2;
            // diamond motif
            g.fillStyle = c2 || "#f2be22";
            g.beginPath(); g.moveTo(cx, y + 6); g.lineTo(x + step - 6, cy); g.lineTo(cx, y + step - 6); g.lineTo(x + 6, cy); g.closePath(); g.fill();
            // wax-resist inner circle
            g.fillStyle = c3 || "#146b5c";
            g.beginPath(); g.arc(cx, cy, 15, 0, TAU); g.fill();
            g.strokeStyle = "#fff4dc"; g.lineWidth = 2.5;
            g.beginPath(); g.arc(cx, cy, 19, 0, TAU); g.stroke();
            // corner dots
            g.fillStyle = "#fff4dc";
            g.beginPath(); g.arc(x + 6, y + 6, 4, 0, TAU); g.fill();
            g.beginPath(); g.arc(cx, cy, 5, 0, TAU); g.fill();
          }
        }
        speckle(g, w, h, ["rgba(255,255,255,0.12)", "rgba(0,0,0,0.08)"], 400, seed || 53, 1.2, 0.15);
      }, { repeat: [2, 1] });
    });
  }

  /* Striped umbrella panels */
  function texStripes(cols) {
    return once("sf_str|" + cols.join(","), function () {
      return canvasTex(512, 64, function (g, w, h) {
        var pw = w / cols.length;
        cols.forEach(function (c, i) { g.fillStyle = c; g.fillRect(i * pw, 0, pw + 1, h); });
      });
    });
  }

  /* Mama Ngozi's "PURE HONEY" jar paper label */
  function texHoneyLabel(title, sub) {
    title = title || "PURE HONEY";
    sub = sub || "MAMA NGOZI · KADUNA";
    return once("sf_hlab|" + title + sub, function () {
      return canvasTex(256, 128, function (g, w, h) {
        g.fillStyle = "#fdf5df"; g.fillRect(0, 0, w, h);
        g.strokeStyle = "#c88618"; g.lineWidth = 6; g.strokeRect(6, 6, w - 12, h - 12);
        g.fillStyle = "#e09c1e"; g.fillRect(12, 12, w - 24, 18);
        g.fillStyle = "#4d2708"; g.textAlign = "center"; g.textBaseline = "middle";
        g.font = "900 30px Georgia, serif"; g.fillText(title, w / 2, h * 0.54);
        g.font = "700 13px Arial, sans-serif"; g.fillStyle = "#7a4412";
        g.fillText(sub, w / 2, h * 0.80);
      });
    });
  }

  /* Lab reagent bottle paper label */
  function texReagentLabel(formula, sub, band) {
    return once("sf_rlab|" + formula + sub + band, function () {
      return canvasTex(256, 160, function (g, w, h) {
        g.fillStyle = "#fbf8ee"; g.fillRect(0, 0, w, h);
        g.fillStyle = band || "#1e5fa8"; g.fillRect(0, 0, w, 24);
        g.strokeStyle = "#333"; g.lineWidth = 4; g.strokeRect(4, 4, w - 8, h - 8);
        g.fillStyle = "#14181f"; g.textAlign = "center"; g.textBaseline = "middle";
        g.font = "900 54px Arial, sans-serif"; g.fillText(formula, w / 2, h * 0.52);
        g.font = "700 18px Arial, sans-serif"; g.fillStyle = "#4a515c";
        g.fillText(sub || "AQUEOUS REAGENT", w / 2, h * 0.82);
      });
    });
  }

  /* Chalkboard drawing function */
  function boardDraw(lines) {
    return function (g, w, h) {
      g.fillStyle = "#1d3b2c"; g.fillRect(0, 0, w, h);
      // chalk dust smudge
      var r = rng(301);
      for (var i = 0; i < 16; i++) {
        var gx = r() * w, gy = r() * h, gr = g.createRadialGradient(gx, gy, 5, gx, gy, 70 + r() * 90);
        gr.addColorStop(0, "rgba(240,242,232,0.06)"); gr.addColorStop(1, "rgba(240,242,232,0)");
        g.fillStyle = gr; g.fillRect(0, 0, w, h);
      }
      g.fillStyle = "#f4f2e8"; g.textAlign = "center"; g.textBaseline = "middle";
      g.font = "800 38px Arial, sans-serif";
      g.fillText(lines[0] || "QUALITATIVE ANALYSIS", w / 2, 46);
      // divider line & table header
      g.strokeStyle = "rgba(244,242,232,0.75)"; g.lineWidth = 3;
      g.beginPath(); g.moveTo(36, 82); g.lineTo(w - 36, 82); g.stroke();
      if (lines.length === 1 || (lines[1] && lines[1].indexOf("|") >= 0)) {
        // 2-column OBSERVATION | INFERENCE table
        g.beginPath(); g.moveTo(w * 0.52, 82); g.lineTo(w * 0.52, h - 26); g.stroke();
        var rows = lines.slice(1);
        var lh = Math.min(72, (h - 116) / Math.max(1, rows.length));
        rows.forEach(function (ln, k) {
          var cols = ln.split("|"), y = 96 + lh * (k + 0.5);
          var hdr = k === 0;
          g.font = (hdr ? "800 28px" : "600 25px") + " 'Segoe Print', 'Comic Sans MS', sans-serif";
          g.fillStyle = hdr ? "#ffd97d" : "#f4f2e8";
          g.textAlign = "left";
          g.fillText((cols[0] || "").trim(), 48, y);
          g.fillText((cols[1] || "").trim(), w * 0.52 + 24, y);
          if (hdr) { g.beginPath(); g.moveTo(36, y + lh * 0.48); g.lineTo(w - 36, y + lh * 0.48); g.stroke(); }
        });
      } else {
        // plain lines mode
        g.textAlign = "left";
        var n = lines.length - 1, lh2 = Math.min(76, (h - 110) / Math.max(1, n));
        for (var j = 1; j < lines.length; j++) {
          g.font = "600 30px 'Segoe Print', 'Comic Sans MS', sans-serif";
          g.fillText(lines[j], 48, 100 + lh2 * (j - 0.5));
        }
      }
    };
  }

  /* Qualitative Analysis Cation Chart poster */
  function texQualChart() {
    return once("sf_qchart", function () {
      return canvasTex(512, 640, function (g, w, h) {
        g.fillStyle = "#fbf7ec"; g.fillRect(0, 0, w, h);
        g.fillStyle = "#1a528c"; g.fillRect(0, 0, w, 84);
        g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle";
        g.font = "800 32px Arial, sans-serif"; g.fillText("CATION PPT COLOURS", w / 2, 42);
        var rows = [
          ["Cu²⁺ + NaOH", "#2274d4", "Blue ppt"],
          ["Fe²⁺ + NaOH", "#5c8c5a", "Dirty green"],
          ["Fe³⁺ + NaOH", "#a34218", "Red-brown"],
          ["Zn²⁺ / Ca²⁺", "#f2f3f0", "White ppt"]
        ];
        rows.forEach(function (r, i) {
          var y = 148 + i * 114;
          g.fillStyle = "#1c222b"; g.textAlign = "left"; g.font = "700 24px Arial, sans-serif";
          g.fillText(r[0], 22, y - 10);
          g.fillStyle = "#525a66"; g.font = "600 20px Arial, sans-serif";
          g.fillText(r[2], 22, y + 22);
          g.fillStyle = r[1]; g.beginPath(); g.arc(w - 86, y, 36, 0, TAU); g.fill();
          g.strokeStyle = "#444"; g.lineWidth = 3; g.stroke();
          g.strokeStyle = "#d9d2c0"; g.lineWidth = 2;
          g.beginPath(); g.moveTo(16, y + 54); g.lineTo(w - 16, y + 54); g.stroke();
        });
        g.fillStyle = "#444"; g.textAlign = "center"; g.font = "italic 20px Georgia, serif";
        g.fillText("Add NaOH(aq) drop by drop, then in excess", w / 2, h - 30);
      });
    });
  }

  /* ================================================================ 1. createWaterTank */
  /* Iconic Nigerian blue HDPE overhead water tank on galvanized steel trestle stand
     with vertical outlet pipe & brass tap. Total height ≈ 3.15 m. */
  function createWaterTank(opts) {
    opts = opts || {};
    var g = new THREE.Group(), parts = {};
    var standH = opts.standH || 1.75;
    var rTank = opts.radius || 0.56;
    var hTank = opts.tankH || 1.32;
    var steel = sstd("#8f98a2", 0.42, 0.55);
    var steelDark = sstd("#5a636d", 0.55, 0.45);
    var pvc = sstd("#dde2e6", 0.48, 0.05);
    var brass = sstd("#c99d3b", 0.28, 0.78);

    // 1. Galvanized steel trestle stand (4 splayed legs + cross braces + top platform)
    var stand = new THREE.Group(); g.add(stand); parts.stand = stand;
    var topW = rTank * 1.18, botW = rTank * 1.48;
    var corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    corners.forEach(function (c) {
      // leg
      M(gRod([c[0] * botW * 0.5, 0, c[1] * botW * 0.5], [c[0] * topW * 0.5, standH, c[1] * topW * 0.5], 0.028, 8), steel, stand);
      // concrete foot pad
      M(new THREE.BoxGeometry(0.16, 0.06, 0.16), sstd("#8d8980", 0.9), stand, c[0] * botW * 0.5, 0.03, c[1] * botW * 0.5);
    });
    // horizontal frame at top + mid-level + X-bracing on 4 faces
    function ptAt(ci, f) {
      var c = corners[ci];
      var w = botW + (topW - botW) * f;
      return [c[0] * w * 0.5, standH * f, c[1] * w * 0.5];
    }
    for (var i = 0; i < 4; i++) {
      var ni = (i + 1) % 4;
      M(gRod(ptAt(i, 1), ptAt(ni, 1), 0.024, 6), steel, stand);
      M(gRod(ptAt(i, 0.52), ptAt(ni, 0.52), 0.018, 6), steel, stand);
      M(gRod(ptAt(i, 0.12), ptAt(ni, 0.52), 0.013, 6), steelDark, stand);
      M(gRod(ptAt(ni, 0.12), ptAt(i, 0.52), 0.013, 6), steelDark, stand);
      M(gRod(ptAt(i, 0.52), ptAt(ni, 1), 0.013, 6), steelDark, stand);
    }
    // steel support slats across top platform
    for (var k = -2; k <= 2; k++) {
      M(new THREE.BoxGeometry(topW + 0.08, 0.035, 0.05), steelDark, stand, 0, standH + 0.018, k * (topW * 0.2));
    }
    tagPart(stand, "trestle");

    // 2. Ribbed blue HDPE tank body (LatheGeometry with authentic circumferential ribs + dome + lid)
    var R = rTank, H = hTank;
    var prof = [
      [0.0004, 0], [R * 0.94, 0], [R, 0.04],
      [R, H * 0.16], [R * 0.96, H * 0.19], [R, H * 0.22],
      [R, H * 0.36], [R * 0.96, H * 0.39], [R, H * 0.42],
      [R, H * 0.64], [R * 0.96, H * 0.67], [R, H * 0.70],
      [R, H * 0.80], [R * 0.92, H * 0.89], [R * 0.64, H * 0.96],
      [R * 0.34, H * 0.99], [R * 0.32, H * 1.03]
    ];
    var tankMat = tex(texWaterTank(opts.label || "AUDU PURE WATER"), 0.38, { metalness: 0.04 });
    var tank = M(gLathe(prof, 28, Math.PI), tankMat, g, 0, standH + 0.035, 0);
    parts.tank = tank; tagPart(tank, "waterTank");

    // Screw-on black/navy manhole lid on top
    var lidProf = [[0.0004, 0.05], [R * 0.34, 0.05], [R * 0.36, 0.035], [R * 0.36, 0], [R * 0.33, 0]];
    var lid = M(gLathe(lidProf, 20), sstd("#0c2b52", 0.45), g, 0, standH + 0.035 + H * 1.01, 0);
    parts.lid = lid;

    // 3. Outlet PVC pipe descending down front-right leg + elbow + brass tap
    var px = topW * 0.42, pz = topW * 0.48;
    var pipe = new THREE.Group(); g.add(pipe); parts.pipe = pipe;
    M(gTube([
      [R * 0.55, standH + 0.12, R * 0.45],
      [px + 0.06, standH + 0.12, pz + 0.04],
      [px + 0.06, 0.68, pz + 0.04],
      [px + 0.06, 0.62, pz + 0.18]
    ], 0.022, 22, 8), pvc, pipe);
    // pipe clamp brackets
    [1.45, 0.95].forEach(function (yy) {
      M(new THREE.TorusGeometry(0.028, 0.006, 6, 12), steelDark, pipe, px + 0.06, yy, pz + 0.04, Math.PI / 2);
    });
    // brass tap valve + lever handle
    var tap = new THREE.Group(); tap.position.set(px + 0.06, 0.62, pz + 0.21); g.add(tap); parts.tap = tap;
    M(gLathe([[0.0004, 0], [0.026, 0], [0.026, 0.06], [0.018, 0.075], [0.0004, 0.075]], 12), brass, tap, 0, 0, -0.02, Math.PI / 2);
    M(gRod([0, 0, 0.03], [0, -0.055, 0.045], 0.011, 8), brass, tap);
    M(gRod([0, 0.02, 0.005], [0, 0.06, 0.005], 0.008, 6), brass, tap);
    M(gRod([-0.045, 0.062, 0.005], [0.045, 0.062, 0.005], 0.007, 6), sstd("#c42b23", 0.45), tap);
    tagPart(tap, "tap");

    // animated water drip below tap
    var drop = M(new THREE.SphereGeometry(0.011, 8, 6), sstd("#8ec8f6", 0.1, 0, { transparent: true, opacity: 0.85 }), g, px + 0.06, 0.52, pz + 0.255);
    drop.scale.set(0.75, 1.35, 0.75); drop.userData.dyn = true;
    var dripping = opts.drip !== false;
    drop.visible = dripping;
    parts.drop = drop;

    tagPart(g, "waterTank");
    bake(stand); stand.userData.noBake = true;
    function update(dt, t) {
      if (!dripping) return;
      var ph = (t * 1.35) % 1;
      drop.position.y = 0.54 - ph * ph * 0.52;
      drop.scale.set(0.75, 1.15 + ph * 0.5, 0.75);
    }
    function setState(st) {
      if (st.drip != null) { dripping = !!st.drip; drop.visible = dripping; }
    }
    g.userData.height = standH + hTank + 0.12;
    return attachCompat(g, parts, update, setState);
  }

  /* ================================================================ 2. createSachetCrate */
  /* Open slotted plastic delivery crate packed with plump translucent pure-water sachets.
     Supports opts.rusty (boolean) and setState({ rusty: true/false }). */
  function gSachetPillow(w, h, d) {
    // Analytically deformed pillow: puffed center, pinched flat heat-sealed seams at +/-z
    var geo = new THREE.BoxGeometry(w, h, d, S(8, 5), S(4, 2), S(8, 5));
    var p = geo.attributes.position;
    for (var i = 0; i < p.count; i++) {
      var x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      var nx = x / (w * 0.5), nz = z / (d * 0.5);
      // pinch height at front/back heat-sealed seams (|nz| -> 1) and puff belly in middle
      var seam = Math.cos(nz * Math.PI * 0.48);
      var side = Math.cos(nx * Math.PI * 0.34);
      var bulge = Math.max(0.08, seam * side);
      p.setXYZ(i, x * (1 + 0.06 * seam), y * bulge * 1.28, z);
    }
    geo.computeVertexNormals();
    return geo;
  }

  function createSachetCrate(opts) {
    opts = opts || {};
    var g = new THREE.Group(), parts = {};
    var W = opts.w || 0.52, D = opts.d || 0.36, H = opts.h || 0.26, wt = 0.016;
    var col = opts.color || "#1c63b8";
    var crateMat = sstd(col, 0.48, 0.05);

    var crate = new THREE.Group(); g.add(crate); parts.crate = crate;
    // base floor with moulded ribs
    M(new THREE.BoxGeometry(W, 0.016, D), crateMat, crate, 0, 0.008, 0);
    // front & back slotted walls (ExtrudeGeometry with ventilation slots)
    var fbShape = rrShape(W, H, 0.012);
    for (var s = 0; s < 3; s++) {
      fbShape.holes.push(rrPath(0.11, 0.055, 0.01, -0.15 + s * 0.15, 0.04));
      fbShape.holes.push(rrPath(0.11, 0.055, 0.01, -0.15 + s * 0.15, -0.045));
    }
    var fbGeo = Extrude(fbShape, { depth: wt, bevelEnabled: false, curveSegments: 4 });
    fbGeo.translate(0, H / 2, -wt / 2);
    M(fbGeo, crateMat, crate, 0, 0, D / 2 - wt / 2);
    M(fbGeo, crateMat, crate, 0, 0, -D / 2 + wt / 2);
    // left & right walls with oval hand-grip cutouts
    var lrShape = rrShape(D - wt * 2, H, 0.01);
    lrShape.holes.push(rrPath(0.12, 0.045, 0.018, 0, H * 0.24));
    lrShape.holes.push(rrPath(0.18, 0.055, 0.01, 0, -H * 0.12));
    var lrGeo = Extrude(lrShape, { depth: wt, bevelEnabled: false, curveSegments: 4 });
    lrGeo.translate(0, H / 2, -wt / 2); lrGeo.rotateY(Math.PI / 2);
    M(lrGeo, crateMat, crate, W / 2 - wt / 2, 0, 0);
    M(lrGeo, crateMat, crate, -W / 2 + wt / 2, 0, 0);
    // reinforced top rim collar
    var rimSh = rrShape(W + 0.018, D + 0.018, 0.015);
    rimSh.holes.push(rrPath(W - wt * 2, D - wt * 2, 0.01));
    var rimGeo = Extrude(rimSh, { depth: 0.022, bevelEnabled: false, curveSegments: 4 });
    rimGeo.rotateX(-Math.PI / 2);
    M(rimGeo, crateMat, crate, 0, H - 0.01, 0);
    bake(crate); crate.userData.noBake = true;

    // Packed translucent pure-water sachets (2 layers x 6 sachets = 12 plump pillows)
    var clearMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6f7ff, map: texSachet(false), roughness: 0.14, metalness: 0,
      transparent: true, opacity: 0.78, clearcoat: 0.9
    });
    var rustyMat = new THREE.MeshPhysicalMaterial({
      color: 0xd99b6c, map: texSachet(true), roughness: 0.22, metalness: 0,
      transparent: true, opacity: 0.88, clearcoat: 0.7
    });
    var pillowGeo = gSachetPillow(0.135, 0.068, 0.145);
    var sachetsGroup = new THREE.Group(); g.add(sachetsGroup); parts.sachets = sachetsGroup;
    var r = rng(opts.seed || 41), sachetMeshes = [];
    var isRusty = !!opts.rusty;

    for (var layer = 0; layer < 2; layer++) {
      for (var ix = 0; ix < 3; ix++) {
        for (var iz = 0; iz < 2; iz++) {
          var idx = layer * 6 + ix * 2 + iz;
          var makeRust = isRusty && (layer === 1 ? (idx % 2 === 0 || idx === 9) : (idx % 3 === 0));
          var sm = M(pillowGeo, makeRust ? rustyMat : clearMat, sachetsGroup,
            -0.15 + ix * 0.15 + (r() - 0.5) * 0.015,
            0.06 + layer * 0.072 + (r() - 0.5) * 0.008,
            -0.078 + iz * 0.156 + (r() - 0.5) * 0.012,
            (r() - 0.5) * 0.12, (r() - 0.5) * 0.25, (r() - 0.5) * 0.1
          );
          sm.userData.dyn = true;
          sm.userData.rustSlot = (layer === 1 ? (idx % 2 === 0 || idx === 9) : (idx % 3 === 0));
          sachetMeshes.push(sm);
        }
      }
    }
    // one hero sachet perched on top edge for unmistakable recognition
    var hero = M(pillowGeo, isRusty ? rustyMat : clearMat, sachetsGroup, 0.04, 0.215, 0.03, 0.18, 0.35, -0.14);
    hero.userData.dyn = true; hero.userData.rustSlot = true;
    sachetMeshes.push(hero); parts.heroSachet = hero;

    function setRusty(on) {
      isRusty = !!on;
      sachetMeshes.forEach(function (m) {
        m.material = (isRusty && m.userData.rustSlot) ? rustyMat : clearMat;
      });
    }

    tagPart(g, opts.part || "sachetCrate");
    g.setRusty = setRusty;
    g.userData.height = H;
    return attachCompat(g, parts, function () {}, function (st) {
      if (st.rusty != null) setRusty(st.rusty);
    });
  }

  /* ================================================================ 3. createPowderSack */
  /* Analytically deformed woven polypropylene sack ("TREATMENT POWDER") with rolled
     open cuff heaped with white crystalline powder + instanced grains + scoop. */
  function createPowderSack(opts) {
    opts = opts || {};
    var g = new THREE.Group(), parts = {};
    var W = opts.w || 0.24, Dp = opts.d || 0.16, H = opts.height || 0.62;
    var rs = S(36, 20), hsg = S(14, 8);
    var geo = new THREE.CylinderGeometry(1, 1, 1, rs, hsg, true, Math.PI, TAU);
    var p = geo.attributes.position;
    function section(a, v) {
      var bul = 0.88 + 0.17 * Math.sin(Math.PI * Math.min(1, v * 1.08));
      var top = v > 0.85 ? 1 - (v - 0.85) * 0.42 : 1;
      var wr = 1 + 0.018 * Math.sin(a * 7 + v * 9) + 0.011 * Math.sin(a * 13 - v * 19);
      var k = bul * top * wr;
      return [W * sgnpow(Math.sin(a), 0.56) * k, Dp * sgnpow(Math.cos(a), 0.56) * k];
    }
    for (var i = 0; i < p.count; i++) {
      var x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(x, z), v = y + 0.5;
      var sc = section(a, v);
      p.setXYZ(i, sc[0], v * H - 0.01 * Math.sin(v * Math.PI) * Math.cos(a * 3), sc[1]);
    }
    geo.computeVertexNormals();
    var sackMat = tex(texPowderSack(opts.label || "TREATMENT POWDER", opts.stamp), 0.88, { side: THREE.DoubleSide });
    parts.body = M(geo, sackMat, g);

    // closed bottom
    var bsh = new THREE.Shape();
    for (i = 0; i <= 24; i++) {
      var aa = i / 24 * TAU, sc0 = section(aa, 0.02);
      if (i) bsh.lineTo(sc0[0], -sc0[1]); else bsh.moveTo(sc0[0], -sc0[1]);
    }
    var bot = new THREE.ShapeGeometry(bsh); bot.rotateX(-Math.PI / 2);
    M(bot, sackMat, g, 0, 0.004, 0);

    // rolled-down open cuff
    var ring = [];
    for (i = 0; i < 24; i++) {
      var ar = i / 24 * TAU, sr = section(ar, 1);
      ring.push([sr[0] * 1.02, H - 0.012, sr[1] * 1.02]);
    }
    M(gTube(ring, 0.017, 44, 7, true), sackMat, g);

    // heaped white crystalline powder mound
    var n = S(14, 8), mg = new THREE.PlaneGeometry(2, 2, n, n), mp = mg.attributes.position;
    var mh = opts.mound == null ? 0.065 : opts.mound;
    function moundPt(u, w) {
      var dx = u * Math.sqrt(1 - w * w / 2), dz = w * Math.sqrt(1 - u * u / 2), rr = Math.min(1, dx * dx + dz * dz);
      var sc2 = section(Math.atan2(dx, dz), 0.94), rad = Math.sqrt(rr);
      return [sc2[0] * 0.92 * rad, H * 0.86 + mh * (1 - rr), sc2[1] * 0.92 * rad];
    }
    for (i = 0; i < mp.count; i++) {
      var mpt = moundPt(mp.getX(i), -mp.getY(i));
      mp.setXYZ(i, mpt[0], mpt[1], mpt[2]);
    }
    mg.computeVertexNormals();
    parts.powder = M(mg, tex(texCrystals(), 0.55), g);

    // crystalline grains on top (instanced octahedra for sparkle)
    var cnt = S(110, 45), pg = new THREE.OctahedronGeometry(0.0055, 0);
    var im = new THREE.InstancedMesh(pg, sstd("#ffffff", 0.25), cnt);
    var mt = new THREE.Matrix4(), rr2 = rng(73), q = new THREE.Quaternion(), e = new THREE.Euler();
    for (i = 0; i < cnt; i++) {
      var pu = rr2() * 1.5 - 0.75, pw = rr2() * 1.5 - 0.75, pp = moundPt(pu, pw);
      e.set(rr2() * 3, rr2() * 3, rr2() * 3); q.setFromEuler(e);
      mt.compose(new V3(pp[0], pp[1] + 0.003, pp[2]), q, new V3(1, 0.75, 1));
      im.setMatrixAt(i, mt);
    }
    im.userData.dyn = true; g.add(im);

    // plastic scoop tucked into the powder
    var scoop = new THREE.Group();
    scoop.position.set(0.055, H * 0.86 + mh * 0.55, 0.02);
    scoop.rotation.set(0.45, 0.35, -0.5); g.add(scoop);
    var scMat = sstd("#2b82c9", 0.42, 0, { side: THREE.DoubleSide });
    M(gLathe([[0.0004, 0], [0.032, 0], [0.038, 0.055], [0.04, 0.058]], 14), scMat, scoop);
    M(gRod([0.036, 0.048, 0], [0.11, 0.078, 0], 0.0065, 6), scMat, scoop);
    parts.scoop = scoop;

    tagPart(g, "powderSack");
    g.userData.top = H;
    return attachCompat(g, parts, function () {});
  }

  /* ================================================================ 4. createHoneyStall */
  function createTable(o) {
    o = o || {};
    var g = new THREE.Group(), w = o.w || 1.4, d = o.d || 0.62, h = o.h || 0.82, tt = 0.03;
    var wood = stex(texWood(o.seed || 7, o.base || "#966539", o.dark || "#58371a"), 0.82);
    var n = Math.max(2, Math.round(d / 0.15)), pw = d / n;
    for (var i = 0; i < n; i++) M(gPlank(w, pw - 0.008, tt, 0.004), wood, g, 0, h - tt, -d / 2 + pw * (i + 0.5));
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

  function createUmbrella(o) {
    o = o || {};
    var g = new THREE.Group(), R = o.r || 1.05, Hp = o.h || 2.25;
    var cols = o.cols || ["#d8344a", "#fff3db", "#f0a91a", "#146b5c", "#d8344a", "#fff3db", "#f0a91a", "#146b5c"];
    var can = M(new THREE.LatheGeometry(
      [[0.0004, 0.36], [0.25, 0.32], [0.6, 0.2], [0.92, 0.07], [R, 0.03]].map(function (p) { return new THREE.Vector2(p[0], p[1]); }),
      8, Math.PI / 8
    ), stex(texStripes(cols), 0.85, { side: THREE.DoubleSide }), g, 0, Hp - 0.36, 0);
    can.userData.partId = "umbrella";
    var steel = sstd("#a3a9af", 0.45, 0.35);
    M(gRod([0, 0, 0], [0, Hp + 0.02, 0], 0.016, 8), steel, g);
    for (var i = 0; i < 8; i++) {
      var a = Math.PI / 8 + i * TAU / 8 + Math.PI, sx = Math.sin(a), sz = Math.cos(a);
      M(gTube([[0, Hp - 0.02, 0], [sx * 0.5, Hp - 0.14, sz * 0.5], [sx * R * 0.98, Hp - 0.34, sz * R * 0.98]], 0.005, 6, 4), steel, g);
    }
    M(gLathe([[0.0004, 0], [0.02, 0], [0.018, 0.035], [0.006, 0.06], [0.0004, 0.07]], 8), steel, g, 0, Hp + 0.01, 0);
    return g;
  }

  function createHoneyJar(o) {
    o = o || {};
    var g = new THREE.Group(), parts = {};
    var sc = o.scale || 1;
    // Lathe glass jar profile (wide shoulder + threaded neck)
    var prof = [
      [0.0004, 0.002], [0.042 * sc, 0], [0.048 * sc, 0.01 * sc],
      [0.049 * sc, 0.115 * sc], [0.044 * sc, 0.132 * sc],
      [0.033 * sc, 0.145 * sc], [0.034 * sc, 0.16 * sc]
    ];
    var gl = M(gLathe(prof, 18), sglass(0xfffcf2, 0.32), g); gl.renderOrder = 4; parts.glass = gl;
    // golden/amber honey fill inside
    var fillH = (o.fill || 0.86) * 0.125 * sc;
    var honeyCol = o.color || "#d4840e";
    var liq = M(gLathe([
      [0.0004, 0.004], [0.043 * sc, 0.004], [0.045 * sc, fillH], [0.0004, fillH]
    ], 16), std(honeyCol, 0.14, 0.02, { transparent: true, opacity: 0.9, depthWrite: false }), g);
    liq.renderOrder = 3; parts.honey = liq;
    // brass screw lid
    var lid = M(gLathe([
      [0.0004, 0.022 * sc], [0.036 * sc, 0.022 * sc], [0.038 * sc, 0.018 * sc],
      [0.038 * sc, 0], [0.0004, 0]
    ], 16), sstd("#cfa03c", 0.32, 0.72), g, 0, 0.152 * sc, 0);
    parts.lid = lid;
    // curved paper label "PURE HONEY" wrapped on front (+z)
    var labGeo = new THREE.CylinderGeometry(0.0502 * sc, 0.0502 * sc, 0.058 * sc, 12, 1, true, -0.75, 1.5);
    var lab = M(labGeo, stex(texHoneyLabel(o.title || "PURE HONEY", o.sub), 0.78), g, 0, 0.068 * sc, 0);
    parts.label = lab;
    tagPart(g, o.part || "honeyJar");
    return attachCompat(g, parts, function () {});
  }

  function createStool(o) {
    o = o || {};
    var g = new THREE.Group(), h = o.h || 0.62;
    var wood = stex(texWood(43, "#a7713f", "#5e3b1c"), 0.7);
    M(gLathe([[0.0004, 0], [0.155, 0], [0.165, 0.012], [0.165, 0.03], [0.155, 0.04], [0.0004, 0.042]], 18), wood, g, 0, h - 0.04, 0);
    var leg = o.wood ? wood : sstd("#3d4450", 0.42, 0.58);
    for (var i = 0; i < 4; i++) {
      var a = i * TAU / 4 + Math.PI / 4, sx = Math.sin(a), sz = Math.cos(a);
      M(gRod([sx * 0.11, h - 0.04, sz * 0.11], [sx * 0.17, 0, sz * 0.17], o.wood ? 0.017 : 0.012, 7), leg, g);
    }
    M(new THREE.TorusGeometry(0.145, o.wood ? 0.011 : 0.008, 6, S(20, 12)), leg, g, 0, h * 0.35, 0, Math.PI / 2);
    tagPart(g, "stool");
    return g;
  }

  /* Mama Ngozi's Nigerian market honey stall */
  function createHoneyStall(opts) {
    opts = opts || {};
    var g = new THREE.Group(), parts = {};
    var w = opts.w || 1.46, d = opts.d || 0.64, h = 0.82;
    var table = createTable({ w: w, d: d, h: h, seed: 37, base: "#8c5c34" });
    g.add(table); parts.table = table;

    // pleated procedural Ankara cloth draped over table front & sides
    var ankMat = stex(texAnkara(opts.c1 || "#b82e3c", opts.c2 || "#f2be22", opts.c3 || "#146b5c", 59), 0.84, { side: THREE.DoubleSide });
    var cg = new THREE.PlaneGeometry(w + 0.06, 0.62, S(36, 18), 2), cp = cg.attributes.position;
    for (var i = 0; i < cp.count; i++) {
      cp.setZ(i, 0.014 * Math.sin(cp.getX(i) * 34) + 0.006 * Math.sin(cp.getX(i) * 82));
    }
    cg.computeVertexNormals();
    M(cg, ankMat, g, 0, h - 0.31, d / 2 + 0.018);
    // Ankara table runner on top
    M(new THREE.PlaneGeometry(w - 0.04, d - 0.04).rotateX(-Math.PI / 2), ankMat, g, 0, h + 0.002, 0);

    // striped market umbrella behind table
    var umb = createUmbrella({ r: 1.08, h: 2.28 });
    umb.position.set(0.12, 0, -d / 2 - 0.06);
    g.add(umb); parts.umbrella = umb;

    // 4 glass honey jars with golden/amber fill, brass screw lids & "PURE HONEY" labels
    var jars = new THREE.Group(); g.add(jars); parts.jars = jars;
    var jarSpecs = [
      { x: -0.44, z: 0.06, sc: 1.08, col: "#d9890e", fill: 0.90 },
      { x: -0.18, z: -0.04, sc: 1.02, col: "#c4710a", fill: 0.86 },
      { x: 0.12, z: 0.08, sc: 1.06, col: "#e09a18", fill: 0.88 },
      { x: 0.42, z: -0.02, sc: 0.96, col: "#b5620c", fill: 0.82 }
    ];
    jarSpecs.forEach(function (sp, idx) {
      var jar = createHoneyJar({ scale: sp.sc, color: sp.col, fill: sp.fill, part: "honeyJar-" + (idx + 1) });
      jar.position.set(sp.x, h + 0.002, sp.z);
      jar.rotation.y = (idx - 1.5) * 0.14;
      jars.add(jar);
      parts["jar-" + (idx + 1)] = jar;
    });
    tagPart(jars, "honeyJars");

    // wooden stool behind the stall
    var stool = createStool({ wood: true, h: 0.42 });
    stool.position.set(0.42, 0, -0.58);
    g.add(stool); parts.stool = stool;

    tagPart(g, "honeyStall");
    return attachCompat(g, parts, function () {});
  }

  /* ================================================================ 5. createLabStation */
  function createTestTube(col, pptCol) {
    var g = new THREE.Group();
    // borosilicate test tube (LatheGeometry with rounded bottom & flared lip)
    var prof = [
      [0.0004, 0], [0.006, 0.0015], [0.0095, 0.006], [0.0102, 0.013],
      [0.0102, 0.142], [0.0124, 0.147], [0.0112, 0.149]
    ];
    var gl = M(gLathe(prof, 14), sglass(0xf2fbff, 0.34), g); gl.renderOrder = 4;
    var liqMat = std(col || "#2874d4", 0.16, 0, { transparent: true, opacity: 0.82, depthWrite: false });
    var liq = M(gLathe([
      [0.0004, 0.002], [0.006, 0.003], [0.0086, 0.008], [0.0086, 0.072], [0.0004, 0.072]
    ], 12), liqMat, g);
    liq.renderOrder = 3; liq.userData.dyn = true;
    // precipitate settled layer at bottom when pptCol provided
    if (pptCol) {
      var ppt = M(gLathe([
        [0.0004, 0.002], [0.006, 0.003], [0.0084, 0.008], [0.0084, 0.026], [0.0004, 0.026]
      ], 12), std(pptCol, 0.72), g);
      ppt.renderOrder = 2; ppt.userData.dyn = true;
      g.pptMat = ppt.material;
    }
    g.liquidMat = liqMat;
    return g;
  }

  function createTubeRack(o) {
    o = o || {};
    var specs = o.tubes || [
      { col: "#2575d6", ppt: "#1a56a8", ion: "Cu2+" },   // blue Cu²⁺
      { col: "#85b57e", ppt: "#557d4f", ion: "Fe2+" },   // pale green Fe²⁺
      { col: "#c97438", ppt: "#8f3814", ion: "Fe3+" },   // rusty reddish-brown Fe³⁺
      { col: "#e4eaee", ppt: "#f7f8f6", ion: "Zn2+" }    // white precipitate
    ];
    var n = specs.length, w = 0.056 * n + 0.05;
    var g = new THREE.Group(), parts = {};
    var wood = stex(texWood(57, "#bf8a52", "#6e4523"), 0.72);
    // top holed bar (ExtrudeGeometry with real circular holes)
    var topSh = rrShape(w, 0.062, 0.006);
    for (var i = 0; i < n; i++) topSh.holes.push(circlePath(-w / 2 + 0.053 + i * 0.056, 0, 0.0115));
    var tg = Extrude(topSh, { depth: 0.012, bevelEnabled: false, curveSegments: 8 });
    tg.rotateX(-Math.PI / 2);
    M(tg, wood, g, 0, 0.09, 0);
    // base board + side posts
    M(new THREE.BoxGeometry(w, 0.012, 0.072), wood, g, 0, 0.006, 0);
    [-1, 1].forEach(function (s) {
      M(new THREE.BoxGeometry(0.013, 0.1, 0.062), wood, g, s * (w / 2 - 0.0065), 0.05, 0);
    });
    var tubes = [];
    for (i = 0; i < n; i++) {
      var sp = specs[i];
      var t = createTestTube(sp.col, sp.ppt);
      t.position.set(-w / 2 + 0.053 + i * 0.056, 0.012, 0);
      g.add(t); tubes.push(t);
      tagPart(t, "tube-" + (i + 1));
      parts["tube-" + (i + 1)] = t;
    }
    tagPart(g, "tubeRack");
    tubes.forEach(function (t) { t.userData.noBake = true; });
    bake(g);
    g.tubes = tubes;
    g.setTube = function (idx, col, ppt) {
      if (!tubes[idx]) return;
      if (col) tubes[idx].liquidMat.color.set(col);
      if (ppt && tubes[idx].pptMat) tubes[idx].pptMat.color.set(ppt);
    };
    return attachCompat(g, parts, function () {});
  }

  function createReagentBottle(formula, sub, opts) {
    opts = opts || {};
    var g = new THREE.Group(), parts = {};
    var amber = !!opts.amber;
    var prof = [
      [0.0004, 0], [0.036, 0], [0.039, 0.005], [0.039, 0.108],
      [0.022, 0.134], [0.015, 0.152], [0.017, 0.156], [0.015, 0.159]
    ];
    var gl = M(gLathe(prof, 16), amber
      ? sstd("#6e3a12", 0.14, 0, { transparent: true, opacity: 0.84 })
      : sglass(0xeaf5fa, 0.34), g);
    gl.renderOrder = 4; parts.glass = gl;
    // clear/tinted reagent liquid inside
    if (!amber) {
      var lq = M(gLathe([[0.0004, 0.003], [0.0355, 0.003], [0.0355, 0.088], [0.0004, 0.088]], 14),
        sstd(opts.liquid || "#eaf3fa", 0.12, 0, { transparent: true, opacity: 0.55, depthWrite: false }), g);
      lq.renderOrder = 3;
    }
    // ground-glass / black screw cap
    M(gLathe([[0.0004, 0.024], [0.018, 0.024], [0.019, 0.02], [0.019, 0], [0.0004, 0]], 12),
      sstd(opts.cap || "#1e2228", 0.48), g, 0, 0.153, 0);
    // curved paper label on front (+z)
    var labGeo = new THREE.CylinderGeometry(0.0398, 0.0398, 0.052, 12, 1, true, -0.78, 1.56);
    M(labGeo, stex(texReagentLabel(formula, sub, opts.band), 0.78), g, 0, 0.06, 0);
    tagPart(g, "reagent-" + formula);
    return attachCompat(g, parts, function () {});
  }

  function createBunsenBurner(opts) {
    opts = opts || {};
    var g = new THREE.Group(), parts = {};
    var iron = sstd("#2e353d", 0.55, 0.45);
    var brass = sstd("#c79d3e", 0.3, 0.75);
    var rubber = sstd("#3d332c", 0.85, 0);

    // flared cast-iron base
    M(gLathe([[0.0004, 0], [0.048, 0], [0.05, 0.007], [0.036, 0.018], [0.016, 0.028], [0.014, 0.036]], 18), iron, g);
    // brass air-hole collar
    M(gLathe([[0.011, 0.032], [0.0145, 0.034], [0.0145, 0.062], [0.011, 0.064]], 14), brass, g);
    // chimney barrel
    M(gLathe([[0.0085, 0.062], [0.0095, 0.064], [0.0095, 0.168], [0.011, 0.172], [0.008, 0.172]], 14), brass, g);
    // side gas inlet barb + curved rubber gas hose
    M(gRod([0.012, 0.038, -0.006], [0.044, 0.038, -0.022], 0.0055, 8), brass, g);
    M(gTube([[0.044, 0.038, -0.022], [0.095, 0.028, -0.065], [0.15, 0.008, -0.14], [0.18, 0.008, -0.22]], 0.007, 14, 6), rubber, g);

    // glowing blue non-luminous Bunsen flame (inner cone + outer mantle)
    var flame = new THREE.Group(); flame.position.set(0, 0.172, 0); g.add(flame); parts.flame = flame;
    var outerMat = new THREE.MeshBasicMaterial({ color: 0x3b8eff, transparent: true, opacity: 0.48, depthWrite: false, side: THREE.DoubleSide });
    var innerMat = new THREE.MeshBasicMaterial({ color: 0x9be2ff, transparent: true, opacity: 0.82, depthWrite: false, side: THREE.DoubleSide });
    var outer = M(gLathe([[0.0004, 0.088], [0.007, 0.062], [0.013, 0.024], [0.009, 0]], 12), outerMat, flame);
    var inner = M(gLathe([[0.0004, 0.044], [0.0055, 0.022], [0.0078, 0]], 10), innerMat, flame);
    outer.userData.dyn = inner.userData.dyn = true;
    outer.renderOrder = 5; inner.renderOrder = 6;
    var lit = opts.flame !== false;
    flame.visible = lit;

    tagPart(g, "bunsen");
    function update(dt, t) {
      if (!lit) return;
      var f1 = 1 + 0.09 * Math.sin(t * 23) + 0.05 * Math.cos(t * 37);
      var f2 = 1 + 0.06 * Math.sin(t * 19 + 1.2);
      flame.scale.set(f2, f1, f2);
      flame.rotation.z = 0.04 * Math.sin(t * 17);
    }
    function setFlame(on) { lit = !!on; flame.visible = lit; }
    g.setFlame = setFlame;
    return attachCompat(g, parts, update, function (st) { if (st.flame != null) setFlame(st.flame); });
  }

  function createBoard(o) {
    o = o || {};
    var g = new THREE.Group(), w = o.w || 2.1, h = o.h || 1.15;
    var lines = o.lines || [
      "QUALITATIVE ANALYSIS",
      "OBSERVATION | INFERENCE",
      "Blue ppt + NaOH (insol.) | Cu²⁺ present",
      "Dirty green ppt + NaOH | Fe²⁺ present",
      "Reddish-brown ppt + NaOH | Fe³⁺ present",
      "White ppt + BaCl₂/HCl | SO₄²⁻ present"
    ];
    var t = canvasTex(1024, 560, boardDraw(lines));
    M(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.92 }), g);
    var fr = rrShape(w + 0.1, h + 0.1, 0.01); fr.holes.push(rrPath(w, h, 0.002));
    var wood = stex(texWood(61, "#8a5a32", "#4f3218"), 0.72);
    M(Extrude(fr, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, curveSegments: 3 }), wood, g, 0, 0, -0.012);
    M(new THREE.BoxGeometry(w, 0.025, 0.06), wood, g, 0, -h / 2 - 0.05, 0.03);
    [[-0.45, "#f6f4ee"], [-0.36, "#f2c230"], [0.55, "#f6f4ee"]].forEach(function (c) {
      M(gRod([c[0], -h / 2 - 0.03, 0.03], [c[0] + 0.07, -h / 2 - 0.03, 0.035], 0.005, 6), sstd(c[1], 0.9), g);
    });
    tagPart(g, "board");
    g.setBoard = function (ls) { redraw(t, boardDraw(ls)); };
    return attachCompat(g, { board: g }, function () {}, function (st) { if (st.lines) g.setBoard(st.lines); });
  }

  function createPoster(texture, w, h, part) {
    var g = new THREE.Group();
    M(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({
      map: texture, roughness: 0.85, emissive: 0xffffff, emissiveMap: texture, emissiveIntensity: 0.25
    }), g);
    var wood = sstd("#6b4421", 0.7);
    [h / 2 + 0.01, -h / 2 - 0.01].forEach(function (y) {
      M(gRod([-w / 2 - 0.02, y, 0.01], [w / 2 + 0.02, y, 0.01], 0.008, 6), wood, g);
    });
    tagPart(g, part || "poster");
    return g;
  }

  /* Complete Nigerian SS3 school chemistry qualitative analysis station (sits at y = 0 locally;
     place at y = 0.99 on the StoryStage lab bench). */
  function createLabStation(opts) {
    opts = opts || {};
    var g = new THREE.Group(), parts = {};

    // 1. Wooden test-tube rack with coloured ion tubes (Cu²⁺, Fe²⁺, Fe³⁺, white ppt)
    var rack = createTubeRack({ tubes: opts.tubes });
    rack.position.set(-0.34, 0, 0.06);
    g.add(rack); parts.tubeRack = rack;
    for (var i = 1; i <= 4; i++) if (rack.parts["tube-" + i]) parts["tube-" + i] = rack.parts["tube-" + i];

    // 2. Labelled glass reagent bottles: NaOH, NH₃, HCl, BaCl₂
    var bottles = new THREE.Group(); g.add(bottles); parts.reagents = bottles;
    var rSpecs = [
      { f: "NaOH", sub: "2M ALKALI", x: 0.04, z: -0.14, band: "#1e5fa8", amber: false },
      { f: "NH₃", sub: "AQUEOUS", x: 0.16, z: -0.16, band: "#2b7a4b", amber: false },
      { f: "HCl", sub: "DIL. ACID", x: 0.28, z: -0.14, band: "#c4302b", amber: true },
      { f: "BaCl₂", sub: "ANION TEST", x: 0.40, z: -0.16, band: "#b06a14", amber: false }
    ];
    rSpecs.forEach(function (rs) {
      var b = createReagentBottle(rs.f, rs.sub, { band: rs.band, amber: rs.amber });
      b.position.set(rs.x, 0, rs.z);
      bottles.add(b);
      parts["reagent_" + rs.f] = b;
    });
    tagPart(bottles, "reagents");

    // 3. Bunsen burner with glowing animated blue flame
    var bunsen = createBunsenBurner({ flame: opts.flame });
    bunsen.position.set(0.24, 0, 0.14);
    g.add(bunsen); parts.bunsen = bunsen;

    // 4. White ceramic spotting tile + glass stirring rod + dropper
    var tileG = Extrude(rrShape(0.14, 0.1, 0.006), { depth: 0.008, bevelEnabled: false, curveSegments: 3 });
    tileG.rotateX(-Math.PI / 2);
    M(tileG, sstd("#fbfbf8", 0.15), g, -0.02, 0.002, 0.16);
    M(gRod([-0.08, 0.012, 0.18], [0.06, 0.012, 0.13], 0.003, 6), sglass(0xf4fbff, 0.45), g);

    // 5. Optional chalkboard included directly in the station (mounted behind bench when standalone)
    if (opts.includeBoard !== false) {
      var board = createBoard({ w: opts.boardW || 1.65, h: opts.boardH || 0.92, lines: opts.boardLines });
      board.position.set(0, 0.92, -0.62);
      g.add(board); parts.board = board;
    }

    tagPart(g, "labStation");
    function update(dt, t) { bunsen.update(dt, t); }
    function setState(st) {
      if (st.flame != null) bunsen.setFlame(st.flame);
      if (st.lines && parts.board) parts.board.setBoard(st.lines);
    }
    g.setFlame = bunsen.setFlame;
    g.setTube = rack.setTube;
    return attachCompat(g, parts, update, setState);
  }

  /* ================================================================ helpers for StoryStage sets */
  function createLabBench(o) {
    o = o || {};
    var g = new THREE.Group(), w = o.w || 5.0, d = o.d || 1.05, TY = 0.99;
    var topG = Extrude(rrShape(w, d, 0.02), { depth: 0.045, bevelEnabled: true, bevelThickness: 0.005, bevelSize: 0.005, curveSegments: 3 });
    topG.rotateX(-Math.PI / 2);
    M(topG, sstd("#232830", 0.34, 0.06), g, 0, TY - 0.05, 0);
    var cab = stex(texCabinet(), 0.75);
    M(new THREE.BoxGeometry(w - 0.12, TY - 0.15, d - 0.12), [
      sstd("#8a5d31", 0.8), sstd("#8a5d31", 0.8), sstd("#8a5d31", 0.8),
      sstd("#8a5d31", 0.8), cab, sstd("#8a5d31", 0.8)
    ], g, 0, (TY - 0.15) / 2 + 0.1, 0);
    M(new THREE.BoxGeometry(w - 0.18, 0.1, d - 0.2), sstd("#1d1f22", 0.9), g, 0, 0.05, 0);
    // sink + gooseneck tap at right end
    var sx = w / 2 - 0.36;
    M(new THREE.BoxGeometry(0.38, 0.005, 0.3), sstd("#3a3f45", 0.3, 0.3), g, sx, TY + 0.001, 0.04);
    var chrome = sstd("#cdd2d8", 0.25, 0.45);
    M(gTube([[sx, TY, -0.3], [sx, TY + 0.3, -0.3], [sx, TY + 0.38, -0.18], [sx, TY + 0.28, -0.06]], 0.011, 16, 6), chrome, g);
    // gas tap at left end
    M(gRod([-w / 2 + 0.28, TY, -0.4], [-w / 2 + 0.28, TY + 0.08, -0.4], 0.011, 6), sstd("#c9a54a", 0.3, 0.78), g);
    tagPart(g, "bench");
    return g;
  }

  function createHouse(w, h, d) {
    var g = new THREE.Group();
    M(new THREE.BoxGeometry(w, h, d), stex(texPlaster(), 0.9), g, 0, h / 2, 0);
    var zMat = stex(texZinc(), 0.6, { metalness: 0.4, side: THREE.DoubleSide });
    M(gZinc(w + 0.35, d * 0.62), zMat, g, 0, h + 0.26, d * 0.22, 0.42, 0, 0);
    M(gZinc(w + 0.35, d * 0.62), zMat, g, 0, h + 0.26, -d * 0.22, -0.42, 0, 0);
    for (var i = 0; i < Math.floor(w / 1.5); i++) {
      M(new THREE.BoxGeometry(0.55, 0.65, 0.04), sstd("#5a4a3a", 0.7), g, -w / 2 + 0.8 + i * 1.5, h * 0.54, d / 2 + 0.01);
      M(new THREE.BoxGeometry(0.45, 0.55, 0.02), sstd("#253447", 0.25), g, -w / 2 + 0.8 + i * 1.5, h * 0.54, d / 2 + 0.03);
    }
    return g;
  }

  function createTree(seed, scale) {
    var g = new THREE.Group(), r = rng(seed || 5);
    var bark = sstd("#5a4330", 0.95);
    M(gTube([[0, 0, 0], [0.05, 1.2, 0.02], [-0.04, 2.2, 0], [0.08, 2.85, 0.04]], 0.12, 8, 6), bark, g);
    M(gTube([[-0.02, 2.0, 0], [-0.58, 2.55, 0.1], [-0.95, 2.85, 0.18]], 0.055, 6, 5), bark, g);
    M(gTube([[0.04, 2.25, 0], [0.58, 2.75, -0.08], [0.88, 3.1, 0]], 0.055, 6, 5), bark, g);
    var leaf = stex(texFoliage(), 0.9, { flatShading: true });
    [[0, 3.25, 0, 1.05], [-0.9, 3.0, 0.18, 0.78], [0.85, 3.25, -0.1, 0.82], [0.1, 3.8, 0, 0.76]].forEach(function (c) {
      var fg = new THREE.IcosahedronGeometry(c[3], 1), fp = fg.attributes.position;
      for (var i = 0; i < fp.count; i++) {
        var f = 1 + 0.12 * Math.sin(fp.getX(i) * 5 + seed) * Math.cos(fp.getZ(i) * 5) + (r() - 0.5) * 0.08;
        fp.setXYZ(i, fp.getX(i) * f, fp.getY(i) * f * 0.76, fp.getZ(i) * f);
      }
      fg.computeVertexNormals(); M(fg, leaf, g, c[0], c[1], c[2]);
    });
    g.scale.setScalar(scale || 1);
    return g;
  }

  /* ================================================================ StoryStage dressing */
  function hide(o) { if (o) o.visible = false; }
  function collectPeople(api) {
    var s = [];
    Object.keys(api.people || {}).forEach(function (k) { if (api.people[k]) s.push(api.people[k]); });
    return s;
  }
  function finish(api, props) {
    Object.keys(props).forEach(function (k) { if (props[k]) api.props[k] = props[k]; });
  }
  function bakeEach(list) { list.forEach(function (g) { if (g) bake(g); }); }

  var LABX = 40;
  function allShots() {
    var X = LABX;
    return {
      factory: [[0.1, 2.5, 8.2], [0.1, 1.15, -0.3]],
      factoryWide: [[0.3, 3.1, 10.6], [0.2, 1.2, -0.6]],
      waterTank: [[-1.3, 2.2, 1.8], [-2.7, 1.9, -1.65]],
      sachets: [[-0.55, 1.28, 1.75], [-0.95, 0.55, 0.25]],
      powderSack: [[-0.3, 1.15, 0.5], [-0.85, 0.42, -1.45]],
      drainage: [[1.3, 1.5, 3.2], [1.15, 0.2, -0.2]],
      honeyStall: [[2.95, 1.75, 2.7], [2.45, 1.0, -0.2]],
      lab: [[X - 0.2, 2.2, 6.4], [X - 0.2, 1.2, -1.2]],
      labStation: [[X - 0.1, 1.55, -0.85], [X - 0.1, 1.12, -2.25]],
      tubes: [[X - 0.42, 1.32, -1.45], [X - 0.44, 1.08, -2.18]],
      reagents: [[X + 0.16, 1.36, -1.55], [X + 0.14, 1.1, -2.38]],
      bunsen: [[X + 0.32, 1.32, -1.42], [X + 0.14, 1.14, -2.12]],
      board: [[X, 1.95, 0.9], [X, 1.95, -3.05]]
    };
  }

  /* 6. dressFactory(api, opts): Set 1 (api.props.market) -> Mallam Audu's Sachet Water
     Factory + Drainage Channel + Mama Ngozi's Honey Stall (Sabon Gari, Kaduna). */
  function dressFactory(api, opts) {
    opts = opts || {};
    var Mk = api.props.market, P = api.props, out = {}, people = collectPeople(api);
    out.hidden = [];
    if (!opts.keepMarketProps) {
      Mk.children.forEach(function (c) {
        if (people.indexOf(c) < 0 && c !== P.mSign && c.visible) {
          c.visible = false; out.hidden.push(c);
        }
      });
    }
    if (api.world && opts.hideStockRoad !== false) {
      api.world.children.forEach(function (c) {
        var pr = c.geometry && c.geometry.parameters;
        if (c.isMesh && pr && pr.width === 140 && pr.height === 3) { c.visible = false; out.hidden.push(c); }
      });
    }
    var set = new THREE.Group(); set.name = "sachet-factory-set"; Mk.add(set); out.set = set;
    if (P.mSign && opts.sign !== false && api.sign) {
      var s = api.sign(opts.signText || "MALLAM AUDU · SACHET WATER", "rgba(18,92,158,0.95)", "#fff", 0.34);
      s.position.set(-1.1, 3.05, -0.15); Mk.remove(P.mSign); Mk.add(s); P.mSign = s; out.sign = s;
    }

    // Laterite Kaduna compound ground + factory concrete slab
    M(new THREE.PlaneGeometry(22, 13).rotateX(-Math.PI / 2), stex(texEarth(), 0.95), set, 0, 0.004, -1.4);
    var slabG = Extrude(rrShape(4.6, 3.6, 0.05), { depth: 0.06, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, curveSegments: 3 });
    slabG.rotateX(-Math.PI / 2);
    M(slabG, stex(texConcrete(), 0.9), set, -1.55, 0, -1.1);
    var Y0 = 0.07;

    // Open concrete drainage channel (gutter) with rusty-brown iron-stained water between factory & stall
    var drain = new THREE.Group(); set.add(drain); out.drainage = drain;
    var concMat = stex(texConcrete(), 0.9);
    M(new THREE.BoxGeometry(0.12, 0.14, 6.2), concMat, drain, 0.92, 0.05, -0.3);
    M(new THREE.BoxGeometry(0.12, 0.14, 6.2), concMat, drain, 1.38, 0.05, -0.3);
    M(new THREE.BoxGeometry(0.42, 0.02, 6.2), sstd("#6e523c", 0.9), drain, 1.15, 0.015, -0.3);
    // iron-stained rusty water surface in the drainage channel
    M(new THREE.PlaneGeometry(0.36, 6.1).rotateX(-Math.PI / 2),
      sstd("#8f4a22", 0.18, 0.08, { transparent: true, opacity: 0.82 }), drain, 1.15, 0.055, -0.3);
    // flat concrete stepping bridge over the gutter
    M(new THREE.BoxGeometry(0.68, 0.06, 0.72), concMat, drain, 1.15, 0.09, 0.75);
    tagPart(drain, "drainage");

    // Factory filling shed (block back wall, timber posts, lean-to zinc roof)
    var shed = new THREE.Group(); set.add(shed); out.shed = shed;
    M(new THREE.BoxGeometry(4.8, 2.85, 0.2), stex(texPlaster(), 0.9), shed, -1.45, 1.425, -2.9);
    var postMat = stex(texWood(71, "#7a5230", "#43301b"), 0.9);
    [[-3.65, -2.7], [0.65, -2.7], [-3.65, 0.35], [0.65, 0.35]].forEach(function (pp) {
      var ph = pp[1] > 0 ? 2.38 : 2.75;
      M(new THREE.BoxGeometry(0.1, ph, 0.1), postMat, shed, pp[0], ph / 2, pp[1]);
    });
    M(gPlank(4.4, 0.12, 0.08), postMat, shed, -1.5, 2.32, 0.35);
    var roof = M(gZinc(4.8, 3.6), stex(texZinc(), 0.58, { metalness: 0.42, side: THREE.DoubleSide }), shed, -1.5, 2.6, -1.15);
    roof.rotation.x = 0.12;
    tagPart(shed, "shed");

    // 1. Iconic blue HDPE overhead water tank on steel trestle (left side of shed)
    out.waterTank = createWaterTank({ label: opts.tankLabel || "AUDU PURE WATER", drip: opts.drip });
    out.waterTank.position.set(-2.75, Y0, -1.65);
    out.waterTank.rotation.y = 0.22;
    set.add(out.waterTank);

    // 2. Treatment powder sack on the concrete slab
    out.powderSack = createPowderSack({ label: "TREATMENT POWDER", stamp: opts.sackStamp });
    out.powderSack.position.set(-0.85, Y0, -1.5);
    out.powderSack.rotation.y = 0.28;
    set.add(out.powderSack);

    // 3. Sachet delivery crates (inspection crate with rusty sachets on low bench + stack of clear crates)
    var crateBench = createTable({ w: 0.85, d: 0.5, h: 0.42, seed: 79, base: "#8f6338", stretcher: false });
    crateBench.position.set(-0.95, Y0, 0.25); set.add(crateBench); out.crateBench = crateBench;
    out.rustyCrate = createSachetCrate({ rusty: opts.rusty !== false, color: "#1c63b8", seed: 41 });
    out.rustyCrate.position.set(-0.95, Y0 + 0.42, 0.25);
    out.rustyCrate.rotation.y = 0.14;
    set.add(out.rustyCrate);

    out.clearCrate1 = createSachetCrate({ rusty: false, color: "#1d7a4c", seed: 47 });
    out.clearCrate1.position.set(-2.1, Y0, -0.15);
    out.clearCrate1.rotation.y = -0.18;
    set.add(out.clearCrate1);
    out.clearCrate2 = createSachetCrate({ rusty: false, color: "#1c63b8", seed: 53 });
    out.clearCrate2.position.set(-2.1, Y0 + 0.26, -0.15);
    out.clearCrate2.rotation.y = -0.12;
    set.add(out.clearCrate2);

    // 4. Mama Ngozi's Honey Stall beside the drainage channel (right side)
    out.honeyStall = createHoneyStall({});
    out.honeyStall.position.set(2.55, 0, -0.18);
    out.honeyStall.rotation.y = -0.18;
    set.add(out.honeyStall);

    // Background Sabon Gari compound wall, neighbouring buildings & trees
    var bgG = new THREE.Group(); set.add(bgG); bgG.userData.partId = "scenery";
    M(new THREE.BoxGeometry(16, 1.8, 0.2), stex(texBlocks(), 0.95), bgG, 0, 0.9, -5.6);
    var h1 = createHouse(4.2, 2.8, 3.0); h1.position.set(-5.8, 0, -4.1); h1.rotation.y = 0.14; bgG.add(h1);
    var h2 = createHouse(4.6, 3.0, 3.0); h2.position.set(5.8, 0, -4.3); h2.rotation.y = -0.2; bgG.add(h2);
    var t1 = createTree(5, 1.0); t1.position.set(4.7, 0, -2.3); bgG.add(t1);
    var t2 = createTree(9, 0.88); t2.position.set(-4.9, 0, -1.5); bgG.add(t2);
    out.scenery = bgG;

    bakeEach([shed, drain, bgG, crateBench]);

    out.spots = {
      audu: [0.1, Y0, -0.7], ngozi: [1.7, 0, -0.8],
      zainab: [-1.1, 0, 1.6], chidi: [0.9, 0, 1.7], eze: [2.1, 0, 1.1]
    };
    out.facing = { audu: 0, ngozi: -0.2, zainab: 0.25, chidi: -0.2, eze: -0.35 };
    out.shots = allShots();
    out.setRusty = function (on) { out.rustyCrate.setRusty(on); return out; };
    out.update = function (dt, t) {
      dt = Math.min(dt || 0, 0.05);
      out.waterTank.update(dt, t);
    };
    out.highlighter = function (scene) { return makeHighlighter(scene || set); };
    out.props = {
      waterTank: out.waterTank, tankTap: out.waterTank.parts.tap,
      sachetCrate: out.rustyCrate, rustyCrate: out.rustyCrate, clearCrate: out.clearCrate1,
      powderSack: out.powderSack, drainage: drain,
      honeyStall: out.honeyStall, honeyJars: out.honeyStall.parts.jars,
      umbrella: out.honeyStall.parts.umbrella, shed: shed, factory: set
    };
    finish(api, out.props);
    return out;
  }

  /* 7. dressLab(api, opts): Set 2 (api.props.lab, x = 40, bench top y = 0.99) ->
     Mr Eze's SS3 School Chemistry Laboratory. */
  function dressLab(api, opts) {
    opts = opts || {};
    var L = api.props.lab, P = api.props, out = {}, people = collectPeople(api), TY = 0.99;
    out.hidden = [];
    if (!opts.keepLabProps) {
      [P.balance, P.burette, P.flask, P.vflask, P.bench].forEach(function (x) {
        if (x && x.visible) { hide(x); out.hidden.push(x); }
      });
      L.children.forEach(function (c) {
        if (c.isGroup && people.indexOf(c) < 0 && Math.abs(c.position.y - TY) < 0.02 && c.visible) {
          c.visible = false; out.hidden.push(c);
        }
      });
    }
    if (P.lSign && opts.sign !== false && api.sign) {
      var s = api.sign(opts.signText || "SCHOOL CHEMISTRY LABORATORY", "rgba(30,90,160,0.95)", "#fff", 0.36);
      s.position.set(-0.4, 3.45, -3.05); L.remove(P.lSign); L.add(s); P.lSign = s; out.sign = s;
    }

    var set = new THREE.Group(); set.name = "qual-lab-set"; L.add(set); out.set = set;
    // terrazzo laboratory floor
    M(new THREE.PlaneGeometry(11.6, 6.4).rotateX(-Math.PI / 2), stex(texTerrazzo(), 0.55), set, 0, 0.016, 0);

    // main chemistry lab bench (top at y = 0.99)
    out.bench = createLabBench({ w: 5.0, d: 1.05 });
    out.bench.position.set(-0.2, 0, -2.3);
    set.add(out.bench);

    // primary Qualitative Analysis Lab Station on the bench (y = 0.99)
    out.station = createLabStation({
      includeBoard: false,
      tubes: opts.tubes,
      flame: opts.flame
    });
    out.station.position.set(-0.1, TY, -2.25);
    set.add(out.station);

    // samples brought from Sabon Gari on the left side of the bench: rusty sachet + honey jar
    var sampleSachet = M(gSachetPillow(0.135, 0.068, 0.145), new THREE.MeshPhysicalMaterial({
      color: 0xd99b6c, map: texSachet(true), roughness: 0.22, transparent: true, opacity: 0.88, clearcoat: 0.7
    }), set, -1.55, TY + 0.036, -2.18, 0, 0.3, 0);
    tagPart(sampleSachet, "sampleSachet"); out.sampleSachet = sampleSachet;

    out.sampleHoney = createHoneyJar({ scale: 0.95, color: "#d4840e", part: "sampleHoney" });
    out.sampleHoney.position.set(-1.22, TY, -2.26);
    set.add(out.sampleHoney);

    // wall-mounted framed Chalkboard ("QUALITATIVE ANALYSIS · OBSERVATION | INFERENCE")
    out.board = createBoard({ w: 2.25, h: 1.18, lines: opts.boardLines });
    out.board.position.set(0.0, 1.98, -3.07);
    set.add(out.board);

    // wall chart of cation precipitate colours
    out.chart = createPoster(texQualChart(), 0.64, 0.8, "qualChart");
    out.chart.position.set(-2.35, 1.95, -3.08);
    set.add(out.chart);

    // reagent shelf on right back wall
    var shelf = new THREE.Group(); shelf.position.set(2.35, 1.65, -2.95); set.add(shelf);
    M(gPlank(1.15, 0.22, 0.025), stex(texWood(83, "#8a5a32", "#4f3218"), 0.7), shelf, 0, 0, 0);
    [["AgNO₃", "#6e3a12", true], ["HNO₃", "#c4302b", true], ["KI", "#1e5fa8", false]].forEach(function (rs, i) {
      var rb = createReagentBottle(rs[0], "LAB STOCK", { band: rs[1], amber: rs[2] });
      rb.position.set(-0.34 + i * 0.34, 0.025, 0); shelf.add(rb);
    });
    tagPart(shelf, "shelf");

    // lab stools positioned clear of story-run character spots
    out.stools = new THREE.Group(); set.add(out.stools);
    [[-2.45, -1.35], [2.55, -1.35], [-1.55, -0.45]].forEach(function (sp) {
      var st = createStool({}); st.position.set(sp[0], 0, sp[1]); st.rotation.y = sp[0]; out.stools.add(st);
    });
    tagPart(out.stools, "stools");

    bakeEach([out.bench, out.stools, out.chart]);

    out.spots = {
      eze: [-1.9, 0, -1.4], zainab: [-1.0, 0, -1.3],
      audu: [0.6, 0, -0.9], chidi: [1.2, 0, -0.8], ngozi: [2.0, 0, -1.2]
    };
    out.facing = { eze: 0.25, zainab: 0.1, audu: -0.15, chidi: -0.25, ngozi: -0.35 };
    out.shots = allShots();
    out.setBoard = function (lines) { out.board.setBoard(lines); return out; };
    out.setFlame = function (on) { out.station.setFlame(on); return out; };
    out.setTube = function (i, c, p) { out.station.setTube(i, c, p); return out; };
    out.update = function (dt, t) {
      dt = Math.min(dt || 0, 0.05);
      out.station.update(dt, t);
    };
    out.highlighter = function (scene) { return makeHighlighter(scene || set); };
    out.props = {
      bench: out.bench, labStation: out.station,
      tubeRack: out.station.parts.tubeRack, reagents: out.station.parts.reagents,
      bunsen: out.station.parts.bunsen, board: out.board, chart: out.chart,
      sampleSachet: sampleSachet, sampleHoney: out.sampleHoney, stools: out.stools,
      "tube-1": out.station.parts["tube-1"], "tube-2": out.station.parts["tube-2"],
      "tube-3": out.station.parts["tube-3"], "tube-4": out.station.parts["tube-4"]
    };
    finish(api, out.props);
    return out;
  }

  /* ================================================================ counting & export */
  function triangles(obj) {
    var n = 0;
    obj.traverseVisible(function (o) {
      if (!o.isMesh || !o.geometry) return;
      var gg = o.geometry, t = (gg.index ? gg.index.count : gg.attributes.position.count) / 3;
      n += o.isInstancedMesh ? t * o.count : t;
    });
    return Math.round(n);
  }
  function drawCalls(obj) {
    var n = 0;
    obj.traverseVisible(function (o) { if (o.isMesh || o.isSprite) n++; });
    return n;
  }
  function q1(fn) { return function (o) { var a = arguments; return withQ(o && o.quality, function () { return fn.apply(null, a); }); }; }
  function q2(fn) {
    return function (api, o) {
      var a = arguments;
      return withQ(o && o.quality, function () {
        var out = fn.apply(null, a);
        out.quality = QL ? "low" : "high";
        return out;
      });
    };
  }

  global.SachetFactoryProps = {
    version: 1,
    quality: function (q) { return resolveQ(q === "auto" ? undefined : q) ? "low" : "high"; },
    createWaterTank: q1(createWaterTank),
    createSachetCrate: q1(createSachetCrate),
    createPowderSack: q1(createPowderSack),
    createHoneyStall: q1(createHoneyStall),
    createLabStation: q1(createLabStation),
    createHoneyJar: q1(createHoneyJar),
    createTubeRack: q1(createTubeRack),
    createReagentBottle: q1(createReagentBottle),
    createBunsenBurner: q1(createBunsenBurner),
    createBoard: q1(createBoard),
    createTable: q1(createTable),
    createStool: q1(createStool),
    createLabBench: q1(createLabBench),
    dressFactory: q2(dressFactory),
    dressLab: q2(dressLab),
    shots: allShots,
    makeHighlighter: makeHighlighter,
    tagPart: tagPart,
    bake: bake,
    triangles: triangles,
    drawCalls: drawCalls
  };
})(window);
