/* ============================================================================
   StudyPipe Kit · circle-theorems-2d (v1)
   Parametric 2D Paper.js Circle Theorems Engine (CLAUDE.md Rule 5b)
   Classic offline script exposing window.CircleTheorems2D.
   - Each instance owns an isolated new paper.PaperScope() (safe multi-canvas).
   - Every angle & length is computed live via derive() from coordinates.
   - Theme tokens read at draw time via getComputedStyle(document.documentElement).
   - 14 modes: 7 benches + 7 proof zooms for Lessons 01–07.
   ============================================================================ */
(function (global) {
  "use strict";

  var DEG = Math.PI / 180;
  var RAD = 180 / Math.PI;

  var MODES = [
    "parts-chords", "angle-centre", "cyclic-quad", "tangent-kite",
    "alt-segment", "intersecting-chords", "solver",
    "chord-proof", "theorem1-proof", "cyclic-proof", "tangent-proof",
    "alt-proof", "chords-proof", "auxiliary-clinic"
  ];

  // ---------- Pure Geometry Math Helpers (y-up polar: 0=right, 90=top, 180=left, 270=bottom) ----------
  function normDeg(d) {
    var r = d % 360;
    return r < 0 ? r + 360 : r;
  }

  function ccwSweep(a, b) {
    return normDeg(b - a);
  }

  function onCcwArc(a, b, p, eps) {
    var e = eps == null ? 1.5 : eps;
    var ab = ccwSweep(a, b);
    var ap = ccwSweep(a, p);
    return ap > e && ap < ab - e;
  }

  function unitPt(deg) {
    var a = deg * DEG;
    return { x: Math.cos(a), y: Math.sin(a) };
  }

  function dist2(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  function angleBetween(ax, ay, bx, by) {
    var la = Math.hypot(ax, ay);
    var lb = Math.hypot(bx, by);
    if (la < 1e-9 || lb < 1e-9) return 0;
    var c = Math.max(-1, Math.min(1, (ax * bx + ay * by) / (la * lb)));
    return Math.acos(c) * RAD;
  }

  function angleAt(v, p1, p2) {
    return angleBetween(p1.x - v.x, p1.y - v.y, p2.x - v.x, p2.y - v.y);
  }

  function round1(x) {
    return Math.round(x * 10) / 10;
  }

  function round2(x) {
    return Math.round(x * 100) / 100;
  }

  function fmt1(x) {
    return round1(x).toFixed(1);
  }

  // Intersect line through P in direction (dx, dy) with circle centred at (0,0) radius r
  function lineCircle(px, py, dx, dy, r) {
    var a = dx * dx + dy * dy;
    var b = 2 * (px * dx + py * dy);
    var c = px * px + py * py - r * r;
    var disc = b * b - 4 * a * c;
    if (disc < 0) return null;
    var s = Math.sqrt(disc);
    var t1 = (-b - s) / (2 * a);
    var t2 = (-b + s) / (2 * a);
    return {
      t1: t1,
      t2: t2,
      p1: { x: px + t1 * dx, y: py + t1 * dy },
      p2: { x: px + t2 * dx, y: py + t2 * dy }
    };
  }

  // ---------- Theme Tokens ----------
  function cssVar(name, fb) {
    try {
      var v = getComputedStyle(document.documentElement).getPropertyValue(name);
      if (v && v.trim()) return v.trim();
    } catch (_) {}
    return fb;
  }

  function readPalette() {
    return {
      bg: cssVar("--ink-950", "#0b1530"),
      bg2: cssVar("--ink-900", "#0f1b3b"),
      fg: cssVar("--fg", "#f2f5fb"),
      fgSoft: cssVar("--fg-soft", "#cfd8ea"),
      muted: cssVar("--muted", "#93a0bd"),
      line: cssVar("--line-strong", "rgba(200,215,255,0.22)"),
      amber: cssVar("--amber", "#f3b23a"),
      teal: cssVar("--teal", "#5ad1c0"),
      crimson: cssVar("--crimson", "#c8281e"),
      sky: cssVar("--sky", "#8fb6ff"),
      violet: cssVar("--violet", "#a3a6ff"),
      ok: cssVar("--ok", "#1b7f52"),
      lime: cssVar("--lime", "#bfe36f"),
      mono: cssVar("--font-mono", "ui-monospace, monospace"),
      body: cssVar("--font-body", "system-ui, sans-serif")
    };
  }

  // ---------- Solver Presets (all angles derived from coordinates) ----------
  function buildSolverModel(preset) {
    if (preset === "centre-cyclic") {
      // L07 Ex1: K=202, L=338 (arc KL = 136 -> KOL=136, KNL=68), M=48 (arc LM=70 -> LNM=35), N=126 (arc MN=78 -> NKM=39)
      var pK = unitPt(202), pL = unitPt(338), pM = unitPt(48), pN = unitPt(126);
      var angKNL = Math.round(angleAt(pN, pK, pL));
      var angLNM = Math.round(angleAt(pN, pL, pM));
      var angKNM = angKNL + angLNM;
      var angKLM = Math.round(angleAt(pL, pK, pM));
      var angMKL = Math.round(angleAt(pK, pM, pL));
      var angNKM = Math.round(angleAt(pK, pN, pM));
      var angLMN = Math.round(angleAt(pM, pL, pN));
      return {
        preset: "centre-cyclic",
        title: "2. Centre + Cyclic Bow-Tie",
        givens: "∠KOL = 136°, ∠LNM = 35°, ∠NKM = 39°",
        pts: { K: 202, L: 338, M: 48, N: 126 },
        targets: [
          { key: "KNL", label: "∠KNL", val: angKNL, pattern: "Arrowhead (Centre = 2 × Rim)", reasonKey: "centre-2x", reasonText: "angle at centre = 2 × angle at circumference", hint: "∠KOL = 136° and ∠KNL both stand on minor arc KL." },
          { key: "KLM", label: "∠KLM", val: angKLM, pattern: "Cyclic Quad KLMN", reasonKey: "cyclic-opp", reasonText: "opposite angles of a cyclic quadrilateral = 180°", hint: "Whole corner ∠KNM = " + angKNL + "° + 35° = " + angKNM + "°; opposite ∠KLM = 180° − " + angKNM + "°." },
          { key: "MKL", label: "∠MKL", val: angMKL, pattern: "Bow-Tie (Same Segment)", reasonKey: "same-seg", reasonText: "angles in the same segment", hint: "∠MKL and ∠LNM both stand on chord LM on the same side." },
          { key: "LMN", label: "∠LMN", val: angLMN, pattern: "Cyclic Quad KLMN", reasonKey: "cyclic-opp", reasonText: "opposite angles of a cyclic quadrilateral = 180°", hint: "Whole corner ∠NKL = 39° + 35° = 74°; opposite ∠LMN = 180° − 74°." }
        ]
      };
    }

    if (preset === "reflex-tangent") {
      // L07 Ex2: E=204, G=336 (minor arc 132, reflex 228), F=100, H=276 (arc EH=72 -> EGH=36), tangent at G
      var pE = unitPt(204), pG = unitPt(336), pF = unitPt(100), pH = unitPt(276);
      var angEFG = Math.round(angleAt(pF, pE, pG));
      var angOEG = Math.round(angleAt(pE, { x: 0, y: 0 }, pG));
      var angTGE = 90 - angOEG;
      var angEGH = Math.round(angleAt(pG, pE, pH));
      var angTGH = angTGE - angEGH;
      var angGEH = Math.round(angleAt(pE, pG, pH));
      return {
        preset: "reflex-tangent",
        title: "3. Reflex + Tangent",
        givens: "Reflex ∠EOG = 228°, ∠EGH = 36°",
        pts: { E: 204, G: 336, F: 100, H: 276 },
        targets: [
          { key: "EFG", label: "∠EFG", val: angEFG, pattern: "Arrowhead (Centre = 2 × Rim)", reasonKey: "centre-2x", reasonText: "angle at centre = 2 × angle at circumference", hint: "Non-reflex ∠EOG = 360° − 228° = 132°, so ∠EFG = 132° ÷ 2." },
          { key: "OEG", label: "∠OEG", val: angOEG, pattern: "Isosceles Radii (OE = OG)", reasonKey: "iso-radii", reasonText: "base angles of isosceles triangle (radii)", hint: "OE = OG makes △OEG isosceles with apex 132°." },
          { key: "TGH", label: "∠T'GH", val: angTGH, pattern: "Tangent ⊥ Radius", reasonKey: "tan-rad", reasonText: "tangent ⊥ radius at point of contact", hint: "∠OGT' = 90°, so ∠T'GE = 90° − 24° = 66°, then subtract 36°." },
          { key: "GEH", label: "∠GEH", val: angGEH, pattern: "Alternate Segment", reasonKey: "alt-seg", reasonText: "angle in alternate segment", hint: "Chord GH separates tangent angle ∠T'GH from opposite-segment ∠GEH." }
        ]
      };
    }

    if (preset === "twin-tangents") {
      // L05 Ex3: External P, tangents PA, PB with ∠APB = 56° -> ∠PBA = 62°, AC ∥ PB -> ∠BAC = 62°, ∠ACB = 62°, ∠ABC = 56°
      var halfO = 62; // central ∠AOB = 124° -> ∠APB = 56°
      var aDeg = 180 + (90 - halfO); // 208°
      var bDeg = 360 - (90 - halfO); // 332°
      // Tangent PB direction: perpendicular to OB (332°) pointing down-left (242°). Chord AC ∥ PB from A(208°) in dir 62° -> C = 96°
      var cDeg = 96;
      var pA = unitPt(aDeg), pB = unitPt(bDeg), pC = unitPt(cDeg);
      var angACB = Math.round(angleAt(pC, pA, pB));
      var angBAC = Math.round(angleAt(pA, pB, pC));
      var angABC = Math.round(angleAt(pB, pA, pC));
      return {
        preset: "twin-tangents",
        title: "4. Twin Tangents + Parallel",
        givens: "Tangents PA, PB; ∠APB = 56°; AC ∥ PB",
        pts: { A: aDeg, B: bDeg, C: cDeg },
        targets: [
          { key: "PBA", label: "∠PBA", val: 62, pattern: "Equal Tangents (PA = PB)", reasonKey: "eq-tan", reasonText: "tangents from an external point are equal", hint: "PA = PB makes △PAB isosceles: (180° − 56°) ÷ 2." },
          { key: "BAC", label: "∠BAC", val: angBAC, pattern: "Parallel Z-Angle (AC ∥ PB)", reasonKey: "alt-int", reasonText: "alternate interior angles (AC ∥ PB)", hint: "Transversal AB cuts parallel lines AC and PB." },
          { key: "ACB", label: "∠ACB", val: angACB, pattern: "Alternate Segment", reasonKey: "alt-seg", reasonText: "angle in alternate segment", hint: "C lies across chord AB from tangent angle ∠PBA." },
          { key: "ABC", label: "∠ABC", val: angABC, pattern: "Isosceles △ABC", reasonKey: "tri-sum", reasonText: "angle sum of triangle = 180°", hint: "180° − (62° + 62°) = 56° (so △ABC is isosceles)." }
        ]
      };
    }

    if (preset === "intersecting-circles") {
      // L07 Ex4: Circle 1 passes through O (centre of Circle 2), crossing at M, N; ∠MPN = 64° -> ∠MON = 116° -> ∠MQN = 58°
      return {
        preset: "intersecting-circles",
        title: "5. Intersecting Circles",
        givens: "O on Circle 1, centre of Circle 2; ∠MPN = 64°",
        pts: { M: 122, N: 238, Q: 0 },
        targets: [
          { key: "MON", label: "∠MON", val: 116, pattern: "Cyclic Quad MPNO (Aux OM, ON)", reasonKey: "cyclic-opp", reasonText: "opposite angles of a cyclic quadrilateral = 180°", hint: "Join radii OM, ON: M, P, N, O all lie on Circle 1, so ∠MON = 180° − 64°." },
          { key: "MQN", label: "∠MQN", val: 58, pattern: "Arrowhead in Circle 2", reasonKey: "centre-2x", reasonText: "angle at centre = 2 × angle at circumference", hint: "In Circle 2 (centre O), ∠MQN stands on minor arc MN facing ∠MON = 116°." }
        ]
      };
    }

    if (preset === "diameter-cyclic") {
      // L03 Ex3: W=180, X=0 (diameter WX), Z=224 (∠WXZ=22), Y=300
      var pW = unitPt(180), pX = unitPt(0), pZ = unitPt(224), pY = unitPt(300);
      var angWZX = Math.round(angleAt(pZ, pW, pX));
      var angZWX = Math.round(angleAt(pW, pZ, pX));
      var angZYX = Math.round(angleAt(pY, pZ, pX));
      return {
        preset: "diameter-cyclic",
        title: "6. Diameter + Cyclic",
        givens: "Diameter WX, ∠WXZ = 22°",
        pts: { W: 180, X: 0, Z: 224, Y: 300 },
        targets: [
          { key: "WZX", label: "∠WZX", val: angWZX, pattern: "Semicircle on Diameter WX", reasonKey: "semicircle", reasonText: "angle in a semicircle = 90°", hint: "WX passes straight through centre O." },
          { key: "ZWX", label: "∠ZWX", val: angZWX, pattern: "Right Triangle △WZX", reasonKey: "tri-sum", reasonText: "angle sum of triangle = 180°", hint: "180° − (90° + 22°) = 68°." },
          { key: "ZYX", label: "∠ZYX", val: angZYX, pattern: "Cyclic Quad WXYZ", reasonKey: "cyclic-opp", reasonText: "opposite angles of a cyclic quadrilateral = 180°", hint: "Do not stop at 68°! Y sits opposite W in cyclic quad WXYZ." }
        ]
      };
    }

    // Default Preset 1: Oke-Ado Final Sign-Off (A=210, B=330, C=30, D=120; diameter AC; tangent AT)
    var sA = unitPt(210), sB = unitPt(330), sC = unitPt(30), sD = unitPt(120);
    var pO = { x: 0, y: 0 };
    var angAOB = Math.round(angleAt(pO, sA, sB));
    var angACB = Math.round(angleAt(sC, sA, sB));
    var angADB = Math.round(angleAt(sD, sA, sB));
    var angABC = Math.round(angleAt(sB, sA, sC));
    var angADC = Math.round(angleAt(sD, sA, sC));
    var angDAB = Math.round(angleAt(sA, sD, sB));
    var angBCD = Math.round(angleAt(sC, sB, sD));
    var angOAB = Math.round(angleAt(sA, pO, sB));
    var angTAB = 90 - angOAB;
    return {
      preset: "oke-ado",
      title: "1. Oke-Ado Final Audit",
      givens: "Diameter AC, Tangent AT, ∠OAB = 30°, ∠ACD = 45°",
      pts: { A: 210, B: 330, C: 30, D: 120 },
      extra: { DAB: angDAB, ADB: angADB, ADC: angADC },
      targets: [
        { key: "AOB", label: "∠AOB", val: angAOB, pattern: "Isosceles Radii (OA = OB)", reasonKey: "iso-radii", reasonText: "base angles of isosceles △OAB; angle sum = 180°", hint: "Mark OA = OB → ∠OBA = 30° → ∠AOB = 180° − 60°." },
        { key: "ACB", label: "∠ACB", val: angACB, pattern: "Arrowhead (Centre = 2 × Rim)", reasonKey: "centre-2x", reasonText: "angle at centre = 2 × angle at circumference", hint: "Both ∠AOB and ∠ACB stand on minor arc AB." },
        { key: "ABC", label: "∠ABC", val: angABC, pattern: "Semicircle on Diameter AC", reasonKey: "semicircle", reasonText: "angle in a semicircle = 90°", hint: "Chord AC passes straight through centre O." },
        { key: "BCD", label: "∠BCD", val: angBCD, pattern: "Cyclic Quad ABCD", reasonKey: "cyclic-opp", reasonText: "opposite angles of a cyclic quadrilateral = 180°", hint: "∠DAB = 45° + 30° = 75°, so opposite ∠BCD = 180° − 75°." },
        { key: "TAB", label: "∠TAB", val: angTAB, pattern: "Alternate Segment / Tangent ⊥ Radius", reasonKey: "alt-seg", reasonText: "angle in alternate segment (or tangent ⊥ radius)", hint: "∠OAT = 90° → 90° − 30° = 60°, matching ∠ACB." }
      ]
    };
  }

  // ---------- Default state per mode ----------
  function defaultState(mode, r_m) {
    var r = r_m || 10;
    return {
      mode: MODES.indexOf(mode) >= 0 ? mode : "angle-centre",
      r_m: r,
      preset: "oke-ado",
      // L01 parts-chords & chord-proof
      subMode: mode === "chord-proof" ? "rhs" : (mode === "cyclic-proof" ? "proof" : (mode === "tangent-proof" ? "rhs" : (mode === "alt-proof" ? "diameter" : (mode === "intersecting-chords" ? "internal" : (mode === "chords-proof" ? "internal" : (mode === "auxiliary-clinic" ? "intersecting" : "bisector")))))),
      vocabPart: "chord",
      pcA: 216.8699, pcB: 323.1301, // c=16.0 m, d=6.0 m on r=10
      slanted: false,
      kFrac: 0.28,
      showCD: false,
      pcC: 36.8699, pcD: 143.1301,
      hideO: false,
      showBisectors: false,
      parallelChords: false,
      recP: 155, recQ: 25, recR: 225, recS: 335,
      // L02 angle-centre & theorem1-proof
      acA: 216, acB: 324, acC: 90, acD: 50,
      showD: false,
      showReflex: true,
      showRayCOD: false,
      caseMode: "inside",
      // L03 cyclic-quad & cyclic-proof
      cqP: 126, cqQ: 30, cqR: 302, cqS: 238, // P=76°, Q=88°, R=104°, S=92°
      extendQR: true,
      showDiagonals: false,
      trapO: false,
      dRatio: 1.0,
      // L04 tangent-kite & tangent-proof
      ok_m: 26.0,
      kAngle: 0,
      showAxis: true,
      showChordMN: true,
      // L05 alt-segment & alt-proof
      asM: 270, asP: 38, asR: 130, asS: 330,
      showDiamMD: false,
      sweepType: null,
      sweepT: 0,
      // L06 intersecting-chords & chords-proof
      icR: 7, // model radius for internal chords
      icX: 0, icY: -5, // d_OX = 5 on r=7 -> power = 24
      icAng1: -11.537, // chord AB = 10 -> AX=6, XB=4
      icAng2: 150.0,  // chord CD = 11 -> CX=3, XD=8
      extR: 5,
      extPx: 7.81025, extPy: 0, // OP = sqrt(61), PT = 6
      extSecAng: 146.3099, // PE = 4, EF = 5, PF = 9
      extSec2Ang: 162.0,
      showTrap: false,
      arcTheta: 60,
      arcR: 21,
      // L07 solver & auxiliary-clinic
      solverPreset: "oke-ado",
      target: "AOB",
      marked: false,
      auxLines: false,
      solved: {},
      // Shared proof step
      step: 1,
      highlightedPart: null
    };
  }

  // ---------- Instance Factory ----------
  function create(opts) {
    opts = opts || {};
    var paperLib = global.paper;
    if (!paperLib || !paperLib.PaperScope) {
      throw new Error("CircleTheorems2D requires window.paper (paper-core.min.js) loaded first.");
    }

    var targetEl = opts.canvas || opts.container;
    if (!targetEl) throw new Error("CircleTheorems2D.create requires opts.canvas or opts.container.");
    var canvas;
    if (targetEl.tagName && targetEl.tagName.toLowerCase() === "canvas") {
      canvas = targetEl;
    } else {
      canvas = targetEl.querySelector("canvas") || document.createElement("canvas");
      if (!canvas.parentElement) targetEl.appendChild(canvas);
    }
    canvas.style.touchAction = "none";
    canvas.style.display = "block";

    var ps = new paperLib.PaperScope();
    ps.setup(canvas);

    var state = defaultState(opts.mode || "angle-centre", opts.r_m || 10);
    var onChange = typeof opts.onChange === "function" ? opts.onChange : null;
    var partBounds = {};
    var dragHandles = []; // { key, pt, r, kind }
    var clickTargets = []; // { key, pt, r }
    var activeDrag = null;
    var animId = 0;
    var destroyed = false;
    var cx = 180, cy = 150, R = 96;
    var geomCtx = {}; // per-render inverse mapping for dragging

    // Apply initial preset/state patches
    if (opts.preset) applyPreset(opts.preset);
    if (opts.state) applyPatch(opts.state);

    // ---------- Preset Application ----------
    function applyPreset(name) {
      if (!name) return;
      state.preset = name;
      var m = state.mode;
      if (m === "parts-chords" || m === "chord-proof") {
        if (name === "oke-ado" || name === "baffle-16") {
          state.pcA = 216.8699; state.pcB = 323.1301; state.slanted = false;
        } else if (name === "chord-12") {
          state.pcA = 233.1301; state.pcB = 306.8699; state.slanted = false;
        } else if (name === "chord-19.2") {
          state.pcA = 196.2602; state.pcB = 343.7398; state.slanted = false;
        } else if (name === "diameter") {
          state.pcA = 180; state.pcB = 0; state.slanted = false;
        }
      } else if (m === "angle-centre" || m === "theorem1-proof") {
        if (name === "oke-ado" || name === "inside" || name === "arrowhead") {
          state.acA = 216; state.acB = 324; state.acC = 90; state.acD = 50; state.showD = false; state.caseMode = "inside";
        } else if (name === "outside" || name === "slanted") {
          state.acA = 216; state.acB = 324; state.acC = 20; state.acD = 50; state.showD = false; state.caseMode = "outside";
        } else if (name === "reflex" || name === "minor") {
          state.acA = 216; state.acB = 324; state.acC = 270; state.acD = 50; state.showD = false; state.caseMode = "reflex";
        } else if (name === "bowtie" || name === "same-segment") {
          state.acA = 216; state.acB = 324; state.acC = 140; state.acD = 50; state.showD = true; state.caseMode = "same-segment";
        } else if (name === "diameter" || name === "semicircle") {
          state.acA = 180; state.acB = 0; state.acC = 115; state.acD = 55; state.showD = false; state.caseMode = "semicircle";
        }
      } else if (m === "cyclic-quad" || m === "cyclic-proof") {
        if (name === "oke-ado" || name === "canopy") {
          state.cqP = 126; state.cqQ = 30; state.cqR = 302; state.cqS = 238; state.trapO = false; state.dRatio = 1.0;
        } else if (name === "rotated") {
          state.cqP = 130; state.cqQ = 40; state.cqR = 320; state.cqS = 284; state.trapO = false;
        } else if (name === "diameter") {
          state.cqP = 180; state.cqQ = 0; state.cqR = 300; state.cqS = 224; state.trapO = false; state.extendQR = true;
        } else if (name === "trap" || name === "trap-pxoy") {
          state.trapO = true;
        }
      } else if (m === "tangent-kite" || m === "tangent-proof") {
        if (name === "oke-ado" || name === "tower-k") {
          state.ok_m = 26.0; state.kAngle = 0;
        } else if (name === "pole-g" || name === "52-deg") {
          state.ok_m = state.r_m / Math.cos(64 * DEG); // 22.8117 -> exact 52°/128°/64°
          state.kAngle = 0;
        } else if (name === "3-4-5") {
          state.ok_m = 12.5; state.kAngle = 0;
        }
      } else if (m === "alt-segment" || m === "alt-proof") {
        if (name === "oke-ado" || name === "truss-64") {
          state.asM = 270; state.asP = 38; state.asR = 130; state.asS = 330;
        } else if (name === "steep-48") {
          state.asM = 270; state.asP = 6; state.asR = 135; state.asS = 315;
        } else if (name === "shallow-25") {
          state.asM = 270; state.asP = 320; state.asR = 120; state.asS = 295;
        }
      } else if (m === "intersecting-chords" || m === "chords-proof") {
        if (name === "oke-ado" || name === "conduits") {
          state.subMode = "internal";
          state.icR = 7; state.icX = 0; state.icY = -5;
          // Exact chord AB=10 (AX=6, XB=4) and CD=11 (CX=3, XD=8):
          // At X=(0,-5), line at angle a has proj onto (0,-5) = -5 sin(a).
          // Half-chord = sqrt(49 - 25 cos²a). We need -5 sin(a) = ±1 -> sin(a) = 1/5 -> a = 11.537° (gives t = -6, +4 -> AX=6, XB=4).
          // For CD: -5 sin(b) = ±2.5 -> sin(b) = 0.5 -> b = 150° (gives t = -3, +8 -> CX=3, XD=8).
          state.icAng1 = -Math.asin(1 / 5) * RAD;
          state.icAng2 = 150;
        } else if (name === "quadratic") {
          state.subMode = "internal";
          state.icR = 8;
          var dQ = Math.sqrt(64 - 36); // sqrt(28)
          state.icX = 0; state.icY = -dQ;
          // PX=3, XQ=12 -> midpoint offset 4.5 -> sin(a) = 4.5/dQ
          // RX=4, XS=9 -> midpoint offset 2.5 -> sin(b) = 2.5/dQ
          state.icAng1 = Math.asin(4.5 / dQ) * RAD;
          state.icAng2 = 180 - Math.asin(2.5 / dQ) * RAD;
        } else if (name === "tangent-secant" || name === "stage-duct") {
          state.subMode = "tangent-secant";
          state.extR = 5;
          state.extPx = Math.sqrt(61); state.extPy = 0; // PT = 6
          // Secant from P=(sqrt(61),0): PE=4, PF=9 -> mid=6.5 -> cos(phi)=6.5/sqrt(61)
          var phi = Math.acos(6.5 / Math.sqrt(61)) * RAD;
          state.extSecAng = 180 - phi;
        } else if (name === "secant-secant") {
          state.subMode = "secant-secant";
          state.extR = 6.5;
          var op = Math.sqrt(6.5 * 6.5 + 36); // PT²=36
          state.extPx = op; state.extPy = 0;
          // Secant 1: PE=4, PF=9 -> mid=6.5
          state.extSecAng = 180 - Math.acos(6.5 / op) * RAD;
          // Secant 2: PG=3, PH=12 -> mid=7.5
          state.extSec2Ang = 180 + Math.acos(7.5 / op) * RAD;
        }
      } else if (m === "solver") {
        state.solverPreset = name;
        var sm = buildSolverModel(name);
        state.target = sm.targets[0].key;
        state.solved = {};
      }
    }

    function applyPatch(patch) {
      if (!patch || typeof patch !== "object") return;
      if (patch.mode && MODES.indexOf(patch.mode) >= 0 && patch.mode !== state.mode) {
        var keepR = state.r_m;
        state = defaultState(patch.mode, patch.r_m || keepR);
      }
      if (patch.preset) applyPreset(patch.preset);
      var keys = Object.keys(patch);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        if (k === "preset" || k === "mode") continue;
        if (k === "A") { state.acA = patch[k]; state.pcA = patch[k]; }
        else if (k === "B") { state.acB = patch[k]; state.pcB = patch[k]; }
        else if (k === "C") { state.acC = patch[k]; }
        else if (k === "D") { state.acD = patch[k]; }
        else if (k === "P") { state.cqP = patch[k]; state.asP = patch[k]; }
        else if (k === "Q") { state.cqQ = patch[k]; }
        else if (k === "R") { state.cqR = patch[k]; state.asR = patch[k]; }
        else if (k === "S") { state.cqS = patch[k]; state.asS = patch[k]; }
        else if (k === "caseMode") {
          state.caseMode = patch[k];
          if (state.mode === "theorem1-proof") applyPreset(patch[k]);
        } else if (k in state) {
          state[k] = patch[k];
        }
      }
    }

    // ---------- Coordinate-Driven derive() ----------
    function derive() {
      var m = state.mode;
      var r = state.r_m;

      // 1. L01 parts-chords & chord-proof
      if (m === "parts-chords" || m === "chord-proof") {
        var pA = unitPt(state.pcA), pB = unitPt(state.pcB);
        var chordAB = dist2(pA, pB) * r;
        var halfAB = chordAB * 0.5;
        var midX = (pA.x + pB.x) * 0.5, midY = (pA.y + pB.y) * 0.5;
        var dPerp = Math.hypot(midX, midY) * r;
        var isPerp = !state.slanted || m === "chord-proof";
        var AM, MB, dVal, angOMA;
        if (isPerp) {
          AM = halfAB; MB = halfAB; dVal = dPerp; angOMA = 90;
        } else {
          var kx = pA.x + (pB.x - pA.x) * state.kFrac;
          var ky = pA.y + (pB.y - pA.y) * state.kFrac;
          AM = dist2(pA, { x: kx, y: ky }) * r;
          MB = dist2({ x: kx, y: ky }, pB) * r;
          dVal = Math.hypot(kx, ky) * r;
          angOMA = Math.round(angleAt({ x: kx, y: ky }, { x: 0, y: 0 }, pA));
        }
        var pC2 = unitPt(state.pcC), pD2 = unitPt(state.pcD);
        var c2 = dist2(pC2, pD2) * r;
        var d2 = Math.hypot((pC2.x + pD2.x) * 0.5, (pC2.y + pD2.y) * 0.5) * r;
        var pythCheck = round2(dPerp * dPerp + halfAB * halfAB);
        var stepCaptions = state.subMode === "buried-peg"
          ? [
              "Step 1: Two non-parallel rim chords PQ and RS (centre O is hidden).",
              "Step 2: Construct perpendicular bisector of chord PQ.",
              "Step 3: Construct perpendicular bisector of RS — they cross exactly at buried peg O!"
            ]
          : [
              "Step 1: OM ⊥ AB gives right angles ∠OMA = ∠OMB = 90°.",
              "Step 2: Radii OA = OB = " + fmt1(r) + " m form equal hypotenuses.",
              "Step 3: OM = " + fmt1(dPerp) + " m is the common side of both right triangles.",
              "Step 4: △OAM ≡ △OBM (RHS), locking AM = MB = " + fmt1(halfAB) + " m!"
            ];
        return {
          mode: m,
          subMode: state.subMode,
          vocabPart: state.vocabPart,
          step: state.step,
          r_m: r,
          c: round1(chordAB),
          AM: round1(AM),
          MB: round1(MB),
          d: round1(dVal),
          dPerp: round1(dPerp),
          angleOMA: angOMA,
          isPerp: isPerp,
          checkPyth: pythCheck,
          c2: round1(c2),
          d2: round1(d2),
          equalChords: Math.abs(chordAB - c2) < 0.25,
          bisectorsShown: state.showBisectors,
          parallelChords: state.parallelChords,
          recoveredO: state.showBisectors && !state.parallelChords,
          counters: {
            "OA (= OB)": fmt1(r) + " m",
            "∠OMA": angOMA + "°",
            "AM": fmt1(AM) + " m",
            "MB": fmt1(MB) + " m",
            "OM (d)": fmt1(dVal) + " m"
          },
          caption: stepCaptions[Math.max(0, Math.min(stepCaptions.length - 1, state.step - 1))],
          equation: isPerp ? (fmt1(dVal) + "² + " + fmt1(AM) + "² = " + Math.round(pythCheck) + " = r²") : ("Slanted: AM=" + fmt1(AM) + " ≠ MB=" + fmt1(MB)),
          reason: isPerp ? "perpendicular from centre bisects chord" : "slanted line fails to bisect chord",
          valid: isPerp
        };
      }

      // 2. L02 angle-centre & theorem1-proof
      if (m === "angle-centre" || m === "theorem1-proof") {
        var uA = unitPt(state.acA), uB = unitPt(state.acB), uC = unitPt(state.acC), uD = unitPt(state.acD);
        var arcAB = ccwSweep(state.acA, state.acB);
        var cOnCCW = onCcwArc(state.acA, state.acB, state.acC, 0.5);
        var centralRaw = cOnCCW ? (360 - arcAB) : arcAB;
        var central = Math.round(centralRaw);
        var isReflex = central > 180;
        var isDiam = Math.abs(central - 180) <= 1;
        var acb = Math.round(angleAt(uC, uA, uB));
        var adb = Math.round(angleAt(uD, uA, uB));
        var oab = Math.round(angleAt(uA, { x: 0, y: 0 }, uB));
        var sameSeg = (onCcwArc(state.acA, state.acB, state.acC, 0.5) === onCcwArc(state.acA, state.acB, state.acD, 0.5));
        // Ray COD decomposition: x = ∠OCA, y = ∠OCB
        var xAng = Math.round(angleAt(uC, { x: 0, y: 0 }, uA));
        var yAng = Math.round(angleAt(uC, { x: 0, y: 0 }, uB));
        // Check if O lies inside angle ACB (ray C->O between C->A and C->B)
        var oInside = Math.abs((xAng + yAng) - acb) <= 2;
        var proofCaps = [
          "Step 1: Draw ray CO through centre O to D.",
          "Step 2: OA = OC (radii) → △OAC is isosceles (x = " + xAng + "°), exterior ∠AOD = 2x = " + (2 * xAng) + "°.",
          "Step 3: OB = OC (radii) → △OBC is isosceles (y = " + yAng + "°), exterior ∠BOD = 2y = " + (2 * yAng) + "°.",
          oInside
            ? "Step 4: Add: ∠AOB = 2x + 2y = 2(" + xAng + "° + " + yAng + "°) = " + central + "° = 2 × " + acb + "°."
            : "Step 4: Subtract (O outside): ∠AOB = |2y − 2x| = " + central + "° = 2 × " + acb + "°."
        ];
        return {
          mode: m,
          step: state.step,
          caseMode: state.caseMode,
          central: central,
          minorCentral: Math.min(central, 360 - central),
          reflexCentral: Math.max(central, 360 - central),
          acb: acb,
          adb: adb,
          oab: oab,
          x: xAng,
          y: yAng,
          twoX: 2 * xAng,
          twoY: 2 * yAng,
          ratio: acb > 0 ? (central / acb).toFixed(2) : "—",
          isReflex: isReflex,
          isDiam: isDiam,
          sameSeg: sameSeg,
          oInside: oInside,
          counters: {
            "x (∠OCA)": xAng + "°",
            "y (∠OCB)": yAng + "°",
            "∠AOD (2x)": (2 * xAng) + "°",
            "∠BOD (2y)": (2 * yAng) + "°",
            "∠AOB": central + "°",
            "∠ACB": acb + "°"
          },
          caption: proofCaps[Math.max(0, Math.min(3, state.step - 1))],
          equation: isDiam ? "180° = 2 × 90°" : (central + "° = 2 × " + acb + "°"),
          reason: isDiam ? "angle in a semicircle = 90°" : (isReflex ? "reflex angle at centre = 2 × rim" : "angle at centre = 2 × angle at circumference"),
          valid: true
        };
      }

      // 3. L03 cyclic-quad & cyclic-proof
      if (m === "cyclic-quad" || m === "cyclic-proof") {
        if (m === "cyclic-quad" && state.trapO) {
          var tP = unitPt(110), tX = unitPt(208), tY = unitPt(332), tO = { x: 0, y: 0 };
          var angP_t = Math.round(angleAt(tP, tX, tY));
          var angO_t = Math.round(angleAt(tO, tX, tY));
          return {
            mode: m,
            trapO: true,
            angP: angP_t,
            angR: angO_t,
            angQ: Math.round(angleAt(tX, tP, tO)),
            angS: Math.round(angleAt(tY, tP, tO)),
            sumPR: angP_t + angO_t,
            extSRT: null,
            isCyclic: false,
            valid: false,
            equation: angP_t + "° + " + angO_t + "° = " + (angP_t + angO_t) + "° ≠ 180°",
            reason: "NOT cyclic — vertex O sits at the centre, not on the rim!"
          };
        }
        var uP = unitPt(state.cqP), uQ = unitPt(state.cqQ), uR = unitPt(state.cqR), uS = unitPt(state.cqS);
        if (m === "cyclic-proof" && state.subMode === "concyclic") {
          var v4 = { x: uR.x * state.dRatio, y: uR.y * state.dRatio };
          var aP = Math.round(angleAt(uP, uQ, uS));
          var aV4 = Math.round(angleAt(v4, uQ, uS));
          var sumV = aP + aV4;
          var onRim = Math.abs(state.dRatio - 1) <= 0.03;
          return {
            mode: m,
            subMode: "concyclic",
            dRatio: round2(state.dRatio),
            angP: aP,
            angR: aV4,
            twoP: 2 * aP,
            twoR: 2 * aV4,
            sumPR: onRim ? 180 : sumV,
            isConcyclic: onRim,
            valid: onRim,
            counters: {
              "∠P": aP + "°",
              "∠V4": (onRim ? 180 - aP : aV4) + "°",
              "∠P + ∠V4": (onRim ? 180 : sumV) + "°",
              "d / r": round2(state.dRatio).toFixed(2)
            },
            caption: onRim
              ? "d / r = 1.00: V4 touches the rim → ∠P + ∠V4 = 180° (CONCYCLIC ✓)."
              : (state.dRatio < 1 ? "Inside circle (d < r): ∠P + ∠V4 > 180° (NOT concyclic)." : "Outside circle (d > r): ∠P + ∠V4 < 180° (NOT concyclic)."),
            equation: aP + "° + " + (onRim ? 180 - aP : aV4) + "° = " + (onRim ? 180 : sumV) + "°",
            reason: onRim ? "points are concyclic (opposite sum = 180°)" : "not concyclic (4th vertex off the rim)"
          };
        }
        var angP = Math.round(angleAt(uP, uQ, uS));
        var angR = 180 - angP;
        var angQ = Math.round(angleAt(uQ, uP, uR));
        var angS = 180 - angQ;
        var cpCaps = [
          "Step 1: Join OQ and OS. By Theorem 1, central angles at O are 2∠P = " + (2 * angP) + "° and reflex 2∠R = " + (2 * angR) + "°.",
          "Step 2: Angles at a point sum to 360°: 2∠P + 2∠R = 360° → ∠P + ∠R = 180°.",
          "Step 3: On straight line QRT, ∠SRT + ∠R = 180°, so exterior ∠SRT = ∠P = " + angP + "°."
        ];
        return {
          mode: m,
          subMode: state.subMode,
          step: state.step,
          trapO: false,
          angP: angP,
          angQ: angQ,
          angR: angR,
          angS: angS,
          twoP: 2 * angP,
          twoR: 2 * angR,
          sumPR: angP + angR,
          sumQS: angQ + angS,
          extSRT: angP,
          dRatio: 1.0,
          isCyclic: true,
          valid: true,
          counters: {
            "∠P": angP + "°",
            "∠R": angR + "°",
            "2∠P": (2 * angP) + "°",
            "2∠R": (2 * angR) + "°",
            "∠P + ∠R": "180°",
            "d / r": "1.00"
          },
          caption: cpCaps[Math.max(0, Math.min(2, state.step - 1))],
          equation: angP + "° + " + angR + "° = 180°",
          reason: "opposite angles of a cyclic quadrilateral = 180°"
        };
      }

      // 4. L04 tangent-kite & tangent-proof
      if (m === "tangent-kite" || m === "tangent-proof") {
        var ok = Math.max(r * 1.12, state.ok_m);
        var km = Math.sqrt(ok * ok - r * r);
        var alpha = Math.acos(r / ok) * RAD; // half central angle = ∠KMN
        var angMON = Math.round(2 * alpha);
        var angMKN = 180 - angMON;
        var angKMN = Math.round(alpha);
        var angOMN = 90 - angKMN;
        var tpCaps = state.subMode === "isosceles"
          ? ["Isosceles △KMN: KM = KN = " + fmt1(km) + " m → base angles ∠KMN = ∠KNM = " + angKMN + "°; kite ∠MKN + ∠MON = 180°."]
          : [
              "Step 1: Tangent ⊥ radius locks ∠OMK = ∠ONK = 90° at both contact points.",
              "Step 2: Equal radii OM = ON = " + fmt1(r) + " m and shared hypotenuse OK = " + fmt1(ok) + " m.",
              "Step 3: △OMK ≡ △ONK (RHS), proving KM = KN = " + fmt1(km) + " m!"
            ];
        return {
          mode: m,
          subMode: state.subMode,
          step: state.step,
          r_m: r,
          OK: round1(ok),
          KM: round1(km),
          KN: round1(km),
          angOMK: 90,
          angONK: 90,
          angMKN: angMKN,
          angMON: angMON,
          angKMN: angKMN,
          angOMN: angOMN,
          sumKite: angMKN + angMON,
          counters: {
            "OM (= ON)": fmt1(r) + " m",
            "OK": fmt1(ok) + " m",
            "KM (= KN)": fmt1(km) + " m",
            "∠MKN": angMKN + "°",
            "∠MON": angMON + "°",
            "∠KMN": angKMN + "°"
          },
          caption: tpCaps[Math.max(0, Math.min(tpCaps.length - 1, state.step - 1))],
          equation: "KM = KN = " + fmt1(km) + " m; " + angMKN + "° + " + angMON + "° = 180°",
          reason: "tangent ⊥ radius; tangents from an external point are equal",
          valid: true
        };
      }

      // 5. L05 alt-segment & alt-proof
      if (m === "alt-segment" || m === "alt-proof") {
        if (m === "alt-proof" && state.subMode === "parallel") {
          return {
            mode: m,
            subMode: "parallel",
            step: state.step,
            angAPB: 56,
            angPBA: 62,
            angBAC: 62,
            angACB: 62,
            angABC: 56,
            counters: {
              "∠APB": "56°",
              "∠PBA": "62°",
              "∠BAC (Z)": "62°",
              "∠ACB (Alt)": "62°",
              "∠ABC": "56°"
            },
            caption: "Twin tangents give ∠PBA = 62°; parallel AC ∥ PB gives ∠BAC = 62°; alternate segment gives ∠ACB = 62° → △ABC is isosceles!",
            equation: "∠BAC = ∠ACB = 62° (△ABC isosceles)",
            reason: "alternate interior angles + angle in alternate segment",
            valid: true
          };
        }
        var pM = unitPt(state.asM), pP = unitPt(state.asP), pR = unitPt(state.asR), pS = unitPt(state.asS);
        var arcMP = ccwSweep(state.asM, state.asP);
        var angUMP = Math.round(arcMP * 0.5);
        var angTMP = 180 - angUMP;
        var angMRP = Math.round(angleAt(pR, pM, pP));
        var angMSP = Math.round(angleAt(pS, pM, pP));
        var angDMP = 90 - angUMP;
        var apCaps = [
          "Frame 1: Draw diameter MD through O. Tangent ⊥ diameter gives ∠UMD = 90°, so ∠UMP = 90° − " + angDMP + "° = " + angUMP + "°.",
          "Frame 2: Join DP. Angle in a semicircle gives ∠MPD = 90°, so ∠MDP = 90° − " + angDMP + "° = " + angUMP + "°.",
          "Frame 3: Angles in the same segment slide ∠MDP onto ∠MRP = " + angMRP + "° → ∠UMP = ∠MRP!"
        ];
        return {
          mode: m,
          subMode: state.subMode,
          step: state.step,
          angUMP: angUMP,
          angTMP: angTMP,
          angMRP: angMRP,
          angMSP: angMSP,
          angUMD: 90,
          angDMP: angDMP,
          angMDP: angUMP,
          diffAlt: angUMP - angMRP,
          sumOpp: angMRP + angMSP,
          counters: {
            "∠UMD": "90°",
            "∠DMP": angDMP + "°",
            "∠UMP": angUMP + "°",
            "∠MDP": angUMP + "°",
            "∠MRP": angMRP + "°"
          },
          caption: apCaps[Math.max(0, Math.min(2, state.step - 1))],
          equation: "∠UMP = ∠MRP = " + angUMP + "° (≠ ∠MSP " + angMSP + "°)",
          reason: "angle in alternate segment",
          valid: true
        };
      }

      // 6. L06 intersecting-chords & chords-proof
      if (m === "intersecting-chords" || m === "chords-proof") {
        if (m === "chords-proof" && state.subMode === "arc-chord") {
          var th = state.arcTheta;
          var rA = state.arcR;
          var arcLen = round2((th / 360) * 2 * (22 / 7) * rA);
          var chordLen = round2(2 * rA * Math.sin((th * 0.5) * DEG));
          return {
            mode: m,
            subMode: "arc-chord",
            theta: th,
            r: rA,
            arcLen: arcLen,
            chordLen: chordLen,
            counters: {
              "r": rA + " cm",
              "θ": th + "°",
              "θ / 2": (th / 2) + "°",
              "Arc s": arcLen.toFixed(1) + " cm",
              "Chord c": chordLen.toFixed(1) + " cm"
            },
            caption: "Splitting △OAB down OM gives c = 2r sin(θ/2) = " + chordLen.toFixed(1) + " cm vs arc s = " + arcLen.toFixed(1) + " cm.",
            equation: "c = 2r sin(θ/2) = " + chordLen.toFixed(1) + " cm",
            reason: "perpendicular bisector splits central angle into θ/2",
            valid: true
          };
        }
        if (state.subMode === "internal") {
          var a1 = state.icAng1 * DEG, a2 = state.icAng2 * DEG;
          var lc1 = lineCircle(state.icX, state.icY, Math.cos(a1), Math.sin(a1), state.icR);
          var lc2 = lineCircle(state.icX, state.icY, Math.cos(a2), Math.sin(a2), state.icR);
          var AX = lc1 ? Math.abs(lc1.t1) : 6, XB = lc1 ? Math.abs(lc1.t2) : 4;
          var CX = lc2 ? Math.abs(lc2.t1) : 3, XD = lc2 ? Math.abs(lc2.t2) : 8;
          var prod1 = AX * XB, prod2 = CX * XD;
          var cpIntCaps = [
            "Step 1: Join AC and BD. Angles in the same segment lock ∠CAX = ∠BDX.",
            "Step 2: Vertically opposite angles lock ∠AXC = ∠DXB → △AXC ~ △DXB (AAA).",
            "Step 3: Pull out rotated △DXB: AX/DX = CX/BX = " + round2(AX / XD) + " → AX·XB = CX·XD = " + round1(prod1) + "."
          ];
          return {
            mode: m,
            subMode: "internal",
            step: state.step,
            AX: round1(AX), XB: round1(XB), prodAB: round1(prod1),
            CX: round1(CX), XD: round1(XD), prodCD: round1(prod2),
            ratio1: round2(AX / XD), ratio2: round2(CX / XB),
            counters: {
              "AX / DX": round2(AX / XD).toFixed(2),
              "CX / BX": round2(CX / XB).toFixed(2),
              "AX · XB": fmt1(prod1),
              "CX · XD": fmt1(prod2)
            },
            caption: cpIntCaps[Math.max(0, Math.min(2, state.step - 1))],
            equation: fmt1(AX) + " × " + fmt1(XB) + " = " + fmt1(CX) + " × " + fmt1(XD) + " = " + fmt1(prod1),
            reason: "intersecting chords: AX · XB = CX · XD",
            valid: true
          };
        }
        // External tangent-secant or secant-secant
        var px = state.extPx, py = state.extPy, er = state.extR;
        var opDist = Math.hypot(px, py);
        var PT = Math.sqrt(Math.max(0.01, opDist * opDist - er * er));
        var sa1 = state.extSecAng * DEG;
        var s1 = lineCircle(px, py, Math.cos(sa1), Math.sin(sa1), er);
        var PE = s1 ? Math.min(Math.abs(s1.t1), Math.abs(s1.t2)) : 4;
        var PF = s1 ? Math.max(Math.abs(s1.t1), Math.abs(s1.t2)) : 9;
        var EF = Math.max(0, PF - PE);
        var sa2 = state.extSec2Ang * DEG;
        var s2 = lineCircle(px, py, Math.cos(sa2), Math.sin(sa2), er);
        var PG = s2 ? Math.min(Math.abs(s2.t1), Math.abs(s2.t2)) : 3;
        var PH = s2 ? Math.max(Math.abs(s2.t1), Math.abs(s2.t2)) : 12;
        var GH = Math.max(0, PH - PG);
        var cpExtCaps = [
          "Step 1: Join TE and TF. External angle ∠P is common to △PTE and △PFT.",
          "Step 2: Alternate segment theorem locks ∠PTE = ∠PFT → △PTE ~ △PFT (AAA).",
          "Step 3: Matching sides give PT/PF = PE/PT → PT² = PE · PF = " + fmt1(PT * PT) + " (always WHOLE secant PF!)."
        ];
        return {
          mode: m,
          subMode: state.subMode,
          step: state.step,
          PE: round1(PE), EF: round1(EF), PF: round1(PF),
          PT: round1(PT), PT2: round1(PT * PT), prodPEF: round1(PE * PF),
          trapPE_EF: round1(PE * EF),
          PG: round1(PG), GH: round1(GH), PH: round1(PH), prodPGH: round1(PG * PH),
          counters: {
            "PT": fmt1(PT) + " m",
            "PE": fmt1(PE) + " m",
            "PF (PE+EF)": fmt1(PF) + " m",
            "PT²": fmt1(PT * PT),
            "PE · PF": fmt1(PE * PF)
          },
          caption: cpExtCaps[Math.max(0, Math.min(2, state.step - 1))],
          equation: state.subMode === "secant-secant"
            ? (fmt1(PE) + " × " + fmt1(PF) + " = " + fmt1(PG) + " × " + fmt1(PH) + " = " + fmt1(PE * PF))
            : ("PT² = " + fmt1(PT) + "² = " + fmt1(PE) + " × " + fmt1(PF) + " = " + fmt1(PT * PT)),
          reason: state.subMode === "secant-secant" ? "secant–secant: PE · PF = PG · PH" : "tangent–secant: PT² = PE · PF (whole secant)",
          valid: true
        };
      }

      // 7. L07 solver
      if (m === "solver") {
        var sm = buildSolverModel(state.solverPreset);
        var tInfo = sm.targets[0];
        var solvedCount = 0;
        for (var i = 0; i < sm.targets.length; i++) {
          if (sm.targets[i].key === state.target) tInfo = sm.targets[i];
          if (state.solved[sm.targets[i].key]) solvedCount++;
        }
        return {
          mode: m,
          preset: sm.preset,
          title: sm.title,
          givens: sm.givens,
          target: tInfo.key,
          targetInfo: tInfo,
          targets: sm.targets,
          extra: sm.extra || {},
          solved: Object.assign({}, state.solved),
          solvedCount: solvedCount,
          totalCount: sm.targets.length,
          marked: state.marked,
          auxLines: state.auxLines,
          activePattern: tInfo.pattern,
          equation: tInfo.label + " = " + tInfo.val + "°",
          reason: tInfo.reasonText,
          valid: solvedCount === sm.targets.length
        };
      }

      // 8. L07 auxiliary-clinic
      var auxOn = state.auxLines;
      var auxMap = {
        intersecting: {
          auxCount: auxOn ? 2 : 0,
          tris: auxOn ? 2 : 0,
          quads: auxOn ? 1 : 0,
          caption: auxOn
            ? "Radii OM & ON added: MPNO (4 vertices on Circle 1) is CYCLIC (green, ∠MON = 116°); MQNO touches centre O so it is NOT cyclic (red)!"
            : "Unmarked intersecting circles: centre O of Circle 2 lies on Circle 1. Toggle Auxiliary Lines to join OM & ON."
        },
        "diameter-tangent": {
          auxCount: auxOn ? 2 : 0,
          tris: auxOn ? 1 : 0,
          quads: 0,
          caption: auxOn
            ? "Diameter MD + chord DP added: right angles ∠UMD = 90° and ∠MPD = 90° unlock ∠UMP = ∠MDP = ∠MRP!"
            : "Tangent meets chord MP with no centre lines. Toggle Auxiliary Lines to draw diameter MD from contact point M."
        },
        "common-chord": {
          auxCount: auxOn ? 1 : 0,
          tris: 0,
          quads: auxOn ? 2 : 0,
          caption: auxOn
            ? "Common chord XY added: splits the figure into TWO cyclic quadrilaterals (ABYX and XYCD) transferring opposite angles across!"
            : "Two intersecting circles with outer vertices A, B, C, D. Toggle Auxiliary Lines to draw common chord XY."
        }
      };
      var ac = auxMap[state.subMode] || auxMap.intersecting;
      return {
        mode: "auxiliary-clinic",
        subMode: state.subMode,
        auxLines: auxOn,
        step: state.step,
        auxCount: ac.auxCount,
        trianglesUnlocked: ac.tris,
        cyclicQuads: ac.quads,
        stepsVerified: auxOn ? 3 : 0,
        counters: {
          "Aux lines": String(ac.auxCount),
          "Triangles": String(ac.tris),
          "Cyclic quads": String(ac.quads),
          "Steps verified": auxOn ? "3 / 3" : "0 / 3"
        },
        caption: ac.caption,
        equation: auxOn ? "Auxiliary lines unlocked ✓" : "Add auxiliary lines",
        reason: ac.caption,
        valid: auxOn
      };
    }

    // ---------- Paper.js Drawing Helpers ----------
    function toPt(deg, rad, ox, oy) {
      var rPx = rad == null ? R : rad;
      var x0 = ox == null ? cx : ox;
      var y0 = oy == null ? cy : oy;
      var a = deg * DEG;
      return new ps.Point(x0 + rPx * Math.cos(a), y0 - rPx * Math.sin(a));
    }

    function withAlpha(col, alpha) {
      var c = new ps.Color(col);
      c.alpha = alpha;
      return c;
    }

    function regPart(id, boundsOrRect) {
      if (!boundsOrRect) return;
      partBounds[id] = boundsOrRect.clone ? boundsOrRect.clone() : boundsOrRect;
    }

    function drawLabel(pt, text, col, size, pal, bgPill) {
      var t = new ps.PointText(pt);
      t.content = String(text);
      t.fillColor = col;
      t.fontFamily = pal.mono;
      t.fontWeight = "700";
      t.fontSize = size || 11.5;
      t.justification = "center";
      if (bgPill) {
        var b = t.bounds.expand(6, 3);
        var pill = new ps.Path.Rectangle(b, 5);
        pill.fillColor = withAlpha(pal.bg, 0.86);
        pill.strokeColor = withAlpha(col, 0.65);
        pill.strokeWidth = 1.1;
        pill.insertBelow(t);
        return pill;
      }
      return t;
    }

    function drawArcWedge(center, startDeg, sweepDeg, rad, fillCol, strokeCol) {
      if (Math.abs(sweepDeg) < 0.8) return null;
      var steps = Math.max(8, Math.round(Math.abs(sweepDeg) / 6));
      var path = new ps.Path();
      path.add(center);
      for (var i = 0; i <= steps; i++) {
        var d = startDeg + (sweepDeg * i) / steps;
        var a = d * DEG;
        path.add(new ps.Point(center.x + rad * Math.cos(a), center.y - rad * Math.sin(a)));
      }
      path.closePath();
      path.fillColor = fillCol;
      if (strokeCol) { path.strokeColor = strokeCol; path.strokeWidth = 1.5; }
      return path;
    }

    function drawVertexWedge(v, p1, p2, rad, fillCol, strokeCol) {
      var a1 = normDeg(Math.atan2(v.y - p1.y, p1.x - v.x) * RAD);
      var a2 = normDeg(Math.atan2(v.y - p2.y, p2.x - v.x) * RAD);
      var diff = ccwSweep(a1, a2);
      return diff <= 180
        ? drawArcWedge(v, a1, diff, rad, fillCol, strokeCol)
        : drawArcWedge(v, a2, 360 - diff, rad, fillCol, strokeCol);
    }

    function drawRightSquare(v, p1, p2, size, col) {
      var u1 = p1.subtract(v).normalize(size);
      var u2 = p2.subtract(v).normalize(size);
      var sq = new ps.Path([v.add(u1), v.add(u1).add(u2), v.add(u2)]);
      sq.strokeColor = col;
      sq.strokeWidth = 1.8;
      return sq;
    }

    function drawTick(p1, p2, count, col) {
      var mid = p1.add(p2).multiply(0.5);
      var dir = p2.subtract(p1).normalize();
      var n = new ps.Point(-dir.y, dir.x).multiply(5);
      var nTicks = count || 1;
      for (var i = 0; i < nTicks; i++) {
        var off = (i - (nTicks - 1) * 0.5) * 4.5;
        var c = mid.add(dir.multiply(off));
        var l = new ps.Path.Line(c.subtract(n), c.add(n));
        l.strokeColor = col;
        l.strokeWidth = 2;
      }
    }

    function drawParallelArrow(p1, p2, col) {
      var mid = p1.add(p2).multiply(0.5);
      var dir = p2.subtract(p1).normalize();
      var n = new ps.Point(-dir.y, dir.x);
      var tip = mid.add(dir.multiply(4));
      var w1 = mid.subtract(dir.multiply(4)).add(n.multiply(4.5));
      var w2 = mid.subtract(dir.multiply(4)).subtract(n.multiply(4.5));
      var arr = new ps.Path([w1, tip, w2]);
      arr.strokeColor = col;
      arr.strokeWidth = 2;
    }

    function drawPin(pt, key, col, draggable, pal, labelText, ox, oy) {
      var outer = new ps.Path.Circle(pt, draggable ? 9 : 5);
      outer.fillColor = pal.bg;
      outer.strokeColor = col;
      outer.strokeWidth = draggable ? 2.4 : 1.8;
      if (draggable) {
        var core = new ps.Path.Circle(pt, 3.4);
        core.fillColor = col;
        dragHandles.push({ key: key, pt: pt, r: 26 });
      }
      var x0 = ox == null ? cx : ox;
      var y0 = oy == null ? cy : oy;
      var dir = pt.subtract(new ps.Point(x0, y0));
      var out = dir.length > 2 ? dir.normalize(17) : new ps.Point(0, -15);
      drawLabel(pt.add(out).add(new ps.Point(0, 4)), labelText || key, pal.fg, 12, pal);
      return outer;
    }

    function drawGridAndRim(pal, hideO, customCx, customCy, customR) {
      var w = ps.view.size.width, h = ps.view.size.height;
      var step = 28;
      for (var gx = step; gx < w; gx += step) {
        var lx = new ps.Path.Line([gx, 0], [gx, h]);
        lx.strokeColor = withAlpha(pal.fg, 0.04);
        lx.strokeWidth = 1;
      }
      for (var gy = step; gy < h; gy += step) {
        var ly = new ps.Path.Line([0, gy], [w, gy]);
        ly.strokeColor = withAlpha(pal.fg, 0.04);
        ly.strokeWidth = 1;
      }
      var ox = customCx == null ? cx : customCx;
      var oy = customCy == null ? cy : customCy;
      var rPx = customR == null ? R : customR;

      var rimOuter = new ps.Path.Circle([ox, oy], rPx + 5);
      rimOuter.strokeColor = withAlpha(pal.fg, 0.11);
      rimOuter.strokeWidth = 1;
      rimOuter.dashArray = [3, 5];

      var rim = new ps.Path.Circle([ox, oy], rPx);
      rim.strokeColor = withAlpha(pal.fg, 0.78);
      rim.strokeWidth = 2.1;
      regPart("rim", rim.bounds);

      if (!hideO) {
        var peg = new ps.Path.Circle([ox, oy], 4.2);
        peg.fillColor = pal.amber;
        peg.strokeColor = pal.bg;
        peg.strokeWidth = 1.4;
        drawLabel(new ps.Point(ox + 12, oy + 14), "O", pal.amber, 11.5, pal);
        regPart("centre-O", new ps.Rectangle(ox - 20, oy - 20, 40, 40));
      }
    }

    // ---------- Per-Mode Renderers ----------
    function renderPartsChords(pal, d) {
      var pO = new ps.Point(cx, cy);
      if (state.subMode === "recover") {
        var showO = !state.hideO || d.recoveredO;
        drawGridAndRim(pal, !showO);
        var pP = toPt(state.recP), pQ = toPt(state.recQ);
        var rDeg = state.parallelChords ? normDeg(state.recP + 180) : state.recR;
        var sDeg = state.parallelChords ? normDeg(state.recQ + 180) : state.recS;
        // Make parallel chords genuinely parallel horizontal-ish if parallelChords
        if (state.parallelChords) {
          pP = toPt(145); pQ = toPt(35);
          rDeg = 215; sDeg = 325;
        }
        var pR = toPt(rDeg), pS = toPt(sDeg);
        var ch1 = new ps.Path.Line(pP, pQ); ch1.strokeColor = pal.teal; ch1.strokeWidth = 2.3;
        var ch2 = new ps.Path.Line(pR, pS); ch2.strokeColor = pal.sky; ch2.strokeWidth = 2.3;
        regPart("chord-AB", ch1.bounds.expand(12));

        if (state.showBisectors) {
          var drawBis = function (a, b, col) {
            var mid = a.add(b).multiply(0.5);
            var dir = b.subtract(a).normalize();
            var perp = new ps.Point(-dir.y, dir.x).multiply(R * 1.15);
            var l = new ps.Path.Line(mid.subtract(perp), mid.add(perp));
            l.strokeColor = col; l.strokeWidth = 1.8; l.dashArray = [5, 4];
            drawRightSquare(mid, a, mid.add(perp.normalize(10)), 8, col);
            return l;
          };
          var b1 = drawBis(pP, pQ, pal.amber);
          var b2 = drawBis(pR, pS, pal.amber);
          regPart("bisectors", b1.bounds.unite(b2.bounds));
          if (state.parallelChords) {
            drawLabel(new ps.Point(cx, cy - R - 14), "Parallel chords → overlapping bisectors!", pal.crimson, 10.5, pal, true);
          } else {
            var glow = new ps.Path.Circle(pO, 12);
            glow.fillColor = withAlpha(pal.amber, 0.25);
            glow.strokeColor = pal.amber; glow.strokeWidth = 2;
            regPart("centre-O", glow.bounds.expand(10));
            drawLabel(new ps.Point(cx, cy - R - 14), "Peg O recovered at bisector crossing!", pal.ok, 10.5, pal, true);
          }
        }
        drawPin(pP, "recP", pal.teal, !state.parallelChords, pal, "P");
        drawPin(pQ, "recQ", pal.teal, !state.parallelChords, pal, "Q");
        drawPin(pR, "recR", pal.sky, !state.parallelChords, pal, "R");
        drawPin(pS, "recS", pal.sky, !state.parallelChords, pal, "S");
        return;
      }

      drawGridAndRim(pal, false);
      var pA = toPt(state.pcA), pB = toPt(state.pcB);
      var pM = pA.add(pB).multiply(0.5);

      if (state.subMode === "vocab") {
        var vp = state.vocabPart;
        var aStart = state.pcA, aSweep = ccwSweep(state.pcA, state.pcB);
        if (vp === "sector") {
          var sec = drawArcWedge(pO, aStart, aSweep, R, withAlpha(pal.amber, 0.25), pal.amber);
          regPart("sector-shade", sec.bounds);
          drawLabel(toPt(aStart + aSweep * 0.5, R * 0.55), "Minor Sector", pal.amber, 11, pal, true);
        } else if (vp === "segment") {
          var seg = new ps.Path();
          var nS = 24;
          for (var i = 0; i <= nS; i++) seg.add(toPt(aStart + (aSweep * i) / nS));
          seg.closePath();
          seg.fillColor = withAlpha(pal.teal, 0.28);
          seg.strokeColor = pal.teal; seg.strokeWidth = 2;
          regPart("segment-shade", seg.bounds);
          drawLabel(toPt(aStart + aSweep * 0.5, R * 0.8), "Minor Segment", pal.teal, 10.5, pal, true);
        } else if (vp === "tangent") {
          var tPt = toPt(315);
          var tDir = new ps.Point(Math.cos(45 * DEG), -Math.sin(45 * DEG)).multiply(R * 0.9);
          var tl = new ps.Path.Line(tPt.subtract(tDir), tPt.add(tDir));
          tl.strokeColor = pal.amber; tl.strokeWidth = 2.6;
          regPart("tangent-line", tl.bounds.expand(10));
          drawPin(tPt, "T", pal.amber, false, pal, "T");
          drawLabel(tPt.add(new ps.Point(10, 22)), "Tangent (1 point)", pal.amber, 10.5, pal, true);
        } else if (vp === "secant") {
          var dirS = pB.subtract(pA).normalize();
          var sl = new ps.Path.Line(pA.subtract(dirS.multiply(36)), pB.add(dirS.multiply(36)));
          sl.strokeColor = pal.violet; sl.strokeWidth = 2.5;
          drawLabel(pM.add(new ps.Point(0, 18)), "Secant (cuts at 2 pts)", pal.violet, 10.5, pal, true);
        } else if (vp === "diameter") {
          var d1 = toPt(180), d2 = toPt(0);
          var dl = new ps.Path.Line(d1, d2); dl.strokeColor = pal.sky; dl.strokeWidth = 2.8;
          drawLabel(new ps.Point(cx, cy - 14), "Diameter = 2r", pal.sky, 11, pal, true);
        } else if (vp === "radius") {
          var rl = new ps.Path.Line(pO, pB); rl.strokeColor = pal.amber; rl.strokeWidth = 2.8;
          drawLabel(pO.add(pB).multiply(0.5).add(new ps.Point(8, -10)), "Radius r", pal.amber, 11, pal, true);
        } else if (vp === "subtend") {
          var pTop = toPt(95);
          var rays = new ps.Path([pA, pTop, pB]);
          rays.strokeColor = pal.teal; rays.strokeWidth = 2.2; rays.dashArray = [5, 3];
          drawVertexWedge(pTop, pA, pB, 22, withAlpha(pal.teal, 0.32), pal.teal);
          drawPin(pTop, "C", pal.teal, false, pal, "C");
          drawLabel(pTop.add(new ps.Point(0, 32)), "AB subtends ∠ACB", pal.teal, 10.5, pal, true);
        }
      }

      // Chord AB
      var chAB = new ps.Path.Line(pA, pB);
      chAB.strokeColor = pal.teal; chAB.strokeWidth = 2.5;
      regPart("chord-AB", chAB.bounds.expand(12));

      // Radii OA, OB
      var rOA = new ps.Path.Line(pO, pA); rOA.strokeColor = withAlpha(pal.amber, 0.55); rOA.strokeWidth = 1.6;
      var rOB = new ps.Path.Line(pO, pB); rOB.strokeColor = withAlpha(pal.amber, 0.55); rOB.strokeWidth = 1.6;
      drawTick(pO, pA, 1, pal.amber);
      drawTick(pO, pB, 1, pal.amber);

      // Perpendicular OM or slanted OK
      var foot = state.slanted ? pA.add(pB.subtract(pA).multiply(state.kFrac)) : pM;
      var omLine = new ps.Path.Line(pO, foot);
      omLine.strokeColor = state.slanted ? pal.crimson : pal.amber;
      omLine.strokeWidth = 2.3;
      regPart("perp-OM", omLine.bounds.expand(14));

      if (!state.slanted) {
        drawRightSquare(foot, pO, pA, 10, pal.amber);
        drawTick(pA, foot, 2, pal.teal);
        drawTick(foot, pB, 2, pal.teal);
        drawLabel(foot.add(new ps.Point(0, 15)), "M", pal.amber, 11.5, pal);
      } else {
        drawVertexWedge(foot, pO, pA, 16, withAlpha(pal.crimson, 0.3), pal.crimson);
        drawPin(foot, "pcK", pal.crimson, true, pal, "K", pO.x, pO.y);
      }

      // Length callouts
      drawLabel(pO.add(foot).multiply(0.5).add(new ps.Point(24, 0)), "d=" + fmt1(d.d) + "m", state.slanted ? pal.crimson : pal.amber, 10.5, pal, true);
      drawLabel(pA.add(foot).multiply(0.5).add(new ps.Point(0, 16)), fmt1(d.AM) + "m", pal.teal, 10, pal);
      drawLabel(foot.add(pB).multiply(0.5).add(new ps.Point(0, 16)), fmt1(d.MB) + "m", pal.teal, 10, pal);

      // Optional second chord CD
      if (state.showCD) {
        var pC = toPt(state.pcC), pD = toPt(state.pcD);
        var pN = pC.add(pD).multiply(0.5);
        var chCD = new ps.Path.Line(pC, pD); chCD.strokeColor = pal.sky; chCD.strokeWidth = 2.2;
        var onL = new ps.Path.Line(pO, pN); onL.strokeColor = pal.sky; onL.strokeWidth = 1.8; onL.dashArray = [4, 3];
        drawRightSquare(pN, pO, pC, 9, pal.sky);
        drawLabel(pO.add(pN).multiply(0.5).add(new ps.Point(-22, 0)), "d₂=" + fmt1(d.d2) + "m", pal.sky, 10, pal, true);
        drawPin(pC, "pcC", pal.sky, true, pal, "C");
        drawPin(pD, "pcD", pal.sky, true, pal, "D");
      }

      drawPin(pA, "pcA", pal.teal, true, pal, "A");
      drawPin(pB, "pcB", pal.teal, true, pal, "B");
    }

    function renderChordProof(pal, d) {
      var pO = new ps.Point(cx, cy);
      if (state.subMode === "buried-peg") {
        drawGridAndRim(pal, state.step < 3);
        var pP = toPt(155), pQ = toPt(25), pR = toPt(225), pS = toPt(335);
        new ps.Path.Line(pP, pQ).strokeColor = pal.teal;
        new ps.Path.Line(pR, pS).strokeColor = pal.sky;
        var drawB = function (a, b) {
          var mid = a.add(b).multiply(0.5);
          var dir = b.subtract(a).normalize();
          var perp = new ps.Point(-dir.y, dir.x).multiply(R * 1.12);
          var l = new ps.Path.Line(mid.subtract(perp), mid.add(perp));
          l.strokeColor = pal.amber; l.strokeWidth = 2; l.dashArray = [5, 4];
          drawRightSquare(mid, a, mid.add(perp.normalize(10)), 8, pal.amber);
          return l;
        };
        if (state.step >= 2) regPart("bisectors", drawB(pP, pQ).bounds);
        if (state.step >= 3) {
          drawB(pR, pS);
          var ring = new ps.Path.Circle(pO, 12);
          ring.fillColor = withAlpha(pal.amber, 0.25); ring.strokeColor = pal.amber; ring.strokeWidth = 2;
          regPart("centre-O", ring.bounds.expand(8));
        }
        drawPin(pP, "P", pal.teal, false, pal); drawPin(pQ, "Q", pal.teal, false, pal);
        drawPin(pR, "R", pal.sky, false, pal); drawPin(pS, "S", pal.sky, false, pal);
        return;
      }

      drawGridAndRim(pal, false);
      var pA = toPt(state.pcA), pB = toPt(state.pcB), pM = pA.add(pB).multiply(0.5);
      var s = state.step;

      if (s >= 4) {
        var t1 = new ps.Path([pO, pA, pM]); t1.closed = true; t1.fillColor = withAlpha(pal.teal, 0.20);
        var t2 = new ps.Path([pO, pB, pM]); t2.closed = true; t2.fillColor = withAlpha(pal.amber, 0.20);
        regPart("tri-OAM", t1.bounds); regPart("tri-OBM", t2.bounds);
      }

      var ch = new ps.Path.Line(pA, pB); ch.strokeColor = pal.fg; ch.strokeWidth = 2.3;
      regPart("chord-AB", ch.bounds.expand(10));
      var om = new ps.Path.Line(pO, pM); om.strokeColor = s >= 3 ? pal.sky : pal.amber; om.strokeWidth = s >= 3 ? 3 : 2.2;
      regPart("perp-OM", om.bounds.expand(12));

      if (s >= 1) {
        drawRightSquare(pM, pO, pA, 10, pal.amber);
        drawRightSquare(pM, pO, pB, 10, pal.amber);
      }
      if (s >= 2) {
        var r1 = new ps.Path.Line(pO, pA); r1.strokeColor = pal.amber; r1.strokeWidth = 2.4;
        var r2 = new ps.Path.Line(pO, pB); r2.strokeColor = pal.amber; r2.strokeWidth = 2.4;
        drawTick(pO, pA, 1, pal.amber); drawTick(pO, pB, 1, pal.amber);
      }
      if (s >= 4) {
        drawTick(pA, pM, 2, pal.teal); drawTick(pM, pB, 2, pal.teal);
        drawLabel(new ps.Point(cx, cy - R - 13), "△OAM ≡ △OBM (RHS) ⇒ AM = MB", pal.ok, 10.5, pal, true);
      }
      drawLabel(pM.add(new ps.Point(0, 15)), "M", pal.amber, 11.5, pal);
      drawPin(pA, "A", pal.teal, false, pal); drawPin(pB, "B", pal.teal, false, pal);
    }

    function renderAngleCentre(pal, d, isProof) {
      drawGridAndRim(pal, false);
      var pO = new ps.Point(cx, cy);
      var pA = toPt(state.acA), pB = toPt(state.acB), pC = toPt(state.acC), pD = toPt(state.acD);
      var arcCCW = ccwSweep(state.acA, state.acB);
      var cOnCCW = onCcwArc(state.acA, state.acB, state.acC, 0.5);
      var sweepStart = cOnCCW ? state.acB : state.acA;
      var sweepLen = cOnCCW ? (360 - arcCCW) : arcCCW;

      // Active arc on rim
      var arcPath = new ps.Path();
      var nArc = Math.max(12, Math.round(sweepLen / 6));
      for (var i = 0; i <= nArc; i++) arcPath.add(toPt(sweepStart + (sweepLen * i) / nArc));
      arcPath.strokeColor = pal.amber; arcPath.strokeWidth = 3.4;
      regPart("reflex-arc", arcPath.bounds.expand(8));

      // Proof step shading
      if (isProof) {
        var s = state.step;
        var rayDir = pO.subtract(pC).normalize();
        var pRayD = pO.add(rayDir.multiply(R * 0.85));
        if (s >= 1) {
          var ray = new ps.Path.Line(pC, pRayD);
          ray.strokeColor = pal.sky; ray.strokeWidth = 2; ray.dashArray = [5, 4];
          regPart("ray-COD", ray.bounds.expand(10));
          drawLabel(pRayD.add(rayDir.multiply(12)), "D", pal.sky, 11.5, pal);
        }
        if (s >= 2) {
          var tA = new ps.Path([pO, pA, pC]); tA.closed = true; tA.fillColor = withAlpha(pal.teal, 0.16);
          regPart("tri-OAC", tA.bounds);
          drawTick(pO, pA, 1, pal.amber); drawTick(pO, pC, 1, pal.amber);
          drawVertexWedge(pC, pA, pO, 22, withAlpha(pal.teal, 0.34), pal.teal);
          drawVertexWedge(pA, pC, pO, 18, withAlpha(pal.teal, 0.25), pal.teal);
          drawVertexWedge(pO, pA, pRayD, 24, withAlpha(pal.teal, 0.3), pal.teal);
        }
        if (s >= 3) {
          var tB = new ps.Path([pO, pB, pC]); tB.closed = true; tB.fillColor = withAlpha(pal.violet, 0.16);
          regPart("tri-OBC", tB.bounds);
          drawTick(pO, pB, 1, pal.amber);
          drawVertexWedge(pC, pB, pO, 28, withAlpha(pal.violet, 0.32), pal.violet);
          drawVertexWedge(pB, pC, pO, 18, withAlpha(pal.violet, 0.25), pal.violet);
          drawVertexWedge(pO, pB, pRayD, 24, withAlpha(pal.violet, 0.3), pal.violet);
        }
      }

      // Central wedge at O
      if (!isProof || state.step >= 4) {
        var wO = drawArcWedge(pO, sweepStart, sweepLen, 25, withAlpha(pal.amber, 0.28), pal.amber);
        if (wO) regPart("angle-AOB", wO.bounds.expand(14));
      }

      // Inscribed wedge at C
      var wC = drawVertexWedge(pC, pA, pB, 20, withAlpha(pal.teal, 0.3), pal.teal);
      if (wC) regPart("angle-ACB", wC.bounds.expand(14));
      if (d.isDiam) drawRightSquare(pC, pA, pB, 11, pal.teal);

      // Chord AB (or Diameter AB)
      var ch = new ps.Path.Line(pA, pB);
      ch.strokeColor = d.isDiam ? pal.amber : withAlpha(pal.fg, 0.35);
      ch.strokeWidth = d.isDiam ? 2.5 : 1.4;
      if (!d.isDiam) ch.dashArray = [4, 4];
      regPart("chord-AB", ch.bounds.expand(10));
      if (d.isDiam) regPart("diameter-AB", ch.bounds.expand(10));

      // Radii & C arms
      var radP = new ps.Path([pA, pO, pB]); radP.strokeColor = pal.amber; radP.strokeWidth = 2.1;
      var cP = new ps.Path([pA, pC, pB]); cP.strokeColor = pal.teal; cP.strokeWidth = 2.2;

      if (state.showD || (isProof && state.caseMode === "same-segment")) {
        var wD = drawVertexWedge(pD, pA, pB, 18, withAlpha(pal.sky, 0.28), pal.sky);
        if (wD) regPart("angle-ADB", wD.bounds.expand(14));
        var dP = new ps.Path([pA, pD, pB]); dP.strokeColor = pal.sky; dP.strokeWidth = 1.9; dP.dashArray = [5, 3];
        drawLabel(pD.add(pO.subtract(pD).normalize(30)), d.adb + "°", pal.sky, 11.5, pal);
        drawPin(pD, "acD", pal.sky, !isProof, pal, "D");
      }

      // Labels
      var midArc = sweepStart + sweepLen * 0.5;
      drawLabel(toPt(midArc, 38), d.central + "°", pal.amber, 12, pal);
      drawLabel(pC.add(pO.subtract(pC).normalize(32)), d.acb + "°", pal.teal, 12, pal);

      drawPin(pA, "acA", pal.amber, !isProof, pal, "A");
      drawPin(pB, "acB", pal.amber, !isProof, pal, "B");
      drawPin(pC, "acC", pal.teal, !isProof, pal, "C");
    }

    function renderCyclic(pal, d, isProof) {
      drawGridAndRim(pal, false);
      var pO = new ps.Point(cx, cy);

      if (!isProof && state.trapO) {
        var tP = toPt(110), tX = toPt(208), tY = toPt(332);
        var trap = new ps.Path([tP, tX, pO, tY]); trap.closed = true;
        trap.fillColor = withAlpha(pal.crimson, 0.15);
        trap.strokeColor = pal.crimson; trap.strokeWidth = 2.3;
        regPart("trap-PXOY", trap.bounds); regPart("quad-PQRS", trap.bounds);
        drawVertexWedge(tP, tX, tY, 21, withAlpha(pal.teal, 0.3), pal.teal);
        drawArcWedge(pO, 208, 124, 24, withAlpha(pal.crimson, 0.34), pal.crimson);
        drawLabel(tP.add(pO.subtract(tP).normalize(32)), d.angP + "°", pal.teal, 12, pal);
        drawLabel(toPt(270, 38), d.angR + "°", pal.crimson, 12, pal);
        drawLabel(new ps.Point(cx, cy - R - 14), "NOT CYCLIC: 62° + 124° = 186° ≠ 180°", pal.crimson, 10.5, pal, true);
        drawPin(tP, "P", pal.teal, false, pal); drawPin(tX, "X", pal.crimson, false, pal); drawPin(tY, "Y", pal.crimson, false, pal);
        return;
      }

      var pP = toPt(state.cqP), pQ = toPt(state.cqQ), pR = toPt(state.cqR), pS = toPt(state.cqS);

      if (isProof && state.subMode === "concyclic") {
        var pV4 = toPt(state.cqR, R * state.dRatio);
        var qCol = d.isConcyclic ? pal.ok : pal.crimson;
        var qPoly = new ps.Path([pP, pQ, pV4, pS]); qPoly.closed = true;
        qPoly.fillColor = withAlpha(qCol, 0.13);
        qPoly.strokeColor = qCol; qPoly.strokeWidth = 2.2;
        var rayR = new ps.Path.Line(pO, toPt(state.cqR, R * 1.45));
        rayR.strokeColor = withAlpha(pal.muted, 0.5); rayR.strokeWidth = 1.4; rayR.dashArray = [4, 4];
        drawVertexWedge(pP, pQ, pS, 20, withAlpha(pal.amber, 0.3), pal.amber);
        drawVertexWedge(pV4, pQ, pS, 20, withAlpha(qCol, 0.32), qCol);
        drawLabel(pP.add(pO.subtract(pP).normalize(30)), d.angP + "°", pal.amber, 11.5, pal);
        drawLabel(pV4.add(pO.subtract(pV4).normalize(28)), d.angR + "°", qCol, 11.5, pal);
        drawLabel(new ps.Point(cx, cy - R - 14), d.isConcyclic ? "CONCYCLIC ✓ (180°)" : ("Sum = " + d.sumPR + "° ≠ 180°"), qCol, 10.5, pal, true);
        drawPin(pP, "P", pal.amber, false, pal); drawPin(pQ, "Q", pal.fg, false, pal); drawPin(pS, "S", pal.fg, false, pal);
        var vPin = drawPin(pV4, "v4", qCol, true, pal, "V4");
        regPart("vertex-V4", vPin.bounds.expand(12));
        regPart("quad-PQRS", qPoly.bounds);
        return;
      }

      var quad = new ps.Path([pP, pQ, pR, pS]); quad.closed = true;
      quad.fillColor = withAlpha(pal.teal, 0.10);
      quad.strokeColor = pal.fg; quad.strokeWidth = 2.1;
      regPart("quad-PQRS", quad.bounds);

      if (state.showDiagonals) {
        var d1 = new ps.Path.Line(pP, pR); d1.strokeColor = withAlpha(pal.sky, 0.55); d1.dashArray = [4, 4];
        var d2 = new ps.Path.Line(pQ, pS); d2.strokeColor = withAlpha(pal.sky, 0.55); d2.dashArray = [4, 4];
      }

      // Proof overlay: radii OQ, OS + 2P / 2R central wedges
      if (isProof) {
        var rQ = new ps.Path.Line(pO, pQ); rQ.strokeColor = pal.amber; rQ.strokeWidth = 2;
        var rS = new ps.Path.Line(pO, pS); rS.strokeColor = pal.amber; rS.strokeWidth = 2;
        var cwQS = ccwSweep(state.cqS, state.cqQ); // arc containing R? Wait: Q=30, S=238 -> CCW S->Q is 152° (contains R=302!)
        drawArcWedge(pO, state.cqS, cwQS, 24, withAlpha(pal.amber, 0.34), pal.amber);
        if (state.step >= 2) {
          drawArcWedge(pO, state.cqQ, 360 - cwQS, 20, withAlpha(pal.teal, 0.30), pal.teal);
        }
        drawLabel(toPt(state.cqS + cwQS * 0.5, 36), (2 * d.angP) + "°", pal.amber, 10.5, pal);
        if (state.step >= 2) drawLabel(toPt(state.cqQ + (360 - cwQS) * 0.5, 34), (2 * d.angR) + "°", pal.teal, 10.5, pal);
      }

      // Exterior ray QR -> T
      if (state.extendQR || (isProof && state.step >= 3)) {
        var extDir = pR.subtract(pQ).normalize(48);
        var pT = pR.add(extDir);
        var extL = new ps.Path.Line(pR, pT);
        extL.strokeColor = pal.amber; extL.strokeWidth = 2; extL.dashArray = [5, 3];
        var wExt = drawVertexWedge(pR, pS, pT, 20, withAlpha(pal.amber, 0.34), pal.amber);
        if (wExt) regPart("ext-angle-SRT", wExt.bounds.expand(12));
        drawLabel(pT.add(extDir.normalize(11)), "T", pal.amber, 11, pal);
        drawLabel(pR.add(extDir.normalize(28)).add(new ps.Point(-10, 12)), d.extSRT + "°", pal.amber, 11, pal);
      }

      var wP = drawVertexWedge(pP, pQ, pS, 21, withAlpha(pal.amber, 0.30), pal.amber);
      var wR = drawVertexWedge(pR, pQ, pS, 21, withAlpha(pal.teal, 0.30), pal.teal);
      if (wP) regPart("angle-P", wP.bounds.expand(12));
      if (wR) regPart("angle-R", wR.bounds.expand(12));
      if (Math.abs(ccwSweep(state.cqP, state.cqQ) - 180) <= 2) drawRightSquare(pS, pP, pQ, 10, pal.sky);

      drawLabel(pP.add(pO.subtract(pP).normalize(32)), d.angP + "°", pal.amber, 11.5, pal);
      drawLabel(pR.add(pO.subtract(pR).normalize(32)), d.angR + "°", pal.teal, 11.5, pal);

      drawPin(pP, "cqP", pal.amber, !isProof, pal, "P");
      drawPin(pQ, "cqQ", pal.fg, !isProof, pal, "Q");
      drawPin(pR, "cqR", pal.teal, !isProof, pal, "R");
      drawPin(pS, "cqS", pal.fg, !isProof, pal, "S");
    }

    function renderTangentKite(pal, d, isProof) {
      var w = ps.view.size.width, h = ps.view.size.height;
      var kRad = state.kAngle * DEG;
      var ok = Math.max(state.r_m * 1.12, state.ok_m);
      // Shift O gently away from K so the whole kite stays centered in 360px
      var ox = w * 0.5 - Math.cos(kRad) * w * 0.16;
      var oy = h * 0.52 + Math.sin(kRad) * h * 0.12;
      var pxPerM = Math.min(w * 0.44, h * 0.44) / Math.max(ok * 0.56 + state.r_m * 0.52, 16);
      var rPx = state.r_m * pxPerM;
      geomCtx = { ox: ox, oy: oy, pxPerM: pxPerM, rPx: rPx };

      drawGridAndRim(pal, false, ox, oy, rPx);
      var pO = new ps.Point(ox, oy);
      var pK = new ps.Point(ox + ok * pxPerM * Math.cos(kRad), oy - ok * pxPerM * Math.sin(kRad));
      var alpha = Math.acos(state.r_m / ok) * RAD;
      var pM = toPt(state.kAngle + alpha, rPx, ox, oy);
      var pN = toPt(state.kAngle - alpha, rPx, ox, oy);

      // Kite fill
      var kite = new ps.Path([pO, pM, pK, pN]); kite.closed = true;
      kite.fillColor = withAlpha(pal.teal, 0.09);
      regPart("kite-OMKN", kite.bounds);

      // Proof step highlights
      if (isProof && state.subMode === "rhs" && state.step >= 3) {
        var t1 = new ps.Path([pO, pM, pK]); t1.closed = true; t1.fillColor = withAlpha(pal.teal, 0.18);
        var t2 = new ps.Path([pO, pN, pK]); t2.closed = true; t2.fillColor = withAlpha(pal.amber, 0.18);
      }

      // Radii OM, ON
      var rOM = new ps.Path.Line(pO, pM); rOM.strokeColor = pal.amber; rOM.strokeWidth = 2.1;
      var rON = new ps.Path.Line(pO, pN); rON.strokeColor = pal.amber; rON.strokeWidth = 2.1;
      regPart("radius-OM", rOM.bounds.expand(10));
      drawTick(pO, pM, 1, pal.amber); drawTick(pO, pN, 1, pal.amber);

      // Tangents KM, KN
      var tKM = new ps.Path.Line(pK, pM); tKM.strokeColor = pal.teal; tKM.strokeWidth = 2.4;
      var tKN = new ps.Path.Line(pK, pN); tKN.strokeColor = pal.teal; tKN.strokeWidth = 2.4;
      regPart("tangent-KM", tKM.bounds.expand(10));
      regPart("tangent-KN", tKN.bounds.expand(10));
      drawTick(pK, pM, 2, pal.teal); drawTick(pK, pN, 2, pal.teal);

      // Right angle squares at M, N
      var sqM = drawRightSquare(pM, pO, pK, 10, pal.amber);
      drawRightSquare(pN, pO, pK, 10, pal.amber);
      regPart("right-angle-M", sqM.bounds.expand(12));

      // Optional symmetry axis OK
      if (state.showAxis || (isProof && state.subMode === "rhs" && state.step >= 2)) {
        var ax = new ps.Path.Line(pO, pK);
        ax.strokeColor = pal.sky; ax.strokeWidth = 1.9; ax.dashArray = [5, 4];
        regPart("axis-OK", ax.bounds.expand(10));
      }

      // Optional chord MN
      if (state.showChordMN || (isProof && state.subMode === "isosceles")) {
        var chMN = new ps.Path.Line(pM, pN);
        chMN.strokeColor = pal.violet; chMN.strokeWidth = 2;
        regPart("chord-MN", chMN.bounds.expand(10));
      }

      // Angle wedges at O and K
      drawVertexWedge(pO, pM, pN, 22, withAlpha(pal.amber, 0.28), pal.amber);
      drawVertexWedge(pK, pM, pN, 24, withAlpha(pal.teal, 0.3), pal.teal);
      drawLabel(pO.add(pK.subtract(pO).normalize(34)), d.angMON + "°", pal.amber, 10.5, pal, true);
      drawLabel(pK.add(pO.subtract(pK).normalize(38)), d.angMKN + "°", pal.teal, 10.5, pal, true);

      // Length callouts
      var midKM = pK.add(pM).multiply(0.5);
      var outN = pM.subtract(pO).normalize(14);
      drawLabel(midKM.add(outN), fmt1(d.KM) + "m", pal.teal, 10.5, pal, true);

      drawPin(pM, "M", pal.amber, false, pal, "M", ox, oy);
      drawPin(pN, "N", pal.amber, false, pal, "N", ox, oy);
      drawPin(pK, "tkK", pal.teal, !isProof, pal, "K", ox, oy);
    }

    function renderAltSegment(pal, d, isProof) {
      drawGridAndRim(pal, false);
      var pO = new ps.Point(cx, cy);

      if (isProof && state.subMode === "parallel") {
        // Twin tangents PA, PB (∠APB=56°) + parallel chord AC ∥ PB
        var pA = toPt(208), pB = toPt(332), pC = toPt(96);
        var pP = new ps.Point(cx, cy + R / Math.sin(28 * DEG) * 0.62); // visual external apex
        // Exact tangent intersection of A(208°) and B(332°): y = cy + R / sin(28°) would be far; scale circle slightly smaller!
        var rS = R * 0.72, cyS = cy - 20;
        ps.project.activeLayer.removeChildren();
        drawGridAndRim(pal, false, cx, cyS, rS);
        pO = new ps.Point(cx, cyS);
        pA = toPt(208, rS, cx, cyS); pB = toPt(332, rS, cx, cyS); pC = toPt(96, rS, cx, cyS);
        var dOP = rS / Math.cos(62 * DEG);
        pP = new ps.Point(cx, cyS + dOP);
        var tPA = new ps.Path.Line(pP, pA); tPA.strokeColor = pal.amber; tPA.strokeWidth = 2.2;
        var tPB = new ps.Path.Line(pP, pB); tPB.strokeColor = pal.amber; tPB.strokeWidth = 2.2;
        drawTick(pP, pA, 1, pal.amber); drawTick(pP, pB, 1, pal.amber);
        var tri = new ps.Path([pA, pB, pC]); tri.closed = true;
        tri.fillColor = withAlpha(pal.teal, 0.14); tri.strokeColor = pal.teal; tri.strokeWidth = 2.2;
        drawParallelArrow(pA, pC, pal.sky); drawParallelArrow(pP, pB, pal.sky);
        drawVertexWedge(pB, pP, pA, 18, withAlpha(pal.amber, 0.34), pal.amber);
        drawVertexWedge(pA, pC, pB, 18, withAlpha(pal.sky, 0.34), pal.sky);
        drawVertexWedge(pC, pA, pB, 18, withAlpha(pal.teal, 0.34), pal.teal);
        drawLabel(pP.add(new ps.Point(0, -18)), "56°", pal.amber, 10.5, pal);
        drawLabel(pA.add(new ps.Point(22, -6)), "62°", pal.sky, 10.5, pal);
        drawLabel(pC.add(new ps.Point(4, 24)), "62°", pal.teal, 10.5, pal);
        drawPin(pA, "A", pal.amber, false, pal, "A", cx, cyS);
        drawPin(pB, "B", pal.amber, false, pal, "B", cx, cyS);
        drawPin(pC, "C", pal.teal, false, pal, "C", cx, cyS);
        drawPin(pP, "P", pal.amber, false, pal, "P", cx, cyS);
        return;
      }

      var pM = toPt(state.asM), pP = toPt(state.asP), pR = toPt(state.asR), pS = toPt(state.asS);
      var pT = new ps.Point(cx - R * 1.18, pM.y);
      var pU = new ps.Point(cx + R * 1.18, pM.y);

      var tang = new ps.Path.Line(pT, pU); tang.strokeColor = pal.amber; tang.strokeWidth = 2.5;
      regPart("tangent-TMU", tang.bounds.expand(14));
      drawLabel(pT.add(new ps.Point(-6, 14)), "T", pal.amber, 11, pal);
      drawLabel(pU.add(new ps.Point(6, 14)), "U", pal.amber, 11, pal);

      // Chord MP
      var chMP = new ps.Path.Line(pM, pP); chMP.strokeColor = pal.fg; chMP.strokeWidth = 2.4;
      regPart("chord-MP", chMP.bounds.expand(12));

      // Diameter helper MD
      if (state.showDiamMD || isProof) {
        var pD = toPt(90);
        var diam = new ps.Path.Line(pM, pD);
        diam.strokeColor = pal.sky; diam.strokeWidth = 2; diam.dashArray = [5, 4];
        regPart("diameter-MD", diam.bounds.expand(10));
        drawRightSquare(pM, pU, pD, 10, pal.sky);
        if (!isProof || state.step >= 2) {
          var chDP = new ps.Path.Line(pD, pP); chDP.strokeColor = pal.sky; chDP.strokeWidth = 1.8;
          drawRightSquare(pP, pM, pD, 10, pal.sky);
          var wD = drawVertexWedge(pD, pM, pP, 22, withAlpha(pal.sky, 0.34), pal.sky);
          if (wD) regPart("angle-MDP", wD.bounds.expand(12));
          drawLabel(pD.add(new ps.Point(10, 32)), d.angUMP + "°", pal.sky, 11, pal);
        }
        drawPin(pD, "D", pal.sky, false, pal);
      }

      // Opposite-segment triangle MRP
      if (!isProof || state.step >= 3) {
        var triR = new ps.Path([pM, pR, pP]); triR.strokeColor = pal.teal; triR.strokeWidth = 2.1;
        var wR = drawVertexWedge(pR, pM, pP, 22, withAlpha(pal.teal, 0.34), pal.teal);
        if (wR) regPart("angle-MRP", wR.bounds.expand(12));
        drawLabel(pR.add(pO.subtract(pR).normalize(32)), d.angMRP + "°", pal.teal, 11.5, pal);
        drawPin(pR, "asR", pal.teal, !isProof, pal, "R");
      }

      // Same-side triangle MSP (bench only)
      if (!isProof) {
        var triS = new ps.Path([pM, pS, pP]); triS.strokeColor = withAlpha(pal.crimson, 0.7); triS.strokeWidth = 1.6; triS.dashArray = [4, 4];
        var wS = drawVertexWedge(pS, pM, pP, 18, withAlpha(pal.crimson, 0.25), pal.crimson);
        if (wS) regPart("angle-MSP", wS.bounds.expand(12));
        drawLabel(pS.add(pO.subtract(pS).normalize(28)), d.angMSP + "°", pal.crimson, 10.5, pal);
        drawPin(pS, "asS", pal.crimson, true, pal, "S");
      }

      // Tangent-chord wedge ∠UMP
      var wUMP = drawVertexWedge(pM, pU, pP, 26, withAlpha(pal.amber, 0.36), pal.amber);
      if (wUMP) regPart("angle-UMP", wUMP.bounds.expand(12));
      drawLabel(pM.add(new ps.Point(34, -10)), d.angUMP + "°", pal.amber, 11.5, pal);

      // Animated sweep ghost
      if (state.sweepT > 0 && state.sweepT < 1) {
        var tgt = state.sweepType === "obtuse" ? pS : pR;
        var colS = state.sweepType === "obtuse" ? pal.crimson : pal.amber;
        var pos = pM.add(tgt.subtract(pM).multiply(state.sweepT));
        var g = new ps.Path.Circle(pos, 18);
        g.fillColor = withAlpha(colS, 0.42); g.strokeColor = colS; g.strokeWidth = 2;
        regPart("sweep-wedge", g.bounds.expand(10));
      } else {
        regPart("sweep-wedge", wUMP ? wUMP.bounds.expand(12) : new ps.Rectangle(pM.x - 20, pM.y - 20, 40, 40));
      }

      drawPin(pM, "M", pal.amber, false, pal);
      drawPin(pP, "asP", pal.fg, !isProof, pal, "P");
    }

    function renderIntersectingChords(pal, d, isProof) {
      var w = ps.view.size.width, h = ps.view.size.height;

      if (isProof && state.subMode === "arc-chord") {
        drawGridAndRim(pal, false);
        var pO = new ps.Point(cx, cy);
        var half = state.arcTheta * 0.5;
        var pA = toPt(270 - half), pB = toPt(270 + half), pM = pA.add(pB).multiply(0.5);
        drawArcWedge(pO, 270 - half, state.arcTheta, 26, withAlpha(pal.amber, 0.3), pal.amber);
        var arcP = new ps.Path();
        for (var i = 0; i <= 20; i++) arcP.add(toPt(270 - half + (state.arcTheta * i) / 20));
        arcP.strokeColor = pal.amber; arcP.strokeWidth = 3.5;
        regPart("arc-AB", arcP.bounds.expand(10));
        var ch = new ps.Path.Line(pA, pB); ch.strokeColor = pal.teal; ch.strokeWidth = 2.4;
        regPart("chord-AB", ch.bounds.expand(10));
        new ps.Path([pA, pO, pB]).strokeColor = pal.amber;
        var om = new ps.Path.Line(pO, pM); om.strokeColor = pal.sky; om.dashArray = [4, 3];
        drawRightSquare(pM, pO, pA, 9, pal.sky);
        drawLabel(toPt(270, 40), state.arcTheta + "°", pal.amber, 11.5, pal);
        drawLabel(pM.add(new ps.Point(0, 16)), "c = " + d.chordLen.toFixed(1) + " cm", pal.teal, 10.5, pal, true);
        drawPin(pA, "A", pal.teal, false, pal); drawPin(pB, "B", pal.teal, false, pal);
        return;
      }

      // Dual region: circle on left, area boxes (bench) or similar triangle pull-out (zoom) on right
      var leftW = w * 0.63;
      var ox = state.subMode === "internal" ? leftW * 0.50 : leftW * 0.38;
      var oy = h * 0.52;
      var rPx = state.subMode === "internal" ? Math.min(leftW * 0.40, h * 0.38) : Math.min(leftW * 0.27, h * 0.32);
      var rModel = state.subMode === "internal" ? state.icR : state.extR;
      var pxPerU = rPx / rModel;
      geomCtx = { ox: ox, oy: oy, pxPerU: pxPerU, rPx: rPx, rModel: rModel };

      drawGridAndRim(pal, true, ox, oy, rPx);
      var mapPt = function (pt) { return new ps.Point(ox + pt.x * pxPerU, oy - pt.y * pxPerU); };

      if (state.subMode === "internal") {
        var a1 = state.icAng1 * DEG, a2 = state.icAng2 * DEG;
        var lc1 = lineCircle(state.icX, state.icY, Math.cos(a1), Math.sin(a1), state.icR);
        var lc2 = lineCircle(state.icX, state.icY, Math.cos(a2), Math.sin(a2), state.icR);
        var pX = mapPt({ x: state.icX, y: state.icY });
        var pA = mapPt(lc1.p1), pB = mapPt(lc1.p2), pC = mapPt(lc2.p1), pD = mapPt(lc2.p2);

        if (isProof) {
          var t1 = new ps.Path([pA, pX, pC]); t1.closed = true; t1.fillColor = withAlpha(pal.teal, 0.18);
          var t2 = new ps.Path([pD, pX, pB]); t2.closed = true; t2.fillColor = withAlpha(pal.amber, 0.18);
          regPart("tri-1", t1.bounds); regPart("tri-2", t2.bounds);
          new ps.Path.Line(pA, pC).strokeColor = pal.sky;
          new ps.Path.Line(pD, pB).strokeColor = pal.sky;
          if (state.step >= 1) {
            drawVertexWedge(pA, pX, pC, 16, withAlpha(pal.teal, 0.4), pal.teal);
            drawVertexWedge(pD, pX, pB, 16, withAlpha(pal.teal, 0.4), pal.teal);
          }
          if (state.step >= 2) {
            drawVertexWedge(pX, pA, pC, 14, withAlpha(pal.amber, 0.4), pal.amber);
            drawVertexWedge(pX, pD, pB, 14, withAlpha(pal.amber, 0.4), pal.amber);
          }
        }

        var c1 = new ps.Path.Line(pA, pB); c1.strokeColor = pal.teal; c1.strokeWidth = 2.4;
        var c2 = new ps.Path.Line(pC, pD); c2.strokeColor = pal.amber; c2.strokeWidth = 2.4;
        regPart("chord-AB", c1.bounds.expand(8));
        regPart("chord-CD", c2.bounds.expand(8));

        var pinX = drawPin(pX, "icX", pal.sky, !isProof, pal, "X", ox, oy);
        regPart("junction-X", pinX.bounds.expand(12));
        drawPin(pA, "A", pal.teal, false, pal, "A", ox, oy);
        drawPin(pB, "B", pal.teal, false, pal, "B", ox, oy);
        drawPin(pC, "C", pal.amber, false, pal, "C", ox, oy);
        drawPin(pD, "D", pal.amber, false, pal, "D", ox, oy);

        // Right panel: paired area rectangles (bench) or pullout triangles (zoom)
        var rx = leftW + 8, rw = w - leftW - 16;
        if (!isProof) {
          var maxSide = Math.max(d.AX, d.XB, d.CX, d.XD, 8);
          var boxScale = Math.min(rw / maxSide, (h * 0.32) / maxSide) * 0.85;
          var b1 = new ps.Path.Rectangle(new ps.Point(rx, h * 0.16), new ps.Size(Math.max(24, d.AX * boxScale), Math.max(20, d.XB * boxScale)));
          b1.fillColor = withAlpha(pal.teal, 0.25); b1.strokeColor = pal.teal; b1.strokeWidth = 2;
          regPart("area-box-1", b1.bounds.expand(6));
          drawLabel(new ps.Point(rx + rw * 0.5, h * 0.12), "AX·XB = " + fmt1(d.prodAB), pal.teal, 10.5, pal);

          var b2 = new ps.Path.Rectangle(new ps.Point(rx, h * 0.58), new ps.Size(Math.max(24, d.CX * boxScale), Math.max(20, d.XD * boxScale)));
          b2.fillColor = withAlpha(pal.amber, 0.25); b2.strokeColor = pal.amber; b2.strokeWidth = 2;
          regPart("area-box-2", b2.bounds.expand(6));
          drawLabel(new ps.Point(rx + rw * 0.5, h * 0.54), "CX·XD = " + fmt1(d.prodCD), pal.amber, 10.5, pal);
        } else {
          var po = new ps.Path.Rectangle(new ps.Point(rx, h * 0.14), new ps.Size(rw, h * 0.72), 8);
          po.fillColor = withAlpha(pal.bg2, 0.85); po.strokeColor = pal.line; po.strokeWidth = 1.2;
          regPart("pullout", po.bounds);
          drawLabel(new ps.Point(rx + rw * 0.5, h * 0.24), "△AXC ~ △DXB", pal.fg, 10.5, pal);
          drawLabel(new ps.Point(rx + rw * 0.5, h * 0.42), "AX / DX = " + d.ratio1, pal.teal, 10, pal);
          drawLabel(new ps.Point(rx + rw * 0.5, h * 0.56), "CX / BX = " + d.ratio2, pal.amber, 10, pal);
          drawLabel(new ps.Point(rx + rw * 0.5, h * 0.74), "AX·XB = CX·XD", pal.ok, 10, pal);
        }
        return;
      }

      // External Tangent-Secant or Secant-Secant
      var pPext = mapPt({ x: state.extPx, y: state.extPy });
      var opD = Math.hypot(state.extPx, state.extPy);
      var pAng = Math.atan2(state.extPy, state.extPx) * RAD;
      var tAlpha = Math.acos(Math.min(0.99, state.extR / opD)) * RAD;
      var pT = toPt(pAng + tAlpha, rPx, ox, oy);

      var sa1 = state.extSecAng * DEG;
      var s1 = lineCircle(state.extPx, state.extPy, Math.cos(sa1), Math.sin(sa1), state.extR);
      var pE = s1 ? mapPt(Math.abs(s1.t1) < Math.abs(s1.t2) ? s1.p1 : s1.p2) : toPt(30, rPx, ox, oy);
      var pF = s1 ? mapPt(Math.abs(s1.t1) < Math.abs(s1.t2) ? s1.p2 : s1.p1) : toPt(150, rPx, ox, oy);

      // Whole secant PF
      var lPF = new ps.Path.Line(pPext, pF); lPF.strokeColor = pal.amber; lPF.strokeWidth = 2.4;
      regPart("whole-secant-PF", lPF.bounds.expand(8));
      var lPE = new ps.Path.Line(pPext, pE); lPE.strokeColor = pal.sky; lPE.strokeWidth = 3;

      if (state.subMode === "tangent-secant") {
        var lPT = new ps.Path.Line(pPext, pT); lPT.strokeColor = pal.teal; lPT.strokeWidth = 2.6;
        regPart("tangent-PT", lPT.bounds.expand(8));
        if (isProof) {
          new ps.Path.Line(pT, pE).strokeColor = pal.sky;
          new ps.Path.Line(pT, pF).strokeColor = pal.violet;
          if (state.step >= 2) {
            drawVertexWedge(pT, pPext, pE, 16, withAlpha(pal.amber, 0.4), pal.amber);
            drawVertexWedge(pF, pPext, pT, 16, withAlpha(pal.amber, 0.4), pal.amber);
          }
        }
        drawPin(pT, "T", pal.teal, false, pal, "T", ox, oy);
      } else {
        var sa2 = state.extSec2Ang * DEG;
        var s2 = lineCircle(state.extPx, state.extPy, Math.cos(sa2), Math.sin(sa2), state.extR);
        if (s2) {
          var pG = mapPt(Math.abs(s2.t1) < Math.abs(s2.t2) ? s2.p1 : s2.p2);
          var pH = mapPt(Math.abs(s2.t1) < Math.abs(s2.t2) ? s2.p2 : s2.p1);
          var lPH = new ps.Path.Line(pPext, pH); lPH.strokeColor = pal.teal; lPH.strokeWidth = 2.3;
          drawPin(pG, "G", pal.teal, false, pal, "G", ox, oy);
          drawPin(pH, "H", pal.teal, false, pal, "H", ox, oy);
        }
      }

      drawPin(pE, "E", pal.sky, false, pal, "E", ox, oy);
      drawPin(pF, "F", pal.amber, false, pal, "F", ox, oy);
      drawPin(pPext, "extP", pal.amber, !isProof, pal, "P", ox, oy);

      // Right area boxes
      var rx2 = leftW + 8, rw2 = w - leftW - 16;
      if (!isProof) {
        var bScale = Math.min(rw2 / 10, (h * 0.25) / 10);
        var sqS = Math.max(24, d.PT * bScale);
        var boxA = new ps.Path.Rectangle(new ps.Point(rx2, h * 0.14), new ps.Size(sqS, sqS));
        boxA.fillColor = withAlpha(pal.teal, 0.25); boxA.strokeColor = pal.teal; boxA.strokeWidth = 2;
        regPart("area-box-1", boxA.bounds.expand(6));
        drawLabel(new ps.Point(rx2 + rw2 * 0.5, h * 0.10), state.subMode === "secant-secant" ? ("PG·PH=" + fmt1(d.prodPGH)) : ("PT²=" + fmt1(d.PT2)), pal.teal, 10, pal);

        var boxB = new ps.Path.Rectangle(new ps.Point(rx2, h * 0.48), new ps.Size(Math.max(22, d.PE * bScale), Math.max(22, d.PF * bScale)));
        boxB.fillColor = withAlpha(pal.amber, 0.25); boxB.strokeColor = pal.amber; boxB.strokeWidth = 2;
        regPart("area-box-2", boxB.bounds.expand(6));
        drawLabel(new ps.Point(rx2 + rw2 * 0.5, h * 0.44), "PE·PF=" + fmt1(d.prodPEF), pal.amber, 10, pal);

        if (state.showTrap) {
          var boxT = new ps.Path.Rectangle(new ps.Point(rx2, h * 0.80), new ps.Size(Math.max(18, d.PE * bScale), Math.max(14, d.EF * bScale * 0.7)));
          boxT.fillColor = withAlpha(pal.crimson, 0.28); boxT.strokeColor = pal.crimson; boxT.strokeWidth = 2;
          drawLabel(new ps.Point(rx2 + rw2 * 0.5, h * 0.77), "TRAP PE·EF=" + fmt1(d.trapPE_EF), pal.crimson, 9.5, pal);
        }
      } else {
        var po2 = new ps.Path.Rectangle(new ps.Point(rx2, h * 0.14), new ps.Size(rw2, h * 0.72), 8);
        po2.fillColor = withAlpha(pal.bg2, 0.85); po2.strokeColor = pal.line; po2.strokeWidth = 1.2;
        regPart("pullout", po2.bounds);
        drawLabel(new ps.Point(rx2 + rw2 * 0.5, h * 0.24), "△PTE ~ △PFT", pal.fg, 10.5, pal);
        drawLabel(new ps.Point(rx2 + rw2 * 0.5, h * 0.44), "PT/PF = PE/PT", pal.teal, 10, pal);
        drawLabel(new ps.Point(rx2 + rw2 * 0.5, h * 0.64), "PT² = PE·PF", pal.amber, 10.5, pal);
        drawLabel(new ps.Point(rx2 + rw2 * 0.5, h * 0.78), fmt1(d.PT2) + " = " + fmt1(d.prodPEF), pal.ok, 10, pal);
      }
    }

    function renderSolver(pal, d) {
      var pO = new ps.Point(cx, cy);
      var sm = buildSolverModel(state.solverPreset);
      var tgt = d.target;
      var dimCol = withAlpha(pal.fg, 0.22);

      // Special intersecting-circles layout for preset 5
      if (state.solverPreset === "intersecting-circles") {
        var r2 = R * 0.78;
        var c1x = cx - r2 * 0.52, c2x = cx + r2 * 0.48;
        drawGridAndRim(pal, true, c2x, cy, r2);
        var rim1 = new ps.Path.Circle([c1x, cy], r2);
        rim1.strokeColor = withAlpha(pal.sky, 0.78); rim1.strokeWidth = 2.1;
        // Centre O of Circle 2 lies on Circle 1!
        var pO2 = new ps.Point(c2x, cy);
        var pM = toPt(120, r2, c2x, cy), pN = toPt(240, r2, c2x, cy);
        var pP = toPt(180, r2, c1x, cy), pQ = toPt(0, r2, c2x, cy);
        new ps.Path([pM, pP, pN]).strokeColor = pal.sky;
        new ps.Path([pM, pQ, pN]).strokeColor = pal.teal;
        if (state.auxLines || state.marked || tgt === "MON") {
          var aux = new ps.Path([pM, pO2, pN]); aux.strokeColor = pal.amber; aux.strokeWidth = 2.3; aux.dashArray = [5, 3];
          if (tgt === "MON") {
            var q1 = new ps.Path([pM, pP, pN, pO2]); q1.closed = true;
            q1.fillColor = withAlpha(pal.ok, 0.16); q1.strokeColor = pal.ok; q1.strokeWidth = 2.2;
            regPart("shape-overlay", q1.bounds);
          }
        }
        if (tgt === "MQN") {
          var arr = new ps.Path([pM, pQ, pN]); arr.strokeColor = pal.teal; arr.strokeWidth = 2.5;
          regPart("shape-overlay", arr.bounds);
        }
        drawLabel(pP.add(new ps.Point(24, 4)), "64°", pal.sky, 11, pal);
        drawPin(pM, "M", pal.amber, false, pal, "M", c2x, cy);
        drawPin(pN, "N", pal.amber, false, pal, "N", c2x, cy);
        drawPin(pP, "P", pal.sky, false, pal, "P", c1x, cy);
        drawPin(pQ, "Q", pal.teal, false, pal, "Q", c2x, cy);
        drawPin(pO2, "O", pal.amber, false, pal, "O", c1x, cy);
        regPart("audit-board", new ps.Rectangle(cx - R - 18, cy - R - 18, (R + 18) * 2, (R + 18) * 2));
        return;
      }

      drawGridAndRim(pal, false);
      regPart("audit-board", new ps.Rectangle(cx - R - 18, cy - R - 18, (R + 18) * 2, (R + 18) * 2));

      // Preset 1: Oke-Ado Final Audit (default)
      if (state.solverPreset === "oke-ado") {
        var sA = toPt(210), sB = toPt(330), sC = toPt(30), sD = toPt(120);
        var tDir = new ps.Point(Math.cos(300 * DEG), -Math.sin(300 * DEG));
        var sT1 = sA.add(tDir.multiply(72)), sT2 = sA.subtract(tDir.multiply(38));

        new ps.Path([sA, sB, sC, sD, sA]).strokeColor = dimCol;
        new ps.Path.Line(sA, sC).strokeColor = dimCol;
        new ps.Path.Line(sB, sD).strokeColor = dimCol;
        new ps.Path.Line(pO, sB).strokeColor = dimCol;
        new ps.Path.Line(sT1, sT2).strokeColor = dimCol;

        if (state.marked) {
          drawTick(pO, sA, 1, pal.amber); drawTick(pO, sB, 1, pal.amber); drawTick(pO, sC, 1, pal.amber);
          drawRightSquare(sB, sA, sC, 10, pal.teal);
          drawRightSquare(sD, sA, sC, 10, pal.teal);
          drawRightSquare(sA, pO, sT1, 10, pal.amber);
        }

        if (tgt === "AOB") {
          var sh = new ps.Path([pO, sA, sB]); sh.closed = true;
          sh.fillColor = withAlpha(pal.amber, 0.16); sh.strokeColor = pal.amber; sh.strokeWidth = 2.4;
          drawArcWedge(pO, 210, 120, 23, withAlpha(pal.amber, 0.36), pal.amber);
          regPart("shape-overlay", sh.bounds);
        } else if (tgt === "ACB") {
          var a1 = new ps.Path([sA, pO, sB]); a1.strokeColor = pal.amber; a1.strokeWidth = 2.2;
          var a2 = new ps.Path([sA, sC, sB]); a2.strokeColor = pal.teal; a2.strokeWidth = 2.4;
          drawVertexWedge(sC, sA, sB, 22, withAlpha(pal.teal, 0.35), pal.teal);
          regPart("shape-overlay", a2.bounds);
        } else if (tgt === "ABC") {
          var se = new ps.Path([sA, sB, sC]); se.closed = true;
          se.fillColor = withAlpha(pal.teal, 0.14); se.strokeColor = pal.teal; se.strokeWidth = 2.4;
          drawRightSquare(sB, sA, sC, 12, pal.teal);
          regPart("shape-overlay", se.bounds);
        } else if (tgt === "BCD") {
          var cyq = new ps.Path([sA, sB, sC, sD]); cyq.closed = true;
          cyq.fillColor = withAlpha(pal.violet, 0.16); cyq.strokeColor = pal.violet; cyq.strokeWidth = 2.4;
          drawVertexWedge(sA, sD, sB, 20, withAlpha(pal.amber, 0.3), pal.amber);
          drawVertexWedge(sC, sD, sB, 20, withAlpha(pal.teal, 0.35), pal.teal);
          regPart("shape-overlay", cyq.bounds);
        } else if (tgt === "TAB") {
          var tl = new ps.Path.Line(sT2, sT1); tl.strokeColor = pal.amber; tl.strokeWidth = 2.5;
          var tr = new ps.Path([sA, sB, sC]); tr.closed = true; tr.strokeColor = pal.teal; tr.strokeWidth = 2.1;
          drawVertexWedge(sA, sT1, sB, 24, withAlpha(pal.amber, 0.36), pal.amber);
          regPart("shape-overlay", tr.bounds);
        }

        // Clickable unknown badges
        var badgePos = {
          AOB: toPt(270, 36),
          ACB: sC.add(pO.subtract(sC).normalize(34)),
          ABC: sB.add(pO.subtract(sB).normalize(30)),
          BCD: sC.add(new ps.Point(-22, -10)),
          TAB: sA.add(new ps.Point(16, 26))
        };
        for (var i = 0; i < sm.targets.length; i++) {
          var tk = sm.targets[i];
          var bp = badgePos[tk.key];
          var isSol = !!state.solved[tk.key];
          var isCur = tk.key === tgt;
          var col = isSol ? pal.ok : (isCur ? pal.amber : pal.sky);
          drawLabel(bp, isSol ? (tk.val + "°") : (isCur ? (tk.label + "=?") : "?"), col, isCur ? 11.5 : 10.5, pal, true);
          clickTargets.push({ key: tk.key, pt: bp, r: 24 });
        }
        drawLabel(sT1.add(new ps.Point(8, 6)), "T", pal.amber, 11, pal);
        drawPin(sA, "A", pal.amber, false, pal); drawPin(sB, "B", pal.teal, false, pal);
        drawPin(sC, "C", pal.amber, false, pal); drawPin(sD, "D", pal.violet, false, pal);
        return;
      }

      // Generic renderer for Presets 2, 3, 4, 6
      var pKeys = Object.keys(sm.pts);
      var ptMap = {};
      var polyPts = [];
      for (var j = 0; j < pKeys.length; j++) {
        ptMap[pKeys[j]] = toPt(sm.pts[pKeys[j]]);
        polyPts.push(ptMap[pKeys[j]]);
      }
      var basePoly = new ps.Path(polyPts); basePoly.closed = true;
      basePoly.fillColor = withAlpha(pal.teal, 0.08); basePoly.strokeColor = withAlpha(pal.fg, 0.55); basePoly.strokeWidth = 2;
      regPart("shape-overlay", basePoly.bounds);

      if (pKeys.length === 4) {
        var diag1 = new ps.Path.Line(polyPts[0], polyPts[2]); diag1.strokeColor = dimCol;
        var diag2 = new ps.Path.Line(polyPts[1], polyPts[3]); diag2.strokeColor = dimCol;
      }
      if (state.marked || state.auxLines) {
        for (var k = 0; k < Math.min(2, polyPts.length); k++) {
          var rL = new ps.Path.Line(pO, polyPts[k]); rL.strokeColor = pal.amber; rL.strokeWidth = 1.8;
          drawTick(pO, polyPts[k], 1, pal.amber);
        }
      }
      for (var mIdx = 0; mIdx < pKeys.length; mIdx++) {
        drawPin(ptMap[pKeys[mIdx]], pKeys[mIdx], pal.teal, false, pal);
      }
      // Show active target callout cleanly at top
      var curT = d.targetInfo;
      drawLabel(new ps.Point(cx, cy - R - 13), curT.label + (state.solved[curT.key] ? (" = " + curT.val + "° ✓") : " = ? (" + curT.pattern + ")"), state.solved[curT.key] ? pal.ok : pal.amber, 10.5, pal, true);
    }

    function renderAuxClinic(pal, d) {
      var pO = new ps.Point(cx, cy);
      if (state.subMode === "intersecting") {
        var r2 = R * 0.78;
        var c1x = cx - r2 * 0.52, c2x = cx + r2 * 0.48;
        drawGridAndRim(pal, true, c2x, cy, r2);
        var rim1 = new ps.Path.Circle([c1x, cy], r2);
        rim1.strokeColor = withAlpha(pal.sky, 0.78); rim1.strokeWidth = 2.1;
        var pO2 = new ps.Point(c2x, cy);
        var pM = toPt(120, r2, c2x, cy), pN = toPt(240, r2, c2x, cy);
        var pP = toPt(180, r2, c1x, cy), pQ = toPt(0, r2, c2x, cy);
        new ps.Path([pM, pP, pN]).strokeColor = pal.sky;
        new ps.Path([pM, pQ, pN]).strokeColor = pal.teal;
        if (state.auxLines) {
          var qGood = new ps.Path([pM, pP, pN, pO2]); qGood.closed = true;
          qGood.fillColor = withAlpha(pal.ok, 0.18); qGood.strokeColor = pal.ok; qGood.strokeWidth = 2.2;
          regPart("cyclic-MPNO", qGood.bounds);
          var qBad = new ps.Path([pM, pQ, pN, pO2]); qBad.closed = true;
          qBad.fillColor = withAlpha(pal.crimson, 0.14); qBad.strokeColor = pal.crimson; qBad.strokeWidth = 1.8; qBad.dashArray = [4, 4];
          regPart("trap-MQNO", qBad.bounds);
          var aux = new ps.Path([pM, pO2, pN]); aux.strokeColor = pal.amber; aux.strokeWidth = 2.5; aux.dashArray = [5, 3];
          regPart("aux-lines", aux.bounds.expand(10));
          drawLabel(new ps.Point(c1x, cy + r2 + 16), "MPNO: CYCLIC ✓", pal.ok, 10, pal, true);
          drawLabel(new ps.Point(c2x + 12, cy + r2 + 16), "MQNO: NOT ✗", pal.crimson, 10, pal, true);
        }
        drawPin(pM, "M", pal.amber, false, pal, "M", c2x, cy);
        drawPin(pN, "N", pal.amber, false, pal, "N", c2x, cy);
        drawPin(pP, "P", pal.sky, false, pal, "P", c1x, cy);
        drawPin(pQ, "Q", pal.teal, false, pal, "Q", c2x, cy);
        drawPin(pO2, "O", pal.amber, false, pal, "O", c1x, cy);
        return;
      }

      if (state.subMode === "common-chord") {
        var rC = R * 0.76;
        var lCx = cx - rC * 0.56, rCx = cx + rC * 0.56;
        drawGridAndRim(pal, true, lCx, cy, rC);
        var rimR = new ps.Path.Circle([rCx, cy], rC); rimR.strokeColor = withAlpha(pal.teal, 0.78); rimR.strokeWidth = 2.1;
        var pX = new ps.Point(cx, cy - rC * 0.82), pY = new ps.Point(cx, cy + rC * 0.82);
        var pA = toPt(145, rC, lCx, cy), pB = toPt(215, rC, lCx, cy);
        var pC = toPt(35, rC, rCx, cy), pD = toPt(325, rC, rCx, cy);
        new ps.Path([pA, pX, pC, pD, pY, pB, pA]).strokeColor = pal.fg;
        if (state.auxLines) {
          var cc = new ps.Path.Line(pX, pY); cc.strokeColor = pal.amber; cc.strokeWidth = 2.6; cc.dashArray = [6, 3];
          regPart("common-chord", cc.bounds.expand(12)); regPart("aux-lines", cc.bounds.expand(12));
          drawLabel(new ps.Point(cx, cy - rC - 13), "Common chord XY creates 2 cyclic quads!", pal.amber, 10, pal, true);
        }
        drawPin(pX, "X", pal.amber, false, pal); drawPin(pY, "Y", pal.amber, false, pal);
        drawPin(pA, "A", pal.sky, false, pal, "A", lCx, cy); drawPin(pB, "B", pal.sky, false, pal, "B", lCx, cy);
        drawPin(pC, "C", pal.teal, false, pal, "C", rCx, cy); drawPin(pD, "D", pal.teal, false, pal, "D", rCx, cy);
        return;
      }

      // diameter-tangent
      drawGridAndRim(pal, false);
      var pM = toPt(270), pP = toPt(38), pD = toPt(90);
      new ps.Path.Line([cx - R * 1.15, pM.y], [cx + R * 1.15, pM.y]).strokeColor = pal.amber;
      new ps.Path.Line(pM, pP).strokeColor = pal.fg;
      if (state.auxLines) {
        var dm = new ps.Path.Line(pM, pD); dm.strokeColor = pal.sky; dm.strokeWidth = 2.4; dm.dashArray = [5, 4];
        var dp = new ps.Path.Line(pD, pP); dp.strokeColor = pal.teal; dp.strokeWidth = 2;
        drawRightSquare(pM, new ps.Point(cx + R, pM.y), pD, 10, pal.amber);
        drawRightSquare(pP, pM, pD, 10, pal.teal);
        regPart("diameter-MD", dm.bounds.expand(12)); regPart("aux-lines", dm.bounds.expand(12));
        drawPin(pD, "D", pal.sky, false, pal);
      }
      drawPin(pM, "M", pal.amber, false, pal); drawPin(pP, "P", pal.teal, false, pal);
    }

    // ---------- Main Render ----------
    function render(silent) {
      if (destroyed) return;
      ps.activate();
      ps.project.activeLayer.removeChildren();
      partBounds = {};
      dragHandles = [];
      clickTargets = [];

      var pal = readPalette();
      var w = ps.view.size.width || 336;
      var h = ps.view.size.height || 290;
      cx = w * 0.5;
      cy = h * 0.52;
      R = Math.min(w * 0.35, h * 0.37);

      var d = derive();
      var m = state.mode;
      if (m === "parts-chords") renderPartsChords(pal, d);
      else if (m === "chord-proof") renderChordProof(pal, d);
      else if (m === "angle-centre") renderAngleCentre(pal, d, false);
      else if (m === "theorem1-proof") renderAngleCentre(pal, d, true);
      else if (m === "cyclic-quad") renderCyclic(pal, d, false);
      else if (m === "cyclic-proof") renderCyclic(pal, d, true);
      else if (m === "tangent-kite") renderTangentKite(pal, d, false);
      else if (m === "tangent-proof") renderTangentKite(pal, d, true);
      else if (m === "alt-segment") renderAltSegment(pal, d, false);
      else if (m === "alt-proof") renderAltSegment(pal, d, true);
      else if (m === "intersecting-chords") renderIntersectingChords(pal, d, false);
      else if (m === "chords-proof") renderIntersectingChords(pal, d, true);
      else if (m === "solver") renderSolver(pal, d);
      else if (m === "auxiliary-clinic") renderAuxClinic(pal, d);

      // Optional StudyNarrator highlight ring
      if (state.highlightedPart && partBounds[state.highlightedPart]) {
        var hb = partBounds[state.highlightedPart];
        var ring = new ps.Path.Rectangle(hb, 10);
        ring.strokeColor = pal.amber;
        ring.strokeWidth = 2.6;
        ring.dashArray = [5, 4];
      }

      ps.view.draw();
      if (!silent && onChange) onChange(d);
    }

    // ---------- Pointer Interaction (DOM Pointer Events, isolated per canvas) ----------
    function localPt(ev) {
      var rect = canvas.getBoundingClientRect();
      return { x: ev.clientX - rect.left, y: ev.clientY - rect.top };
    }

    function onPointerDown(ev) {
      var pt = localPt(ev);
      // 1. Check draggable pins first
      var best = null, bestD = Infinity;
      for (var i = 0; i < dragHandles.length; i++) {
        var h = dragHandles[i];
        var dd = Math.hypot(pt.x - h.pt.x, pt.y - h.pt.y);
        if (dd <= h.r && dd < bestD) { best = h; bestD = dd; }
      }
      if (best) {
        activeDrag = best.key;
        try { canvas.setPointerCapture(ev.pointerId); } catch (_) {}
        ev.preventDefault();
        return;
      }
      // 2. Check clickable solver badges
      for (var j = 0; j < clickTargets.length; j++) {
        var ct = clickTargets[j];
        if (Math.hypot(pt.x - ct.pt.x, pt.y - ct.pt.y) <= ct.r) {
          state.target = ct.key;
          render();
          return;
        }
      }
    }

    function onPointerMove(ev) {
      if (!activeDrag) return;
      ev.preventDefault();
      var pt = localPt(ev);
      var deg = Math.round(normDeg(Math.atan2(cy - pt.y, pt.x - cx) * RAD));

      if (activeDrag === "acA") state.acA = deg;
      else if (activeDrag === "acB") state.acB = deg;
      else if (activeDrag === "acC") state.acC = deg;
      else if (activeDrag === "acD") state.acD = deg;
      else if (activeDrag === "pcA") state.pcA = deg;
      else if (activeDrag === "pcB") state.pcB = deg;
      else if (activeDrag === "pcC") state.pcC = deg;
      else if (activeDrag === "pcD") state.pcD = deg;
      else if (activeDrag === "recP") state.recP = deg;
      else if (activeDrag === "recQ") state.recQ = deg;
      else if (activeDrag === "recR") state.recR = deg;
      else if (activeDrag === "recS") state.recS = deg;
      else if (activeDrag === "pcK") {
        var pA = toPt(state.pcA), pB = toPt(state.pcB);
        var ab = pB.subtract(pA);
        var t = ((pt.x - pA.x) * ab.x + (pt.y - pA.y) * ab.y) / (ab.x * ab.x + ab.y * ab.y || 1);
        state.kFrac = Math.max(0.12, Math.min(0.88, t));
      } else if (activeDrag === "cqP" || activeDrag === "cqQ" || activeDrag === "cqR" || activeDrag === "cqS") {
        // Preserve cyclic order P -> Q -> R -> S (CW)
        var order = ["cqP", "cqQ", "cqR", "cqS"];
        var idx = order.indexOf(activeDrag);
        var prev = state[order[(idx + 3) % 4]];
        var next = state[order[(idx + 1) % 4]];
        // In CW order, prev -> cur -> next means CCW arc from next to prev contains cur
        if (onCcwArc(next, prev, deg, 12)) state[activeDrag] = deg;
      } else if (activeDrag === "v4") {
        var rVec = unitPt(state.cqR);
        var proj = ((pt.x - cx) * rVec.x + (cy - pt.y) * rVec.y) / R;
        state.dRatio = Math.max(0.0, Math.min(1.45, round2(proj)));
      } else if (activeDrag === "tkK") {
        var ox = geomCtx.ox || cx, oy = geomCtx.oy || cy, ppm = geomCtx.pxPerM || 6;
        var dx = pt.x - ox, dy = oy - pt.y;
        var dM = Math.hypot(dx, dy) / ppm;
        state.ok_m = Math.max(state.r_m * 1.15, Math.min(state.r_m * 3.1, round1(dM)));
        state.kAngle = Math.round(normDeg(Math.atan2(dy, dx) * RAD));
      } else if (activeDrag === "asP") {
        // Keep P in right/top semicircle (CCW 288° to 78°)
        if (onCcwArc(285, 82, deg, 2)) state.asP = deg;
      } else if (activeDrag === "asR") {
        if (onCcwArc(state.asP, state.asM, deg, 10)) state.asR = deg;
      } else if (activeDrag === "asS") {
        if (onCcwArc(state.asM, state.asP, deg, 10)) state.asS = deg;
      } else if (activeDrag === "icX") {
        var ux = (pt.x - geomCtx.ox) / geomCtx.pxPerU;
        var uy = (geomCtx.oy - pt.y) / geomCtx.pxPerU;
        var lim = state.icR * 0.82;
        var dl = Math.hypot(ux, uy);
        if (dl > lim) { ux = (ux / dl) * lim; uy = (uy / dl) * lim; }
        state.icX = ux; state.icY = uy;
      } else if (activeDrag === "extP") {
        var ex = (pt.x - geomCtx.ox) / geomCtx.pxPerU;
        var ey = (geomCtx.oy - pt.y) / geomCtx.pxPerU;
        var ed = Math.hypot(ex, ey);
        var minD = state.extR * 1.25, maxD = state.extR * 2.4;
        if (ed < minD) { ex = (ex / (ed || 1)) * minD; ey = (ey / (ed || 1)) * minD; }
        if (ed > maxD) { ex = (ex / ed) * maxD; ey = (ey / ed) * maxD; }
        state.extPx = ex; state.extPy = ey;
      }

      render();
    }

    function onPointerUp() { activeDrag = null; }

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    // ---------- Actions ----------
    function runSweep(type) {
      if (animId) cancelAnimationFrame(animId);
      state.sweepType = type;
      var t0 = performance.now();
      function frame(now) {
        if (destroyed) return;
        var p = Math.min(1, (now - t0) / 650);
        state.sweepT = p;
        render(p < 1);
        if (p < 1) { animId = requestAnimationFrame(frame); }
        else { state.sweepT = 0; state.sweepType = null; render(); }
      }
      animId = requestAnimationFrame(frame);
    }

    function action(name, payload) {
      if (name === "reset") {
        var mKeep = state.mode, rKeep = state.r_m;
        state = defaultState(mKeep, rKeep);
        render();
      } else if (name === "sweepAcute") {
        runSweep("acute");
      } else if (name === "sweepObtuse") {
        runSweep("obtuse");
      } else if (name === "constructBisectors") {
        state.subMode = "recover";
        state.showBisectors = true;
        render();
      } else if (name === "snapPerp") {
        state.slanted = false;
        render();
      } else if (name === "toggleSlant") {
        state.slanted = !state.slanted;
        render();
      } else if (name === "nextStep") {
        var maxS = (state.mode === "chord-proof" || state.mode === "theorem1-proof") ? 4 : 3;
        state.step = state.step >= maxS ? 1 : state.step + 1;
        render();
      } else if (name === "markAll") {
        state.marked = !state.marked;
        render();
      } else if (name === "toggleAux") {
        state.auxLines = !state.auxLines;
        render();
      } else if (name === "selectTarget" && payload) {
        state.target = payload;
        render();
      } else if (name === "checkStep" && payload) {
        var sm = buildSolverModel(state.solverPreset);
        var key = payload.target || state.target;
        var found = null;
        for (var i = 0; i < sm.targets.length; i++) {
          if (sm.targets[i].key === key) found = sm.targets[i];
        }
        if (!found) return { ok: false, msg: "Unknown target" };
        var numOk = Math.round(Number(payload.value)) === found.val;
        var reasonOk = !payload.reasonKey || payload.reasonKey === found.reasonKey;
        if (numOk && reasonOk) {
          state.solved[key] = true;
          // Auto-advance to next unsolved target
          for (var j = 0; j < sm.targets.length; j++) {
            if (!state.solved[sm.targets[j].key]) { state.target = sm.targets[j].key; break; }
          }
          render();
          return { ok: true, target: key, val: found.val, reason: found.reasonText };
        }
        return { ok: false, numOk: numOk, reasonOk: reasonOk, hint: found.hint };
      } else if (name === "solveAll") {
        var sm2 = buildSolverModel(state.solverPreset);
        for (var k = 0; k < sm2.targets.length; k++) state.solved[sm2.targets[k].key] = true;
        render();
      }
      return derive();
    }

    // ---------- Resize & Narrator Hooks ----------
    function resize() {
      if (destroyed) return;
      ps.activate();
      var w = canvas.clientWidth || (canvas.parentElement && canvas.parentElement.clientWidth) || 336;
      var h = canvas.clientHeight || (canvas.parentElement && canvas.parentElement.clientHeight) || 290;
      if (w < 60) w = 336;
      if (h < 60) h = 290;
      ps.view.viewSize = new ps.Size(w, h);
      render(true);
    }

    function rect(partId) {
      var cr = canvas.getBoundingClientRect();
      var b = partId ? partBounds[partId] : null;
      if (!b) return cr;
      var left = Math.max(cr.left, cr.left + b.x);
      var top = Math.max(cr.top, cr.top + b.y);
      var width = Math.min(cr.width, Math.max(24, b.width));
      var height = Math.min(cr.height, Math.max(24, b.height));
      return new DOMRect(left, top, width, height);
    }

    function highlight(partId) {
      state.highlightedPart = partId || null;
      render(true);
    }

    var ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(function () { resize(); });
      ro.observe(canvas.parentElement || canvas);
    }
    var onWinResize = function () { resize(); };
    global.addEventListener("resize", onWinResize);

    // Initial layout & render
    resize();

    return {
      setMode: function (mode, modeOpts) {
        state = defaultState(mode, (modeOpts && modeOpts.r_m) || state.r_m);
        if (modeOpts && modeOpts.preset) applyPreset(modeOpts.preset);
        if (modeOpts && modeOpts.state) applyPatch(modeOpts.state);
        render();
        return derive();
      },
      setState: function (patch) {
        applyPatch(patch);
        render();
        return derive();
      },
      action: action,
      reading: derive,
      highlight: highlight,
      rect: rect,
      resize: resize,
      destroy: function () {
        destroyed = true;
        if (animId) cancelAnimationFrame(animId);
        if (ro) ro.disconnect();
        global.removeEventListener("resize", onWinResize);
        canvas.removeEventListener("pointerdown", onPointerDown);
        canvas.removeEventListener("pointermove", onPointerMove);
        canvas.removeEventListener("pointerup", onPointerUp);
        canvas.removeEventListener("pointercancel", onPointerUp);
        try { ps.project.clear(); ps.remove(); } catch (_) {}
      }
    };
  }

  global.CircleTheorems2D = {
    version: 1,
    modes: MODES.slice(),
    create: create
  };
})(window);
