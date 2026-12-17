/* ==========================================================
   StudyPipe — Welcome Hub 3D Hero Lab · Acid–Base Titration
   One live stage, two rigs, three modes (02-lesson.md Part I § 1):
     indicator  a wooden rack with three test tubes (dilute HCl, NaOH solution, distilled water) and an
                indicator dropper. Choose methyl orange or phenolphthalein, drop it in: each tube takes the
                colour the indicator model gives for that tube's pH (never faked).
     titrate    retort stand with a clamped 50 cm³ burette (printed scale reading downwards, PTFE tap, jet,
                concave meniscus, a drop that swells and falls) over a 250 cm³ conical flask on a white tile,
                with a bulb pipette + three-valve filler, wash bottle, funnel and indicator dropper bottle.
                The flask holds 25.0 cm³ of the jerrycan liquid (0.0800 mol dm⁻³ NaOH) with 2 drops of the
                chosen indicator; the burette holds 0.100 mol dm⁻³ HCl. End-point at 20.00 cm³ (n = 0.00200 mol).
     curve      the same rig; every burette reading also moves a live dot on the Paper.js titration curve
                (#combo-curve in the Explorer, via window.WelcomeExplorer). No pH calculation is asked.
   Models: hub-model.js (window.HubTitration): closed-form pH (charge balance), indicator colour tables.
   Exposes window.StudyLab for StudyNarrator:
     rect(part) · highlight(part) · setMode(m) · state() · reset() · openTapFor()
     setIndicator("mo"|"pp") · dropIndicator() · add(cm3) · drip() · runTo(reading) · resetBench()
   Parts: rack, tubeAcid, tubeAlkali, tubeWater, dropper ·
          burette, tap, jet, meniscus, flask, tile, pipette, filler, washBottle, funnel, bottle, clamp.
   Emits CustomEvent "lab:result" { mode, byTour?, ... } after every learner (or tour) action and
   "lab:vol" { V, pH } whenever the burette reading changes (read by welcome-explorer.js).
   Classic script, no modules, fully offline. Needs three.min.js + scene-kit.js + hub-model.js before it.
   ========================================================== */
