/* Lesson 02 · Interactive 2D Paper.js Proof Zoom (mode: "theorem1-proof").
   4-frame ray COD proof + Inside / Outside / Reflex / Same Segment / Semicircle cases.
   Exposes window.StudyScenes.zoom and emits l2:zoom. */
(function () {
  "use strict";
  var canvas = document.getElementById("zoom-canvas");
  var stageEl = document.getElementById("zoom-stage");
  if (!canvas || !stageEl) return;

  var emit = function (name, detail) {
    document.dispatchEvent(new CustomEvent(name, { detail: detail || {} }));
  };

  var countersEl = document.getElementById("zoom-counters");
  var captionEl = document.getElementById("zoom-caption");
  var stepBtns = Array.prototype.slice.call(stageEl.querySelectorAll("[data-zstep]"));
  var caseBtns = Array.prototype.slice.call(stageEl.querySelectorAll("[data-zcase]"));
  var resetBtn = document.getElementById("zoom-reset");

  var step = 1;
  var caseMode = "inside";
  var kit = null;

  var COLORS = [
    "var(--teal)", "var(--violet)", "var(--teal)",
    "var(--violet)", "var(--amber)", "var(--sky)"
  ];

  function paintUI(r) {
    stepBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", String(+b.getAttribute("data-zstep") === step));
    });
    caseBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-zcase") === caseMode));
    });
    if (!r) return;
    if (countersEl && r.counters) {
      var keys = Object.keys(r.counters);
      countersEl.innerHTML = keys.map(function (k, idx) {
        return '<div class="counter"><i style="--c:' + COLORS[idx % COLORS.length] + '"></i><span>' + k + '</span><b>' + r.counters[k] + '</b></div>';
      }).join("");
    }
    if (captionEl) {
      if (caseMode === "same-segment") {
        captionEl.textContent = "Corollary 1: Both ∠ACB (" + r.acb + "°) and ∠ADB (" + r.adb + "°) equal half of ∠AOB (" + r.central + "°), so ∠ACB = ∠ADB.";
      } else if (caseMode === "semicircle") {
        captionEl.textContent = "Corollary 2: Diameter AB gives central ∠AOB = 180°, locking ∠ACB = 180° ÷ 2 = 90° anywhere on the rim.";
      } else {
        captionEl.textContent = r.caption || "";
      }
    }
  }

  if (window.CircleTheorems2D && window.paper) {
    try {
      kit = window.CircleTheorems2D.create({
        canvas: canvas,
        mode: "theorem1-proof",
        preset: "inside",
        state: { step: 1, caseMode: "inside" },
        onChange: function (r) { paintUI(r); }
      });
    } catch (err) {
      kit = null;
    }
  }

  if (!kit) {
    var fb = stageEl.querySelector(".stage-fallback");
    if (fb) fb.style.display = "flex";
  }

  function setStep(s) {
    step = Math.max(1, Math.min(4, +s || 1));
    var r = kit ? kit.setState({ step: step }) : null;
    paintUI(r);
    emit("l2:zoom", { mode: caseMode, step: step });
  }

  function setCase(c) {
    caseMode = c || "inside";
    if (caseMode === "same-segment" || caseMode === "semicircle") step = 4;
    var r = kit ? kit.setState({ caseMode: caseMode, step: step }) : null;
    paintUI(r);
    emit("l2:zoom", { mode: caseMode, step: step });
  }

  function resetZoom() {
    step = 1;
    caseMode = "inside";
    var r = kit ? kit.setState({ caseMode: "inside", step: 1 }) : null;
    paintUI(r);
    emit("l2:zoom", { mode: caseMode, step: step });
  }

  stepBtns.forEach(function (b) {
    b.addEventListener("click", function () { setStep(+b.getAttribute("data-zstep")); });
  });
  caseBtns.forEach(function (b) {
    b.addEventListener("click", function () { setCase(b.getAttribute("data-zcase")); });
  });
  if (resetBtn) resetBtn.addEventListener("click", resetZoom);

  paintUI(kit ? kit.reading() : null);

  window.StudyScenes = window.StudyScenes || {};
  window.StudyScenes.zoom = {
    setStep: setStep,
    setCase: setCase,
    nextStep: function () { setStep(step >= 4 ? 1 : step + 1); },
    reset: resetZoom,
    reading: function () { return kit ? kit.reading() : null; },
    highlight: function (part) { if (kit) kit.highlight(part); },
    rect: function (part) { return kit ? kit.rect(part) : canvas.getBoundingClientRect(); }
  };
})();
