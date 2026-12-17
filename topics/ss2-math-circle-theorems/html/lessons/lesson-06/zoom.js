/* Lesson 06 · 2D Paper.js Similar-Triangles Proof Zoom (window.StudyScenes.zoom)
   Wraps CircleTheorems2D in mode "chords-proof" with Internal (△AXC ~ △DXB),
   Tangent–Secant (△PTE ~ △PFT), and Arc–Chord (2r sin(θ/2)) tabs. Emits l6:zoom. */
(function () {
  "use strict";

  var stageEl = document.getElementById("zoom-stage");
  var canvas = document.getElementById("zoom-canvas");
  if (!stageEl || !canvas) return;

  var countersEl = document.getElementById("zoom-counters");
  var captionEl = document.getElementById("zoom-caption");
  var modeWrap = document.getElementById("zoom-mode");
  var stepsWrap = document.getElementById("zoom-steps");
  var thetaWrap = document.getElementById("zoom-theta-wrap");
  var thetaInput = document.getElementById("zoom-theta");
  var thetaVal = document.getElementById("zoom-theta-val");
  var resetBtn = document.getElementById("zoom-reset");

  var emit = function (name, detail) {
    document.dispatchEvent(new CustomEvent(name, { detail: detail || {} }));
  };

  var state = {
    subMode: "internal",
    step: 1,
    arcTheta: 60
  };

  var dotColors = ["var(--teal)", "var(--amber)", "var(--sky)", "var(--ok)", "var(--violet)"];

  function renderCounters(r) {
    if (!r) return;
    if (countersEl && r.counters) {
      var keys = Object.keys(r.counters);
      countersEl.innerHTML = keys.map(function (k, idx) {
        return '<div class="counter"><i style="--c:' + dotColors[idx % dotColors.length] + '"></i><span>' + k + '</span><b>' + r.counters[k] + '</b></div>';
      }).join("");
    }
    if (captionEl && r.caption) {
      captionEl.textContent = r.caption;
    }
  }

  function syncUI() {
    if (modeWrap) {
      Array.prototype.forEach.call(modeWrap.querySelectorAll("button"), function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-submode") === state.subMode));
      });
    }
    var isArc = state.subMode === "arc-chord";
    if (stepsWrap) {
      stepsWrap.style.display = isArc ? "none" : "";
      Array.prototype.forEach.call(stepsWrap.querySelectorAll("button"), function (b) {
        b.setAttribute("aria-pressed", String(+b.getAttribute("data-step") === state.step));
      });
    }
    if (thetaWrap) thetaWrap.style.display = isArc ? "" : "none";
    if (thetaVal) thetaVal.textContent = state.arcTheta + "°";
    if (thetaInput) thetaInput.value = String(state.arcTheta);
  }

  var kit = null;
  if (window.CircleTheorems2D && window.paper) {
    try {
      kit = window.CircleTheorems2D.create({
        canvas: canvas,
        mode: "chords-proof",
        preset: "oke-ado",
        r_m: 10,
        onChange: function (r) { renderCounters(r); }
      });
    } catch (err) {
      kit = null;
    }
  }

  function getReading() {
    if (kit) return kit.reading();
    return {
      subMode: state.subMode,
      step: state.step,
      counters: { "AX / DX": "0.75", "CX / BX": "0.75", "AX · XB": "24.0", "CX · XD": "24.0" },
      caption: "Step 1: Join AC and BD. Angles in the same segment lock ∠CAX = ∠BDX."
    };
  }

  function setSubMode(sub, quiet) {
    state.subMode = sub;
    state.step = 1;
    if (kit) {
      if (sub === "internal") kit.setState({ preset: "oke-ado", subMode: "internal", step: 1 });
      else if (sub === "tangent-secant") kit.setState({ preset: "tangent-secant", subMode: "tangent-secant", step: 1 });
      else kit.setState({ subMode: "arc-chord", arcTheta: state.arcTheta, arcR: 21 });
    }
    syncUI();
    renderCounters(getReading());
    if (!quiet) emit("l6:zoom", { mode: state.subMode, step: state.step, theta: state.arcTheta });
  }

  function setStep(step, quiet) {
    state.step = Math.max(1, Math.min(3, +step || 1));
    if (kit) kit.setState({ step: state.step });
    syncUI();
    renderCounters(getReading());
    if (!quiet) emit("l6:zoom", { mode: state.subMode, step: state.step });
  }

  function setTheta(deg, quiet) {
    state.arcTheta = Math.max(30, Math.min(150, +deg || 60));
    if (kit) kit.setState({ subMode: "arc-chord", arcTheta: state.arcTheta, arcR: 21 });
    syncUI();
    renderCounters(getReading());
    if (!quiet) emit("l6:zoom", { mode: "arc-chord", theta: state.arcTheta });
  }

  function reset() {
    state.subMode = "internal";
    state.step = 1;
    state.arcTheta = 60;
    if (kit) {
      kit.action("reset");
      kit.setState({ preset: "oke-ado", subMode: "internal", step: 1 });
    }
    syncUI();
    renderCounters(getReading());
  }

  if (modeWrap) {
    modeWrap.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-submode]");
      if (btn) setSubMode(btn.getAttribute("data-submode"));
    });
  }
  if (stepsWrap) {
    stepsWrap.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-step]");
      if (btn) setStep(+btn.getAttribute("data-step"));
    });
  }
  if (thetaInput) {
    thetaInput.addEventListener("input", function () {
      setTheta(+thetaInput.value);
    });
  }
  if (resetBtn) resetBtn.addEventListener("click", reset);

  window.addEventListener("resize", function () { if (kit) kit.resize(); });

  syncUI();
  renderCounters(getReading());

  window.StudyScenes = window.StudyScenes || {};
  window.StudyScenes.zoom = {
    rect: function (partId) {
      if (kit && kit.rect) return kit.rect(partId);
      return stageEl.getBoundingClientRect();
    },
    highlight: function (partId) {
      if (kit && kit.highlight) kit.highlight(partId);
    },
    setSubMode: setSubMode,
    setStep: setStep,
    setTheta: setTheta,
    reset: reset,
    reading: getReading
  };
})();