(function () {
  "use strict";

  var canvas = document.getElementById("lab-canvas");
  var labRoot = document.getElementById("lab");
  var HT = window.HubTitration;
  if (!canvas || !labRoot) return;
  if (!HT) { if (window.console) console.warn("StudyLab: hub-model.js missing"); return; }

  var $ = function (id) { return document.getElementById(id); };
  var ui = { info: $("lab-info"), toast: $("endpoint-toast"), fallback: $("lab-fallback") };
  var K = [1, 2, 3, 4, 5, 6].map(function (i) { return { k: $("hud-k" + i), v: $("hud-v" + i) }; });

  /* ======================= story model ======================= */
  var S = HT.STORY;
  var FLASK_ML = S.V_FLASK;                     // 25.0 cm³ pipetted
  var BURETTE_MAX = 50;
  var TUBE_PH = { acid: 1.0, alkali: HT.phStrong(0), neutral: 7.0 };   // 0.100 mol dm⁻³ HCl, 0.0800 mol dm⁻³ NaOH, water
  var IND_LABEL = { mo: "Methyl orange", pp: "Phenolphthalein" };
  var EDGE = { mo: 4.4, pp: 8.3 };              // pH where the colour first visibly changes on the way down

  function endpointV(ind) {                     // volume of acid at which the colour first changes (bisection)
    var lo = 0, hi = 40, edge = EDGE[ind];
    for (var i = 0; i < 50; i++) { var mid = (lo + hi) / 2; if (HT.phStrong(mid) > edge) lo = mid; else hi = mid; }
    return (lo + hi) / 2;
  }
  function reading05(V) { return Math.round(V / 0.05) * 0.05; }      // burette is read to the nearest 0.05 cm³
  function fx(v, d) { return (Math.round(v * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d); }
  function emit(detail) { document.dispatchEvent(new CustomEvent("lab:result", { detail: detail })); }
  function emitVol() { document.dispatchEvent(new CustomEvent("lab:vol", { detail: { V: state.Vvis, pH: HT.phStrong(state.Vvis) } })); }

  var state = {
    mode: "indicator", ind: "mo",
    tubes: { added: false, t0: 0, seq: -1 },    // seq: which tube the dropper is over (animation), fade[i] 0..1
    fade: [0, 0, 0],
    Vt: 0, Vvis: 0, holding: false, pending: null, tour: false, dropAnim: null, firedEnd: false, lastEmitV: -1, swirl: 0
  };

  /* ======================= HUD ======================= */
  function hudSet(rows) { rows.forEach(function (r, i) { if (K[i] && K[i].k) { K[i].k.textContent = r[0]; K[i].v.innerHTML = r[1]; } }); }
  function sw(hexOrCss) { return '<span class="sw" style="--sw:' + hexOrCss + '"></span>'; }
  function info(html) { if (ui.info) ui.info.innerHTML = html; }
  var toastTimer = null;
  function toast(html, bad) {
    if (!ui.toast) return;
    ui.toast.innerHTML = html;
    ui.toast.classList.toggle("is-bad", !!bad);
    ui.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { ui.toast.classList.remove("show"); }, 3600);
  }

  function flaskPH() { return HT.phStrong(state.Vvis); }
  function flaskColour() { return HT.colourAt(state.ind, flaskPH()); }
  function nAdded() { return S.C_ACID * state.Vvis / 1000; }
  function tubeInfo(i) {
    var kinds = ["acid", "alkali", "neutral"], ph = TUBE_PH[kinds[i]];
    var c = state.tubes.added && state.fade[i] > 0.98 ? HT.colourAt(state.ind, ph) : null;
    return { kind: kinds[i], ph: ph, colour: c };
  }

  var lastHud = "";
  function refreshHud() {
    var m = state.mode, key, rows;
    if (m === "indicator") {
      rows = [["Mode", "Indicator"], ["Indicator", IND_LABEL[state.ind]], ["Colour", state.tubes.added ? "3 tubes" : "not added"]];
      ["Acid tube", "Alkali tube", "Neutral tube"].forEach(function (lab, i) {
        var t = tubeInfo(i);
        rows.push([lab, t.colour ? sw(HT.cssHex(t.colour.hex)) + t.colour.name : (state.tubes.added ? "…" : "—")]);
      });
    } else {
      var c = flaskColour(), ph = flaskPH(), fin = reading05(state.Vvis);
      rows = [["Mode", m === "curve" ? "Curve" : "Titrate"], ["Indicator", IND_LABEL[state.ind]],
        ["Colour", sw(HT.cssHex(c.hex)) + c.name], ["Burette", fx(fin, 2) + " cm³"],
        m === "curve" ? ["pH (live)", fx(ph, 1)] : ["Titre", fx(fin, 2) + " cm³"],
        ["Acid added", fx(nAdded(), 5) + " mol"]];
    }
    key = JSON.stringify(rows);
    if (key !== lastHud) { lastHud = key; hudSet(rows); }
  }

  /* ======================= UI wiring (works without WebGL) ======================= */
  var modeTabs = labRoot.querySelectorAll(".lab-modes [data-mode]");
  var ctrls = labRoot.querySelectorAll(".lab-ctrl[data-for]");
  modeTabs.forEach(function (b) { b.addEventListener("click", function () { setMode(b.getAttribute("data-mode"), true); }); });
  labRoot.querySelectorAll("[data-ind]").forEach(function (b) {
    b.addEventListener("click", function () { setIndicator(b.getAttribute("data-ind"), true); });
  });
  function markInd() { labRoot.querySelectorAll("[data-ind]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-ind") === state.ind ? "true" : "false"); }); }

  function on(id, fn) { var el = $(id); if (el) el.addEventListener("click", fn); }
  on("lab-drop", function () { dropIndicator(true); });
  on("lab-clear", function () { clearTubes(true); });
  on("lab-add-1", function () { add(1.0, true); });
  on("lab-add-01", function () { add(0.10, true); });
  on("lab-add-drop", function () { drip(true); });
  on("lab-reset", function () { resetBench(true); });
  var holdBtn = $("lab-hold");
  if (holdBtn) {
    var releaseHold = function () { if (state.holding) { state.holding = false; markCommit(true); } };
    holdBtn.addEventListener("pointerdown", function (e) { e.preventDefault(); try { holdBtn.setPointerCapture(e.pointerId); } catch (er) {} state.holding = true; state.tour = false; });
    holdBtn.addEventListener("pointerup", releaseHold);
    holdBtn.addEventListener("pointercancel", releaseHold);
    holdBtn.addEventListener("lostpointercapture", releaseHold);
    holdBtn.addEventListener("keydown", function (e) { if ((e.key === " " || e.key === "Enter") && !state.holding) { e.preventDefault(); state.holding = true; state.tour = false; } });
    holdBtn.addEventListener("keyup", function (e) { if (e.key === " " || e.key === "Enter") releaseHold(); });
  }

  /* ======================= 3D ======================= */
  var gl = typeof THREE !== "undefined" && window.SceneKit && SceneKit.hasWebGL();
  var stage = null, P = {}, RIG = {}, M = {}, hi = null;
  var D = {};                                    // live handles (liquids, drops, tap key …)

  function std(color, rough, metal, extra) {
    var o = { color: color, roughness: rough == null ? 0.6 : rough, metalness: metal || 0 };
    if (extra) for (var k in extra) o[k] = extra[k];
    return new THREE.MeshStandardMaterial(o);
  }
  function rng(seed) { var s = (seed || 1) >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function canvasTex(w, h, draw, rx, ry) {
    var c = document.createElement("canvas"); c.width = w; c.height = h;
    draw(c.getContext("2d"), w, h);
    var t = new THREE.CanvasTexture(c);
    if ("colorSpace" in t && THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace; else if (THREE.sRGBEncoding) t.encoding = THREE.sRGBEncoding;
    t.anisotropy = 4;
    if (rx || ry) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx || 1, ry || 1); }
    return t;
  }
  function grain(g, w, h, base, dark, n, seed) {
    var r = rng(seed);
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (var i = 0; i < n; i++) {
      g.strokeStyle = dark; g.globalAlpha = 0.08 + r() * 0.16; g.lineWidth = 1 + r() * 2;
      var y = r() * h; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + (r() - 0.5) * 8, w * 0.7, y + (r() - 0.5) * 8, w, y + (r() - 0.5) * 6); g.stroke();
    }
    g.globalAlpha = 1;
  }

  function makeMaterials() {
    M.bench = std(0xffffff, 0.75, 0, { map: canvasTex(512, 256, function (g, w, h) { grain(g, w, h, "#8a5a33", "#3d2312", 70, 7); }, 2, 1) });
    M.wood = std(0xffffff, 0.7, 0, { map: canvasTex(256, 128, function (g, w, h) { grain(g, w, h, "#a8743f", "#4a2a12", 46, 11); }) });
    M.steel = std(0xc8ced8, 0.28, 0.9);
    M.darkSteel = std(0x3a3f48, 0.45, 0.7);
    M.paint = std(0x1f3550, 0.55, 0.3);
    M.tile = std(0xf7f8f6, 0.35, 0);
    M.black = std(0x16181d, 0.5, 0.1);
    M.rubber = std(0x1d1d20, 0.8, 0);
    M.redRubber = std(0xb3241f, 0.7, 0);
    M.valveA = std(0xd9d6c8, 0.6, 0);
    M.valveS = std(0x6a8fb0, 0.6, 0);
    M.valveE = std(0xc8a24a, 0.6, 0);
    M.ptfe = std(0xe9e7df, 0.45, 0);
    M.amber = std(0x7a3f12, 0.15, 0, { transparent: true, opacity: 0.86 });
    M.poly = std(0xf3f4f0, 0.5, 0, { transparent: true, opacity: 0.92 });
    M.orangeCap = std(0xe8742a, 0.6, 0);
    M.glass = std(0xdfeaf2, 0.05, 0, { transparent: true, opacity: 0.26, side: THREE.DoubleSide, depthWrite: false });
    M.glassThick = std(0xdfeaf2, 0.05, 0, { transparent: true, opacity: 0.34, side: THREE.DoubleSide, depthWrite: false });
    M.liquid = std(0xcfe6f1, 0.08, 0, { transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false });
    M.acid = std(0xd7ebf5, 0.08, 0, { transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false });
    M.meniscus = std(0x24465f, 0.2, 0, { transparent: true, opacity: 0.8, side: THREE.DoubleSide });
    M.ring = std(0xb3241f, 0.5, 0);
    M.scale = new THREE.MeshBasicMaterial({ map: scaleTexture(), transparent: true, side: THREE.DoubleSide, depthWrite: false });
  }

  /* burette scale: 0 at the top, 50 at the bottom (reads downwards), every 0.1 cm³ ticked, numerals every 5 */
  function scaleTexture() {
    return canvasTex(256, 1536, function (g, w, h) {
      g.clearRect(0, 0, w, h);
      g.fillStyle = "#14161c"; g.strokeStyle = "#14161c"; g.textAlign = "left"; g.textBaseline = "middle"; g.font = "bold 40px sans-serif";
      var per = h / 50;
      for (var i = 0; i <= 500; i++) {
        var y = Math.min(h - 1.5, Math.max(1.5, i * per / 10));
        var long = i % 10 === 0, med = i % 5 === 0;
        g.lineWidth = long ? 3 : 1.5;
        g.beginPath(); g.moveTo(30, y); g.lineTo(long ? 130 : med ? 100 : 75, y); g.stroke();
        if (i % 50 === 0) g.fillText(String(i / 10), 142, Math.min(h - 22, Math.max(22, y)));
      }
    });
  }

  function V2(r, y) { return new THREE.Vector2(r, y); }
  function lathe(pts, seg, mat) {
    return new THREE.Mesh(new THREE.LatheGeometry(pts.map(function (p) { return V2(p[0], p[1]); }), seg || 28), mat);
  }
  function v3(x, y, z) { return new THREE.Vector3(x, y, z || 0); }
  function tube3(points, r, mat, seg) {
    var c = new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.2);
    return new THREE.Mesh(new THREE.TubeGeometry(c, seg || 24, r, 8, false), mat);
  }
  function rod(a, b, r, mat, seg) {
    var dir = new THREE.Vector3().subVectors(b, a), len = dir.length();
    var m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg || 12), mat);
    m.position.copy(a).addScaledVector(dir, 0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    return m;
  }
  function box(w, h, d, mat, x, y, z) { var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x || 0, y || 0, z || 0); return m; }
  function fitHelper(x0, x1, y0, y1) {
    var m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, 0.06), new THREE.MeshBasicMaterial({ visible: false }));
    m.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0);
    return m;
  }
  function benchTop(w, d) {
    var b = box(w, 0.04, d, M.bench, 0, -0.02, 0); b.userData.noFit = true; return b;
  }
  function part(name, obj, rig) { obj.userData.partName = name; P[name] = obj; rig.add(obj); return obj; }

  /* ---------- glassware ---------- */
  var FLASK_OUT = [[0.001, 0], [0.043, 0], [0.0462, 0.004], [0.0458, 0.012], [0.0165, 0.116], [0.0152, 0.128], [0.0152, 0.146], [0.0176, 0.1505], [0.0176, 0.153]];
  var FLASK_IN = [[0.0, 0.0012], [0.0425, 0.0012], [0.0447, 0.005], [0.0443, 0.012], [0.0151, 0.116], [0.0139, 0.128], [0.0139, 0.146]];
  function innerR(y) {
    for (var i = 1; i < FLASK_IN.length; i++) {
      var a = FLASK_IN[i - 1], b = FLASK_IN[i];
      if (y <= b[1] || i === FLASK_IN.length - 1) { var t = (y - a[1]) / Math.max(1e-6, b[1] - a[1]); return a[0] + (b[0] - a[0]) * Math.max(0, Math.min(1, t)); }
    }
    return 0.0139;
  }
  var FLASK_TAB = (function () {          // cumulative volume (scaled so the cone top, y = 0.116, holds 250 cm³)
    var tab = [0], sum = 0, N = 160, dy = 0.152 / N;
    for (var i = 1; i <= N; i++) { var y = i * dy, r = innerR(y); sum += Math.PI * r * r * dy; tab.push(sum); }
    var k = 250 / tab[Math.round(0.116 / dy)];
    return { v: tab.map(function (x) { return x * k; }), dy: dy };
  })();
  function levelFor(cm3) {
    var t = FLASK_TAB.v, i = 0;
    while (i < t.length - 1 && t[i] < cm3) i++;
    return Math.max(0.002, i * FLASK_TAB.dy);
  }
  function flaskLiquidGeometry(level) {
    var pts = [V2(0.0001, 0.0012)], n = 14;
    for (var i = 0; i <= n; i++) { var y = 0.0012 + (level - 0.0012) * i / n; pts.push(V2(Math.max(0.0001, innerR(y) - 0.0004), y)); }
    pts.push(V2(0.0001, level));
    return new THREE.LatheGeometry(pts, 26);
  }

  function buildFlask() {
    var g = new THREE.Group();
    var shell = lathe(FLASK_OUT, 32, M.glassThick); g.add(shell);
    var lip = new THREE.Mesh(new THREE.TorusGeometry(0.0176, 0.0012, 6, 24), M.glassThick); lip.rotation.x = Math.PI / 2; lip.position.y = 0.1525; g.add(lip);
    var liq = new THREE.Mesh(flaskLiquidGeometry(0.02), M.liquid.clone()); liq.renderOrder = 1; g.add(liq);
    shell.renderOrder = 3;
    D.flaskLiquid = liq; D.flaskLevel = 0.02;
    return g;
  }

  function buildBurette() {
    var g = new THREE.Group();
    var rOut = 0.0125, yTop = 0.84, yTapTop = 0.272;
    // glass: open tube narrowing into the tap barrel
    var pts = [[0.0042, 0.255], [0.0042, 0.262], [0.0125 * 0.86, 0.272], [rOut, 0.292], [rOut, yTop], [rOut * 1.12, yTop + 0.004], [rOut * 1.12, yTop + 0.006]];
    var glass = lathe(pts, 32, M.glassThick); glass.renderOrder = 4; g.add(glass);
    // printed scale on the front arc
    var sc = new THREE.Mesh(new THREE.CylinderGeometry(0.01275, 0.01275, 0.5, 40, 1, true, -1.15, 2.3), M.scale);
    sc.position.y = 0.55; sc.renderOrder = 5; g.add(sc);
    // liquid column (unit height, scaled each frame) and meniscus cap
    var col = new THREE.Mesh(new THREE.CylinderGeometry(0.0108, 0.0108, 1, 24, 1, true), M.acid.clone()); col.renderOrder = 1; g.add(col);
    var base = new THREE.Mesh(new THREE.CylinderGeometry(0.0108, 0.0042, 0.02, 24, 1, true), M.acid.clone()); base.position.y = 0.262; g.add(base); D.buretteBase = base;
    D.buretteCol = col;
    P.burette = g;
    return g;
  }
  function buildMeniscus() {
    var g = new THREE.Group();
    var cup = lathe([[0.0001, -0.0016], [0.0035, -0.0013], [0.0075, -0.0003], [0.0101, 0.0026], [0.0108, 0.0044]], 28, M.meniscus);
    cup.renderOrder = 6; g.add(cup);
    var band = new THREE.Mesh(new THREE.CylinderGeometry(0.0112, 0.0112, 0.0014, 24, 1, true), M.black); band.position.y = 0.0042; g.add(band);
    return g;
  }
  function buildTap() {
    var g = new THREE.Group();
    var barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.034, 18), M.glassThick); barrel.rotation.z = Math.PI / 2; g.add(barrel);
    var key = new THREE.Group();
    var shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.0042, 0.0042, 0.05, 16), M.ptfe); shaft.rotation.z = Math.PI / 2; key.add(shaft);
    var knob = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.007, 18), M.ptfe); knob.rotation.z = Math.PI / 2; knob.position.x = 0.0285; key.add(knob);
    var lever = box(0.006, 0.034, 0.008, M.ptfe, 0.0325, 0.012, 0); key.add(lever);
    key.rotation.x = Math.PI / 2;       // closed: the lever points at the viewer; open: along the tube
    g.add(key); D.tapKey = key;
    return g;
  }
  function buildJet() {
    var g = new THREE.Group();
    var jet = lathe([[0.0012, 0], [0.0016, 0.006], [0.0032, 0.022], [0.0042, 0.04]], 16, M.glassThick); jet.renderOrder = 4; g.add(jet);
    return g;
  }
  function buildClamp(armLen) {
    var g = new THREE.Group();
    var boss = box(0.034, 0.03, 0.03, M.darkSteel, -0.085, 0, 0); g.add(boss);
    g.add(rod(v3(-0.07, 0, 0), v3(-0.07 + armLen, 0, 0), 0.0055, M.steel));
    var jaw = new THREE.Mesh(new THREE.TorusGeometry(0.0133, 0.0034, 8, 22), M.darkSteel); jaw.rotation.x = Math.PI / 2; jaw.position.set(0, 0, 0); g.add(jaw);
    var jaw2 = jaw.clone(); jaw2.position.y = 0.032; g.add(jaw2);
    g.add(box(0.012, 0.04, 0.012, M.darkSteel, -0.0145, 0.016, 0));
    var knob = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.008, 14), M.black); knob.rotation.x = Math.PI / 2; knob.position.set(-0.085, 0, 0.05); g.add(knob);
    g.add(rod(v3(-0.085, 0, 0.015), v3(-0.085, 0, 0.046), 0.0035, M.steel));
    return g;
  }
  function buildStand() {
    var g = new THREE.Group();
    g.add(box(0.30, 0.02, 0.17, M.paint, 0.035, 0.01, 0));
    var r = new THREE.Mesh(new THREE.CylinderGeometry(0.0075, 0.0075, 0.9, 16), M.steel); r.position.set(-0.085, 0.47, 0); g.add(r);
    var cap = new THREE.Mesh(new THREE.SphereGeometry(0.0085, 12, 8), M.steel); cap.position.set(-0.085, 0.92, 0); g.add(cap);
    var foot = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 0.03, 16), M.darkSteel); foot.position.set(-0.085, 0.035, 0); g.add(foot);
    return g;
  }
  function buildPipette() {
    var g = new THREE.Group();
    var prof = [[0.0005, 0], [0.0016, 0.012], [0.0035, 0.04], [0.0035, 0.1], [0.0075, 0.125], [0.0125, 0.158], [0.0135, 0.18], [0.0125, 0.202], [0.0075, 0.235], [0.0036, 0.262], [0.0036, 0.4], [0.0042, 0.405]];
    var gl2 = lathe(prof, 26, M.glassThick); gl2.renderOrder = 4; g.add(gl2);
    var ring = new THREE.Mesh(new THREE.TorusGeometry(0.0039, 0.0006, 6, 16), M.ring); ring.rotation.x = Math.PI / 2; ring.position.y = 0.335; g.add(ring);
    var liq = lathe([[0.0004, 0.002], [0.0013, 0.012], [0.0029, 0.04], [0.0029, 0.1], [0.0069, 0.125], [0.0114, 0.158], [0.0124, 0.18], [0.0114, 0.202], [0.0069, 0.235], [0.003, 0.262], [0.003, 0.335]], 22, M.liquid.clone()); liq.renderOrder = 1; g.add(liq);
    P.pipette = g;
    var f = new THREE.Group();            // three-valve filler (A, S, E) on a rubber bulb
    var bulb = new THREE.Mesh(new THREE.SphereGeometry(0.02, 18, 14), M.redRubber); bulb.scale.set(1, 1.35, 1); bulb.position.y = 0.074; f.add(bulb);
    var sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.024, 14), M.redRubber); sleeve.position.y = 0.0; f.add(sleeve);
    [[M.valveA, -0.016], [M.valveS, 0.0], [M.valveE, 0.016]].forEach(function (v, i) {
      var vv = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.022, 12), v[0]); vv.rotation.z = Math.PI / 2; vv.position.set(0.019, 0.028 + i * 0.022 + (i === 2 ? 0.004 : 0), 0); f.add(vv);
    });
    f.position.y = 0.404;
    P.filler = f; g.add(f);
    return g;
  }
  function buildWashBottle() {
    var g = new THREE.Group();
    var body = lathe([[0.0001, 0], [0.032, 0], [0.036, 0.012], [0.036, 0.11], [0.03, 0.14], [0.014, 0.158], [0.0125, 0.17]], 26, M.poly); g.add(body);
    var cap = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.014, 16), M.orangeCap); cap.position.y = 0.176; g.add(cap);
    g.add(tube3([v3(0, 0.18, 0), v3(0, 0.2, 0), v3(0.012, 0.215, 0), v3(0.03, 0.21, 0), v3(0.048, 0.198, 0)], 0.0042, M.orangeCap, 16));
    return g;
  }
  function buildFunnel() {
    var g = new THREE.Group();
    var f = lathe([[0.0055, 0], [0.0055, 0.06], [0.0075, 0.075], [0.04, 0.125], [0.0415, 0.129]], 26, M.glassThick); f.renderOrder = 4; g.add(f);
    return g;
  }
  function buildDropperBottle() {
    var g = new THREE.Group();
    var body = lathe([[0.0001, 0], [0.016, 0], [0.019, 0.006], [0.019, 0.05], [0.012, 0.064], [0.0095, 0.072]], 22, M.amber); g.add(body);
    var collar = new THREE.Mesh(new THREE.CylinderGeometry(0.0105, 0.0105, 0.012, 16), M.black); collar.position.y = 0.076; g.add(collar);
    var teat = lathe([[0.0085, 0], [0.0095, 0.012], [0.0075, 0.03], [0.0045, 0.044], [0.0001, 0.048]], 16, M.rubber); teat.position.y = 0.082; g.add(teat);
    return g;
  }
  function tubeGlass(h) {
    return [[0.0001, 0], [0.0045, 0.0007], [0.0079, 0.0045], [0.0085, 0.012], [0.0085, h], [0.0093, h + 0.002]];
  }

  /* ---------- rig 1: indicator test-tube rack ---------- */
  var TUBE_X = [-0.062, 0, 0.062];
  function buildRackRig() {
    var rig = new THREE.Group();
    rig.add(benchTop(0.52, 0.34));
    var rack = new THREE.Group();
    var topShape = new THREE.Shape();
    topShape.moveTo(-0.1, -0.025); topShape.lineTo(0.1, -0.025); topShape.lineTo(0.1, 0.025); topShape.lineTo(-0.1, 0.025); topShape.lineTo(-0.1, -0.025);
    TUBE_X.forEach(function (x) { var h = new THREE.Path(); h.absarc(x, 0, 0.0098, 0, Math.PI * 2, true); topShape.holes.push(h); });
    var tg = new THREE.ExtrudeGeometry(topShape, { depth: 0.012, bevelEnabled: false, curveSegments: 18 }); tg.rotateX(-Math.PI / 2);
    var topPlate = new THREE.Mesh(tg, M.wood); topPlate.position.y = 0.06; rack.add(topPlate);
    rack.add(box(0.2, 0.012, 0.05, M.wood, 0, 0.006, 0));
    [-0.094, 0.094].forEach(function (x) { rack.add(box(0.012, 0.072, 0.05, M.wood, x, 0.036, 0)); });
    part("rack", rack, rig);
    var names = ["tubeAcid", "tubeAlkali", "tubeWater"];
    D.tube = [];
    TUBE_X.forEach(function (x, i) {
      var t = new THREE.Group();
      var gl2 = lathe(tubeGlass(0.118), 22, M.glassThick); gl2.renderOrder = 4; t.add(gl2);
      var liq = new THREE.Mesh(new THREE.CylinderGeometry(0.0075, 0.0072, 0.05, 20, 1, false), M.liquid.clone()); liq.position.y = 0.032; liq.renderOrder = 1; t.add(liq);
      var cap = new THREE.Mesh(new THREE.SphereGeometry(0.0072, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M.liquid.clone()); cap.position.y = 0.007; cap.visible = false;
      t.position.set(x, 0.014, 0);
      D.tube.push({ liq: liq });
      part(names[i], t, rig);
    });
    // dropper bottle beside the rack, and a squeezing dropper that visits each tube
    var bottle = buildDropperBottle(); bottle.position.set(0.17, 0, 0.02); part("dropper", bottle, rig);
    var dp = new THREE.Group();
    var dgl = lathe([[0.0004, 0], [0.0012, 0.01], [0.0028, 0.05], [0.0045, 0.08]], 14, M.glassThick); dgl.renderOrder = 4; dp.add(dgl);
    var dteat = lathe([[0.0048, 0.08], [0.0075, 0.09], [0.0072, 0.11], [0.0046, 0.124], [0.0001, 0.128]], 14, M.rubber); dp.add(dteat);
    dp.visible = false; dp.userData.noFit = true; rig.add(dp); D.dropperPip = dp;
    var drop = new THREE.Mesh(new THREE.SphereGeometry(0.0034, 10, 8), M.liquid.clone()); drop.scale.y = 1.3; drop.visible = false; drop.userData.noFit = true; rig.add(drop); D.tubeDrop = drop;
    rig.add(fitHelper(-0.14, 0.2, 0, 0.2));
    return rig;
  }

  /* ---------- rig 2: burette over a conical flask ---------- */
  var Y0 = 0.80, PER_CM3 = 0.01, JET_Y = 0.215, FLASK_Y = 0.026;
  function buildBenchRig() {
    var rig = new THREE.Group();
    rig.add(benchTop(0.9, 0.46));
    var stand = buildStand(); rig.add(stand);
    var tile = box(0.15, 0.005, 0.15, M.tile, 0, 0.0225, 0); part("tile", tile, rig);
    var flaskGroup = new THREE.Group(); flaskGroup.position.set(0, FLASK_Y, 0);
    var flask = buildFlask(); flaskGroup.add(flask); part("flask", flaskGroup, rig); D.flaskGroup = flaskGroup;
    // burette assembly
    var bur = buildBurette(); part("burette", bur, rig);
    var men = buildMeniscus(); part("meniscus", men, rig); D.men = men;
    var tap = buildTap(); tap.position.set(0, 0.248, 0); part("tap", tap, rig);
    var jet = buildJet(); jet.position.set(0, JET_Y, 0); part("jet", jet, rig);
    var clamp = buildClamp(0.058); clamp.position.set(0, 0.55, 0); part("clamp", clamp, rig);
    // stream and drop
    var stream = new THREE.Mesh(new THREE.CylinderGeometry(0.0011, 0.0011, 1, 8, 1, true), M.acid.clone()); stream.visible = false; stream.userData.noFit = true; rig.add(stream); D.stream = stream;
    var drop = new THREE.Mesh(new THREE.SphereGeometry(0.0034, 12, 10), M.acid.clone()); drop.visible = false; drop.userData.noFit = true; rig.add(drop); D.drop = drop;
    // bench props
    var pip = buildPipette(); pip.rotation.z = -Math.PI / 2; pip.position.set(-0.16, 0.0135, 0.165); pip.rotation.y = 0.12; rig.add(pip);
    var wash = buildWashBottle(); wash.position.set(-0.24, 0, 0.02); part("washBottle", wash, rig);
    var fun = buildFunnel(); fun.rotation.z = Math.PI / 2; fun.position.set(0.2, 0.0415, 0.13); fun.rotation.y = -0.4; part("funnel", fun, rig);
    var ib = buildDropperBottle(); ib.position.set(0.24, 0, -0.04); part("bottle", ib, rig);
    rig.add(fitHelper(-0.3, 0.3, 0, 0.9));
    return rig;
  }

  /* ---------- build ---------- */
  function build3D() {
    makeMaterials();
    stage = SceneKit.createStage({ root: labRoot, canvas: canvas, fov: 32, yaw: 0.3, pitch: 0.16, distance: 3, target: new THREE.Vector3(0, 0.4, 0), onFrame: frame, portraitPitch: 0.1, adaptiveHeight: false, fitMarginX: 0.96, fitMarginY: 0.96 });
    if (!stage) throw new Error("no stage");
    RIG.indicator = buildRackRig();
    RIG.titrate = buildBenchRig();
    // pipette + filler are sub-parts of one group; register them for picking before the material clones
    Object.keys(RIG).forEach(function (k) { stage.rig.add(RIG[k]); RIG[k].visible = (k === "indicator") === (state.mode === "indicator"); });
    // pick keys per part, then give every mesh its own material copy so a highlight glows on that part only
    Object.keys(P).forEach(function (k) {
      P[k].traverse(function (o) { if (o.isMesh) { o.userData.pk = k; } });
    });
    // the pipette group itself is not a named part: make it pickable as "pipette"
    stageClonePerPart();
    var down = null;
    canvas.addEventListener("pointerdown", function (e) { down = { x: e.clientX, y: e.clientY }; });
    canvas.addEventListener("pointerup", function (e) {
      if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 8) pickAt(e);
      down = null;
    });
    stage.start();
  }
  function stageClonePerPart() {
    var seen = [];
    Object.keys(P).forEach(function (k) {
      P[k].traverse(function (o) {
        if (o.isMesh && o.material && !Array.isArray(o.material) && seen.indexOf(o) < 0) { seen.push(o); o.material = o.material.clone(); }
      });
    });
    // live-handle materials must be the clones that are actually on the meshes
    if (D.flaskLiquid) D.flaskMat = D.flaskLiquid.material;
    if (D.buretteCol) D.buretteColMat = D.buretteCol.material;
  }

  /* ---------- picking ---------- */
  var INFO = {
    rack: ["Test-tube rack", "Holds the three tubes upright: dilute hydrochloric acid, sodium hydroxide solution and distilled water."],
    tubeAcid: ["Acid tube", "Dilute HCl, 0.100 mol dm⁻³ (pH about 1)."],
    tubeAlkali: ["Alkali tube", "NaOH solution, 0.0800 mol dm⁻³ (pH about 13)."],
    tubeWater: ["Water tube", "Distilled water: neutral, pH 7."],
    dropper: ["Indicator bottle", "Two drops are enough. More dye only makes a muddy colour."],
    burette: ["Burette", "A 50 cm³ graduated tube with a tap. The scale reads downwards, to the nearest 0.05 cm³."],
    tap: ["Tap (stopcock)", "A quarter-turn opens it. Open it slowly near the end-point."],
    jet: ["Jet", "It must be full of liquid before the first reading, or an air bubble gives a false titre."],
    meniscus: ["Meniscus", "Read the bottom of the curve, with your eye level with it."],
    flask: ["Conical flask", "Rinsed with distilled water only. Swirl it all the time you titrate."],
    tile: ["White tile", "A white background makes the first permanent colour change easy to see."],
    pipette: ["Bulb pipette", "Delivers exactly 25.0 cm³ to its ring mark. Rinse it with the liquid it will hold."],
    filler: ["Pipette filler", "A rubber bulb with three valves (A, S, E). Never pipette by mouth."],
    washBottle: ["Wash bottle", "Distilled water, to rinse the flask and to wash drops down the wall."],
    funnel: ["Funnel", "Fills the burette. Take it out before you read: a dripping funnel adds liquid."],
    bottle: ["Indicator bottle", "Two drops of methyl orange or phenolphthalein go into the flask, never the burette."],
    clamp: ["Clamp and boss", "Hold the burette upright and steady on the retort stand."]
  };
  var ray = null, ndc = null;
  function pickAt(e) {
    if (!stage) return;
    if (!ray) { ray = new THREE.Raycaster(); ndc = new THREE.Vector2(); }
    var r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, stage.camera);
    var rg = RIG[state.mode === "indicator" ? "indicator" : "titrate"];
    var hit = ray.intersectObject(rg, true).filter(function (h) { return h.object.userData.pk; })[0];
    if (!hit) return;
    var k = hit.object.userData.pk, inf = INFO[k]; if (!inf) return;
    toast("<b>" + inf[0] + "</b><span class=\"mono\">" + inf[1] + "</span>");
    glow(k);
    emit({ mode: state.mode, part: k, name: inf[0] });
  }

  /* ---------- highlight: emissive pulse ---------- */
  function glow(part) {
    if (hi && hi.part === part) return;
    if (hi) hi.mats.forEach(function (m) { m.mat.emissive.setHex(m.e); m.mat.emissiveIntensity = m.i; });
    hi = null;
    if (!part || !P[part]) return;
    var mats = [];
    P[part].traverse(function (o) { if (o.isMesh && o.material && o.material.emissive) mats.push({ mat: o.material, e: o.material.emissive.getHex(), i: o.material.emissiveIntensity }); });
    hi = { part: part, mats: mats };
  }

  /* ======================= logic tick (runs with or without WebGL) ======================= */
  var HOLD_RATE = 3.0, FLOW_RATE = 4.0;      // cm³ per second
  function tick(dt, t) {
    if (state.mode === "indicator") { stepTubes(dt, t); return; }
    var prev = state.Vvis, flowing = false;
    if (state.holding) { state.Vt = Math.min(BURETTE_MAX, state.Vt + HOLD_RATE * dt); }
    if (state.Vvis < state.Vt - 1e-6) {
      var rate = state.holding ? HOLD_RATE * 1.2 : FLOW_RATE;
      state.Vvis = Math.min(state.Vt, state.Vvis + rate * dt); flowing = true;
    }
    state.flowing = flowing || state.holding;
    state.flowRate = flowing ? (state.holding ? HOLD_RATE : FLOW_RATE) : 0;
    if (state.dropAnim) {
      var da = state.dropAnim; da.t += dt;
      if (!da.landed && da.t > 0.55) { da.landed = true; state.Vt = Math.min(BURETTE_MAX, state.Vt + da.dv); state.Vvis = Math.min(BURETTE_MAX, state.Vvis + da.dv); }
      if (da.t > 0.7) state.dropAnim = null;
    }
    if (Math.abs(state.Vvis - prev) > 1e-6) {
      refreshHud();
      if (Math.abs(state.Vvis - state.lastEmitV) > 0.02 || state.Vvis === 0) { state.lastEmitV = state.Vvis; emitVol(); }
      var ev = endpointV(state.ind);
      if (!state.firedEnd && state.Vvis >= ev - 1e-6) {
        state.firedEnd = true;
        toast("<b>End-point</b><span class=\"mono\">Colour just changed at " + fx(reading05(state.Vvis), 2) + " cm³</span>");
      }
    }
    if (state.pending && !state.flowing && !state.dropAnim && Math.abs(state.Vvis - state.Vt) < 1e-6) { state.pending = null; commit(); }
  }

  function stepTubes(dt, t) {
    var tb = state.tubes;
    if (tb.added) {
      tb.t += dt;
      for (var i = 0; i < 3; i++) {
        var landed = 0.95 + i * 0.85 + 0.3;             // seconds when the drop reaches tube i
        state.fade[i] = Math.max(0, Math.min(1, (tb.t - landed) / 0.6));
      }
      if (!tb.done && state.fade[2] >= 1) { tb.done = true; refreshHud(); commitIndicator(); }
      else if (!tb.done) refreshHud();
    }
  }

  /* ======================= 3D per-frame ======================= */
  var frames = 0, lastLevel = -1;
  function frame(dt, t) {
    frames++;
    tick(dt, t);
    if (hi) { var p = 0.35 + 0.35 * Math.sin(t * 6); hi.mats.forEach(function (m) { m.mat.emissive.setHex(0xffb23f); m.mat.emissiveIntensity = p; }); }
    if (state.mode === "indicator") visualTubes(); else visualBench(dt, t);
  }

  function setLiquid(mat, c) {
    mat.color.setHex(c.hex);
    mat.opacity = c.a;
  }

  function visualTubes() {
    var tb = state.tubes;
    D.tube.forEach(function (T, i) {
      var f = tb.added ? state.fade[i] : 0;
      var c = HT.colourAt(state.ind, TUBE_PH[["acid", "alkali", "neutral"][i]]);
      var base = HT.colourAt("none", 7);
      var hex = HT.mix(base.hex, c.hex, f);
      setLiquid(T.liq.material, { hex: hex, a: base.a + (c.a - base.a) * f });
    });
    var dp = D.dropperPip, dr = D.tubeDrop;
    if (tb.added && !tb.done) {
      // the dropper visits each tube in turn: over tube i from 0.30 + i·0.85 s, squeezes, a drop falls
      var seq = (tb.t - 0.3) / 0.85, i = Math.max(0, Math.min(2, Math.floor(seq))), ph = seq - Math.floor(seq);
      if (seq < 0 || seq >= 3) { dp.visible = false; dr.visible = false; return; }
      dp.visible = true; dp.position.set(TUBE_X[i], 0.205, 0); dp.rotation.z = 0;
      dr.visible = ph > 0.35 && ph < 0.75;
      if (dr.visible) { var q = (ph - 0.35) / 0.4; dr.position.set(TUBE_X[i], 0.205 - q * q * 0.115, 0); }
    } else { dp.visible = false; dr.visible = false; }
  }

  function visualBench(dt, t) {
    var V = state.Vvis, yL = Y0 - PER_CM3 * V;
    // burette liquid column from the tap to the meniscus
    var yBot = 0.272, h = Math.max(0.001, yL - yBot);
    D.buretteCol.scale.set(1, h, 1); D.buretteCol.position.y = yBot + h / 2;
    D.men.position.y = yL;
    D.men.visible = V < BURETTE_MAX - 0.05;
    // tap key turns while liquid flows
    var open = state.flowing || !!state.dropAnim;
    var target = open ? 0 : Math.PI / 2;
    D.tapKey.rotation.x += (target - D.tapKey.rotation.x) * Math.min(1, dt * 14);
    // flask liquid: level follows 25.0 cm³ + acid delivered; colour from the model
    var lv = levelFor(FLASK_ML + V);
    if (Math.abs(lv - lastLevel) > 0.0004) {
      lastLevel = lv;
      D.flaskLiquid.geometry.dispose();
      D.flaskLiquid.geometry = flaskLiquidGeometry(lv);
    }
    setLiquid(D.flaskMat, flaskColour());
    // surface for the drop and the stream
    var surfY = FLASK_Y + lv, jetY = JET_Y;
    var swirlAmp = (state.flowing ? 0.006 : 0) + (state.dropAnim ? 0.003 : 0);
    state.swirl += (swirlAmp - state.swirl) * Math.min(1, dt * 6);
    D.flaskGroup.position.x = Math.sin(t * 9) * state.swirl; D.flaskGroup.position.z = Math.cos(t * 9) * state.swirl;
    // stream when the tap is wide open, drop when a single drop is released
    var st = D.stream, dr = D.drop;
    if (state.flowing && state.flowRate >= 1.5) {
      var len = Math.max(0.005, jetY - surfY);
      st.visible = true; st.scale.set(1, len, 1); st.position.set(0, surfY + len / 2, 0);
    } else st.visible = false;
    if (state.dropAnim) {
      var q = state.dropAnim.t;
      dr.visible = true;
      if (q < 0.35) { var s = 0.4 + 0.6 * (q / 0.35); dr.scale.set(s, s * 1.15, s); dr.position.set(0, jetY - 0.002 - 0.004 * s, 0); }
      else { var f = Math.min(1, (q - 0.35) / 0.2); dr.scale.set(1, 1.35, 1); dr.position.set(0, jetY - 0.006 - f * f * (jetY - 0.006 - surfY), 0); if (q > 0.55) dr.visible = false; }
    } else if (state.flowing && state.flowRate < 1.5) {
      // slow flow: a steady line of drops
      var ph = (t * 3) % 1; dr.visible = true; dr.scale.set(1, 1.3, 1); dr.position.set(0, jetY - 0.006 - ph * ph * (jetY - 0.006 - surfY), 0);
    } else dr.visible = false;
  }

  /* ======================= actions ======================= */
  var INTRO = {
    indicator: "Pick an indicator, then tap <b>Drop in 2 drops</b>. Watch the three tubes.",
    titrate: "The flask holds <b>25.0 cm³</b> of the jerrycan liquid with 2 drops of indicator. Add acid from the burette, slowly near the colour change.",
    curve: "Titrate as before: the live dot on the <b>Titration curve</b> graphic follows the burette. <a href=\"#explorer\">Go to the curve ↓</a>"
  };
  var CTRL_FOR = { indicator: "ctrl-indicator", titrate: "ctrl-titrate", curve: "ctrl-titrate" };

  function setMode(m, fromLearner) {
    if (!CTRL_FOR[m]) return;
    var wasBench = state.mode !== "indicator";
    state.mode = m;
    modeTabs.forEach(function (b) { b.setAttribute("aria-selected", b.getAttribute("data-mode") === m ? "true" : "false"); });
    ctrls.forEach(function (c) { c.hidden = c.id !== CTRL_FOR[m]; });
    labRoot.setAttribute("data-mode", m);
    state.holding = false;
    if (stage) {
      var bench = m !== "indicator";
      RIG.indicator.visible = !bench; RIG.titrate.visible = bench;
      glow(null);
      stage.yaw = bench ? 0.3 : 0.22;
      if (bench) { lastLevel = -1; visualBench(0.016, stage.clock.elapsedTime); } else visualTubes();
      stage.refit();
    }
    lastHud = "";
    refreshHud();
    info(INTRO[m]);
    if (m === "curve" && window.WelcomeExplorer && WelcomeExplorer.select) { try { WelcomeExplorer.select("curve", true); } catch (e) {} }
    if (m !== "indicator") emitVol();
    if (fromLearner) emit({ mode: m, switched: true });
  }

  function setIndicator(id, fromLearner) {
    if (id !== "mo" && id !== "pp") return;
    state.ind = id; markInd();
    if (state.mode === "indicator") clearTubes(false);
    else resetBench(false);
    lastHud = ""; refreshHud();
    info(id === "mo"
      ? "<b>Methyl orange</b>: red in acid, yellow in alkali. " + (state.mode === "indicator" ? "Tap <b>Drop in 2 drops</b>." : "The flask starts yellow.")
      : "<b>Phenolphthalein</b>: colourless in acid, pink in alkali. " + (state.mode === "indicator" ? "Tap <b>Drop in 2 drops</b>." : "The flask starts pink."));
    if (fromLearner) emit({ mode: state.mode, ind: id, picked: true });
  }

  function clearTubes(fromLearner) {
    state.tubes = { added: false, t0: 0, t: 0, done: false };
    state.fade = [0, 0, 0];
    lastHud = ""; refreshHud();
    info(INTRO.indicator);
    if (fromLearner) emit({ mode: "indicator", cleared: true });
  }
  function dropIndicator(fromLearner) {
    if (state.mode !== "indicator") setMode("indicator", false);
    clearTubes(false);
    state.tubes = { added: true, t: 0, done: false };
    state.tour = !fromLearner;
    info("Two drops of <b>" + IND_LABEL[state.ind] + "</b> go into each tube in turn…");
    if (!stage) { state.fade = [1, 1, 1]; state.tubes.done = true; refreshHud(); commitIndicator(); }
  }
  function commitIndicator() {
    var t = [0, 1, 2].map(tubeInfo), by = state.tour;
    var words = state.ind === "mo"
      ? "<b>Methyl orange</b>: <b>red</b> in the acid; <b>yellow</b> in both the alkali and the water, so it cannot tell those two apart."
      : "<b>Phenolphthalein</b>: <b>pink</b> only in the alkali; <b>colourless</b> in the acid and in the water, so it cannot tell those two apart.";
    info(words + " One indicator is a clue, not a measurement.");
    emit({ mode: "indicator", ind: state.ind, byTour: by, tubes: t.map(function (x) { return { kind: x.kind, colour: x.colour ? x.colour.name : null }; }) });
  }

  function add(dv, fromLearner) {
    if (state.mode === "indicator") setMode("titrate", false);
    state.tour = !fromLearner;
    state.Vt = Math.min(BURETTE_MAX, state.Vt + dv);
    markCommit(fromLearner);
  }
  function drip(fromLearner) {
    if (state.mode === "indicator") setMode("titrate", false);
    state.tour = !fromLearner;
    if (state.dropAnim || state.Vt >= BURETTE_MAX) return;
    state.dropAnim = { t: 0, dv: 0.05, landed: false };
    if (!stage) { state.Vt = Math.min(BURETTE_MAX, state.Vt + 0.05); state.Vvis = state.Vt; state.dropAnim = null; }
    markCommit(fromLearner);
  }
  function runTo(reading, fromTour) {
    if (state.mode === "indicator") setMode("titrate", false);
    state.tour = true;
    state.Vt = Math.max(0, Math.min(BURETTE_MAX, reading));
    markCommit(false);
  }
  function markCommit(fromLearner) { state.pending = { learner: !!fromLearner }; if (fromLearner) state.tour = false; }

  function resetBench(fromLearner) {
    state.Vt = 0; state.Vvis = 0; state.holding = false; state.dropAnim = null; state.pending = null; state.firedEnd = false; state.flowing = false; state.lastEmitV = -1;
    lastHud = ""; refreshHud(); emitVol();
    if (stage && state.mode !== "indicator") { lastLevel = -1; visualBench(0.016, stage.clock.elapsedTime); }
    info(state.mode === "indicator" ? INTRO.indicator : "Burette refilled to <b>0.00 cm³</b>, flask refilled with <b>25.0 cm³</b> of the jerrycan liquid. " + (state.ind === "mo" ? "It is yellow." : "It is pink."));
    if (fromLearner) emit({ mode: state.mode, reset: true });
  }

  function commit() {
    var V = state.Vvis, ev = endpointV(state.ind), fin = reading05(V), ph = HT.phStrong(V), c = flaskColour();
    var passed = V >= ev - 1e-6, over = V - ev;
    var detail = { mode: state.mode, byTour: state.tour, ind: state.ind, V: V, final: fin, titre: fin, ph: ph, colour: c.name, endpoint: passed, atEndpoint: passed && over <= 0.10, overshot: passed && over > 0.10, n: nAdded() };
    if (!passed) {
      var near = V > 18.5;
      info("Flask still <b>" + c.name + "</b> at <b>" + fx(fin, 2) + " cm³</b>. " + (near ? "Close now: go <b>drop by drop</b>." : "Keep adding: quickly at first, then slowly."));
    } else if (over <= 0.10) {
      info("<b>End-point!</b> The first permanent colour change is <b>" + (state.ind === "mo" ? "yellow to orange" : "pink to colourless") + "</b>. Titre = <b>" + fx(fin, 2) + " cm³</b> of 0.100 mol dm⁻³ HCl for 25.0 cm³ of jerrycan liquid. The exact end-point is 20.00 cm³ (0.00200 mol of acid); one drop is 0.05 cm³.");
    } else {
      info("<span class=\"lab-bad\">Overshot by " + fx(over, 2) + " cm³.</span> The flask is already past the end-point, so the titre would be too high. Tap <b>Refill and reset</b> and add drops near 19.5 cm³.");
      toast("<b>Overshot</b><span class=\"mono\">Titre too high by " + fx(over, 2) + " cm³</span>", true);
    }
    emit(detail);
  }

  /* ======================= narrator hooks ======================= */
  var MODE_OF = { rack: "indicator", tubeAcid: "indicator", tubeAlkali: "indicator", tubeWater: "indicator", dropper: "indicator" };
  function rect(part) {
    var cr = canvas.getBoundingClientRect();
    var whole = { left: cr.left, top: cr.top, width: cr.width, height: cr.height };
    var need = MODE_OF[part] ? "indicator" : "bench";
    var inMode = (state.mode === "indicator") === (need === "indicator");
    if (!stage || !part || !P[part] || !inMode) return whole;
    var rr = stage.rectOf(P[part], 8);
    if (!rr) return whole;
    var l = Math.max(cr.left, rr.left), t = Math.max(cr.top, rr.top), r2 = Math.min(cr.right, rr.left + rr.width), b = Math.min(cr.bottom, rr.top + rr.height);
    if (r2 - l < 44) { var cx = (l + r2) / 2; l = cx - 22; r2 = cx + 22; }
    if (b - t < 44) { var cy = (t + b) / 2; t = cy - 22; b = cy + 22; }
    return { left: l, top: t, width: r2 - l, height: b - t };
  }
  function highlight(part) {
    if (!part) { glow(null); return; }
    if (CTRL_FOR[part]) { if (state.mode !== part) setMode(part, false); glow(null); return; }
    var m = MODE_OF[part] || (state.mode === "indicator" ? "titrate" : state.mode);
    if (m !== state.mode) setMode(m, false);
    if (stage && P[part]) glow(part); else glow(null);
  }

  window.StudyLab = {
    rect: rect,
    highlight: highlight,
    setMode: function (m) { setMode(m, false); },
    setIndicator: function (id) { setIndicator(id, false); },
    dropIndicator: function () { dropIndicator(false); },
    add: function (dv) { add(parseFloat(dv) || 1, false); },
    drip: function () { drip(false); },
    runTo: function (r) { runTo(parseFloat(r) || 0, true); },
    resetBench: function () { resetBench(false); },
    model: { phStrong: HT.phStrong, phWeak: HT.phWeak, endpointV: endpointV, colourAt: HT.colourAt, reading05: reading05 },
    state: function () { return { mode: state.mode, ind: state.ind, V: state.Vvis, reading: reading05(state.Vvis), ph: HT.phStrong(state.Vvis), colour: state.mode === "indicator" ? null : flaskColour().name, tubesAdded: state.tubes.added, frames: frames, phase: "run" }; },
    reset: function () { clearTubes(false); setIndicator("mo", false); resetBench(false); setMode("indicator", false); },
    openTapFor: function () {}
  };

  /* ---------- start ---------- */
  if (gl) {
    try { build3D(); } catch (err) { gl = false; stage = null; if (window.console) console.warn("StudyLab: 3D disabled", err); }
  }
  if (!gl) {
    if (ui.fallback) ui.fallback.hidden = false;
    canvas.style.visibility = "hidden";
    var last = 0;
    (function loop(ts) { var dt = Math.min(0.05, (ts - (last || ts)) / 1000); last = ts; tick(dt, ts / 1000); requestAnimationFrame(loop); })(0);
  }
  markInd();
  state.tubes = { added: false, t: 0, done: false };
  setMode("indicator", false);
})();
