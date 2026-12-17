/* Lesson 03 · 2D Paper.js Cyclic Quadrilateral Virtual Bench (#bench-canvas)
   Wraps CircleTheorems2D mode "cyclic-quad". Exposes window.StudyScenes.bench.
   Emits l3:bench (per recorded trial) and l3:bench-done (after testing cyclic, exterior, and trap). */
(function () {
  "use strict";
  var canvas = document.getElementById("bench-canvas");
  if (!canvas) return;

  var emit = function (n, d) { document.dispatchEvent(new CustomEvent(n, { detail: d || {} })); };

  // DOM readouts
  var rP = document.getElementById("b-angP");
  var rR = document.getElementById("b-angR");
  var rSum = document.getElementById("b-sumPR");
  var rExt = document.getElementById("b-extSRT");
  var rStatus = document.getElementById("b-status");
  var rHint = document.getElementById("bench-hint");

  // Controls
  var presetBtns = Array.prototype.slice.call(document.querySelectorAll("[data-preset]"));
  var btnExtend = document.getElementById("btn-extend-qr");
  var btnDiag = document.getElementById("btn-show-diag");
  var btnRecord = document.getElementById("btn-record");
  var btnReset = document.getElementById("btn-reset");

  var state = {
    preset: "oke-ado",
    extendQR: false,
    showDiagonals: false,
    trapO: false
  };
  var tested = { cyclic: false, exterior: false, trap: false };
  var doneFired = false;

  function presetLabel(p) {
    if (p === "diameter") return "Diameter PQ";
    if (p === "trap-pxoy") return "Non-Cyclic Trap PXOY";
    if (p === "rotated") return "Rotated Rim Quad";
    return "Oke-Ado Canopy";
  }

  function updateReadout(d) {
    if (!d) return;
    if (rP) rP.textContent = d.angP + "°";
    if (rR) rR.textContent = d.angR + "°";
    if (rSum) {
      rSum.textContent = d.sumPR + "°";
      if (rSum.parentElement) rSum.parentElement.classList.toggle("is-bad", !d.isCyclic);
    }
    if (rExt) {
      rExt.textContent = (d.trapO || !state.extendQR) ? "—" : (d.extSRT + "°");
    }
    if (rStatus) {
      rStatus.textContent = d.isCyclic ? "CYCLIC ✓" : "NOT CYCLIC ✗ (at O)";
      rStatus.classList.toggle("ok", !!d.isCyclic);
      rStatus.classList.toggle("bad", !d.isCyclic);
    }
    if (rHint) {
      rHint.textContent = d.trapO
        ? "Trap active: O sits at the centre, so ∠XPY + ∠XOY = " + d.sumPR + "° ≠ 180°."
        : (state.extendQR
          ? "Ray QR extended to T: exterior ∠SRT (" + d.extSRT + "°) matches opposite interior ∠P (" + d.angP + "°)."
          : "Drag P, Q, R, or S along the rim: ∠P + ∠R stays locked at 180° (∠Q + ∠S = " + (d.sumQS || 180) + "°).");
    }
  }

  function syncButtons() {
    presetBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-preset") === state.preset));
    });
    if (btnExtend) {
      btnExtend.setAttribute("aria-pressed", String(state.extendQR));
      btnExtend.disabled = state.trapO;
    }
    if (btnDiag) {
      btnDiag.setAttribute("aria-pressed", String(state.showDiagonals));
      btnDiag.disabled = state.trapO;
    }
  }

  function markMethod(idx) {
    var el = document.getElementById("m" + idx);
    if (el) el.classList.add("done");
  }

  function checkMilestone() {
    if (tested.cyclic && tested.exterior && tested.trap && !doneFired) {
      doneFired = true;
      emit("l3:bench-done", { tested: tested });
    }
  }

  var kit = null;
  if (window.CircleTheorems2D && typeof window.CircleTheorems2D.create === "function") {
    kit = window.CircleTheorems2D.create({
      canvas: canvas,
      mode: "cyclic-quad",
      preset: "oke-ado",
      r_m: 10,
      onChange: function (reading) {
        updateReadout(reading);
        if (reading && reading.isCyclic) {
          tested.cyclic = true;
          markMethod(1);
        }
      }
    });
  } else {
    updateReadout({ angP: 76, angR: 104, sumPR: 180, sumQS: 180, extSRT: 76, isCyclic: true, trapO: false });
  }

  function setPreset(name) {
    state.preset = name;
    state.trapO = (name === "trap-pxoy");
    if (name === "diameter") {
      state.extendQR = true;
      tested.exterior = true;
      markMethod(2);
      markMethod(3);
    } else if (name === "trap-pxoy") {
      state.extendQR = false;
      tested.trap = true;
      markMethod(4);
    } else {
      tested.cyclic = true;
      markMethod(1);
    }
    syncButtons();
    if (kit) {
      var d = kit.setState({ preset: name, extendQR: state.extendQR, showDiagonals: state.showDiagonals, trapO: state.trapO });
      updateReadout(d);
    }
    checkMilestone();
  }

  function toggleExtend(force) {
    if (state.trapO) return;
    state.extendQR = (typeof force === "boolean") ? force : !state.extendQR;
    if (state.extendQR) {
      tested.exterior = true;
      markMethod(2);
    }
    syncButtons();
    if (kit) updateReadout(kit.setState({ extendQR: state.extendQR }));
    checkMilestone();
  }

  function toggleDiagonals(force) {
    if (state.trapO) return;
    state.showDiagonals = (typeof force === "boolean") ? force : !state.showDiagonals;
    syncButtons();
    if (kit) updateReadout(kit.setState({ showDiagonals: state.showDiagonals }));
  }

  function recordTrial() {
    var d = kit ? kit.reading() : { angP: 76, angR: 104, sumPR: 180, extSRT: 76, isCyclic: true, trapO: false };
    if (d.trapO) { tested.trap = true; markMethod(4); }
    else { tested.cyclic = true; markMethod(1); if (state.extendQR) { tested.exterior = true; markMethod(2); } }
    emit("l3:bench", {
      setup: presetLabel(state.preset) + (state.extendQR && !d.trapO ? " (+QR→T)" : ""),
      angP: d.angP,
      angR: d.angR,
      sumPR: d.sumPR,
      extSRT: (d.trapO || !state.extendQR) ? null : d.extSRT,
      isCyclic: !!d.isCyclic
    });
    checkMilestone();
  }

  function resetBench() {
    state.preset = "oke-ado";
    state.extendQR = false;
    state.showDiagonals = false;
    state.trapO = false;
    syncButtons();
    if (kit) {
      kit.action("reset");
      updateReadout(kit.setState({ preset: "oke-ado", extendQR: false, showDiagonals: false, trapO: false }));
    }
    emit("l3:bench-reset", {});
  }

  presetBtns.forEach(function (b) {
    b.addEventListener("click", function () { setPreset(b.getAttribute("data-preset")); });
  });
  if (btnExtend) btnExtend.addEventListener("click", function () { toggleExtend(); });
  if (btnDiag) btnDiag.addEventListener("click", function () { toggleDiagonals(); });
  if (btnRecord) btnRecord.addEventListener("click", recordTrial);
  if (btnReset) btnReset.addEventListener("click", resetBench);

  syncButtons();
  if (kit) updateReadout(kit.reading());

  window.StudyScenes = window.StudyScenes || {};
  window.StudyScenes.bench = {
    rect: function (partId) { return kit ? kit.rect(partId) : canvas.getBoundingClientRect(); },
    highlight: function (partId) { if (kit) kit.highlight(partId || null); },
    setPreset: setPreset,
    toggleExtend: toggleExtend,
    toggleDiagonals: toggleDiagonals,
    record: recordTrial,
    reset: resetBench,
    reading: function () { return kit ? kit.reading() : null; }
  };
})();
