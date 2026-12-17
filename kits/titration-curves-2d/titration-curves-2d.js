/* ==========================================================
   StudyPipe kit · titration-curves-2d · window.TitrationCurves2D
   Planar scenes for the Acid-Base Titration unit, drawn with Paper.js (rule 5b: graphs, scales and
   mathematics are 2D). Classic script, offline, needs window.paper (paper-core.min.js). No modules,
   no CDN, no fetch(). Colours and the label font come from the theme's CSS custom properties, read at
   draw time (fallbacks only when a token is missing). Indicator colours are content, not theme colours.

   Scenes (opts.scene / setScene / setState({ scene })):
     ranges     indicator colour bars over a pH 0-14 axis, draggable pH marker; rows say each colour
     curve      pH against volume of acid added to 25.0 cm3 of 0.0800 mol dm-3 NaOH: strong acid (HCl) and
                weak acid (ethanoic, Ka 1.8e-5) curves from closed-form charge balance, equivalence at
                20.00 cm3 marked, indicator bands as strips; optional indicator chips (tap or drag one
                onto the plot) with the colour-change window on the volume axis and a computed verdict;
                optional zoom into the steep part; live dot from the 3D lab (setLive)
     converter  mode "conc": rho (g dm-3) = C (mol dm-3) x M with two linked bars and the mass in 250 cm3;
                mode "volume" (scene "units"): cm3 <-> dm3 on two number lines (divide / multiply by 1000)
     meniscus   magnified burette scale (12.20-12.70 cm3) with a draggable eye: eye above reads low, eye
                below reads high (parallax), reading to 0.05 cm3, true reading 12.45 cm3
     purity     stacked bar of pure NaOH against the whole sample (default 1.80 g of 2.00 g = 90.0 %);
                optionally computed from a titre (22.50 cm3 of 0.200 mol dm-3 HCl)

   Hub contract (welcome-explorer.js):  create({ canvas, scene }) -> setScene, setState({ u, M }),
   setLive({ V, pH }), reading() -> { rows, marker }, resize, highlight, rect, destroy.
   Models live in TitrationCurves2D.model; every number on screen comes from them.
   ========================================================== */
