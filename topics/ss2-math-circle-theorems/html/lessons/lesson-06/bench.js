/* Lesson 06 · 2D Paper.js Virtual Lab Bench (window.StudyScenes.bench)
   Wraps CircleTheorems2D in mode "intersecting-chords" with live readout, mode/preset controls,
   trap PE·EF toggle, and trial recording (emits l6:bench, l6:bench-reset, l6:bench-done). */
(function () {
  "use strict";

  var stageEl = document.getElementById("bench-stage");
  var canvas = document.getElementById("bench-canvas");
  if (!stageEl || !canvas) return;

  var readoutEl = document.getElementById("bench-readout");
  var hintEl = document.getElementById("bench-hint");
  var modeWrap = document.getElementById("bench-mode");
  var presetWrap = document.getElementById("bench-presets");
  var trapBtn = document.getElementById("bench-trap");
  var recordBtn = document.getElementById("bench-record");
  var resetBtn = document.getElementById("bench-reset");

  var emit = function (name, detail) {
    document.dispatchEvent(new CustomEvent(name, { detail: detail || {} }));
  };

  var state = {
    subMode: "internal",
    preset: "oke-ado",
    showTrap: false,
    testedInternal: false,
    testedExternal: false,
    doneEmitted: false,
    count: 0
  };

  function setMethodStep(idx) {
    for (var i = 1; i <= 4; i++) {
      var el = document.getElementById("m" + i);
      if (!el) continue;
      el.classList.toggle("done", i < idx);
      el.classList.toggle("now", i === idx);
    }
  }

  function syncButtons() {
    if (modeWrap) {
      Array.prototype.forEach.call(modeWrap.querySelectorAll("button"), function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-submode") === state.subMode));
      });
    }
    if (presetWrap) {
      Array.prototype.forEach.call(presetWrap.querySelectorAll("button"), function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-preset") === state.preset));
      });
    }
    if (trapBtn) {
      var ext = state.subMode !== "internal";
      trapBtn.disabled = !ext;
      trapBtn.setAttribute("aria-pressed", String(ext && state.showTrap));
    }
  }

  function fmt(v) {
    return typeof v === "number" && isFinite(v) ? v.toFixed(1) : "–";
  }

  function renderReadout(r) {
    if (!readoutEl || !r) return;
    if (r.subMode === "internal") {
      readoutEl.innerHTML =
        '<div><span>AX · XB</span><b>' + fmt(r.AX) + ' · ' + fmt(r.XB) + '</b></div>' +
        '<div class="hot"><span>AX × XB</span><b>' + fmt(r.prodAB) + '</b></div>' +
        '<div><span>CX · XD</span><b>' + fmt(r.CX) + ' · ' + fmt(r.XD) + '</b></div>' +
        '<div class="hot"><span>CX × XD</span><b>' + fmt(r.prodCD) + '</b></div>';
    } else if (r.subMode === "secant-secant") {
      readoutEl.innerHTML =
        '<div><span>PE · PF</span><b>' + fmt(r.PE) + ' · ' + fmt(r.PF) + '</b></div>' +
        '<div class="hot"><span>PE × PF</span><b>' + fmt(r.prodPEF) + '</b></div>' +
        '<div><span>PG · PH</span><b>' + fmt(r.PG) + ' · ' + fmt(r.PH) + '</b></div>' +
        '<div class="hot"><span>PG × PH</span><b>' + fmt(r.prodPGH) + '</b></div>';
    } else {
      readoutEl.innerHTML =
        '<div><span>PE / EF</span><b>' + fmt(r.PE) + ' / ' + fmt(r.EF) + '</b></div>' +
        '<div><span>Whole PF</span><b>' + fmt(r.PF) + ' m</b></div>' +
        '<div class="hot"><span>PT²</span><b>' + fmt(r.PT2) + '</b></div>' +
        '<div class="hot"><span>PE × PF</span><b>' + fmt(r.prodPEF) + '</b></div>';
    }
  }

  var kit = null;
  if (window.CircleTheorems2D && window.paper) {
    try {
      kit = window.CircleTheorems2D.create({
        canvas: canvas,
        mode: "intersecting-chords",
        preset: "oke-ado",
        r_m: 10,
        onChange: function (r) {
          if (r && r.subMode) state.subMode = r.subMode;
          syncButtons();
          renderReadout(r);
        }
      });
    } catch (err) {
      kit = null;
    }
  }

  function fallbackReading() {
    if (state.subMode === "internal") {
      return { subMode: "internal", AX: 6.0, XB: 4.0, prodAB: 24.0, CX: 3.0, XD: 8.0, prodCD: 24.0 };
    }
    return { subMode: state.subMode, PE: 4.0, EF: 5.0, PF: 9.0, PT: 6.0, PT2: 36.0, prodPEF: 36.0, PG: 3.0, GH: 9.0, PH: 12.0, prodPGH: 36.0, trapPE_EF: 20.0 };
  }

  function getReading() {
    return kit ? kit.reading() : fallbackReading();
  }

  function setSubMode(sub) {
    state.subMode = sub;
    if (sub === "internal") {
      state.preset = "oke-ado";
      state.showTrap = false;
      if (kit) kit.setState({ subMode: "internal", preset: "oke-ado", showTrap: false });
      setMethodStep(2);
    } else if (sub === "tangent-secant") {
      state.preset = "tangent-secant";
      if (kit) kit.setState({ subMode: "tangent-secant", preset: "tangent-secant", showTrap: state.showTrap });
      setMethodStep(3);
    } else {
      state.preset = "secant-secant";
      if (kit) kit.setState({ subMode: "secant-secant", preset: "secant-secant", showTrap: state.showTrap });
      setMethodStep(3);
    }
    syncButtons();
    renderReadout(getReading());
  }

  function setPreset(preset) {
    state.preset = preset;
    if (preset === "oke-ado" || preset === "quadratic") {
      state.subMode = "internal";
      state.showTrap = false;
      if (kit) kit.setState({ preset: preset, showTrap: false });
      setMethodStep(2);
    } else if (preset === "tangent-secant") {
      state.subMode = "tangent-secant";
      if (kit) kit.setState({ preset: "tangent-secant", showTrap: state.showTrap });
      setMethodStep(3);
    } else if (preset === "secant-secant") {
      state.subMode = "secant-secant";
      if (kit) kit.setState({ preset: "secant-secant", showTrap: state.showTrap });
      setMethodStep(3);
    }
    syncButtons();
    renderReadout(getReading());
  }

  function toggleTrap(forceVal) {
    if (state.subMode === "internal") {
      setSubMode("tangent-secant");
    }
    state.showTrap = typeof forceVal === "boolean" ? forceVal : !state.showTrap;
    if (kit) kit.setState({ showTrap: state.showTrap });
    if (state.showTrap) setMethodStep(4);
    syncButtons();
    renderReadout(getReading());
  }

  function record() {
    var r = getReading();
    state.count++;
    if (r.subMode === "internal") state.testedInternal = true;
    else state.testedExternal = true;

    emit("l6:bench", {
      count: state.count,
      preset: state.preset,
      reading: r
    });

    if (hintEl) {
      if (state.testedInternal && state.testedExternal) {
        hintEl.textContent = "Recorded " + state.count + " cases (Internal + External verified!)";
      } else if (state.testedInternal) {
        hintEl.textContent = "Recorded " + state.count + " · Now test External Tangent–Secant";
      } else {
        hintEl.textContent = "Recorded " + state.count + " · Now test Internal Chords";
      }
    }

    if (state.testedInternal && state.testedExternal && !state.doneEmitted) {
      state.doneEmitted = true;
      setMethodStep(5);
      emit("l6:bench-done", { count: state.count });
    }
  }

  function reset() {
    state.subMode = "internal";
    state.preset = "oke-ado";
    state.showTrap = false;
    state.testedInternal = false;
    state.testedExternal = false;
    state.doneEmitted = false;
    state.count = 0;
    if (kit) {
      kit.action("reset");
      kit.setState({ preset: "oke-ado", showTrap: false });
    }
    setMethodStep(1);
    syncButtons();
    renderReadout(getReading());
    if (hintEl) hintEl.textContent = "Drag X or P, then tap Record Case (test Internal + External)";
    emit("l6:bench-reset", {});
  }

  if (modeWrap) {
    modeWrap.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-submode]");
      if (btn) setSubMode(btn.getAttribute("data-submode"));
    });
  }
  if (presetWrap) {
    presetWrap.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-preset]");
      if (btn) setPreset(btn.getAttribute("data-preset"));
    });
  }
  if (trapBtn) trapBtn.addEventListener("click", function () { toggleTrap(); });
  if (recordBtn) recordBtn.addEventListener("click", record);
  if (resetBtn) resetBtn.addEventListener("click", reset);

  window.addEventListener("resize", function () { if (kit) kit.resize(); });

  syncButtons();
  renderReadout(getReading());

  window.StudyScenes = window.StudyScenes || {};
  window.StudyScenes.bench = {
    rect: function (partId) {
      if (kit && kit.rect) return kit.rect(partId);
      return stageEl.getBoundingClientRect();
    },
    highlight: function (partId) {
      if (kit && kit.highlight) kit.highlight(partId);
    },
    setSubMode: setSubMode,
    setPreset: setPreset,
    toggleTrap: toggleTrap,
    record: record,
    reset: reset,
    reading: getReading,
    action: function (name, payload) {
      if (name === "reset") reset();
      else if (name === "record") record();
      else if (name === "preset") setPreset(payload);
      else if (name === "mode") setSubMode(payload);
      else if (name === "trap") toggleTrap(payload !== "off");
      else if (name === "hl") { if (kit) kit.highlight(payload || null); }
    }
  };
})();
