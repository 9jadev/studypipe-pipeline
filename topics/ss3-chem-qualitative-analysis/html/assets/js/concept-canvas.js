/* =====================================================================
   StudyPipe · Qualitative Analysis 2D Concept Simulator (Paper.js)
   Renders interactive, syllabus-accurate 2D chemistry simulations inside
   #ph-explorer ("Tap a clue") for all 7 lessons (L01–L07).
   100% offline, uses window.paper (paper-core.min.js).
   ===================================================================== */
(function (global) {
  "use strict";

  function rrect(paper, x, y, w, h, r, fill, stroke, sw) {
    var p = new paper.Path.Rectangle(new paper.Rectangle(x, y, w, h), new paper.Size(r || 0, r || 0));
    if (fill) p.fillColor = new paper.Color(fill);
    if (stroke) { p.strokeColor = new paper.Color(stroke); p.strokeWidth = sw || 1; }
    return p;
  }
  function txt(paper, x, y, str, size, color, opts) {
    opts = opts || {};
    var t = new paper.PointText(new paper.Point(x, y));
    t.content = str;
    t.fontSize = size || 11;
    t.fontWeight = opts.bold ? "bold" : "normal";
    t.fontFamily = opts.mono ? "IBM Plex Mono, monospace" : "Atkinson Hyperlegible, sans-serif";
    t.justification = opts.align || "center";
    t.fillColor = new paper.Color(color || "#f2f5fb");
    return t;
  }

  // Draw a crisp borosilicate test tube with optional liquid, precipitate, ring, bubbles, or litmus
  function drawTube(paper, g, cx, topY, tw, th, opts) {
    opts = opts || {};
    var x = cx - tw / 2, rad = tw / 2;
    // glass outline
    var body = rrect(paper, x, topY, tw, th, rad, "rgba(255,255,255,0.06)", "rgba(210,232,255,0.55)", 1.5);
    g.addChild(body);
    // flared rim
    var rim = rrect(paper, x - 3, topY - 2, tw + 6, 4, 2, "rgba(220,238,255,0.35)", "rgba(220,238,255,0.7)", 1);
    g.addChild(rim);
    // liquid fill
    if (opts.liq) {
      var lh = th * (opts.fill || 0.52);
      var ly = topY + th - lh - 2;
      var liq = rrect(paper, x + 2, ly, tw - 4, lh, rad - 2, opts.liq, null, 0);
      liq.opacity = opts.liqOp != null ? opts.liqOp : 0.85;
      g.addChild(liq);
      // meniscus highlight
      var men = new paper.Path.Line(new paper.Point(x + 3, ly + 2), new paper.Point(x + tw - 3, ly + 2));
      men.strokeColor = new paper.Color("rgba(255,255,255,0.45)"); men.strokeWidth = 1.2;
      g.addChild(men);
    }
    // lower dense layer (e.g. conc. H2SO4)
    if (opts.layer2) {
      var l2h = th * 0.28, l2y = topY + th - l2h - 2;
      var l2 = rrect(paper, x + 2, l2y, tw - 4, l2h, rad - 2, opts.layer2, null, 0);
      l2.opacity = 0.92;
      g.addChild(l2);
    }
    // brown ring at interface
    if (opts.ring) {
      var ry = topY + th * 0.68;
      var rg = rrect(paper, x + 2, ry, tw - 4, 6, 2, opts.ring, "#ffd099", 0.8);
      g.addChild(rg);
    }
    // settled precipitate
    if (opts.ppt) {
      var ph = th * (opts.pptH || 0.22);
      var py = topY + th - ph - 2;
      var ppt = rrect(paper, x + 2.5, py, tw - 5, ph, rad - 2, opts.ppt, null, 0);
      ppt.opacity = opts.gel ? 0.82 : 0.98;
      g.addChild(ppt);
      // flecks
      for (var k = 0; k < 5; k++) {
        var fx = x + 5 + ((k * 7) % Math.max(4, tw - 10));
        var fy = py - 3 - (k % 3) * 5;
        var fl = new paper.Path.Circle(new paper.Point(fx, fy), 1.6);
        fl.fillColor = new paper.Color(opts.ppt); fl.opacity = 0.8;
        g.addChild(fl);
      }
    }
    // brown air-oxidation rim at top of Fe(OH)2
    if (opts.oxRim) {
      var ox = rrect(paper, x + 2, topY + th * 0.48, tw - 4, 5, 2, "#9c471b", null, 0);
      g.addChild(ox);
    }
    // floating oil layer (Sudan III)
    if (opts.oilTop) {
      var oy = topY + th * 0.44;
      var ol = rrect(paper, x + 2, oy, tw - 4, 9, 2, opts.oilTop, null, 0);
      g.addChild(ol);
    }
    // bubbles
    if (opts.bubbles) {
      for (var b = 0; b < 5; b++) {
        var bx = cx + ((b % 3) - 1) * (tw * 0.2);
        var by = topY + th * (0.45 + b * 0.09);
        var bb = new paper.Path.Circle(new paper.Point(bx, by), 2.1);
        bb.fillColor = new paper.Color("rgba(255,255,255,0.75)");
        g.addChild(bb);
      }
    }
    // gas plume above mouth
    if (opts.gasCol) {
      for (var p = 0; p < 3; p++) {
        var gp = new paper.Path.Circle(new paper.Point(cx + (p - 1) * 7, topY - 12 - p * 6), 5 + p * 2);
        gp.fillColor = new paper.Color(opts.gasCol); gp.opacity = 0.35;
        g.addChild(gp);
      }
    }
    // moist litmus strip at mouth
    if (opts.litmus) {
      var ls = rrect(paper, cx - 3.5, topY - 22, 7, 22, 1.5, opts.litmus[0], "rgba(255,255,255,0.4)", 0.8);
      var lt = rrect(paper, cx - 3.5, topY - 11, 7, 11, 1, opts.litmus[1], null, 0);
      g.addChild(ls); g.addChild(lt);
    }
    // specular highlight
    var gl = new paper.Path.Line(new paper.Point(x + 4, topY + 6), new paper.Point(x + 4, topY + th - 10));
    gl.strokeColor = new paper.Color("rgba(255,255,255,0.28)"); gl.strokeWidth = 1.6;
    g.addChild(gl);
    if (opts.label) {
      g.addChild(txt(paper, cx, topY + th + 14, opts.label, 9.5, "#cfd8ea", { bold: true, mono: true }));
    }
    if (opts.sub) {
      g.addChild(txt(paper, cx, topY + th + 26, opts.sub, 8.8, opts.subCol || "#93a0bd"));
    }
  }

  function drawHeader(paper, g, w, badge, title) {
    g.addChild(rrect(paper, 10, 8, Math.min(w - 20, badge.length * 6.8 + 18), 18, 9, "rgba(243,178,58,0.16)", "rgba(243,178,58,0.45)", 1));
    g.addChild(txt(paper, 19, 20.5, badge, 9.5, "#f3b23a", { bold: true, mono: true, align: "left" }));
    if (title) g.addChild(txt(paper, w - 12, 20.5, title, 10, "#cfd8ea", { bold: true, align: "right" }));
  }

  // ---- L01: Preliminary sample clues (A–F) ----
  function drawL01(paper, g, w, h, pin) {
    var id = (pin.n || "A").trim();
    drawHeader(paper, g, w, "SAMPLE " + id, "Preliminary clue");
    var cy = h * 0.56;
    if (id === "A") {
      drawTube(paper, g, w * 0.32, 42, 34, 96, { liq: "#cde8f8", liqOp: 0.72, oxRim: true, label: "Sample A", sub: "brown film" });
      g.addChild(txt(paper, w * 0.68, 72, "Clear liquid +", 11.5, "#f2f5fb", { bold: true }));
      g.addChild(txt(paper, w * 0.68, 88, "rust-brown film", 11.5, "#e08b4f", { bold: true }));
      g.addChild(txt(paper, w * 0.68, 108, "Fe²⁺ → Fe³⁺ air oxidation", 9.8, "#93a0bd", { mono: true }));
      g.addChild(txt(paper, w * 0.68, 124, "Next: NaOH / NH₃ test", 9.8, "#5ad1c0"));
    } else if (id === "B") {
      drawTube(paper, g, w * 0.32, 48, 34, 90, { liq: "#5c5526", liqOp: 0.94, gasCol: "#d8e090", label: "Sample B", sub: "rotten egg" });
      g.addChild(txt(paper, w * 0.68, 72, "Dark oily drainage", 11.5, "#f2f5fb", { bold: true }));
      g.addChild(txt(paper, w * 0.68, 88, "H₂S odour wafted", 11.5, "#bfe36f", { bold: true }));
      g.addChild(txt(paper, w * 0.68, 108, "S²⁻ suspected", 9.8, "#93a0bd", { mono: true }));
      g.addChild(txt(paper, w * 0.68, 124, "Next: lead ethanoate", 9.8, "#5ad1c0"));
    } else if (id === "C") {
      // Bunsen flame tinted brick-red + white powder dish
      var bx = w * 0.32, by = 136;
      g.addChild(rrect(paper, bx - 18, by, 36, 7, 3, "#495875", null, 0));
      g.addChild(rrect(paper, bx - 6, by - 22, 12, 22, 2, "#7c8fb0", null, 0));
      var fl = new paper.Path();
      fl.moveTo(new paper.Point(bx - 6, by - 22));
      fl.quadraticCurveTo(new paper.Point(bx - 18, by - 48), new paper.Point(bx, by - 78));
      fl.quadraticCurveTo(new paper.Point(bx + 18, by - 48), new paper.Point(bx + 6, by - 22));
      fl.closePath(); fl.fillColor = new paper.Color("#e65528"); fl.opacity = 0.9;
      g.addChild(fl);
      var wire = new paper.Path.Line(new paper.Point(bx + 36, by - 36), new paper.Point(bx + 4, by - 54));
      wire.strokeColor = new paper.Color("#cfd8ea"); wire.strokeWidth = 1.8; g.addChild(wire);
      g.addChild(txt(paper, w * 0.69, 72, "Brick-red flame", 11.5, "#ff8a65", { bold: true }));
      g.addChild(txt(paper, w * 0.69, 88, "White solid, partly sol.", 10.5, "#f2f5fb"));
      g.addChild(txt(paper, w * 0.69, 108, "Ca²⁺ clue (not proved)", 9.8, "#93a0bd", { mono: true }));
      g.addChild(txt(paper, w * 0.69, 124, "Next: filter + wet tests", 9.8, "#5ad1c0"));
    } else if (id === "D") {
      drawTube(paper, g, w * 0.32, 42, 34, 96, { liq: "#e0f3ff", liqOp: 0.6, label: "Sample D", sub: "control" });
      g.addChild(txt(paper, w * 0.68, 72, "Clear control water", 11.5, "#5ad1c0", { bold: true }));
      g.addChild(txt(paper, w * 0.68, 88, "No colour, no residue", 10.5, "#f2f5fb"));
      g.addChild(txt(paper, w * 0.68, 108, "Baseline benchmark", 9.8, "#93a0bd", { mono: true }));
      g.addChild(txt(paper, w * 0.68, 124, "Spots contamination", 9.8, "#f3b23a"));
    } else if (id === "E") {
      // Evaporating dish with white crust
      var dx = w * 0.32, dy = 114;
      var dish = new paper.Path();
      dish.moveTo(new paper.Point(dx - 34, dy - 16));
      dish.quadraticCurveTo(new paper.Point(dx, dy + 22), new paper.Point(dx + 34, dy - 16));
      dish.closePath(); dish.fillColor = new paper.Color("#e8ecf2"); dish.strokeColor = new paper.Color("#93a0bd"); dish.strokeWidth = 1.5;
      var crust = new paper.Path.Ellipse(new paper.Rectangle(dx - 22, dy - 14, 44, 12));
      crust.fillColor = new paper.Color("#ffffff");
      g.addChild(dish); g.addChild(crust);
      g.addChild(txt(paper, dx, dy + 26, "Evaporating dish", 9.5, "#cfd8ea", { mono: true }));
      g.addChild(txt(paper, w * 0.69, 72, "Clear → white crust", 11.5, "#f2f5fb", { bold: true }));
      g.addChild(txt(paper, w * 0.69, 88, "Dissolved ions present", 10.5, "#8fb6ff"));
      g.addChild(txt(paper, w * 0.69, 108, "Clear ≠ pure!", 9.8, "#f3b23a", { bold: true, mono: true }));
      g.addChild(txt(paper, w * 0.69, 124, "Next: brown ring test", 9.8, "#5ad1c0"));
    } else {
      // Hydrate blue -> white + droplets
      drawTube(paper, g, w * 0.25, 46, 26, 86, { liq: "#3b82f6", liqOp: 0.9, label: "Hydrate", sub: "blue" });
      g.addChild(txt(paper, w * 0.42, 88, "Δ →", 13, "#f3b23a", { bold: true }));
      drawTube(paper, g, w * 0.58, 46, 26, 86, { ppt: "#f8fafc", pptH: 0.35, bubbles: true, label: "Anhydrous", sub: "white + H₂O" });
      g.addChild(txt(paper, w * 0.84, 82, "− x H₂O", 11, "#8fb6ff", { bold: true, mono: true }));
      g.addChild(txt(paper, w * 0.84, 100, "condenses", 9.5, "#cfd8ea"));
    }
  }

  // ---- L02: Cations 4-tube fingerprint ----
  function drawL02(paper, g, w, h, pin) {
    var id = (pin.n || "Ca²⁺").trim();
    drawHeader(paper, g, w, id + " FINGERPRINT", "Drops vs Excess");
    var cfg = {
      "Ca²⁺": [
        { liq: "#dbeeff", ppt: "#f8fafc", label: "NaOH", sub: "white ppt" },
        { liq: "#dbeeff", ppt: "#f8fafc", label: "xs NaOH", sub: "insoluble" },
        { liq: "#dbeeff", label: "NH₃", sub: "no ppt" },
        { liq: "#dbeeff", label: "xs NH₃", sub: "no ppt" }
      ],
      "Cu²⁺": [
        { liq: "#5fa8e8", ppt: "#3b82f6", label: "NaOH", sub: "blue ppt" },
        { liq: "#5fa8e8", ppt: "#3b82f6", label: "xs NaOH", sub: "insoluble" },
        { liq: "#5fa8e8", ppt: "#60a5fa", label: "NH₃", sub: "light blue" },
        { liq: "#1d35c4", liqOp: 0.96, label: "xs NH₃", sub: "deep blue!", subCol: "#8fb6ff" }
      ],
      "Fe²⁺": [
        { liq: "#b9d9a8", ppt: "#4f7344", oxRim: true, label: "NaOH", sub: "dirty green" },
        { liq: "#b9d9a8", ppt: "#4f7344", oxRim: true, label: "xs NaOH", sub: "turns brown" },
        { liq: "#b9d9a8", ppt: "#4f7344", label: "NH₃", sub: "dirty green" },
        { liq: "#b9d9a8", ppt: "#4f7344", label: "xs NH₃", sub: "insoluble" }
      ],
      "Fe³⁺": [
        { liq: "#e8c070", ppt: "#9c471b", label: "NaOH", sub: "red-brown" },
        { liq: "#e8c070", ppt: "#9c471b", label: "xs NaOH", sub: "insoluble" },
        { liq: "#e8c070", ppt: "#9c471b", label: "NH₃", sub: "red-brown" },
        { liq: "#e8c070", ppt: "#9c471b", label: "xs NH₃", sub: "insoluble" }
      ],
      "NH₄⁺": [
        { liq: "#dbeeff", label: "NaOH", sub: "no ppt" },
        { liq: "#dbeeff", bubbles: true, gasCol: "#a7f3d0", litmus: ["#e2557f", "#3b82f6"], label: "NaOH + Δ", sub: "litmus→blue", subCol: "#8fb6ff" },
        { liq: "#dbeeff", label: "NH₃", sub: "no change" },
        { liq: "#dbeeff", gasCol: "#ffffff", label: "+ HCl", sub: "white fumes", subCol: "#f3b23a" }
      ]
    }[id] || [];
    var pad = 28, step = (w - pad * 2) / 3;
    cfg.forEach(function (t, i) {
      drawTube(paper, g, pad + i * step, 50, 26, 78, t);
    });
  }

  // ---- L03: Amphoteric Three (Zn²⁺, Al³⁺, Pb²⁺, Control) ----
  function drawL03(paper, g, w, h, pin) {
    var id = (pin.n || "Zn²⁺").trim();
    drawHeader(paper, g, w, id.toUpperCase(), "Amphoteric & Confirm");
    var cfg = {
      "Zn²⁺": [
        { liq: "#e4f3ff", liqOp: 0.65, label: "xs NaOH", sub: "dissolves ✓", subCol: "#5ad1c0" },
        { liq: "#e4f3ff", liqOp: 0.65, label: "xs NH₃", sub: "dissolves ✓", subCol: "#5ad1c0" },
        { liq: "#e4f3ff", liqOp: 0.65, label: "+ KI", sub: "no yellow" }
      ],
      "Al³⁺": [
        { liq: "#e4f3ff", liqOp: 0.65, label: "xs NaOH", sub: "dissolves ✓", subCol: "#5ad1c0" },
        { liq: "#e4f3ff", ppt: "#ffffff", gel: true, label: "xs NH₃", sub: "insoluble" },
        { liq: "#e4f3ff", liqOp: 0.65, label: "+ KI", sub: "no yellow" }
      ],
      "Pb²⁺": [
        { liq: "#e4f3ff", liqOp: 0.65, label: "xs NaOH", sub: "dissolves ✓", subCol: "#5ad1c0" },
        { liq: "#e4f3ff", ppt: "#ffffff", label: "xs NH₃", sub: "insoluble" },
        { liq: "#fef08a", ppt: "#facc15", pptH: 0.3, label: "+ KI", sub: "yellow PbI₂!", subCol: "#facc15" }
      ],
      "Control": [
        { liq: "#fef08a", ppt: "#facc15", pptH: 0.3, label: "Known Pb²⁺", sub: "true positive", subCol: "#facc15" },
        { liq: "#fef08a", ppt: "#facc15", pptH: 0.3, label: "Unknown", sub: "matches ✓", subCol: "#5ad1c0" },
        { liq: "#e4f3ff", liqOp: 0.6, label: "Blank H₂O", sub: "true negative" }
      ]
    }[id] || [];
    var pad = 48, step = (w - pad * 2) / 2;
    cfg.forEach(function (t, i) {
      drawTube(paper, g, pad + i * step, 46, 30, 82, t);
    });
  }

  // ---- L04: Gas Tests (CO₂, SO₂, H₂S, NH₃, Cl₂) ----
  function drawL04(paper, g, w, h, pin) {
    var id = (pin.n || "CO₂").trim();
    drawHeader(paper, g, w, "GAS · " + id, "Litmus & Confirmatory");
    var map = {
      "CO₂": { gas: "#dff2ff", lit: ["#3b82f6", "#f07b9a"], litTxt: "blue→faint red", conf: { liq: "#e8eef5", ppt: "#ffffff", pptH: 0.32, bubbles: true, label: "Limewater", sub: "milky CaCO₃" } },
      "SO₂": { gas: "#f0e6b0", lit: ["#3b82f6", "#e2557f"], litTxt: "blue→red", conf: { liq: "#22a06b", liqOp: 0.9, bubbles: true, label: "Cr₂O₇²⁻", sub: "orange→green", subCol: "#5ad1c0" } },
      "H₂S": { gas: "#d8e0b0", lit: ["#3b82f6", "#e2557f"], litTxt: "blue→red", conf: { liq: "#dbeeff", litmus: ["#f5f5f4", "#18181b"], label: "Pb(CH₃COO)₂", sub: "turns black!", subCol: "#f3b23a" } },
      "NH₃": { gas: "#c8f0d0", lit: ["#e2557f", "#3b82f6"], litTxt: "red→blue", conf: { liq: "#dbeeff", gasCol: "#ffffff", label: "conc. HCl", sub: "white fumes", subCol: "#f3b23a" } },
      "Cl₂": { gas: "#d8f080", lit: ["#3b82f6", "#f8fafc"], litTxt: "bleaches!", conf: { liq: "#dbeeff", litmus: ["#f5f5f4", "#1e1b4b"], label: "Starch-KI", sub: "blue-black", subCol: "#8fb6ff" } }
    };
    var m = map[id] || map["CO₂"];
    drawTube(paper, g, w * 0.24, 52, 28, 76, { liq: "#cde4f7", bubbles: true, gasCol: m.gas, litmus: m.lit, label: id + " source", sub: m.litTxt });
    // curved delivery arrow
    var arc = new paper.Path();
    arc.moveTo(new paper.Point(w * 0.32, 54));
    arc.quadraticCurveTo(new paper.Point(w * 0.50, 28), new paper.Point(w * 0.68, 56));
    arc.strokeColor = new paper.Color("rgba(200,215,255,0.5)"); arc.strokeWidth = 2; arc.dashArray = [4, 3];
    g.addChild(arc);
    drawTube(paper, g, w * 0.74, 52, 28, 76, m.conf);
  }

  // ---- L05: Anions (SO₄²⁻, Cl⁻, Br⁻, I⁻, NO₃⁻) ----
  function drawL05(paper, g, w, h, pin) {
    var id = (pin.n || "SO₄²⁻").trim();
    drawHeader(paper, g, w, "ANION · " + id, "Confirm with Acid / NH₃");
    if (id === "NO₃⁻") {
      drawTube(paper, g, w * 0.34, 42, 34, 96, { liq: "#b9d9a8", liqOp: 0.75, layer2: "#d4dce8", ring: "#6b3410", label: "Brown ring", sub: "do not shake!" });
      g.addChild(txt(paper, w * 0.70, 68, "Top: FeSO₄ + NO₃⁻", 10, "#bfe36f", { bold: true }));
      g.addChild(txt(paper, w * 0.70, 92, "Interface: [Fe(H₂O)₅NO]²⁺", 9.8, "#f3b23a", { bold: true }));
      g.addChild(txt(paper, w * 0.70, 116, "Bottom: conc. H₂SO₄", 10, "#cfd8ea"));
    } else if (id === "SO₄²⁻") {
      drawTube(paper, g, w * 0.28, 48, 30, 80, { liq: "#dbeeff", ppt: "#ffffff", pptH: 0.28, label: "+ BaCl₂", sub: "white ppt" });
      g.addChild(txt(paper, w * 0.50, 86, "+ HCl →", 11, "#f3b23a", { bold: true, mono: true }));
      drawTube(paper, g, w * 0.72, 48, 30, 80, { liq: "#dbeeff", ppt: "#ffffff", pptH: 0.28, label: "BaSO₄ stays", sub: "confirmed ✓", subCol: "#5ad1c0" });
    } else {
      var hMap = {
        "Cl⁻": { ppt: "#ffffff", col: "white curd", sol: "dissolves in NH₃", liq2: "#e4f3ff", ppt2: null },
        "Br⁻": { ppt: "#f5ebd0", col: "cream ppt", sol: "sparingly sol.", liq2: "#e4f3ff", ppt2: "#f5ebd0", pptH2: 0.12 },
        "I⁻":  { ppt: "#facc15", col: "yellow ppt", sol: "insoluble in NH₃", liq2: "#fef9c3", ppt2: "#facc15", pptH2: 0.28 }
      }[id];
      drawTube(paper, g, w * 0.28, 48, 30, 80, { liq: "#dbeeff", ppt: hMap.ppt, pptH: 0.28, label: "+ AgNO₃", sub: hMap.col });
      g.addChild(txt(paper, w * 0.50, 86, "+ NH₃ →", 11, "#f3b23a", { bold: true, mono: true }));
      drawTube(paper, g, w * 0.72, 48, 30, 80, { liq: hMap.liq2, ppt: hMap.ppt2, pptH: hMap.pptH2, label: "In xs NH₃", sub: hMap.sol, subCol: "#5ad1c0" });
    }
  }

  // ---- L06: Organic & Food Tests ----
  function drawL06(paper, g, w, h, pin) {
    var id = (pin.n || "Glucose").trim();
    drawHeader(paper, g, w, "FOOD TEST · " + id.toUpperCase(), "Colour Shift");
    if (id === "Glucose") {
      drawTube(paper, g, w * 0.28, 48, 30, 80, { liq: "#2563eb", label: "Fehling's", sub: "blue Cu²⁺" });
      g.addChild(txt(paper, w * 0.50, 86, "warm →", 10.5, "#f3b23a", { bold: true }));
      drawTube(paper, g, w * 0.72, 48, 30, 80, { liq: "#6088c8", ppt: "#b91c1c", pptH: 0.34, label: "Cu₂O ppt", sub: "brick-red ✓", subCol: "#ff8a65" });
    } else if (id === "Sucrose") {
      drawTube(paper, g, w * 0.28, 48, 30, 80, { liq: "#2563eb", label: "Before HCl", sub: "stays blue" });
      g.addChild(txt(paper, w * 0.50, 86, "HCl+NaOH→", 9.5, "#f3b23a", { bold: true }));
      drawTube(paper, g, w * 0.72, 48, 30, 80, { liq: "#6088c8", ppt: "#b91c1c", pptH: 0.34, label: "Hydrolysed", sub: "brick-red ✓", subCol: "#ff8a65" });
    } else if (id === "Starch") {
      // Spotting tile with iodine turning blue-black
      g.addChild(rrect(paper, w * 0.16, 56, w * 0.68, 72, 10, "#e8edf5", "#93a0bd", 1.5));
      var w1 = new paper.Path.Circle(new paper.Point(w * 0.34, 92), 20); w1.fillColor = new paper.Color("#b45309");
      var w2 = new paper.Path.Circle(new paper.Point(w * 0.66, 92), 20); w2.fillColor = new paper.Color("#1e1b4b"); w2.strokeColor = new paper.Color("#6366f1"); w2.strokeWidth = 2;
      g.addChild(w1); g.addChild(w2);
      g.addChild(txt(paper, w * 0.50, 96, "→", 16, "#131826", { bold: true }));
      g.addChild(txt(paper, w * 0.34, 144, "Iodine (brown)", 9.5, "#f3b23a"));
      g.addChild(txt(paper, w * 0.66, 144, "Blue-black ✓", 9.5, "#8fb6ff", { bold: true }));
    } else if (id === "Protein") {
      drawTube(paper, g, w * 0.28, 48, 30, 80, { liq: "#dbeeff", label: "Albumen", sub: "pale" });
      g.addChild(txt(paper, w * 0.50, 86, "Biuret →", 10.5, "#f3b23a", { bold: true }));
      drawTube(paper, g, w * 0.72, 48, 30, 80, { liq: "#7c3aed", liqOp: 0.92, label: "Peptide Cu²⁺", sub: "rich violet ✓", subCol: "#c4b5fd" });
    } else {
      drawTube(paper, g, w * 0.34, 46, 34, 86, { liq: "#e4f3fb", liqOp: 0.65, oilTop: "#dc2626", label: "Sudan III", sub: "red oil layer", subCol: "#ff8a65" });
      g.addChild(txt(paper, w * 0.70, 74, "Oil floats on water", 10.5, "#f2f5fb", { bold: true }));
      g.addChild(txt(paper, w * 0.70, 94, "Stained crimson-red", 10, "#ff8a65"));
      g.addChild(txt(paper, w * 0.70, 114, "+ translucent grease spot", 9.5, "#93a0bd"));
    }
  }

  // ---- L07: WAEC Paper 3 Examiner Pipeline ----
  function drawL07(paper, g, w, h, pin) {
    var id = (pin.n || "Table").trim();
    drawHeader(paper, g, w, "PAPER 3 · " + id.toUpperCase(), "Examiner Standard");
    var stages = [
      { k: "Table",     t: "1. Observation",  s: "What you see, smell or hear", c: "#8fb6ff" },
      { k: "Present",   t: "2. Present",      s: "Consistent with the ion",     c: "#f3b23a" },
      { k: "Confirmed", t: "3. Confirmed ✓",  s: "Unique confirmatory test",    c: "#5ad1c0" },
      { k: "Report",    t: "4. Full Report",  s: "Calc + safety verdict",       c: "#e2557f" }
    ];
    var sy = 36, sh = 27, gap = 6;
    stages.forEach(function (st, i) {
      var y = sy + i * (sh + gap), on = st.k === id;
      g.addChild(rrect(paper, 14, y, w - 28, sh, 7, on ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.03)", on ? st.c : "rgba(200,215,255,0.16)", on ? 2 : 1));
      g.addChild(txt(paper, 24, y + 17, st.t, 10.5, on ? st.c : "#cfd8ea", { bold: true, align: "left" }));
      g.addChild(txt(paper, w - 22, y + 17, st.s, 9.5, on ? "#ffffff" : "#93a0bd", { align: "right" }));
    });
  }

  global.ConceptCanvas = {
    mount: function (canvas, lessonNum, pins) {
      if (!canvas || !global.paper) return null;
      var ps = new global.paper.PaperScope();
      ps.setup(canvas);
      var group = new ps.Group();
      var currentIdx = 0;

      function render(idx) {
        currentIdx = idx || 0;
        var w = canvas.clientWidth || 300, h = canvas.clientHeight || 176;
        ps.view.viewSize = new ps.Size(w, h);
        group.removeChildren();
        // dark blueprint grid
        group.addChild(rrect(ps, 0, 0, w, h, 0, "#0b1530", null, 0));
        for (var gx = 24; gx < w; gx += 24) {
          var vl = new ps.Path.Line(new ps.Point(gx, 0), new ps.Point(gx, h));
          vl.strokeColor = new ps.Color("rgba(143,182,255,0.06)"); group.addChild(vl);
        }
        for (var gy = 24; gy < h; gy += 24) {
          var hl = new ps.Path.Line(new ps.Point(0, gy), new ps.Point(w, gy));
          hl.strokeColor = new ps.Color("rgba(143,182,255,0.06)"); group.addChild(hl);
        }
        var pin = (pins && pins[currentIdx]) || { n: "", d: "" };
        if (lessonNum === 1) drawL01(ps, group, w, h, pin);
        else if (lessonNum === 2) drawL02(ps, group, w, h, pin);
        else if (lessonNum === 3) drawL03(ps, group, w, h, pin);
        else if (lessonNum === 4) drawL04(ps, group, w, h, pin);
        else if (lessonNum === 5) drawL05(ps, group, w, h, pin);
        else if (lessonNum === 6) drawL06(ps, group, w, h, pin);
        else drawL07(ps, group, w, h, pin);
        ps.view.update();
      }

      render(0);
      global.addEventListener("resize", function () { render(currentIdx); });
      return { render: render };
    }
  };
})(window);
