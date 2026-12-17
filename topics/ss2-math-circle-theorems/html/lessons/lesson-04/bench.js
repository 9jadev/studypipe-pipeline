/* Lesson 04 · 2D Paper.js Tangent–Kite Bench (window.StudyScenes.bench)
   Wraps CircleTheorems2D mode "tangent-kite" with safe fallback.
   Emits CustomEvents: "l4:bench", "l4:bench-done", "l4:bench-reset". */
(function () {
  "use strict";
  window.StudyScenes = window.StudyScenes || {};

  var canvas = document.getElementById("bench-canvas");
  var readout = document.getElementById("bench-readout");
  var slider = document.getElementById("bench-ok");
  var okVal = document.getElementById("bench-ok-val");
  var hint = document.getElementById("bench-hint");
  var axisBtn = document.getElementById("bench-axis");
  var chordBtn = document.getElementById("bench-chord");
  var recBtn = document.getElementById("bench-record");
  var resetBtn = document.getElementById("bench-reset");
  var presetBtns = Array.prototype.slice.call(document.querySelectorAll("#bench-presets button"));

  var showAxis = true;
  var showChord = false;
  var activePreset = "tower-k";
  var recorded = [];
  var testedPoleG = false;
  var doneFired = false;
  var kit = null;
  var lastReading = {
    r_m: 10, OK: 26.0, KM: 24.0, KN: 24.0,
    angOMK: 90, angONK: 90, angMKN: 45, angMON: 135, angKMN: 67, sumKite: 180
  };

  function emit(name, detail) {
    document.dispatchEvent(new CustomEvent(name, { detail: detail || {} }));
  }

  function setMethod(stepIdx) {
    for (var i = 1; i <= 4; i++) {
      var el = document.getElementById("m" + i);
      if (!el) continue;
      el.classList.toggle("done", i < stepIdx);
      el.classList.toggle("now", i === stepIdx);
    }
  }

  function updateHint() {
    if (!hint) return;
    var n = recorded.length;
    if (doneFired) {
      hint.textContent = "Recorded " + n + " cases + Pole G (52°) verified!";
    } else if (n < 3) {
      hint.textContent = "Recorded " + n + " of 3 distances" + (testedPoleG ? " · Pole G checked" : " · try Pole G (52°)");
    } else {
      hint.textContent = "3 distances recorded · tap Pole G (52°) to complete";
    }
  }

  function paint(d) {
    if (!d) return;
    lastReading = d;
    if (slider && Math.abs(Number(slider.value) - d.OK) > 0.35) {
      slider.value = String(Math.max(12, Math.min(30, Math.round(d.OK * 2) / 2)));
    }
    if (okVal) okVal.textContent = d.OK.toFixed(1) + " m";
    if (readout) {
      readout.innerHTML =
        '<div><span>OK (hyp)</span><b>' + d.OK.toFixed(1) + ' m</b></div>' +
        '<div class="hot"><span>KM = KN</span><b>' + d.KM.toFixed(1) + ' m</b></div>' +
        '<div><span>∠MKN / ∠MON</span><b class="sm">' + d.angMKN + '° / ' + d.angMON + '°</b></div>' +
        '<div><span>∠KMN</span><b>' + d.angKMN + '°</b></div>';
    }
    updateHint();
  }

  function labelFor(d) {
    if (Math.abs(d.OK - 26.0) < 0.2) return "Tower K";
    if (Math.abs(d.angMKN - 52) <= 1 && Math.abs(d.OK - 22.8) < 0.35) return "Pole G (52°)";
    if (Math.abs(d.OK - 12.5) < 0.2) return "3–4–5 setup";
    return "Custom K";
  }

  function checkDone() {
    if (doneFired) return;
    if (recorded.length >= 3 && testedPoleG) {
      doneFired = true;
      setMethod(5);
      updateHint();
      emit("l4:bench-done", { count: recorded.length, testedPoleG: true });
    }
  }

  function syncPresetBtns(name) {
    activePreset = name || "";
    presetBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-preset") === activePreset));
    });
  }

  function setPreset(name) {
    syncPresetBtns(name);
    if (name === "pole-g") testedPoleG = true;
    if (kit) {
      var d = kit.setState({ preset: name, showAxis: showAxis, showChordMN: showChord });
      paint(d);
    } else {
      if (name === "tower-k") paint({ r_m: 10, OK: 26.0, KM: 24.0, KN: 24.0, angOMK: 90, angONK: 90, angMKN: 45, angMON: 135, angKMN: 67, sumKite: 180 });
      else if (name === "pole-g") paint({ r_m: 10, OK: 22.8, KM: 20.5, KN: 20.5, angOMK: 90, angONK: 90, angMKN: 52, angMON: 128, angKMN: 64, sumKite: 180 });
      else if (name === "3-4-5") paint({ r_m: 10, OK: 12.5, KM: 7.5, KN: 7.5, angOMK: 90, angONK: 90, angMKN: 106, angMON: 74, angKMN: 37, sumKite: 180 });
    }
    setMethod(Math.min(4, Math.max(2, recorded.length + 1)));
    checkDone();
  }

  function setOK(val) {
    var ok = Math.max(12, Math.min(30, Number(val) || 26));
    syncPresetBtns("");
    if (kit) {
      var d = kit.setState({ ok_m: ok });
      paint(d);
    } else {
      var km = Math.sqrt(ok * ok - 100);
      var alpha = Math.acos(10 / ok) * 180 / Math.PI;
      var angMON = Math.round(2 * alpha);
      paint({ r_m: 10, OK: ok, KM: Math.round(km * 10) / 10, KN: Math.round(km * 10) / 10, angOMK: 90, angONK: 90, angMKN: 180 - angMON, angMON: angMON, angKMN: Math.round(alpha), sumKite: 180 });
    }
  }

  function toggleAxis(force) {
    showAxis = typeof force === "boolean" ? force : !showAxis;
    if (axisBtn) axisBtn.setAttribute("aria-pressed", String(showAxis));
    if (kit) paint(kit.setState({ showAxis: showAxis }));
  }

  function toggleChord(force) {
    showChord = typeof force === "boolean" ? force : !showChord;
    if (chordBtn) chordBtn.setAttribute("aria-pressed", String(showChord));
    if (kit) paint(kit.setState({ showChordMN: showChord }));
    if (showChord) setMethod(4);
  }

  function record() {
    var d = kit ? kit.reading() : lastReading;
    var lbl = labelFor(d);
    if (Math.abs(d.angMKN - 52) <= 1) testedPoleG = true;
    var row = {
      label: lbl,
      OK: d.OK,
      KM: d.KM,
      KN: d.KN,
      angMKN: d.angMKN,
      angMON: d.angMON,
      angKMN: d.angKMN,
      sumKite: d.sumKite
    };
    recorded.push(row);
    emit("l4:bench", row);
    setMethod(Math.min(4, recorded.length + 1));
    updateHint();
    checkDone();
    return row;
  }

  function reset() {
    recorded = [];
    testedPoleG = false;
    doneFired = false;
    showAxis = true;
    showChord = false;
    if (axisBtn) axisBtn.setAttribute("aria-pressed", "true");
    if (chordBtn) chordBtn.setAttribute("aria-pressed", "false");
    syncPresetBtns("tower-k");
    if (kit) {
      kit.action("reset");
      paint(kit.setState({ preset: "tower-k", showAxis: true, showChordMN: false }));
    } else {
      setPreset("tower-k");
    }
    setMethod(1);
    emit("l4:bench-reset", {});
    updateHint();
  }

  // Mount CircleTheorems2D
  if (canvas && window.CircleTheorems2D && window.paper) {
    try {
      kit = window.CircleTheorems2D.create({
        canvas: canvas,
        mode: "tangent-kite",
        preset: "oke-ado",
        r_m: 10,
        onChange: paint
      });
      kit.setState({ showAxis: true, showChordMN: false });
      paint(kit.reading());
    } catch (e) {
      kit = null;
      paint(lastReading);
    }
  } else {
    paint(lastReading);
  }

  presetBtns.forEach(function (b) {
    b.addEventListener("click", function () { setPreset(b.getAttribute("data-preset")); });
  });
  if (slider) {
    slider.addEventListener("input", function () { setOK(slider.value); });
  }
  if (axisBtn) axisBtn.addEventListener("click", function () { toggleAxis(); });
  if (chordBtn) chordBtn.addEventListener("click", function () { toggleChord(); });
  if (recBtn) recBtn.addEventListener("click", record);
  if (resetBtn) resetBtn.addEventListener("click", reset);

  window.StudyScenes.bench = {
    rect: function (part) {
      if (kit && kit.rect) return kit.rect(part);
      return canvas ? canvas.getBoundingClientRect() : new DOMRect(0, 0, 100, 100);
    },
    highlight: function (part) {
      if (kit && kit.highlight) kit.highlight(part);
    },
    preset: setPreset,
    setOK: setOK,
    toggleAxis: toggleAxis,
    toggleChord: toggleChord,
    record: record,
    reset: reset,
    reading: function () { return kit ? kit.reading() : lastReading; }
  };
})();
