/* Lesson 04 · 2D Paper.js RHS Congruence & Kite Symmetry Zoom (window.StudyScenes.zoom)
   Wraps CircleTheorems2D mode "tangent-proof" with safe fallback.
   Emits CustomEvent: "l4:zoom" ({ mode, step }). */
(function () {
  "use strict";
  window.StudyScenes = window.StudyScenes || {};

  var canvas = document.getElementById("zoom-canvas");
  var countersEl = document.getElementById("zoom-counters");
  var capEl = document.getElementById("zoom-cap");
  var subBtns = Array.prototype.slice.call(document.querySelectorAll("#zoom-sub button"));
  var stepBtns = Array.prototype.slice.call(document.querySelectorAll("#zoom-steps button"));
  var nextBtn = document.getElementById("zoom-next");
  var resetBtn = document.getElementById("zoom-reset");

  var subMode = "rhs";
  var step = 1;
  var kit = null;
  var lastReading = {
    mode: "tangent-proof",
    subMode: "rhs",
    step: 1,
    counters: {
      "OM (= ON)": "10.0 m",
      "OK": "26.0 m",
      "KM (= KN)": "24.0 m",
      "∠MKN": "45°",
      "∠MON": "135°",
      "∠KMN": "67°"
    },
    caption: "Step 1: Tangent ⊥ radius locks ∠OMK = ∠ONK = 90° at both contact points."
  };

  function emit(name, detail) {
    document.dispatchEvent(new CustomEvent(name, { detail: detail || {} }));
  }

  var DOT_COLORS = ["var(--amber)", "var(--sky)", "var(--teal)", "var(--teal)", "var(--amber)", "var(--violet)"];

  function paint(d) {
    if (!d) return;
    lastReading = d;
    if (countersEl && d.counters) {
      var keys = Object.keys(d.counters);
      countersEl.innerHTML = keys.map(function (k, idx) {
        var col = DOT_COLORS[idx % DOT_COLORS.length];
        return '<span class="counter"><i style="--c:' + col + '"></i>' + k + ' <b>' + d.counters[k] + '</b></span>';
      }).join("");
    }
    if (capEl && d.caption) capEl.textContent = d.caption;
    subBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-sub") === subMode));
    });
    stepBtns.forEach(function (b) {
      var s = Number(b.getAttribute("data-step"));
      b.setAttribute("aria-pressed", String(subMode === "rhs" && s === step));
      b.disabled = subMode !== "rhs";
    });
  }

  function setSubMode(sub) {
    subMode = sub === "isosceles" ? "isosceles" : "rhs";
    if (kit) {
      paint(kit.setState({ subMode: subMode, step: step, showChordMN: subMode === "isosceles", showAxis: true }));
    } else {
      lastReading.subMode = subMode;
      paint(lastReading);
    }
    emit("l4:zoom", { mode: subMode, step: step });
  }

  function setStep(s) {
    subMode = "rhs";
    step = Math.max(1, Math.min(3, Number(s) || 1));
    if (kit) {
      paint(kit.setState({ subMode: "rhs", step: step, showAxis: step >= 2, showChordMN: false }));
    } else {
      lastReading.step = step;
      paint(lastReading);
    }
    emit("l4:zoom", { mode: subMode, step: step });
  }

  function nextStep() {
    if (subMode !== "rhs") {
      setStep(1);
      return;
    }
    setStep(step >= 3 ? 1 : step + 1);
  }

  function reset() {
    subMode = "rhs";
    step = 1;
    if (kit) {
      kit.action("reset");
      paint(kit.setState({ preset: "oke-ado", subMode: "rhs", step: 1, showAxis: false, showChordMN: false }));
    } else {
      paint(lastReading);
    }
    emit("l4:zoom", { mode: subMode, step: step });
  }

  if (canvas && window.CircleTheorems2D && window.paper) {
    try {
      kit = window.CircleTheorems2D.create({
        canvas: canvas,
        mode: "tangent-proof",
        preset: "oke-ado",
        r_m: 10,
        onChange: paint
      });
      paint(kit.reading());
    } catch (e) {
      kit = null;
      paint(lastReading);
    }
  } else {
    paint(lastReading);
  }

  subBtns.forEach(function (b) {
    b.addEventListener("click", function () { setSubMode(b.getAttribute("data-sub")); });
  });
  stepBtns.forEach(function (b) {
    b.addEventListener("click", function () { setStep(Number(b.getAttribute("data-step"))); });
  });
  if (nextBtn) nextBtn.addEventListener("click", nextStep);
  if (resetBtn) resetBtn.addEventListener("click", reset);

  window.StudyScenes.zoom = {
    rect: function (part) {
      if (kit && kit.rect) return kit.rect(part);
      return canvas ? canvas.getBoundingClientRect() : new DOMRect(0, 0, 100, 100);
    },
    highlight: function (part) {
      if (kit && kit.highlight) kit.highlight(part);
    },
    setSubMode: setSubMode,
    setStep: setStep,
    nextStep: nextStep,
    reset: reset,
    reading: function () { return kit ? kit.reading() : lastReading; }
  };
})();
