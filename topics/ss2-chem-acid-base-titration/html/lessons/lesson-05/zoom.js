/* Lesson 05 · 3D Concept Zoom ("scale-up") + optional 2D TitrationCurves2D ("purity")
   Shows a 25.0 cm³ aliquot lifted from the volumetric flask with the same particles per cm³,
   a ×10 (or ×20) scale-up arrow, and a purity bar comparing NaOH against inert matter.
   Emits l5:zoom { mode, sample }. */
(function () {
  "use strict";
  var root = document.getElementById("zoom-stage");
  var canvas = document.getElementById("zoom-canvas");
  if (!root || !canvas) return;

  var $ = function (s) { return document.querySelector(s); };
  var emit = function (n, d) { document.dispatchEvent(new CustomEvent(n, { detail: d || {} })); };

  var PRESETS = {
    pellets: { mass_g: 2.00, flask_cm3: 250, aliquot_cm3: 25.0, C_acid: 0.200, purity: 0.900 },
    mixture: { mass_g: 5.00, flask_cm3: 500, aliquot_cm3: 25.0, C_acid: 0.100, purity: 0.320 }
  };

  var readoutEl = $("#zoom-readout");
  var hintEl = $("#zoom-hint");
  var sampleBtns = Array.prototype.slice.call(document.querySelectorAll("#zoom-samples [data-zs]"));
  var liftBtn = $("#zoom-lift");
  var resetBtn = $("#zoom-reset");
  var curSample = "pellets";

  var kit = null, stage = null;
  var narrow = window.innerWidth < 560;

  if (typeof THREE !== "undefined" && window.TitrationZoom && window.SceneKit) {
    kit = TitrationZoom.create({
      mode: "scale-up",
      labels: !narrow,
      quality: narrow ? "low" : "auto"
    });
    stage = SceneKit.createStage({
      root: root,
      canvas: canvas,
      fov: 34,
      onFrame: function (dt, t) { if (kit.update) kit.update(dt, t); }
    });
    if (stage) {
      stage.rig.add(kit);
      if (stage.refit) stage.refit();
      stage.start();
    }
    if (kit.on) {
      kit.on("state", function () { paintReadout(); });
      kit.on("done", function () { paintReadout(); });
    }
  } else {
    root.classList.add("no-webgl");
    if (hintEl) hintEl.textContent = "3D zoom unavailable on this device. Use the purity bar below.";
  }

  // Optional 2D TitrationCurves2D "purity" panel (guarded)
  var purityCanvas = document.getElementById("zoom-purity-canvas");
  var puritySlider = document.getElementById("purity-slider");
  var purityReadout = document.getElementById("zoom-purity-readout");
  var curve2d = null;
  if (purityCanvas && window.TitrationCurves2D && typeof window.paper !== "undefined") {
    try {
      curve2d = TitrationCurves2D.create({ canvas: purityCanvas, scene: "purity", height: 214, surface: "paper" });
      if (curve2d) {
        curve2d.setState({ u: 0.90 });
        paintPurity2D();
        window.addEventListener("resize", function () { if (curve2d && curve2d.resize) curve2d.resize(); });
      }
    } catch (e) { curve2d = null; }
  }
  function paintPurity2D() {
    if (!curve2d || !purityReadout) return;
    var r = curve2d.reading();
    if (r && r.rows) {
      purityReadout.innerHTML = r.rows.map(function (row) {
        return "<div><span>" + row[0] + "</span><b>" + row[1] + "</b></div>";
      }).join("");
    }
  }
  if (puritySlider && curve2d) {
    puritySlider.addEventListener("input", function () {
      var u = (+puritySlider.value || 0) / 100;
      curve2d.setState({ u: u });
      paintPurity2D();
      emit("l5:zoom", { mode: "purity-bar", purity: Math.round(u * 100) });
    });
  }

  function paintReadout() {
    if (!readoutEl || !kit) return;
    var r = kit.reading();
    var rows = (r && r.rows) || [];
    readoutEl.innerHTML = rows.map(function (row, idx) {
      return '<div class="' + (idx === 3 ? "is-ok" : "") + '"><span>' + row[0] + "</span><b>" + row[1] + "</b></div>";
    }).join("");
  }

  function setSample(key) {
    if (!PRESETS[key]) return;
    curSample = key;
    sampleBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-zs") === key));
    });
    if (kit) {
      kit.setState(PRESETS[key]);
      paintReadout();
    }
    if (curve2d) {
      var p = PRESETS[key].purity;
      curve2d.setState({ u: p, sample: PRESETS[key].mass_g });
      if (puritySlider) puritySlider.value = String(Math.round(p * 100));
      paintPurity2D();
    }
    if (hintEl) {
      hintEl.textContent = key === "pellets"
        ? "Pellets: 25.0 cm³ lifted from 250 cm³ (×10). Concentration is identical; 90.0 % of 2.00 g is NaOH."
        : "Mixture: 25.0 cm³ lifted from 500 cm³ (×20). Only 32.0 % (1.60 g) is NaOH; the rest (3.40 g) is NaCl.";
    }
    emit("l5:zoom", { mode: "scale-up", sample: key });
  }

  sampleBtns.forEach(function (b) {
    b.addEventListener("click", function () { setSample(b.getAttribute("data-zs")); });
  });
  if (liftBtn) {
    liftBtn.addEventListener("click", function () {
      if (kit) { kit.action("lift"); paintReadout(); }
      emit("l5:zoom", { mode: "lift", sample: curSample });
    });
  }
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      setSample("pellets");
      if (kit) { kit.action("reset"); paintReadout(); }
    });
  }

  paintReadout();

  window.StudyScenes = window.StudyScenes || {};
  window.StudyScenes.zoom = {
    rect: function (part) {
      if (!stage || !kit || !kit.parts) return root.getBoundingClientRect();
      var obj = part && kit.parts[part];
      return obj ? stage.rectOf(obj) : root.getBoundingClientRect();
    },
    highlight: function (part) { if (kit && kit.highlight) kit.highlight(part || null); },
    setMode: function (m) {
      if (m === "pellets" || m === "mixture") setSample(m);
      else if (m === "lift" && kit) { kit.action("lift"); paintReadout(); }
    },
    action: function (name) {
      if (kit && kit.action) { kit.action(name); paintReadout(); }
    },
    reset: function () { setSample("pellets"); }
  };
})();
