/* ==========================================================
   StudyPipe — Welcome Hub Explorer · Acid–Base Titration
   Four live 2D graphics drawn with Paper.js (rule 5b; window.paper from assets/js/paper-core.min.js).
   Numbers come from the unit's story model (02-lesson.md Part I § 5, hub-model.js):
     ranges     colour bands of litmus, methyl orange, methyl red, phenolphthalein against pH 0–14
     curve      pH against volume of acid added to 25.0 cm³ of 0.0800 mol dm⁻³ NaOH (equivalence 20.00 cm³):
                0.100 mol dm⁻³ HCl (strong/strong) and 0.100 mol dm⁻³ ethanoic acid (weak/strong, pH 8.7 at
                equivalence), indicator bands as shaded strips, live dot, and the dot from the 3D lab ("lab:vol")
     converter  g dm⁻³ ↔ mol dm⁻³ with a molar-mass selector (NaOH 40, HCl 36.5, Na₂CO₃ 106, H₂SO₄ 98, CH₃COOH 60)
     meniscus   magnified burette scale (12.20–12.70 cm³): slide the eye above or below the meniscus and
                watch the apparent reading drift (parallax); read to 0.05 cm³
   DOM: #combo-curve (wrapper) > #combo-canvas (Paper.js) + #combo-marker (DOM dot that follows the live point,
   so the narrator can spotlight it); #combo-slider, #combo-read, #combo-tools (converter chips).
   Detail card fields: #combo-title, #combo-example, #combo-jump (link to the lesson), #combo-eq, #combo-ind, #combo-why.

   OPTIONAL KIT (the explorer works without it): if window.TitrationCurves2D exists (kits/titration-curves-2d,
   copied to assets/js/titration-curves-2d.js by the director) the scenes are drawn by the kit through this small
   interface, and the built-in drawings below are used only when the kit is missing or throws:
     var k = TitrationCurves2D.create({ canvas: HTMLCanvasElement, scene: "ranges" | "curve" | "converter" | "meniscus" });
     k.setScene(name)                  redraw another scene
     k.setState({ u: 0..1, M: 40 })    u = the hub slider position (each scene maps it to its own main variable:
                                       ranges pH 0–14 · curve volume 0–40 cm³ · converter C 0–1.00 mol dm⁻³ ·
                                       meniscus eye position below → above); M = molar mass for the converter
     k.setLive({ V, pH })              optional: the live dot from the 3D lab (curve scene)
     k.reading() -> { rows: [[label, value], …≤5], marker: { x, y } (CSS px inside the canvas) }
     k.resize()                        after the container width changed
     k.highlight(part) · k.rect(part)  for StudyNarrator;  k.destroy()
   Defines window.WELCOME_COMBOS (text fields, read by welcome.js) and window.WelcomeExplorer { select, live, usingKit }.
   Also typesets the archetype chains with StudyMath when it loads. Load BEFORE welcome.js. Classic script, offline.
   ========================================================== */
