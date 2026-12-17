/* Lesson 02 · Interactive 2D Paper.js Bench (mode: "angle-centre").
   Wraps window.CircleTheorems2D, updates live readouts & method cards,
   and emits l2:bench / l2:bench-done / l2:bench-reset events. */
(function () {
  "use strict";
  var canvas = document.getElementById("bench-canvas");
  var stageEl = document.getElementById("bench-stage");
  if (!canvas || !stageEl) return;

  var emit = function (name, detail) {
    document.dispatchEvent(new CustomEvent(name, { detail: detail || {} }));
  };

  var readoutEl = document.getElementById("bench-readout");
  var hintEl = document.getElementById("bench-hint");
  var presetBtns = Array.prototype.slice.call(stageEl.querySelectorAll("[data-preset]"));
  var btnD = document.getElementById("bench-toggle-d");
  var btnReflex = document.getElementById("bench-toggle-reflex");
  var btnRecord = document.getElementById("bench-record");
  var btnReset = document.getElementById("bench-reset");

  var activePreset = "inside";
  var showD = false;
  var showReflex = true;
  var recordedKeys = {};
  var recordedCount = 0;
  var doneEmitted = false;
  var kit = null;

  var PRESET_LABELS = {
    inside: "Arrowhead (O inside)",
    outside: "Slanted (O outside)",
    reflex: "Minor arc (Reflex)",
    bowtie: "Bow-tie (Same seg.)",
    diameter: "Diameter (Semicircle)"
  };

  function setMethodStep(n) {
    for (var i = 1; i <= 4; i++) {
      var m = document.getElementById("m" + i);
      if (!m) continue;
      m.classList.toggle("now", i === n);
      m.classList.toggle("done", i < n);
    }
  }

  function paintControls() {
    presetBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-preset") === activePreset));
    });
    if (btnD) btnD.setAttribute("aria-pressed", String(showD));
    if (btnReflex) btnReflex.setAttribute("aria-pressed", String(showReflex));
  }

  function paintReadout(r) {
    if (!readoutEl || !r) return;
    var statusTxt = r.isDiam
      ? "Semicircle 90°"
      : (showD
        ? (r.sameSeg ? "∠ADB = " + r.adb + "° ✓" : "Opp. seg. " + r.adb + "°")
        : (r.isReflex ? "Reflex arc" : (r.oInside ? "O inside" : "O outside")));
    readoutEl.innerHTML =
      '<div><span>Central ∠AOB</span><b>' + r.central + '°</b></div>' +
      '<div class="hot"><span>Rim ∠ACB</span><b>' + r.acb + '°</b></div>' +
      '<div><span>Ratio O÷C</span><b>' + r.ratio + '</b></div>' +
      '<div><span>Case</span><b class="sm">' + statusTxt + '</b></div>';
  }

  function updateHint() {
    if (!hintEl) return;
    var n = Object.keys(recordedKeys).length;
    hintEl.textContent = n >= 4
      ? "All " + n + " configurations recorded! Compare with Expected Results below."
      : "Recorded " + n + " of 4 key configurations (drag C or tap presets, then Record View).";
  }

  if (window.CircleTheorems2D && window.paper) {
    try {
      kit = window.CircleTheorems2D.create({
        canvas: canvas,
        mode: "angle-centre",
        preset: "inside",
        r_m: 10,
        onChange: function (r) {
          paintReadout(r);
        }
      });
    } catch (err) {
      kit = null;
    }
  }

  if (!kit) {
    var fb = stageEl.querySelector(".stage-fallback");
    if (fb) fb.style.display = "flex";
  }

  function setPreset(name) {
    if (!PRESET_LABELS[name]) return;
    activePreset = name;
    showD = (name === "bowtie");
    if (kit) {
      var r = kit.setState({ preset: name, showD: showD, showReflex: showReflex });
      paintReadout(r);
    }
    paintControls();
    if (name === "inside") setMethodStep(1);
    else if (name === "outside") setMethodStep(2);
    else if (name === "reflex") setMethodStep(3);
    else setMethodStep(4);
  }

  function toggleD(force) {
    showD = typeof force === "boolean" ? force : !showD;
    if (kit) paintReadout(kit.setState({ showD: showD }));
    paintControls();
  }

  function toggleReflex(force) {
    showReflex = typeof force === "boolean" ? force : !showReflex;
    if (kit) paintReadout(kit.setState({ showReflex: showReflex }));
    paintControls();
  }

  function recordView() {
    var r = kit ? kit.reading() : {
      central: 108, acb: 54, adb: 54, ratio: "2.00",
      isReflex: false, isDiam: false, oInside: true, sameSeg: true,
      reason: "angle at centre = 2 × angle at circumference"
    };
    recordedCount++;
    var key = r.isDiam ? "diameter" : (r.isReflex ? "reflex" : (showD ? "bowtie" : (r.oInside ? "inside" : "outside")));
    recordedKeys[key] = true;
    var label = PRESET_LABELS[key] || activePreset;
    var rule = r.isDiam
      ? "Semicircle = 90°"
      : (showD && r.sameSeg
        ? "Same segment (∠ADB = " + r.adb + "°)"
        : (r.isReflex ? "Reflex case (2 × rim)" : (r.oInside ? "O inside (2 × rim)" : "O outside (2 × rim)")));

    emit("l2:bench", {
      count: recordedCount,
      key: key,
      label: label,
      central: r.central,
      acb: r.acb,
      adb: showD ? r.adb : null,
      ratio: r.ratio,
      rule: rule
    });

    var distinct = Object.keys(recordedKeys).length;
    updateHint();
    if (distinct >= 4 && !doneEmitted) {
      doneEmitted = true;
      setMethodStep(5);
      emit("l2:bench-done", { count: recordedCount, distinct: distinct });
    }
  }

  function resetBench() {
    activePreset = "inside";
    showD = false;
    showReflex = true;
    recordedKeys = {};
    recordedCount = 0;
    doneEmitted = false;
    if (kit) {
      var r = kit.setState({ preset: "inside", showD: false, showReflex: true });
      paintReadout(r);
    }
    paintControls();
    setMethodStep(1);
    updateHint();
    emit("l2:bench-reset", {});
  }

  presetBtns.forEach(function (b) {
    b.addEventListener("click", function () { setPreset(b.getAttribute("data-preset")); });
  });
  if (btnD) btnD.addEventListener("click", function () { toggleD(); });
  if (btnReflex) btnReflex.addEventListener("click", function () { toggleReflex(); });
  if (btnRecord) btnRecord.addEventListener("click", recordView);
  if (btnReset) btnReset.addEventListener("click", resetBench);

  paintControls();
  updateHint();
  if (kit) paintReadout(kit.reading());

  window.StudyScenes = window.StudyScenes || {};
  window.StudyScenes.bench = {
    setPreset: setPreset,
    toggleD: toggleD,
    toggleReflex: toggleReflex,
    record: recordView,
    reset: resetBench,
    reading: function () { return kit ? kit.reading() : null; },
    highlight: function (part) { if (kit) kit.highlight(part); },
    rect: function (part) { return kit ? kit.rect(part) : canvas.getBoundingClientRect(); }
  };
})();
