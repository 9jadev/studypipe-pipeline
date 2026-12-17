/* Lesson 07 · 2D Paper.js Auxiliary-Line & Proof-Rider Clinic Zoom (window.StudyScenes.zoom)
   Wraps window.CircleTheorems2D in mode: "auxiliary-clinic". */
(function () {
  "use strict";

  var canvas = document.getElementById("zoom-canvas");
  if (!canvas) return;

  var emit = function (name, detail) { document.dispatchEvent(new CustomEvent(name, { detail: detail || {} })); };

  var subBtns = Array.prototype.slice.call(document.querySelectorAll("#zoom-submodes button[data-sub]"));
  var auxBtn = document.getElementById("zoom-aux-btn");
  var resetBtn = document.getElementById("zoom-reset");
  var captionEl = document.getElementById("zoom-caption");
  var cAux = document.getElementById("zc-aux");
  var cTri = document.getElementById("zc-tri");
  var cQuad = document.getElementById("zc-quad");
  var cSteps = document.getElementById("zc-steps");

  var kit = null;

  function syncZoom(r) {
    if (!r) return;
    if (cAux) cAux.textContent = String(r.auxCount != null ? r.auxCount : 0);
    if (cTri) cTri.textContent = String(r.trianglesUnlocked != null ? r.trianglesUnlocked : 0);
    if (cQuad) cQuad.textContent = String(r.cyclicQuads != null ? r.cyclicQuads : 0);
    if (cSteps) cSteps.textContent = r.counters && r.counters["Steps verified"] ? r.counters["Steps verified"] : (r.auxLines ? "3 / 3" : "0 / 3");
    if (captionEl) captionEl.textContent = r.caption || "";
    if (auxBtn) {
      auxBtn.setAttribute("aria-pressed", String(!!r.auxLines));
      auxBtn.textContent = r.auxLines ? "✓ Auxiliary Lines Added" : "+ Add Auxiliary Lines";
    }
    subBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-sub") === r.subMode));
    });
  }

  if (window.CircleTheorems2D && typeof window.paper !== "undefined") {
    kit = window.CircleTheorems2D.create({
      canvas: canvas,
      mode: "auxiliary-clinic",
      r_m: 10,
      onChange: function (r) { syncZoom(r); }
    });
    syncZoom(kit.reading());
  } else {
    var fb = document.querySelector("#zoom-stage .stage-fallback");
    if (fb) fb.style.display = "flex";
  }

  subBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      if (!kit) return;
      var sub = b.getAttribute("data-sub");
      kit.setState({ subMode: sub, auxLines: false });
      emit("l7:zoom", { mode: "auxiliary-clinic", subMode: sub, auxLines: false });
    });
  });

  if (auxBtn) {
    auxBtn.addEventListener("click", function () {
      if (!kit) return;
      kit.action("toggleAux");
      var r = kit.reading();
      emit("l7:zoom", { mode: "auxiliary-clinic", subMode: r.subMode, auxLines: r.auxLines });
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      if (!kit) return;
      kit.setState({ subMode: "intersecting", auxLines: false });
      emit("l7:zoom", { mode: "auxiliary-clinic", subMode: "intersecting", auxLines: false });
    });
  }

  window.StudyScenes = window.StudyScenes || {};
  window.StudyScenes.zoom = {
    rect: function (part) {
      return kit ? kit.rect(part) : canvas.getBoundingClientRect();
    },
    highlight: function (part) {
      if (kit) kit.highlight(part);
    },
    setSubMode: function (sub) {
      if (!kit) return;
      kit.setState({ subMode: sub });
      var r = kit.reading();
      emit("l7:zoom", { mode: "auxiliary-clinic", subMode: r.subMode, auxLines: r.auxLines });
    },
    toggleAux: function (force) {
      if (!kit) return;
      if (typeof force === "boolean") kit.setState({ auxLines: force });
      else kit.action("toggleAux");
      var r = kit.reading();
      emit("l7:zoom", { mode: "auxiliary-clinic", subMode: r.subMode, auxLines: r.auxLines });
    },
    reset: function () {
      if (resetBtn) resetBtn.click();
    },
    reading: function () { return kit ? kit.reading() : null; }
  };
})();
