/* Lesson 03 · 3D Meniscus Zoom (TitrationZoom `meniscus`) + optional guarded 2D Paper.js curve & meniscus panels.
   Emits `l03:zoom`. */
(function () {
  "use strict";
  var root = document.getElementById("zoom-stage");
  var canvas = document.getElementById("zoom-canvas");
  if (!root || !canvas) return;

  var emit = function (n, d) { document.dispatchEvent(new CustomEvent(n, { detail: d || {} })); };
  var $ = function (s) { return document.querySelector(s); };
  var readout = $("#zoom-readout");
  var indBtns = Array.prototype.slice.call(document.querySelectorAll("#zoom-ind [data-ind]"));

  if (typeof THREE === "undefined" || !window.TitrationZoom) {
    root.classList.add("no-webgl");
  } else {
    var small = root.clientWidth < 560;
    var kit = TitrationZoom.create({
      mode: "meniscus",
      indicator: "mo",
      labels: !small
    });

    var stage = window.SceneKit && SceneKit.createStage({
      root: root,
      canvas: canvas,
      fov: 32,
      pitch: 0.08,
      yaw: 0.22,
      portraitPitch: 0.04,
      onFrame: function (dt, t) {
        kit.update(dt, t);
      }
    });

    if (stage) {
      stage.rig.add(kit);
      if (stage.resize) stage.resize();
      stage.start();
    }

    function paintReadout() {
      if (!readout) return;
      var rows = kit.counters ? kit.counters() : (kit.reading() && kit.reading().rows) || [];
      readout.innerHTML = rows.slice(0, 4).map(function (pair, i) {
        return '<div' + (i === 0 ? ' class="hot"' : '') + '><span>' + pair[0] + "</span><b>" + pair[1] + "</b></div>";
      }).join("");
    }

    kit.on("state", function (r) {
      paintReadout();
      emit("l03:zoom", { mode: "meniscus", reading: r });
    });
    kit.on("done", function (r) {
      paintReadout();
      emit("l03:zoom", { mode: "meniscus", reading: r });
    });

    var dropBtn = $("#zoom-drop");
    if (dropBtn) dropBtn.addEventListener("click", function () { kit.action("addAcid", { n: 1 }); paintReadout(); });
    var backBtn = $("#zoom-back");
    if (backBtn) backBtn.addEventListener("click", function () { kit.action("addBase", { n: 1 }); paintReadout(); });
    var resetBtn = $("#zoom-reset");
    if (resetBtn) resetBtn.addEventListener("click", function () { kit.action("reset"); paintReadout(); });

    indBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        var ind = b.getAttribute("data-ind");
        kit.setState({ indicator: ind });
        indBtns.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        paintReadout();
      });
    });

    window.StudyScenes = window.StudyScenes || {};
    window.StudyScenes.zoom = {
      setMode: function (m) { kit.setMode(m || "meniscus"); paintReadout(); },
      reset: function () { kit.action("reset"); paintReadout(); },
      action: function (n, d) { var r = kit.action(n, d); paintReadout(); return r; },
      highlight: function (p) { if (kit.highlight) kit.highlight(p || null); },
      rect: function (p) {
        if (!stage) return null;
        var o = p && kit.parts && kit.parts[p];
        return stage.rectOf(o || kit, 10);
      },
      reading: function () { return kit.reading(); },
      kit: kit,
      stage: stage
    };

    paintReadout();
  }

  // Optional guarded 2D Paper.js panels (#zoom-curve-canvas and #zoom-reader-canvas)
  if (window.TitrationCurves2D && window.paper) {
    var curveCanvas = document.getElementById("zoom-curve-canvas");
    var curveSlider = document.getElementById("zoom-curve-slider");
    var curveOut = document.getElementById("zoom-curve-readout");
    if (curveCanvas) {
      try {
        var curveKit = TitrationCurves2D.create({ canvas: curveCanvas, scene: "curve", surface: "paper" });
        var updateCurve = function () {
          var u = curveSlider ? Number(curveSlider.value) / 100 : 0.5;
          curveKit.setState({ u: u });
          var rd = curveKit.reading();
          if (curveOut && rd && rd.rows) {
            curveOut.innerHTML = rd.rows.slice(0, 3).map(function (r) {
              return "<span><b>" + r[0] + ":</b> " + r[1] + "</span>";
            }).join(" · ");
          }
        };
        if (curveSlider) curveSlider.addEventListener("input", updateCurve);
        if (window.ResizeObserver) new ResizeObserver(function () { curveKit.resize(); }).observe(curveCanvas.parentElement);
        updateCurve();
      } catch (e) {}
    }

    var readerCanvas = document.getElementById("zoom-reader-canvas");
    var readerSlider = document.getElementById("zoom-eye-slider");
    var readerOut = document.getElementById("zoom-reader-readout");
    if (readerCanvas) {
      try {
        var readerKit = TitrationCurves2D.create({ canvas: readerCanvas, scene: "meniscus", surface: "paper" });
        var updateReader = function () {
          var u = readerSlider ? Number(readerSlider.value) / 100 : 0.5;
          readerKit.setState({ u: u });
          var rd = readerKit.reading();
          if (readerOut && rd && rd.rows) {
            readerOut.innerHTML = rd.rows.slice(0, 3).map(function (r) {
              return "<span><b>" + r[0] + ":</b> " + r[1] + "</span>";
            }).join(" · ");
          }
        };
        if (readerSlider) readerSlider.addEventListener("input", updateReader);
        if (window.ResizeObserver) new ResizeObserver(function () { readerKit.resize(); }).observe(readerCanvas.parentElement);
        updateReader();
      } catch (e) {}
    }
  }
})();
