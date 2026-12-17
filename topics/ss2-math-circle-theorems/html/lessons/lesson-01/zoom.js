/* ==========================================================
   Lesson 01 · 2D Paper.js Proof & Congruence Zoom (zoom.js)
   Wraps window.CircleTheorems2D in mode "chord-proof".
   Exposes window.StudyScenes.zoom (rect, highlight, controls).
   Emits CustomEvent: l1:zoom ({ mode, step }).
   ========================================================== */
(function () {
  "use strict";

  var canvas = document.getElementById("zoom-canvas");
  if (!canvas) return;

  var emit = function (name, detail) {
    document.dispatchEvent(new CustomEvent(name, { detail: detail || {} }));
  };

  var countersEl = document.getElementById("zoom-counters");
  var captionEl = document.getElementById("zoom-caption");
  var tabWrap = document.getElementById("zoom-tabs");
  var stepInput = document.getElementById("zoom-step");
  var stepLabel = document.getElementById("zoom-step-val");
  var btnNext = document.getElementById("zoom-next");
  var btnReset = document.getElementById("zoom-reset");

  var curSub = "rhs";
  var curStep = 1;

  var COLORS = ["var(--amber)", "var(--teal)", "var(--sky)", "var(--violet)", "var(--lime)"];

  function paintUI(d) {
    if (!d) return;
    if (countersEl && d.counters) {
      var html = "";
      var keys = Object.keys(d.counters);
      for (var i = 0; i < keys.length; i++) {
        html += '<span class="counter"><i style="--c:' + COLORS[i % COLORS.length] + '"></i>' + keys[i] + ': <b>' + d.counters[keys[i]] + '</b></span>';
      }
      countersEl.innerHTML = html;
    }
    if (captionEl && d.caption) captionEl.textContent = d.caption;
    var maxS = curSub === "buried-peg" ? 3 : 4;
    if (stepInput) {
      stepInput.max = String(maxS);
      stepInput.value = String(curStep);
    }
    if (stepLabel) stepLabel.textContent = "Step " + curStep + " / " + maxS;
    if (tabWrap) {
      tabWrap.querySelectorAll("button[data-ztab]").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-ztab") === curSub));
      });
    }
  }

  var kit = null;
  if (window.CircleTheorems2D && window.paper) {
    try {
      kit = window.CircleTheorems2D.create({
        canvas: canvas,
        mode: "chord-proof",
        preset: "oke-ado",
        r_m: 10,
        onChange: function (d) { paintUI(d); }
      });
      var stage = document.getElementById("zoom-stage");
      if (stage) {
        var fb = stage.querySelector(".stage-fallback");
        if (fb) fb.style.display = "none";
      }
    } catch (err) {
      kit = null;
    }
  }

  function getReading() {
    if (kit) return kit.reading();
    return {
      subMode: curSub,
      step: curStep,
      counters: { "OA (= OB)": "10.0 m", "∠OMA": "90°", "AM": "8.0 m", "MB": "8.0 m", "OM (d)": "6.0 m" },
      caption: "Step 1: OM ⊥ AB gives right angles ∠OMA = ∠OMB = 90°."
    };
  }

  function setSubMode(sub) {
    curSub = sub === "buried-peg" ? "buried-peg" : "rhs";
    curStep = 1;
    if (kit) kit.setState({ subMode: curSub, step: 1 });
    paintUI(getReading());
    emit("l1:zoom", { mode: curSub, step: curStep });
  }

  function setStep(s) {
    var maxS = curSub === "buried-peg" ? 3 : 4;
    curStep = Math.max(1, Math.min(maxS, +s || 1));
    if (kit) kit.setState({ subMode: curSub, step: curStep });
    paintUI(getReading());
    emit("l1:zoom", { mode: curSub, step: curStep });
  }

  function nextStep() {
    var maxS = curSub === "buried-peg" ? 3 : 4;
    setStep(curStep >= maxS ? 1 : curStep + 1);
  }

  function reset() {
    curSub = "rhs";
    curStep = 1;
    if (kit) kit.action("reset");
    paintUI(getReading());
    emit("l1:zoom", { mode: curSub, step: curStep });
  }

  if (tabWrap) {
    tabWrap.querySelectorAll("button[data-ztab]").forEach(function (b) {
      b.addEventListener("click", function () { setSubMode(b.getAttribute("data-ztab")); });
    });
  }
  if (stepInput) {
    stepInput.addEventListener("input", function () { setStep(+stepInput.value); });
  }
  if (btnNext) btnNext.addEventListener("click", nextStep);
  if (btnReset) btnReset.addEventListener("click", reset);

  paintUI(getReading());

  window.StudyScenes = window.StudyScenes || {};
  window.StudyScenes.zoom = {
    rect: function (partId) { return kit ? kit.rect(partId) : canvas.getBoundingClientRect(); },
    highlight: function (partId) { if (kit) kit.highlight(partId); },
    setSubMode: setSubMode,
    setStep: setStep,
    nextStep: nextStep,
    reset: reset
  };
})();
