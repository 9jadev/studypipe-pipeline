/* =========================================================
   StudyPipe explainer-video kit · circle-theorems
   Shared 2D SVG circle-geometry kit for SS2 Circle Theorems (Lessons 02, 05, 07).
   Coordinate convention: standard y-up polar angles (x = cx + R cos φ, y = cy - R sin φ).
   All angles, intersections, tangents, parallel chords and radii are computed from point positions.
   Scenes (state `scene`, cross-fades):
   - centre:                Live central / same-segment / semicircle stage & riders (L02)
   - proof1:                Stepped WAEC formal proof of Theorem 1 via ray COD (inside/outside/reflex) (L02)
   - bowtie:                Intersecting chords bow-tie rider (L02)
   - alt-segment:           Alternate Segment Theorem: sweep, same-side trap, secant trap, diameter proof (L05)
   - twin-tangent-parallel: Twin external tangents + parallel chord Z-angle proof rider (L05)
   - centre-tangent:        Centre + isosceles radii + tangent ⊥ radius + alternate segment (L05)
   - solver:                Composite Mark–Match–Move diagnostic solver, shape-isolator & auxiliary triggers (L07)
   - intersecting:          Two intersecting circles with centre O on circle 1 (true scale R2 = |OM|), a + 2b = 180° (L07)
   Contract: .agents/skills/explainer-video/references/adding-a-kit.md · every frame is a pure function of (t, P).
   ========================================================= */