(function () {
  "use strict";

  var HT = window.HubTitration;

  function fx(v, d) { return (Math.round(v * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d); }

  /* ---------------- scene catalogue: text fields, lesson link and slider set-up ---------------- */
  var ORDER = ["ranges", "curve", "converter", "meniscus"];
  var UI = {
    ranges: { slide: "Slide: move the pH marker", start: 0.5 },
    curve: { slide: "Slide: add acid from the burette", start: 0.5 },
    converter: { slide: "Slide: change the concentration", start: 0.4 },
    meniscus: { slide: "Slide: move your eye from below to above", start: 0.5 }
  };
  window.WELCOME_COMBOS = {
    ranges: {
      title: "Indicator ranges",
      example: "Lesson 1: four indicators against pH 0 to 14",
      jump: "Lesson 1 →",
      eq: "Each indicator changes colour inside its own narrow band of pH",
      ind: "Methyl orange and phenolphthalein sit far apart", indClass: "ind-both",
      why: "Slide the pH marker. Each indicator turns inside its own narrow band: methyl orange near pH 3 to 4, phenolphthalein near pH 8 to 10. A colour says which side of neutral a liquid is on, not how strong it is."
    },
    curve: {
      title: "Titration curve",
      example: "Lesson 3: 25.0 cm³ of 0.0800 mol dm⁻³ NaOH, acid from the burette",
      jump: "Lesson 3 →",
      eq: "A steep jump at the equivalence point, 20.00 cm³ of acid here",
      ind: "An indicator suits a pair when its band sits inside the steep part", indClass: "ind-both",
      why: "Strong acid into strong alkali: the pH falls through 7 in a single drop, so methyl orange or phenolphthalein both work. With ethanoic acid the equivalence point is slightly alkaline (about pH 8.7), so phenolphthalein is the right choice. Slide to move the dot; the teal ring follows the 3D lab."
    },
    converter: {
      title: "Concentration converter",
      example: "Lesson 2: g dm⁻³ and mol dm⁻³ for the unit's compounds",
      jump: "Lesson 2 →",
      eq: "ρ = C × M: grams per dm³ = moles per dm³ × molar mass",
      ind: "0.400 mol dm⁻³ of NaOH is 16.0 g dm⁻³", indClass: "ind-both",
      why: "The two bars are the same solution counted two ways. They differ only by the molar mass, so pick a compound and slide: the same number of moles weighs more for a heavier compound."
    },
    meniscus: {
      title: "Meniscus reader",
      example: "Lesson 3: a burette scale magnified to 0.05 cm³",
      jump: "Lesson 3 →",
      eq: "Read the bottom of the curve, with your eye level with it",
      ind: "Parallax: eye above reads low, eye below reads high", indClass: "ind-both",
      why: "The scale is printed on the front of the glass but the bottom of the meniscus sits in the middle of the tube. Look from above or below and the line of sight lands on a different mark. Slide your eye to the level line and the reading is true."
    }
  };
  var LESSON_HREF = { ranges: "lessons/lesson-01/index.html", curve: "lessons/lesson-03/index.html", converter: "lessons/lesson-02/index.html", meniscus: "lessons/lesson-03/index.html" };

  /* ---------------- DOM ---------------- */
  var wrap = document.getElementById("combo-curve");
  var canvas = document.getElementById("combo-canvas");
  var el = {
    marker: document.getElementById("combo-marker"), slider: document.getElementById("combo-slider"),
    slideLabel: document.getElementById("combo-slide-label"), read: document.getElementById("combo-read"),
    tools: document.getElementById("combo-tools"), fallback: document.getElementById("combo-fallback"),
    jump: document.getElementById("combo-jump")
  };
  var cur = "ranges", ps = null, liveLayer = null, kit = null, labDot = null, mState = { M: 40 };
  var PAD = { l: 44, r: 12, t: 14, b: 38 };

  function tok(name) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || getComputedStyle(document.body).color;
  }
  function col(name, alpha) { var c = new ps.Color(tok(name)); if (alpha != null) c.alpha = alpha; return c; }
  function fcol(hexNum, alpha) { var c = new ps.Color(HT.cssHex(hexNum)); if (alpha != null) c.alpha = alpha; return c; }   // indicator colours are content
  function font() { return tok("--font-mono").split(",")[0].replace(/["']/g, "").trim() || "monospace"; }
  function text(pt, str, color, sizePx, just) {
    return new ps.PointText({ point: pt, content: str, fillColor: color, fontFamily: font(), fontSize: sizePx || 10.5, justification: just || "left" });
  }
  function line(a, b, color, w, dash) { return new ps.Path.Line({ from: a, to: b, strokeColor: color, strokeWidth: w || 1, dashArray: dash || [] }); }

  var HEIGHT = { ranges: 252, curve: 270, converter: 224, meniscus: 292 };
  function size() {
    var w = Math.max(260, wrap.clientWidth || 320);
    return { w: w, h: HEIGHT[cur] || 260 };
  }

  /* ---------------- scene 1: indicator ranges ---------------- */
  var RANGE_IDS = ["litmus", "mo", "mr", "pp"];
  var sc = {};
  sc.ranges = {
    pH: function (u) { return Math.round(u * 14 * 10) / 10; },
    draw: function (s) {
      var x0 = 14, x1 = s.w - 14, top = 8, rowH = 50, X = function (p) { return x0 + p / 14 * (x1 - x0); };
      RANGE_IDS.forEach(function (id, i) {
        var y = top + i * rowH;
        text([x0, y + 11], HT.IND[id].label + "  (" + HT.IND[id].range[0] + " to " + HT.IND[id].range[1] + ")", col("--fg-soft"), 10.5, "left");
        var N = 56, dx = (x1 - x0) / N;
        new ps.Path.Rectangle({ point: [x0, y + 16], size: [x1 - x0, 22], fillColor: fcol(HT.WATER, 0.35) });
        for (var k = 0; k < N; k++) {
          var c = HT.colourAt(id, (k + 0.5) / N * 14);
          new ps.Path.Rectangle({ point: [x0 + k * dx - 0.3, y + 16], size: [dx + 0.6, 22], fillColor: fcol(c.hex) });
        }
        new ps.Path.Rectangle({ point: [x0, y + 16], size: [x1 - x0, 22], strokeColor: col("--line-strong"), strokeWidth: 1 });
      });
      var yb = top + 4 * rowH + 2;
      for (var p = 0; p <= 14; p += 2) {
        line([X(p), yb - 4], [X(p), yb + 2], col("--muted"), 1);
        text([X(p), yb + 14], String(p), col("--muted"), 10.5, "center");
      }
      text([(x0 + x1) / 2, yb + 28], "pH", col("--fg-soft"), 11, "center");
      return { X: X, top: top, yb: yb, x0: x0, x1: x1 };
    },
    live: function (u, m) {
      var p = this.pH(u), x = m.X(p);
      line([x, m.top + 6], [x, m.yb - 4], col("--amber"), 2.2);
      new ps.Path.Circle({ center: [x, m.top + 6], radius: 6, fillColor: col("--amber"), strokeColor: col("--ink-950"), strokeWidth: 2 });
      return new ps.Point(x, m.top + 6);
    },
    read: function (u) {
      var p = this.pH(u), rows = [["pH", fx(p, 1) + " " + HT.kind(p)]];
      ["litmus", "mo", "pp"].forEach(function (id) { rows.push([HT.IND[id].label, HT.colourAt(id, p).name]); });
      rows.push(["Methyl red", HT.colourAt("mr", p).name]);
      return rows;
    }
  };

  /* ---------------- scene 2: titration curve ---------------- */
  var CX = [0, 40], CY = [0, 14], N_CURVE = 120;
  sc.curve = {
    vol: function (u) { return Math.round(u * 40 * 2) / 2; },
    draw: function (s) {
      var x0 = PAD.l, x1 = s.w - PAD.r, y0 = s.h - PAD.b, y1 = PAD.t;
      var X = function (v) { return x0 + (v - CX[0]) / (CX[1] - CX[0]) * (x1 - x0); };
      var Y = function (p) { return y0 - (Math.max(CY[0], Math.min(CY[1], p)) - CY[0]) / (CY[1] - CY[0]) * (y0 - y1); };
      for (var p = 0; p <= 14; p += 2) { line([x0, Y(p)], [x1, Y(p)], col("--line"), 1); text([x0 - 6, Y(p) + 3.5], String(p), col("--muted"), 10, "right"); }
      for (var v = 0; v <= 40; v += 10) { line([X(v), y1], [X(v), y0], col("--line"), 1); text([X(v), y0 + 15], String(v), col("--muted"), 10, "center"); }
      line([x0, y0], [x1, y0], col("--line-strong"), 1.4); line([x0, y1], [x0, y0], col("--line-strong"), 1.4);
      text([(x0 + x1) / 2, s.h - 6], "volume of acid added / cm³", col("--fg-soft"), 11, "center");
      var yl = text([12, (y0 + y1) / 2], "pH", col("--fg-soft"), 11, "center"); yl.rotate(-90, yl.point); yl.position = new ps.Point(11, (y0 + y1) / 2);
      // indicator bands as shaded strips across the jump
      [["mo", "MO"], ["mr", "MR"], ["pp", "PP"]].forEach(function (b) {
        var r = HT.IND[b[0]].range, mid = HT.colourAt(b[0], b[0] === "pp" ? 9.8 : (r[0] + r[1]) / 2 - (b[0] === "mo" ? 0.5 : 0));
        new ps.Path.Rectangle({ point: [x0, Y(r[1])], size: [x1 - x0, Y(r[0]) - Y(r[1])], fillColor: fcol(mid.hex, 0.2) });
        text([x1 - 4, Y(r[1]) + 11], b[1], fcol(mid.hex), 10, "right");
      });
      // equivalence
      line([X(20), y1], [X(20), y0], col("--sky"), 1.2, [4, 4]);
      text([X(20) + 4, y0 - 6], "equivalence 20.00 cm³", col("--sky"), 10, "left");
      // curves
      var strong = new ps.Path(), weak = new ps.Path();
      for (var i = 0; i <= N_CURVE; i++) { var vv = CX[1] * i / N_CURVE; strong.add(new ps.Point(X(vv), Y(HT.phStrong(vv)))); weak.add(new ps.Point(X(vv), Y(HT.phWeak(vv)))); }
      strong.strokeColor = col("--amber"); strong.strokeWidth = 3; strong.strokeCap = "round"; strong.strokeJoin = "round";
      weak.strokeColor = col("--teal"); weak.strokeWidth = 2.6; weak.strokeCap = "round"; weak.strokeJoin = "round"; weak.dashArray = [7, 4];
      line([x0 + 8, y1 + 6], [x0 + 22, y1 + 6], col("--amber"), 3); text([x0 + 26, y1 + 9.5], "HCl", col("--amber"), 10.5, "left");
      line([x0 + 64, y1 + 6], [x0 + 78, y1 + 6], col("--teal"), 3, [5, 3]); text([x0 + 82, y1 + 9.5], "ethanoic acid", col("--teal"), 10.5, "left");
      return { X: X, Y: Y, x0: x0, x1: x1, y0: y0, y1: y1 };
    },
    live: function (u, m) {
      var v = this.vol(u), p = HT.phStrong(v), pw = HT.phWeak(v), pt = new ps.Point(m.X(v), m.Y(p));
      line([pt.x, pt.y], [pt.x, m.y0], col("--amber", 0.7), 1, [3, 4]);
      new ps.Path.Circle({ center: [m.X(v), m.Y(pw)], radius: 5, fillColor: col("--teal"), strokeColor: col("--ink-950"), strokeWidth: 2 });
      new ps.Path.Circle({ center: pt, radius: 7, fillColor: col("--amber"), strokeColor: col("--ink-950"), strokeWidth: 2 });
      if (labDot && labDot.V > 0.001) {
        new ps.Path.Circle({ center: [m.X(labDot.V), m.Y(labDot.pH)], radius: 8.5, strokeColor: col("--pink-soft"), strokeWidth: 2.4, fillColor: null });
        text([m.X(labDot.V), m.Y(labDot.pH) - 12], "lab", col("--pink-soft"), 10, "center");
      }
      return pt;
    },
    read: function (u) {
      var v = this.vol(u), p = HT.phStrong(v);
      return [["Acid added", fx(v, 1) + " cm³"], ["pH (HCl)", fx(p, 1)], ["pH (ethanoic)", fx(HT.phWeak(v), 1)], ["Methyl orange", HT.colourAt("mo", p).name], ["Phenolphthalein", HT.colourAt("pp", p).name]];
    }
  };

  /* ---------------- scene 3: concentration converter ---------------- */
  sc.converter = {
    C: function (u) { return Math.round(u * 1.0 * 200) / 200; },
    draw: function (s) {
      var x0 = 16, x1 = s.w - 16, MAXG = 110, self = this;
      var X1 = function (c) { return x0 + c / 1.0 * (x1 - x0); }, X2 = function (g) { return x0 + g / MAXG * (x1 - x0); };
      var y1 = 52, y2 = 140, bh = 26;
      text([x0, y1 - 20], "C / mol dm⁻³  (moles in each dm³)", col("--fg-soft"), 11, "left");
      new ps.Path.Rectangle({ point: [x0, y1], size: [x1 - x0, bh], fillColor: col("--ink-950", 0.5), strokeColor: col("--line-strong"), strokeWidth: 1 });
      [0, 0.25, 0.5, 0.75, 1.0].forEach(function (c) { line([X1(c), y1 + bh], [X1(c), y1 + bh + 5], col("--muted"), 1); text([Math.min(x1 - 8, Math.max(x0 + 8, X1(c))), y1 + bh + 16], fx(c, 2), col("--muted"), 10, "center"); });
      text([x0, y2 - 20], "ρ / g dm⁻³  (grams in each dm³)", col("--fg-soft"), 11, "left");
      new ps.Path.Rectangle({ point: [x0, y2], size: [x1 - x0, bh], fillColor: col("--ink-950", 0.5), strokeColor: col("--line-strong"), strokeWidth: 1 });
      [0, 25, 50, 75, 100].forEach(function (g) { line([X2(g), y2 + bh], [X2(g), y2 + bh + 5], col("--muted"), 1); text([Math.max(x0 + 8, X2(g)), y2 + bh + 16], String(g), col("--muted"), 10, "center"); });
      return { X1: X1, X2: X2, y1: y1, y2: y2, bh: bh, x0: x0, x1: x1 };
    },
    live: function (u, m) {
      var C = this.C(u), M = mState.M, rho = C * M;
      new ps.Path.Rectangle({ point: [m.x0, m.y1], size: [Math.max(0.5, m.X1(C) - m.x0), m.bh], fillColor: col("--amber", 0.85) });
      new ps.Path.Rectangle({ point: [m.x0, m.y2], size: [Math.max(0.5, m.X2(rho) - m.x0), m.bh], fillColor: col("--teal", 0.85) });
      var a = new ps.Point(m.X1(C), m.y1 + m.bh), b = new ps.Point(m.X2(rho), m.y2);
      line([a.x, a.y], [b.x, b.y], col("--fg-soft", 0.7), 1.4, [4, 4]);
      text([m.x0 + (m.x1 - m.x0) * 0.62, (m.y1 + m.bh + m.y2) / 2 + 4], "× M = " + fx(M, M % 1 ? 1 : 0), col("--fg"), 11, "left");
      text([m.x1, m.y1 - 20], fx(C, 3) + " mol dm⁻³", col("--amber"), 11.5, "right");
      text([m.x1, m.y2 - 20], fx(rho, rho < 10 ? 2 : 1) + " g dm⁻³", col("--teal"), 11.5, "right");
      return new ps.Point(m.X1(C), m.y1 + m.bh / 2);
    },
    read: function (u) {
      var C = this.C(u), M = mState.M, rho = C * M;
      return [["C", fx(C, 3) + " mol/dm³"], ["M", fx(M, M % 1 ? 1 : 0) + " g/mol"], ["ρ = C × M", fx(rho, rho < 10 ? 2 : 1) + " g/dm³"], ["In 250 cm³", fx(rho * 0.25, 2) + " g"]];
    }
  };

  /* ---------------- scene 4: meniscus reader ---------------- */
  var MEN = { lo: 12.20, hi: 12.70, truth: 12.45, eyeMax: 105 };
  sc.meniscus = {
    e: function (u) { return Math.round((u - 0.5) * 2 * 100) / 100; },          // −1 below … +1 above
    draw: function (s) {
      var xc = s.w * 0.52, half = 28, xl = xc - half, xr = xc + half, yTop = 22, yBot = s.h - 22, H = yBot - yTop;
      var Yr = function (r) { return yTop + (r - MEN.lo) / (MEN.hi - MEN.lo) * H; };
      var yt = Yr(MEN.truth);
      // tube and liquid (liquid sits below the level: the scale reads downwards)
      new ps.Path.Rectangle({ point: [xl, yt - 2], size: [2 * half, yBot + 10 - yt + 2], fillColor: fcol(HT.WATER, 0.3) });
      var men = new ps.Path({ segments: [[xl, yt - 11], [xc - 14, yt - 2], [xc, yt], [xc + 14, yt - 2], [xr, yt - 11]], strokeColor: col("--sky"), strokeWidth: 2.6 });
      men.smooth();
      line([xl, yTop - 10], [xl, yBot + 10], col("--line-strong"), 1.6); line([xr, yTop - 10], [xr, yBot + 10], col("--line-strong"), 1.6);
      // printed scale on the front (left) edge: 0.05 steps, numerals at 12.20 / 12.30 …
      for (var i = 0; i <= 10; i++) {
        var r = MEN.lo + i * 0.05, y = Yr(r), tenth = i % 2 === 0;
        line([xl, y], [xl - (tenth ? 16 : 9), y], col("--fg-soft"), tenth ? 1.6 : 1);
        if (tenth) text([xl - 20, y + 3.5], fx(r, 2), col("--muted"), 10, "right");
      }
      text([xr + 8, yTop + 6], "cm³", col("--muted"), 10, "left");
      text([xr + 8, yt + 3], "meniscus", col("--sky"), 10, "left");
      return { xc: xc, xl: xl, xr: xr, yTop: yTop, yBot: yBot, H: H, Yr: Yr, yt: yt, half: half };
    },
    live: function (u, m) {
      var e = this.e(u), xe = Math.max(26, m.xl - 92), ye = m.yt - e * MEN.eyeMax;
      ye = Math.max(m.yTop + 6, Math.min(m.yBot - 6, ye));
      var k = (m.xl - xe) / (m.xc - xe);                                      // where the sight line crosses the printed front edge
      var yf = ye + (m.yt - ye) * k;
      // level line through the meniscus bottom, sight line, eye
      line([xe, m.yt], [m.xr, m.yt], col("--amber", 0.55), 1, [3, 4]);
      line([xe, ye], [m.xc, m.yt], col("--pink-soft"), 1.6, [5, 3]);
      new ps.Path.Circle({ center: [xe, ye], radius: 9, fillColor: col("--ink-950"), strokeColor: col("--fg"), strokeWidth: 1.8 });
      new ps.Path.Circle({ center: [xe + 2, ye], radius: 3.4, fillColor: col("--fg") });
      new ps.Path({ segments: [[m.xl - 3, yf], [m.xl - 13, yf - 5], [m.xl - 13, yf + 5]], closed: true, fillColor: col("--pink-soft") });
      text([m.xl - 19, yf - 8], "you read here", col("--pink-soft"), 10, "right");
      return new ps.Point(xe, ye);
    },
    read: function (u) {
      var e = this.e(u);                                                      // same geometry as draw()/live()
      var s = size(), xc = s.w * 0.52, xl = xc - 28, yTop = 22, Hh = s.h - 44, px = Hh / (MEN.hi - MEN.lo);
      var xe2 = Math.max(26, xl - 92), yt = yTop + (MEN.truth - MEN.lo) * px, ye = yt - e * MEN.eyeMax;
      ye = Math.max(yTop + 6, Math.min(yTop + Hh - 6, ye));
      var yf = ye + (yt - ye) * ((xl - xe2) / (xc - xe2)), app = MEN.lo + (yf - yTop) / px, near = Math.round(app / 0.05) * 0.05;
      var eye = Math.abs(e) < 0.08 ? "level" : e > 0 ? "above" : "below";
      var err = near - MEN.truth;
      return [["Eye", eye], ["True reading", fx(MEN.truth, 2) + " cm³"], ["You read", fx(near, 2) + " cm³"], ["Error", (err > 0.001 ? "+" : "") + fx(err, 2) + " cm³" + (eye === "level" ? " ✓" : "")]];
    }
  };

  /* ---------------- renderer: built-in Paper.js drawings ---------------- */
  function drawBuiltIn(key) {
    var s = size();
    ps.view.viewSize = new ps.Size(s.w, s.h);
    wrap.style.height = s.h + "px";
    ps.project.clear();
    var base = new ps.Layer();
    el.geom = sc[key].draw(s);
    liveLayer = new ps.Layer();
    base.activate();
  }
  function moveBuiltIn() {
    var scn = sc[cur], u = (+el.slider.value) / 1000;
    liveLayer.removeChildren(); liveLayer.activate();
    var pt = scn.live(u, el.geom);
    ps.view.update();
    return { pt: pt, rows: scn.read(u) };
  }

  /* ---------------- shared flow ---------------- */
  function put(rows, pt) {
    if (el.marker && pt) { el.marker.style.left = pt.x + "px"; el.marker.style.top = pt.y + "px"; }
    if (el.read && rows) {
      el.read.innerHTML = "";
      rows.forEach(function (r) {
        var div = document.createElement("div"), sp = document.createElement("span"), b = document.createElement("b");
        sp.textContent = r[0]; b.textContent = r[1]; div.appendChild(sp); div.appendChild(b); el.read.appendChild(div);
      });
    }
  }
  function move() {
    if (!el.slider) return;
    var res;
    if (kit) {
      try {
        kit.setState({ u: (+el.slider.value) / 1000, M: mState.M });
        var r = kit.reading() || {};
        res = { pt: r.marker, rows: r.rows };
      } catch (e) { kit = null; if (window.console) console.warn("Explorer: TitrationCurves2D failed, using built-in graphics", e); }
    }
    if (!kit) { if (!ensurePs() || !el.geom) return; res = moveBuiltIn(); }
    put(res.rows, res.pt);
  }
  function ensurePs() {
    if (!ps && window.paper) { ps = new paper.PaperScope(); ps.setup(canvas); }
    return ps;
  }
  function draw(key) {
    cur = key;
    if (kit) {
      try { wrap.style.height = size().h + "px"; kit.setScene(key); if (kit.resize) kit.resize(); } catch (e) { kit = null; if (window.console) console.warn("Explorer: TitrationCurves2D failed, using built-in graphics", e); }
    }
    if (!kit && ensurePs()) drawBuiltIn(key);
    if (el.slideLabel) el.slideLabel.textContent = UI[key].slide;
    if (el.tools) el.tools.hidden = key !== "converter";
    if (el.jump) el.jump.setAttribute("href", LESSON_HREF[key]);
    move();
  }
  function selectTab(key, keepSlider) {
    if (!UI[key]) return;
    if (!keepSlider || key !== cur) { if (el.slider) el.slider.value = Math.round(UI[key].start * 1000); }
    document.querySelectorAll(".combo-tab[data-combo]").forEach(function (t) {
      var on = t.getAttribute("data-combo") === key; t.classList.toggle("is-active", on); t.setAttribute("aria-selected", on ? "true" : "false");
    });
    var d = window.WELCOME_COMBOS[key];
    if (d) {
      var f = function (id, v) { var n = document.getElementById(id); if (n && v !== undefined) n.textContent = v; };
      f("combo-title", d.title); f("combo-example", d.example); f("combo-jump", d.jump); f("combo-eq", d.eq); f("combo-why", d.why);
      var ind = document.getElementById("combo-ind"); if (ind) { ind.textContent = d.ind; ind.className = "combo-pill " + (d.indClass || "ind-both"); }
    }
    draw(key);
  }

  /* ---------------- start ---------------- */
  function startKit() {
    if (!window.TitrationCurves2D || typeof window.TitrationCurves2D.create !== "function") return false;
    try {
      var k = window.TitrationCurves2D.create({ canvas: canvas, scene: "ranges" });
      if (!k || typeof k.setScene !== "function" || typeof k.setState !== "function" || typeof k.reading !== "function") return false;
      kit = k; return true;
    } catch (e) { if (window.console) console.warn("Explorer: TitrationCurves2D unavailable, using built-in graphics", e); return false; }
  }

  if (wrap && canvas && el.slider && (window.paper || window.TitrationCurves2D) && HT) {
    try {
      var usingKit = startKit();
      if (!usingKit) { ps = new paper.PaperScope(); ps.setup(canvas); }
      el.slider.addEventListener("input", move);
      document.querySelectorAll(".combo-tab[data-combo]").forEach(function (t) {
        t.addEventListener("click", function () { selectTab(t.getAttribute("data-combo")); });
      });
      if (el.tools) el.tools.querySelectorAll("[data-mr]").forEach(function (b) {
        b.addEventListener("click", function () {
          mState.M = parseFloat(b.getAttribute("data-mr")) || 40;
          el.tools.querySelectorAll("[data-mr]").forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
          draw("converter");
        });
      });
      document.addEventListener("lab:vol", function (e) {
        labDot = e.detail ? { V: e.detail.V, pH: e.detail.pH } : null;
        if (kit && kit.setLive) { try { kit.setLive(labDot); } catch (er) {} }
        if (cur === "curve") move();
      });
      var rt = null, lastW = 0;
      var onResize = function () {
        clearTimeout(rt);
        rt = setTimeout(function () { var w = wrap.clientWidth; if (Math.abs(w - lastW) > 2) { lastW = w; draw(cur); } }, 120);
      };
      if (window.ResizeObserver) new ResizeObserver(onResize).observe(wrap); else window.addEventListener("resize", onResize);
      selectTab("ranges");
      lastW = wrap.clientWidth;
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { draw(cur); });
    } catch (e) {
      if (window.console) console.warn("Explorer: chart disabled", e);
      if (el.fallback) el.fallback.hidden = false;
    }
  } else if (el.fallback) { el.fallback.hidden = false; }

  window.WelcomeExplorer = {
    select: function (key, keepSlider) { selectTab(key, keepSlider); },
    live: function (V, pH) { labDot = { V: V, pH: pH }; if (cur === "curve") move(); },
    state: function () { return { scene: cur, u: el.slider ? (+el.slider.value) / 1000 : 0, usingKit: !!kit, M: mState.M }; },
    usingKit: function () { return !!kit; }
  };

  /* ---------------- archetype chains: typeset with StudyMath when it loads ---------------- */
  function typeset() {
    if (!window.StudyMath || !StudyMath.tex) return;
    document.querySelectorAll(".arch-steps .tex[data-tex]").forEach(function (n) {
      try { var html = StudyMath.tex(n.getAttribute("data-tex"), false); if (html) n.innerHTML = html; } catch (e) { /* keep the plain-text fallback */ }
    });
  }
  if (document.readyState === "complete") typeset(); else window.addEventListener("load", typeset);
})();
