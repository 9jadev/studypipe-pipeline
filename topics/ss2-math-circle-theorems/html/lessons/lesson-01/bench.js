/* ==========================================================
   Lesson 01 · 2D Paper.js Chord & Parts Lab Bench (bench.js)
   Wraps window.CircleTheorems2D in mode "parts-chords".
   Exposes window.StudyScenes.bench (rect, highlight, controls).
   Emits CustomEvents: l1:bench, l1:bench-done, l1:bench-reset.
   ========================================================== */
(function () {
  "use strict";

  var canvas = document.getElementById("bench-canvas");
  if (!canvas) return;

  var emit = function (name, detail) {
    document.dispatchEvent(new CustomEvent(name, { detail: detail || {} }));
  };

  var readoutEl = document.getElementById("bench-readout");
  var hintEl = document.getElementById("bench-hint");
  var subWrap = document.getElementById("bench-sub");
  var vocabWrap = document.getElementById("bench-vocab");
  var presetWrap = document.getElementById("bench-presets");
  var recoverWrap = document.getElementById("bench-recover");
  var btnSlant = document.getElementById("bench-slant");
  var btnCD = document.getElementById("bench-cd");
  var btnHideO = document.getElementById("bench-hideo");
  var btnBis = document.getElementById("bench-bisectors");
  var btnPar = document.getElementById("bench-parallel");
  var btnRecord = document.getElementById("bench-record");
  var btnReset = document.getElementById("bench-reset");

  var recordedCount = 0;
  var testedRecovery = false;
  var doneEmitted = false;
  var curState = {
    subMode: "bisector",
    vocabPart: "chord",
    slanted: false,
    showCD: false,
    hideO: true,
    showBisectors: false,
    parallelChords: false
  };

  function markMethod(stepIdx) {
    for (var i = 1; i <= 4; i++) {
      var el = document.getElementById("m" + i);
      if (!el) continue;
      el.classList.toggle("now", i === stepIdx);
      if (i < stepIdx) el.classList.add("done");
    }
  }

  function syncPanels() {
    var sm = curState.subMode;
    if (vocabWrap) vocabWrap.hidden = sm !== "vocab";
    if (presetWrap) presetWrap.hidden = sm !== "bisector";
    if (recoverWrap) recoverWrap.hidden = sm !== "recover";
    if (subWrap) {
      subWrap.querySelectorAll("button[data-sub]").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-sub") === sm));
      });
    }
    if (vocabWrap) {
      vocabWrap.querySelectorAll("button[data-vocab]").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-vocab") === curState.vocabPart));
      });
    }
    if (btnSlant) {
      btnSlant.setAttribute("aria-pressed", String(curState.slanted));
      btnSlant.textContent = curState.slanted ? "Snap OM ⊥ AB" : "Test slanted OK";
    }
    if (btnCD) btnCD.setAttribute("aria-pressed", String(curState.showCD));
    if (btnHideO) btnHideO.setAttribute("aria-pressed", String(curState.hideO));
    if (btnBis) btnBis.setAttribute("aria-pressed", String(curState.showBisectors));
    if (btnPar) btnPar.setAttribute("aria-pressed", String(curState.parallelChords));
  }

  function updateReadout(d) {
    if (!readoutEl || !d) return;
    if (d.subMode === "recover") {
      var status = !d.bisectorsShown
        ? "Hidden O"
        : (d.parallelChords ? "No unique O" : "O recovered ✓");
      readoutEl.innerHTML =
        '<div><span>Radius r</span><b>' + d.r_m.toFixed(1) + ' m</b></div>' +
        '<div><span>Chords</span><b class="sm">' + (d.parallelChords ? "Parallel" : "Non-parallel") + '</b></div>' +
        '<div><span>Bisectors</span><b class="sm">' + (d.bisectorsShown ? "Constructed" : "Off") + '</b></div>' +
        '<div class="hot"><span>Centre O</span><b class="sm">' + status + '</b></div>';
    } else {
      readoutEl.innerHTML =
        '<div><span>Chord c</span><b>' + d.c.toFixed(1) + ' m</b></div>' +
        '<div><span>AM / MB</span><b class="sm">' + d.AM.toFixed(1) + ' / ' + d.MB.toFixed(1) + '</b></div>' +
        '<div><span>∠OMA</span><b>' + d.angleOMA + '°</b></div>' +
        '<div class="hot"><span>d = OM</span><b>' + d.d.toFixed(1) + ' m</b></div>';
    }
    if (hintEl) {
      if (d.subMode === "recover") {
        hintEl.textContent = d.recoveredO
          ? "Peg O recovered at the bisector crossing! Now try Parallel chords to see why they fail."
          : (d.parallelChords && d.bisectorsShown
            ? "Parallel chords give overlapping bisectors — switch back to Non-parallel chords."
            : "Hide O and click Construct Bisectors to pinpoint the buried centre peg.");
      } else if (curState.showCD) {
        hintEl.textContent = "Chord CD = " + d.c2.toFixed(1) + " m at d₂ = " + d.d2.toFixed(1) + " m · " + (d.equalChords ? "Equal chords → equal distances!" : "Drag C or D to match AB.");
      } else {
        hintEl.textContent = "Recorded " + recordedCount + " of 3 chords · " + d.equation;
      }
    }
  }

  function checkCompletion() {
    if (!doneEmitted && recordedCount >= 3 && testedRecovery) {
      doneEmitted = true;
      markMethod(4);
      var m4 = document.getElementById("m4");
      if (m4) m4.classList.add("done");
      emit("l1:bench-done", { recorded: recordedCount, recoveredO: testedRecovery });
    }
  }

  // Mount CircleTheorems2D with safe fallback
  var kit = null;
  if (window.CircleTheorems2D && window.paper) {
    try {
      kit = window.CircleTheorems2D.create({
        canvas: canvas,
        mode: "parts-chords",
        preset: "oke-ado",
        r_m: 10,
        onChange: function (d) {
          updateReadout(d);
        }
      });
      var stage = document.getElementById("bench-stage");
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
      subMode: curState.subMode, r_m: 10, c: 16.0, AM: 8.0, MB: 8.0,
      d: 6.0, dPerp: 6.0, angleOMA: 90, isPerp: true, checkPyth: 100.0,
      c2: 16.0, d2: 6.0, equalChords: true, bisectorsShown: curState.showBisectors,
      parallelChords: curState.parallelChords, recoveredO: curState.showBisectors && !curState.parallelChords,
      equation: "6.0² + 8.0² = 100 = r²"
    };
  }

  function setSubMode(sm) {
    curState.subMode = sm;
    var patch = { subMode: sm };
    if (sm === "recover") {
      curState.hideO = true;
      patch.hideO = true;
      markMethod(4);
    } else if (sm === "vocab") {
      markMethod(1);
    } else {
      markMethod(2);
    }
    if (kit) kit.setState(patch);
    syncPanels();
    updateReadout(getReading());
  }

  function setVocab(part) {
    curState.subMode = "vocab";
    curState.vocabPart = part;
    if (kit) kit.setState({ subMode: "vocab", vocabPart: part });
    markMethod(1);
    syncPanels();
    updateReadout(getReading());
  }

  function setPreset(name) {
    curState.subMode = "bisector";
    curState.slanted = false;
    if (kit) kit.setState({ subMode: "bisector", preset: name, slanted: false });
    if (presetWrap) {
      presetWrap.querySelectorAll("button[data-preset]").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-preset") === name));
      });
    }
    markMethod(2);
    syncPanels();
    updateReadout(getReading());
  }

  function toggleSlant(force) {
    curState.subMode = "bisector";
    curState.slanted = typeof force === "boolean" ? force : !curState.slanted;
    if (kit) kit.setState({ subMode: "bisector", slanted: curState.slanted });
    markMethod(2);
    syncPanels();
    updateReadout(getReading());
  }

  function toggleCD(force) {
    curState.subMode = "bisector";
    curState.showCD = typeof force === "boolean" ? force : !curState.showCD;
    if (kit) kit.setState({ subMode: "bisector", showCD: curState.showCD });
    if (curState.showCD) markMethod(3);
    syncPanels();
    updateReadout(getReading());
  }

  function constructBisectors() {
    curState.subMode = "recover";
    curState.showBisectors = true;
    if (kit) kit.action("constructBisectors");
    if (!curState.parallelChords) testedRecovery = true;
    markMethod(4);
    syncPanels();
    updateReadout(getReading());
    checkCompletion();
  }

  function toggleParallel(force) {
    curState.subMode = "recover";
    curState.parallelChords = typeof force === "boolean" ? force : !curState.parallelChords;
    if (kit) kit.setState({ subMode: "recover", parallelChords: curState.parallelChords });
    if (curState.showBisectors && !curState.parallelChords) testedRecovery = true;
    syncPanels();
    updateReadout(getReading());
    checkCompletion();
  }

  function recordTrial() {
    var d = getReading();
    if (d.subMode === "recover") {
      constructBisectors();
      return;
    }
    if (!d.isPerp) {
      if (window.LessonKit && window.LessonKit.toast) {
        window.LessonKit.toast("Snap OM ⊥ AB first so AM = MB before recording a perpendicular distance.");
      }
      return;
    }
    recordedCount++;
    emit("l1:bench", {
      trial: recordedCount,
      c: d.c,
      AM: d.AM,
      d: d.dPerp,
      check: d.checkPyth
    });
    if (recordedCount >= 2) markMethod(3);
    updateReadout(d);
    checkCompletion();
  }

  function resetAll() {
    recordedCount = 0;
    testedRecovery = false;
    doneEmitted = false;
    curState = {
      subMode: "bisector",
      vocabPart: "chord",
      slanted: false,
      showCD: false,
      hideO: true,
      showBisectors: false,
      parallelChords: false
    };
    if (kit) kit.action("reset");
    for (var i = 1; i <= 4; i++) {
      var el = document.getElementById("m" + i);
      if (el) el.classList.remove("done", "now");
    }
    markMethod(1);
    syncPanels();
    updateReadout(getReading());
    emit("l1:bench-reset", {});
  }

  // Wire controls
  if (subWrap) {
    subWrap.querySelectorAll("button[data-sub]").forEach(function (b) {
      b.addEventListener("click", function () { setSubMode(b.getAttribute("data-sub")); });
    });
  }
  if (vocabWrap) {
    vocabWrap.querySelectorAll("button[data-vocab]").forEach(function (b) {
      b.addEventListener("click", function () { setVocab(b.getAttribute("data-vocab")); });
    });
  }
  if (presetWrap) {
    presetWrap.querySelectorAll("button[data-preset]").forEach(function (b) {
      b.addEventListener("click", function () { setPreset(b.getAttribute("data-preset")); });
    });
  }
  if (btnSlant) btnSlant.addEventListener("click", function () { toggleSlant(); });
  if (btnCD) btnCD.addEventListener("click", function () { toggleCD(); });
  if (btnHideO) btnHideO.addEventListener("click", function () {
    curState.hideO = !curState.hideO;
    if (kit) kit.setState({ hideO: curState.hideO });
    syncPanels();
    updateReadout(getReading());
  });
  if (btnBis) btnBis.addEventListener("click", constructBisectors);
  if (btnPar) btnPar.addEventListener("click", function () { toggleParallel(); });
  if (btnRecord) btnRecord.addEventListener("click", recordTrial);
  if (btnReset) btnReset.addEventListener("click", resetAll);

  syncPanels();
  updateReadout(getReading());

  window.StudyScenes = window.StudyScenes || {};
  window.StudyScenes.bench = {
    rect: function (partId) { return kit ? kit.rect(partId) : canvas.getBoundingClientRect(); },
    highlight: function (partId) { if (kit) kit.highlight(partId); },
    setSubMode: setSubMode,
    setVocab: setVocab,
    setPreset: setPreset,
    toggleSlant: toggleSlant,
    toggleCD: toggleCD,
    constructBisectors: constructBisectors,
    toggleParallel: toggleParallel,
    record: recordTrial,
    reset: resetAll,
    reading: getReading
  };
})();
