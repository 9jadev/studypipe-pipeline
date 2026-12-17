/* Lesson 05 · 3D Analysis Bench (window.StudyScenes.bench)
   Wraps TitrationBench in mode "analysis" for:
   - pellets (2.00 g in 250 cm³ -> 22.50 cm³ -> 0.180 mol dm⁻³ -> 1.80 g -> 90.0 %)
   - mixture (5.00 g NaOH+NaCl in 500 cm³ -> 20.00 cm³ -> 0.0800 mol dm⁻³ -> 1.60 g NaOH 32.0 %, 3.40 g NaCl)
   - vinegar (10.0 -> 100 cm³, PP only -> 20.00 cm³ -> 0.0800 diluted -> 0.800 mol dm⁻³ original, 48.0 g dm⁻³)
   Emits l5:bench (detail = kit.reading()), l5:bench-done (after all 3 presets calculated), l5:bench-reset. */
(function () {
  "use strict";
  var root = document.getElementById("bench-stage");
  var canvas = document.getElementById("bench-canvas");
  if (!root || !canvas) return;

  var $ = function (s) { return document.querySelector(s); };
  var emit = function (n, d) { document.dispatchEvent(new CustomEvent(n, { detail: d || {} })); };

  var toastEl = $("#bench-toast"), toastT;
  function toast(m) {
    if (!toastEl) return;
    toastEl.textContent = m;
    toastEl.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove("show"); }, 3500);
  }

  // Guarded fallback when TitrationBench or WebGL is unavailable
  if (typeof THREE === "undefined" || !window.TitrationBench || !window.SceneKit) {
    root.classList.add("no-webgl");
    var h = $("#bench-hint");
    if (h) h.textContent = "3D bench unavailable on this device. Review the expected results table below.";
    window.StudyScenes = window.StudyScenes || {};
    window.StudyScenes.bench = {
      rect: function () { return null; },
      highlight: function () {},
      setMode: function () {},
      setSample: function () {},
      action: function () {},
      reset: function () {},
      demo: function () {}
    };
    return;
  }

  var narrow = window.innerWidth < 560;
  var state = { sample: "pellets", donePresets: {}, rows: {} };

  var kit = TitrationBench.create({
    mode: "analysis",
    sample: state.sample,
    labels: !narrow,
    quality: narrow ? "low" : "auto"
  });

  var stage = SceneKit.createStage({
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

  var readoutEl = $("#bench-readout");
  var hintEl = $("#bench-hint");
  var tbody = document.querySelector("#results-table tbody");
  var sampleBtns = Array.prototype.slice.call(document.querySelectorAll("#bench-samples [data-sample]"));
  var cards = ["m1", "m2", "m3", "m4"].map(function (id) { return document.getElementById(id); });

  var HINTS = {
    pellets: "Pellets (2.00 g in 250 cm³): Dissolve → Pipette 25.0 cm³ → Titrate → Show scale-up → Calculate.",
    mixture: "Mixture (5.00 g NaOH + NaCl in 500 cm³): Only NaOH reacts. Scale by 500 ÷ 25.0 = 20, then subtract from 5.00 g.",
    vinegar: "Vinegar (10.0 → 100 cm³, phenolphthalein): Ethanoic acid is weak (pH ≈ 8.7). Undo the ×10 dilution at the end."
  };

  var SAMPLE_NAMES = {
    pellets: "Pellets (2.00 g)",
    mixture: "NaOH + NaCl (5.00 g)",
    vinegar: "Vinegar (10→100 cm³)"
  };

  function cardState(done, now) {
    cards.forEach(function (c, i) {
      if (!c) return;
      c.classList.toggle("done", i < done);
      c.classList.toggle("now", i === now);
    });
  }

  function updateCards(r) {
    var st = (r && r.steps) || {};
    if (st.calculated) cardState(4, 3);
    else if (st.scaleShown) cardState(3, 3);
    else if (st.titrated) cardState(2, 2);
    else if (st.pipetted) cardState(1, 1);
    else if (st.dissolved) cardState(1, 1);
    else cardState(0, 0);
  }

  function paintReadout() {
    if (!readoutEl) return;
    var r = kit.reading();
    var st = r.steps || {};
    var fa = (r.fmt && r.fmt.analysis) || {};
    var titre = st.titrated ? (fa.titre || "–") : "–";
    var conc = st.titrated ? (fa.C_aliquot || "–") : "–";
    var scale = st.scaleShown || st.calculated
      ? (state.sample === "vinegar" ? "×" + (r.analysis && r.analysis.dilution ? r.analysis.dilution.toFixed(0) : "10") : "×" + (fa.scaleMoles || "10"))
      : "–";
    var res = "–";
    if (st.calculated) {
      if (state.sample === "vinegar") res = (fa.C_original || "0.800") + " M";
      else res = (fa.pct || "–") + " %";
    }
    readoutEl.innerHTML =
      "<div><span>Titre / cm³</span><b>" + titre + "</b></div>" +
      "<div><span>C (aliquot)</span><b>" + conc + "</b></div>" +
      "<div><span>Scale</span><b>" + scale + "</b></div>" +
      '<div class="' + (st.calculated ? "is-ok" : "") + '"><span>Result</span><b>' + res + "</b></div>";
    updateCards(r);
  }

  function paintTable() {
    if (!tbody) return;
    var order = ["pellets", "mixture", "vinegar"];
    var html = [];
    order.forEach(function (key) {
      var r = state.rows[key];
      if (!r) return;
      var a = r.analysis || {};
      var fa = (r.fmt && r.fmt.analysis) || {};
      var scaleStr = key === "vinegar" ? "10 (dil.)" : (fa.scaleMoles || "10");
      var foundStr = key === "vinegar" ? (fa.rho || "48.0") + " g dm⁻³" : (fa.massFound || "–") + " g";
      var weighedStr = key === "vinegar" ? "10.0→100 cm³" : (fa.massWeighed || "–") + " g";
      var resStr = key === "vinegar"
        ? "<b>" + (fa.C_original || "0.800") + " mol dm⁻³</b>"
        : "<b>" + (fa.pct || "–") + " %</b>" + (key === "mixture" && fa.otherMass ? "<br><small>" + fa.otherMass + " g NaCl</small>" : "");
      html.push(
        "<tr>" +
        "<td>" + SAMPLE_NAMES[key] + "</td>" +
        "<td>" + (fa.titre || "–") + "</td>" +
        "<td>" + (fa.C_aliquot || "–") + "</td>" +
        "<td>" + scaleStr + "</td>" +
        "<td>" + foundStr + "</td>" +
        "<td>" + weighedStr + "</td>" +
        "<td>" + resStr + "</td>" +
        "</tr>"
      );
    });
    if (!html.length) {
      tbody.innerHTML = '<tr class="tb-empty"><td colspan="7">Run Dissolve → Pipette → Titrate → Show scale-up → Calculate for each sample to fill the table.</td></tr>';
    } else {
      tbody.innerHTML = html.join("");
    }
  }

  function setSample(key) {
    if (!SAMPLE_NAMES[key]) return;
    state.sample = key;
    sampleBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-sample") === key));
    });
    kit.action("reset");
    kit.setState({ sample: key });
    if (hintEl) hintEl.textContent = HINTS[key];
    paintReadout();
    emit("l5:bench", kit.reading());
  }

  function runAction(name) {
    if (name === "reset") {
      kit.action("reset");
      kit.setState({ sample: state.sample });
      paintReadout();
      emit("l5:bench-reset", { sample: state.sample });
      return;
    }
    kit.action(name);
    var r = kit.reading();
    paintReadout();
    if (name === "dissolve") toast("Sample dissolved and made up to the mark in the volumetric flask.");
    else if (name === "pipette") toast("25.0 cm³ aliquot transferred into the conical flask.");
    else if (name === "titrate") toast("End-point reached at " + r.fmt.analysis.titre + " cm³.");
    else if (name === "showScaleUp") toast("Scale bar shown: concentration is the same in the aliquot and the whole flask.");
    else if (name === "calculate") {
      state.rows[state.sample] = r;
      state.donePresets[state.sample] = true;
      paintTable();
      if (state.sample === "pellets") toast("Pellets: 1.80 g NaOH found of 2.00 g weighed → 90.0 % pure.");
      else if (state.sample === "mixture") toast("Mixture: 1.60 g NaOH (32.0 %) and 3.40 g NaCl by difference.");
      else toast("Vinegar: diluted 0.0800 mol dm⁻³ × 10 = 0.800 mol dm⁻³ (48.0 g dm⁻³).");
      if (Object.keys(state.donePresets).length >= 3) {
        emit("l5:bench-done", r);
      }
    }
    emit("l5:bench", r);
  }

  sampleBtns.forEach(function (b) {
    b.addEventListener("click", function () { setSample(b.getAttribute("data-sample")); });
  });
  var actMap = {
    "bench-dissolve": "dissolve",
    "bench-pipette": "pipette",
    "bench-titrate": "titrate",
    "bench-scale": "showScaleUp",
    "bench-calc": "calculate",
    "bench-reset": "reset"
  };
  Object.keys(actMap).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("click", function () { runAction(actMap[id]); });
  });

  paintReadout();
  paintTable();

  window.StudyScenes = window.StudyScenes || {};
  window.StudyScenes.bench = {
    rect: function (part) {
      if (!stage || !kit.parts) return root.getBoundingClientRect();
      var obj = part && kit.parts[part];
      return obj ? stage.rectOf(obj) : root.getBoundingClientRect();
    },
    highlight: function (part) { if (kit.highlight) kit.highlight(part || null); },
    setMode: setSample,
    setSample: setSample,
    action: runAction,
    reset: function () { runAction("reset"); },
    demo: function () {
      runAction("dissolve");
      runAction("pipette");
      runAction("titrate");
      runAction("showScaleUp");
      runAction("calculate");
    }
  };
})();
