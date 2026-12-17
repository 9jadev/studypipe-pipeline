/* ==========================================================
   StudyPipe — Welcome Hub 2D Paper.js Explorer (welcome-explorer.js)
   4 interactive planar tabs on #combo-canvas (CLAUDE.md Rule 5b):
     1. centre-rim    : Central vs Inscribed Angle (slope 1/2 + reflex jump)
     2. same-opp      : Same vs Opposite Segment (54° flat -> 126° jump)
     3. tangent-sweep : Tangent–Chord Sweep (∠UMP = ∠MRP vs 180° − θ)
     4. chord-dist    : Chord Distance Curve c = 2√(r² − d²) (r = 10 m)
   Reads theme CSS tokens at draw time. Updates #combo-marker & #combo-read.
   ========================================================== */
(function (global) {
  "use strict";

  var canvas = document.getElementById("combo-canvas");
  var slider = document.getElementById("combo-slider");
  var slideLabel = document.getElementById("combo-slide-label");
  var readEl = document.getElementById("combo-read");
  var markerEl = document.getElementById("combo-marker");
  var jumpEl = document.getElementById("combo-jump");
  var fallback = document.getElementById("combo-fallback");
  if (!canvas) return;

  var COMBOS = {
    "centre-rim": {
      title: "Central vs Inscribed Angle",
      example: "Oke-Ado front speaker arc ∠AOB = 108°",
      jumpLabel: "Lesson 2 →",
      jumpHref: "lessons/lesson-02/index.html",
      eq: "θ_centre = 2 × θ_rim (same arc)",
      ind: "Slope 1/2 + reflex jump on minor arc",
      indClass: "ind-both",
      why: "Slide seat C round the circle. Along the major arc ∠ACB stays half of 108° (54°); cross into the minor arc and reflex 252° takes over (126°).",
      slidePrompt: "Slide: move rim point C around the circle"
    },
    "same-opp": {
      title: "Same vs Opposite Segment",
      example: "Chord AB divides major arc (54°) from minor arc (126°)",
      jumpLabel: "Lesson 3 →",
      jumpHref: "lessons/lesson-03/index.html",
      eq: "∠C_major + ∠C_minor = 180°",
      ind: "Constant on one side · flips to supplement across chord",
      indClass: "ind-both",
      why: "Every point on the same side of chord AB sees the exact same angle. Crossing past A or B flips you into the supplementary opposite segment.",
      slidePrompt: "Slide: move C along the rim across chord AB"
    },
    "tangent-sweep": {
      title: "Tangent–Chord Sweep",
      example: "Safety rail TMU + tie-chord MP (Oke-Ado truss 64°)",
      jumpLabel: "Lesson 5 →",
      jumpHref: "lessons/lesson-05/index.html",
      eq: "∠UMP = ∠MRP (opposite segment)",
      ind: "Cross the chord — never pick the same side",
      indClass: "ind-mo",
      why: "Vary the tangent–chord angle ∠UMP. The opposite-segment angle ∠MRP matches it degree for degree, while same-side ∠MSP opens to 180° − θ.",
      slidePrompt: "Slide: adjust tangent–chord angle ∠UMP (20°–85°)"
    },
    "chord-dist": {
      title: "Chord Distance Curve",
      example: "Stage radius r = 10 m · baffle c = 16 m at d = 6 m",
      jumpLabel: "Lesson 1 →",
      jumpHref: "lessons/lesson-01/index.html",
      eq: "c = 2√(r² − d²)",
      ind: "Max 2r at diameter (d = 0) · 0 at tangent (d = r)",
      indClass: "ind-pp",
      why: "Pull chord AB closer to centre O (smaller d) and its length grows smoothly along a quarter-ellipse to the 20 m diameter at d = 0.",
      slidePrompt: "Slide: perpendicular distance d from centre O (0–10 m)"
    }
  };

  global.WELCOME_COMBOS = COMBOS;

  function cssVar(name, fb) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name);
    return (v && v.trim()) || fb;
  }

  function palette() {
    return {
      bg: cssVar("--ink-950", "#060912"),
      fg: cssVar("--fg", "#f4f6fb"),
      muted: cssVar("--muted", "#94a3b8"),
      amber: cssVar("--amber", "#f59e0b"),
      teal: cssVar("--teal", "#14b8a6"),
      crimson: cssVar("--crimson", "#e11d48"),
      sky: cssVar("--sky", "#38bdf8"),
      mono: cssVar("--font-mono", "monospace")
    };
  }

  var ps = null;
  var activeKey = "centre-rim";
  var u = 0.28; // 0..1 slider

  function withAlpha(col, a) {
    var c = new ps.Color(col);
    c.alpha = a;
    return c;
  }

  function normDeg(d) { var r = d % 360; return r < 0 ? r + 360 : r; }
  function onMinor216_324(deg) { return deg > 216 && deg < 324; }

  function setReadings(rows) {
    if (!readEl) return;
    readEl.innerHTML = rows.map(function (r) {
      return "<div><span>" + r[0] + "</span><b>" + r[1] + "</b></div>";
    }).join("");
  }

  function moveMarker(x, y) {
    if (!markerEl || !ps) return;
    var w = ps.view.size.width || 1, h = ps.view.size.height || 1;
    markerEl.style.left = ((x / w) * 100).toFixed(2) + "%";
    markerEl.style.top = ((y / h) * 100).toFixed(2) + "%";
  }

  function drawAxes(x0, y0, pw, ph, xLbl, yLbl, pal) {
    var ax = new ps.Path([new ps.Point(x0, y0), new ps.Point(x0, y0 + ph), new ps.Point(x0 + pw, y0 + ph)]);
    ax.strokeColor = withAlpha(pal.fg, 0.45);
    ax.strokeWidth = 1.4;
    var tx = new ps.PointText(new ps.Point(x0 + pw * 0.5, y0 + ph + 16));
    tx.content = xLbl; tx.fillColor = pal.muted; tx.fontSize = 10; tx.fontFamily = pal.mono; tx.justification = "center";
    var ty = new ps.PointText(new ps.Point(x0 + 4, y0 - 6));
    ty.content = yLbl; ty.fillColor = pal.muted; ty.fontSize = 10; ty.fontFamily = pal.mono;
  }

  function draw() {
    if (!ps) return;
    ps.project.activeLayer.removeChildren();
    var pal = palette();
    var w = ps.view.size.width, h = ps.view.size.height;
    // Left mini circle + Right live plot
    var split = w * 0.42;
    var cx = split * 0.5, cy = h * 0.52, R = Math.min(split * 0.36, h * 0.34);
    var pX = split + 22, pY = 26, pW = w - split - 36, pH = h - 54;

    function cPt(deg, rad) {
      var rr = rad === undefined ? R : rad;
      var a = deg * Math.PI / 180;
      return new ps.Point(cx + rr * Math.cos(a), cy - rr * Math.sin(a));
    }

    // Divider line
    var div = new ps.Path.Line([split, 14], [split, h - 14]);
    div.strokeColor = withAlpha(pal.fg, 0.12);
    div.dashArray = [3, 4];

    // Base mini circle
    var rim = new ps.Path.Circle([cx, cy], R);
    rim.strokeColor = withAlpha(pal.fg, 0.72);
    rim.strokeWidth = 1.8;
    var peg = new ps.Path.Circle([cx, cy], 3);
    peg.fillColor = pal.amber;

    if (activeKey === "centre-rim" || activeKey === "same-opp") {
      var degC = Math.round(normDeg(10 + u * 340));
      if (Math.abs(degC - 216) < 6) degC = 210;
      if (Math.abs(degC - 324) < 6) degC = 330;
      var minor = onMinor216_324(degC);
      var central = minor ? 252 : 108;
      var inscribed = minor ? 126 : 54;
      var pA = cPt(216), pB = cPt(324), pC = cPt(degC);

      new ps.Path([pA, new ps.Point(cx, cy), pB]).strokeColor = pal.amber;
      var ch = new ps.Path.Line(pA, pB);
      ch.strokeColor = withAlpha(pal.fg, 0.4); ch.dashArray = [3, 3];
      var arms = new ps.Path([pA, pC, pB]);
      arms.strokeColor = minor ? pal.crimson : pal.teal;
      arms.strokeWidth = 2;

      var dotC = new ps.Path.Circle(pC, 5.5);
      dotC.fillColor = minor ? pal.crimson : pal.teal;
      dotC.strokeColor = pal.fg; dotC.strokeWidth = 1.5;

      if (activeKey === "centre-rim") {
        drawAxes(pX, pY, pW, pH, "θ_centre (0°–360°)", "θ_rim (0°–180°)", pal);
        // Line y = x/2
        var line = new ps.Path.Line([pX, pY + pH], [pX + pW, pY]);
        line.strokeColor = pal.teal; line.strokeWidth = 2.2;
        var mx = pX + (central / 360) * pW;
        var my = pY + pH - (inscribed / 180) * pH;
        var md = new ps.Path.Circle([mx, my], 5);
        md.fillColor = pal.amber;
        moveMarker(mx, my);
        setReadings([
          ["Arc", minor ? "Minor (reflex)" : "Major"],
          ["∠AOB", central + "°"],
          ["∠ACB", inscribed + "°"],
          ["Ratio", "2.00"]
        ]);
      } else {
        drawAxes(pX, pY, pW, pH, "Rim position C (0°–360°)", "∠ACB (°)", pal);
        // Step plot: 54° outside [216,324], 126° inside [216,324]
        var y54 = pY + pH - (54 / 180) * pH;
        var y126 = pY + pH - (126 / 180) * pH;
        var x216 = pX + (216 / 360) * pW;
        var x324 = pX + (324 / 360) * pW;
        var s1 = new ps.Path.Line([pX, y54], [x216, y54]); s1.strokeColor = pal.teal; s1.strokeWidth = 2.4;
        var s2 = new ps.Path.Line([x216, y126], [x324, y126]); s2.strokeColor = pal.crimson; s2.strokeWidth = 2.4;
        var s3 = new ps.Path.Line([x324, y54], [pX + pW, y54]); s3.strokeColor = pal.teal; s3.strokeWidth = 2.4;
        var j1 = new ps.Path.Line([x216, y54], [x216, y126]); j1.strokeColor = withAlpha(pal.fg, 0.3); j1.dashArray = [3, 3];
        var j2 = new ps.Path.Line([x324, y126], [x324, y54]); j2.strokeColor = withAlpha(pal.fg, 0.3); j2.dashArray = [3, 3];

        var mx2 = pX + (degC / 360) * pW;
        var my2 = minor ? y126 : y54;
        var md2 = new ps.Path.Circle([mx2, my2], 5);
        md2.fillColor = pal.amber;
        moveMarker(mx2, my2);
        setReadings([
          ["Position", degC + "°"],
          ["Segment", minor ? "Opposite" : "Same"],
          ["∠ACB", inscribed + "°"],
          ["Sum", "54° + 126° = 180°"]
        ]);
      }
    } else if (activeKey === "tangent-sweep") {
      var theta = Math.round(20 + u * 65); // 20°..85°
      var degP = normDeg(270 + 2 * theta);
      var pM = cPt(270), pP = cPt(degP), pR = cPt(145), pS = cPt(normDeg(270 + theta));
      var tang = new ps.Path.Line([cx - R * 1.05, pM.y], [cx + R * 1.05, pM.y]);
      tang.strokeColor = pal.amber; tang.strokeWidth = 2.2;
      var ch2 = new ps.Path.Line(pM, pP); ch2.strokeColor = pal.fg; ch2.strokeWidth = 2;
      var trR = new ps.Path([pM, pR, pP]); trR.strokeColor = pal.teal; trR.strokeWidth = 1.8;
      var trS = new ps.Path([pM, pS, pP]); trS.strokeColor = withAlpha(pal.crimson, 0.6); trS.dashArray = [3, 3];

      // Right: comparison bars for ∠UMP, ∠MRP, ∠MSP
      drawAxes(pX, pY, pW, pH, "Angle comparison", "Degrees (0°–180°)", pal);
      var bars = [
        { lbl: "∠UMP", val: theta, col: pal.amber },
        { lbl: "∠MRP", val: theta, col: pal.teal },
        { lbl: "∠MSP", val: 180 - theta, col: pal.crimson }
      ];
      var bw = Math.min(34, pW / 4.5);
      var gap = (pW - bw * 3) / 4;
      var markerX = pX + gap + bw * 0.5, markerY = pY + pH - (theta / 180) * pH;
      bars.forEach(function (b, i) {
        var bx = pX + gap + i * (bw + gap);
        var bh = (b.val / 180) * pH;
        var rect = new ps.Path.Rectangle([bx, pY + pH - bh], [bw, bh]);
        rect.fillColor = withAlpha(b.col, 0.45);
        rect.strokeColor = b.col; rect.strokeWidth = 1.8;
        var t1 = new ps.PointText([bx + bw * 0.5, pY + pH - bh - 5]);
        t1.content = b.val + "°"; t1.fillColor = b.col; t1.fontSize = 10.5; t1.fontFamily = pal.mono; t1.justification = "center";
        var t2 = new ps.PointText([bx + bw * 0.5, pY + pH + 12]);
        t2.content = b.lbl; t2.fillColor = pal.muted; t2.fontSize = 9.5; t2.fontFamily = pal.mono; t2.justification = "center";
        if (i === 1) { markerX = bx + bw * 0.5; markerY = pY + pH - bh; }
      });
      moveMarker(markerX, markerY);
      setReadings([
        ["∠UMP", theta + "°"],
        ["Opposite ∠MRP", theta + "°"],
        ["Same-side ∠MSP", (180 - theta) + "°"],
        ["Match", "∠UMP = ∠MRP"]
      ]);
    } else {
      // chord-dist: r = 10 m, d = 0..10 m
      var dVal = +(u * 10).toFixed(1);
      var cVal = +(2 * Math.sqrt(Math.max(0, 100 - dVal * dVal))).toFixed(1);
      var half = +(cVal / 2).toFixed(1);
      var dy = (dVal / 10) * R;
      var dx = Math.sqrt(Math.max(0, R * R - dy * dy));
      var chLine = new ps.Path.Line([cx - dx, cy + dy], [cx + dx, cy + dy]);
      chLine.strokeColor = pal.teal; chLine.strokeWidth = 2.6;
      var perp = new ps.Path.Line([cx, cy], [cx, cy + dy]);
      perp.strokeColor = pal.amber; perp.strokeWidth = 2;
      var radLine = new ps.Path.Line([cx, cy], [cx + dx, cy + dy]);
      radLine.strokeColor = withAlpha(pal.fg, 0.45); radLine.dashArray = [3, 3];

      // Right: curve c = 2√(100 - d²)
      drawAxes(pX, pY, pW, pH, "Distance d (0–10 m)", "Chord c (0–20 m)", pal);
      var curve = new ps.Path();
      for (var k = 0; k <= 40; k++) {
        var dk = (k / 40) * 10;
        var ck = 2 * Math.sqrt(Math.max(0, 100 - dk * dk));
        curve.add(new ps.Point(pX + (dk / 10) * pW, pY + pH - (ck / 20) * pH));
      }
      curve.strokeColor = pal.teal; curve.strokeWidth = 2.4;

      // Mark Oke-Ado baffle (6, 16)
      var bx6 = pX + 0.6 * pW, by16 = pY + pH - (16 / 20) * pH;
      var bDot = new ps.Path.Circle([bx6, by16], 3.5);
      bDot.fillColor = pal.sky;

      var mx4 = pX + (dVal / 10) * pW;
      var my4 = pY + pH - (cVal / 20) * pH;
      var md4 = new ps.Path.Circle([mx4, my4], 5);
      md4.fillColor = pal.amber;
      moveMarker(mx4, my4);
      setReadings([
        ["Radius r", "10.0 m"],
        ["Distance d", dVal.toFixed(1) + " m"],
        ["Half-chord", half.toFixed(1) + " m"],
        ["Chord c", cVal.toFixed(1) + " m"]
      ]);
    }

    ps.view.draw();
  }

  function select(key) {
    if (!COMBOS[key]) return;
    activeKey = key;
    var d = COMBOS[key];
    if (slideLabel) slideLabel.textContent = d.slidePrompt;
    if (jumpEl) {
      jumpEl.textContent = d.jumpLabel;
      jumpEl.setAttribute("href", d.jumpHref);
    }
    if (key === "chord-dist") u = 0.6;
    else if (key === "tangent-sweep") u = (64 - 20) / 65;
    else u = 0.25;
    if (slider) slider.value = Math.round(u * 1000);
    draw();
  }

  function init() {
    if (!global.paper) {
      if (fallback) fallback.hidden = false;
      return;
    }
    ps = new global.paper.PaperScope();
    ps.setup(canvas);

    function resize() {
      var box = canvas.getBoundingClientRect();
      ps.view.viewSize = new ps.Size(Math.max(260, Math.round(box.width)), Math.max(200, Math.round(box.height)));
      draw();
    }

    document.querySelectorAll("#explorer .combo-tab[data-combo]").forEach(function (t) {
      t.addEventListener("click", function () {
        select(t.getAttribute("data-combo"));
      });
    });

    if (slider) {
      slider.addEventListener("input", function () {
        u = (parseFloat(slider.value) || 0) / 1000;
        draw();
      });
    }

    window.addEventListener("resize", resize);
    resize();
    select("centre-rim");
  }

  global.WelcomeExplorer = {
    select: select,
    setU: function (val) {
      u = Math.max(0, Math.min(1, parseFloat(val) || 0));
      if (slider) slider.value = Math.round(u * 1000);
      draw();
    },
    usingKit: function () { return Boolean(global.CircleTheorems2D); }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window);
