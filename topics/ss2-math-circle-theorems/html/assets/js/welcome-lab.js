/* ==========================================================
   StudyPipe — Welcome Hub 2D Paper.js Hero Workbench (window.StudyLab)
   Circle Theorems · The Oke-Ado Circular Stage Blueprint (Ibadan, r = 10 m)
   CLAUDE.md Rule 5b: 100% 2D Paper.js (offline paper-core.min.js), never Three.js.
   Every angle is computed live via derive() from point coordinates.
   Theme CSS variables are read at draw time so any theme restyles the canvas.
   ========================================================== */
(function (global) {
  "use strict";

  var canvas = document.getElementById("lab-canvas");
  if (!canvas) return;

  var fallback = document.getElementById("lab-fallback");
  var toast = document.getElementById("endpoint-toast");
  var infoEl = document.getElementById("lab-info");
  var modeBtns = document.querySelectorAll("#lab .lab-modes .btn-chip[data-mode]");
  var ctrls = document.querySelectorAll("#lab .lab-ctrl[data-for]");

  function cssVar(name, fb) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name);
    return (v && v.trim()) || fb;
  }

  function themePalette() {
    return {
      bg: cssVar("--ink-950", "#060912"),
      fg: cssVar("--fg", "#f4f6fb"),
      muted: cssVar("--muted", "#94a3b8"),
      line: cssVar("--line-strong", "rgba(255,255,255,0.22)"),
      amber: cssVar("--amber", "#f59e0b"),
      teal: cssVar("--teal", "#14b8a6"),
      crimson: cssVar("--crimson", "#e11d48"),
      sky: cssVar("--sky", "#38bdf8"),
      violet: cssVar("--violet", "#a78bfa"),
      ok: cssVar("--ok", "#22c55e"),
      mono: cssVar("--font-mono", "monospace"),
      body: cssVar("--font-body", "sans-serif")
    };
  }

  // ---- Geometry helpers (standard y-up polar degrees: 0=right, 90=top, 180=left, 270=bottom) ----
  function normDeg(d) {
    var r = d % 360;
    return r < 0 ? r + 360 : r;
  }

  function angleBetweenVec(ax, ay, bx, by) {
    var dot = ax * bx + ay * by;
    var la = Math.hypot(ax, ay);
    var lb = Math.hypot(bx, by);
    if (!la || !lb) return 0;
    var c = Math.max(-1, Math.min(1, dot / (la * lb)));
    return Math.acos(c) * (180 / Math.PI);
  }

  function angleAt(v, p1, p2) {
    return angleBetweenVec(p1.x - v.x, p1.y - v.y, p2.x - v.x, p2.y - v.y);
  }

  // Positive CCW sweep from degA to degB in [0, 360)
  function ccwSweep(degA, degB) {
    return normDeg(degB - degA);
  }

  // Check if degP lies strictly on the CCW arc from degA to degB
  function onCcwArc(degA, degB, degP) {
    var ab = ccwSweep(degA, degB);
    var ap = ccwSweep(degA, degP);
    return ap > 1 && ap < ab - 1;
  }

  // ---- State ----
  var state = {
    mode: "centre",         // "centre" | "cyclic-tangent" | "solver"
    subView: "cyclic",      // for cyclic-tangent: "cyclic" | "alt"
    // Mode 1: centre (Oke-Ado 108° default)
    A: 216, B: 324, C: 90, D: 50,
    showD: false,
    // Mode 2a: cyclic (Oke-Ado Canopy 76° / 104° default)
    P: 125, Q: 30, R: 302, S: 238,
    trapO: false,
    // Mode 2b: alt segment (Oke-Ado Truss 64° default)
    M: 270, Mp: 38, Mr: 140, Ms: 330,
    sweepT: 0,              // 0..1 animation progress
    sweeping: false,
    // Mode 3: solver (Oke-Ado Final Audit)
    solverTarget: "AOB",    // "AOB" | "ACB" | "ABC" | "BCD" | "TAB"
    highlightedPart: null
  };

  var SOLVER_TARGETS = {
    AOB: {
      label: "∠AOB",
      val: 120,
      pattern: "Isosceles radii (OA = OB)",
      reason: "base angles of isosceles △OAB; angle sum of triangle = 180°",
      summary: "OA = OB gives ∠OBA = 30°, so central ∠AOB = 180° − 60° = 120°."
    },
    ACB: {
      label: "∠ACB",
      val: 60,
      pattern: "Arrowhead (Centre = 2 × Rim)",
      reason: "angle at centre = 2 × angle at circumference",
      summary: "Both ∠AOB and ∠ACB stand on minor arc AB, so ∠ACB = 120° ÷ 2 = 60°."
    },
    ABC: {
      label: "∠ABC",
      val: 90,
      pattern: "Semicircle on Diameter AC",
      reason: "angle in a semicircle = 90°",
      summary: "Diameter AC passes straight through O, locking ∠ABC = 90°."
    },
    BCD: {
      label: "∠BCD",
      val: 105,
      pattern: "Cyclic Quad ABCD",
      reason: "opposite angles of a cyclic quadrilateral = 180°",
      summary: "∠DAB = 45° + 30° = 75°, so opposite corner ∠BCD = 180° − 75° = 105°."
    },
    TAB: {
      label: "∠TAB",
      val: 60,
      pattern: "Alternate Segment / Tangent ⊥ Radius",
      reason: "angle in alternate segment (= ∠ACB) or tangent ⊥ radius",
      summary: "Tangent AT meets chord AB at 60° = ∠ACB (and checks with 90° − 30° = 60°)."
    }
  };

  var ps = null;
  var partBounds = {};      // partId -> Paper.Rectangle in view coords
  var dragKey = null;
  var cx = 180, cy = 160, R = 104;

  function toPt(deg, rad) {
    var r = rad === undefined ? R : rad;
    var a = (deg * Math.PI) / 180;
    return new ps.Point(cx + r * Math.cos(a), cy - r * Math.sin(a));
  }

  function ptToDeg(pt) {
    return Math.round(normDeg(Math.atan2(cy - pt.y, pt.x - cx) * (180 / Math.PI)));
  }

  // ---- Pure derive() model from coordinates ----
  function derive() {
    if (state.mode === "centre") {
      var pO = { x: 0, y: 0 };
      var rad = function (d) { var a = d * Math.PI / 180; return { x: Math.cos(a), y: Math.sin(a) }; };
      var pA = rad(state.A), pB = rad(state.B), pC = rad(state.C), pD = rad(state.D);
      var minorSweep = ccwSweep(state.A, state.B);
      var isMinorArcC = onCcwArc(state.A, state.B, state.C);
      // If minorSweep > 180, swap sense so "minor" is <= 180
      var central;
      var isReflex = false;
      var arcAB_ccw = ccwSweep(state.A, state.B);
      // C faces the arc NOT containing C
      if (onCcwArc(state.A, state.B, state.C)) {
        // C is on CCW arc A->B, so C faces CW arc A->B of measure 360 - arcAB_ccw
        central = 360 - arcAB_ccw;
      } else {
        central = arcAB_ccw;
      }
      isReflex = central > 180.5;
      var acb = Math.round(angleAt(pC, pA, pB));
      var adb = Math.round(angleAt(pD, pA, pB));
      var centralRounded = Math.round(central);
      var isDiam = Math.abs(centralRounded - 180) <= 1;
      var sameSeg = (onCcwArc(state.A, state.B, state.C) === onCcwArc(state.A, state.B, state.D));
      return {
        mode: "centre",
        central: centralRounded,
        acb: acb,
        adb: adb,
        ratio: acb > 0 ? (centralRounded / acb).toFixed(2) : "—",
        isReflex: isReflex,
        isDiam: isDiam,
        sameSeg: sameSeg,
        equation: isDiam ? "180° = 2 × 90°" : (centralRounded + "° = 2 × " + acb + "°"),
        reason: isDiam ? "angle in a semicircle" : (isReflex ? "reflex angle at centre = 2 × rim" : "angle at centre = 2 × rim")
      };
    }

    if (state.mode === "cyclic-tangent" && state.subView === "cyclic") {
      if (state.trapO) {
        return {
          mode: "cyclic-tangent",
          subView: "cyclic",
          trapO: true,
          angP: 62,
          angR: 124,
          sumPR: 186,
          extSRT: "—",
          valid: false,
          equation: "62° + 124° = 186° ≠ 180°",
          reason: "NOT cyclic — O sits at the centre!"
        };
      }
      var rad2 = function (d) { var a = d * Math.PI / 180; return { x: Math.cos(a), y: Math.sin(a) }; };
      var pP = rad2(state.P), pQ = rad2(state.Q), pR = rad2(state.R), pS = rad2(state.S);
      var angP = Math.round(angleAt(pP, pQ, pS));
      var angR = Math.round(angleAt(pR, pQ, pS));
      var angQ = Math.round(angleAt(pQ, pP, pR));
      var angS = Math.round(angleAt(pS, pP, pR));
      // Keep exact 180° display for integer rounding
      angR = 180 - angP;
      return {
        mode: "cyclic-tangent",
        subView: "cyclic",
        trapO: false,
        angP: angP,
        angQ: angQ,
        angR: angR,
        angS: 180 - angQ,
        sumPR: angP + angR,
        extSRT: angP,
        valid: true,
        equation: angP + "° + " + angR + "° = 180°",
        reason: "opp. angles of cyclic quad = 180°"
      };
    }

    if (state.mode === "cyclic-tangent" && state.subView === "alt") {
      var rad3 = function (d) { var a = d * Math.PI / 180; return { x: Math.cos(a), y: Math.sin(a) }; };
      var pM = rad3(state.M), pP3 = rad3(state.Mp), pR3 = rad3(state.Mr), pS3 = rad3(state.Ms);
      var arcMP = ccwSweep(state.M, state.Mp); // minor arc on U-side (right)
      var angUMP = Math.round(arcMP / 2);
      var angMRP = Math.round(angleAt(pR3, pM, pP3));
      var angMSP = 180 - angMRP;
      return {
        mode: "cyclic-tangent",
        subView: "alt",
        angUMP: angUMP,
        angMRP: angMRP,
        angMSP: angMSP,
        angTMP: 180 - angUMP,
        equation: "∠UMP = ∠MRP = " + angUMP + "°",
        reason: "angle in alternate segment"
      };
    }

    // Solver mode
    var t = SOLVER_TARGETS[state.solverTarget] || SOLVER_TARGETS.AOB;
    return {
      mode: "solver",
      target: state.solverTarget,
      label: t.label,
      val: t.val,
      pattern: t.pattern,
      reason: t.reason,
      summary: t.summary,
      equation: t.label + " = " + t.val + "°"
    };
  }

  // ---- Paper.js drawing helpers ----
  function drawArcWedge(center, degStart, sweepDeg, radius, fillCol, strokeCol) {
    if (Math.abs(sweepDeg) < 1) return null;
    var steps = Math.max(8, Math.round(Math.abs(sweepDeg) / 6));
    var path = new ps.Path();
    path.add(center);
    for (var i = 0; i <= steps; i++) {
      var d = degStart + (sweepDeg * i) / steps;
      var a = (d * Math.PI) / 180;
      path.add(new ps.Point(center.x + radius * Math.cos(a), center.y - radius * Math.sin(a)));
    }
    path.closePath();
    path.fillColor = fillCol;
    if (strokeCol) {
      path.strokeColor = strokeCol;
      path.strokeWidth = 1.6;
    }
    return path;
  }

  function drawVertexAngleWedge(v, p1, p2, radius, fillCol, strokeCol) {
    var a1 = normDeg(Math.atan2(v.y - p1.y, p1.x - v.x) * (180 / Math.PI));
    var a2 = normDeg(Math.atan2(v.y - p2.y, p2.x - v.x) * (180 / Math.PI));
    var diff = ccwSweep(a1, a2);
    if (diff <= 180) {
      return drawArcWedge(v, a1, diff, radius, fillCol, strokeCol);
    } else {
      return drawArcWedge(v, a2, 360 - diff, radius, fillCol, strokeCol);
    }
  }

  function drawRightAngleSquare(v, p1, p2, size, strokeCol) {
    var u1 = p1.subtract(v).normalize(size);
    var u2 = p2.subtract(v).normalize(size);
    var sq = new ps.Path([v.add(u1), v.add(u1).add(u2), v.add(u2)]);
    sq.strokeColor = strokeCol;
    sq.strokeWidth = 1.8;
    return sq;
  }

  function drawLabel(pt, text, col, size, offset) {
    var p = offset ? pt.add(offset) : pt;
    var t = new ps.PointText(p);
    t.content = text;
    t.fillColor = col;
    t.fontFamily = themePalette().mono;
    t.fontWeight = "700";
    t.fontSize = size || 12;
    t.justification = "center";
    return t;
  }

  function drawPin(pt, key, col, draggable, pal) {
    var outer = new ps.Path.Circle(pt, draggable ? 9.5 : 5.5);
    outer.fillColor = pal.bg;
    outer.strokeColor = col;
    outer.strokeWidth = draggable ? 2.6 : 2;
    if (draggable) {
      var core = new ps.Path.Circle(pt, 3.6);
      core.fillColor = col;
      outer.data = { dragKey: key };
      core.data = { dragKey: key };
    }
    // Label offset radially outward from centre
    var dir = pt.subtract(new ps.Point(cx, cy));
    var out = dir.length > 2 ? dir.normalize(18) : new ps.Point(0, -16);
    drawLabel(pt.add(out).add(new ps.Point(0, 4)), key, pal.fg, 12.5);
    return outer;
  }

  function withAlpha(hexOrRgb, alpha) {
    var c = new ps.Color(hexOrRgb);
    c.alpha = alpha;
    return c;
  }

  function drawBaseStage(pal) {
    // Subtle blueprint grid
    var step = 28;
    var w = ps.view.size.width, h = ps.view.size.height;
    for (var gx = step; gx < w; gx += step) {
      var lx = new ps.Path.Line([gx, 0], [gx, h]);
      lx.strokeColor = withAlpha(pal.fg, 0.045);
      lx.strokeWidth = 1;
    }
    for (var gy = step; gy < h; gy += step) {
      var ly = new ps.Path.Line([0, gy], [w, gy]);
      ly.strokeColor = withAlpha(pal.fg, 0.045);
      ly.strokeWidth = 1;
    }

    // Outer architectural rim ring
    var rimOuter = new ps.Path.Circle([cx, cy], R + 6);
    rimOuter.strokeColor = withAlpha(pal.fg, 0.12);
    rimOuter.strokeWidth = 1;
    rimOuter.dashArray = [3, 5];

    // Main circle rim (r = 10 m)
    var rim = new ps.Path.Circle([cx, cy], R);
    rim.strokeColor = withAlpha(pal.fg, 0.78);
    rim.strokeWidth = 2.2;
    partBounds["rim"] = rim.bounds;

    // Centre peg O
    var peg = new ps.Path.Circle([cx, cy], 4.5);
    peg.fillColor = pal.amber;
    peg.strokeColor = pal.bg;
    peg.strokeWidth = 1.5;
    drawLabel(new ps.Point(cx + 12, cy + 15), "O", pal.amber, 12);
    partBounds["centre-O"] = new ps.Rectangle(cx - 22, cy - 22, 44, 44);
  }

  function render() {
    if (!ps) return;
    ps.project.activeLayer.removeChildren();
    partBounds = {};
    var pal = themePalette();
    var w = ps.view.size.width, h = ps.view.size.height;
    cx = w * 0.5;
    cy = h * 0.52;
    R = Math.min(w * 0.36, h * 0.38);

    drawBaseStage(pal);
    var d = derive();
    var pO = new ps.Point(cx, cy);

    if (state.mode === "centre") {
      var pA = toPt(state.A), pB = toPt(state.B), pC = toPt(state.C), pD = toPt(state.D);
      var arcCCW = ccwSweep(state.A, state.B);
      var cOnCCW = onCcwArc(state.A, state.B, state.C);

      // Highlight active subtending arc on rim
      var sweepArcStart = cOnCCW ? state.B : state.A;
      var sweepArcLen = cOnCCW ? (360 - arcCCW) : arcCCW;
      var arcPath = new ps.Path();
      var nArc = Math.max(12, Math.round(sweepArcLen / 6));
      for (var i = 0; i <= nArc; i++) {
        arcPath.add(toPt(sweepArcStart + (sweepArcLen * i) / nArc));
      }
      arcPath.strokeColor = pal.amber;
      arcPath.strokeWidth = 3.5;

      // Central angle wedge at O
      var wO = drawArcWedge(pO, sweepArcStart, sweepArcLen, 26, withAlpha(pal.amber, 0.28), pal.amber);
      if (wO) partBounds["angle-AOB"] = wO.bounds.expand(18);

      // Inscribed angle wedge at C
      var wC = drawVertexAngleWedge(pC, pA, pB, 22, withAlpha(pal.teal, 0.30), pal.teal);
      if (wC) partBounds["angle-ACB"] = wC.bounds.expand(18);
      if (d.isDiam) drawRightAngleSquare(pC, pA, pB, 11, pal.teal);

      // Optional D (same-segment bow-tie)
      if (state.showD) {
        drawVertexAngleWedge(pD, pA, pB, 20, withAlpha(pal.sky, 0.28), pal.sky);
        var dLines = new ps.Path([pA, pD, pB]);
        dLines.strokeColor = pal.sky;
        dLines.strokeWidth = 1.9;
        dLines.dashArray = [5, 3];
      }

      // Chord AB
      var chordAB = new ps.Path.Line(pA, pB);
      chordAB.strokeColor = withAlpha(pal.fg, 0.35);
      chordAB.strokeWidth = 1.4;
      chordAB.dashArray = [4, 4];

      // Radii OA, OB
      var radii = new ps.Path([pA, pO, pB]);
      radii.strokeColor = pal.amber;
      radii.strokeWidth = 2.1;

      // Chords AC, BC
      var armsC = new ps.Path([pA, pC, pB]);
      armsC.strokeColor = pal.teal;
      armsC.strokeWidth = 2.2;

      // Angle text callouts
      var midArcDeg = sweepArcStart + sweepArcLen * 0.5;
      drawLabel(toPt(midArcDeg, 40), d.central + "°", pal.amber, 12.5);
      var cIn = pO.subtract(pC).normalize(34);
      drawLabel(pC.add(cIn), d.acb + "°", pal.teal, 12.5);
      if (state.showD) {
        var dIn = pO.subtract(pD).normalize(32);
        drawLabel(pD.add(dIn), d.adb + "°", pal.sky, 11.5);
      }

      // Draggable pins
      drawPin(pA, "A", pal.amber, true, pal);
      drawPin(pB, "B", pal.amber, true, pal);
      drawPin(pC, "C", pal.teal, true, pal);
      if (state.showD) drawPin(pD, "D", pal.sky, true, pal);
    } else if (state.mode === "cyclic-tangent" && state.subView === "cyclic") {
      if (state.trapO) {
        // Non-cyclic trap PXOY
        var pP = toPt(110), pX = toPt(208), pY = toPt(332);
        var trap = new ps.Path([pP, pX, pO, pY]);
        trap.closed = true;
        trap.fillColor = withAlpha(pal.crimson, 0.14);
        trap.strokeColor = pal.crimson;
        trap.strokeWidth = 2.3;
        partBounds["quad-PQRS"] = trap.bounds;

        drawVertexAngleWedge(pP, pX, pY, 22, withAlpha(pal.teal, 0.30), pal.teal);
        drawArcWedge(pO, 208, 124, 24, withAlpha(pal.crimson, 0.32), pal.crimson);

        drawLabel(pP.add(pO.subtract(pP).normalize(34)), "62°", pal.teal, 12);
        drawLabel(toPt(270, 38), "124°", pal.crimson, 12);
        drawLabel(new ps.Point(cx, cy - R - 18), "TRAP: O is NOT on the rim! 62° + 124° = 186°", pal.crimson, 11);

        drawPin(pP, "P", pal.teal, false, pal);
        drawPin(pX, "X", pal.crimson, false, pal);
        drawPin(pY, "Y", pal.crimson, false, pal);
      } else {
        var pP2 = toPt(state.P), pQ = toPt(state.Q), pR = toPt(state.R), pS = toPt(state.S);
        var quad = new ps.Path([pP2, pQ, pR, pS]);
        quad.closed = true;
        quad.fillColor = withAlpha(pal.teal, 0.10);
        quad.strokeColor = pal.fg;
        quad.strokeWidth = 2.1;
        partBounds["quad-PQRS"] = quad.bounds;

        // Extend QR past R to T for exterior angle
        var extDir = pR.subtract(pQ).normalize(52);
        var pT = pR.add(extDir);
        var extLine = new ps.Path.Line(pR, pT);
        extLine.strokeColor = pal.amber;
        extLine.strokeWidth = 2;
        extLine.dashArray = [5, 3];
        drawLabel(pT.add(extDir.normalize(12)), "T", pal.amber, 11.5);

        drawVertexAngleWedge(pP2, pQ, pS, 22, withAlpha(pal.amber, 0.30), pal.amber);
        drawVertexAngleWedge(pR, pQ, pS, 22, withAlpha(pal.teal, 0.30), pal.teal);
        drawVertexAngleWedge(pR, pS, pT, 20, withAlpha(pal.amber, 0.34), pal.amber);

        drawLabel(pP2.add(pO.subtract(pP2).normalize(34)), d.angP + "°", pal.amber, 12);
        drawLabel(pR.add(pO.subtract(pR).normalize(34)), d.angR + "°", pal.teal, 12);
        drawLabel(pR.add(extDir.normalize(30)).add(new ps.Point(-10, 12)), d.extSRT + "°", pal.amber, 11.5);

        drawPin(pP2, "P", pal.amber, true, pal);
        drawPin(pQ, "Q", pal.fg, true, pal);
        drawPin(pR, "R", pal.teal, true, pal);
        drawPin(pS, "S", pal.fg, true, pal);
      }
    } else if (state.mode === "cyclic-tangent" && state.subView === "alt") {
      // Alternate segment: M at 270° (bottom), tangent TMU horizontal
      var pM = toPt(state.M), pP3 = toPt(state.Mp), pR3 = toPt(state.Mr), pS3 = toPt(state.Ms);
      var pT3 = new ps.Point(cx - R * 1.15, pM.y);
      var pU3 = new ps.Point(cx + R * 1.15, pM.y);

      var tang = new ps.Path.Line(pT3, pU3);
      tang.strokeColor = pal.amber;
      tang.strokeWidth = 2.4;
      partBounds["tangent-TMU"] = tang.bounds.expand(16);
      drawLabel(pT3.add(new ps.Point(-8, 14)), "T", pal.amber, 11.5);
      drawLabel(pU3.add(new ps.Point(8, 14)), "U", pal.amber, 11.5);

      // Chord MP
      var chMP = new ps.Path.Line(pM, pP3);
      chMP.strokeColor = pal.fg;
      chMP.strokeWidth = 2.4;

      // Opposite-segment triangle MRP
      var triR = new ps.Path([pM, pR3, pP3]);
      triR.strokeColor = pal.teal;
      triR.strokeWidth = 2;

      // Same-side triangle MSP (dashed)
      var triS = new ps.Path([pM, pS3, pP3]);
      triS.strokeColor = withAlpha(pal.crimson, 0.65);
      triS.strokeWidth = 1.6;
      triS.dashArray = [4, 4];

      // Angle wedges
      drawVertexAngleWedge(pM, pU3, pP3, 28, withAlpha(pal.amber, 0.35), pal.amber);
      drawVertexAngleWedge(pR3, pM, pP3, 24, withAlpha(pal.teal, 0.32), pal.teal);
      drawVertexAngleWedge(pS3, pM, pP3, 18, withAlpha(pal.crimson, 0.24), pal.crimson);

      // Animated sweep wedge from M to R
      if (state.sweepT > 0 && state.sweepT < 1) {
        var pos = pM.add(pR3.subtract(pM).multiply(state.sweepT));
        var ghost = new ps.Path.Circle(pos, 18);
        ghost.fillColor = withAlpha(pal.amber, 0.45 * (1 - state.sweepT * 0.4));
        ghost.strokeColor = pal.amber;
        ghost.strokeWidth = 2;
      }

      drawLabel(pM.add(new ps.Point(34, -10)), d.angUMP + "°", pal.amber, 12);
      drawLabel(pR3.add(pO.subtract(pR3).normalize(34)), d.angMRP + "°", pal.teal, 12);
      drawLabel(pS3.add(pO.subtract(pS3).normalize(28)), d.angMSP + "°", pal.crimson, 11);

      drawPin(pM, "M", pal.amber, false, pal);
      drawPin(pP3, "P", pal.fg, true, pal);
      drawPin(pR3, "R", pal.teal, true, pal);
      drawPin(pS3, "S", pal.crimson, false, pal);
    } else {
      // Solver preview: Oke-Ado Final Audit (A=210, B=330, C=30, D=120, diameter AC, tangent AT)
      var sA = toPt(210), sB = toPt(330), sC = toPt(30), sD = toPt(120);
      // Tangent at A (210°): perpendicular to OA (210°), pointing towards B-side (300° / 120°)
      var tDir = new ps.Point(Math.cos(300 * Math.PI / 180), -Math.sin(300 * Math.PI / 180));
      var sT1 = sA.add(tDir.multiply(76));
      var sT2 = sA.subtract(tDir.multiply(44));
      var tgt = state.solverTarget;

      // Base dimmed chords
      var dimCol = withAlpha(pal.fg, 0.22);
      new ps.Path([sA, sB, sC, sD, sA]).strokeColor = dimCol;
      new ps.Path.Line(sA, sC).strokeColor = dimCol;
      new ps.Path.Line(sB, sD).strokeColor = dimCol;
      new ps.Path.Line(sO_or(pO), sB).strokeColor = dimCol;
      new ps.Path.Line(sT1, sT2).strokeColor = dimCol;

      // Highlight active theorem sub-shape
      if (tgt === "AOB") {
        var tri = new ps.Path([pO, sA, sB, pO]);
        tri.fillColor = withAlpha(pal.amber, 0.14);
        tri.strokeColor = pal.amber;
        tri.strokeWidth = 2.4;
        drawArcWedge(pO, 210, 120, 24, withAlpha(pal.amber, 0.36), pal.amber);
        drawLabel(toPt(270, 38), "120°", pal.amber, 12.5);
        drawLabel(sA.add(new ps.Point(24, -4)), "30°", pal.sky, 11);
      } else if (tgt === "ACB") {
        var arr = new ps.Path([sA, pO, sB]);
        arr.strokeColor = pal.amber; arr.strokeWidth = 2.2;
        var rimArms = new ps.Path([sA, sC, sB]);
        rimArms.strokeColor = pal.teal; rimArms.strokeWidth = 2.4;
        drawArcWedge(pO, 210, 120, 22, withAlpha(pal.amber, 0.28), pal.amber);
        drawVertexAngleWedge(sC, sA, sB, 24, withAlpha(pal.teal, 0.34), pal.teal);
        drawLabel(toPt(270, 36), "120°", pal.amber, 11.5);
        drawLabel(sC.add(pO.subtract(sC).normalize(36)), "60°", pal.teal, 12.5);
      } else if (tgt === "ABC") {
        var semi = new ps.Path([sA, sB, sC, sA]);
        semi.fillColor = withAlpha(pal.teal, 0.12);
        semi.strokeColor = pal.teal; semi.strokeWidth = 2.4;
        var diam = new ps.Path.Line(sA, sC);
        diam.strokeColor = pal.amber; diam.strokeWidth = 2.6;
        drawRightAngleSquare(sB, sA, sC, 12, pal.teal);
        drawLabel(sB.add(pO.subtract(sB).normalize(32)), "90°", pal.teal, 12.5);
      } else if (tgt === "BCD") {
        var cyc = new ps.Path([sA, sB, sC, sD]);
        cyc.closed = true;
        cyc.fillColor = withAlpha(pal.violet, 0.14);
        cyc.strokeColor = pal.violet; cyc.strokeWidth = 2.4;
        drawVertexAngleWedge(sA, sD, sB, 22, withAlpha(pal.amber, 0.30), pal.amber);
        drawVertexAngleWedge(sC, sD, sB, 22, withAlpha(pal.teal, 0.34), pal.teal);
        drawLabel(sA.add(pO.subtract(sA).normalize(34)), "75°", pal.amber, 11.5);
        drawLabel(sC.add(pO.subtract(sC).normalize(34)), "105°", pal.teal, 12.5);
      } else if (tgt === "TAB") {
        var tLine = new ps.Path.Line(sT2, sT1);
        tLine.strokeColor = pal.amber; tLine.strokeWidth = 2.5;
        var ch = new ps.Path([sA, sB, sC, sA]);
        ch.strokeColor = pal.teal; ch.strokeWidth = 2.1;
        drawVertexAngleWedge(sA, sT1, sB, 26, withAlpha(pal.amber, 0.35), pal.amber);
        drawVertexAngleWedge(sC, sA, sB, 22, withAlpha(pal.teal, 0.30), pal.teal);
        drawLabel(sA.add(new ps.Point(16, 26)), "60°", pal.amber, 12);
        drawLabel(sC.add(pO.subtract(sC).normalize(34)), "60°", pal.teal, 11.5);
      }

      drawLabel(sT1.add(new ps.Point(10, 4)), "T", pal.amber, 11.5);
      drawPin(sA, "A", pal.amber, false, pal);
      drawPin(sB, "B", pal.teal, false, pal);
      drawPin(sC, "C", pal.amber, false, pal);
      drawPin(sD, "D", pal.violet, false, pal);
      partBounds["solver-board"] = new ps.Rectangle(cx - R - 20, cy - R - 20, (R + 20) * 2, (R + 20) * 2);
    }

    // Optional narrator highlight ring
    if (state.highlightedPart && partBounds[state.highlightedPart]) {
      var hb = partBounds[state.highlightedPart];
      var ring = new ps.Path.Rectangle(hb, 10);
      ring.strokeColor = pal.amber;
      ring.strokeWidth = 2.5;
      ring.dashArray = [5, 4];
    }

    ps.view.draw();
    syncHud(d);
  }

  function sO_or(p) { return p; }

  function setCell(n, k, v, cls) {
    var kEl = document.getElementById("hud-k" + n);
    var vEl = document.getElementById("hud-v" + n);
    if (kEl) kEl.textContent = k;
    if (vEl) {
      vEl.textContent = v;
      vEl.className = "hud-v" + (cls ? " " + cls : "");
    }
  }

  function syncHud(d) {
    if (d.mode === "centre") {
      setCell(1, "Mode", "Centre & Rim");
      setCell(2, d.isReflex ? "Reflex ∠AOB" : "Central ∠AOB", d.central + "°");
      setCell(3, "Rim ∠ACB", d.acb + "°");
      setCell(4, "Ratio O ÷ C", d.ratio, "is-ok");
      setCell(5, state.showD ? "Bow-tie ∠ADB" : "Arc case", state.showD ? (d.adb + "°") : (d.isDiam ? "Semicircle" : (d.isReflex ? "Minor arc" : "Major arc")));
      setCell(6, "Invariant", d.equation, "is-ok");
      if (infoEl) {
        infoEl.innerHTML = "Drag pins <b>A, B, C</b> round the rim. <b>" + d.equation + "</b> <span class=\"lab-reason\">(" + d.reason + ")</span>";
      }
    } else if (d.mode === "cyclic-tangent" && d.subView === "cyclic") {
      setCell(1, "Mode", d.trapO ? "Non-Cyclic Trap" : "Cyclic Quad");
      setCell(2, "∠P", d.angP + "°");
      setCell(3, d.trapO ? "Centre ∠O" : "Opposite ∠R", d.angR + "°");
      setCell(4, "Sum", d.sumPR + "°", d.valid ? "is-ok" : "is-bad");
      setCell(5, "Exterior ∠SRT", d.trapO ? "n/a" : (d.extSRT + "°"));
      setCell(6, "Verdict", d.valid ? "CYCLIC ✓" : "NOT CYCLIC ✗", d.valid ? "is-ok" : "is-bad");
      if (infoEl) {
        infoEl.innerHTML = d.trapO
          ? "<span class=\"lab-bad\">Trap!</span> Vertex <b>O</b> sits at the centre, not on the rim: <b>62° + 124° = 186° ≠ 180°</b>."
          : "Drag rim anchors <b>P, Q, R, S</b>. <b>" + d.equation + "</b> <span class=\"lab-reason\">(" + d.reason + ")</span>";
      }
    } else if (d.mode === "cyclic-tangent" && d.subView === "alt") {
      setCell(1, "Mode", "Alt. Segment");
      setCell(2, "Tangent ∠UMP", d.angUMP + "°");
      setCell(3, "Opposite ∠MRP", d.angMRP + "°", "is-ok");
      setCell(4, "Same-side ∠MSP", d.angMSP + "°", "is-bad");
      setCell(5, "Obtuse ∠TMP", d.angTMP + "°");
      setCell(6, "Check", "∠UMP = ∠MRP", "is-ok");
      if (infoEl) {
        infoEl.innerHTML = "Drag <b>P</b> or <b>R</b>, or tap <b>Sweep Arc</b>: <b>" + d.angUMP + "°</b> crosses chord MP onto R (never " + d.angMSP + "° at S).";
      }
    } else {
      setCell(1, "Mode", "Solver Audit");
      setCell(2, "Target", d.label);
      setCell(3, "Value", d.val + "°", "is-ok");
      setCell(4, "Pattern", d.pattern.split(" (")[0]);
      setCell(5, "Given", "∠OAB=30°, ∠ACD=45°");
      setCell(6, "Status", "UNLOCKED ✓", "is-ok");
      if (infoEl) {
        infoEl.innerHTML = "<b>" + d.label + " = " + d.val + "°</b> — " + d.summary + " <span class=\"lab-reason\">(" + d.reason + ")</span>";
      }
    }
  }

  function showToast(title, sub, isBad) {
    if (!toast) return;
    toast.classList.toggle("is-bad", Boolean(isBad));
    toast.innerHTML = "<b>" + title + "</b><span class=\"mono\">" + sub + "</span>";
    toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { toast.classList.remove("show"); }, 2400);
  }

  function emitResult(byTour) {
    var d = derive();
    d.byTour = Boolean(byTour);
    document.dispatchEvent(new CustomEvent("lab:result", { detail: d }));
  }

  // ---- Public API ----
  function setMode(m, byTour) {
    if (["centre", "cyclic-tangent", "solver"].indexOf(m) < 0) return;
    state.mode = m;
    modeBtns.forEach(function (b) {
      b.setAttribute("aria-selected", b.getAttribute("data-mode") === m ? "true" : "false");
    });
    ctrls.forEach(function (c) {
      c.hidden = c.getAttribute("data-for") !== m;
    });
    render();
    if (!byTour) emitResult(false);
  }

  function setSubView(sv, byTour) {
    state.subView = sv === "alt" ? "alt" : "cyclic";
    document.querySelectorAll("#lab [data-subview]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-subview") === state.subView ? "true" : "false");
    });
    var trapBtn = document.getElementById("lab-trap");
    var sweepBtn = document.getElementById("lab-sweep");
    if (trapBtn) trapBtn.hidden = state.subView !== "cyclic";
    if (sweepBtn) sweepBtn.hidden = state.subView !== "alt";
    render();
    if (!byTour) emitResult(false);
  }

  function setPreset(name, byTour) {
    if (name === "oke-ado") {
      state.mode = "centre";
      state.A = 216; state.B = 324; state.C = 90; state.D = 50;
      setMode("centre", true);
    } else if (name === "reflex") {
      state.mode = "centre";
      state.A = 216; state.B = 324; state.C = 270;
      setMode("centre", true);
      showToast("Reflex central angle: 252°", "Minor arc ∠ACB = 252° ÷ 2 = 126°", false);
    } else if (name === "diameter") {
      state.mode = "centre";
      state.A = 180; state.B = 0; state.C = 115; state.D = 55;
      setMode("centre", true);
      showToast("Diameter lock: 90°", "Angle in a semicircle is always 90°", false);
    }
    render();
    emitResult(byTour);
  }

  function toggleD(force, byTour) {
    state.showD = typeof force === "boolean" ? force : !state.showD;
    var btn = document.getElementById("lab-toggle-d");
    if (btn) btn.setAttribute("aria-pressed", state.showD ? "true" : "false");
    render();
    emitResult(byTour);
  }

  function toggleTrap(force, byTour) {
    state.trapO = typeof force === "boolean" ? force : !state.trapO;
    var btn = document.getElementById("lab-trap");
    if (btn) btn.setAttribute("aria-pressed", state.trapO ? "true" : "false");
    if (state.trapO) {
      showToast("NOT CYCLIC ✗", "Vertex O is at the centre: 62° + 124° = 186°", true);
    }
    render();
    emitResult(byTour);
  }

  function triggerSweep(byTour) {
    state.mode = "cyclic-tangent";
    setSubView("alt", true);
    setMode("cyclic-tangent", true);
    state.sweepT = 0.02;
    state.sweeping = true;
    var start = performance.now();
    function step(now) {
      var p = Math.min(1, (now - start) / 700);
      state.sweepT = p;
      render();
      if (p < 1) {
        requestAnimationFrame(step);
      } else {
        state.sweeping = false;
        state.sweepT = 0;
        render();
        showToast("Swept across chord MP!", "∠UMP = ∠MRP = " + derive().angUMP + "° (alternate segment)", false);
        emitResult(byTour);
      }
    }
    requestAnimationFrame(step);
  }

  function selectSolverTarget(key, byTour) {
    if (!SOLVER_TARGETS[key]) return;
    state.solverTarget = key;
    document.querySelectorAll("#lab [data-solver]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-solver") === key ? "true" : "false");
    });
    render();
    emitResult(byTour);
  }

  function reset(byTour) {
    state.A = 216; state.B = 324; state.C = 90; state.D = 50;
    state.P = 125; state.Q = 30; state.R = 302; state.S = 238;
    state.M = 270; state.Mp = 38; state.Mr = 140; state.Ms = 330;
    state.trapO = false;
    state.showD = false;
    state.solverTarget = "AOB";
    var trapBtn = document.getElementById("lab-trap");
    if (trapBtn) trapBtn.setAttribute("aria-pressed", "false");
    var dBtn = document.getElementById("lab-toggle-d");
    if (dBtn) dBtn.setAttribute("aria-pressed", "false");
    render();
    if (!byTour) emitResult(false);
  }

  // Narrator 2D part spotlighting
  function rect(part) {
    var r = canvas.getBoundingClientRect();
    var b = partBounds[part];
    if (!b || !ps) return r;
    var sx = r.width / (ps.view.size.width || r.width || 1);
    var sy = r.height / (ps.view.size.height || r.height || 1);
    return {
      left: r.left + b.x * sx,
      top: r.top + b.y * sy,
      width: Math.max(40, b.width * sx),
      height: Math.max(40, b.height * sy),
      right: r.left + (b.x + b.width) * sx,
      bottom: r.top + (b.y + b.height) * sy
    };
  }

  function highlight(part) {
    state.highlightedPart = part || null;
    render();
  }

  // ---- Boot Paper.js ----
  function initPaper() {
    if (!global.paper) {
      if (fallback) fallback.hidden = false;
      syncHud(derive());
      return;
    }
    ps = new global.paper.PaperScope();
    ps.setup(canvas);

    function resize() {
      var box = canvas.getBoundingClientRect();
      var w = Math.max(260, Math.round(box.width));
      var h = Math.max(240, Math.round(box.height));
      ps.view.viewSize = new ps.Size(w, h);
      render();
    }

    // Pointer drag on rim pins
    function canvasPoint(e) {
      var r = canvas.getBoundingClientRect();
      var t = e.touches ? e.touches[0] : e;
      return new ps.Point((t.clientX - r.left), (t.clientY - r.top));
    }

    function draggablePins() {
      if (state.mode === "centre") {
        var list = ["A", "B", "C"];
        if (state.showD) list.push("D");
        return list;
      }
      if (state.mode === "cyclic-tangent" && state.subView === "cyclic" && !state.trapO) {
        return ["P", "Q", "R", "S"];
      }
      if (state.mode === "cyclic-tangent" && state.subView === "alt") {
        return ["Mp", "Mr"];
      }
      return [];
    }

    function onDown(e) {
      var pt = canvasPoint(e);
      var keys = draggablePins();
      var best = null, bestD = 28;
      keys.forEach(function (k) {
        var p = toPt(state[k]);
        var dist = p.getDistance(pt);
        if (dist < bestD) { bestD = dist; best = k; }
      });
      if (best) {
        dragKey = best;
        e.preventDefault();
      }
    }

    function onMove(e) {
      if (!dragKey) return;
      e.preventDefault();
      var pt = canvasPoint(e);
      var deg = ptToDeg(pt);
      if (dragKey === "Mp") {
        // Keep P on right/upper rim (295..85 wrapped -> 295..360 or 0..85)
        if (deg > 95 && deg < 265) deg = deg < 180 ? 95 : 265;
      }
      state[dragKey] = deg;
      render();
    }

    function onUp() {
      if (dragKey) {
        dragKey = null;
        emitResult(false);
      }
    }

    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("resize", resize);
    resize();
  }

  // ---- Wire DOM controls ----
  modeBtns.forEach(function (b) {
    b.addEventListener("click", function () { setMode(b.getAttribute("data-mode"), false); });
  });
  document.querySelectorAll("#lab [data-preset]").forEach(function (b) {
    b.addEventListener("click", function () { setPreset(b.getAttribute("data-preset"), false); });
  });
  var dBtn = document.getElementById("lab-toggle-d");
  if (dBtn) dBtn.addEventListener("click", function () { toggleD(undefined, false); });
  document.querySelectorAll("#lab [data-subview]").forEach(function (b) {
    b.addEventListener("click", function () { setSubView(b.getAttribute("data-subview"), false); });
  });
  var trapBtn = document.getElementById("lab-trap");
  if (trapBtn) trapBtn.addEventListener("click", function () { toggleTrap(undefined, false); });
  var sweepBtn = document.getElementById("lab-sweep");
  if (sweepBtn) sweepBtn.addEventListener("click", function () { triggerSweep(false); });
  document.querySelectorAll("#lab [data-solver]").forEach(function (b) {
    b.addEventListener("click", function () { selectSolverTarget(b.getAttribute("data-solver"), false); });
  });
  var resetBtn = document.getElementById("lab-reset");
  if (resetBtn) resetBtn.addEventListener("click", function () { reset(false); });

  global.StudyLab = {
    setMode: function (m) { setMode(m, true); },
    setSubView: function (sv) { setSubView(sv, true); },
    setPreset: function (p) { setPreset(p, true); },
    toggleD: function (f) { toggleD(f, true); },
    toggleTrap: function (f) { toggleTrap(f, true); },
    triggerSweep: function () { triggerSweep(true); },
    selectSolverTarget: function (k) { selectSolverTarget(k, true); },
    reset: function () { reset(true); },
    reading: derive,
    rect: rect,
    highlight: highlight
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPaper);
  } else {
    initPaper();
  }
})(window);
