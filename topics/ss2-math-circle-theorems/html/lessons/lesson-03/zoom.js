/* Lesson 03 · 2D Paper.js Two-Arc Proof & Concyclic Radial Zoom (#zoom-canvas)
   Wraps CircleTheorems2D mode "cyclic-proof". Exposes window.StudyScenes.zoom.
   Emits l3:zoom ({ mode, step, dRatio }). */
(function () {
  "use strict";
  var canvas = document.getElementById("zoom-canvas");
  if (!canvas) return;

  var emit = function (n, d) { document.dispatchEvent(new CustomEvent(n, { detail: d || {} })); };

  var modeBtns = Array.prototype.slice.call(document.querySelectorAll("[data-zmode]"));
  var stepBtns = Array.prototype.slice.call(document.querySelectorAll("[data-zstep]"));
  var proofBar = document.getElementById("zoom-proof-bar");
  var concyclicBar = document.getElementById("zoom-concyclic-bar");
  var slider = document.getElementById("zoom-dr-slider");
  var sliderVal = document.getElementById("zoom-dr-val");
  var caption = document.getElementById("zoom-caption");

  var cP = document.getElementById("z-c-p");
  var cR = document.getElementById("z-c-r");
  var c2P = document.getElementById("z-c-2p");
  var c2R = document.getElementById("z-c-2r");
  var cSum = document.getElementById("z-c-sum");
  var cDR = document.getElementById("z-c-dr");

  var curMode = "proof";
  var curStep = 1;
  var curDR = 1.0;

  function paintCounters(d) {
    if (!d) return;
    if (cP) cP.textContent = d.angP + "°";
    if (cR) cR.textContent = d.angR + "°";
    if (c2P) c2P.textContent = (2 * d.angP) + "°";
    if (c2R) c2R.textContent = (2 * d.angR) + "°";
    if (cSum) cSum.textContent = d.sumPR + "°";
    if (cDR) cDR.textContent = (d.dRatio != null ? Number(d.dRatio).toFixed(2) : "1.00");
    if (caption && d.caption) caption.textContent = d.caption;
    if (slider && d.dRatio != null && curMode === "concyclic") {
      slider.value = String(d.dRatio);
      if (sliderVal) sliderVal.textContent = "d / r = " + Number(d.dRatio).toFixed(2);
    }
  }

  function syncUI() {
    modeBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-zmode") === curMode));
    });
    stepBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", String(+b.getAttribute("data-zstep") === curStep));
    });
    if (proofBar) proofBar.hidden = (curMode !== "proof");
    if (concyclicBar) concyclicBar.hidden = (curMode !== "concyclic");
  }

  var kit = null;
  if (window.CircleTheorems2D && typeof window.CircleTheorems2D.create === "function") {
    kit = window.CircleTheorems2D.create({
      canvas: canvas,
      mode: "cyclic-proof",
      preset: "oke-ado",
      r_m: 10,
      onChange: function (reading) {
        paintCounters(reading);
      }
    });
  } else {
    paintCounters({ angP: 76, angR: 104, sumPR: 180, dRatio: 1.0, caption: "Step 1: Join OQ and OS." });
  }

  function setSubMode(m) {
    curMode = m === "concyclic" ? "concyclic" : "proof";
    syncUI();
    if (kit) {
      var d = kit.setState({ subMode: curMode, step: curStep, dRatio: curDR });
      paintCounters(d);
    }
    emit("l3:zoom", { mode: curMode, step: curStep, dRatio: curDR });
  }

  function setStep(s) {
    curMode = "proof";
    curStep = Math.max(1, Math.min(3, +s || 1));
    syncUI();
    if (kit) {
      var d = kit.setState({ subMode: "proof", step: curStep });
      paintCounters(d);
    }
    emit("l3:zoom", { mode: curMode, step: curStep, dRatio: 1.0 });
  }

  function setRatio(r) {
    curMode = "concyclic";
    curDR = Math.max(0.0, Math.min(1.45, Number(r)));
    if (slider) slider.value = String(curDR);
    if (sliderVal) sliderVal.textContent = "d / r = " + curDR.toFixed(2);
    syncUI();
    if (kit) {
      var d = kit.setState({ subMode: "concyclic", dRatio: curDR });
      paintCounters(d);
    }
    emit("l3:zoom", { mode: curMode, step: curStep, dRatio: curDR });
  }

  modeBtns.forEach(function (b) {
    b.addEventListener("click", function () { setSubMode(b.getAttribute("data-zmode")); });
  });
  stepBtns.forEach(function (b) {
    b.addEventListener("click", function () { setStep(+b.getAttribute("data-zstep")); });
  });
  if (slider) {
    slider.addEventListener("input", function () { setRatio(parseFloat(slider.value)); });
  }

  syncUI();
  if (kit) paintCounters(kit.reading());

  window.StudyScenes = window.StudyScenes || {};
  window.StudyScenes.zoom = {
    rect: function (partId) { return kit ? kit.rect(partId) : canvas.getBoundingClientRect(); },
    highlight: function (partId) { if (kit) kit.highlight(partId || null); },
    setMode: setSubMode,
    setStep: setStep,
    setRatio: setRatio,
    reading: function () { return kit ? kit.reading() : null; }
  };
})();
