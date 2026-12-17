/* =========================================================
   StudyPipe · CircleStageProps v1 — 3D StoryStage props & cast
   for the SS2 Circle Theorems unit ("The Oke-Ado Circular Stage Blueprint", Ibadan).
   Classic script (no ES modules), 100% offline, uses window.THREE
   (and window.StoryStage for character building in cast()).

   Scale: 1 unit = 1 metre, y up (StoryStage scale: people ≈ 1.8 m tall).
   Set 1 (Oke-Ado Youth Centre courtyard): world origin x ≈ 0, circular concrete stage R = 3.1 m (1:3.2 scale for r = 10 m blueprint).
   Set 2 (School Geometry & Technical Drawing Studio): world x = 40 (StoryStage lab group).

   API:
     CircleStageProps.dressCourtyard(api, opts) -> { set, props, spots, facing, shots, setBeat, update, ... }
     CircleStageProps.dressStudio(api, opts)    -> { set, props, spots, facing, shots, setBeat, update, ... }
     CircleStageProps.cast(api, opts)           -> { musa, bola, kemi, olatunji, props, spots, shots, setBeat, move, toStudio, toCourtyard }
     Individual builders: createStageApron, createCentrePeg, createTimberBaffle, createCanopyPoles,
       createFloodlightTower, createSafetyRail, createConduitLines, createDraftingEasel,
       createDraftingTable, createPinboard, createDrawingTools, createChalkboard
     Utilities: shots(), quality(q), makeHighlighter(scene), triangles(obj), drawCalls(obj)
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
    if (opts.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(opts.repeat[0], opts.repeat[1]); }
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
    var o = { color: color, roughness: rough == null ? 0.65 : rough, metalness: metal || 0 };
    if (extra) for (var k in extra) o[k] = extra[k];
    return new THREE.MeshStandardMaterial(o);
  }
  function tex(map, rough, extra) {
    var o = { map: map, roughness: rough == null ? 0.72 : rough, metalness: 0 };
    if (extra) for (var k in extra) o[k] = extra[k];
    return new THREE.MeshStandardMaterial(o);
  }
  function v3(a) { return Array.isArray(a) ? new V3(a[0], a[1], a[2]) : a; }

  function tagPart(obj, key) {
    if (!obj) return obj;
    obj.userData.partId = key;
    obj.traverse(function (c) { if (!c.userData.partId) c.userData.partId = key; });
    return obj;
  }
  function attachCompat(g, parts, updateFn, setStateFn) {
    g.userData.parts = parts || {};
    g.userData.update = updateFn || function () {};
    g.userData.setState = setStateFn || function () {};
    g.group = g; g.parts = g.userData.parts; g.tick = g.userData.update; g.update = g.userData.update; g.setState = g.userData.setState;
    return g;
  }
  function makeHighlighter(scene) {
    var saved = [];
    function clear() { for (var i = 0; i < saved.length; i++) saved[i].mesh.material = saved[i].orig; saved.length = 0; }
    function highlight(partName, colorHex) {
      clear();
      if (!partName || !scene) return;
      var col = new THREE.Color(colorHex != null ? colorHex : 0xffc847);
      scene.traverse(function (o) {
        if (!o.isMesh || !o.material || o.userData.partId !== partName) return;
        var m = Array.isArray(o.material) ? o.material[0] : o.material;
        if (!m || !m.emissive) return;
        var c = m.clone(); c.emissive = col.clone(); c.emissiveIntensity = 0.6;
        saved.push({ mesh: o, orig: o.material }); o.material = c;
      });
    }
    return { highlight: highlight, clear: clear };
  }

  /* ================================================================ geometry helpers */
  function gLathe(profile, segs, phi0, phiLen) {
    segs = segs || 24; if (QL) segs = Math.max(8, Math.round(segs * 0.55));
    var pts = profile.map(function (p) { return new THREE.Vector2(Math.max(0.0004, p[0]), p[1]); });
    return new THREE.LatheGeometry(pts, segs, phi0 == null ? 0 : phi0, phiLen || TAU);
  }
  var _up = new V3(0, 1, 0);
  function gRod(a, b, r, seg, r2) {
    a = v3(a); b = v3(b);
    var d = new V3().subVectors(b, a), len = d.length();
    if (len < 0.0001) return new THREE.BufferGeometry();
    seg = seg || 10; if (QL) seg = Math.max(5, Math.round(seg * 0.6));
    var g = new THREE.CylinderGeometry(r2 == null ? r : r2, r, len, seg, 1, false);
    var q = new THREE.Quaternion().setFromUnitVectors(_up, d.clone().normalize());
    g.applyMatrix4(new THREE.Matrix4().compose(a.clone().addScaledVector(d, 0.5), q, new V3(1, 1, 1)));
    return g;
  }
  function Extrude(shape, o) {
    var q = {}; for (var k in o) q[k] = o[k];
    q.curveSegments = QL ? Math.max(4, Math.round((o.curveSegments || 12) * 0.5)) : (o.curveSegments || 12);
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
  function gPlank(len, w, t, r) {
    var g = Extrude(rrShape(w, t, Math.min(r || 0.005, t / 3), 0, t / 2), { depth: len, bevelEnabled: false, curveSegments: 4 });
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

  /* ---------- merge static meshes ---------- */
  function mergeGeos(list) {
    var parts = [], total = 0;
    list.forEach(function (g) {
      var ng = g.index ? g.toNonIndexed() : g;
      if (!ng.attributes.normal) ng.computeVertexNormals();
      parts.push(ng);
      total += ng.attributes.position.count;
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

  /* ---------- shared material & texture cache ---------- */
  var MATS = {}, TEX = {};
  function once(key, make) { return TEX[key] || (TEX[key] = make()); }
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

  /* ================================================================ procedural textures */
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
  function woodGrain(g, w, h, dark, n, seed) {
    var r = rng(seed); g.strokeStyle = dark;
    for (var i = 0; i < n; i++) {
      g.globalAlpha = 0.12 + r() * 0.28; g.lineWidth = 0.7 + r() * 1.5;
      var y = r() * h, a = r() * 6, f = 0.01 + r() * 0.028;
      g.beginPath();
      for (var x = 0; x <= w; x += 8) g.lineTo(x, y + Math.sin(x * f + a) * (2 + r() * 2));
      g.stroke();
    }
    g.globalAlpha = 1;
  }

  function texEarth() {
    return once("earth", function () {
      return canvasTex(512, 512, function (g, w, h) {
        g.fillStyle = "#b07145"; g.fillRect(0, 0, w, h);
        var r = rng(11);
        for (var i = 0; i < 24; i++) {
          var gx = r() * w, gy = r() * h, gr = g.createRadialGradient(gx, gy, 2, gx, gy, 45 + r() * 85);
          gr.addColorStop(0, "rgba(128,68,34,0.32)"); gr.addColorStop(1, "rgba(128,68,34,0)");
          g.fillStyle = gr; g.fillRect(0, 0, w, h);
        }
        speckle(g, w, h, ["#7d4426", "#cf8d59", "#65381e", "#dfb082", "#8e8274"], 2200, 13, 1.6, 0.2);
        speckle(g, w, h, ["#e4d2b7", "#6f6459"], 120, 17, 3.0, 0.28);
      }, { repeat: [7, 4] });
    });
  }

  function texStageDeck() {
    return once("stageDeck", function () {
      return canvasTex(1024, 1024, function (g, w, h) {
        var cx = w / 2, cy = h / 2, R = w * 0.47;
        g.fillStyle = "#c8c4bc"; g.fillRect(0, 0, w, h);
        // subtle trowel concrete texture
        speckle(g, w, h, ["#b2aea5", "#d9d6cf", "#9c9890", "#e6e2da"], 4500, 21, 1.9, 0.22);
        // concentric expansion joints
        g.strokeStyle = "rgba(85,82,76,0.35)"; g.lineWidth = 3;
        [0.32, 0.66, 0.94].forEach(function (f) {
          g.beginPath(); g.arc(cx, cy, R * f, 0, TAU); g.stroke();
        });
        // radial concrete score lines every 30 deg
        g.strokeStyle = "rgba(92,88,82,0.28)"; g.lineWidth = 2;
        for (var a = 0; a < 12; a++) {
          var ang = (a * Math.PI) / 6;
          g.beginPath();
          g.moveTo(cx + Math.cos(ang) * R * 0.14, cy + Math.sin(ang) * R * 0.14);
          g.lineTo(cx + Math.cos(ang) * R * 0.98, cy + Math.sin(ang) * R * 0.98);
          g.stroke();
        }
        // outer white-painted architectural rim ring + degree ticks
        g.strokeStyle = "rgba(248,244,232,0.75)"; g.lineWidth = 7;
        g.beginPath(); g.arc(cx, cy, R * 0.96, 0, TAU); g.stroke();
        g.strokeStyle = "rgba(42,58,74,0.55)"; g.lineWidth = 3;
        for (var d = 0; d < 36; d++) {
          var ta = (d * TAU) / 36;
          var r0 = R * (d % 3 === 0 ? 0.89 : 0.925), r1 = R * 0.96;
          g.beginPath();
          g.moveTo(cx + Math.cos(ta) * r0, cy + Math.sin(ta) * r0);
          g.lineTo(cx + Math.cos(ta) * r1, cy + Math.sin(ta) * r1);
          g.stroke();
        }
        // crisp architectural stencil on apron
        g.save();
        g.fillStyle = "rgba(35,52,70,0.62)";
        g.font = "700 28px ui-monospace, monospace";
        g.textAlign = "center";
        g.fillText("OKE-ADO STAGE · r = 10 m", cx, cy + R * 0.78);
        g.font = "700 32px Georgia, serif";
        g.fillText("O", cx + 30, cy - 18);
        g.restore();
      });
    });
  }

  function texConcreteRim() {
    return once("concRim", function () {
      return canvasTex(256, 256, function (g, w, h) {
        g.fillStyle = "#b5b0a6"; g.fillRect(0, 0, w, h);
        speckle(g, w, h, ["#9a958b", "#cbc6bd", "#807b72"], 1200, 29, 1.8, 0.28);
      }, { repeat: [8, 1] });
    });
  }

  function texWood(seed, base, dark) {
    var k = "wood_" + seed + "_" + base;
    return once(k, function () {
      return canvasTex(256, 256, function (g, w, h) {
        g.fillStyle = base || "#a56d3b"; g.fillRect(0, 0, w, h);
        woodGrain(g, w, h, dark || "#5c3718", 55, seed || 31);
      });
    });
  }

  function texHazard() {
    return once("hazard", function () {
      return canvasTex(256, 64, function (g, w, h) {
        g.fillStyle = "#eab308"; g.fillRect(0, 0, w, h);
        g.fillStyle = "#1c1f26";
        for (var x = -64; x < w + 64; x += 48) {
          g.beginPath();
          g.moveTo(x, 0); g.lineTo(x + 22, 0); g.lineTo(x - 10, h); g.lineTo(x - 32, h);
          g.closePath(); g.fill();
        }
      }, { repeat: [4, 1] });
    });
  }

  function texBlocks() {
    return once("blocks", function () {
      return canvasTex(256, 128, function (g, w, h) {
        g.fillStyle = "#cfc8bc"; g.fillRect(0, 0, w, h);
        g.strokeStyle = "#9d9689"; g.lineWidth = 3;
        for (var r = 0; r < 4; r++) {
          var y = r * 32;
          g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
          var off = (r % 2) * 32;
          for (var x = off; x < w; x += 64) {
            g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 32); g.stroke();
          }
        }
        speckle(g, w, h, ["#b4ad9f", "#dfd9ce", "#8e887d"], 500, 41, 1.5, 0.25);
      }, { repeat: [10, 2] });
    });
  }

  function texStudioFloor() {
    return once("studioFloor", function () {
      return canvasTex(512, 512, function (g, w, h) {
        g.fillStyle = "#dcd6ca"; g.fillRect(0, 0, w, h);
        g.strokeStyle = "rgba(120,115,105,0.28)"; g.lineWidth = 2;
        for (var i = 0; i <= 4; i++) {
          g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, h); g.stroke();
          g.beginPath(); g.moveTo(0, i * 128); g.lineTo(w, i * 128); g.stroke();
        }
        speckle(g, w, h, ["#b9b1a2", "#eeeae2", "#9c9488", "#c59d6d"], 1800, 47, 1.7, 0.25);
      }, { repeat: [4, 3] });
    });
  }

  function texCork() {
    return once("cork", function () {
      return canvasTex(256, 256, function (g, w, h) {
        g.fillStyle = "#b88954"; g.fillRect(0, 0, w, h);
        speckle(g, w, h, ["#8f6435", "#cfa26c", "#744e26", "#ddb483"], 2000, 53, 1.8, 0.35);
      });
    });
  }

  function texSetSquare(col) {
    return once("setsq_" + col, function () {
      return canvasTex(256, 256, function (g, w, h) {
        g.fillStyle = col || "rgba(245,190,66,0.52)";
        g.fillRect(0, 0, w, h);
        g.strokeStyle = "rgba(20,28,40,0.75)";
        for (var i = 0; i <= 256; i += 8) {
          var len = i % 32 === 0 ? 18 : 10;
          g.lineWidth = i % 32 === 0 ? 2 : 1;
          g.beginPath(); g.moveTo(i, h); g.lineTo(i, h - len); g.stroke();
          g.beginPath(); g.moveTo(0, i); g.lineTo(len, i); g.stroke();
        }
      });
    });
  }

  /* ---------- blueprint & chalkboard procedural painters ---------- */
  var LESSON_THEMES = {
    1: {
      title: "L01 · CHORDS & BURIED PEG O",
      sub: "r = 10 m · AB = 16 m · OM ⊥ AB ⇒ d = 6 m",
      board: ["L01 · CHORD–CENTRE SYMMETRY", "OM ⊥ AB  ⇔  AM = MB", "r = 10 m, AB = 16 m ⇒ d = √(10²−8²) = 6 m"],
      mode: "chord"
    },
    2: {
      title: "L02 · ANGLE AT CENTRE (108° → 54°)",
      sub: "∠AOB = 2·∠ACB · Same Segment · Semicircle 90°",
      board: ["L02 · ANGLE AT THE CENTRE", "∠AOB = 2 × ∠ACB  (108° → 54°)", "Same segment: equal · Semicircle: 90°"],
      mode: "centre"
    },
    3: {
      title: "L03 · CYCLIC CANOPY (76° + 104°)",
      sub: "P, Q, R, S on rim · Trap: PXOY ≠ cyclic",
      board: ["L03 · CYCLIC QUADRILATERALS", "∠P + ∠R = 180°  (76° + 104° = 180°)", "Exterior ∠ = interior opposite · O ≠ on rim"],
      mode: "cyclic"
    },
    4: {
      title: "L04 · FLOODLIGHT TOWER K TANGENTS",
      sub: "OK = 26 m, r = 10 m ⇒ KM = KN = 24 m",
      board: ["L04 · TANGENTS TO A CIRCLE", "Tangent ⊥ Radius  (∠OMK = ∠ONK = 90°)", "KM = KN = √(26² − 10²) = 24 m"],
      mode: "tangent"
    },
    5: {
      title: "L05 · SAFETY RAIL ALT. SEGMENT (64°)",
      sub: "∠UMP = ∠MRP = 64° · Near side ∠MSP = 116°",
      board: ["L05 · ALTERNATE SEGMENT THEOREM", "Tangent–chord ∠UMP = far ∠MRP = 64°", "Same-side trap: ∠MSP = 180° − 64° = 116°"],
      mode: "alt"
    },
    6: {
      title: "L06 · FLOOR CONDUITS & EXTERNAL DUCT",
      sub: "6 × 4 = 3 × 8 = 24 · PT² = 4 × 9 = 36 ⇒ PT = 6 m",
      board: ["L06 · INTERSECTING CHORDS & SECANT", "Internal: AX · XB = CX · XD  (6·4 = 3·8)", "External: PT² = PE · PF  (4 × 9 = 36 ⇒ 6 m)"],
      mode: "chords"
    },
    7: {
      title: "L07 · OKE-ADO FINAL AUDIT (5 ANGLES)",
      sub: "Mark Radii & 90° · Match Shape · Move",
      board: ["L07 · MARK · MATCH · MOVE", "1. Mark equal radii & 90° corners", "2. Match theorem shape · 3. State WAEC reason"],
      mode: "audit"
    }
  };

  function drawBlueprint(lessonNum) {
    var info = LESSON_THEMES[lessonNum] || LESSON_THEMES[1];
    return function (g, w, h) {
      // classic Prussian blueprint sheet
      g.fillStyle = "#163b6b"; g.fillRect(0, 0, w, h);
      // subtle drafting grid
      g.strokeStyle = "rgba(180,220,255,0.14)"; g.lineWidth = 1;
      for (var x = 0; x <= w; x += 24) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
      for (var y = 0; y <= h; y += 24) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      // outer white architectural border
      g.strokeStyle = "#e8f4ff"; g.lineWidth = 4;
      g.strokeRect(14, 14, w - 28, h - 28);
      // title block bottom
      g.fillStyle = "rgba(10,28,54,0.85)"; g.fillRect(18, h - 76, w - 36, 58);
      g.strokeStyle = "rgba(232,244,255,0.6)"; g.lineWidth = 2; g.strokeRect(18, h - 76, w - 36, 58);
      g.fillStyle = "#ffffff"; g.font = "700 22px ui-monospace, monospace"; g.textAlign = "left";
      g.fillText(info.title, 30, h - 49);
      g.fillStyle = "#a8d8ff"; g.font = "600 16px ui-monospace, monospace";
      g.fillText(info.sub, 30, h - 26);

      // geometric schematic in upper area
      var cx = w * 0.5, cy = (h - 76) * 0.52, R = Math.min(w, h - 90) * 0.34;
      g.strokeStyle = "#ffffff"; g.lineWidth = 3.5;
      g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke();
      // centre peg O
      g.fillStyle = "#facc15";
      g.beginPath(); g.arc(cx, cy, 5, 0, TAU); g.fill();
      g.fillStyle = "#facc15"; g.font = "700 18px Georgia, serif"; g.fillText("O", cx + 8, cy - 6);

      function pt(deg) { var a = (deg * Math.PI) / 180; return [cx + Math.cos(a) * R, cy - Math.sin(a) * R]; }
      function seg(p1, p2, col, lw) {
        g.strokeStyle = col || "#7dd3fc"; g.lineWidth = lw || 3;
        g.beginPath(); g.moveTo(p1[0], p1[1]); g.lineTo(p2[0], p2[1]); g.stroke();
      }
      function dot(p, lbl, col) {
        g.fillStyle = col || "#ffffff"; g.beginPath(); g.arc(p[0], p[1], 5, 0, TAU); g.fill();
        if (lbl) { g.font = "700 18px ui-monospace, monospace"; g.fillText(lbl, p[0] + 8, p[1] - 6); }
      }

      if (info.mode === "chord") {
        var A = pt(217), B = pt(323), M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
        seg(A, B, "#fbbf24", 4); seg([cx, cy], M, "#38bdf8", 3); seg([cx, cy], A, "#93c5fd", 2);
        g.strokeStyle = "#38bdf8"; g.lineWidth = 2; g.strokeRect(M[0], M[1] - 12, 12, 12);
        dot(A, "A"); dot(B, "B"); dot(M, "M", "#38bdf8");
      } else if (info.mode === "centre") {
        var A2 = pt(216), B2 = pt(324), C2 = pt(105);
        seg([cx, cy], A2, "#fbbf24", 3); seg([cx, cy], B2, "#fbbf24", 3);
        seg(C2, A2, "#38bdf8", 3); seg(C2, B2, "#38bdf8", 3);
        dot(A2, "A"); dot(B2, "B"); dot(C2, "C", "#38bdf8");
        g.fillStyle = "#fbbf24"; g.font = "700 18px ui-monospace, monospace"; g.fillText("108°", cx - 18, cy + 32);
        g.fillStyle = "#38bdf8"; g.fillText("54°", C2[0] - 8, C2[1] + 28);
      } else if (info.mode === "cyclic") {
        var P3 = pt(150), Q3 = pt(40), R3 = pt(315), S3 = pt(235);
        seg(P3, Q3, "#38bdf8", 3); seg(Q3, R3, "#38bdf8", 3); seg(R3, S3, "#38bdf8", 3); seg(S3, P3, "#38bdf8", 3);
        dot(P3, "P"); dot(Q3, "Q"); dot(R3, "R"); dot(S3, "S");
        g.fillStyle = "#fbbf24"; g.font = "700 17px ui-monospace, monospace";
        g.fillText("76°", P3[0] + 16, P3[1] + 16); g.fillText("104°", R3[0] - 46, R3[1] - 12);
      } else if (info.mode === "tangent") {
        var K4 = [cx + R * 1.9, cy], M4 = pt(62), N4 = pt(298);
        seg([cx, cy], M4, "#93c5fd", 2.5); seg([cx, cy], N4, "#93c5fd", 2.5); seg([cx, cy], K4, "#94a3b8", 2);
        seg(K4, M4, "#fbbf24", 3.5); seg(K4, N4, "#fbbf24", 3.5);
        dot(M4, "M"); dot(N4, "N"); dot(K4, "K", "#fbbf24");
      } else if (info.mode === "alt") {
        var M5 = pt(270), P5 = pt(38), R5 = pt(135);
        seg([cx - R * 1.15, M5[1]], [cx + R * 1.15, M5[1]], "#fbbf24", 3.5);
        seg(M5, P5, "#38bdf8", 3); seg(P5, R5, "#38bdf8", 3); seg(R5, M5, "#38bdf8", 3);
        dot(M5, "M", "#fbbf24"); dot(P5, "P"); dot(R5, "R");
        g.fillStyle = "#fbbf24"; g.font = "700 17px ui-monospace, monospace";
        g.fillText("64°", M5[0] + 24, M5[1] - 10); g.fillText("64°", R5[0] + 8, R5[1] + 26);
      } else if (info.mode === "chords") {
        var A6 = pt(165), B6 = pt(350), C6 = pt(75), D6 = pt(245);
        seg(A6, B6, "#fbbf24", 3.5); seg(C6, D6, "#38bdf8", 3.5);
        dot(A6, "A"); dot(B6, "B"); dot(C6, "C"); dot(D6, "D");
      } else {
        var A7 = pt(210), B7 = pt(330), C7 = pt(30), D7 = pt(120);
        seg(A7, C7, "#fbbf24", 3.5); seg(A7, B7, "#38bdf8", 3); seg(B7, C7, "#38bdf8", 3);
        seg(C7, D7, "#34d399", 3); seg(D7, A7, "#34d399", 3);
        dot(A7, "A"); dot(B7, "B"); dot(C7, "C"); dot(D7, "D");
      }
    };
  }

  function drawBoard(lines) {
    return function (g, w, h) {
      g.fillStyle = "#19352b"; g.fillRect(0, 0, w, h);
      // subtle chalk dust clouding
      speckle(g, w, h, ["rgba(255,255,255,0.06)", "rgba(235,245,235,0.04)"], 180, 77, 18, 0.08);
      g.strokeStyle = "rgba(255,255,255,0.18)"; g.lineWidth = 2;
      g.strokeRect(18, 18, w - 36, h - 36);
      var ls = lines && lines.length ? lines : LESSON_THEMES[1].board;
      g.textAlign = "left";
      ls.forEach(function (line, i) {
        g.fillStyle = i === 0 ? "#fde68a" : "#f5f7f2";
        g.font = i === 0 ? "700 40px Georgia, serif" : "600 32px ui-monospace, monospace";
        g.fillText(line, 44, 108 + i * 94, w - 88);
      });
      // small chalk circle sketch on far right
      var cx = w - 130, cy = h - 135, r = 72;
      g.strokeStyle = "rgba(248,250,245,0.55)"; g.lineWidth = 3;
      g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.stroke();
      g.fillStyle = "#fde68a"; g.beginPath(); g.arc(cx, cy, 5, 0, TAU); g.fill();
      g.strokeStyle = "rgba(125,211,252,0.7)"; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(cx - r * 0.85, cy + r * 0.5); g.lineTo(cx, cy); g.lineTo(cx + r * 0.85, cy + r * 0.5); g.stroke();
    };
  }

  /* ================================================================ SET 1 PROPS */
  var STAGE_R = 3.05; // world radius for r = 10 m blueprint
  var DECK_Y = 0.14;  // top surface of concrete apron

  function createStageApron() {
    var g = new THREE.Group(), parts = {};
    var concMat = stex(texConcreteRim(), 0.9);
    var deckMat = new THREE.MeshStandardMaterial({ map: texStageDeck(), roughness: 0.85, metalness: 0 });
    var segs = S(64, 36);

    // Outer stepped concrete apron ring (curb)
    var curb = M(new THREE.CylinderGeometry(STAGE_R + 0.22, STAGE_R + 0.30, 0.11, segs), concMat, g, 0, 0.055, 0);
    // Main concrete circular deck
    var deck = M(new THREE.CylinderGeometry(STAGE_R, STAGE_R + 0.04, DECK_Y, segs), deckMat, g, 0, DECK_Y / 2, 0);
    // Raised bevelled rim lip (extruded ring via lathe)
    var lipProf = [[STAGE_R - 0.14, DECK_Y], [STAGE_R - 0.12, DECK_Y + 0.035], [STAGE_R + 0.03, DECK_Y + 0.035], [STAGE_R + 0.06, DECK_Y]];
    var lip = M(gLathe(lipProf, segs), sstd("#9e9a90", 0.85), g, 0, 0, 0);

    // Low terracotta back amphitheatre bench curve (partial arc on back rim)
    var benchProf = [[STAGE_R + 0.32, 0], [STAGE_R + 0.32, 0.38], [STAGE_R + 0.72, 0.38], [STAGE_R + 0.72, 0]];
    var backBench = M(gLathe(benchProf, S(28, 16), Math.PI * 0.72, Math.PI * 0.56), sstd("#a85c3a", 0.88), g, 0, 0, 0);

    parts.curb = curb; parts.deck = deck; parts.lip = lip; parts.backBench = backBench;
    tagPart(g, "stageApron");
    bake(g);
    return attachCompat(g, parts);
  }

  function createCentrePeg() {
    var g = new THREE.Group(), parts = {};
    var brass = sstd("#d4a438", 0.28, 0.85);
    var mortar = sstd("#8d8b85", 0.96);

    // Recessed surveyor's collar + knurled brass monument peg O
    var peg = M(gLathe([
      [0.0004, 0], [0.13, 0], [0.13, 0.018], [0.075, 0.025],
      [0.075, 0.055], [0.09, 0.062], [0.088, 0.082], [0.05, 0.095], [0.0004, 0.098]
    ], 24), brass, g, 0, 0, 0);
    // Engraved dark crosshair bars on top of peg
    var crossMat = sstd("#2b2314", 0.5, 0.4);
    M(new THREE.BoxGeometry(0.11, 0.008, 0.012), crossMat, g, 0, 0.096, 0);
    M(new THREE.BoxGeometry(0.012, 0.008, 0.11), crossMat, g, 0, 0.096, 0);

    // Fresh mortar heap that buries peg O in Lesson 1 beats 0..2
    var mortarCap = new THREE.Group(); mortarCap.userData.dyn = true; g.add(mortarCap);
    var dome = new THREE.SphereGeometry(0.24, S(18, 10), S(10, 6), 0, TAU, 0, Math.PI * 0.5);
    dome.scale(1.15, 0.55, 1.05);
    M(dome, mortar, mortarCap, 0, -0.005, 0);
    mortarCap.visible = false;

    parts.peg = peg; parts.mortarCap = mortarCap;
    tagPart(g, "centrePeg");
    g.setBuried = function (on) { mortarCap.visible = !!on; return g; };
    return attachCompat(g, parts, null, function (st) { if (st && st.buried != null) g.setBuried(st.buried); });
  }

  function createTimberBaffle() {
    var g = new THREE.Group(), parts = {};
    var wood = stex(texWood(33, "#9e6532", "#523015"), 0.78);
    var steel = sstd("#3a424d", 0.45, 0.75);
    var chalk = sstd("#f5f2e6", 0.9);
    // Chord AB at d = 0.6 * STAGE_R from O -> half-chord h = 0.8 * STAGE_R
    var d = STAGE_R * 0.6; // z = +1.83
    var halfLen = STAGE_R * 0.8; // x = ±2.44 -> total length ≈ 4.88
    var len = halfLen * 2;

    // Laminated timber baffle plank resting on cleats
    var plank = M(gPlank(len, 0.24, 0.11, 0.01), wood, g, 0, 0.02, d);
    // Top stiffening batten
    M(gPlank(len - 0.14, 0.08, 0.04, 0.005), stex(texWood(35, "#7d4c23", "#3d220d"), 0.8), g, 0, 0.13, d);
    // Bolted steel end cleats at A and B
    [-halfLen + 0.08, halfLen - 0.08].forEach(function (x) {
      M(new THREE.BoxGeometry(0.14, 0.18, 0.28), steel, g, x, 0.09, d);
      M(new THREE.CylinderGeometry(0.016, 0.016, 0.21, 8), sstd("#cbd5e1", 0.3, 0.8), g, x, 0.105, d);
    });
    // Midpoint M chalk mark + perpendicular line OM to centre O
    var perp = new THREE.Group(); perp.userData.dyn = true; g.add(perp);
    M(new THREE.BoxGeometry(0.04, 0.008, d), chalk, perp, 0, 0.006, d / 2);
    // 90° chalk right-angle corner at M
    M(new THREE.BoxGeometry(0.22, 0.009, 0.03), sstd("#38bdf8", 0.6), perp, 0.11, 0.008, d - 0.22);
    M(new THREE.BoxGeometry(0.03, 0.009, 0.22), sstd("#38bdf8", 0.6), perp, 0.22, 0.008, d - 0.11);

    parts.plank = plank; parts.perp = perp;
    tagPart(g, "timberBaffle");
    bake(g);
    g.setShowPerp = function (on) { perp.visible = !!on; return g; };
    return attachCompat(g, parts);
  }

  function createCanopyPoles() {
    var g = new THREE.Group(), parts = {};
    var galv = sstd("#94a3b8", 0.35, 0.8);
    var baseMat = sstd("#334155", 0.5, 0.7);
    var capMat = sstd("#d97706", 0.4, 0.5);
    var rimR = STAGE_R - 0.08;

    // 4 canopy anchor poles P, Q, R, S on rim (angles in radians around Y)
    var poleAngles = [
      { id: "poleP", ang: 2.35 },  // back-left
      { id: "poleQ", ang: 0.72 },  // back-right
      { id: "poleR", ang: -0.62 }, // front-right
      { id: "poleS", ang: -2.25 }  // front-left
    ];
    var pts = [];
    poleAngles.forEach(function (p) {
      var x = Math.cos(p.ang) * rimR, z = -Math.sin(p.ang) * rimR;
      pts.push([x, z]);
      var pg = new THREE.Group(); pg.position.set(x, 0, z); g.add(pg);
      // Circular steel baseplate + 4 anchor bolts
      M(new THREE.CylinderGeometry(0.14, 0.15, 0.025, 14), baseMat, pg, 0, 0.0125, 0);
      for (var b = 0; b < 4; b++) {
        var ba = (b * Math.PI) / 2 + 0.4;
        M(new THREE.CylinderGeometry(0.012, 0.012, 0.04, 6), galv, pg, Math.cos(ba) * 0.1, 0.025, Math.sin(ba) * 0.1);
      }
      // Galvanized steel upright mast + top clevis collar
      M(new THREE.CylinderGeometry(0.036, 0.042, 2.35, 10), galv, pg, 0, 1.18, 0);
      M(new THREE.CylinderGeometry(0.055, 0.055, 0.08, 10), capMat, pg, 0, 2.32, 0);
      M(new THREE.TorusGeometry(0.05, 0.012, 6, 12), galv, pg, 0, 2.39, 0);
      tagPart(pg, p.id);
      parts[p.id] = pg;
    });

    // Two front speaker stanchions (A & B, subtending 108° at O for Lesson 2)
    var spkGroup = new THREE.Group(); spkGroup.userData.dyn = true; g.add(spkGroup);
    var spkMat = sstd("#1e242c", 0.55, 0.25);
    var grillMat = sstd("#334155", 0.7, 0.5);
    [-0.94, 0.94].forEach(function (angOff, idx) {
      var a = -Math.PI / 2 + angOff; // ±54° from front (+z) => 108° central angle
      var x = Math.cos(a) * (rimR - 0.1), z = -Math.sin(a) * (rimR - 0.1);
      var sg = new THREE.Group(); sg.position.set(x, 0, z); sg.rotation.y = Math.atan2(-x, -z);
      M(new THREE.CylinderGeometry(0.025, 0.03, 1.35, 8), galv, sg, 0, 0.675, 0);
      M(new THREE.BoxGeometry(0.32, 0.46, 0.24), spkMat, sg, 0, 1.55, 0);
      M(new THREE.PlaneGeometry(0.26, 0.38), grillMat, sg, 0, 1.55, 0.122);
      M(new THREE.RingGeometry(0.055, 0.085, 16), sstd("#eab308", 0.4), sg, 0, 1.47, 0.125);
      spkGroup.add(sg);
      parts[idx === 0 ? "speakerA" : "speakerB"] = sg;
    });

    // Optional cyclic-quad floor tape lines PQRS (toggled in L03)
    var cyclicLines = new THREE.Group(); cyclicLines.userData.dyn = true; g.add(cyclicLines);
    var tapeMat = sstd("#0ea5e9", 0.5);
    for (var i = 0; i < 4; i++) {
      var p1 = pts[i], p2 = pts[(i + 1) % 4];
      M(gRod([p1[0], 0.012, p1[1]], [p2[0], 0.012, p2[1]], 0.018, 6), tapeMat, cyclicLines);
    }
    cyclicLines.visible = false;

    parts.speakers = spkGroup; parts.cyclicLines = cyclicLines;
    tagPart(g, "canopyPoles");
    g.setShowCyclic = function (on) { cyclicLines.visible = !!on; return g; };
    g.setShowSpeakers = function (on) { spkGroup.visible = !!on; return g; };
    return attachCompat(g, parts);
  }

  function createFloodlightTower() {
    var g = new THREE.Group(), parts = {};
    var steel = sstd("#7c8794", 0.42, 0.78);
    var darkSteel = sstd("#2b333e", 0.5, 0.7);
    var conc = sstd("#9f9a90", 0.92);
    var lampGlow = sstd("#fff7d6", 0.2, 0.1, { emissive: 0xffe58f, emissiveIntensity: 0.75 });

    // Concrete footing plinth
    M(new THREE.BoxGeometry(0.76, 0.26, 0.76), conc, g, 0, 0.13, 0);
    // 4-leg tapered steel lattice mast (height 3.9 m)
    var H = 3.85, b = 0.24, t = 0.11;
    var corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    corners.forEach(function (c) {
      M(gRod([c[0] * b, 0.26, c[1] * b], [c[0] * t, H, c[1] * t], 0.022, 6), steel, g);
    });
    // Horizontal & diagonal truss bracings (5 bays)
    var bays = 5;
    for (var i = 0; i < bays; i++) {
      var f0 = i / bays, f1 = (i + 1) / bays;
      var y0 = 0.26 + f0 * (H - 0.26), y1 = 0.26 + f1 * (H - 0.26);
      var r0 = b + (t - b) * f0, r1 = b + (t - b) * f1;
      for (var s = 0; s < 4; s++) {
        var c0 = corners[s], c1 = corners[(s + 1) % 4];
        M(gRod([c0[0] * r1, y1, c0[1] * r1], [c1[0] * r1, y1, c1[1] * r1], 0.012, 5), steel, g);
        M(gRod([c0[0] * r0, y0, c0[1] * r0], [c1[0] * r1, y1, c1[1] * r1], 0.01, 5), steel, g);
      }
    }
    // Upper floodlight crossbar & dual lamp housings aimed toward stage centre
    M(new THREE.BoxGeometry(0.95, 0.06, 0.14), darkSteel, g, 0, H + 0.04, 0);
    [-0.28, 0.28].forEach(function (x) {
      var head = new THREE.Group(); head.position.set(x, H + 0.16, 0.08); head.rotation.x = 0.42; g.add(head);
      M(new THREE.BoxGeometry(0.32, 0.22, 0.14), darkSteel, head, 0, 0, 0);
      M(new THREE.PlaneGeometry(0.26, 0.16), lampGlow, head, 0, 0, 0.074);
    });

    tagPart(g, "floodlightTower");
    bake(g);
    return attachCompat(g, parts);
  }

  function createSafetyRail() {
    var g = new THREE.Group(), parts = {};
    var railMat = stex(texHazard(), 0.45, { metalness: 0.25 });
    var postMat = sstd("#262d38", 0.5, 0.7);
    var chordMat = sstd("#f59e0b", 0.45, 0.2);

    // Tangent rail TMU grazing the front rim at M (0, DECK_Y, STAGE_R + 0.08)
    var len = 4.2;
    [-1.8, -0.6, 0.6, 1.8].forEach(function (x) {
      M(new THREE.CylinderGeometry(0.08, 0.09, 0.025, 10), postMat, g, x, 0.0125, 0);
      M(new THREE.CylinderGeometry(0.024, 0.024, 0.96, 8), postMat, g, x, 0.48, 0);
    });
    // Top and mid hazard rails
    M(gRod([-len / 2, 0.92, 0], [len / 2, 0.92, 0], 0.028, 8), railMat, g);
    M(gRod([-len / 2, 0.50, 0], [len / 2, 0.50, 0], 0.022, 8), railMat, g);

    // Contact point M brass disc + optional tie-chord MP strip (L05)
    var mpGroup = new THREE.Group(); mpGroup.userData.dyn = true; g.add(mpGroup);
    M(new THREE.CylinderGeometry(0.07, 0.07, 0.02, 14), sstd("#eab308", 0.3, 0.8), mpGroup, 0, 0.02, -0.08);
    // Diagonal tie-chord MP sloping inward across stage
    M(gRod([0, 0.025, -0.08], [2.15, 0.025, -4.2], 0.022, 6), chordMat, mpGroup);
    mpGroup.visible = false;

    parts.tieChord = mpGroup;
    tagPart(g, "safetyRail");
    bake(g);
    g.setShowTieChord = function (on) { mpGroup.visible = !!on; return g; };
    return attachCompat(g, parts);
  }

  function createConduitLines() {
    var g = new THREE.Group(), parts = {};
    var ductA = sstd("#f59e0b", 0.55);
    var ductB = sstd("#0ea5e9", 0.55);
    var iron = sstd("#334155", 0.55, 0.75);

    // Two intersecting underground floor conduit chalk lines AB & CD crossing at X
    var A = [-2.55, 0.014, 0.75], B = [2.45, 0.014, -1.15];
    var C = [-0.65, 0.014, -2.65], D = [0.55, 0.014, 2.55];
    var X = [-0.15, 0.014, -0.18];

    M(gRod(A, B, 0.024, 6), ductA, g);
    M(gRod(C, D, 0.024, 6), ductB, g);
    // Cast-iron junction box X
    var jbox = M(new THREE.BoxGeometry(0.32, 0.045, 0.32), iron, g, X[0], 0.022, X[2]);
    M(new THREE.BoxGeometry(0.24, 0.052, 0.24), sstd("#475569", 0.45, 0.8), g, X[0], 0.026, X[2]);
    // Circular manhole cover over end D
    var manhole = M(new THREE.CylinderGeometry(0.26, 0.27, 0.035, 16), iron, g, D[0], 0.018, D[2]);

    // External power box P + secant duct PEF + tangent pipe PT (L06)
    var extGroup = new THREE.Group(); extGroup.userData.dyn = true; g.add(extGroup);
    var P = [-3.9, 0, 1.65];
    M(new THREE.BoxGeometry(0.42, 0.62, 0.36), sstd("#475569", 0.45, 0.65), extGroup, P[0], 0.31 - DECK_Y, P[2]);
    M(new THREE.BoxGeometry(0.34, 0.24, 0.02), sstd("#eab308", 0.4), extGroup, P[0], 0.42 - DECK_Y, P[2] + 0.185);
    M(gRod([P[0], 0.012, P[2]], [1.85, 0.012, -1.55], 0.02, 6), ductB, extGroup);
    M(gRod([P[0], 0.012, P[2]], [-1.25, 0.012, -2.75], 0.02, 6), ductA, extGroup);
    extGroup.visible = false;

    parts.junctionBox = jbox; parts.manhole = manhole; parts.powerBox = extGroup;
    tagPart(g, "conduitLines");
    bake(g);
    g.setShowExternal = function (on) { extGroup.visible = !!on; return g; };
    return attachCompat(g, parts);
  }

  function createDraftingEasel(lessonNum) {
    var g = new THREE.Group(), parts = {};
    var wood = stex(texWood(61, "#9a6636", "#4e3015"), 0.72);
    var metal = sstd("#cbd5e1", 0.3, 0.8);

    // Foldable A-frame tripod legs
    M(gRod([-0.48, 0, 0.28], [-0.08, 1.82, -0.06], 0.024, 6), wood, g);
    M(gRod([0.48, 0, 0.28], [0.08, 1.82, -0.06], 0.024, 6), wood, g);
    M(gRod([0, 0, -0.62], [0, 1.78, -0.08], 0.024, 6), wood, g);
    // Horizontal tray ledge
    M(gPlank(1.18, 0.11, 0.032), wood, g, 0, 0.86, 0.14);

    // Drawing board + live blueprint CanvasTexture
    var bpTex = canvasTex(512, 384, drawBlueprint(lessonNum || 1));
    var boardGrp = new THREE.Group(); boardGrp.position.set(0, 1.32, 0.06); boardGrp.rotation.x = -0.18;
    boardGrp.userData.dyn = true; g.add(boardGrp);
    M(new THREE.BoxGeometry(1.12, 0.84, 0.03), wood, boardGrp, 0, 0, -0.015);
    var sheet = M(new THREE.PlaneGeometry(1.02, 0.76), new THREE.MeshStandardMaterial({ map: bpTex, roughness: 0.75 }), boardGrp, 0, 0, 0.004);
    // Top brass spring clips
    [-0.34, 0.34].forEach(function (x) { M(new THREE.BoxGeometry(0.06, 0.04, 0.025), metal, boardGrp, x, 0.38, 0.01); });

    parts.board = boardGrp; parts.sheet = sheet;
    tagPart(g, "draftingEasel");
    bake(g);
    g.setBlueprint = function (num) { redraw(bpTex, drawBlueprint(num)); return g; };
    return attachCompat(g, parts);
  }

  /* ---------- courtyard background buildings & trees (low-poly, baked) ---------- */
  function createCourtyardHouse(w, h, d, wallCol) {
    var g = new THREE.Group();
    M(new THREE.BoxGeometry(w, h, d), sstd(wallCol || "#e4d8c4", 0.9), g, 0, h / 2, 0);
    // Pitched corrugated zinc roof slab
    M(new THREE.BoxGeometry(w + 0.35, 0.14, d + 0.35), sstd("#6e747d", 0.55, 0.45), g, 0, h + 0.07, 0);
    var winMat = sstd("#203047", 0.25, 0.2);
    var cols = Math.max(2, Math.floor(w / 1.4));
    for (var i = 0; i < cols; i++) {
      var x = -w / 2 + (w / (cols + 1)) * (i + 1);
      M(new THREE.BoxGeometry(0.55, 0.65, 0.04), winMat, g, x, h * 0.58, d / 2 + 0.01);
    }
    return g;
  }
  function createTree(seed, sc) {
    var g = new THREE.Group(), r = rng(seed || 7), s = sc || 1;
    M(new THREE.CylinderGeometry(0.1 * s, 0.16 * s, 1.5 * s, 7), sstd("#5e4028", 0.92), g, 0, 0.75 * s, 0);
    var folMat = sstd("#2f6e3a", 0.88);
    [[0, 1.95, 0, 0.92], [-0.45, 1.72, 0.25, 0.62], [0.48, 1.76, -0.2, 0.66], [0.1, 2.32, 0.12, 0.58]].forEach(function (c) {
      var rad = c[3] * s * (0.92 + r() * 0.16);
      M(new THREE.DodecahedronGeometry(rad, 1), folMat, g, c[0] * s, c[1] * s, c[2] * s);
    });
    return g;
  }

  /* ================================================================ SET 2 PROPS (STUDIO) */
  function createDraftingTable(lessonNum) {
    var g = new THREE.Group(), parts = {};
    var frameMat = sstd("#273242", 0.45, 0.75);
    var woodMat = stex(texWood(71, "#cfa26b", "#8a6035"), 0.68);
    var steelMat = sstd("#cbd5e1", 0.25, 0.85);
    var w = 2.35, d = 1.15;

    // Tubular H-frame steel legs + foot bar
    [-w * 0.42, w * 0.42].forEach(function (x) {
      M(gRod([x, 0.02, -0.44], [x, 0.02, 0.44], 0.028, 8), frameMat, g);
      M(gRod([x, 0.02, -0.34], [x, 0.96, -0.34], 0.026, 8), frameMat, g);
      M(gRod([x, 0.02, 0.34], [x, 0.88, 0.34], 0.026, 8), frameMat, g);
      M(gRod([x, 0.88, 0.34], [x, 0.96, -0.34], 0.024, 8), frameMat, g);
    });
    M(gRod([-w * 0.42, 0.24, 0], [w * 0.42, 0.24, 0], 0.024, 8), frameMat, g);

    // Tilted drafting board top
    var topGrp = new THREE.Group(); topGrp.position.set(0, 0.96, 0); topGrp.rotation.x = 0.14;
    topGrp.userData.dyn = true; g.add(topGrp);
    M(new THREE.BoxGeometry(w, 0.045, d), woodMat, topGrp, 0, 0, 0);
    // Front pencil lip
    M(new THREE.BoxGeometry(w, 0.025, 0.035), frameMat, topGrp, 0, 0.022, d / 2 - 0.015);
    // Parallel-motion straightedge bar
    M(new THREE.BoxGeometry(w - 0.08, 0.012, 0.065), steelMat, topGrp, 0, 0.032, -0.18);

    // Live blueprint sheet taped to drafting table
    var bpTex = canvasTex(512, 384, drawBlueprint(lessonNum || 1));
    var sheet = M(new THREE.PlaneGeometry(1.38, 0.92), new THREE.MeshStandardMaterial({ map: bpTex, roughness: 0.72 }), topGrp, -0.18, 0.026, 0.02, -Math.PI / 2, 0, 0);

    // Articulated architect desk lamp clamped on back-right corner
    var lamp = new THREE.Group(); lamp.position.set(w * 0.44, 0.02, -d * 0.42); topGrp.add(lamp);
    M(new THREE.BoxGeometry(0.08, 0.07, 0.08), frameMat, lamp, 0, 0.03, 0);
    M(gRod([0, 0.06, 0], [-0.08, 0.46, 0.06], 0.012, 6), steelMat, lamp);
    M(gRod([-0.08, 0.46, 0.06], [-0.32, 0.56, 0.24], 0.011, 6), steelMat, lamp);
    var shade = M(new THREE.ConeGeometry(0.11, 0.16, 14, 1, true), sstd("#1e40af", 0.35, 0.4, { side: THREE.DoubleSide }), lamp, -0.35, 0.51, 0.27, 0.4, 0, 0.3);
    M(new THREE.SphereGeometry(0.035, 10, 8), sstd("#fff7d6", 0.2, 0, { emissive: 0xffe484, emissiveIntensity: 0.9 }), lamp, -0.34, 0.48, 0.26);

    parts.top = topGrp; parts.sheet = sheet; parts.lamp = shade;
    tagPart(g, "draftingTable");
    bake(g);
    g.setBlueprint = function (num) { redraw(bpTex, drawBlueprint(num)); return g; };
    return attachCompat(g, parts);
  }

  function createDrawingTools() {
    var g = new THREE.Group(), parts = {};
    // 1. Extruded 30-60-90 translucent set-square with triangular cutout hole
    var sqShape = new THREE.Shape();
    sqShape.moveTo(0, 0); sqShape.lineTo(0.36, 0); sqShape.lineTo(0, 0.22); sqShape.closePath();
    var sqHole = new THREE.Path();
    sqHole.moveTo(0.055, 0.04); sqHole.lineTo(0.22, 0.04); sqHole.lineTo(0.055, 0.14); sqHole.closePath();
    sqShape.holes.push(sqHole);
    var sqGeo = Extrude(sqShape, { depth: 0.008, bevelEnabled: false, curveSegments: 4 });
    sqGeo.rotateX(-Math.PI / 2);
    var setSqMat = new THREE.MeshStandardMaterial({
      map: texSetSquare("rgba(245,180,45,0.68)"),
      transparent: true, opacity: 0.82, roughness: 0.25, metalness: 0.05
    });
    var setSquare = M(sqGeo, setSqMat, g, -0.18, 0.004, 0.12, 0, 0.15, 0);

    // 2. Extruded 180° protractor
    var prShape = new THREE.Shape();
    prShape.absarc(0, 0, 0.13, 0, Math.PI, false); prShape.closePath();
    var prHole = new THREE.Path();
    prHole.absarc(0, 0.025, 0.065, 0, Math.PI, false); prHole.closePath();
    prShape.holes.push(prHole);
    var prGeo = Extrude(prShape, { depth: 0.006, bevelEnabled: false, curveSegments: 16 });
    prGeo.rotateX(-Math.PI / 2);
    var protractor = M(prGeo, new THREE.MeshStandardMaterial({
      color: "#38bdf8", transparent: true, opacity: 0.65, roughness: 0.2
    }), g, 0.22, 0.004, 0.18, 0, -0.25, 0);

    // 3. Brass & steel technical drawing compass
    var compass = new THREE.Group(); compass.position.set(0.18, 0.014, -0.08); compass.rotation.y = 0.55; g.add(compass);
    var brass = sstd("#d4a438", 0.28, 0.85);
    var steel = sstd("#cbd5e1", 0.22, 0.88);
    M(new THREE.CylinderGeometry(0.012, 0.012, 0.045, 10), brass, compass, 0, 0, -0.11, Math.PI / 2, 0, 0);
    M(gRod([0, 0, -0.09], [-0.045, 0, 0.11], 0.008, 6), steel, compass);
    M(gRod([0, 0, -0.09], [0.045, 0, 0.11], 0.008, 6), steel, compass);
    M(new THREE.CylinderGeometry(0.005, 0.005, 0.07, 6), sstd("#1e293b", 0.5), compass, 0.048, 0.008, 0.09, Math.PI / 2, 0, 0);

    parts.setSquare = setSquare; parts.protractor = protractor; parts.compass = compass;
    tagPart(g, "drawingTools");
    return attachCompat(g, parts);
  }

  function createPinboard() {
    var g = new THREE.Group(), parts = {};
    var w = 1.65, h = 1.05;
    var wood = stex(texWood(81, "#7c4e28", "#472a12"), 0.72);
    var cork = stex(texCork(), 0.92);
    // Cork surface + extruded wood frame
    M(new THREE.PlaneGeometry(w, h), cork, g, 0, 0, 0.008);
    var fr = rrShape(w + 0.1, h + 0.1, 0.012); fr.holes.push(rrPath(w, h, 0.003));
    M(Extrude(fr, { depth: 0.032, bevelEnabled: false, curveSegments: 4 }), wood, g, 0, 0, -0.014);

    // 4 pinned mini blueprint sheets (L01, L03, L04, L07) with push-pins
    var pinCols = ["#ef4444", "#eab308", "#22c55e", "#38bdf8"];
    var cards = [[1, -0.39, 0.24], [3, 0.39, 0.24], [4, -0.39, -0.24], [7, 0.39, -0.24]];
    cards.forEach(function (c, idx) {
      var ct = canvasTex(256, 192, drawBlueprint(c[0]));
      M(new THREE.PlaneGeometry(0.64, 0.44), new THREE.MeshStandardMaterial({ map: ct, roughness: 0.78 }), g, c[1], c[2], 0.014);
      M(new THREE.SphereGeometry(0.018, 8, 6), sstd(pinCols[idx], 0.35), g, c[1], c[2] + 0.19, 0.025);
    });

    tagPart(g, "pinboard");
    return attachCompat(g, parts);
  }

  function createChalkboard(lines) {
    var g = new THREE.Group(), parts = {};
    var w = 2.45, h = 1.2;
    var wood = stex(texWood(83, "#7a4e2a", "#452911"), 0.72);
    var t = canvasTex(1024, 512, drawBoard(lines));
    var face = M(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.94 }), g, 0, 0, 0.01);
    var fr = rrShape(w + 0.12, h + 0.12, 0.012); fr.holes.push(rrPath(w, h, 0.003));
    M(Extrude(fr, { depth: 0.035, bevelEnabled: false, curveSegments: 4 }), wood, g, 0, 0, -0.016);
    // Chalk tray ledge + chalk sticks + wooden duster
    M(new THREE.BoxGeometry(w, 0.028, 0.07), wood, g, 0, -h / 2 - 0.045, 0.032);
    [[-0.65, "#f8fafc"], [-0.54, "#fde047"], [0.42, "#f8fafc"]].forEach(function (c) {
      M(gRod([c[0], -h / 2 - 0.026, 0.034], [c[0] + 0.075, -h / 2 - 0.026, 0.038], 0.006, 6), sstd(c[1], 0.9), g);
    });
    M(new THREE.BoxGeometry(0.14, 0.042, 0.05), sstd("#9a6636", 0.8), g, 0.78, -h / 2 - 0.012, 0.036);

    parts.face = face;
    tagPart(g, "chalkboard");
    g.setBoard = function (ls) { redraw(t, drawBoard(ls)); return g; };
    return attachCompat(g, parts);
  }

  function createDraftingStool() {
    var g = new THREE.Group();
    var wood = stex(texWood(89, "#a56d3b", "#5c3718"), 0.72);
    var steel = sstd("#2b3446", 0.48, 0.75);
    M(new THREE.CylinderGeometry(0.19, 0.19, 0.04, 16), wood, g, 0, 0.64, 0);
    for (var i = 0; i < 4; i++) {
      var a = (i * Math.PI) / 2 + Math.PI / 4;
      M(gRod([Math.cos(a) * 0.11, 0.62, Math.sin(a) * 0.11], [Math.cos(a) * 0.21, 0, Math.sin(a) * 0.21], 0.014, 6), steel, g);
    }
    M(new THREE.TorusGeometry(0.17, 0.011, 6, 16), steel, g, 0, 0.22, 0, Math.PI / 2, 0, 0);
    bake(g);
    return g;
  }

  /* ================================================================ SHOTS & SPOTS */
  var LABX = 40;
  function allShots() {
    var X = LABX;
    return {
      // Set 1: Oke-Ado Courtyard (x ≈ 0)
      courtyard:     [[0, 2.6, 7.8], [0, 0.85, 0]],
      courtyardWide: [[0.4, 3.3, 10.4], [0, 0.85, -0.3]],
      peg:           [[0.9, 1.55, 2.1], [0, 0.22, 0]],
      baffle:        [[2.9, 1.85, 5.1], [0, 0.45, 1.3]],
      canopy:        [[-1.6, 2.65, 7.6], [0, 0.95, 0]],
      tower:         [[2.2, 2.55, 7.6], [2.2, 1.4, -1.0]],
      rail:          [[0.6, 1.95, 6.6], [0.2, 0.55, 2.6]],
      conduits:      [[0.4, 2.85, 6.2], [0, 0.2, 0.2]],
      easel:         [[-2.2, 1.65, 4.3], [-2.55, 1.28, 1.55]],
      // Set 2: School Geometry & Technical Drawing Studio (x = 40)
      studio:        [[X - 0.1, 2.15, 5.8], [X - 0.1, 1.15, -1.4]],
      studioWide:    [[X - 0.2, 2.35, 6.8], [X - 0.1, 1.2, -1.6]],
      table:         [[X - 0.45, 1.85, 1.35], [X - 0.45, 1.05, -1.55]],
      board:         [[X + 0.55, 1.95, 1.1], [X + 0.55, 1.92, -3.0]],
      pinboard:      [[X - 2.35, 1.9, -0.3], [X - 2.35, 1.88, -3.0]],
      tools:         [[X + 0.35, 1.52, -0.55], [X + 0.25, 1.02, -1.52]]
    };
  }

  var COURTYARD_SPOTS = {
    musa:     [-1.75, DECK_Y, 0.55],
    bola:     [1.45,  DECK_Y, 1.05],
    kemi:     [-0.85, DECK_Y, 1.65],
    olatunji: [1.95,  DECK_Y, -0.75],
    peg:      [-0.75, DECK_Y, 0.25],
    baffle:   [0.95,  DECK_Y, 1.45],
    tower:    [3.15,  0,      -0.85],
    rail:     [-0.65, 0,      3.45],
    easel:    [-2.05, 0,      2.05],
    rimBack:  [-0.95, DECK_Y, -2.45],
    powerBox: [-3.25, 0,      1.95]
  };
  var COURTYARD_FACING = {
    musa: 0.35, bola: -0.45, kemi: 0.1, olatunji: -0.65,
    peg: 0.6, baffle: -0.25, tower: -0.8, rail: 0.1, easel: -0.45, rimBack: 0.2, powerBox: 0.4
  };
  var STUDIO_SPOTS = {
    musa:     [1.75,  0, -0.75],
    bola:     [0.95,  0, -0.55],
    kemi:     [-1.55, 0, -0.75],
    olatunji: [-0.45, 0, -2.45],
    board:    [0.55,  0, -2.45],
    table:    [-0.45, 0, -0.45]
  };
  var STUDIO_FACING = {
    musa: -0.45, bola: -0.3, kemi: 0.4, olatunji: 0.05, board: 0.15, table: 0
  };

  /* ================================================================ SHARED setBeat */
  function applyBeat(courtyard, studio, lessonNum, beatIdx) {
    var n = Math.max(1, Math.min(7, Number(lessonNum) || 1));
    var b = Math.max(0, Number(beatIdx) || 0);
    var info = LESSON_THEMES[n] || LESSON_THEMES[1];
    if (courtyard) {
      if (courtyard.centrePeg) courtyard.centrePeg.setBuried(n === 1 && b <= 2);
      if (courtyard.timberBaffle) {
        courtyard.timberBaffle.visible = (n === 1 || n === 7);
        courtyard.timberBaffle.setShowPerp(n === 1 && b >= 2);
      }
      if (courtyard.canopyPoles) {
        courtyard.canopyPoles.setShowSpeakers(n === 2 || n === 7);
        courtyard.canopyPoles.setShowCyclic(n === 3 || n === 7);
      }
      if (courtyard.tangentDucts) courtyard.tangentDucts.visible = (n === 4 || n === 7);
      if (courtyard.safetyRail) courtyard.safetyRail.setShowTieChord(n === 5 || n === 7);
      if (courtyard.conduitLines) {
        courtyard.conduitLines.visible = (n === 6 || n === 7);
        courtyard.conduitLines.setShowExternal(n === 6 && b >= 1);
      }
      if (courtyard.draftingEasel) courtyard.draftingEasel.setBlueprint(n);
    }
    if (studio) {
      if (studio.draftingTable) studio.draftingTable.setBlueprint(n);
      if (studio.chalkboard) studio.chalkboard.setBoard(info.board);
    }
  }

  function collectPeople(api) {
    var s = [];
    Object.keys(api.people || {}).forEach(function (k) { s.push(api.people[k]); });
    return s;
  }
  function finish(api, props) {
    Object.keys(props).forEach(function (k) { if (props[k]) api.props[k] = props[k]; });
  }

  /* ================================================================ dressCourtyard (Set 1) */
  function dressCourtyard(api, o) {
    o = o || {};
    var Mk = api.props.market, P = api.props, out = {}, people = collectPeople(api);
    out.hidden = [];
    if (!o.keepMarketProps) {
      Mk.children.forEach(function (c) {
        if (people.indexOf(c) < 0 && c !== P.mSign && c.visible) { c.visible = false; out.hidden.push(c); }
      });
    }
    if (api.world && o.hideStockRoad !== false) {
      api.world.children.forEach(function (c) {
        var pr = c.geometry && c.geometry.parameters;
        if (c.isMesh && pr && pr.width === 140 && pr.height === 3) { c.visible = false; out.hidden.push(c); }
      });
    }

    var set = new THREE.Group(); set.name = "oke-ado-courtyard-set"; Mk.add(set); out.set = set;
    if (P.mSign && o.sign !== false && api.sign) {
      var s = api.sign(o.signText || "OKE-ADO YOUTH CENTRE · IBADAN (r = 10 m)", "rgba(24,52,88,0.94)", "#fff", 0.34);
      s.position.set(0, 3.45, -3.5);
      Mk.remove(P.mSign); Mk.add(s); P.mSign = s; out.sign = s;
    }

    // Courtyard laterite earth ground
    var gr = M(new THREE.PlaneGeometry(24, 15).rotateX(-Math.PI / 2), tex(texEarth(), 0.95), set, 0, 0.004, -1.0);
    gr.userData.partId = "ground";

    // Circular concrete stage apron (r = 10 m architectural scale)
    out.stageApron = createStageApron(); set.add(out.stageApron);

    // Brass centre peg O (at deck surface)
    out.centrePeg = createCentrePeg(); out.centrePeg.position.set(0, DECK_Y, 0); set.add(out.centrePeg);

    // Timber baffle plank AB (on deck)
    out.timberBaffle = createTimberBaffle(); out.timberBaffle.position.set(0, DECK_Y, 0); set.add(out.timberBaffle);

    // Canopy anchor poles P, Q, R, S + front speakers A, B
    out.canopyPoles = createCanopyPoles(); out.canopyPoles.position.set(0, DECK_Y, 0); set.add(out.canopyPoles);

    // External floodlight tower K (outside rim on right-back)
    out.floodlightTower = createFloodlightTower();
    out.floodlightTower.position.set(4.15, 0, -1.35);
    out.floodlightTower.rotation.y = -1.25;
    set.add(out.floodlightTower);

    // Armoured tangent ducts KM & KN from tower K skimming stage rim (shown in L04/L07)
    var tanGrp = new THREE.Group(); tanGrp.userData.dyn = true; set.add(tanGrp);
    var ductMat = sstd("#f59e0b", 0.45, 0.35);
    M(gRod([4.0, 0.06, -1.35], [1.95, DECK_Y + 0.02, -2.35], 0.032, 8), ductMat, tanGrp);
    M(gRod([4.0, 0.06, -1.35], [2.42, DECK_Y + 0.02, 1.85], 0.032, 8), ductMat, tanGrp);
    tanGrp.visible = false;
    tagPart(tanGrp, "tangentDucts");
    out.tangentDucts = tanGrp;

    // Safety rail tangent TMU grazing front rim
    out.safetyRail = createSafetyRail();
    out.safetyRail.position.set(0, 0, STAGE_R + 0.16);
    set.add(out.safetyRail);

    // Painted floor conduit lines AB, CD + junction box X + external power box P
    out.conduitLines = createConduitLines();
    out.conduitLines.position.set(0, DECK_Y, 0);
    out.conduitLines.visible = false;
    set.add(out.conduitLines);

    // Site drafting easel on left foreground
    out.draftingEasel = createDraftingEasel(o.lesson || 1);
    out.draftingEasel.position.set(-2.65, 0, 1.65);
    out.draftingEasel.rotation.y = 0.58;
    set.add(out.draftingEasel);

    // Background compound block wall, youth centre buildings, shade trees
    var bgG = new THREE.Group(); set.add(bgG); bgG.userData.partId = "scenery";
    M(new THREE.BoxGeometry(18, 1.85, 0.22), tex(texBlocks(), 0.94), bgG, 0, 0.925, -5.8);
    var h1 = createCourtyardHouse(4.6, 3.1, 3.0, "#e5d5bc"); h1.position.set(-5.8, 0, -4.6); h1.rotation.y = 0.15; bgG.add(h1);
    var h2 = createCourtyardHouse(4.8, 3.2, 3.0, "#d7e1e8"); h2.position.set(5.9, 0, -4.8); h2.rotation.y = -0.18; bgG.add(h2);
    var t1 = createTree(5, 1.05); t1.position.set(5.1, 0, -2.5); bgG.add(t1);
    var t2 = createTree(11, 0.92); t2.position.set(-5.1, 0, -2.1); bgG.add(t2);
    bake(bgG);
    out.scenery = bgG;

    out.spots = COURTYARD_SPOTS;
    out.facing = COURTYARD_FACING;
    out.shots = allShots();
    out.props = {
      stageApron: out.stageApron,
      centrePeg: out.centrePeg,
      peg: out.centrePeg,
      timberBaffle: out.timberBaffle,
      baffle: out.timberBaffle,
      canopyPoles: out.canopyPoles,
      floodlightTower: out.floodlightTower,
      tower: out.floodlightTower,
      tangentDucts: out.tangentDucts,
      safetyRail: out.safetyRail,
      rail: out.safetyRail,
      conduitLines: out.conduitLines,
      conduits: out.conduitLines,
      draftingEasel: out.draftingEasel,
      easel: out.draftingEasel,
      courtyard: set
    };
    finish(api, out.props);
    api._circleCourtyard = out;

    out.setBeat = function (lessonNum, beatIdx) {
      applyBeat(out, api._circleStudio, lessonNum, beatIdx);
      return out;
    };
    out.update = function () {};
    out.highlighter = function (scene) { return makeHighlighter(scene || set); };

    if (o.lesson) out.setBeat(o.lesson, o.beat || 0);
    return out;
  }

  /* ================================================================ dressStudio (Set 2) */
  function dressStudio(api, o) {
    o = o || {};
    var L = api.props.lab, P = api.props, out = {}, people = collectPeople(api), TY = 0.99;
    out.hidden = [];
    if (!o.keepLabProps) {
      [P.balance, P.burette, P.flask, P.vflask, P.bench].forEach(function (x) {
        if (x && x.visible) { x.visible = false; out.hidden.push(x); }
      });
      L.children.forEach(function (c) {
        if (c.isGroup && people.indexOf(c) < 0 && Math.abs(c.position.y - TY) < 0.02 && c.visible) {
          c.visible = false; out.hidden.push(c);
        }
      });
    }
    if (P.lSign && o.sign !== false && api.sign) {
      var s = api.sign(o.signText || "GEOMETRY & TECHNICAL DRAWING STUDIO", "rgba(24,52,88,0.95)", "#fff", 0.26);
      s.position.set(0, 3.45, -3.05);
      L.remove(P.lSign); L.add(s); P.lSign = s; out.sign = s;
    }

    var set = new THREE.Group(); set.name = "geometry-studio-set"; L.add(set); out.set = set;
    // Studio terrazzo floor
    M(new THREE.PlaneGeometry(11.6, 6.4).rotateX(-Math.PI / 2), tex(texStudioFloor(), 0.58), set, 0, 0.016, 0).userData.partId = "floor";

    // Drafting table (centre-left foreground)
    out.draftingTable = createDraftingTable(o.lesson || 1);
    out.draftingTable.position.set(-0.45, 0, -1.55);
    set.add(out.draftingTable);

    // Set-squares, protractor & brass compass resting on drafting table surface
    out.drawingTools = createDrawingTools();
    out.drawingTools.position.set(0.28, 0.99, -1.50);
    out.drawingTools.rotation.x = 0.14;
    set.add(out.drawingTools);

    // Two drafting stools beside the table
    var stools = new THREE.Group(); set.add(stools);
    [[-1.95, -1.35], [1.15, -1.42]].forEach(function (p) {
      var st = createDraftingStool(); st.position.set(p[0], 0, p[1]); stools.add(st);
    });
    tagPart(stools, "stools");
    out.stools = stools;

    // Blueprint pinboard on back-left wall
    out.pinboard = createPinboard();
    out.pinboard.position.set(-2.35, 1.9, -3.05);
    set.add(out.pinboard);

    // School chalkboard on back-right wall
    out.chalkboard = createChalkboard(o.boardLines || (LESSON_THEMES[o.lesson || 1] || LESSON_THEMES[1]).board);
    out.chalkboard.position.set(0.65, 1.92, -3.05);
    set.add(out.chalkboard);

    // Rolled blueprint storage tube rack on far-left corner
    var rack = new THREE.Group(); rack.position.set(-3.4, 0, -2.4); set.add(rack);
    M(new THREE.CylinderGeometry(0.22, 0.24, 0.55, 14), sstd("#334155", 0.55, 0.6), rack, 0, 0.275, 0);
    [[-0.07, 0.04, 0.12], [0.08, -0.04, -0.1], [0.01, 0.07, 0.05]].forEach(function (r) {
      M(new THREE.CylinderGeometry(0.036, 0.036, 0.92, 10), sstd("#e8f2ff", 0.8), rack, r[0], 0.52, r[1], r[2], 0, -r[2]);
    });
    bake(rack);
    tagPart(rack, "blueprintRack");
    out.blueprintRack = rack;

    out.spots = STUDIO_SPOTS;
    out.facing = STUDIO_FACING;
    out.shots = allShots();
    out.props = {
      draftingTable: out.draftingTable,
      table: out.draftingTable,
      drawingTools: out.drawingTools,
      tools: out.drawingTools,
      pinboard: out.pinboard,
      chalkboard: out.chalkboard,
      board: out.chalkboard,
      stools: out.stools,
      blueprintRack: out.blueprintRack,
      studio: set
    };
    finish(api, out.props);
    api._circleStudio = out;

    out.setBeat = function (lessonNum, beatIdx) {
      applyBeat(api._circleCourtyard, out, lessonNum, beatIdx);
      return out;
    };
    out.setBoard = function (lines) { out.chalkboard.setBoard(lines); return out; };
    out.update = function () {};
    out.highlighter = function (scene) { return makeHighlighter(scene || set); };

    if (o.lesson) out.setBeat(o.lesson, o.beat || 0);
    return out;
  }

  /* ================================================================ CAST */
  function makeHardHat() {
    var g = new THREE.Group();
    var yel = sstd("#eab308", 0.32, 0.1);
    M(new THREE.SphereGeometry(0.215, 16, 12, 0, TAU, 0, Math.PI * 0.5), yel, g, 0, 0.095, 0);
    M(new THREE.CylinderGeometry(0.225, 0.245, 0.024, 16), yel, g, 0, 0.098, 0.035);
    M(new THREE.BoxGeometry(0.05, 0.055, 0.32), yel, g, 0, 0.255, 0);
    return g;
  }
  function makeClipboard() {
    var g = new THREE.Group();
    M(new THREE.BoxGeometry(0.24, 0.32, 0.015), sstd("#8a5a32", 0.78), g, 0, 0.02, 0);
    M(new THREE.PlaneGeometry(0.2, 0.27), sstd("#f8fafc", 0.85), g, 0, 0.01, 0.01);
    M(new THREE.BoxGeometry(0.09, 0.03, 0.022), sstd("#cbd5e1", 0.3, 0.8), g, 0, 0.15, 0.01);
    return g;
  }
  function makeHandSetSquare() {
    var sh = new THREE.Shape();
    sh.moveTo(0, 0); sh.lineTo(0.26, 0); sh.lineTo(0, 0.17); sh.closePath();
    var hl = new THREE.Path();
    hl.moveTo(0.04, 0.03); hl.lineTo(0.15, 0.03); hl.lineTo(0.04, 0.10); hl.closePath();
    sh.holes.push(hl);
    var m = new THREE.Mesh(
      Extrude(sh, { depth: 0.006, bevelEnabled: false, curveSegments: 3 }),
      sstd("#f59e0b", 0.3, 0.1, { transparent: true, opacity: 0.82 })
    );
    m.position.set(-0.08, -0.04, 0);
    return m;
  }
  function makeTapeReel() {
    var g = new THREE.Group();
    M(new THREE.CylinderGeometry(0.075, 0.075, 0.035, 14), sstd("#f59e0b", 0.4), g, 0, 0, 0, Math.PI / 2, 0, 0);
    M(new THREE.CylinderGeometry(0.042, 0.042, 0.04, 10), sstd("#1e293b", 0.5), g, 0, 0, 0, Math.PI / 2, 0, 0);
    return g;
  }
  function makeRolledPlan() {
    var g = new THREE.Group();
    M(new THREE.CylinderGeometry(0.026, 0.026, 0.42, 10), sstd("#e0f2fe", 0.8), g, 0, 0, 0, 0, 0, Math.PI / 2);
    M(new THREE.CylinderGeometry(0.029, 0.029, 0.04, 10), sstd("#dc2626", 0.6), g, 0, 0, 0, 0, 0, Math.PI / 2);
    return g;
  }

  /* cast(api, opts) OR cast(api, courtyard, studio, opts) */
  function cast(api, a, b, c) {
    var courtyard = api._circleCourtyard || null;
    var studio = api._circleStudio || null;
    var o = {};
    if (a && (a.set || a.spots)) {
      courtyard = a;
      if (b && (b.set || b.spots)) { studio = b; o = c || {}; }
      else { o = b || {}; }
    } else {
      o = a || {};
    }

    var SS = global.StoryStage, P = (SS && SS.person) || api.person;
    var people = api.people, Mk = api.props.market, L = api.props.lab;
    // Hide stock StoryStage Mile 12 / Food Lab cast so they never overlap
    ["ngozi", "cust1", "cust2", "amaka"].forEach(function (k) {
      if (people[k]) people[k].visible = false;
    });

    var out = {};
    function put(p, where, key) {
      if (!p) return p;
      var isStudio = where === "studio" || where === "lab";
      var grp = isStudio ? L : Mk;
      var spots = isStudio ? STUDIO_SPOTS : COURTYARD_SPOTS;
      var facing = isStudio ? STUDIO_FACING : COURTYARD_FACING;
      if (grp) grp.add(p);
      var sp = spots[key] || spots.musa;
      if (sp) p.position.set(sp[0], sp[1] || 0, sp[2]);
      p.rotation.set(0, facing[key] || 0, 0);
      p.userData.faceTarget = null; p.userData.target = null;
      if (p.set) p.set("idle");
      p.userData.where = isStudio ? "studio" : "courtyard";
      return p;
    }

    if (P) {
      // Uncle Musa — site foreman: hard hat + high-vis vest stripes + rolled blueprint
      out.musa = P({ skin: "#4a2e1f", outfit: "#d97706", pants: "#1f2937", hair: "short" });
      out.musa.userData.head.add(makeHardHat());
      // Reflective vest straps on torso
      var refl = sstd("#fde047", 0.35, 0.2, { emissive: 0xfde047, emissiveIntensity: 0.15 });
      [-0.11, 0.11].forEach(function (x) {
        M(new THREE.BoxGeometry(0.045, 0.44, 0.42), refl, out.musa.userData.body, x, 1.2, 0);
      });
      out.musa.hold(makeRolledPlan(), "left");

      // Bola — SS2 apprentice: sky workshop shirt + navy trousers + clipboard
      out.bola = P({ skin: "#6e4630", outfit: "#3b82f6", pants: "#1e293b", hair: "short" });
      out.bola.hold(makeClipboard(), "left");

      // Kemi — SS2 technical-drawing student: green school uniform + white collar + set-square
      out.kemi = P({ skin: "#5a3825", outfit: "#1f7a4c", wrapper: true, hair: "bun" });
      var collar = new THREE.Mesh(
        gLathe([[0.185, 0], [0.15, 0.045], [0.1, 0.075], [0.085, 0.08]], 16),
        sstd("#f8fafc", 0.7, 0, { side: THREE.DoubleSide })
      );
      collar.position.y = 1.555; collar.scale.z = 0.8;
      out.kemi.userData.body.add(collar);
      out.kemi.hold(makeHandSetSquare(), "left");

      // Engr. Olatunji — site surveyor / technical drawing teacher: olive field jacket + measuring tape
      out.olatunji = P({ skin: "#3d2618", outfit: "#4d6b53", pants: "#2b2d33", hair: "short", cap: "#334155" });
      M(new THREE.BoxGeometry(0.11, 0.32, 0.04), sstd("#f8fafc", 0.75), out.olatunji.userData.body, 0, 1.32, 0.185);
      out.olatunji.hold(makeTapeReel(), "left");

      people.musa = out.musa;
      people.bola = out.bola;
      people.kemi = out.kemi;
      people.olatunji = out.olatunji;

      var startWhere = o.start || (courtyard ? "courtyard" : "studio");
      put(out.musa, startWhere, "musa");
      put(out.bola, startWhere, "bola");
      put(out.kemi, startWhere, "kemi");
      put(out.olatunji, startWhere, "olatunji");
    }

    out.move = function (name, where, key) { return put(people[name] || out[name], where, key || name); };
    out.toStudio = function (name, key) { return out.move(name, "studio", key); };
    out.toCourtyard = function (name, key) { return out.move(name, "courtyard", key); };
    out.props = {};
    if (courtyard && courtyard.props) for (var ck in courtyard.props) out.props[ck] = courtyard.props[ck];
    if (studio && studio.props) for (var sk in studio.props) out.props[sk] = studio.props[sk];
    out.spots = { courtyard: COURTYARD_SPOTS, studio: STUDIO_SPOTS };
    out.shots = allShots();
    out.setBeat = function (lessonNum, beatIdx) {
      applyBeat(courtyard || api._circleCourtyard, studio || api._circleStudio, lessonNum, beatIdx);
      return out;
    };
    return out;
  }

  /* ================================================================ budget counters */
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
        var res = fn.apply(null, a);
        res.quality = QL ? "low" : "high";
        return res;
      });
    };
  }

  global.CircleStageProps = {
    version: 1,
    quality: function (q) { return resolveQ(q === "auto" ? undefined : q) ? "low" : "high"; },
    createStageApron: q1(createStageApron),
    createCentrePeg: q1(createCentrePeg),
    createTimberBaffle: q1(createTimberBaffle),
    createCanopyPoles: q1(createCanopyPoles),
    createFloodlightTower: q1(createFloodlightTower),
    createSafetyRail: q1(createSafetyRail),
    createConduitLines: q1(createConduitLines),
    createDraftingEasel: q1(createDraftingEasel),
    createDraftingTable: q1(createDraftingTable),
    createDrawingTools: q1(createDrawingTools),
    createPinboard: q1(createPinboard),
    createChalkboard: q1(createChalkboard),
    dressCourtyard: q2(dressCourtyard),
    dressStudio: q2(dressStudio),
    cast: cast,
    shots: allShots,
    makeHighlighter: makeHighlighter,
    tagPart: tagPart,
    bake: bake,
    triangles: triangles,
    drawCalls: drawCalls
  };
})(window);