(window.VIDEO_KITS = window.VIDEO_KITS || {})["circle-theorems"] = {
  title: "Circle theorems: angle at centre, same segment, semicircle, alternate segment, twin tangents, solver, intersecting circles",
  states: {
    scene: "'centre' | 'proof1' | 'bowtie' | 'alt-segment' | 'twin-tangent-parallel' | 'centre-tangent' | 'solver' | 'intersecting'",
    labels: "0/1: show vertex and feature labels (default 1)",
    showAngles: "'none' | 'given' | 'all' (default 'all')",
    step: "integer 0..6: progressive reveal step (proof1, bowtie, twin-tangent-parallel, centre-tangent, solver, intersecting)",
    symbolMode: "0/1: algebraic symbols (x, 90°−x, a, 2b, b) instead of degrees (alt-segment, proof1, intersecting)",
    focus: "close-up / pulsing focus ring id or null",
    // Lesson 02: centre, proof1, bowtie
    aDeg: "polar angle of A in degrees (centre, default 216)",
    bDeg: "polar angle of B in degrees (centre, default 324)",
    cDeg: "polar angle of C in degrees (centre, default 90; animates via mixN)",
    dDeg: "polar angle of D in degrees (centre, default 50; animates via mixN)",
    showO: "0/1: show centre O (centre, alt-segment)",
    showC: "0/1: show rim point C (centre, default 1)",
    showD: "0/1: show rim point D (centre, default 0)",
    ptSet: "'OABCD' | 'OABCE' | 'OPQR' | 'OMNK' | 'OPQRS' (centre)",
    radii: "0/1: draw radii OA, OB (centre)",
    ticks: "0/1: equal-length tick marks on OA = OB (centre)",
    chordAB: "0/1: draw chord AB (centre)",
    diameter: "0/1: highlight diameter AB through O (centre)",
    chordsC: "0/1: draw chords CA, CB (centre, default 1)",
    chordsD: "0/1: draw chords DA, DB (centre, default 0)",
    arcMark: "'none' | 'minor' | 'major': highlight shared arc AB (centre)",
    angleO: "0/1: central angle wedge at O (centre)",
    reflex: "0/1: switch central wedge at O to reflex angle (centre)",
    angleC: "0/1: circumference angle wedge at C (centre)",
    angleD: "0/1: circumference angle wedge at D (centre)",
    rightC: "0/1: 90° right-angle square at C (centre)",
    rightD: "0/1: 90° right-angle square at D (centre)",
    baseAngles: "0/1: equal base-angle wedges in isosceles △OAB (centre)",
    triAngles: "0/1: corner angles in △ABC and △ABD (centre)",
    bolaClaim: "0/1: red crossed-out '35° ? ✗' badge near side seat (centre)",
    stageTag: "0/1: subtle 'Oke-Ado Stage r=10m' header badge (centre)",
    readout: "0/1: top-left computed angle pill (centre)",
    caseMode: "'inside' | 'outside' | 'reflex' (proof1)",
    // Lesson 05: alt-segment, twin-tangent-parallel, centre-tangent
    pDeg: "polar angle of P in degrees (alt-segment, default 38; animates via mixN)",
    rDeg: "polar angle of R in degrees (alt-segment, default 174; animates via mixN)",
    sDeg: "polar angle of S in degrees (alt-segment, default 334; animates via mixN)",
    showR: "0/1: show opposite-segment point R (alt-segment, default 1)",
    showS: "0/1: show same-side point S (alt-segment, default 0)",
    shadeSeg: "0/1: two-tone segment shading across chord MP (alt-segment)",
    showTangentWedge: "'none' | 'acute' | 'obtuse' | 'both' (alt-segment)",
    sweep: "'none' | 'acute' | 'obtuse': animated wedge sweep across chord MP (alt-segment)",
    bolaTrap: "0/1: red crossed-out '64°? ✗' badge on same-side corner S (alt-segment)",
    secantTrap: "0/1: tilt line TMU to cut circle twice and mark ∠OMV ≠ 90° (alt-segment)",
    proofStep: "0..4: formal diameter proof overlay (alt-segment)",
    vertexMap: "'TMUPRS' | 'XAYBC' (alt-segment)",
    apbDeg: "external tangent angle ∠APB in degrees (twin-tangent-parallel, default 56)",
    equalTangents: "0/1: double tick marks on PA = PB (twin-tangent-parallel)",
    parallelArrows: "0/1: parallel chevron arrows on AC ∥ PB (twin-tangent-parallel)",
    oprDeg: "base angle ∠OPR in degrees (centre-tangent, default 23)",
    // Lesson 07: solver, intersecting
    preset: "'audit' | 'lone-chord' | 'tan-proof' | 'reflex' | 'twin' | 'otrap' | 'yourturn' (solver)",
    marks: "0/1: equal-radius / equal-tangent ticks and 90° squares (solver)",
    aux: "0/1: dashed auxiliary radii or diameter (solver, intersecting)",
    isolate: "'none' | 'iso' | 'arrowhead' | 'bowtie' | 'semicircle' | 'cyclic' | 'tanrad' | 'altseg' | 'kite' | 'trap' (solver)",
    trap: "0/1: red non-cyclic / misconception highlight (solver, intersecting)",
  },
  focus: {
    // Lesson 02 & shared
    centreO: [110, 110, 200, 200],
    rimTop: [85, 25, 250, 195],
    rimBottom: [75, 205, 270, 195],
    crossX: [105, 115, 210, 195],
    // Lesson 05
    angleUMP: [145, 215, 220, 175],
    angleTMP: [55, 215, 220, 175],
    angleMRP: [40, 35, 210, 195],
    angleMSP: [185, 165, 205, 195],
    angleUMD: [155, 215, 200, 175],
    angleMPD: [210, 65, 175, 175],
    angleMDP: [120, 20, 190, 170],
    triPAB: [30, 85, 275, 260],
    zAngle: [90, 85, 295, 240],
    angleACB: [200, 65, 195, 195],
    radii: [115, 95, 220, 235],
    angleORT: [155, 215, 210, 175],
    anglePQR: [45, 55, 205, 195],
    // Lesson 07
    cornerA: [30, 35, 195, 195],
    cornerC: [190, 150, 195, 195],
    tangentG: [210, 100, 195, 225],
    vertexP: [15, 85, 225, 250],
    circle1: [35, 85, 240, 250],
    circle2: [145, 85, 250, 250],
    trapZone: [75, 95, 270, 230],
  },
  create(svg, api) {
    const { el, tx, mixN, lerp, ease, seg, clamp, PAL, COLOR, meta } = api;
    const roles = (meta && meta.roles) || {};
    const role = (names, fb) => { for (const n of names) if (roles[n]) return COLOR(n); return fb; };

    // Dynamic role colours (follow plan roles, fall back to palette tokens)
    const C_GOLD = role(["tan", "centre", "mark"], PAL.gold);
    const C_AMBER = role(["centre"], PAL.amber);
    const C_SKY = role(["alt", "rim"], PAL.sky);
    const C_GREEN = role(["aux", "x", "cyc"], PAL.green);
    const C_PURPLE = role(["y", "aux"], PAL.purple);
    const C_ORANGE = role(["semi"], PAL.orange);
    const C_RED = role(["same", "trap"], PAL.red);
    // Specific semantic lookups per lesson
    const R_CENTRE = role(["centre"], PAL.gold);
    const R_RIM = role(["rim", "alt"], PAL.sky);
    const R_X = role(["x"], PAL.green);
    const R_Y = role(["y"], PAL.purple);
    const R_SEMI = role(["semi"], PAL.orange);
    const R_TRAP = role(["trap", "same"], PAL.red);
    const R_TAN = role(["tan"], PAL.gold);
    const R_ALT = role(["alt", "rim"], PAL.sky);
    const R_SAME = role(["same", "trap"], PAL.red);
    const R_AUX5 = role(["aux"], PAL.green);
    const R_MARK = role(["mark"], PAL.gold);
    const R_CYC = role(["cyc"], PAL.green);
    const R_AUX7 = role(["aux"], PAL.purple);

    const TXT = "#eef3f0", DIM = "#9fb3a8", LINE = "#d0dcd5", CIRCLE = "#8ea69c", FAINT = "rgba(232,239,233,.28)", BG_CIRC = "rgba(115,214,255,.045)";
    const TWO_PI = 2 * Math.PI, DEG = Math.PI / 180;
    const f1 = v => (+v).toFixed(1);
    const mod = (a, m) => ((a % m) + m) % m;
    const num = (v, d) => (v != null && v !== "" && isFinite(+v) ? +v : d);
    const pt = (cx, cy, R, deg) => [cx + R * Math.cos(deg * DEG), cy - R * Math.sin(deg * DEG)];
    const dir = (A, B) => mod(Math.atan2(A[1] - B[1], B[0] - A[0]), TWO_PI); // y-up math angle from A to B
    const unit = (A, B) => { const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy) || 1; return [dx / L, dy / L]; };
    const dist = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
    const mid = (A, B) => [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    const intersect = (A, B, C, D) => {
      const a1 = B[1] - A[1], b1 = A[0] - B[0], c1 = a1 * A[0] + b1 * A[1];
      const a2 = D[1] - C[1], b2 = C[0] - D[0], c2 = a2 * C[0] + b2 * C[1];
      const det = a1 * b2 - a2 * b1;
      return Math.abs(det) < 1e-6 ? mid(A, C) : [(b2 * c1 - b1 * c2) / det, (a1 * c2 - a2 * c1) / det];
    };
    // Minor interior span [a0, span] between rays a1 and a2 (y-up radians)
    const minorSpan = (a1, a2) => {
      const ccw = mod(a2 - a1, TWO_PI);
      return ccw <= Math.PI ? [a1, ccw] : [a2, TWO_PI - ccw];
    };
    // Reflex span [a0, span] (> π) between rays a1 and a2
    const reflexSpan = (a1, a2) => {
      const ccw = mod(a2 - a1, TWO_PI);
      return ccw >= Math.PI ? [a1, ccw] : [a2, TWO_PI - ccw];
    };
    const angDeg = (P, V, Q) => minorSpan(dir(V, P), dir(V, Q))[1] / DEG;
    const degTxt = d => `${Math.round(d)}°`;
    const show = (e, op) => e.setAttribute("opacity", clamp(op, 0, 1).toFixed(3));
    const setLine = (e, A, B) => { e.setAttribute("x1", f1(A[0])); e.setAttribute("y1", f1(A[1])); e.setAttribute("x2", f1(B[0])); e.setAttribute("y2", f1(B[1])); };
    const setDot = (e, P) => { e.setAttribute("cx", f1(P[0])); e.setAttribute("cy", f1(P[1])); };
    const setTx = (e, str, x, y, op, col) => {
      str = str == null ? "" : String(str);
      if (e.textContent !== str) e.textContent = str;
      if (x != null) e.setAttribute("x", f1(clamp(x, 16, 404)));
      if (y != null) e.setAttribute("y", f1(clamp(y, 16, 404)));
      if (col) e.setAttribute("fill", col);
      e.setAttribute("opacity", (str ? clamp(op == null ? 1 : op, 0, 1) : 0).toFixed(3));
    };
    const wedgePaths = (V, a0, span, r) => {
      if (span < 1e-3) return ["", ""];
      const s = Math.min(span, TWO_PI - 1e-3);
      const x0 = V[0] + r * Math.cos(a0), y0 = V[1] - r * Math.sin(a0);
      const x1 = V[0] + r * Math.cos(a0 + s), y1 = V[1] - r * Math.sin(a0 + s);
      const lg = s > Math.PI ? 1 : 0;
      return [
        `M${f1(V[0])} ${f1(V[1])} L${f1(x0)} ${f1(y0)} A${f1(r)} ${f1(r)} 0 ${lg} 0 ${f1(x1)} ${f1(y1)} Z`,
        `M${f1(x0)} ${f1(y0)} A${f1(r)} ${f1(r)} 0 ${lg} 0 ${f1(x1)} ${f1(y1)}`,
      ];
    };
    const rightSqPath = (V, P, Q, sz) => {
      const u1 = unit(V, P), u2 = unit(V, Q);
      const p1 = [V[0] + sz * u1[0], V[1] + sz * u1[1]];
      const p2 = [V[0] + sz * (u1[0] + u2[0]), V[1] + sz * (u1[1] + u2[1])];
      const p3 = [V[0] + sz * u2[0], V[1] + sz * u2[1]];
      return `M${f1(p1[0])} ${f1(p1[1])} L${f1(p2[0])} ${f1(p2[1])} L${f1(p3[0])} ${f1(p3[1])}`;
    };
    const tickPath = (A, B, dbl) => {
      const m = mid(A, B), u = unit(A, B), n = [-u[1], u[0]], h = 5.5;
      if (!dbl) return `M${f1(m[0] - h * n[0])} ${f1(m[1] - h * n[1])} L${f1(m[0] + h * n[0])} ${f1(m[1] + h * n[1])}`;
      const o = 3.2;
      return `M${f1(m[0] - o * u[0] - h * n[0])} ${f1(m[1] - o * u[1] - h * n[1])} L${f1(m[0] - o * u[0] + h * n[0])} ${f1(m[1] - o * u[1] + h * n[1])} `
        + `M${f1(m[0] + o * u[0] - h * n[0])} ${f1(m[1] + o * u[1] - h * n[1])} L${f1(m[0] + o * u[0] + h * n[0])} ${f1(m[1] + o * u[1] + h * n[1])}`;
    };
    const chevronPath = (A, B, rev) => {
      const m = mid(A, B), u0 = unit(A, B), u = rev ? [-u0[0], -u0[1]] : u0, n = [-u[1], u[0]], s = 6.5;
      return `M${f1(m[0] - s * u[0] + s * .75 * n[0])} ${f1(m[1] - s * u[1] + s * .75 * n[1])} L${f1(m[0] + s * .5 * u[0])} ${f1(m[1] + s * .5 * u[1])} L${f1(m[0] - s * u[0] - s * .75 * n[0])} ${f1(m[1] - s * u[1] - s * .75 * n[1])}`;
    };
    const rimLabelPos = (cx, cy, R, deg, pad) => pt(cx, cy, R + (pad || 18), deg);
    const polyPath = pts => pts.map((p, i) => `${i ? "L" : "M"}${f1(p[0])} ${f1(p[1])}`).join(" ") + " Z";

    // Helper: create a reusable wedge (fill + stroke + label)
    function makeWedge(parent, col, fs) {
      const g = el("g", {}, parent);
      const fill = el("path", { fill: col, "fill-opacity": .24, stroke: "none" }, g);
      const arc = el("path", { fill: "none", stroke: col, "stroke-width": 2.6, "stroke-linecap": "round" }, g);
      const lab = tx("", 0, 0, Math.max(14, fs || 14), col, g, "middle", 800);
      return {
        g, fill, arc, lab,
        set(V, a0, span, r, txt, rLab, op, color) {
          const c = color || col;
          fill.setAttribute("fill", c); arc.setAttribute("stroke", c); lab.setAttribute("fill", c);
          show(g, op == null ? 1 : op);
          if ((op != null && op < .01) || span < 1e-3) { fill.setAttribute("d", ""); arc.setAttribute("d", ""); lab.setAttribute("opacity", 0); return; }
          const [df, da] = wedgePaths(V, a0, span, r);
          fill.setAttribute("d", df); arc.setAttribute("d", da);
          const am = a0 + span / 2;
          const rl = rLab != null ? rLab : r + 18;
          setTx(lab, txt || "", V[0] + rl * Math.cos(am), V[1] - rl * Math.sin(am), txt ? 1 : 0, c);
        },
        hide() { show(g, 0); lab.setAttribute("opacity", 0); },
      };
    }

    // Helper: pill badge (rect + text)
    function makePill(parent, col, fs) {
      const g = el("g", {}, parent);
      const bg = el("rect", { rx: 8, fill: "rgba(12,18,26,.88)", stroke: col, "stroke-width": 1.6 }, g);
      const t = tx("", 0, 0, Math.max(14, fs || 14), col, g, "middle", 800);
      return {
        g,
        set(str, x, y, op, color, wOverride) {
          const c = color || col;
          bg.setAttribute("stroke", c);
          show(g, str ? (op == null ? 1 : op) : 0);
          if (!str || (op != null && op < .01)) { t.setAttribute("opacity", 0); return; }
          const w = wOverride || Math.max(60, str.length * 8.6 + 18), h = 26;
          const cx = clamp(x, w / 2 + 6, 414 - w / 2), cy = clamp(y, h / 2 + 6, 414 - h / 2);
          bg.setAttribute("x", f1(cx - w / 2)); bg.setAttribute("y", f1(cy - h / 2)); bg.setAttribute("width", f1(w)); bg.setAttribute("height", h);
          setTx(t, str, cx, cy + .5, 1, c);
        },
        hide() { show(g, 0); t.setAttribute("opacity", 0); },
      };
    }

    // Scene containers
    const scenes = {};
    for (const k of ["centre", "proof1", "bowtie", "alt-segment", "twin-tangent-parallel", "centre-tangent", "solver", "intersecting"]) {
      scenes[k] = el("g", { opacity: 0 }, svg);
    }

    // =====================================================================
    // 1. SCENE: centre (Lesson 02 — live central / same-segment / semicircle)
    // =====================================================================
    const CE = {}, CEG = scenes.centre, CCX = 210, CCY = 210, CR = 136;
    el("circle", { cx: CCX, cy: CCY, r: CR, fill: BG_CIRC, stroke: CIRCLE, "stroke-width": 2.4 }, CEG);
    CE.arcHi = el("path", { fill: "none", stroke: R_CENTRE, "stroke-width": 5, "stroke-linecap": "round", opacity: 0 }, CEG);
    CE.wO = makeWedge(CEG, R_CENTRE, 13);
    CE.wC = makeWedge(CEG, R_RIM, 13);
    CE.wD = makeWedge(CEG, R_RIM, 13);
    CE.wBA = makeWedge(CEG, R_X, 12);
    CE.wBB = makeWedge(CEG, R_X, 12);
    CE.wCAB = makeWedge(CEG, R_X, 12);
    CE.wCBA = makeWedge(CEG, R_X, 12);
    CE.wABD = makeWedge(CEG, R_Y, 12);
    CE.wBAD = makeWedge(CEG, R_Y, 12);
    CE.sqC = el("path", { fill: "none", stroke: R_SEMI, "stroke-width": 2.6, opacity: 0 }, CEG);
    CE.sqD = el("path", { fill: "none", stroke: R_SEMI, "stroke-width": 2.6, opacity: 0 }, CEG);
    CE.sqCLab = tx("90°", 0, 0, 14, R_SEMI, CEG, "middle", 800);
    CE.sqDLab = tx("90°", 0, 0, 14, R_SEMI, CEG, "middle", 800);
    CE.lOA = el("line", { stroke: LINE, "stroke-width": 2.6 }, CEG);
    CE.lOB = el("line", { stroke: LINE, "stroke-width": 2.6 }, CEG);
    CE.lAB = el("line", { stroke: LINE, "stroke-width": 2.6 }, CEG);
    CE.lCA = el("line", { stroke: R_RIM, "stroke-width": 2.6 }, CEG);
    CE.lCB = el("line", { stroke: R_RIM, "stroke-width": 2.6 }, CEG);
    CE.lDA = el("line", { stroke: R_RIM, "stroke-width": 2.4 }, CEG);
    CE.lDB = el("line", { stroke: R_RIM, "stroke-width": 2.4 }, CEG);
    CE.tOA = el("path", { fill: "none", stroke: R_X, "stroke-width": 2.4, opacity: 0 }, CEG);
    CE.tOB = el("path", { fill: "none", stroke: R_X, "stroke-width": 2.4, opacity: 0 }, CEG);
    CE.dO = el("circle", { cx: CCX, cy: CCY, r: 4.5, fill: R_CENTRE }, CEG);
    CE.dA = el("circle", { r: 5, fill: TXT, stroke: "#0e151d", "stroke-width": 1.6 }, CEG);
    CE.dB = el("circle", { r: 5, fill: TXT, stroke: "#0e151d", "stroke-width": 1.6 }, CEG);
    CE.dC = el("circle", { r: 5.5, fill: R_RIM, stroke: "#0e151d", "stroke-width": 1.6 }, CEG);
    CE.dD = el("circle", { r: 5.5, fill: R_RIM, stroke: "#0e151d", "stroke-width": 1.6 }, CEG);
    CE.lO = tx("O", CCX, CCY - 16, 14, R_CENTRE, CEG, "middle", 800);
    CE.lA = tx("A", 0, 0, 14, TXT, CEG, "middle", 800);
    CE.lB = tx("B", 0, 0, 14, TXT, CEG, "middle", 800);
    CE.lC = tx("C", 0, 0, 14, R_RIM, CEG, "middle", 800);
    CE.lD = tx("D", 0, 0, 14, R_RIM, CEG, "middle", 800);
    CE.stageBadge = makePill(CEG, DIM, 14);
    CE.roBox = el("rect", { x: 8, y: 8, width: 170, height: 52, rx: 8, fill: "rgba(12,18,26,.85)", stroke: "rgba(255,255,255,.15)" }, CEG);
    CE.ro1 = tx("", 16, 24, 14, R_CENTRE, CEG, "start", 800);
    CE.ro2 = tx("", 16, 46, 14, R_RIM, CEG, "start", 800);
    CE.bola = makePill(CEG, R_TRAP, 14);

    const PTSETS = {
      OABCD: ["O", "A", "B", "C", "D"],
      OABCE: ["O", "A", "B", "C", "E"],
      OPQR: ["O", "P", "Q", "R", "S"],
      OMNK: ["O", "M", "N", "K", "L"],
      OPQRS: ["O", "P", "Q", "R", "S"],
    };

    // =====================================================================
    // 2. SCENE: proof1 (Lesson 02 — Theorem 1 formal proof via ray COD)
    // =====================================================================
    const P1 = {}, P1G = scenes.proof1;
    el("circle", { cx: CCX, cy: CCY, r: CR, fill: BG_CIRC, stroke: CIRCLE, "stroke-width": 2.4 }, P1G);
    P1.triL = el("path", { fill: R_X, "fill-opacity": .14, stroke: "none", opacity: 0 }, P1G);
    P1.triR = el("path", { fill: R_Y, "fill-opacity": .14, stroke: "none", opacity: 0 }, P1G);
    P1.wO = makeWedge(P1G, R_CENTRE, 13);
    P1.wC = makeWedge(P1G, R_RIM, 12);
    P1.wX1 = makeWedge(P1G, R_X, 12);
    P1.wX2 = makeWedge(P1G, R_X, 12);
    P1.w2X = makeWedge(P1G, R_X, 13);
    P1.wY1 = makeWedge(P1G, R_Y, 12);
    P1.wY2 = makeWedge(P1G, R_Y, 12);
    P1.w2Y = makeWedge(P1G, R_Y, 13);
    P1.ray = el("line", { stroke: PAL.white, "stroke-width": 2.2, "stroke-dasharray": "6 5", opacity: 0 }, P1G);
    P1.lOA = el("line", { stroke: LINE, "stroke-width": 2.6 }, P1G);
    P1.lOB = el("line", { stroke: LINE, "stroke-width": 2.6 }, P1G);
    P1.lCA = el("line", { stroke: R_RIM, "stroke-width": 2.6 }, P1G);
    P1.lCB = el("line", { stroke: R_RIM, "stroke-width": 2.6 }, P1G);
    P1.tOA = el("path", { fill: "none", stroke: R_X, "stroke-width": 2.4, opacity: 0 }, P1G);
    P1.tOC = el("path", { fill: "none", stroke: R_X, "stroke-width": 2.4, opacity: 0 }, P1G);
    P1.tOB = el("path", { fill: "none", stroke: R_Y, "stroke-width": 2.4, opacity: 0 }, P1G);
    P1.dO = el("circle", { cx: CCX, cy: CCY, r: 4.5, fill: R_CENTRE }, P1G);
    P1.dA = el("circle", { r: 5, fill: TXT, stroke: "#0e151d", "stroke-width": 1.6 }, P1G);
    P1.dB = el("circle", { r: 5, fill: TXT, stroke: "#0e151d", "stroke-width": 1.6 }, P1G);
    P1.dC = el("circle", { r: 5.5, fill: R_RIM, stroke: "#0e151d", "stroke-width": 1.6 }, P1G);
    P1.dD = el("circle", { r: 4.5, fill: PAL.white, stroke: "#0e151d", "stroke-width": 1.5, opacity: 0 }, P1G);
    P1.lO = tx("O", CCX - 14, CCY - 12, 14, R_CENTRE, P1G, "middle", 800);
    P1.lA = tx("A", 0, 0, 14, TXT, P1G, "middle", 800);
    P1.lB = tx("B", 0, 0, 14, TXT, P1G, "middle", 800);
    P1.lC = tx("C", 0, 0, 14, R_RIM, P1G, "middle", 800);
    P1.lD = tx("D", 0, 0, 14, PAL.white, P1G, "middle", 800);
    P1.badge = makePill(P1G, R_CENTRE, 12);

    // =====================================================================
    // 3. SCENE: bowtie (Lesson 02 — Worked Example 3: Intersecting Chords)
    // =====================================================================
    const BT = {}, BTG = scenes.bowtie;
    const BTP = pt(CCX, CCY, CR, 217), BTQ = pt(CCX, CCY, CR, 143), BTR = pt(CCX, CCY, CR, 75), BTS = pt(CCX, CCY, CR, 1);
    const BTX = intersect(BTP, BTR, BTQ, BTS);
    el("circle", { cx: CCX, cy: CCY, r: CR, fill: BG_CIRC, stroke: CIRCLE, "stroke-width": 2.4 }, BTG);
    BT.triPXQ = el("path", { d: polyPath([BTP, BTX, BTQ]), fill: R_RIM, "fill-opacity": .14, stroke: "none", opacity: 0 }, BTG);
    BT.arcQR = el("path", { d: wedgePaths([CCX, CCY], 75 * DEG, 68 * DEG, CR)[1], fill: "none", stroke: R_X, "stroke-width": 5, "stroke-linecap": "round", opacity: 0 }, BTG);
    BT.arcPS = el("path", { d: wedgePaths([CCX, CCY], 217 * DEG, 144 * DEG, CR)[1], fill: "none", stroke: R_RIM, "stroke-width": 5, "stroke-linecap": "round", opacity: 0 }, BTG);
    BT.wQPR = makeWedge(BTG, R_X, 13);
    BT.wQSR = makeWedge(BTG, R_X, 13);
    BT.wPXS = makeWedge(BTG, R_CENTRE, 13);
    BT.wPXQ = makeWedge(BTG, R_Y, 13);
    BT.wPQS = makeWedge(BTG, R_RIM, 13);
    BT.wPRS = makeWedge(BTG, R_RIM, 13);
    BT.lPQ = el("line", { x1: f1(BTP[0]), y1: f1(BTP[1]), x2: f1(BTQ[0]), y2: f1(BTQ[1]), stroke: LINE, "stroke-width": 2.6 }, BTG);
    BT.lRS = el("line", { x1: f1(BTR[0]), y1: f1(BTR[1]), x2: f1(BTS[0]), y2: f1(BTS[1]), stroke: LINE, "stroke-width": 2.6 }, BTG);
    BT.lPR = el("line", { x1: f1(BTP[0]), y1: f1(BTP[1]), x2: f1(BTR[0]), y2: f1(BTR[1]), stroke: LINE, "stroke-width": 2.6 }, BTG);
    BT.lQS = el("line", { x1: f1(BTQ[0]), y1: f1(BTQ[1]), x2: f1(BTS[0]), y2: f1(BTS[1]), stroke: LINE, "stroke-width": 2.6 }, BTG);
    BT.lQXS = el("line", { x1: f1(BTQ[0]), y1: f1(BTQ[1]), x2: f1(BTS[0]), y2: f1(BTS[1]), stroke: R_Y, "stroke-width": 4.2, opacity: 0 }, BTG);
    for (const [P, nm, dg] of [[BTP, "P", 217], [BTQ, "Q", 143], [BTR, "R", 75], [BTS, "S", 1]]) {
      el("circle", { cx: f1(P[0]), cy: f1(P[1]), r: 5, fill: TXT, stroke: "#0e151d", "stroke-width": 1.6 }, BTG);
      const lp = rimLabelPos(CCX, CCY, CR, dg, 18);
      BT["l" + nm] = tx(nm, f1(lp[0]), f1(lp[1]), 14, TXT, BTG, "middle", 800);
    }
    el("circle", { cx: f1(BTX[0]), cy: f1(BTX[1]), r: 4.5, fill: R_CENTRE }, BTG);
    BT.lX = tx("X", f1(BTX[0] + 15), f1(BTX[1] - 13), 14, R_CENTRE, BTG, "middle", 800);

    // =====================================================================
    // 4. SCENE: alt-segment (Lesson 05 — Alternate Segment Theorem)
    // =====================================================================
    const AS = {}, ASG = scenes["alt-segment"], ACX = 210, ACY = 195, AR = 132;
    const AM = pt(ACX, ACY, AR, 270); // (210, 327)
    const AD = pt(ACX, ACY, AR, 90);  // (210, 63)
    AS.segOpp = el("path", { fill: R_ALT, "fill-opacity": .12, stroke: "none", opacity: 0 }, ASG);
    AS.segSame = el("path", { fill: R_SAME, "fill-opacity": .12, stroke: "none", opacity: 0 }, ASG);
    el("circle", { cx: ACX, cy: ACY, r: AR, fill: BG_CIRC, stroke: CIRCLE, "stroke-width": 2.4 }, ASG);
    AS.arcDR = el("path", { fill: "none", stroke: R_ALT, "stroke-width": 4.5, "stroke-linecap": "round", opacity: 0 }, ASG);
    AS.wTanA = makeWedge(ASG, R_TAN, 13);
    AS.wTanO = makeWedge(ASG, R_SAME, 13);
    AS.wR = makeWedge(ASG, R_ALT, 13);
    AS.wS = makeWedge(ASG, R_SAME, 13);
    AS.wP = makeWedge(ASG, DIM, 12);
    AS.wRM = makeWedge(ASG, DIM, 12);
    AS.wDMP = makeWedge(ASG, R_AUX5, 12);
    AS.wMDP = makeWedge(ASG, R_TAN, 12);
    AS.wSweep = makeWedge(ASG, R_TAN, 13);
    AS.sqUMD = el("path", { fill: "none", stroke: R_AUX5, "stroke-width": 2.6, opacity: 0 }, ASG);
    AS.sqMPD = el("path", { fill: "none", stroke: R_AUX5, "stroke-width": 2.6, opacity: 0 }, ASG);
    AS.sqMPDLab = tx("90°", 0, 0, 14, R_AUX5, ASG, "middle", 800);
    AS.diam = el("line", { x1: f1(AM[0]), y1: f1(AM[1]), x2: f1(AD[0]), y2: f1(AD[1]), stroke: R_AUX5, "stroke-width": 2.4, "stroke-dasharray": "6 5", opacity: 0 }, ASG);
    AS.lDP = el("line", { stroke: R_AUX5, "stroke-width": 2.4, "stroke-dasharray": "6 5", opacity: 0 }, ASG);
    AS.tanLine = el("line", { stroke: R_TAN, "stroke-width": 3, "stroke-linecap": "round" }, ASG);
    AS.lMP = el("line", { stroke: PAL.white, "stroke-width": 3 }, ASG);
    AS.lMR = el("line", { stroke: R_ALT, "stroke-width": 2.4 }, ASG);
    AS.lPR = el("line", { stroke: R_ALT, "stroke-width": 2.4 }, ASG);
    AS.lMS = el("line", { stroke: R_SAME, "stroke-width": 2.2 }, ASG);
    AS.lPS = el("line", { stroke: R_SAME, "stroke-width": 2.2 }, ASG);
    AS.lOM = el("line", { x1: ACX, y1: ACY, x2: f1(AM[0]), y2: f1(AM[1]), stroke: R_SAME, "stroke-width": 2, "stroke-dasharray": "5 4", opacity: 0 }, ASG);
    AS.dO = el("circle", { cx: ACX, cy: ACY, r: 4, fill: DIM }, ASG);
    AS.dM = el("circle", { cx: f1(AM[0]), cy: f1(AM[1]), r: 5.5, fill: R_TAN, stroke: "#0e151d", "stroke-width": 1.6 }, ASG);
    AS.dP = el("circle", { r: 5.5, fill: TXT, stroke: "#0e151d", "stroke-width": 1.6 }, ASG);
    AS.dR = el("circle", { r: 5.5, fill: R_ALT, stroke: "#0e151d", "stroke-width": 1.6 }, ASG);
    AS.dS = el("circle", { r: 5.5, fill: R_SAME, stroke: "#0e151d", "stroke-width": 1.6 }, ASG);
    AS.dD = el("circle", { cx: f1(AD[0]), cy: f1(AD[1]), r: 5, fill: R_AUX5, stroke: "#0e151d", "stroke-width": 1.6, opacity: 0 }, ASG);
    AS.dV = el("circle", { r: 5, fill: R_SAME, stroke: "#0e151d", "stroke-width": 1.5, opacity: 0 }, ASG);
    AS.lO = tx("O", ACX - 14, ACY - 10, 14, DIM, ASG, "middle", 800);
    AS.lT = tx("T", 52, 344, 14, R_TAN, ASG, "middle", 800);
    AS.lM = tx("M", f1(AM[0]), f1(AM[1] + 20), 14, R_TAN, ASG, "middle", 800);
    AS.lU = tx("U", 368, 344, 14, R_TAN, ASG, "middle", 800);
    AS.lP = tx("P", 0, 0, 14, TXT, ASG, "middle", 800);
    AS.lR = tx("R", 0, 0, 14, R_ALT, ASG, "middle", 800);
    AS.lS = tx("S", 0, 0, 14, R_SAME, ASG, "middle", 800);
    AS.lD = tx("D", f1(AD[0]), f1(AD[1] - 18), 14, R_AUX5, ASG, "middle", 800);
    AS.lV = tx("V", 0, 0, 14, R_SAME, ASG, "middle", 800);
    AS.bola = makePill(ASG, R_SAME, 14);
    AS.secPill = makePill(ASG, R_SAME, 14);

    // =====================================================================
    // 5. SCENE: twin-tangent-parallel (Lesson 05 — Worked Example 2)
    // =====================================================================
    const TT = {}, TTG = scenes["twin-tangent-parallel"], TCX = 242, TCY = 192, TR = 112;
    el("circle", { cx: TCX, cy: TCY, r: TR, fill: BG_CIRC, stroke: CIRCLE, "stroke-width": 2.4 }, TTG);
    TT.triPAB = el("path", { fill: R_TAN, "fill-opacity": .12, stroke: "none", opacity: 0 }, TTG);
    TT.zPath = el("path", { fill: "none", stroke: R_AUX5, "stroke-width": 4.2, "stroke-linejoin": "round", opacity: 0 }, TTG);
    TT.wAPB = makeWedge(TTG, TXT, 13);
    TT.wPBA = makeWedge(TTG, R_TAN, 12);
    TT.wPAB = makeWedge(TTG, R_TAN, 12);
    TT.wBAC = makeWedge(TTG, R_AUX5, 12);
    TT.wACB = makeWedge(TTG, R_ALT, 13);
    TT.wABC = makeWedge(TTG, TXT, 12);
    TT.lPA = el("line", { stroke: R_TAN, "stroke-width": 2.8 }, TTG);
    TT.lPB = el("line", { stroke: R_TAN, "stroke-width": 2.8 }, TTG);
    TT.lAB = el("line", { stroke: LINE, "stroke-width": 2.6 }, TTG);
    TT.lAC = el("line", { stroke: R_AUX5, "stroke-width": 2.6 }, TTG);
    TT.lBC = el("line", { stroke: R_ALT, "stroke-width": 2.6 }, TTG);
    TT.tkPA = el("path", { fill: "none", stroke: R_AUX5, "stroke-width": 2.4, opacity: 0 }, TTG);
    TT.tkPB = el("path", { fill: "none", stroke: R_AUX5, "stroke-width": 2.4, opacity: 0 }, TTG);
    TT.tkBA = el("path", { fill: "none", stroke: R_ALT, "stroke-width": 2.4, opacity: 0 }, TTG);
    TT.tkBC = el("path", { fill: "none", stroke: R_ALT, "stroke-width": 2.4, opacity: 0 }, TTG);
    TT.parAC = el("path", { fill: "none", stroke: R_AUX5, "stroke-width": 2.4, opacity: 0 }, TTG);
    TT.parPB = el("path", { fill: "none", stroke: R_AUX5, "stroke-width": 2.4, opacity: 0 }, TTG);
    TT.dP = el("circle", { r: 5, fill: R_TAN, stroke: "#0e151d", "stroke-width": 1.6 }, TTG);
    TT.dA = el("circle", { r: 5, fill: TXT, stroke: "#0e151d", "stroke-width": 1.6 }, TTG);
    TT.dB = el("circle", { r: 5, fill: TXT, stroke: "#0e151d", "stroke-width": 1.6 }, TTG);
    TT.dC = el("circle", { r: 5, fill: R_ALT, stroke: "#0e151d", "stroke-width": 1.6 }, TTG);
    TT.lP = tx("P", 0, 0, 14, R_TAN, TTG, "middle", 800);
    TT.lA = tx("A", 0, 0, 14, TXT, TTG, "middle", 800);
    TT.lB = tx("B", 0, 0, 14, TXT, TTG, "middle", 800);
    TT.lC = tx("C", 0, 0, 14, R_ALT, TTG, "middle", 800);

    // =====================================================================
    // 6. SCENE: centre-tangent (Lesson 05 — Worked Example 3)
    // =====================================================================
    const CT = {}, CTG = scenes["centre-tangent"];
    const CTR = pt(ACX, ACY, AR, 270), CTQ = pt(ACX, ACY, AR, 160);
    el("circle", { cx: ACX, cy: ACY, r: AR, fill: BG_CIRC, stroke: CIRCLE, "stroke-width": 2.4 }, CTG);
    CT.wPOR = makeWedge(CTG, R_AUX5, 13);
    CT.wOPR = makeWedge(CTG, R_AUX5, 12);
    CT.wORP = makeWedge(CTG, R_AUX5, 12);
    CT.wTRP = makeWedge(CTG, R_TAN, 13);
    CT.wPQR = makeWedge(CTG, R_ALT, 13);
    CT.sqORT = el("path", { fill: "none", stroke: R_AUX5, "stroke-width": 2.6, opacity: 0 }, CTG);
    el("line", { x1: 62, y1: f1(CTR[1]), x2: 358, y2: f1(CTR[1]), stroke: R_TAN, "stroke-width": 3, "stroke-linecap": "round" }, CTG);
    CT.lOP = el("line", { stroke: LINE, "stroke-width": 2.6 }, CTG);
    CT.lOR = el("line", { x1: ACX, y1: ACY, x2: f1(CTR[0]), y2: f1(CTR[1]), stroke: LINE, "stroke-width": 2.6 }, CTG);
    CT.lPR = el("line", { stroke: PAL.white, "stroke-width": 2.8 }, CTG);
    CT.lQP = el("line", { stroke: R_ALT, "stroke-width": 2.4 }, CTG);
    CT.lQR = el("line", { x1: f1(CTQ[0]), y1: f1(CTQ[1]), x2: f1(CTR[0]), y2: f1(CTR[1]), stroke: R_ALT, "stroke-width": 2.4 }, CTG);
    CT.tkOP = el("path", { fill: "none", stroke: R_AUX5, "stroke-width": 2.4, opacity: 0 }, CTG);
    CT.tkOR = el("path", { fill: "none", stroke: R_AUX5, "stroke-width": 2.4, opacity: 0 }, CTG);
    el("circle", { cx: ACX, cy: ACY, r: 4.5, fill: R_AUX5 }, CTG);
    el("circle", { cx: f1(CTR[0]), cy: f1(CTR[1]), r: 5.5, fill: R_TAN, stroke: "#0e151d", "stroke-width": 1.6 }, CTG);
    el("circle", { cx: f1(CTQ[0]), cy: f1(CTQ[1]), r: 5.5, fill: R_ALT, stroke: "#0e151d", "stroke-width": 1.6 }, CTG);
    CT.dP = el("circle", { r: 5.5, fill: TXT, stroke: "#0e151d", "stroke-width": 1.6 }, CTG);
    CT.lO = tx("O", ACX - 15, ACY - 12, 14, R_AUX5, CTG, "middle", 800);
    CT.lS = tx("S", 52, 344, 14, R_TAN, CTG, "middle", 800);
    CT.lR = tx("R", f1(CTR[0]), f1(CTR[1] + 20), 14, R_TAN, CTG, "middle", 800);
    CT.lT = tx("T", 368, 344, 14, R_TAN, CTG, "middle", 800);
    CT.lQ = tx("Q", f1(CTQ[0] - 18), f1(CTQ[1] - 6), 14, R_ALT, CTG, "middle", 800);
    CT.lP = tx("P", 0, 0, 14, TXT, CTG, "middle", 800);

    // =====================================================================
    // 7. SCENE: solver (Lesson 07 — 7 presets, marks, aux, shape isolator)
    // =====================================================================
    const SV = {}, SVG_G = scenes.solver;
    SV.circ = el("circle", { cx: CCX, cy: CCY, r: CR, fill: BG_CIRC, stroke: CIRCLE, "stroke-width": 2.4 }, SVG_G);
    SV.fillPoly = el("path", { fill: R_CYC, "fill-opacity": .15, stroke: "none", opacity: 0 }, SVG_G);
    SV.trapPoly = el("path", { fill: R_TRAP, "fill-opacity": .2, stroke: R_TRAP, "stroke-width": 2.4, opacity: 0 }, SVG_G);
    // Pool of wedges, squares, lines, ticks, dots, labels (updated cleanly per preset)
    SV.wedges = Array.from({ length: 12 }, () => makeWedge(SVG_G, R_RIM, 12));
    SV.sqs = Array.from({ length: 4 }, () => el("path", { fill: "none", stroke: C_AMBER, "stroke-width": 2.5, opacity: 0 }, SVG_G));
    SV.lines = Array.from({ length: 14 }, () => el("line", { stroke: LINE, "stroke-width": 2.4, "stroke-linecap": "round", opacity: 0 }, SVG_G));
    SV.ticks = Array.from({ length: 4 }, () => el("path", { fill: "none", stroke: R_MARK, "stroke-width": 2.4, opacity: 0 }, SVG_G));
    SV.dots = Array.from({ length: 8 }, () => el("circle", { r: 5, fill: TXT, stroke: "#0e151d", "stroke-width": 1.6, opacity: 0 }, SVG_G));
    SV.labs = Array.from({ length: 8 }, () => tx("", 0, 0, 14, TXT, SVG_G, "middle", 800));
    SV.pill = makePill(SVG_G, R_TRAP, 12);

    // =====================================================================
    // 8. SCENE: intersecting (Lesson 07 — true-scale overlapping circles)
    // =====================================================================
    const IX = {}, IXG = scenes.intersecting;
    const IX_C1 = [150, 210], IX_R1 = 100;
    const IX_M = pt(IX_C1[0], IX_C1[1], IX_R1, 64);
    const IX_N = pt(IX_C1[0], IX_C1[1], IX_R1, 296);
    const IX_P = pt(IX_C1[0], IX_C1[1], IX_R1, 195);
    const IX_O = pt(IX_C1[0], IX_C1[1], IX_R1, 0);
    const IX_R2 = dist(IX_O, IX_M); // 2·R1·sin(32°) ≈ 106.0 (true scale!)
    const IX_Q = pt(IX_O[0], IX_O[1], IX_R2, 20);
    IX.cycPoly = el("path", { d: polyPath([IX_M, IX_P, IX_N, IX_O]), fill: R_CYC, "fill-opacity": .15, stroke: R_CYC, "stroke-width": 2.4, opacity: 0 }, IXG);
    IX.trapPoly = el("path", { d: polyPath([IX_M, IX_P, IX_N, IX_Q]), fill: R_TRAP, "fill-opacity": .16, stroke: R_TRAP, "stroke-width": 2.6, "stroke-dasharray": "6 4", opacity: 0 }, IXG);
    el("circle", { cx: IX_C1[0], cy: IX_C1[1], r: IX_R1, fill: BG_CIRC, stroke: CIRCLE, "stroke-width": 2.4 }, IXG);
    el("circle", { cx: f1(IX_O[0]), cy: f1(IX_O[1]), r: f1(IX_R2), fill: BG_CIRC, stroke: CIRCLE, "stroke-width": 2.4 }, IXG);
    IX.wP = makeWedge(IXG, R_MARK, 13);
    IX.wO = makeWedge(IXG, R_CYC, 13);
    IX.wQ = makeWedge(IXG, R_RIM, 13);
    IX.lPM = el("line", { x1: f1(IX_P[0]), y1: f1(IX_P[1]), x2: f1(IX_M[0]), y2: f1(IX_M[1]), stroke: LINE, "stroke-width": 2.6 }, IXG);
    IX.lPN = el("line", { x1: f1(IX_P[0]), y1: f1(IX_P[1]), x2: f1(IX_N[0]), y2: f1(IX_N[1]), stroke: LINE, "stroke-width": 2.6 }, IXG);
    IX.lQM = el("line", { x1: f1(IX_Q[0]), y1: f1(IX_Q[1]), x2: f1(IX_M[0]), y2: f1(IX_M[1]), stroke: R_RIM, "stroke-width": 2.6 }, IXG);
    IX.lQN = el("line", { x1: f1(IX_Q[0]), y1: f1(IX_Q[1]), x2: f1(IX_N[0]), y2: f1(IX_N[1]), stroke: R_RIM, "stroke-width": 2.6 }, IXG);
    IX.lOM = el("line", { x1: f1(IX_O[0]), y1: f1(IX_O[1]), x2: f1(IX_M[0]), y2: f1(IX_M[1]), stroke: R_AUX7, "stroke-width": 2.6, "stroke-dasharray": "6 5", opacity: 0 }, IXG);
    IX.lON = el("line", { x1: f1(IX_O[0]), y1: f1(IX_O[1]), x2: f1(IX_N[0]), y2: f1(IX_N[1]), stroke: R_AUX7, "stroke-width": 2.6, "stroke-dasharray": "6 5", opacity: 0 }, IXG);
    IX.tkOM = el("path", { d: tickPath(IX_O, IX_M, false), fill: "none", stroke: R_AUX7, "stroke-width": 2.4, opacity: 0 }, IXG);
    IX.tkON = el("path", { d: tickPath(IX_O, IX_N, false), fill: "none", stroke: R_AUX7, "stroke-width": 2.4, opacity: 0 }, IXG);
    for (const [P, col] of [[IX_M, TXT], [IX_N, TXT], [IX_P, R_MARK], [IX_O, R_AUX7], [IX_Q, R_RIM]]) {
      el("circle", { cx: f1(P[0]), cy: f1(P[1]), r: 5, fill: col, stroke: "#0e151d", "stroke-width": 1.6 }, IXG);
    }
    IX.lM = tx("M", f1(IX_M[0]), f1(IX_M[1] - 18), 14, TXT, IXG, "middle", 800);
    IX.lN = tx("N", f1(IX_N[0]), f1(IX_N[1] + 20), 14, TXT, IXG, "middle", 800);
    IX.lP = tx("P", f1(IX_P[0] - 18), f1(IX_P[1] + 4), 14, R_MARK, IXG, "middle", 800);
    IX.lO = tx("O", f1(IX_O[0] + 16), f1(IX_O[1] + 2), 14, R_AUX7, IXG, "middle", 800);
    IX.lQ = tx("Q", f1(IX_Q[0] + 18), f1(IX_Q[1] - 4), 14, R_RIM, IXG, "middle", 800);
    IX.checkPill = makePill(IXG, R_CYC, 12);
    IX.trapPill = makePill(IXG, R_TRAP, 12);

    // Pulsing focus ring (shared across scenes)
    const ring = el("circle", { fill: "none", stroke: "#ffe08a", "stroke-width": 2.8, "stroke-dasharray": "7 6", opacity: 0 }, svg);

    // =====================================================================
    // DRAW FUNCTION (pure in t, P)
    // =====================================================================
    return {
      draw(t, P) {
        const s = P.s, p = P.p, u = P.u;
        const cur = s.scene || "centre", prev = p.scene || cur;
        for (const k in scenes) {
          scenes[k].setAttribute("opacity", (k === cur ? (prev === cur ? 1 : u) : k === prev ? 1 - u : 0).toFixed(3));
        }
        const vis = k => k === cur || k === prev;
        const labels = mixN(p, s, "labels", u, 1);
        const showAng = s.showAngles || "all";
        let F = null; // [x, y, r] for pulsing ring

        // -----------------------------------------------------------------
        // 1. centre
        // -----------------------------------------------------------------
        if (vis("centre")) {
          const aD = mixN(p, s, "aDeg", u, 216), bD = mixN(p, s, "bDeg", u, 324);
          const cD = mixN(p, s, "cDeg", u, 90), dD = mixN(p, s, "dDeg", u, 50);
          const O = [CCX, CCY], A = pt(CCX, CCY, CR, aD), B = pt(CCX, CCY, CR, bD);
          const C = pt(CCX, CCY, CR, cD), D = pt(CCX, CCY, CR, dD);
          const nm = PTSETS[s.ptSet] || PTSETS.OABCD;
          const showO = mixN(p, s, "showO", u, 1), showC = mixN(p, s, "showC", u, 1), showD = mixN(p, s, "showD", u, 0);
          const radOn = mixN(p, s, "radii", u, 0), tickOn = mixN(p, s, "ticks", u, 0);
          const abOn = mixN(p, s, "chordAB", u, 0), diamOn = mixN(p, s, "diameter", u, 0);
          const chC = mixN(p, s, "chordsC", u, 1), chD = mixN(p, s, "chordsD", u, 0);
          const angO = mixN(p, s, "angleO", u, 0), refOn = +s.reflex ? 1 : 0;
          const angC = mixN(p, s, "angleC", u, 0), angD = mixN(p, s, "angleD", u, 0);
          const rtC = mixN(p, s, "rightC", u, 0), rtD = mixN(p, s, "rightD", u, 0);
          const baseOn = mixN(p, s, "baseAngles", u, 0), triOn = mixN(p, s, "triAngles", u, 0);

          // Lines
          setLine(CE.lOA, O, A); setLine(CE.lOB, O, B); show(CE.lOA, radOn); show(CE.lOB, radOn);
          setLine(CE.lAB, A, B); show(CE.lAB, Math.max(abOn, diamOn));
          CE.lAB.setAttribute("stroke", diamOn > .5 ? R_SEMI : LINE);
          CE.lAB.setAttribute("stroke-width", diamOn > .5 ? 3.2 : 2.6);
          setLine(CE.lCA, C, A); setLine(CE.lCB, C, B); show(CE.lCA, showC * chC); show(CE.lCB, showC * chC);
          setLine(CE.lDA, D, A); setLine(CE.lDB, D, B); show(CE.lDA, showD * chD); show(CE.lDB, showD * chD);
          CE.tOA.setAttribute("d", tickPath(O, A, false)); CE.tOB.setAttribute("d", tickPath(O, B, false));
          show(CE.tOA, radOn * tickOn); show(CE.tOB, radOn * tickOn);

          // Shared arc highlight
          const arcM = s.arcMark || "none";
          if (arcM !== "none") {
            const sp = arcM === "major" ? reflexSpan(aD * DEG, bD * DEG) : minorSpan(aD * DEG, bD * DEG);
            CE.arcHi.setAttribute("d", wedgePaths(O, sp[0], sp[1], CR)[1]);
            show(CE.arcHi, .85);
          } else show(CE.arcHi, 0);

          // Central angle wedge at O
          const spO = refOn ? reflexSpan(dir(O, A), dir(O, B)) : minorSpan(dir(O, A), dir(O, B));
          const degO = spO[1] / DEG;
          const txtO = showAng === "none" ? "" : degTxt(degO);
          CE.wO.set(O, spO[0], spO[1], refOn ? 30 : 28, txtO, refOn ? 48 : 44, angO * showO, R_CENTRE);

          // Circumference angle C (or right angle square)
          const spC = minorSpan(dir(C, A), dir(C, B));
          const degC = spC[1] / DEG;
          if (rtC > .5) {
            CE.wC.hide();
            CE.sqC.setAttribute("d", rightSqPath(C, A, B, 14)); show(CE.sqC, showC * rtC);
            const amC = spC[0] + spC[1] / 2;
            setTx(CE.sqCLab, showAng === "none" ? "" : "90°", C[0] + 30 * Math.cos(amC), C[1] - 30 * Math.sin(amC), showC * rtC, R_SEMI);
          } else {
            show(CE.sqC, 0); CE.sqCLab.setAttribute("opacity", 0);
            const txtC = showAng === "all" ? degTxt(degC) : "";
            CE.wC.set(C, spC[0], spC[1], 24, txtC, 42, angC * showC, R_RIM);
          }

          // Circumference angle D (or right angle square)
          const spD = minorSpan(dir(D, A), dir(D, B));
          const degD = spD[1] / DEG;
          if (rtD > .5) {
            CE.wD.hide();
            CE.sqD.setAttribute("d", rightSqPath(D, A, B, 14)); show(CE.sqD, showD * rtD);
            const amD = spD[0] + spD[1] / 2;
            setTx(CE.sqDLab, showAng === "none" ? "" : "90°", D[0] + 30 * Math.cos(amD), D[1] - 30 * Math.sin(amD), showD * rtD, R_SEMI);
          } else {
            show(CE.sqD, 0); CE.sqDLab.setAttribute("opacity", 0);
            const txtD = showAng === "all" ? degTxt(degD) : "";
            CE.wD.set(D, spD[0], spD[1], 24, txtD, 42, angD * showD, R_RIM);
          }

          // Isosceles base angles in △OAB
          if (baseOn > .01) {
            const spBA = minorSpan(dir(A, O), dir(A, B)), spBB = minorSpan(dir(B, O), dir(B, A));
            const txtBA = showAng !== "none" ? degTxt(spBA[1] / DEG) : "";
            const txtBB = showAng === "all" ? degTxt(spBB[1] / DEG) : "";
            CE.wBA.set(A, spBA[0], spBA[1], 24, txtBA, 44, baseOn, R_X);
            CE.wBB.set(B, spBB[0], spBB[1], 24, txtBB, 44, showAng === "all" ? baseOn : 0, R_X);
          } else { CE.wBA.hide(); CE.wBB.hide(); }

          // Triangle corner angles (WE4: △ABC & △ABD on diameter AB)
          if (triOn > .01) {
            const spCAB = minorSpan(dir(A, C), dir(A, B)), spCBA = minorSpan(dir(B, C), dir(B, A));
            const spABD = minorSpan(dir(B, A), dir(B, D)), spBAD = minorSpan(dir(A, B), dir(A, D));
            CE.wCAB.set(A, spCAB[0], spCAB[1], 26, showAng !== "none" ? degTxt(spCAB[1] / DEG) : "", 46, triOn, R_X);
            CE.wCBA.set(B, spCBA[0], spCBA[1], 26, showAng === "all" ? degTxt(spCBA[1] / DEG) : "", 46, showAng === "all" ? triOn : 0, R_X);
            CE.wABD.set(B, spABD[0], spABD[1], 26, showAng !== "none" ? degTxt(spABD[1] / DEG) : "", 46, triOn, R_Y);
            CE.wBAD.set(A, spBAD[0], spBAD[1], 26, showAng === "all" ? degTxt(spBAD[1] / DEG) : "", 46, showAng === "all" ? triOn : 0, R_Y);
          } else { CE.wCAB.hide(); CE.wCBA.hide(); CE.wABD.hide(); CE.wBAD.hide(); }

          // Dots and vertex labels
          show(CE.dO, showO); setDot(CE.dA, A); setDot(CE.dB, B); setDot(CE.dC, C); show(CE.dC, showC); setDot(CE.dD, D); show(CE.dD, showD);
          const pA = rimLabelPos(CCX, CCY, CR, aD, 18), pB = rimLabelPos(CCX, CCY, CR, bD, 18);
          const pC = rimLabelPos(CCX, CCY, CR, cD, 18), pD = rimLabelPos(CCX, CCY, CR, dD, 18);
          const cLbl = (s.ptSet === "OABCE" && showD < .5 && cD > 216 && cD < 324) ? nm[4] : nm[3];
          const oOffY = diamOn > .5 ? 18 : -16;
          setTx(CE.lO, nm[0], CCX, CCY + oOffY, showO * labels, R_CENTRE);
          setTx(CE.lA, nm[1], pA[0], pA[1], labels, TXT);
          setTx(CE.lB, nm[2], pB[0], pB[1], labels, TXT);
          setTx(CE.lC, cLbl, pC[0], pC[1], showC * labels, R_RIM);
          setTx(CE.lD, nm[4], pD[0], pD[1], showD * labels, R_RIM);

          // Stage badge, readout pill, Bola's claim
          const stg = mixN(p, s, "stageTag", u, 0);
          CE.stageBadge.set("Oke-Ado Stage r=10m", 315, 21, stg, DIM, 190);
          const ro = mixN(p, s, "readout", u, 0);
          show(CE.roBox, ro);
          if (ro > .01) {
            const line1 = angO > .5 ? `${refOn ? "ref " : ""}∠${nm[1]}${nm[0]}${nm[2]} = ${degTxt(degO)}` : `∠${nm[1]}${cLbl}${nm[2]} = ${degTxt(degC)}`;
            const line2 = angO > .5 ? `∠${nm[1]}${cLbl}${nm[2]} = ${degTxt(degC)}` : (showD > .5 ? `∠${nm[1]}${nm[4]}${nm[2]} = ${degTxt(degD)}` : "");
            setTx(CE.ro1, line1, 16, 24, ro, R_CENTRE);
            setTx(CE.ro2, line2, 16, 46, line2 ? ro : 0, R_RIM);
          } else { CE.ro1.setAttribute("opacity", 0); CE.ro2.setAttribute("opacity", 0); }
          const bc = mixN(p, s, "bolaClaim", u, 0);
          CE.bola.set("35° ? ✗", 346, 152, bc, R_TRAP, 86);

          if (cur === "centre") {
            if (s.focus === "centreO") F = [CCX, CCY, 44];
            else if (s.focus === "rimTop") F = [C[0], C[1], 34];
            else if (s.focus === "rimBottom") F = [CCX, CCY + 88, 52];
          }
        }

        // -----------------------------------------------------------------
        // 2. proof1
        // -----------------------------------------------------------------
        if (vis("proof1")) {
          const mode = s.caseMode || "inside";
          const stp = num(s.step, 0), sym = +s.symbolMode ? 1 : 0;
          const O = [CCX, CCY], A = pt(CCX, CCY, CR, 216), B = pt(CCX, CCY, CR, 324);
          const cDeg = mode === "outside" ? 20 : mode === "reflex" ? 256 : 118;
          const dDeg = mod(cDeg + 180, 360);
          const C = pt(CCX, CCY, CR, cDeg), D = pt(CCX, CCY, CR, dDeg);

          setLine(P1.lOA, O, A); setLine(P1.lOB, O, B); setLine(P1.lCA, C, A); setLine(P1.lCB, C, B);
          setLine(P1.ray, C, D); show(P1.ray, stp >= 1 ? 1 : 0);
          setDot(P1.dA, A); setDot(P1.dB, B); setDot(P1.dC, C); setDot(P1.dD, D); show(P1.dD, stp >= 1 ? 1 : 0);

          // Triangles and ticks
          P1.triL.setAttribute("d", polyPath([O, A, C])); show(P1.triL, stp >= 2 && stp < 4 ? 1 : 0);
          P1.triR.setAttribute("d", polyPath([O, B, C])); show(P1.triR, stp === 3 ? 1 : 0);
          P1.tOA.setAttribute("d", tickPath(O, A, false)); P1.tOC.setAttribute("d", tickPath(O, C, false)); P1.tOB.setAttribute("d", tickPath(O, B, false));
          show(P1.tOA, stp >= 2 ? 1 : 0); show(P1.tOC, stp >= 2 ? 1 : 0); show(P1.tOB, stp >= 3 ? 1 : 0);

          // Exact computed angles
          const spX1 = minorSpan(dir(C, A), dir(C, O)), spX2 = minorSpan(dir(A, C), dir(A, O)), sp2X = minorSpan(dir(O, A), dir(O, D));
          const spY1 = minorSpan(dir(C, B), dir(C, O)), spY2 = minorSpan(dir(B, C), dir(B, O)), sp2Y = minorSpan(dir(O, B), dir(O, D));
          const spO = mode === "reflex" ? reflexSpan(dir(O, A), dir(O, B)) : minorSpan(dir(O, A), dir(O, B));
          const spC = minorSpan(dir(C, A), dir(C, B));

          if (stp === 0) {
            P1.wO.set(O, spO[0], spO[1], 28, sym ? "∠AOB" : degTxt(spO[1] / DEG), 48, 1, R_CENTRE);
            P1.wC.set(C, spC[0], spC[1], 24, sym ? "∠ACB" : degTxt(spC[1] / DEG), 44, 1, R_RIM);
            P1.wX1.hide(); P1.wX2.hide(); P1.w2X.hide(); P1.wY1.hide(); P1.wY2.hide(); P1.w2Y.hide();
          } else {
            P1.wC.hide();
            const lX = sym ? "x" : degTxt(spX1[1] / DEG), l2X = sym ? "2x" : degTxt(sp2X[1] / DEG);
            const lY = sym ? "y" : degTxt(spY1[1] / DEG), l2Y = sym ? "2y" : degTxt(sp2Y[1] / DEG);
            if (stp >= 2) {
              P1.wX1.set(C, spX1[0], spX1[1], 24, lX, 40, 1, R_X);
              P1.wX2.set(A, spX2[0], spX2[1], 24, lX, 40, 1, R_X);
              P1.w2X.set(O, sp2X[0], sp2X[1], 26, stp < 4 ? l2X : "", 42, stp < 4 ? 1 : .35, R_X);
            } else { P1.wX1.hide(); P1.wX2.hide(); P1.w2X.hide(); }
            if (stp >= 3) {
              P1.wY1.set(C, spY1[0], spY1[1], 30, lY, 48, 1, R_Y);
              P1.wY2.set(B, spY2[0], spY2[1], 24, lY, 40, 1, R_Y);
              P1.w2Y.set(O, sp2Y[0], sp2Y[1], 32, stp < 4 ? l2Y : "", 50, stp < 4 ? 1 : .35, R_Y);
            } else { P1.wY1.hide(); P1.wY2.hide(); P1.w2Y.hide(); }
            if (stp >= 4) {
              const finO = sym ? (mode === "outside" ? "2y−2x" : "2(x+y)") : degTxt(spO[1] / DEG);
              P1.wO.set(O, spO[0], spO[1], 24, finO, 46, 1, R_CENTRE);
            } else P1.wO.hide();
          }

          // Labels
          const pA = rimLabelPos(CCX, CCY, CR, 216, 18), pB = rimLabelPos(CCX, CCY, CR, 324, 18);
          const pC = rimLabelPos(CCX, CCY, CR, cDeg, 18), pD = rimLabelPos(CCX, CCY, CR, dDeg, 18);
          setTx(P1.lO, "O", CCX - 16, CCY - 12, labels, R_CENTRE);
          setTx(P1.lA, "A", pA[0], pA[1], labels, TXT);
          setTx(P1.lB, "B", pB[0], pB[1], labels, TXT);
          setTx(P1.lC, "C", pC[0], pC[1], labels, R_RIM);
          setTx(P1.lD, "D", pD[0], pD[1], stp >= 1 ? labels : 0, PAL.white);

          const bTxt = stp >= 4 ? (mode === "outside" ? (sym ? "2y − 2x = 2(y − x)" : "124° − 16° = 108°")
            : mode === "reflex" ? (sym ? "reflex = 2(x + y)" : "140° + 112° = 252°")
            : (sym ? "∠AOB = 2(x + y)" : "82° + 26° = 108°")) : "";
          P1.badge.set(bTxt, 210, 26, bTxt ? 1 : 0, R_CENTRE, 196);

          if (cur === "proof1" && s.focus === "centreO") F = [CCX, CCY, 46];
        }

        // -----------------------------------------------------------------
        // 3. bowtie
        // -----------------------------------------------------------------
        if (vis("bowtie")) {
          const stp = num(s.step, 0);
          show(BT.arcQR, stp === 1 ? .9 : 0);
          show(BT.lQXS, stp === 2 ? .9 : 0);
          show(BT.triPXQ, stp === 3 ? 1 : 0);
          show(BT.arcPS, stp === 4 ? .9 : 0);

          const spQPR = minorSpan(dir(BTP, BTQ), dir(BTP, BTR));
          const spQSR = minorSpan(dir(BTS, BTQ), dir(BTS, BTR));
          const spPXS = minorSpan(dir(BTX, BTP), dir(BTX, BTS));
          const spPXQ = minorSpan(dir(BTX, BTP), dir(BTX, BTQ));
          const spPQS = minorSpan(dir(BTQ, BTP), dir(BTQ, BTS));
          const spPRS = minorSpan(dir(BTR, BTP), dir(BTR, BTS));

          BT.wQPR.set(BTP, spQPR[0], spQPR[1], 24, showAng !== "none" ? degTxt(spQPR[1] / DEG) : "", 42, 1, R_X);
          BT.wPXS.set(BTX, spPXS[0], spPXS[1], 22, showAng !== "none" ? degTxt(spPXS[1] / DEG) : "", 40, 1, R_CENTRE);
          if (stp >= 1) BT.wQSR.set(BTS, spQSR[0], spQSR[1], 24, degTxt(spQSR[1] / DEG), 42, 1, R_X); else BT.wQSR.hide();
          if (stp >= 2) BT.wPXQ.set(BTX, spPXQ[0], spPXQ[1], 22, degTxt(spPXQ[1] / DEG), 40, 1, R_Y); else BT.wPXQ.hide();
          if (stp >= 3) BT.wPQS.set(BTQ, spPQS[0], spPQS[1], 24, degTxt(spPQS[1] / DEG), 42, 1, R_RIM); else BT.wPQS.hide();
          if (stp >= 4) BT.wPRS.set(BTR, spPRS[0], spPRS[1], 24, degTxt(spPRS[1] / DEG), 42, 1, R_RIM); else BT.wPRS.hide();

          for (const k of ["lP", "lQ", "lR", "lS", "lX"]) show(BT[k], labels);
          if (cur === "bowtie" && s.focus === "crossX") F = [BTX[0], BTX[1], 38];
        }

        // -----------------------------------------------------------------
        // 4. alt-segment
        // -----------------------------------------------------------------
        if (vis("alt-segment")) {
          const pD = mixN(p, s, "pDeg", u, 38), rD = mixN(p, s, "rDeg", u, 174), sD = mixN(p, s, "sDeg", u, 334);
          const P_pt = pt(ACX, ACY, AR, pD), R_pt = pt(ACX, ACY, AR, rD), S_pt = pt(ACX, ACY, AR, sD);
          const showR = mixN(p, s, "showR", u, 1), showS = mixN(p, s, "showS", u, 0), showO = mixN(p, s, "showO", u, 1);
          const shade = mixN(p, s, "shadeSeg", u, 0), secT = mixN(p, s, "secantTrap", u, 0), bolaT = mixN(p, s, "bolaTrap", u, 0);
          const pStep = num(s.proofStep, 0), sym = +s.symbolMode ? 1 : 0;
          const vMap = s.vertexMap === "XAYBC" ? { T: "X", M: "A", U: "Y", P: "B", R: "C", S: "S", D: "D", O: "O" }
            : { T: "T", M: "M", U: "U", P: "P", R: "R", S: "S", D: "D", O: "O" };

          // Tangent (tilts by 11° CCW when secantTrap = 1 so it cuts circle at M and V = 292°)
          const tilt = secT * 11 * DEG;
          const T_pt = [AM[0] - 148 * Math.cos(tilt), AM[1] + 148 * Math.sin(tilt)];
          const U_pt = [AM[0] + 148 * Math.cos(tilt), AM[1] - 148 * Math.sin(tilt)];
          setLine(AS.tanLine, T_pt, U_pt);
          AS.tanLine.setAttribute("stroke", secT > .5 ? R_SAME : R_TAN);

          // Secant second intersection point V
          const V_pt = pt(ACX, ACY, AR, 270 + 22);
          setDot(AS.dV, V_pt); show(AS.dV, secT); show(AS.lOM, secT);
          setTx(AS.lV, "V", V_pt[0] + 15, V_pt[1] + 14, secT * labels, R_SAME);
          AS.secPill.set("∠OMV ≠ 90° ✗", ACX + 68, ACY + 58, secT, R_SAME, 134);

          // Two-tone segment shading across chord MP
          if (shade > .01) {
            const aM = 270 * DEG, aP = pD * DEG;
            const spanCCW = mod(aP - aM, TWO_PI);
            const lg1 = spanCCW > Math.PI ? 1 : 0, lg2 = (TWO_PI - spanCCW) > Math.PI ? 1 : 0;
            const dRight = `M${f1(AM[0])} ${f1(AM[1])} A${AR} ${AR} 0 ${lg1} 0 ${f1(P_pt[0])} ${f1(P_pt[1])} Z`;
            const dLeft = `M${f1(AM[0])} ${f1(AM[1])} A${AR} ${AR} 0 ${lg2} 1 ${f1(P_pt[0])} ${f1(P_pt[1])} Z`;
            const rightIsMinor = P_pt[0] >= AM[0];
            AS.segSame.setAttribute("d", rightIsMinor ? dRight : dLeft);
            AS.segOpp.setAttribute("d", rightIsMinor ? dLeft : dRight);
            show(AS.segSame, shade); show(AS.segOpp, shade);
          } else { show(AS.segSame, 0); show(AS.segOpp, 0); }

          // Chords
          setLine(AS.lMP, AM, P_pt);
          setLine(AS.lMR, AM, R_pt); setLine(AS.lPR, P_pt, R_pt); show(AS.lMR, showR); show(AS.lPR, showR);
          setLine(AS.lMS, AM, S_pt); setLine(AS.lPS, P_pt, S_pt); show(AS.lMS, showS); show(AS.lPS, showS);

          // Determine acute vs obtuse tangent side dynamically
          const angU = angDeg(U_pt, AM, P_pt), angT = angDeg(T_pt, AM, P_pt);
          const acutePt = angU <= angT ? U_pt : T_pt, obtusePt = angU <= angT ? T_pt : U_pt;
          const spAcute = minorSpan(dir(AM, acutePt), dir(AM, P_pt));
          const spObtuse = minorSpan(dir(AM, obtusePt), dir(AM, P_pt));
          const degAcute = spAcute[1] / DEG, degObtuse = spObtuse[1] / DEG;
          const tw = s.showTangentWedge || "acute";
          const tanAcuteTxt = sym && pStep >= 2 ? "90°−x" : (showAng !== "none" ? degTxt(degAcute) : "");
          const tanObtuseTxt = showAng !== "none" ? degTxt(degObtuse) : "";

          if ((tw === "acute" || tw === "both") && secT < .5) {
            AS.wTanA.set(AM, spAcute[0], spAcute[1], 30, tanAcuteTxt, 52, 1, R_TAN);
          } else AS.wTanA.hide();
          if ((tw === "obtuse" || tw === "both") && secT < .5) {
            AS.wTanO.set(AM, spObtuse[0], spObtuse[1], 24, tanObtuseTxt, 40, 1, R_SAME);
          } else AS.wTanO.hide();

          // Opposite angle R and same-side angle S
          const spR = minorSpan(dir(R_pt, AM), dir(R_pt, P_pt));
          const spS = minorSpan(dir(S_pt, AM), dir(S_pt, P_pt));
          const rTxt = sym && pStep >= 4 ? "90°−x" : (showAng === "all" ? degTxt(spR[1] / DEG) : "");
          const sTxt = showAng === "all" ? degTxt(spS[1] / DEG) : "";
          if (showR > .5 && (showAng === "all" || pStep >= 4 || s.sweep === "acute")) {
            AS.wR.set(R_pt, spR[0], spR[1], 24, rTxt, 44, showR, R_ALT);
          } else AS.wR.hide();
          if (showS > .5 && (showAng === "all" || s.sweep === "obtuse")) {
            AS.wS.set(S_pt, spS[0], spS[1], 22, sTxt, 40, showS, R_SAME);
          } else AS.wS.hide();

          // Extra triangle angles in △MRP (e.g. Ch 4 ∠MPR = 48°, ∠RMP = 68°; Ch 7 ∠ABC = 71°, ∠BAC = 57°)
          if (showR > .5 && pStep === 0 && secT < .5 && (s.showTangentWedge === "both" || s.vertexMap === "XAYBC")) {
            const spP = minorSpan(dir(P_pt, AM), dir(P_pt, R_pt));
            const spRM = minorSpan(dir(AM, R_pt), dir(AM, P_pt));
            AS.wP.set(P_pt, spP[0], spP[1], 22, showAng !== "none" ? degTxt(spP[1] / DEG) : "", 40, 1, DIM);
            AS.wRM.set(AM, spRM[0], spRM[1], 34, showAng === "all" ? degTxt(spRM[1] / DEG) : "", 58, showAng === "all" ? 1 : 0, DIM);
          } else { AS.wP.hide(); AS.wRM.hide(); }

          // Animated sweep wedge across chord MP (using P.u)
          const sw = s.sweep || "none";
          if (sw === "acute" || sw === "obtuse") {
            const prog = (p.sweep === sw) ? 1 : u;
            const tgt = sw === "acute" ? R_pt : S_pt;
            const srcSp = sw === "acute" ? spAcute : spObtuse;
            const tgtSp = sw === "acute" ? spR : spS;
            const col = sw === "acute" ? R_ALT : R_SAME;
            const arcLift = Math.sin(Math.PI * prog) * 26;
            const vx = lerp(AM[0], tgt[0], prog), vy = lerp(AM[1], tgt[1], prog) - arcLift;
            const a0 = lerp(srcSp[0], tgtSp[0], prog), spn = lerp(srcSp[1], tgtSp[1], prog);
            AS.wSweep.set([vx, vy], a0, spn, 26, degTxt(tgtSp[1] / DEG), 44, prog < .99 ? .9 : 0, col);
          } else AS.wSweep.hide();

          // Bola's same-side trap badge
          AS.bola.set(`${degTxt(degAcute)}? ✗`, S_pt[0] + 18, S_pt[1] + 22, bolaT * showS, R_SAME, 82);

          // Formal diameter proof overlay (proofStep 1..4)
          show(AS.diam, pStep >= 1 ? 1 : 0); setLine(AS.lDP, AD, P_pt); show(AS.lDP, pStep >= 1 ? 1 : 0);
          show(AS.dD, pStep >= 1 ? 1 : 0); setTx(AS.lD, vMap.D, AD[0], AD[1] - 18, pStep >= 1 ? labels : 0, R_AUX5);
          if (pStep >= 2) {
            AS.sqUMD.setAttribute("d", rightSqPath(AM, acutePt, AD, 14)); show(AS.sqUMD, 1);
            const spDMP = minorSpan(dir(AM, AD), dir(AM, P_pt));
            AS.wDMP.set(AM, spDMP[0], spDMP[1], 32, sym ? "x" : degTxt(spDMP[1] / DEG), 50, 1, R_AUX5);
          } else { show(AS.sqUMD, 0); AS.wDMP.hide(); }
          if (pStep >= 3) {
            AS.sqMPD.setAttribute("d", rightSqPath(P_pt, AM, AD, 13)); show(AS.sqMPD, 1);
            const spMPD = minorSpan(dir(P_pt, AM), dir(P_pt, AD));
            const amP = spMPD[0] + spMPD[1] / 2;
            setTx(AS.sqMPDLab, "90°", P_pt[0] + 28 * Math.cos(amP), P_pt[1] - 28 * Math.sin(amP), 1, R_AUX5);
            const spMDP = minorSpan(dir(AD, AM), dir(AD, P_pt));
            AS.wMDP.set(AD, spMDP[0], spMDP[1], 28, sym ? "90°−x" : degTxt(spMDP[1] / DEG), 48, 1, R_TAN);
          } else { show(AS.sqMPD, 0); AS.sqMPDLab.setAttribute("opacity", 0); AS.wMDP.hide(); }
          if (pStep >= 4) {
            const spArc = minorSpan(90 * DEG, rD * DEG);
            AS.arcDR.setAttribute("d", wedgePaths([ACX, ACY], spArc[0], spArc[1], AR)[1]);
            show(AS.arcDR, .9);
          } else show(AS.arcDR, 0);

          // Dots & vertex labels
          show(AS.dO, showO); setDot(AS.dP, P_pt); setDot(AS.dR, R_pt); show(AS.dR, showR); setDot(AS.dS, S_pt); show(AS.dS, showS);
          const lpP = rimLabelPos(ACX, ACY, AR, pD, 18), lpR = rimLabelPos(ACX, ACY, AR, rD, 18), lpS = rimLabelPos(ACX, ACY, AR, sD, 18);
          setTx(AS.lO, vMap.O, ACX - 15, ACY - 10, showO * labels, DIM);
          setTx(AS.lT, vMap.T, T_pt[0] - 8, T_pt[1] + 16, labels, secT > .5 ? R_SAME : R_TAN);
          setTx(AS.lM, vMap.M, AM[0], AM[1] + 20, labels, R_TAN);
          setTx(AS.lU, vMap.U, U_pt[0] + 8, U_pt[1] + 16, labels, secT > .5 ? R_SAME : R_TAN);
          setTx(AS.lP, vMap.P, lpP[0], lpP[1], labels, TXT);
          setTx(AS.lR, vMap.R, lpR[0], lpR[1], showR * labels, R_ALT);
          setTx(AS.lS, vMap.S, lpS[0], lpS[1], showS * labels, R_SAME);

          if (cur === "alt-segment") {
            const f = s.focus;
            if (f === "angleUMP" || f === "angleUMD") F = [AM[0] + 22, AM[1] - 12, 34];
            else if (f === "angleTMP") F = [AM[0] - 24, AM[1] - 12, 34];
            else if (f === "angleMRP") F = [R_pt[0], R_pt[1], 32];
            else if (f === "angleMSP") F = [S_pt[0], S_pt[1], 32];
            else if (f === "angleMPD") F = [P_pt[0], P_pt[1], 30];
            else if (f === "angleMDP") F = [AD[0], AD[1], 32];
          }
        }

        // -----------------------------------------------------------------
        // 5. twin-tangent-parallel
        // -----------------------------------------------------------------
        if (vis("twin-tangent-parallel")) {
          const apb = clamp(mixN(p, s, "apbDeg", u, 56), 36, 90);
          const aD = 90 + apb, cD = 90 - apb;
          const B = pt(TCX, TCY, TR, 270), A = pt(TCX, TCY, TR, aD), C = pt(TCX, TCY, TR, cD);
          const tLen = TR / Math.tan((apb / 2) * DEG);
          const P_pt = [B[0] - tLen, B[1]];
          const stp = num(s.step, 0), eqT = mixN(p, s, "equalTangents", u, 0), parA = mixN(p, s, "parallelArrows", u, 0);

          setLine(TT.lPA, P_pt, A); setLine(TT.lPB, P_pt, B); setLine(TT.lAB, A, B); setLine(TT.lAC, A, C); setLine(TT.lBC, B, C);
          TT.triPAB.setAttribute("d", polyPath([P_pt, A, B])); show(TT.triPAB, stp === 1 ? 1 : 0);
          TT.zPath.setAttribute("d", `M${f1(P_pt[0])} ${f1(P_pt[1])} L${f1(B[0])} ${f1(B[1])} L${f1(A[0])} ${f1(A[1])} L${f1(C[0])} ${f1(C[1])}`);
          show(TT.zPath, stp === 2 ? .85 : 0);
          TT.tkPA.setAttribute("d", tickPath(P_pt, A, true)); TT.tkPB.setAttribute("d", tickPath(P_pt, B, true));
          show(TT.tkPA, eqT); show(TT.tkPB, eqT);
          TT.tkBA.setAttribute("d", tickPath(B, A, false)); TT.tkBC.setAttribute("d", tickPath(B, C, false));
          show(TT.tkBA, stp >= 4 ? 1 : 0); show(TT.tkBC, stp >= 4 ? 1 : 0);
          TT.parAC.setAttribute("d", chevronPath(A, C, false)); TT.parPB.setAttribute("d", chevronPath(P_pt, B, false));
          show(TT.parAC, parA); show(TT.parPB, parA);

          const spAPB = minorSpan(dir(P_pt, B), dir(P_pt, A));
          const spPBA = minorSpan(dir(B, P_pt), dir(B, A));
          const spPAB = minorSpan(dir(A, P_pt), dir(A, B));
          const spBAC = minorSpan(dir(A, B), dir(A, C));
          const spACB = minorSpan(dir(C, A), dir(C, B));
          const spABC = minorSpan(dir(B, A), dir(B, C));

          TT.wAPB.set(P_pt, spAPB[0], spAPB[1], 28, showAng !== "none" ? degTxt(spAPB[1] / DEG) : "", 50, 1, TXT);
          if (stp >= 1) {
            TT.wPBA.set(B, spPBA[0], spPBA[1], 24, degTxt(spPBA[1] / DEG), 42, 1, R_TAN);
            TT.wPAB.set(A, spPAB[0], spPAB[1], 24, degTxt(spPAB[1] / DEG), 42, 1, R_TAN);
          } else { TT.wPBA.hide(); TT.wPAB.hide(); }
          if (stp >= 2) TT.wBAC.set(A, spBAC[0], spBAC[1], 24, degTxt(spBAC[1] / DEG), 42, 1, R_AUX5); else TT.wBAC.hide();
          if (stp >= 3) TT.wACB.set(C, spACB[0], spACB[1], 24, degTxt(spACB[1] / DEG), 42, 1, R_ALT); else TT.wACB.hide();
          if (stp >= 4) TT.wABC.set(B, spABC[0], spABC[1], 24, degTxt(spABC[1] / DEG), 44, 1, TXT); else TT.wABC.hide();

          setDot(TT.dP, P_pt); setDot(TT.dA, A); setDot(TT.dB, B); setDot(TT.dC, C);
          setTx(TT.lP, "P", P_pt[0] - 14, P_pt[1] + 16, labels, R_TAN);
          setTx(TT.lA, "A", A[0] - 14, A[1] - 14, labels, TXT);
          setTx(TT.lB, "B", B[0] + 6, B[1] + 20, labels, TXT);
          setTx(TT.lC, "C", C[0] + 16, C[1] - 10, labels, R_ALT);

          if (cur === "twin-tangent-parallel") {
            if (s.focus === "triPAB") F = [(P_pt[0] + A[0] + B[0]) / 3, (P_pt[1] + A[1] + B[1]) / 3, 52];
            else if (s.focus === "zAngle") F = mid(A, B).concat([50]);
            else if (s.focus === "angleACB") F = [C[0], C[1], 32];
          }
        }

        // -----------------------------------------------------------------
        // 6. centre-tangent
        // -----------------------------------------------------------------
        if (vis("centre-tangent")) {
          const opr = clamp(mixN(p, s, "oprDeg", u, 23), 10, 45);
          const pD = 90 - 2 * opr;
          const O = [ACX, ACY], P_pt = pt(ACX, ACY, AR, pD), T_pt = [358, CTR[1]];
          const stp = num(s.step, 0);

          setLine(CT.lOP, O, P_pt); setLine(CT.lPR, P_pt, CTR); setLine(CT.lQP, CTQ, P_pt);
          CT.tkOP.setAttribute("d", tickPath(O, P_pt, false)); CT.tkOR.setAttribute("d", tickPath(O, CTR, false));
          show(CT.tkOP, stp >= 1 ? 1 : 0); show(CT.tkOR, stp >= 1 ? 1 : 0);
          CT.sqORT.setAttribute("d", rightSqPath(CTR, T_pt, O, 14)); show(CT.sqORT, stp >= 2 ? 1 : 0);

          const spOPR = minorSpan(dir(P_pt, O), dir(P_pt, CTR));
          const spORP = minorSpan(dir(CTR, O), dir(CTR, P_pt));
          const spTRP = minorSpan(dir(CTR, T_pt), dir(CTR, P_pt));
          const spPQR = minorSpan(dir(CTQ, P_pt), dir(CTQ, CTR));
          const spPOR = minorSpan(dir(O, P_pt), dir(O, CTR));

          CT.wOPR.set(P_pt, spOPR[0], spOPR[1], 28, showAng !== "none" ? degTxt(spOPR[1] / DEG) : "", 48, 1, R_AUX5);
          if (stp >= 1) CT.wORP.set(CTR, spORP[0], spORP[1], 34, degTxt(spORP[1] / DEG), 54, 1, R_AUX5); else CT.wORP.hide();
          if (stp >= 2) CT.wTRP.set(CTR, spTRP[0], spTRP[1], 26, degTxt(spTRP[1] / DEG), 48, 1, R_TAN); else CT.wTRP.hide();
          if (stp >= 3) CT.wPQR.set(CTQ, spPQR[0], spPQR[1], 26, degTxt(spPQR[1] / DEG), 44, 1, R_ALT); else CT.wPQR.hide();
          if (stp >= 4) CT.wPOR.set(O, spPOR[0], spPOR[1], 24, degTxt(spPOR[1] / DEG), 42, 1, R_AUX5); else CT.wPOR.hide();

          setDot(CT.dP, P_pt);
          const lpP = rimLabelPos(ACX, ACY, AR, pD, 18);
          setTx(CT.lP, "P", lpP[0], lpP[1], labels, TXT);
          for (const k of ["lO", "lS", "lR", "lT", "lQ"]) show(CT[k], labels);

          if (cur === "centre-tangent") {
            if (s.focus === "radii") F = [ACX + 24, ACY + 24, 52];
            else if (s.focus === "angleORT") F = [CTR[0] + 18, CTR[1] - 12, 34];
            else if (s.focus === "anglePQR") F = [CTQ[0], CTQ[1], 32];
          }
        }

        // -----------------------------------------------------------------
        // 7. solver (Lesson 07 — 7 presets, marks, aux, shape isolator)
        // -----------------------------------------------------------------
        if (vis("solver")) {
          const pre = s.preset || "audit";
          const stp = num(s.step, 0), mrk = +s.marks ? 1 : 0, aux = +s.aux ? 1 : 0;
          const iso = s.isolate || "none", trp = +s.trap ? 1 : 0;
          const DIM_OP = iso !== "none" ? .18 : 1;

          // Hide all pooled primitives first
          SV.wedges.forEach(w => w.hide());
          SV.sqs.forEach(e => show(e, 0));
          SV.lines.forEach(e => { show(e, 0); e.removeAttribute("stroke-dasharray"); });
          SV.ticks.forEach(e => show(e, 0));
          SV.dots.forEach(e => show(e, 0));
          SV.labs.forEach(e => e.setAttribute("opacity", 0));
          show(SV.fillPoly, 0); show(SV.trapPoly, 0); SV.pill.hide();

          let li = 0, wi = 0, si = 0, ti = 0, di = 0;
          const addLine = (A, B, col, w, op, dash) => {
            const e = SV.lines[li++]; if (!e) return;
            setLine(e, A, B); e.setAttribute("stroke", col); e.setAttribute("stroke-width", w || 2.4);
            if (dash) e.setAttribute("stroke-dasharray", dash);
            show(e, op);
          };
          const addWedge = (V, a0, spn, r, txt, rl, col, op) => {
            const w = SV.wedges[wi++]; if (w) w.set(V, a0, spn, r, txt, rl, op, col);
          };
          const addSq = (V, P, Q, sz, col, op) => {
            const e = SV.sqs[si++]; if (!e) return;
            e.setAttribute("d", rightSqPath(V, P, Q, sz || 13)); e.setAttribute("stroke", col || C_AMBER); show(e, op);
          };
          const addTick = (A, B, dbl, col, op) => {
            const e = SV.ticks[ti++]; if (!e) return;
            e.setAttribute("d", tickPath(A, B, dbl)); e.setAttribute("stroke", col || R_MARK); show(e, op);
          };
          const addPt = (P, nm, lx, ly, col) => {
            const d = SV.dots[di], l = SV.labs[di]; di++;
            if (d) { setDot(d, P); d.setAttribute("fill", col || TXT); show(d, 1); }
            if (l) setTx(l, nm, lx, ly, labels, col || TXT);
          };
          const opFor = (...tags) => iso === "none" ? 1 : (tags.indexOf(iso) >= 0 ? 1 : DIM_OP);

          // Circle geometry (twin shifts right)
          const scx = pre === "twin" ? 265 : CCX, scy = pre === "twin" ? 215 : CCY, sR = pre === "twin" ? 92 : CR;
          SV.circ.setAttribute("cx", scx); SV.circ.setAttribute("cy", scy); SV.circ.setAttribute("r", sR);
          const O = [scx, scy];

          if (pre === "audit") {
            const A = pt(scx, scy, sR, 150), B = pt(scx, scy, sR, 30), C = pt(scx, scy, sR, 330), D = pt(scx, scy, sR, 240);
            const T = [A[0] + 108 * Math.cos(60 * DEG), A[1] - 108 * Math.sin(60 * DEG)];
            // Cyclic highlight
            if (iso === "cyclic") { SV.fillPoly.setAttribute("d", polyPath([A, B, C, D])); SV.fillPoly.setAttribute("fill", R_CYC); show(SV.fillPoly, 1); }
            // Chords, radii, diameter, tangent
            addLine(O, A, R_MARK, 2.6, opFor("iso", "arrowhead", "tanrad"));
            addLine(O, B, R_MARK, 2.6, opFor("iso", "arrowhead"));
            addLine(A, C, C_AMBER, 2.6, opFor("semicircle", "arrowhead", "cyclic"));
            addLine(A, B, LINE, 2.6, opFor("iso", "arrowhead", "bowtie", "semicircle", "cyclic", "altseg"));
            addLine(B, C, LINE, 2.4, opFor("arrowhead", "semicircle", "cyclic", "altseg"));
            addLine(C, D, LINE, 2.4, opFor("semicircle", "cyclic"));
            addLine(D, A, LINE, 2.4, opFor("bowtie", "semicircle", "cyclic"));
            addLine(B, D, LINE, 2.2, opFor("bowtie"));
            addLine(A, T, R_RIM, 2.8, opFor("tanrad", "altseg"));
            if (mrk) {
              addTick(O, A, false, R_MARK, opFor("iso", "tanrad"));
              addTick(O, B, false, R_MARK, opFor("iso"));
              addSq(A, O, T, 13, C_AMBER, opFor("tanrad", "altseg"));
              addSq(B, A, C, 13, C_AMBER, opFor("semicircle"));
              addSq(D, A, C, 13, C_AMBER, opFor("semicircle"));
            }
            // Angles (all computed from A, B, C, D, O, T)
            const spOAB = minorSpan(dir(A, O), dir(A, B)), spACD = minorSpan(dir(C, A), dir(C, D));
            addWedge(A, spOAB[0], spOAB[1], 24, degTxt(spOAB[1] / DEG), 44, R_MARK, opFor("iso", "tanrad", "cyclic"));
            addWedge(C, spACD[0], spACD[1], 24, degTxt(spACD[1] / DEG), 44, R_CYC, opFor("semicircle", "cyclic"));
            if (stp >= 1) {
              const spOBA = minorSpan(dir(B, O), dir(B, A)), spAOB = minorSpan(dir(O, A), dir(O, B));
              addWedge(B, spOBA[0], spOBA[1], 24, degTxt(spOBA[1] / DEG), 44, R_MARK, opFor("iso"));
              addWedge(O, spAOB[0], spAOB[1], 24, degTxt(spAOB[1] / DEG), 42, C_AMBER, opFor("iso", "arrowhead"));
            }
            if (stp >= 2) {
              const spACB = minorSpan(dir(C, A), dir(C, B)), spADB = minorSpan(dir(D, A), dir(D, B));
              addWedge(C, spACB[0], spACB[1], 30, degTxt(spACB[1] / DEG), 52, R_RIM, opFor("arrowhead", "bowtie", "altseg"));
              addWedge(D, spADB[0], spADB[1], 24, degTxt(spADB[1] / DEG), 44, R_RIM, opFor("bowtie"));
            }
            if (stp >= 4) {
              const spDAC = minorSpan(dir(A, D), dir(A, C));
              addWedge(A, spDAC[0], spDAC[1], 28, degTxt(spDAC[1] / DEG), 48, R_CYC, opFor("cyclic", "semicircle"));
            }
            if (stp >= 5) {
              const spBCD = minorSpan(dir(C, B), dir(C, D));
              addWedge(C, spBCD[0], spBCD[1], 20, degTxt(spBCD[1] / DEG), 42, R_CYC, opFor("cyclic"));
            }
            if (stp >= 6) {
              const spTAB = minorSpan(dir(A, T), dir(A, B));
              addWedge(A, spTAB[0], spTAB[1], 26, degTxt(spTAB[1] / DEG), 46, R_RIM, opFor("tanrad", "altseg"));
            }
            addPt(O, "O", O[0] - 14, O[1] + 16, C_AMBER);
            addPt(A, "A", A[0] - 18, A[1] - 4, TXT);
            addPt(B, "B", B[0] + 18, B[1] - 6, TXT);
            addPt(C, "C", C[0] + 18, C[1] + 10, TXT);
            addPt(D, "D", D[0] - 12, D[1] + 18, TXT);
            addPt(T, "T", T[0] + 14, T[1] - 4, R_RIM);
            if (cur === "solver") {
              if (s.focus === "centreO") F = [O[0], O[1], 44];
              else if (s.focus === "cornerA") F = [A[0] + 8, A[1] - 4, 38];
              else if (s.focus === "cornerC") F = [C[0] - 8, C[1] - 4, 38];
            }
          } else if (pre === "lone-chord") {
            const A = pt(scx, scy, sR, 150), B = pt(scx, scy, sR, 30);
            addLine(A, B, LINE, 3, 1);
            if (aux) {
              addLine(O, A, R_AUX7, 2.6, 1, "6 5"); addLine(O, B, R_AUX7, 2.6, 1, "6 5");
              if (mrk) { addTick(O, A, false, R_MARK, 1); addTick(O, B, false, R_MARK, 1); }
              const spAOB = minorSpan(dir(O, A), dir(O, B));
              addWedge(O, spAOB[0], spAOB[1], 26, degTxt(spAOB[1] / DEG), 44, C_AMBER, 1);
            }
            addPt(O, "O", O[0], O[1] + 18, C_AMBER);
            addPt(A, "A", A[0] - 18, A[1] - 6, TXT); addPt(B, "B", B[0] + 18, B[1] - 6, TXT);
          } else if (pre === "tan-proof") {
            const A = pt(scx, scy, sR, 270), B = pt(scx, scy, sR, 38), C = pt(scx, scy, sR, 174), D = pt(scx, scy, sR, 90);
            const T = [A[0] - 135, A[1]], U = [A[0] + 135, A[1]];
            addLine(T, U, R_MARK, 2.8, 1); addLine(A, B, LINE, 2.8, 1); addLine(A, C, R_RIM, 2.4, 1); addLine(B, C, R_RIM, 2.4, 1);
            if (aux) {
              addLine(A, D, R_AUX7, 2.6, 1, "6 5"); addLine(B, D, R_AUX7, 2.6, 1, "6 5");
              if (mrk) { addSq(A, U, D, 13, C_AMBER, 1); addSq(B, A, D, 13, C_AMBER, 1); }
              addPt(D, "D", D[0], D[1] - 18, R_AUX7);
            }
            addPt(O, "O", O[0] - 15, O[1] - 8, C_AMBER);
            addPt(A, "A", A[0], A[1] + 18, R_MARK); addPt(B, "B", B[0] + 18, B[1] - 8, TXT); addPt(C, "C", C[0] - 18, C[1] - 4, R_RIM);
          } else if (pre === "reflex") {
            const G = pt(scx, scy, sR, 0), H = pt(scx, scy, sR, 300), E = pt(scx, scy, sR, 228), Fp = pt(scx, scy, sR, 114);
            const S_pt = [G[0], G[1] - 122], Tp = [G[0], G[1] + 122];
            addLine(S_pt, Tp, R_MARK, 2.8, opFor("tanrad", "altseg"));
            addLine(O, E, R_MARK, 2.6, opFor("iso", "arrowhead"));
            addLine(O, G, R_MARK, 2.6, opFor("iso", "arrowhead", "tanrad"));
            addLine(E, G, LINE, 2.6, opFor("iso", "tanrad", "altseg"));
            addLine(G, H, LINE, 2.4, opFor("altseg"));
            addLine(E, H, LINE, 2.4, opFor("altseg"));
            addLine(E, Fp, R_RIM, 2.4, opFor("arrowhead"));
            addLine(F_pt_fix(Fp), G, R_RIM, 2.4, opFor("arrowhead"));
            if (mrk) {
              addTick(O, E, false, R_MARK, opFor("iso")); addTick(O, G, false, R_MARK, opFor("iso"));
              addSq(G, O, Tp, 13, C_AMBER, opFor("tanrad"));
            }
            // Angles
            const spRef = reflexSpan(dir(O, E), dir(O, G)), spMin = minorSpan(dir(O, E), dir(O, G));
            const spEGH = minorSpan(dir(G, E), dir(G, H));
            addWedge(O, spRef[0], spRef[1], 24, degTxt(spRef[1] / DEG), 44, C_AMBER, stp < 1 ? 1 : opFor("arrowhead"));
            addWedge(G, spEGH[0], spEGH[1], 28, degTxt(spEGH[1] / DEG), 48, TXT, opFor("tanrad", "altseg"));
            if (stp >= 1) addWedge(O, spMin[0], spMin[1], 28, degTxt(spMin[1] / DEG), 46, C_AMBER, opFor("arrowhead", "iso"));
            if (stp >= 2) { const spEFG = minorSpan(dir(Fp, E), dir(Fp, G)); addWedge(Fp, spEFG[0], spEFG[1], 24, degTxt(spEFG[1] / DEG), 42, R_RIM, opFor("arrowhead")); }
            if (stp >= 3) {
              const spOEG = minorSpan(dir(E, O), dir(E, G)), spOGE = minorSpan(dir(G, O), dir(G, E));
              addWedge(E, spOEG[0], spOEG[1], 28, degTxt(spOEG[1] / DEG), 48, R_MARK, opFor("iso"));
              addWedge(G, spOGE[0], spOGE[1], 28, degTxt(spOGE[1] / DEG), 48, R_MARK, opFor("iso", "tanrad"));
            }
            if (stp >= 4) { const spTGH = minorSpan(dir(G, Tp), dir(G, H)); addWedge(G, spTGH[0], spTGH[1], 26, degTxt(spTGH[1] / DEG), 46, R_RIM, opFor("tanrad", "altseg")); }
            if (stp >= 5) {
              const spGEH = minorSpan(dir(E, G), dir(E, H)), spEHG = minorSpan(dir(H, E), dir(H, G));
              addWedge(E, spGEH[0], spGEH[1], 26, degTxt(spGEH[1] / DEG), 46, R_RIM, opFor("altseg"));
              addWedge(H, spEHG[0], spEHG[1], 22, degTxt(spEHG[1] / DEG), 40, R_CYC, opFor("none"));
            }
            addPt(O, "O", O[0] + 10, O[1] - 16, C_AMBER);
            addPt(G, "G", G[0] + 16, G[1] - 4, R_MARK);
            addPt(H, "H", H[0] + 14, H[1] + 16, TXT);
            addPt(E, "E", E[0] - 16, E[1] + 12, TXT);
            addPt(Fp, "F", Fp[0] - 12, Fp[1] - 16, R_RIM);
            addPt(S_pt, "S", S_pt[0] + 14, S_pt[1], R_MARK);
            addPt(Tp, "T'", Tp[0] + 16, Tp[1], R_MARK);
            if (cur === "solver") {
              if (s.focus === "centreO") F = [O[0], O[1], 44];
              else if (s.focus === "tangentG") F = [G[0] - 10, G[1] + 8, 42];
            }
          } else if (pre === "twin") {
            const A = pt(scx, scy, sR, 114), B = pt(scx, scy, sR, 246), C = pt(scx, scy, sR, 350);
            const P_pt = [scx - sR / Math.sin(24 * DEG), scy]; // exact external tangent intersection (38.8, 215)
            addLine(P_pt, A, R_MARK, 2.8, opFor("kite", "altseg"));
            addLine(P_pt, B, R_MARK, 2.8, opFor("kite"));
            addLine(A, B, LINE, 2.6, opFor("kite", "altseg"));
            addLine(A, C, R_RIM, 2.4, opFor("altseg"));
            addLine(B, C, R_RIM, 2.4, opFor("altseg"));
            if (mrk) { addTick(P_pt, A, true, R_MARK, opFor("kite")); addTick(P_pt, B, true, R_MARK, opFor("kite")); }
            const spAPB = minorSpan(dir(P_pt, B), dir(P_pt, A)), spBAC = minorSpan(dir(A, B), dir(A, C));
            addWedge(P_pt, spAPB[0], spAPB[1], 28, degTxt(spAPB[1] / DEG), 50, R_MARK, opFor("kite"));
            addWedge(A, spBAC[0], spBAC[1], 24, degTxt(spBAC[1] / DEG), 42, TXT, opFor("altseg"));
            if (stp >= 1) {
              const spPAB = minorSpan(dir(A, P_pt), dir(A, B)), spPBA = minorSpan(dir(B, P_pt), dir(B, A));
              addWedge(A, spPAB[0], spPAB[1], 22, degTxt(spPAB[1] / DEG), 40, R_MARK, opFor("kite", "altseg"));
              addWedge(B, spPBA[0], spPBA[1], 22, degTxt(spPBA[1] / DEG), 40, R_MARK, opFor("kite"));
            }
            if (stp >= 2) { const spACB = minorSpan(dir(C, A), dir(C, B)); addWedge(C, spACB[0], spACB[1], 24, degTxt(spACB[1] / DEG), 42, R_RIM, opFor("altseg")); }
            if (stp >= 3) { const spABC = minorSpan(dir(B, A), dir(B, C)); addWedge(B, spABC[0], spABC[1], 22, degTxt(spABC[1] / DEG), 40, R_CYC, 1); }
            addPt(P_pt, "P", P_pt[0] - 14, P_pt[1], R_MARK);
            addPt(A, "A", A[0] - 8, A[1] - 18, TXT);
            addPt(B, "B", B[0] - 8, B[1] + 20, TXT);
            addPt(C, "C", C[0] + 18, C[1] + 4, R_RIM);
            if (cur === "solver" && s.focus === "vertexP") F = [P_pt[0] + 40, P_pt[1], 56];
          } else if (pre === "otrap") {
            const A = pt(scx, scy, sR, 140), B = pt(scx, scy, sR, 35), C = pt(scx, scy, sR, 305), D = pt(scx, scy, sR, 225);
            const X = intersect(A, C, B, D);
            addLine(A, C, LINE, 2.4, opFor("trap")); addLine(B, D, LINE, 2.4, opFor("trap"));
            addLine(A, B, LINE, 2.4, opFor("trap")); addLine(O, A, R_TRAP, 2.4, 1); addLine(O, B, R_TRAP, 2.4, 1);
            if (trp || iso === "trap") {
              SV.trapPoly.setAttribute("d", polyPath([O, X, A, B])); show(SV.trapPoly, 1);
              SV.pill.set("✗ O, X not on rim", 210, 384, 1, R_TRAP, 168);
            }
            addPt(O, "O", O[0] - 15, O[1] - 10, R_TRAP); addPt(X, "X", X[0] + 15, X[1] + 12, R_TRAP);
            addPt(A, "A", A[0] - 16, A[1] - 12, TXT); addPt(B, "B", B[0] + 16, B[1] - 10, TXT);
            addPt(C, "C", C[0] + 14, C[1] + 16, TXT); addPt(D, "D", D[0] - 16, D[1] + 14, TXT);
            if (cur === "solver" && s.focus === "trapZone") F = [O[0], O[1] - 12, 54];
          } else if (pre === "yourturn") {
            const A = pt(scx, scy, sR, 150), B = pt(scx, scy, sR, 24), C = pt(scx, scy, sR, 292), D = pt(scx, scy, sR, 238);
            const T = [A[0] + 108 * Math.cos(60 * DEG), A[1] - 108 * Math.sin(60 * DEG)];
            if (iso === "cyclic") { SV.fillPoly.setAttribute("d", polyPath([A, B, C, D])); SV.fillPoly.setAttribute("fill", R_CYC); show(SV.fillPoly, 1); }
            addLine(O, A, R_MARK, 2.6, opFor("iso", "arrowhead", "tanrad"));
            addLine(O, B, R_MARK, 2.6, opFor("iso", "arrowhead"));
            addLine(A, B, LINE, 2.6, opFor("iso", "arrowhead", "cyclic", "tanrad", "altseg"));
            addLine(B, C, LINE, 2.4, opFor("arrowhead", "cyclic"));
            addLine(C, D, LINE, 2.4, opFor("cyclic"));
            addLine(D, A, LINE, 2.4, opFor("cyclic"));
            addLine(A, C, LINE, 2.4, opFor("arrowhead"));
            addLine(A, T, R_RIM, 2.8, opFor("tanrad", "altseg"));
            if (mrk) { addTick(O, A, false, R_MARK, opFor("iso", "tanrad")); addTick(O, B, false, R_MARK, opFor("iso")); addSq(A, O, T, 13, C_AMBER, opFor("tanrad")); }
            const spOAB = minorSpan(dir(A, O), dir(A, B)), spBCD = minorSpan(dir(C, B), dir(C, D));
            addWedge(A, spOAB[0], spOAB[1], 26, degTxt(spOAB[1] / DEG), 46, R_MARK, opFor("iso", "tanrad"));
            addWedge(C, spBCD[0], spBCD[1], 18, degTxt(spBCD[1] / DEG), 34, R_CYC, opFor("cyclic"));
            if (stp >= 1) {
              const spOBA = minorSpan(dir(B, O), dir(B, A)), spAOB = minorSpan(dir(O, A), dir(O, B));
              addWedge(B, spOBA[0], spOBA[1], 26, degTxt(spOBA[1] / DEG), 46, R_MARK, opFor("iso"));
              addWedge(O, spAOB[0], spAOB[1], 24, degTxt(spAOB[1] / DEG), 42, C_AMBER, opFor("iso", "arrowhead"));
            }
            if (stp >= 2) { const spACB = minorSpan(dir(C, A), dir(C, B)); addWedge(C, spACB[0], spACB[1], 32, degTxt(spACB[1] / DEG), 56, R_RIM, opFor("arrowhead")); }
            if (stp >= 3) { const spTAB = minorSpan(dir(A, T), dir(A, B)); addWedge(A, spTAB[0], spTAB[1], 26, degTxt(spTAB[1] / DEG), 46, R_RIM, opFor("tanrad", "altseg")); }
            if (stp >= 4) { const spBAD = minorSpan(dir(A, B), dir(A, D)); addWedge(A, spBAD[0], spBAD[1], 22, degTxt(spBAD[1] / DEG), 42, R_CYC, opFor("cyclic")); }
            addPt(O, "O", O[0] - 14, O[1] + 16, C_AMBER);
            addPt(A, "A", A[0] - 18, A[1] - 4, TXT); addPt(B, "B", B[0] + 18, B[1] - 6, TXT);
            addPt(C, "C", C[0] + 12, C[1] + 18, TXT); addPt(D, "D", D[0] - 14, D[1] + 18, TXT);
            addPt(T, "T", T[0] + 14, T[1] - 4, R_RIM);
            if (cur === "solver") {
              if (s.focus === "centreO") F = [O[0], O[1], 44];
              else if (s.focus === "cornerA") F = [A[0] + 8, A[1] - 4, 38];
            }
          }
        }

        // -----------------------------------------------------------------
        // 8. intersecting (Lesson 07 — true-scale overlapping circles)
        // -----------------------------------------------------------------
        if (vis("intersecting")) {
          const stp = num(s.step, 0), aux = mixN(p, s, "aux", u, 0), sym = +s.symbolMode ? 1 : 0, trp = mixN(p, s, "trap", u, 0);
          show(IX.lOM, aux); show(IX.lON, aux); show(IX.tkOM, aux); show(IX.tkON, aux);
          show(IX.cycPoly, stp >= 2 && trp < .5 ? 1 : 0);
          show(IX.trapPoly, trp);
          IX.trapPill.set("✗ Q not on circle 1", 210, 384, trp, R_TRAP, 174);

          const spP = minorSpan(dir(IX_P, IX_M), dir(IX_P, IX_N));
          const spO = minorSpan(dir(IX_O, IX_M), dir(IX_O, IX_N));
          const spQ = minorSpan(dir(IX_Q, IX_M), dir(IX_Q, IX_N));

          IX.wP.set(IX_P, spP[0], spP[1], 24, sym ? "a" : degTxt(spP[1] / DEG), 42, 1, R_MARK);
          if (stp >= 2) IX.wO.set(IX_O, spO[0], spO[1], 24, sym ? "2b" : degTxt(spO[1] / DEG), 42, 1, R_CYC); else IX.wO.hide();
          if (stp >= 3) IX.wQ.set(IX_Q, spQ[0], spQ[1], 24, sym ? "b" : degTxt(spQ[1] / DEG), 42, 1, R_RIM); else IX.wQ.hide();
          IX.checkPill.set(sym ? "a + 2b = 180° ✓" : "64° + 2(58°) = 180° ✓", 210, 32, stp >= 4 ? 1 : 0, R_CYC, 198);

          for (const k of ["lM", "lN", "lP", "lO", "lQ"]) show(IX[k], labels);
          if (cur === "intersecting") {
            if (s.focus === "circle1") F = [IX_C1[0], IX_C1[1], 54];
            else if (s.focus === "circle2") F = [IX_O[0], IX_O[1], 54];
            else if (s.focus === "trapZone") F = [210, 210, 56];
          }
        }

        // Focus ring pulse
        const fIn = p.focus === s.focus ? 1 : ease(seg(t, P.t0 || 0, (P.t0 || 0) + .6));
        ring.setAttribute("opacity", F ? ((.65 + .35 * Math.sin(t * 5)) * fIn).toFixed(2) : 0);
        if (F) {
          ring.setAttribute("cx", f1(F[0])); ring.setAttribute("cy", f1(F[1])); ring.setAttribute("r", f1(F[2]));
          ring.setAttribute("stroke-dashoffset", ((t * 20) % 13).toFixed(1));
        }
      },
    };
    function F_pt_fix(P) { return P; }
  },
};