(function (global) {
  "use strict";

  var VERSION = 1;

  /* ------------------------------------------------------------------ model */
  var STORY = { V_FLASK: 25.0, C_ALKALI: 0.0800, C_ACID: 0.100, V_EQ: 20.00, N_EQ: 0.00200, M_NAOH: 40, KA_ETHANOIC: 1.8e-5, KW: 1e-14 };
  var WATER = 0xcfe6f1;
  var IND = {
    litmus: { id: "litmus", label: "Litmus", short: "LIT", range: [5.0, 8.0], note: "gradual change, hard to judge" },
    mo: { id: "mo", label: "Methyl orange", short: "MO", range: [3.1, 4.4] },
    mr: { id: "mr", label: "Methyl red", short: "MR", range: [4.4, 6.2] },
    pp: { id: "pp", label: "Phenolphthalein", short: "PP", range: [8.3, 10.0] }
  };
  var MOLAR = { NaOH: 40, HCl: 36.5, Na2CO3: 106, H2SO4: 98, CH3COOH: 60 };
  var MEN = { lo: 12.20, hi: 12.70, truth: 12.45, step: 0.05 };

  function hex2rgb(h) { return [(h >> 16) & 255, (h >> 8) & 255, h & 255]; }
  function mix(a, b, t) {
    var A = hex2rgb(a), B = hex2rgb(b);
    return (Math.round(A[0] + (B[0] - A[0]) * t) << 16) | (Math.round(A[1] + (B[1] - A[1]) * t) << 8) | Math.round(A[2] + (B[2] - A[2]) * t);
  }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function fx(v, d) { return (Math.round(v * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d); }

  /* same transition tables as the bench kit and the hub: litmus 5.0-8.0 red to blue; methyl orange 3.1-4.4
     red/orange/yellow; methyl red 4.4-6.2 red/yellow; phenolphthalein 8.3-10.0 colourless to pink */
  function colourAt(id, pH) {
    var hex, a = 0.9, name;
    if (id === "mo") {
      if (pH <= 3.1) { hex = 0xd8222a; name = "red"; }
      else if (pH < 3.75) { hex = mix(0xd8222a, 0xf2891f, (pH - 3.1) / 0.65); name = "red-orange"; }
      else if (pH < 4.4) { hex = mix(0xf2891f, 0xf4cf1f, (pH - 3.75) / 0.65); name = "orange"; }
      else { hex = 0xf4cf1f; name = "yellow"; }
    } else if (id === "mr") {
      if (pH <= 4.4) { hex = 0xd01f2a; name = "red"; }
      else if (pH < 5.3) { hex = mix(0xd01f2a, 0xee8a24, (pH - 4.4) / 0.9); name = "red-orange"; }
      else if (pH < 6.2) { hex = mix(0xee8a24, 0xf5d12a, (pH - 5.3) / 0.9); name = "orange"; }
      else { hex = 0xf5d12a; name = "yellow"; }
    } else if (id === "litmus") {
      if (pH <= 5.0) { hex = 0xc0302f; name = "red"; }
      else if (pH < 6.5) { hex = mix(0xc0302f, 0x7a4aa5, (pH - 5.0) / 1.5); name = "red-purple"; }
      else if (pH < 8.0) { hex = mix(0x7a4aa5, 0x2f55c8, (pH - 6.5) / 1.5); name = "purple"; }
      else { hex = 0x2f55c8; name = "blue"; }
    } else if (id === "pp") {
      var f = clamp((pH - 8.3) / 1.7, 0, 1);
      hex = mix(WATER, 0xe2358d, f); a = 0.5 + 0.4 * f;
      name = pH <= 8.3 ? "colourless" : pH < 9.2 ? "faint pink" : "pink";
    } else { hex = WATER; a = 0.5; name = "colourless"; }
    return { hex: hex, a: a, name: name };
  }
  function kind(pH) { return pH < 6.5 ? "acid" : pH <= 7.5 ? "neutral" : "alkali"; }

  /* Charge balance  [H+] + [Na+] = [OH-] + [A-]  solved by bisection on pH (closed form model).
     p = { Vf, Cb (alkali), Ca (acid), Ka, Kw }; weak = true uses [A-] = Ca' Ka / (Ka + [H+]). */
  function params(p) {
    p = p || {};
    return { Vf: p.Vf != null ? p.Vf : STORY.V_FLASK, Cb: p.Cb != null ? p.Cb : STORY.C_ALKALI, Ca: p.Ca != null ? p.Ca : STORY.C_ACID, Ka: p.Ka != null ? p.Ka : STORY.KA_ETHANOIC, Kw: STORY.KW };
  }
  function pHAt(V, weak, p) {
    p = params(p);
    V = Math.max(0, V);
    var Vt = p.Vf + V, Na = p.Vf * p.Cb / Vt, CA = p.Ca * V / Vt;
    var lo = 0, hi = 14;
    for (var i = 0; i < 60; i++) {
      var mid = (lo + hi) / 2, H = Math.pow(10, -mid), OH = p.Kw / H;
      var A = weak ? CA * p.Ka / (p.Ka + H) : CA;
      if (H + Na - OH - A > 0) lo = mid; else hi = mid;
    }
    return (lo + hi) / 2;
  }
  function veq(p) { p = params(p); return p.Vf * p.Cb / p.Ca; }
  /* volume of acid at which the curve passes a given pH (pH falls as acid is added) */
  function volumeAtPH(pH, weak, p) {
    var lo = 0, hi = 400;
    if (pHAt(hi, weak, p) > pH) return hi;
    if (pHAt(0, weak, p) < pH) return 0;
    for (var i = 0; i < 60; i++) { var mid = (lo + hi) / 2; if (pHAt(mid, weak, p) > pH) lo = mid; else hi = mid; }
    return (lo + hi) / 2;
  }
  /* Does an indicator suit this pair? Its whole colour change must happen within 0.50 cm3 of the equivalence volume. */
  function suits(id, weak, p) {
    var r = IND[id].range, ve = veq(p), v1 = volumeAtPH(r[1], weak, p), v2 = volumeAtPH(r[0], weak, p);
    var ok = v1 >= ve - 0.5 && v2 <= ve + 0.5, why = ok ? "whole change inside the steep part" : "change spread over " + fx(v2 - v1, 2) + " cm³";
    /* litmus changes gradually through purple over 3 pH units, so it is never used for titration (teaching rule, 02-lesson.md) */
    if (id === "litmus") { ok = false; why = "gradual change through purple, hard to judge"; }
    return { ok: ok, from: v1, to: v2, spread: v2 - v1, id: id, weak: !!weak, why: why };
  }
  function purity(o) {
    o = o || {};
    var sample = o.sample != null ? o.sample : 2.00, M = o.M || MOLAR.NaOH, found = o.found, pct = o.pct, n = null, chain = null;
    if (o.titre != null) {
      var Ca = o.Cacid != null ? o.Cacid : 0.200, ratio = o.ratio || 1, al = o.aliquot || 25.0, fl = o.flask || 250;
      var nA = o.titre * Ca / 1000, nB = nA / ratio, nAll = nB * fl / al;
      found = nAll * M; n = { nAcid: nA, nBase: nB, nAll: nAll }; chain = { Ca: Ca, titre: o.titre, scale: fl / al };
    }
    if (found == null) found = sample * (pct != null ? pct : 90) / 100;
    found = clamp(found, 0, sample);
    return { sample: sample, found: found, rest: sample - found, pct: 100 * found / sample, M: M, n: n, chain: chain };
  }
  function converter(C, M) { var rho = C * M; return { C: C, M: M, rho: rho, in250: rho * 0.25, n250: C * 0.25 }; }
  function units(Vcm3) { return { cm3: Vcm3, dm3: Vcm3 / 1000 }; }

  var model = {
    STORY: STORY, IND: IND, MOLAR: MOLAR, MEN: MEN,
    colourAt: colourAt, kind: kind, mix: mix,
    phStrong: function (V, p) { return pHAt(V, false, p); },
    phWeak: function (V, p) { return pHAt(V, true, p); },
    pH: pHAt, equivalence: veq, volumeAtPH: volumeAtPH, suits: suits,
    purity: purity, converter: converter, units: units
  };

  /* ------------------------------------------------------------------ constants for the kit */
  var SCENES = ["ranges", "curve", "converter", "meniscus", "purity"];
  var ALIAS = { units: "converter" };
  var DEFAULT_H = { ranges: 252, curve: 300, converter: 232, meniscus: 292, purity: 214 };
  var DEFAULTS = {
    ranges: { pH: 7.0 },
    curve: { V: 20.0, pair: "both", bands: ["mo", "mr", "pp"], indicator: null, chips: false, zoom: false },
    converter: { mode: "conc", C: 0.4, M: 40, Vcm3: 250 },
    meniscus: { e: 0 },
    purity: { sample: 2.00, pct: 90 }
  };
  var PARTS = {
    ranges: ["bar-litmus", "bar-mo", "bar-mr", "bar-pp", "axis", "marker"],
    curve: ["axes", "curve-strong", "curve-weak", "equivalence", "band-mo", "band-mr", "band-pp", "band-litmus", "legend", "dot", "chips", "window", "flask", "verdict", "lab"],
    converter: ["bar-C", "bar-rho", "arrow", "line-cm3", "line-dm3", "value"],
    meniscus: ["scale", "tube", "meniscus", "level", "eye", "sightline", "reading"],
    purity: ["bar", "pure", "rest", "formula", "scale", "handle"]
  };
  var FALLBACK = { fg: "#e9e6df", soft: "#c4c0b6", muted: "#8f8b82", line: "#3a3a40", lineStrong: "#5a5a63", bg: "#121216", panel: "#1d1d23", amber: "#e8a838", teal: "#3fb7a8", sky: "#5aa9e6", pink: "#f08aa6", bad: "#e5484d", ok: "#46b36b" };
  var TOKEN = { fg: "--fg", soft: "--fg-soft", muted: "--muted", line: "--line", lineStrong: "--line-strong", bg: "--ink-950", panel: "--ink-800", amber: "--amber", teal: "--teal", sky: "--sky", pink: "--pink-soft", bad: "--crimson", ok: "--ok" };
  var PAPER_TOKEN = { fg: "--paper-ink", soft: "--paper-text", muted: "--paper-muted", line: "--paper-line", lineStrong: "--paper-faint", bg: "--paper-card", panel: "--paper-2", amber: "--warn", teal: "--ok-deep", sky: "--info", pink: "--crimson", bad: "--crimson", ok: "--ok-deep" };

  /* ------------------------------------------------------------------ create */
  function create(opts) {
    opts = opts || {};
    if (!global.paper) throw new Error("TitrationCurves2D needs window.paper (load paper-core.min.js first)");
    var canvas = opts.canvas;
    if (typeof canvas === "string") canvas = document.querySelector(canvas);
    if (canvas && canvas.tagName !== "CANVAS") { var host = canvas; canvas = document.createElement("canvas"); canvas.style.cssText = "display:block;width:100%;height:100%"; host.appendChild(canvas); }
    if (!canvas) throw new Error("TitrationCurves2D.create needs { canvas }");

    var ps = new global.paper.PaperScope();
    ps.setup(canvas);
    var base = new ps.Layer(), live = new ps.Layer(), over = new ps.Layer();
    var C = {}, FONT = "monospace", W = 320, H = 260, geo = {}, baseDirty = true, dead = false, hl = null, hlRaf = 0, hlT = 0;
    var bparts = {}, lparts = {}, hits = [], drag = null, S = null, surface = opts.surface === "paper" ? "paper" : "ink";
    var userH = opts.height || 0;

    /* ---------- state ---------- */
    function sceneName(n) { n = ALIAS[n] ? ALIAS[n] : n; return SCENES.indexOf(n) >= 0 ? n : "ranges"; }
    function freshState(name, wanted) {
      var s = { scene: name };
      var d = DEFAULTS[name];
      for (var k in d) s[k] = Array.isArray(d[k]) ? d[k].slice() : d[k];
      if (wanted === "units") s.mode = "volume";
      if (name === "purity") s.pct = 90;
      return s;
    }
    var firstName = opts.scene || (SCENES.indexOf(opts.mode) >= 0 || ALIAS[opts.mode] ? opts.mode : "ranges");
    S = freshState(sceneName(firstName), firstName);
    applyPatch(opts, true);

    function applyPatch(p, silent) {
      if (!p) return;
      var sc = S.scene, v;
      if (p.pH != null && sc === "ranges") S.pH = clamp(+p.pH, 0, 14);
      if (p.u != null) {
        v = clamp(+p.u, 0, 1);
        if (sc === "ranges") S.pH = Math.round(v * 14 * 10) / 10;
        else if (sc === "curve") { var w = curveWin(); S.V = Math.round((w[0] + v * (w[1] - w[0])) * 100) / 100; }
        else if (sc === "converter") {
          if (S.mode === "volume") S.Vcm3 = Math.round(v * 1000);
          else S.C = Math.round(v * 1.0 * 200) / 200;
        } else if (sc === "meniscus") S.e = Math.round((v - 0.5) * 2 * 100) / 100;
        else if (sc === "purity") { S.pct = Math.round(v * 100 * 10) / 10; S.titre = null; }
      }
      if (p.M != null && sc === "converter") S.M = +p.M || 40;
      if (p.C != null && sc === "converter") S.C = clamp(+p.C, 0, 1);
      if (p.mode != null && sc === "converter") S.mode = p.mode === "volume" ? "volume" : "conc";
      if (p.Vcm3 != null && sc === "converter") S.Vcm3 = clamp(+p.Vcm3, 0, 1000);
      if (p.V != null && sc === "curve") S.V = clamp(+p.V, 0, 400);
      if (p.pair != null && sc === "curve") S.pair = p.pair === "strong" || p.pair === "weak" ? p.pair : "both";
      if (p.bands != null && sc === "curve") S.bands = p.bands.slice();
      if (p.indicator !== undefined && sc === "curve") S.indicator = p.indicator && IND[p.indicator] ? p.indicator : null;
      if (p.chips != null && sc === "curve") S.chips = !!p.chips;
      if (p.zoom != null && sc === "curve") S.zoom = !!p.zoom;
      if (p.e != null && sc === "meniscus") S.e = clamp(+p.e, -1, 1);
      if (sc === "purity") {
        if (p.sample != null) S.sample = +p.sample || 2;
        if (p.pct != null) { S.pct = clamp(+p.pct, 0, 100); S.titre = null; }
        if (p.found != null) { S.pct = clamp(100 * (+p.found) / S.sample, 0, 100); S.titre = null; }
        ["titre", "Cacid", "ratio", "aliquot", "flask", "M"].forEach(function (k) { if (p[k] !== undefined) S[k] = p[k]; });
        if (S.titre != null) S.pct = purity(S).pct;
      }
      if (p.height != null) userH = +p.height || 0;
      baseDirty = true;
      if (!silent) { /* caller renders */ }
    }

    /* ---------- theme ---------- */
    function readTheme() {
      var cs = getComputedStyle(document.documentElement), map = surface === "paper" ? PAPER_TOKEN : TOKEN;
      C = {};
      for (var r in map) { var v = cs.getPropertyValue(map[r]).trim(); C[r] = v || FALLBACK[r]; }
      FONT = (cs.getPropertyValue("--font-mono").trim().split(",")[0] || "").replace(/["']/g, "").trim() || "monospace";
    }
    function col(role, alpha) { var c = new ps.Color(C[role] || C.fg); if (alpha != null) c.alpha = alpha; return c; }
    function icol(hex, alpha) { var r = hex2rgb(hex); return new ps.Color(r[0] / 255, r[1] / 255, r[2] / 255, alpha != null ? alpha : 1); }
    function pt(x, y) { return new ps.Point(x, y); }

    /* ---------- drawing helpers (draw into the active layer) ---------- */
    function txt(x, y, str, role, size, just, weight, alpha) {
      return new ps.PointText({ point: [x, y], content: str, fillColor: col(role, alpha), fontFamily: FONT, fontSize: size || 10.5, fontWeight: weight || "normal", justification: just || "left" });
    }
    function ln(a, b, role, w, dash, alpha) {
      var l = new ps.Path.Line({ from: a, to: b, strokeColor: col(role, alpha), strokeWidth: w || 1, strokeCap: "round" });
      if (dash) l.dashArray = dash;
      return l;
    }
    function rect(x, y, w, h, o) {
      o = o || {};
      return new ps.Path.Rectangle({ point: [x, y], size: [Math.max(0.01, w), Math.max(0.01, h)], radius: o.r || 0, fillColor: o.fill || null, strokeColor: o.stroke || null, strokeWidth: o.sw || 1 });
    }
    function pill(x, y, str, role, size, just) {
      var t = txt(x, y, str, role, size || 10.5, just, "bold");
      var r = new ps.Path.Rectangle({ rectangle: t.bounds.expand(6, 3), radius: 5, fillColor: col("bg", 0.82), strokeColor: col(role, 0.6), strokeWidth: 1 });
      r.insertBelow(t);
      return new ps.Group([r, t]);
    }
    function reg(map, id, item) { if (item) map[id] = item; return item; }
    function yAxisLabel(x, cy, str) {
      var t = txt(0, 0, str, "soft", 11, "center");
      t.rotate(-90, t.point); t.position = pt(x, cy);
      return t;
    }

    /* ---------- layout ---------- */
    function measure() {
      var par = canvas.parentElement, w = (par && par.clientWidth) || canvas.clientWidth || 320;
      var h = userH || (par && par.clientHeight >= 170 ? par.clientHeight : 0) || DEFAULT_H[S.scene];
      return { w: Math.max(240, Math.round(w)), h: Math.max(170, Math.round(h)) };
    }
    function layout() {
      var m = measure();
      W = m.w; H = m.h;
      ps.view.viewSize = new ps.Size(W, H);
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      canvas.style.touchAction = opts.drag === false ? "auto" : (S.scene === "meniscus" ? "none" : "pan-y");
      baseDirty = true;
    }

    /* =============================== curve helpers =============================== */
    function curveWin() { return S && S.scene === "curve" && S.zoom ? [19.5, 20.5] : [0, 40]; }

    /* ------------------------------ scene: ranges ------------------------------ */
    var RANGE_IDS = ["litmus", "mo", "mr", "pp"];
    function drawRanges() {
      var x0 = 14, x1 = W - 14, top = 8, rowH = Math.max(40, (H - 56) / 4), bh = Math.min(26, rowH - 24);
      var X = function (p) { return x0 + p / 14 * (x1 - x0); };
      RANGE_IDS.forEach(function (id, i) {
        var y = top + i * rowH, r = IND[id].range;
        txt(x0, y + 11, IND[id].label + "  " + fx(r[0], 1) + " to " + fx(r[1], 1), "soft", 10.5, "left");
        var N = 56, dx = (x1 - x0) / N, g = new ps.Group();
        g.addChild(rect(x0, y + 16, x1 - x0, bh, { fill: icol(WATER, 0.35) }));
        for (var k = 0; k < N; k++) {
          var c = colourAt(id, (k + 0.5) / N * 14);
          g.addChild(rect(x0 + k * dx - 0.3, y + 16, dx + 0.6, bh, { fill: icol(c.hex, c.a > 0.95 ? 1 : c.a) }));
        }
        g.addChild(rect(x0, y + 16, x1 - x0, bh, { stroke: col("lineStrong") }));
        reg(bparts, "bar-" + id, g);
      });
      var yb = top + 4 * rowH + 2;
      ln(pt(X(7), top + 12), pt(X(7), yb - 4), "muted", 1, [2, 4], 0.7);
      var axis = new ps.Group();
      for (var p = 0; p <= 14; p += 2) { axis.addChild(ln(pt(X(p), yb - 4), pt(X(p), yb + 2), "muted", 1)); axis.addChild(txt(X(p), yb + 14, String(p), "muted", 10.5, "center")); }
      axis.addChild(txt((x0 + x1) / 2, yb + 28, "pH", "soft", 11, "center"));
      reg(bparts, "axis", axis);
      geo = { X: X, top: top, yb: yb, x0: x0, x1: x1 };
    }
    function liveRanges() {
      var p = S.pH, x = geo.X(p), g = new ps.Group();
      g.addChild(ln(pt(x, geo.top + 6), pt(x, geo.yb - 4), "amber", 2.2));
      g.addChild(new ps.Path.Circle({ center: [x, geo.top + 6], radius: 7, fillColor: col("amber"), strokeColor: col("bg"), strokeWidth: 2 }));
      reg(lparts, "marker", g);
      hits.push({ id: "drag", x: geo.x0 - 10, y: 0, w: geo.x1 - geo.x0 + 20, h: H });
      return pt(x, geo.top + 6);
    }
    function readRanges() {
      var p = S.pH, rows = [["pH", fx(p, 1) + " " + kind(p)]];
      ["litmus", "mo", "mr", "pp"].forEach(function (id) { rows.push([IND[id].label, colourAt(id, p).name]); });
      return { rows: rows.slice(0, 5), values: { pH: p, kind: kind(p), colours: { litmus: colourAt("litmus", p).name, mo: colourAt("mo", p).name, mr: colourAt("mr", p).name, pp: colourAt("pp", p).name } } };
    }

    /* ------------------------------ scene: curve ------------------------------ */
    var CHIPS = [["litmus", "LIT"], ["mo", "MO"], ["mr", "MR"], ["pp", "PP"]];
    function drawCurve() {
      var chipsH = S.chips ? 40 : 0;
      var x0 = 44, x1 = W - 12, y0 = H - 38, y1 = 14 + chipsH, win = curveWin(), wspan = win[1] - win[0];
      var X = function (v) { return x0 + (v - win[0]) / wspan * (x1 - x0); };
      var Y = function (p) { return y0 - clamp(p, 0, 14) / 14 * (y0 - y1); };
      var axes = new ps.Group();
      for (var p = 0; p <= 14; p += 2) { axes.addChild(ln(pt(x0, Y(p)), pt(x1, Y(p)), "line", 1)); axes.addChild(txt(x0 - 6, Y(p) + 3.5, String(p), "muted", 10, "right")); }
      var vt = S.zoom ? [19.5, 19.75, 20, 20.25, 20.5] : [0, 10, 20, 30, 40];
      vt.forEach(function (v) { axes.addChild(ln(pt(X(v), y1), pt(X(v), y0), "line", 1)); axes.addChild(txt(X(v), y0 + 15, S.zoom ? fx(v, 2) : String(v), "muted", 10, "center")); });
      axes.addChild(ln(pt(x0, y0), pt(x1, y0), "lineStrong", 1.4)); axes.addChild(ln(pt(x0, y1), pt(x0, y0), "lineStrong", 1.4));
      axes.addChild(txt((x0 + x1) / 2, H - 6, "volume of acid added / cm³", "soft", 11, "center"));
      axes.addChild(yAxisLabel(11, (y0 + y1) / 2, "pH"));
      reg(bparts, "axes", axes);

      // indicator bands as shaded strips
      var sel = S.indicator;
      S.bands.forEach(function (id) {
        var r = IND[id].range, c = colourAt(id, id === "pp" ? 9.8 : id === "litmus" ? 6.8 : (r[0] + r[1]) / 2 - (id === "mo" ? 0.5 : 0));
        var on = !sel || sel === id, g = new ps.Group();
        g.addChild(rect(x0, Y(r[1]), x1 - x0, Y(r[0]) - Y(r[1]), { fill: icol(c.hex, sel === id ? 0.34 : (sel ? 0.07 : 0.2)) }));
        if (sel === id) g.addChild(rect(x0, Y(r[1]), x1 - x0, Y(r[0]) - Y(r[1]), { stroke: icol(c.hex, 0.9), sw: 1.2 }));
        g.addChild(txt(x1 - 4, Y(r[1]) + 11, IND[id].short, "fg", 10, "right", sel === id ? "bold" : "normal", on ? 0.95 : 0.4));
        reg(bparts, "band-" + id, g);
      });

      // equivalence
      var ve = veq(), eq = new ps.Group();
      if (ve >= win[0] && ve <= win[1]) {
        eq.addChild(ln(pt(X(ve), y1), pt(X(ve), y0), "sky", 1.2, [4, 4]));
        var eqx = X(ve), left = eqx > x0 + (x1 - x0) * 0.62;
        eq.addChild(txt(left ? eqx - 4 : eqx + 4, y1 + 10, "equivalence " + fx(ve, 2) + " cm³", "sky", 10, left ? "right" : "left"));
        var w1 = S.pair !== "weak", w2 = S.pair !== "strong";
        if (w1) eq.addChild(new ps.Path.Circle({ center: [eqx, Y(pHAt(ve, false))], radius: 3.4, fillColor: col("sky"), strokeColor: col("bg"), strokeWidth: 1.4 }));
        if (w2) eq.addChild(new ps.Path.Circle({ center: [eqx, Y(pHAt(ve, true))], radius: 3.4, fillColor: col("sky"), strokeColor: col("bg"), strokeWidth: 1.4 }));
      }
      reg(bparts, "equivalence", eq);

      // curves: uniform samples plus a dense run around equivalence
      function curvePath(weak, role, w, dash) {
        var vs = [], i, N = 170;
        for (i = 0; i <= N; i++) vs.push(win[0] + wspan * i / N);
        if (!S.zoom) for (i = -30; i <= 30; i++) { var vv = ve + i / 30 * 0.6; if (vv >= win[0] && vv <= win[1]) vs.push(vv); }
        vs.sort(function (a, b) { return a - b; });
        var path = new ps.Path({ strokeColor: col(role), strokeWidth: w, strokeCap: "round", strokeJoin: "round" });
        vs.forEach(function (v) { path.add(pt(X(v), Y(pHAt(v, weak)))); });
        if (dash) path.dashArray = dash;
        return path;
      }
      if (S.pair !== "weak") reg(bparts, "curve-strong", curvePath(false, "amber", 3));
      if (S.pair !== "strong") reg(bparts, "curve-weak", curvePath(true, "teal", 2.6, [7, 4]));

      // legend (lower left, where neither curve runs), with a backing pill
      var lg = new ps.Group(), ly = y0 - 52, items = [];
      if (S.pair !== "weak") items.push(["amber", "HCl (strong)", null]);
      if (S.pair !== "strong") items.push(["teal", "ethanoic (weak)", [5, 3]]);
      var lw = 112, lh = items.length * 15 + 8;
      lg.addChild(rect(x0 + 6, ly - 4, lw, lh, { r: 5, fill: col("bg", 0.8) }));
      items.forEach(function (it, i) { lg.addChild(ln(pt(x0 + 12, ly + 6 + i * 15), pt(x0 + 26, ly + 6 + i * 15), it[0], 3, it[2])); lg.addChild(txt(x0 + 31, ly + 9.5 + i * 15, it[1], "soft", 10, "left")); });
      reg(bparts, "legend", lg);
      geo = { X: X, Y: Y, x0: x0, x1: x1, y0: y0, y1: y1, win: win, ly: ly, lh: lh };
    }
    function liveCurve() {
      var V = S.V, win = geo.win, X = geo.X, Y = geo.Y, sel = S.indicator;
      var showS = S.pair !== "weak", showW = S.pair !== "strong";
      var ps1 = pHAt(V, false), pw = pHAt(V, true), inWin = V >= win[0] && V <= win[1], mk = null;
      var g = new ps.Group();
      if (inWin) {
        var primary = showS ? ps1 : pw;
        g.addChild(ln(pt(X(V), Y(primary)), pt(X(V), geo.y0), "amber", 1, [3, 4], 0.7));
        if (showW) g.addChild(new ps.Path.Circle({ center: [X(V), Y(pw)], radius: 5, fillColor: col("teal"), strokeColor: col("bg"), strokeWidth: 2 }));
        if (showS) g.addChild(new ps.Path.Circle({ center: [X(V), Y(ps1)], radius: 7, fillColor: col("amber"), strokeColor: col("bg"), strokeWidth: 2 }));
        mk = pt(X(V), Y(primary));
      }
      reg(lparts, "dot", g);
      if (liveDot && liveDot.V > 0.001 && liveDot.V >= win[0] && liveDot.V <= win[1]) {
        var lg = new ps.Group();
        lg.addChild(new ps.Path.Circle({ center: [X(liveDot.V), Y(liveDot.pH)], radius: 8.5, strokeColor: col("pink"), strokeWidth: 2.4 }));
        lg.addChild(txt(X(liveDot.V), Y(liveDot.pH) - 12, "lab", "pink", 10, "center"));
        reg(lparts, "lab", lg);
      }
      // selected indicator: colour-change window on the volume axis, flask swatch, verdict
      if (sel) {
        var wg = new ps.Group(), res = [];
        [[false, "amber", S.pair !== "weak"], [true, "teal", S.pair !== "strong"]].forEach(function (c, i) {
          if (!c[2]) return;
          var s = suits(sel, c[0]); res.push(s);
          var xa = clamp(X(s.from), geo.x0, geo.x1), xb = clamp(X(s.to), geo.x0, geo.x1), yy = geo.y0 - 5 - i * 9;
          var mid = colourAt(sel, sel === "pp" ? 9.8 : (IND[sel].range[0] + IND[sel].range[1]) / 2);
          wg.addChild(rect(xa, yy - 3.5, Math.max(4, xb - xa), 7, { r: 2, fill: icol(mid.hex, 0.95), stroke: col(c[1]), sw: 1.4 }));
        });
        reg(lparts, "window", wg);
        var c0 = colourAt(sel, showS ? ps1 : pw), fg = new ps.Group();
        fg.addChild(new ps.Path.Circle({ center: [geo.x1 - 16, geo.y1 + 34], radius: 11, fillColor: icol(c0.hex, c0.a), strokeColor: col("lineStrong"), strokeWidth: 1.4 }));
        reg(lparts, "flask", fg);
        var vg = new ps.Group(), vy = geo.ly - 22, k = 0;
        [[false, "HCl"], [true, "ethanoic"]].forEach(function (c) {
          if ((c[0] && S.pair === "strong") || (!c[0] && S.pair === "weak")) return;
          var s = suits(sel, c[0]);
          vg.addChild(pill(geo.x0 + 12, vy - k * 22, IND[sel].short + (s.ok ? " suits " : " not ") + c[1], s.ok ? "ok" : "bad", 10, "left")); k++;
        });
        reg(lparts, "verdict", vg);
      }
      // chips
      if (S.chips) {
        var cg = new ps.Group(), n = CHIPS.length + 1, gap = 6, cw = (W - 24 - gap * (n - 1)) / n, cy = 6, ch = 34;
        CHIPS.concat([["zoom", "zoom"]]).forEach(function (c, i) {
          var x = 12 + i * (cw + gap), on = c[0] === "zoom" ? S.zoom : S.indicator === c[0];
          cg.addChild(rect(x, cy, cw, ch, { r: 8, fill: on ? col("amber") : col("panel"), stroke: on ? col("amber") : col("lineStrong"), sw: 1.2 }));
          if (c[0] !== "zoom") { var cc = colourAt(c[0], c[0] === "pp" ? 9.8 : c[0] === "litmus" ? 6.8 : (IND[c[0]].range[0] + IND[c[0]].range[1]) / 2); cg.addChild(new ps.Path.Circle({ center: [x + 12, cy + ch / 2], radius: 5, fillColor: icol(cc.hex, 1), strokeColor: col(on ? "bg" : "lineStrong"), strokeWidth: 1 })); }
          cg.addChild(txt(x + (c[0] === "zoom" ? cw / 2 : 20 + (cw - 20) / 2), cy + ch / 2 + 3.7, c[1], on ? "bg" : "fg", 11, "center", "bold"));
          hits.push({ id: "chip:" + c[0], x: x, y: cy, w: cw, h: ch });
        });
        reg(lparts, "chips", cg);
      }
      hits.push({ id: "drag", x: geo.x0 - 6, y: geo.y1 - 4, w: geo.x1 - geo.x0 + 12, h: geo.y0 - geo.y1 + 22 });
      if (drag && drag.ghost) {
        var gh = new ps.Group();
        gh.addChild(rect(drag.x - 28, drag.y - 17, 56, 34, { r: 8, fill: col("amber", 0.92), stroke: col("bg"), sw: 1.4 }));
        gh.addChild(txt(drag.x, drag.y + 4, IND[drag.ghost].short, "bg", 12, "center", "bold"));
      }
      return mk || pt(X(clamp(V, win[0], win[1])), geo.y0);
    }
    function readCurve() {
      var V = S.V, p1 = pHAt(V, false), p2 = pHAt(V, true), sel = S.indicator, rows = [];
      var primary = S.pair === "weak" ? p2 : p1;
      var vals = { V: V, pH_strong: p1, pH_weak: p2, equivalence: veq(), eq_pH_strong: pHAt(veq(), false), eq_pH_weak: pHAt(veq(), true), pair: S.pair, indicator: sel, zoom: S.zoom };
      rows.push(["Acid added", fx(V, 2) + " cm³"]);
      if (!sel) {
        if (S.pair !== "weak") rows.push(["pH (HCl)", fx(p1, 1)]);
        if (S.pair !== "strong") rows.push(["pH (ethanoic)", fx(p2, 1)]);
        rows.push(["Methyl orange", colourAt("mo", primary).name]);
        rows.push(["Phenolphthalein", colourAt("pp", primary).name]);
      } else {
        if (S.pair === "both") rows.push(["pH HCl / ethanoic", fx(p1, 1) + " / " + fx(p2, 1)]);
        else rows.push(["pH", fx(primary, 1)]);
        rows.push([IND[sel].label, colourAt(sel, primary).name]);
        if (S.pair !== "weak") { var a = suits(sel, false); rows.push(["Suits HCl?", a.ok ? "yes" : "no"]); vals.suits_strong = a; }
        if (S.pair !== "strong") { var b = suits(sel, true); rows.push(["Suits ethanoic?", b.ok ? "yes" : "no"]); vals.suits_weak = b; }
      }
      vals.colour = sel ? colourAt(sel, primary).name : null;
      return { rows: rows.slice(0, 5), values: vals };
    }

    /* ------------------------------ scene: converter ------------------------------ */
    function drawConverter() {
      var x0 = 16, x1 = W - 16, bh = 26;
      if (S.mode === "volume") {
        var y1 = Math.round(H * 0.2), y2 = Math.round(H * 0.7);
        var Xa = function (v) { return x0 + v / 1000 * (x1 - x0); };
        txt(x0, y1 - 10, "volume / cm³", "soft", 11, "left");
        var l1 = new ps.Group(); l1.addChild(rect(x0, y1, x1 - x0, bh, { fill: col("bg", 0.5), stroke: col("lineStrong") }));
        [0, 250, 500, 750, 1000].forEach(function (v) { l1.addChild(ln(pt(Xa(v), y1 + bh), pt(Xa(v), y1 + bh + 5), "muted", 1)); l1.addChild(txt(clamp(Xa(v), x0 + 10, x1 - 10), y1 + bh + 16, String(v), "muted", 10, "center")); });
        reg(bparts, "line-cm3", l1);
        txt(x0, y2 - 10, "volume / dm³", "soft", 11, "left");
        var l2 = new ps.Group(); l2.addChild(rect(x0, y2, x1 - x0, bh, { fill: col("bg", 0.5), stroke: col("lineStrong") }));
        [0, 0.25, 0.5, 0.75, 1].forEach(function (v) { l2.addChild(ln(pt(Xa(v * 1000), y2 + bh), pt(Xa(v * 1000), y2 + bh + 5), "muted", 1)); l2.addChild(txt(clamp(Xa(v * 1000), x0 + 10, x1 - 10), y2 + bh + 16, fx(v, 2), "muted", 10, "center")); });
        reg(bparts, "line-dm3", l2);
        geo = { Xa: Xa, y1: y1, y2: y2, bh: bh, x0: x0, x1: x1 };
      } else {
        var c1 = Math.round(H * 0.2), c2 = Math.round(H * 0.7), MAXG = 110, wide = W >= 480;
        var X1 = function (c) { return x0 + c / 1.0 * (x1 - x0); }, X2 = function (g) { return x0 + g / MAXG * (x1 - x0); };
        txt(x0, c1 - 10, "C / mol dm⁻³" + (wide ? "  (moles in each dm³)" : ""), "soft", 11, "left");
        var b1 = new ps.Group(); b1.addChild(rect(x0, c1, x1 - x0, bh, { fill: col("bg", 0.5), stroke: col("lineStrong") }));
        [0, 0.25, 0.5, 0.75, 1.0].forEach(function (c) { b1.addChild(ln(pt(X1(c), c1 + bh), pt(X1(c), c1 + bh + 5), "muted", 1)); b1.addChild(txt(clamp(X1(c), x0 + 8, x1 - 8), c1 + bh + 16, fx(c, 2), "muted", 10, "center")); });
        reg(bparts, "bar-C", b1);
        txt(x0, c2 - 10, "ρ / g dm⁻³" + (wide ? "  (grams in each dm³)" : ""), "soft", 11, "left");
        var b2 = new ps.Group(); b2.addChild(rect(x0, c2, x1 - x0, bh, { fill: col("bg", 0.5), stroke: col("lineStrong") }));
        [0, 25, 50, 75, 100].forEach(function (g) { b2.addChild(ln(pt(X2(g), c2 + bh), pt(X2(g), c2 + bh + 5), "muted", 1)); b2.addChild(txt(Math.max(x0 + 8, X2(g)), c2 + bh + 16, String(g), "muted", 10, "center")); });
        reg(bparts, "bar-rho", b2);
        geo = { X1: X1, X2: X2, y1: c1, y2: c2, bh: bh, x0: x0, x1: x1 };
      }
    }
    function liveConverter() {
      var g = new ps.Group();
      if (S.mode === "volume") {
        var u = units(S.Vcm3), xv = geo.Xa(u.cm3);
        g.addChild(rect(geo.x0, geo.y1, Math.max(0.5, xv - geo.x0), geo.bh, { fill: col("amber", 0.85) }));
        g.addChild(rect(geo.x0, geo.y2, Math.max(0.5, xv - geo.x0), geo.bh, { fill: col("teal", 0.85) }));
        g.addChild(ln(pt(xv, geo.y1 + geo.bh), pt(xv, geo.y2), "fg", 1.4, [4, 4], 0.7));
        var mid = (geo.y1 + geo.bh + 16 + geo.y2 - 22) / 2 + 4;
        g.addChild(pill(clamp(xv + 10, geo.x0 + 30, geo.x1 - 60), mid, "÷ 1000", "fg", 11, "left"));
        g.addChild(txt(geo.x1, geo.y1 - 10, fx(u.cm3, u.cm3 % 1 ? 1 : 0) + " cm³", "amber", 11.5, "right", "bold"));
        g.addChild(txt(geo.x1, geo.y2 - 10, fx(u.dm3, 4) + " dm³", "teal", 11.5, "right", "bold"));
        reg(lparts, "arrow", g);
        hits.push({ id: "drag", x: geo.x0 - 8, y: 0, w: geo.x1 - geo.x0 + 16, h: H });
        return pt(xv, geo.y1 + geo.bh / 2);
      }
      var cv = converter(S.C, S.M), a = pt(geo.X1(cv.C), geo.y1 + geo.bh), b = pt(geo.X2(cv.rho), geo.y2);
      g.addChild(rect(geo.x0, geo.y1, Math.max(0.5, geo.X1(cv.C) - geo.x0), geo.bh, { fill: col("amber", 0.85) }));
      g.addChild(rect(geo.x0, geo.y2, Math.max(0.5, geo.X2(cv.rho) - geo.x0), geo.bh, { fill: col("teal", 0.85) }));
      g.addChild(ln(a, b, "soft", 1.4, [4, 4], 0.7));
      g.addChild(pill(clamp((a.x + b.x) / 2, geo.x0 + 50, geo.x1 - 50), (a.y + 16 + b.y - 22) / 2 + 4, "× M = " + fx(cv.M, cv.M % 1 ? 1 : 0), "fg", 11, "center"));
      g.addChild(txt(geo.x1, geo.y1 - 10, fx(cv.C, 3) + " mol dm⁻³", "amber", 11.5, "right", "bold"));
      g.addChild(txt(geo.x1, geo.y2 - 10, fx(cv.rho, cv.rho < 10 ? 2 : 1) + " g dm⁻³", "teal", 11.5, "right", "bold"));
      reg(lparts, "value", g);
      hits.push({ id: "drag", x: geo.x0 - 8, y: 0, w: geo.x1 - geo.x0 + 16, h: H });
      return pt(geo.X1(cv.C), geo.y1 + geo.bh / 2);
    }
    function readConverter() {
      if (S.mode === "volume") {
        var u = units(S.Vcm3);
        return { rows: [["Volume", fx(u.cm3, u.cm3 % 1 ? 1 : 0) + " cm³"], ["Volume", fx(u.dm3, 4) + " dm³"], ["Rule", "cm³ ÷ 1000 = dm³"], ["1 dm³", "= 1000 cm³"]], values: { mode: "volume", cm3: u.cm3, dm3: u.dm3 } };
      }
      var cv = converter(S.C, S.M);
      return { rows: [["C", fx(cv.C, 3) + " mol dm⁻³"], ["M", fx(cv.M, cv.M % 1 ? 1 : 0) + " g mol⁻¹"], ["ρ = C × M", fx(cv.rho, cv.rho < 10 ? 2 : 1) + " g dm⁻³"], ["In 250 cm³", fx(cv.in250, 2) + " g"]], values: { mode: "conc", C: cv.C, M: cv.M, rho: cv.rho, in250: cv.in250, n250: cv.n250 } };
    }

    /* ------------------------------ scene: meniscus ------------------------------ */
    function menGeo() {
      var xc = W * 0.5, half = 28, xl = xc - half, xr = xc + half, yTop = 22, yBot = H - 22, Hh = yBot - yTop, px = Hh / (MEN.hi - MEN.lo);
      var Yr = function (r) { return yTop + (r - MEN.lo) / (MEN.hi - MEN.lo) * Hh; };
      var yt = Yr(MEN.truth), eyeMax = 0.36 * H, xe = Math.max(26, xl - 92);
      return { xc: xc, half: half, xl: xl, xr: xr, yTop: yTop, yBot: yBot, Hh: Hh, px: px, Yr: Yr, yt: yt, eyeMax: eyeMax, xe: xe };
    }
    function menSight(e) {
      var m = menGeo(), ye = clamp(m.yt - e * m.eyeMax, m.yTop + 6, m.yBot - 6);
      var k = (m.xl - m.xe) / (m.xc - m.xe), yf = ye + (m.yt - ye) * k, app = MEN.lo + (yf - m.yTop) / m.px;
      var near = Math.round(app / MEN.step) * MEN.step;
      return { m: m, ye: ye, yf: yf, app: app, near: near, err: near - MEN.truth };
    }
    function drawMeniscus() {
      var m = menGeo();
      var tube = new ps.Group();
      tube.addChild(rect(m.xl, m.yt - 2, 2 * m.half, m.yBot + 10 - m.yt + 2, { fill: icol(WATER, 0.3) }));
      tube.addChild(ln(pt(m.xl, m.yTop - 10), pt(m.xl, m.yBot + 10), "lineStrong", 1.6));
      tube.addChild(ln(pt(m.xr, m.yTop - 10), pt(m.xr, m.yBot + 10), "lineStrong", 1.6));
      reg(bparts, "tube", tube);
      var men = new ps.Path({ segments: [[m.xl, m.yt - 11], [m.xc - 14, m.yt - 2], [m.xc, m.yt], [m.xc + 14, m.yt - 2], [m.xr, m.yt - 11]], strokeColor: col("sky"), strokeWidth: 2.6 });
      men.smooth(); reg(bparts, "meniscus", men);
      var sc = new ps.Group();
      for (var i = 0; i <= 10; i++) {
        var r = MEN.lo + i * 0.05, y = m.Yr(r), tenth = i % 2 === 0;
        sc.addChild(ln(pt(m.xl, y), pt(m.xl - (tenth ? 16 : 9), y), "soft", tenth ? 1.6 : 1));
        if (tenth) sc.addChild(txt(m.xl - 20, y + 3.5, fx(r, 2), "muted", 10, "right"));
      }
      sc.addChild(txt(m.xl - 20, m.yTop - 8, "cm³", "muted", 10, "right"));
      reg(bparts, "scale", sc);
      txt(m.xr + 10, m.yt + 16, "meniscus", "sky", 10, "left");
      geo = m;
    }
    function liveMeniscus() {
      var s = menSight(S.e), m = s.m, g = new ps.Group();
      var level = ln(pt(m.xe, m.yt), pt(m.xr + 6, m.yt), "amber", 1, [3, 4], 0.55); reg(lparts, "level", level);
      reg(lparts, "sightline", ln(pt(m.xe, s.ye), pt(m.xc, m.yt), "pink", 1.6, [5, 3]));
      g.addChild(new ps.Path.Circle({ center: [m.xe, s.ye], radius: 9, fillColor: col("bg"), strokeColor: col("fg"), strokeWidth: 1.8 }));
      g.addChild(new ps.Path.Circle({ center: [m.xe + 2, s.ye], radius: 3.4, fillColor: col("fg") }));
      reg(lparts, "eye", g);
      var rd = new ps.Group();
      rd.addChild(new ps.Path({ segments: [[m.xl - 3, s.yf], [m.xl - 13, s.yf - 5], [m.xl - 13, s.yf + 5]], closed: true, fillColor: col("pink") }));
      rd.addChild(txt(m.xr + 10, m.yt - 8, "true " + fx(MEN.truth, 2), "amber", 10.5, "left"));
      rd.addChild(txt(m.xr + 10, m.yt + 32, "you read " + fx(s.near, 2), "pink", 10.5, "left", "bold"));
      reg(lparts, "reading", rd);
      hits.push({ id: "drag", x: 0, y: 0, w: W, h: H });
      return pt(m.xe, s.ye);
    }
    function readMeniscus() {
      var s = menSight(S.e), eye = Math.abs(S.e) < 0.08 ? "level" : S.e > 0 ? "above" : "below";
      var err = s.err, e2 = Math.abs(err) < 0.0001 ? 0 : err;
      return { rows: [["Eye", eye], ["True reading", fx(MEN.truth, 2) + " cm³"], ["You read", fx(s.near, 2) + " cm³"], ["Error", (e2 > 0 ? "+" : "") + fx(e2, 2) + " cm³" + (eye === "level" ? " ✓" : "")]], values: { eye: eye, e: S.e, true: MEN.truth, apparent: s.app, reading: Math.round(s.near * 100) / 100, error: e2, direction: e2 < 0 ? "low" : e2 > 0 ? "high" : "none" } };
    }

    /* ------------------------------ scene: purity ------------------------------ */
    function drawPurity() {
      var x0 = 16, x1 = W - 16, y = Math.round(H * 0.26), bh = 38, pu = purity(S);
      txt(x0, y - 14, "sample " + fx(pu.sample, 2) + " g", "soft", 11, "left");
      var X = function (f) { return x0 + f * (x1 - x0); };
      var bar = new ps.Group();
      bar.addChild(rect(x0, y, x1 - x0, bh, { fill: col("bg", 0.5) }));
      reg(bparts, "bar", bar);
      // scale under the bar: grams (below) and percent (above handled in values)
      var sc = new ps.Group();
      [0, 0.25, 0.5, 0.75, 1].forEach(function (f) {
        sc.addChild(ln(pt(X(f), y + bh), pt(X(f), y + bh + 5), "muted", 1));
        sc.addChild(txt(clamp(X(f), x0 + 10, x1 - 10), y + bh + 17, fx(f * pu.sample, 2), "muted", 10, "center"));
        sc.addChild(txt(clamp(X(f), x0 + 8, x1 - 8), y + bh + 30, fx(f * 100, 0) + "%", "muted", 9.5, "center"));
      });
      reg(bparts, "scale", sc);
      geo = { x0: x0, x1: x1, y: y, bh: bh, X: X };
    }
    function livePurity() {
      var pu = purity(S), f = pu.pct / 100, xb = geo.X(f), g = new ps.Group();
      var pure = rect(geo.x0, geo.y, Math.max(0.5, xb - geo.x0), geo.bh, { fill: col("teal", 0.88) });
      reg(lparts, "pure", pure);
      var rest = new ps.Group();
      if (xb < geo.x1 - 0.5) {
        var clip = rect(xb, geo.y, geo.x1 - xb, geo.bh, {});
        var items = [clip, rect(xb, geo.y, geo.x1 - xb, geo.bh, { fill: col("muted", 0.28) })];
        for (var xx = xb - geo.bh; xx < geo.x1; xx += 9) items.push(ln(pt(xx, geo.y + geo.bh), pt(xx + geo.bh, geo.y), "muted", 1, null, 0.7));
        rest = new ps.Group({ children: items, clipped: true });
      }
      reg(lparts, "rest", rest);
      var frame = rect(geo.x0, geo.y, geo.x1 - geo.x0, geo.bh, { stroke: col("lineStrong") });
      var lab1 = xb - geo.x0 > 78 ? txt(geo.x0 + 8, geo.y + geo.bh / 2 + 4, "NaOH " + fx(pu.found, 2) + " g", "bg", 11, "left", "bold") : null;
      var lab2 = geo.x1 - xb > 78 ? txt(geo.x1 - 8, geo.y + geo.bh / 2 + 4, "other " + fx(pu.rest, 2) + " g", "fg", 11, "right") : null;
      var hd = new ps.Group();
      hd.addChild(ln(pt(xb, geo.y - 6), pt(xb, geo.y + geo.bh + 6), "amber", 2.4));
      hd.addChild(new ps.Path.Circle({ center: [xb, geo.y - 6], radius: 7, fillColor: col("amber"), strokeColor: col("bg"), strokeWidth: 2 }));
      reg(lparts, "handle", hd);
      var fy = geo.y + geo.bh + 58, fm = new ps.Group();
      fm.addChild(txt(W / 2, fy, "(" + fx(pu.found, 2) + " ÷ " + fx(pu.sample, 2) + ") × 100 = " + fx(pu.pct, 1) + " %", "fg", 13, "center", "bold"));
      if (pu.n && pu.chain) {
        fm.addChild(txt(W / 2, fy + 20, fx(pu.chain.titre, 2) + " cm³ × " + fx(pu.chain.Ca, 3) + " ÷ 1000 = " + fx(pu.n.nAcid, 5) + " mol", "soft", 10, "center"));
        fm.addChild(txt(W / 2, fy + 34, "× " + fx(pu.chain.scale, 0) + " = " + fx(pu.n.nAll, 4) + " mol → × " + fx(pu.M, 0) + " = " + fx(pu.found, 2) + " g", "soft", 10, "center"));
      }
      reg(lparts, "formula", fm);
      hits.push({ id: "drag", x: geo.x0 - 10, y: 0, w: geo.x1 - geo.x0 + 20, h: H });
      void frame; void lab1; void lab2;
      return pt(xb, geo.y - 6);
    }
    function readPurity() {
      var pu = purity(S), rows = [["Sample", fx(pu.sample, 2) + " g"], ["Pure NaOH", fx(pu.found, 2) + " g"], ["Other matter", fx(pu.rest, 2) + " g"], ["Purity", fx(pu.pct, 1) + " %"]];
      if (pu.n) rows.push(["n(NaOH) in flask", fx(pu.n.nAll, 4) + " mol"]);
      return { rows: rows.slice(0, 5), values: { sample: pu.sample, found: pu.found, rest: pu.rest, pct: pu.pct, n: pu.n } };
    }

    /* =============================== render / API =============================== */
    var liveDot = null, marker = { x: 0, y: 0 }, lastRead = null;
    var SCN = {
      ranges: { draw: drawRanges, live: liveRanges, read: readRanges },
      curve: { draw: drawCurve, live: liveCurve, read: readCurve },
      converter: { draw: drawConverter, live: liveConverter, read: readConverter },
      meniscus: { draw: drawMeniscus, live: liveMeniscus, read: readMeniscus },
      purity: { draw: drawPurity, live: livePurity, read: readPurity }
    };
    function render() {
      if (dead) return;
      ps.activate();
      readTheme();
      var sc = SCN[S.scene];
      if (baseDirty) {
        base.removeChildren(); bparts = {};
        base.activate(); sc.draw(); baseDirty = false;
      }
      live.removeChildren(); lparts = {}; hits = [];
      live.activate();
      var m = sc.live();
      marker = { x: Math.round(m.x * 10) / 10, y: Math.round(m.y * 10) / 10 };
      over.removeChildren(); over.activate();
      drawHalo();
      ps.view.update();
    }
    function partItem(part) { return lparts[part] || bparts[part] || null; }
    function drawHalo() {
      if (!hl) return;
      var it = partItem(hl);
      if (!it || !it.bounds) return;
      var pulse = 0.5 + 0.5 * Math.sin(hlT * 4.2), b = it.bounds.expand(8 + 2 * pulse);
      new ps.Path.Rectangle({ rectangle: b, radius: 8, strokeColor: col("amber", 0.55 + 0.4 * pulse), strokeWidth: 2.2, dashArray: [6, 4] });
    }
    function hlLoop() {
      if (dead || !hl) { hlRaf = 0; return; }
      hlT += 0.016;
      ps.activate(); over.removeChildren(); over.activate(); drawHalo(); ps.view.update();
      hlRaf = requestAnimationFrame(hlLoop);
    }
    function reading() {
      var r = SCN[S.scene].read();
      r.scene = S.scene; r.marker = { x: marker.x, y: marker.y };
      return r;
    }
    function emit() {
      lastRead = reading();
      if (typeof opts.onChange === "function") { try { opts.onChange(lastRead); } catch (e) { /* caller error */ } }
      try { canvas.dispatchEvent(new CustomEvent("tc2d:change", { bubbles: true, detail: lastRead })); } catch (e2) { /* old webview */ }
    }

    /* ---------- pointer input ---------- */
    function local(ev) {
      var b = canvas.getBoundingClientRect();
      return { x: (ev.clientX - b.left) * (W / (b.width || W)), y: (ev.clientY - b.top) * (H / (b.height || H)) };
    }
    function hit(p) {
      for (var i = hits.length - 1; i >= 0; i--) { var h = hits[i]; if (p.x >= h.x && p.x <= h.x + h.w && p.y >= h.y && p.y <= h.y + h.h) return h; }
      return null;
    }
    function dragTo(p) {
      var sc = S.scene;
      if (sc === "ranges") S.pH = clamp(Math.round((p.x - geo.x0) / (geo.x1 - geo.x0) * 14 * 10) / 10, 0, 14);
      else if (sc === "curve") {
        var w = geo.win, v = w[0] + (p.x - geo.x0) / (geo.x1 - geo.x0) * (w[1] - w[0]), st = S.zoom ? 100 : 20;
        S.V = clamp(Math.round(v * st) / st, w[0], w[1]);
      } else if (sc === "converter") {
        var f = clamp((p.x - geo.x0) / (geo.x1 - geo.x0), 0, 1);
        if (S.mode === "volume") S.Vcm3 = Math.round(f * 1000); else S.C = Math.round(f * 200) / 200;
      } else if (sc === "meniscus") {
        var e = clamp((geo.yt - p.y) / geo.eyeMax, -1, 1);
        S.e = Math.abs(e) < 0.07 ? 0 : Math.round(e * 100) / 100;
      } else if (sc === "purity") {
        S.pct = clamp(Math.round((p.x - geo.x0) / (geo.x1 - geo.x0) * 1000) / 10, 0, 100); S.titre = null;
      }
    }
    function onDown(ev) {
      if (opts.drag === false || dead) return;
      var p = local(ev), h = hit(p);
      if (!h) return;
      if (h.id.indexOf("chip:") === 0) {
        drag = { chip: h.id.slice(5), x: p.x, y: p.y, x0: p.x, y0: p.y, moved: false, ghost: null };
      } else {
        drag = { x: p.x, y: p.y, move: true };
        dragTo(p); render(); emit();
      }
      try { canvas.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
      if (ev.cancelable && S.scene === "meniscus") ev.preventDefault();
    }
    function onMove(ev) {
      if (!drag) return;
      var p = local(ev);
      if (drag.chip) {
        drag.x = p.x; drag.y = p.y;
        if (!drag.moved && Math.abs(p.x - drag.x0) + Math.abs(p.y - drag.y0) > 8 && drag.chip !== "zoom") { drag.moved = true; drag.ghost = drag.chip; }
        if (drag.ghost) render();
      } else { dragTo(p); render(); emit(); }
    }
    function onUp(ev) {
      if (!drag) return;
      var d = drag; drag = null;
      try { canvas.releasePointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
      if (d.chip) {
        if (d.chip === "zoom") S.zoom = !S.zoom;
        else if (d.moved) S.indicator = d.chip;                        // dropped on the plot
        else S.indicator = S.indicator === d.chip ? null : d.chip;     // tap toggles
        if (d.chip === "zoom") S.V = clamp(S.V, curveWin()[0], curveWin()[1]);
        baseDirty = true; render(); emit();
      }
    }
    function onCancel() { drag = null; render(); }
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onCancel);

    /* ---------- resize / theme ---------- */
    var ro = null;
    function onResize() { if (dead) return; var m = measure(); if (m.w !== W || m.h !== H) { layout(); render(); } }
    if (global.ResizeObserver && canvas.parentElement) { ro = new ResizeObserver(onResize); ro.observe(canvas.parentElement); }
    else global.addEventListener("resize", onResize);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { baseDirty = true; render(); });

    var api = {
      version: VERSION,
      canvas: canvas,
      scope: ps,
      scenes: SCENES.slice(),
      setScene: function (name, patch) {
        var n = sceneName(name);
        S = freshState(n, name);
        applyPatch(patch || {}, true);
        layout(); render(); emit();
        return api;
      },
      setMode: function (name, patch) { return api.setScene(name, patch); },
      setState: function (patch) {
        patch = patch || {};
        if (patch.scene) {
          var nm = patch.scene, n = sceneName(nm);
          if (n !== S.scene || nm === "units") { S = freshState(n, nm); layout(); }
        }
        applyPatch(patch, true);
        render(); emit();
        return api;
      },
      setLive: function (d) { liveDot = d && d.V != null ? { V: +d.V, pH: +d.pH } : null; render(); return api; },
      reading: reading,
      state: function () { var o = {}; for (var k in S) o[k] = S[k]; return o; },
      parts: function () { return PARTS[S.scene].slice(); },
      rect: function (part) {
        var b = canvas.getBoundingClientRect(), it = part ? partItem(part) : null;
        if (!it || !it.bounds || it.bounds.width + it.bounds.height === 0) return { left: b.left, top: b.top, width: b.width, height: b.height };
        var r = it.bounds.expand(8), sx = b.width / W, sy = b.height / H;
        return { left: b.left + r.x * sx, top: b.top + r.y * sy, width: r.width * sx, height: r.height * sy };
      },
      highlight: function (part) {
        hl = part || null;
        if (hl && !hlRaf) hlRaf = requestAnimationFrame(hlLoop);
        render();
        return api;
      },
      resize: function () { layout(); render(); return api; },
      refreshTheme: function () { baseDirty = true; render(); return api; },
      destroy: function () {
        dead = true; if (hlRaf) cancelAnimationFrame(hlRaf);
        if (ro) ro.disconnect(); else global.removeEventListener("resize", onResize);
        canvas.removeEventListener("pointerdown", onDown); canvas.removeEventListener("pointermove", onMove);
        canvas.removeEventListener("pointerup", onUp); canvas.removeEventListener("pointercancel", onCancel);
        try { ps.project.remove(); } catch (e) { /* ignore */ }
      }
    };
    layout();
    render();
    return api;
  }

  global.TitrationCurves2D = {
    version: VERSION,
    create: create,
    model: model,
    scenes: SCENES.slice(),
    parts: PARTS,
    defaults: DEFAULTS,
    format: { fx: fx }
  };
})(window);
