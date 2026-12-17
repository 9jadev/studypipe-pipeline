/* Lesson 05 · 2D Paper.js Alternate-Segment Lab Bench (window.StudyScenes.bench).
   Wraps CircleTheorems2D in mode "alt-segment" with live derive() readouts, sweep triggers,
   diameter helper toggle, and method-card progress tracking. */
(function () {
  "use strict";

  var canvas = document.getElementById("bench-canvas");
  var stage = document.getElementById("bench-stage");
  if (!canvas || !stage) return;

  var readoutEl = document.getElementById("bench-readout");
  var hintEl = document.getElementById("bench-hint");
  var presetWrap = document.getElementById("bench-preset");
  var btnAcute = document.getElementById("bench-sweep-acute");
  var btnObtuse = document.getElementById("bench-sweep-obtuse");
  var btnDiam = document.getElementById("bench-diam");
  var btnRecord = document.getElementById("bench-record");
  var btnReset = document.getElementById("bench-reset");

  var emit = function (n, d) { document.dispatchEvent(new CustomEvent(n, { detail: d || {} })); };
  var toast = function (m) { if (window.LessonKit && window.LessonKit.toast) window.LessonKit.toast(m); };

  var kit = null;
  var currentPreset = "truss-64";
  var showDiam = false;
  var didAcute = false;
  var didObtuse = false;
  var recorded = 0;
  var doneFired = false;
  var presetLabels = {
    "truss-64": "Oke-Ado 64°",
    "steep-48": "Steep 48°",
    "shallow-25": "Shallow 25°"
  };

  function fallbackReading() {
    return {
      angUMP: 64, angTMP: 116, angMRP: 64, angMSP: 116,
      diffAlt: 0, sumOpp: 180
    };
  }

  function updateMethodCards() {
    var m1 = document.getElementById("m1");
    var m2 = document.getElementById("m2");
    var m3 = document.getElementById("m3");
    var m4 = document.getElementById("m4");
    var steps = [
      { el: m1, done: didAcute || didObtuse || recorded > 0 },
      { el: m2, done: didAcute },
      { el: m3, done: didObtuse },
      { el: m4, done: recorded >= 3 }
    ];
    var foundNow = false;
    steps.forEach(function (s) {
      if (!s.el) return;
      s.el.classList.toggle("done", s.done);
      var isNow = !s.done && !foundNow;
      if (isNow) foundNow = true;
      s.el.classList.toggle("now", isNow);
    });
  }

  function renderReadout(d) {
    if (!d) d = fallbackReading();
    if (readoutEl) {
      readoutEl.innerHTML =
        '<div class="hot"><span>∠UMP (tan)</span><b>' + d.angUMP + '°</b></div>' +
        '<div><span>∠MRP (opp)</span><b>' + d.angMRP + '°</b></div>' +
        '<div><span>∠MSP (same)</span><b>' + d.angMSP + '°</b></div>' +
        '<div><span>∠TMP (obt)</span><b>' + d.angTMP + '°</b></div>';
    }
    if (hintEl) {
      var sweeps = (didAcute ? 1 : 0) + (didObtuse ? 1 : 0);
      hintEl.textContent =
        "Diff |∠UMP−∠MRP| = " + Math.abs(d.diffAlt || 0) + "° · Sum ∠MRP+∠MSP = " + (d.sumOpp || 180) +
        "° · Sweeps " + sweeps + "/2 · Recorded " + recorded + "/3";
    }
    updateMethodCards();
  }

  function checkDone() {
    if (!doneFired && didAcute && didObtuse && recorded >= 3) {
      doneFired = true;
      emit("l5:bench-done", { recorded: recorded, didAcute: didAcute, didObtuse: didObtuse });
      toast("Lab complete! Both sweeps verified and 3 chord angles recorded.");
    }
  }

  if (window.CircleTheorems2D && window.paper) {
    try {
      kit = window.CircleTheorems2D.create({
        canvas: canvas,
        mode: "alt-segment",
        preset: "truss-64",
        r_m: 10,
        onChange: function (reading) { renderReadout(reading); }
      });
      stage.classList.add("is-ready");
    } catch (err) {
      kit = null;
    }
  }
  renderReadout(kit ? kit.reading() : fallbackReading());

  function setPreset(name) {
    currentPreset = name || "truss-64";
    if (presetWrap) {
      Array.prototype.forEach.call(presetWrap.querySelectorAll("button[data-preset]"), function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-preset") === currentPreset));
      });
    }
    if (kit) kit.setState({ preset: currentPreset });
    renderReadout(kit ? kit.reading() : fallbackReading());
  }

  function sweepAcute() {
    didAcute = true;
    if (kit) kit.action("sweepAcute");
    renderReadout(kit ? kit.reading() : fallbackReading());
    checkDone();
  }

  function sweepObtuse() {
    didObtuse = true;
    if (kit) kit.action("sweepObtuse");
    renderReadout(kit ? kit.reading() : fallbackReading());
    checkDone();
  }

  function toggleDiam(force) {
    showDiam = typeof force === "boolean" ? force : !showDiam;
    if (btnDiam) btnDiam.setAttribute("aria-pressed", String(showDiam));
    if (kit) kit.setState({ showDiamMD: showDiam });
  }

  function record() {
    var d = kit ? kit.reading() : fallbackReading();
    recorded++;
    var label = presetLabels[currentPreset] || ("Custom " + d.angUMP + "°");
    if (d.angUMP !== 64 && currentPreset === "truss-64") label = "Dragged " + d.angUMP + "°";
    else if (d.angUMP !== 48 && currentPreset === "steep-48") label = "Dragged " + d.angUMP + "°";
    else if (d.angUMP !== 25 && currentPreset === "shallow-25") label = "Dragged " + d.angUMP + "°";
    emit("l5:bench", {
      trial: recorded,
      label: label,
      angUMP: d.angUMP,
      angMRP: d.angMRP,
      angMSP: d.angMSP,
      angTMP: d.angTMP,
      diffAlt: d.diffAlt || 0,
      sumOpp: d.sumOpp || 180
    });
    renderReadout(d);
    checkDone();
  }

  function reset() {
    didAcute = false;
    didObtuse = false;
    recorded = 0;
    doneFired = false;
    showDiam = false;
    currentPreset = "truss-64";
    if (btnDiam) btnDiam.setAttribute("aria-pressed", "false");
    if (presetWrap) {
      Array.prototype.forEach.call(presetWrap.querySelectorAll("button[data-preset]"), function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-preset") === "truss-64"));
      });
    }
    if (kit) kit.action("reset");
    emit("l5:bench-reset", {});
    renderReadout(kit ? kit.reading() : fallbackReading());
  }

  if (presetWrap) {
    presetWrap.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-preset]");
      if (b) setPreset(b.getAttribute("data-preset"));
    });
  }
  if (btnAcute) btnAcute.addEventListener("click", sweepAcute);
  if (btnObtuse) btnObtuse.addEventListener("click", sweepObtuse);
  if (btnDiam) btnDiam.addEventListener("click", function () { toggleDiam(); });
  if (btnRecord) btnRecord.addEventListener("click", record);
  if (btnReset) btnReset.addEventListener("click", reset);

  window.StudyScenes = window.StudyScenes || {};
  window.StudyScenes.bench = {
    rect: function (partId) {
      if (kit && kit.rect) return kit.rect(partId);
      var r = canvas.getBoundingClientRect();
      return { x: r.left, y: r.top, left: r.left, top: r.top, width: r.width, height: r.height, right: r.right, bottom: r.bottom };
    },
    highlight: function (partId) {
      if (kit && kit.highlight) kit.highlight(partId || null);
    },
    setPreset: setPreset,
    sweepAcute: sweepAcute,
    sweepObtuse: sweepObtuse,
    toggleDiam: toggleDiam,
    record: record,
    reset: reset,
    reading: function () { return kit ? kit.reading() : fallbackReading(); },
    action: function (name, payload) {
      if (name === "sweepAcute") sweepAcute();
      else if (name === "sweepObtuse") sweepObtuse();
      else if (name === "preset") setPreset(payload);
      else if (name === "diam") toggleDiam(payload);
      else if (name === "record") record();
      else if (name === "reset") reset();
      else if (kit && kit.action) kit.action(name, payload);
    }
  };
})();
