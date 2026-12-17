/* Lesson 05 · 2D Paper.js Diameter Proof & Parallel-Chord Zoom (window.StudyScenes.zoom).
   Wraps CircleTheorems2D in mode "alt-proof" with 3-step diameter proof + Twin Tangents & Parallel Chord toggle. */
(function () {
  "use strict";

  var canvas = document.getElementById("zoom-canvas");
  var stage = document.getElementById("zoom-stage");
  if (!canvas || !stage) return;

  var countersEl = document.getElementById("zoom-counters");
  var captionEl = document.getElementById("zoom-caption");
  var subWrap = document.getElementById("zoom-submode");
  var stepsWrap = document.getElementById("zoom-steps");
  var btnNext = document.getElementById("zoom-next");
  var btnReset = document.getElementById("zoom-reset");

  var emit = function (n, d) { document.dispatchEvent(new CustomEvent(n, { detail: d || {} })); };

  var kit = null;
  var subMode = "diameter";
  var step = 1;

  function fallbackReading() {
    return {
      subMode: subMode,
      step: step,
      counters: { "∠UMD": "90°", "∠DMP": "26°", "∠UMP": "64°", "∠MDP": "64°", "∠MRP": "64°" },
      caption: "Frame 1: Draw diameter MD through O. Tangent ⊥ diameter gives ∠UMD = 90°, so ∠UMP = 90° − 26° = 64°."
    };
  }

  var dotColors = ["var(--sky)", "var(--amber)", "var(--amber)", "var(--sky)", "var(--teal)"];

  function renderUI(d) {
    if (!d) d = fallbackReading();
    if (countersEl && d.counters) {
      var keys = Object.keys(d.counters);
      countersEl.innerHTML = keys.map(function (k, idx) {
        var col = dotColors[idx % dotColors.length];
        return '<div class="counter"><i style="--c:' + col + '"></i><span>' + k + '</span><b>' + d.counters[k] + '</b></div>';
      }).join("");
    }
    if (captionEl && d.caption) {
      captionEl.textContent = d.caption;
    }
    if (subWrap) {
      Array.prototype.forEach.call(subWrap.querySelectorAll("button[data-sub]"), function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-sub") === subMode));
      });
    }
    if (stepsWrap) {
      stepsWrap.style.display = subMode === "diameter" ? "" : "none";
      Array.prototype.forEach.call(stepsWrap.querySelectorAll("button[data-step]"), function (b) {
        b.setAttribute("aria-pressed", String(Number(b.getAttribute("data-step")) === step));
      });
    }
  }

  if (window.CircleTheorems2D && window.paper) {
    try {
      kit = window.CircleTheorems2D.create({
        canvas: canvas,
        mode: "alt-proof",
        preset: "truss-64",
        r_m: 10,
        onChange: function (reading) { renderUI(reading); }
      });
      stage.classList.add("is-ready");
    } catch (err) {
      kit = null;
    }
  }
  renderUI(kit ? kit.reading() : fallbackReading());

  function setSubMode(m, quiet) {
    subMode = m === "parallel" ? "parallel" : "diameter";
    if (kit) kit.setState({ subMode: subMode, step: step });
    renderUI(kit ? kit.reading() : fallbackReading());
    if (!quiet) emit("l5:zoom", { mode: subMode, step: step });
  }

  function setStep(s, quiet) {
    subMode = "diameter";
    step = Math.max(1, Math.min(3, Number(s) || 1));
    if (kit) kit.setState({ subMode: "diameter", step: step });
    renderUI(kit ? kit.reading() : fallbackReading());
    if (!quiet) emit("l5:zoom", { mode: subMode, step: step });
  }

  function nextStep(quiet) {
    setStep(step >= 3 ? 1 : step + 1, quiet);
  }

  function reset(quiet) {
    subMode = "diameter";
    step = 1;
    if (kit) {
      kit.action("reset");
      kit.setState({ subMode: "diameter", step: 1 });
    }
    renderUI(kit ? kit.reading() : fallbackReading());
    if (!quiet) emit("l5:zoom", { mode: subMode, step: step });
  }

  if (subWrap) {
    subWrap.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-sub]");
      if (b) setSubMode(b.getAttribute("data-sub"));
    });
  }
  if (stepsWrap) {
    stepsWrap.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-step]");
      if (b) setStep(Number(b.getAttribute("data-step")));
    });
  }
  if (btnNext) btnNext.addEventListener("click", function () { nextStep(); });
  if (btnReset) btnReset.addEventListener("click", function () { reset(); });

  window.StudyScenes = window.StudyScenes || {};
  window.StudyScenes.zoom = {
    rect: function (partId) {
      if (kit && kit.rect) return kit.rect(partId);
      var r = canvas.getBoundingClientRect();
      return { x: r.left, y: r.top, left: r.left, top: r.top, width: r.width, height: r.height, right: r.right, bottom: r.bottom };
    },
    highlight: function (partId) {
      if (kit && kit.highlight) kit.highlight(partId || null);
    },
    setSubMode: setSubMode,
    setStep: setStep,
    nextStep: nextStep,
    reset: reset,
    reading: function () { return kit ? kit.reading() : fallbackReading(); }
  };
})();
