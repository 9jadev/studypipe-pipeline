/* ==========================================================
   StudyPipe · Welcome Hub Explorer v2 — Qualitative Analysis
   Four rich interactive 2D chemistry graphics drawn with Paper.js (window.paper).
   Scenes: flame | cations | anions | gases
   DOM: #combo-curve > #combo-canvas + #combo-marker; #combo-slider; #combo-read; detail fields.
   Defines window.WELCOME_COMBOS for welcome.js.
   ========================================================== */
(function () {
  "use strict";
  var canvas = document.getElementById("combo-canvas");
  var wrap = document.getElementById("combo-curve");
  var slider = document.getElementById("combo-slider");
  var read = document.getElementById("combo-read");
  var marker = document.getElementById("combo-marker");
  var label = document.getElementById("combo-slide-label");
  var fallback = document.getElementById("combo-fallback");
  if (!canvas || !wrap) return;

  var F = document.getElementById("combo-title"), E = document.getElementById("combo-example"),
      Q = document.getElementById("combo-eq"), I = document.getElementById("combo-ind"),
      W = document.getElementById("combo-why"), J = document.getElementById("combo-jump");

  var DATA = {
    flame: {
      label: "Metal", jump: "lessons/lesson-01/index.html",
      title: "Flame & dry heat",
      example: "A clean nichrome wire in a non-luminous flame.",
      eq: "Na golden-yellow · K lilac · Ca brick-red · Cu blue-green · Ba apple-green.",
      ind: "A dirty wire can carry sodium and turn every flame yellow.",
      why: "A flame colour is a clue to the metal, never a confirmation on its own.",
      items: [
        { n: "Na", c: "#f5c400", glow: "#ffe666", t: "golden-yellow", d: "persistent; masks weaker colours" },
        { n: "K",  c: "#b784e8", glow: "#dfbeff", t: "lilac",         d: "crimson through cobalt glass" },
        { n: "Ca", c: "#e65528", glow: "#ff8c66", t: "brick-red",     d: "light green through cobalt glass" },
        { n: "Cu", c: "#29b87a", glow: "#6ff0b8", t: "blue-green",    d: "a green tinge in the flame" },
        { n: "Ba", c: "#99d433", glow: "#ccff70", t: "apple-green",   d: "yellowish-green" }
      ]
    },
    cations: {
      label: "Cation", jump: "lessons/lesson-02/index.html",
      title: "Cation matrix",
      example: "Tap a cation to read NaOH and NH₃ in drops and excess.",
      eq: "Cu²⁺: blue ppt; excess NH₃ → deep blue.",
      ind: "Fe²⁺: dirty-green ppt, turning brown on standing.",
      why: "The excess column and the confirmatory test are where the marks are.",
      items: [
        { n: "Ca²⁺", liq: "#dbeeff", ppt: "#f7fafc", tag: "insol.", t: "white ppt, insoluble in excess NaOH", d: "no ppt with NH₃; brick-red flame" },
        { n: "Cu²⁺", liq: "#2e78d2", ppt: "#4fa3f7", tag: "deep blue", t: "blue ppt, insoluble in excess NaOH", d: "NH₃ excess → deep blue" },
        { n: "Fe²⁺", liq: "#87b074", ppt: "#4f7344", tag: "turns brown", t: "dirty-green ppt, brown on standing", d: "Turnbull's blue with K₃[Fe(CN)₆]" },
        { n: "Fe³⁺", liq: "#d6a44e", ppt: "#9c471b", tag: "blood-red", t: "reddish-brown ppt", d: "blood-red with KSCN" },
        { n: "NH₄⁺", liq: "#dbeeff", ppt: null,      tag: "NH₃ gas", t: "no ppt; NH₃ on warming", d: "moist red litmus → blue" },
        { n: "Zn²⁺", liq: "#dbeeff", ppt: "#f7fafc", tag: "sol. both", t: "white ppt, soluble in excess NaOH", d: "also soluble in excess NH₃" },
        { n: "Al³⁺", liq: "#dbeeff", ppt: "#f7fafc", tag: "NaOH only", t: "white ppt, soluble in excess NaOH", d: "insoluble in excess NH₃" },
        { n: "Pb²⁺", liq: "#dbeeff", ppt: "#f7d438", tag: "yellow PbI₂", t: "white ppt, soluble in excess NaOH", d: "yellow PbI₂ with KI" }
      ]
    },
    anions: {
      label: "Step", jump: "lessons/lesson-05/index.html",
      title: "Anion decision tree",
      example: "Follow the questions in order; every acid step removes an impostor.",
      eq: "Acid + carbonate → CO₂; BaCl₂ + acid → SO₄²⁻; AgNO₃ + NH₃ → Cl⁻.",
      ind: "A white precipitate with BaCl₂ is not sulphate until it survives HCl.",
      why: "The order of the questions prevents false positives.",
      items: [
        { n: "1", reagent: "dil. HCl",       c: "#5ba4f5", t: "Effervescence / gas?", d: "CO₂ (carbonate), SO₂ (sulphite), H₂S (sulphide)" },
        { n: "2", reagent: "BaCl₂ + HCl",    c: "#9ad13a", t: "White ppt survives acid?", d: "yes → acidify; if it survives HCl, SO₄²⁻" },
        { n: "3", reagent: "AgNO₃ + NH₃",    c: "#f3b23a", t: "Halide ppt colour?", d: "white/cream/yellow and NH₃ solubility → Cl⁻/Br⁻/I⁻" },
        { n: "4", reagent: "FeSO₄ + H₂SO₄",  c: "#c87846", t: "Brown ring at interface?", d: "yes → NO₃⁻; do not shake the tube" }
      ]
    },
    gases: {
      label: "Gas", jump: "lessons/lesson-04/index.html",
      title: "Gas test cards",
      example: "Every gas needs four observations, not one.",
      eq: "Effervescence · colour and odour · moist litmus · confirmatory test.",
      ind: "A dry gas cannot change litmus: it cannot form H⁺ or OH⁻ ions.",
      why: "The confirmatory test separates gases that share a smell or a limewater result.",
      items: [
        { n: "H₂",  lit: "#93a0bd", dir: "↑", t: "colourless, odourless; pop with a lighted splint", d: "upward delivery" },
        { n: "O₂",  lit: "#93a0bd", dir: "↑", t: "colourless, odourless; relights a glowing splint", d: "upward delivery" },
        { n: "CO₂", lit: "#e2557f", dir: "↓", t: "colourless, odourless; limewater milky", d: "downward delivery" },
        { n: "NH₃", lit: "#4f8fd8", dir: "↑", t: "pungent; moist red litmus blue; white fumes with HCl", d: "quicklime; upward delivery" },
        { n: "SO₂", lit: "#e2557f", dir: "↓", t: "burning matches; dichromate orange → green", d: "downward delivery" },
        { n: "H₂S", lit: "#e2557f", dir: "↓", t: "rotten egg; lead ethanoate paper black", d: "fused CaCl₂" },
        { n: "Cl₂", lit: "#f3b23a", dir: "↓", t: "greenish-yellow; starch-iodide blue-black", d: "downward delivery" },
        { n: "HCl", lit: "#e2557f", dir: "↓", t: "sharp; white fumes with NH₃; AgNO₃ white ppt", d: "downward delivery" },
        { n: "NO₂", lit: "#e2557f", dir: "↓", t: "reddish-brown; turns FeSO₄ dark brown", d: "downward delivery" },
        { n: "H₂O", lit: "#5ad1c0", dir: "•", t: "colourless droplets; anhydrous CuSO₄ blue", d: "condenses on the cool wall" }
      ]
    }
  };

  function setText(k, item) {
    if (F) F.textContent = DATA[k].title;
    if (E) E.textContent = item ? (item.n + " · " + item.t) : DATA[k].example;
    if (Q) Q.textContent = DATA[k].eq;
    if (I) I.textContent = item ? item.d : DATA[k].ind;
    if (W) W.textContent = DATA[k].why;
    if (J) J.setAttribute("href", DATA[k].jump);
    if (label) label.textContent = DATA[k].label;
    if (read) read.textContent = item ? item.n : "—";
  }

  var paper = window.paper;
  var scope = null, group = null;
  function setup() {
    if (!paper || !canvas) { if (fallback) fallback.hidden = false; return false; }
    paper.setup(canvas);
    scope = paper.project;
    return true;
  }
  function clear() { if (group) { group.removeChildren(); } else if (scope) { group = new paper.Group(); } }

  function rrect(x, y, w, h, rad, fill, stroke, sw) {
    var p = new paper.Path.Rectangle(new paper.Rectangle(x, y, w, h), new paper.Size(rad, rad));
    if (fill) p.fillColor = new paper.Color(fill);
    if (stroke) { p.strokeColor = new paper.Color(stroke); p.strokeWidth = sw || 1; }
    return p;
  }

  function draw(k, idx) {
    if (!scope) return;
    clear();
    var w = canvas.clientWidth || 300, h = canvas.clientHeight || 220;
    var d = DATA[k];
    if (marker) marker.style.display = "none";

    if (k === "flame") {
      var active = d.items[idx] || d.items[0];
      // Bunsen burner + live-tinted layered flame (top 60%)
      var bx = w * 0.5, by = h * 0.62;
      // subtle radial halo behind flame
      var halo = new paper.Path.Circle(new paper.Point(bx, by - 40), 38);
      halo.fillColor = new paper.Color(active.c); halo.opacity = 0.16;
      group.addChild(halo);
      // burner base & chimney
      group.addChild(rrect(bx - 22, by + 2, 44, 7, 3, "#3c4b68", "rgba(255,255,255,0.2)", 1));
      group.addChild(rrect(bx - 7, by - 20, 14, 22, 2, "#6a7c9c", "rgba(255,255,255,0.25)", 1));
      group.addChild(rrect(bx - 9, by - 7, 18, 6, 1, "#b68d38", null, 0));
      // outer tinted flame teardrop
      var outer = new paper.Path();
      outer.moveTo(new paper.Point(bx - 7, by - 20));
      outer.quadraticCurveTo(new paper.Point(bx - 19, by - 44), new paper.Point(bx, by - 74));
      outer.quadraticCurveTo(new paper.Point(bx + 19, by - 44), new paper.Point(bx + 7, by - 20));
      outer.closePath();
      outer.fillColor = new paper.Color(active.c); outer.opacity = 0.88;
      group.addChild(outer);
      // inner hot blue core
      var inner = new paper.Path();
      inner.moveTo(new paper.Point(bx - 4, by - 20));
      inner.quadraticCurveTo(new paper.Point(bx - 8, by - 36), new paper.Point(bx, by - 52));
      inner.quadraticCurveTo(new paper.Point(bx + 8, by - 36), new paper.Point(bx + 4, by - 20));
      inner.closePath();
      inner.fillColor = new paper.Color("#7bc5ff"); inner.opacity = 0.85;
      group.addChild(inner);
      // nichrome wire dipping into flame tip
      var wire = new paper.Path.Line(new paper.Point(bx + 54, by - 26), new paper.Point(bx + 8, by - 48));
      wire.strokeColor = new paper.Color("#cfd8ea"); wire.strokeWidth = 2;
      var loop = new paper.Path.Circle(new paper.Point(bx + 5, by - 50), 4);
      loop.strokeColor = new paper.Color(active.glow); loop.strokeWidth = 2;
      group.addChildren([wire, loop]);
      // flame colour caption
      var cap = new paper.PointText(new paper.Point(bx, 16));
      cap.justification = "center"; cap.fontSize = 11.5; cap.fontWeight = "bold";
      cap.fillColor = new paper.Color(active.glow);
      cap.content = active.n + " · " + active.t.toUpperCase();
      group.addChild(cap);

      // 5 metal swatches along bottom
      var swW = Math.min(46, (w - 36) / 5 - 4);
      var gap = (w - 24 - swW * 5) / 4;
      for (var i = 0; i < 5; i++) {
        var it = d.items[i], sx = 12 + i * (swW + gap), sy = h - 46;
        var isOn = i === idx;
        var card = rrect(sx, sy, swW, 36, 7, isOn ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.04)", isOn ? it.c : "rgba(200,215,255,0.18)", isOn ? 2 : 1);
        var dot = new paper.Path.Circle(new paper.Point(sx + swW / 2, sy + 12), isOn ? 6.5 : 5);
        dot.fillColor = new paper.Color(it.c); dot.opacity = isOn ? 1 : 0.65;
        var t = new paper.PointText(new paper.Point(sx + swW / 2, sy + 30));
        t.justification = "center"; t.fontSize = 11; t.fontWeight = "bold";
        t.fillColor = new paper.Color(isOn ? "#ffffff" : "#cfd8ea"); t.content = it.n;
        group.addChildren([card, dot, t]);
      }
    } else if (k === "cations") {
      var cols = 4, rows = 2, pad = 10, cw = (w - pad * 2) / cols, ch = (h - pad * 2) / rows;
      d.items.forEach(function (it, i) {
        var x = pad + (i % cols) * cw + 3, y = pad + Math.floor(i / cols) * ch + 3;
        var bw = cw - 6, bh = ch - 6, isOn = i === idx;
        var card = rrect(x, y, bw, bh, 8, isOn ? "rgba(200,40,30,0.22)" : "rgba(255,255,255,0.04)", isOn ? "#e2557f" : "rgba(200,215,255,0.16)", isOn ? 2 : 1);
        // mini test tube icon on left/top
        var tx = x + bw / 2, ty = y + 10, tw = 12, th = Math.max(24, bh * 0.42);
        var tube = rrect(tx - tw / 2, ty, tw, th, 6, "rgba(255,255,255,0.08)", "rgba(220,235,255,0.45)", 1.2);
        var liq = rrect(tx - tw / 2 + 1.5, ty + th * 0.42, tw - 3, th * 0.54, 4, it.liq, null, 0);
        liq.opacity = 0.82;
        group.addChildren([card, tube, liq]);
        if (it.ppt) {
          var ppt = rrect(tx - tw / 2 + 2, ty + th * 0.7, tw - 4, th * 0.25, 3, it.ppt, null, 0);
          group.addChild(ppt);
        }
        var txt = new paper.PointText(new paper.Point(tx, y + bh - 10));
        txt.justification = "center"; txt.fontSize = 11.5; txt.fontWeight = "bold";
        txt.fillColor = new paper.Color(isOn ? "#ffffff" : "#cfd8ea"); txt.content = it.n;
        group.addChild(txt);
      });
    } else if (k === "anions") {
      var stepH = (h - 24) / 4;
      d.items.forEach(function (it, i) {
        var x = 14, y = 10 + i * stepH, bw = w - 28, bh = stepH - 9, isOn = i === idx;
        var card = rrect(x, y, bw, bh, 8, isOn ? "rgba(200,40,30,0.24)" : "rgba(255,255,255,0.04)", isOn ? it.c : "rgba(200,215,255,0.16)", isOn ? 2 : 1);
        var numC = new paper.Path.Circle(new paper.Point(x + 17, y + bh / 2), 10);
        numC.fillColor = new paper.Color(isOn ? it.c : "rgba(255,255,255,0.12)");
        var numT = new paper.PointText(new paper.Point(x + 17, y + bh / 2 + 4));
        numT.justification = "center"; numT.fontSize = 11; numT.fontWeight = "bold";
        numT.fillColor = new paper.Color(isOn ? "#0b1530" : "#f2f5fb"); numT.content = it.n;
        var rPill = rrect(x + 34, y + bh / 2 - 9, 78, 18, 5, "rgba(0,0,0,0.35)", it.c, 1);
        var rTxt = new paper.PointText(new paper.Point(x + 73, y + bh / 2 + 3.5));
        rTxt.justification = "center"; rTxt.fontSize = 9.5; rTxt.fontWeight = "bold";
        rTxt.fillColor = new paper.Color(it.c); rTxt.content = it.reagent;
        var qTxt = new paper.PointText(new paper.Point(x + 120, y + bh / 2 + 4));
        qTxt.fontSize = 10.5; qTxt.fontWeight = isOn ? "bold" : "normal";
        qTxt.fillColor = new paper.Color(isOn ? "#ffffff" : "#cfd8ea"); qTxt.content = it.t;
        group.addChildren([card, numC, numT, rPill, rTxt, qTxt]);
        if (i < 3) {
          var arr = new paper.Path.Line(new paper.Point(x + 17, y + bh), new paper.Point(x + 17, y + stepH));
          arr.strokeColor = new paper.Color("rgba(200,215,255,0.35)"); arr.strokeWidth = 1.5;
          group.addChild(arr);
        }
      });
    } else {
      var cols2 = 5, rows2 = 2, pad2 = 10, cw2 = (w - pad2 * 2) / cols2, ch2 = (h - pad2 * 2 - 18) / rows2;
      d.items.forEach(function (it, i) {
        var x = pad2 + (i % cols2) * cw2 + 3, y = pad2 + Math.floor(i / cols2) * ch2 + 3;
        var bw = cw2 - 6, bh = ch2 - 6, isOn = i === idx;
        var card = rrect(x, y, bw, bh, 8, isOn ? "rgba(200,40,30,0.24)" : "rgba(255,255,255,0.04)", isOn ? "#e2557f" : "rgba(200,215,255,0.16)", isOn ? 2 : 1);
        // litmus indicator dot + delivery arrow
        var dot = new paper.Path.Circle(new paper.Point(x + 11, y + 12), 4);
        dot.fillColor = new paper.Color(it.lit);
        var dir = new paper.PointText(new paper.Point(x + bw - 9, y + 15));
        dir.justification = "right"; dir.fontSize = 10; dir.fontWeight = "bold";
        dir.fillColor = new paper.Color("#93a0bd"); dir.content = it.dir;
        var txt = new paper.PointText(new paper.Point(x + bw / 2, y + bh * 0.68));
        txt.justification = "center"; txt.fontSize = 12; txt.fontWeight = "bold";
        txt.fillColor = new paper.Color(isOn ? "#ffffff" : "#cfd8ea"); txt.content = it.n;
        group.addChildren([card, dot, dir, txt]);
      });
      var leg = new paper.PointText(new paper.Point(w / 2, h - 8));
      leg.justification = "center"; leg.fontSize = 9.5; leg.fillColor = new paper.Color("#93a0bd");
      leg.content = "dot = moist litmus effect   ·   ↑ / ↓ = delivery method";
      group.addChild(leg);
    }
    paper.view.update();
  }

  var current = "flame";
  function scene(k, value) {
    current = k;
    var d = DATA[k];
    var max = d.items.length - 1;
    var idx = Math.max(0, Math.min(max, Math.round((value / 100) * max)));
    setText(k, d.items[idx]);
    draw(k, idx);
    if (slider) { slider.max = 100; slider.value = (idx / max) * 100; }
  }

  window.WELCOME_COMBOS = {};
  Object.keys(DATA).forEach(function (k) {
    window.WELCOME_COMBOS[k] = { title: DATA[k].title, example: DATA[k].example, jump: DATA[k].jump, eq: DATA[k].eq, ind: DATA[k].ind, why: DATA[k].why };
  });

  document.querySelectorAll(".combo-tab[data-combo]").forEach(function (t) {
    t.addEventListener("click", function () { scene(t.getAttribute("data-combo"), 0); });
  });
  if (slider) slider.addEventListener("input", function () { scene(current, +slider.value); });
  window.addEventListener("resize", function () {
    if (scope) {
      paper.view.viewSize = new paper.Size(canvas.clientWidth || 300, canvas.clientHeight || 220);
      draw(current, Math.round((+slider.value / 100) * (DATA[current].items.length - 1)));
    }
  });

  if (setup()) scene("flame", 0); else if (fallback) fallback.hidden = false;
  window.WelcomeExplorer = { select: scene };
})();
