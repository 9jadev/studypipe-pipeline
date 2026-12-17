/* Lesson 06 · 3D Concept Zoom (window.StudyScenes.zoom): parallax, air bubble in jet, and wet burette wall.
   Wraps TitrationZoom in `parallax` mode + optional guarded 2D TitrationCurves2D `curve` panel.
   Emits `l06:zoom` on state changes. */
(function () {
  "use strict";
  if (!window.SceneKit || typeof THREE === "undefined") return;

  var root = document.getElementById("zoom-stage");
  var canvas = document.getElementById("zoom-canvas");
  if (!root || !canvas) return;

  var zoom = null;
  var state = { eye: 0, bubble: false, wet: false };

  function emit(name, detail) {
    document.dispatchEvent(new CustomEvent(name, { detail: detail || {} }));
  }

  if (window.TitrationZoom) {
    zoom = TitrationZoom.create({
      mode: "parallax",
      eye: 0,
      bubble: false,
      wet: false,
      onEvent: function (ev) {
        if (ev === "done" || ev === "state" || ev === "reset") {
          updateReadout();
        }
      }
    });
  } else {
    zoom = new THREE.Group();
    var fb = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 0.4, 16),
      new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.4 })
    );
    fb.position.y = 0.25;
    zoom.add(fb);
  }

  function frame(dt, t) {
    if (zoom && zoom.update) zoom.update(dt, t);
  }

  var stage = SceneKit.createStage({
    root: root,
    canvas: canvas,
    fov: 38,
    target: new THREE.Vector3(0.2, 3.0, 0.9),
    pitch: 0.08,
    yaw: 0.95,
    distance: 8.0,
    minHeight: 300,
    maxHeight: 420,
    onFrame: frame,
    autoFit: false,
    portraitPitch: 0
  });

  if (stage) {
    stage.rig.add(zoom);
    var frameZoom = function () {
      if (!stage || !zoom.viewFor) return;
      var v = zoom.viewFor("all");
      if (!v || !v.target || !isFinite(v.target[0]) || !isFinite(v.target[1]) || !isFinite(v.target[2])) return;
      stage.target.set(v.target[0], v.target[1], v.target[2]);
      var tRad = Math.tan(THREE.MathUtils.degToRad(stage.camera.fov) / 2);
      var span = v.size ? Math.max(v.size[0], v.size[1]) * 1.15 : 2 * (v.dist || 8.0) * tRad;
      stage.fitHeight = span;
      stage.fitWidth = span * 0.9;
      if (v.pitch != null) stage.pitch = v.pitch;
      if (v.yaw != null) stage.yaw = v.yaw;
      stage.resize();
    };
    requestAnimationFrame(function () { setTimeout(frameZoom, 60); });
    stage.start();
  }

  var roEl = document.getElementById("zoom-readout");
  var hintEl = document.getElementById("zoom-hint");
  var eyeBtns = Array.prototype.slice.call(document.querySelectorAll("[data-eye]"));
  var btnBubble = document.getElementById("zoom-bubble");
  var btnWet = document.getElementById("zoom-wet");
  var btnFlush = document.getElementById("zoom-flush");
  var btnReset = document.getElementById("zoom-reset");

  function updateReadout() {
    var r = (zoom && zoom.reading) ? zoom.reading() : null;
    var rows = (r && r.rows) ? r.rows : [
      ["You read", "20.00 cm³"],
      ["True", "20.00 cm³"],
      ["Error", "0.00 cm³"],
      ["Eye", "level"]
    ];
    if (roEl) {
      roEl.innerHTML = rows.slice(0, 4).map(function (pair) {
        var hot = pair[0] === "Error" && pair[1] !== "0.00 cm³" ? ' class="hot"' : "";
        return "<div" + hot + "><span>" + pair[0] + "</span><b>" + pair[1] + "</b></div>";
      }).join("");
    }
    if (hintEl && r) {
      if (r.position === "above") {
        hintEl.textContent = "Eye above: line of sight hits the scale higher up (smaller number), so you read LOW.";
      } else if (r.position === "below") {
        hintEl.textContent = "Eye below: line of sight hits the scale lower down (larger number), so you read HIGH.";
      } else if (state.bubble) {
        hintEl.textContent = "Air bubble in jet: tap Flush jet to push it out before taking an initial reading.";
      } else if (state.wet) {
        hintEl.textContent = "Wet burette wall: water film dilutes the acid, so more volume is needed.";
      } else {
        hintEl.textContent = "Eye level with the bottom of the meniscus: true reading with zero parallax error.";
      }
    }
  }

  function syncButtons() {
    eyeBtns.forEach(function (b) {
      var val = parseFloat(b.getAttribute("data-eye"));
      b.setAttribute("aria-pressed", String(Math.abs(val - state.eye) < 0.05));
    });
    if (btnBubble) btnBubble.setAttribute("aria-pressed", String(!!state.bubble));
    if (btnWet) btnWet.setAttribute("aria-pressed", String(!!state.wet));
  }

  function applyState(patch, quiet) {
    if (patch.eye != null) state.eye = +patch.eye;
    if (patch.bubble != null) state.bubble = !!patch.bubble;
    if (patch.wet != null) state.wet = !!patch.wet;
    if (zoom && zoom.setState) {
      zoom.setState({ mode: "parallax", eye: state.eye, bubble: state.bubble, wet: state.wet });
    }
    syncButtons();
    updateReadout();
    if (!quiet) {
      emit("l06:zoom", { mode: "parallax", eye: state.eye, bubble: state.bubble, wet: state.wet });
    }
  }

  eyeBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      applyState({ eye: parseFloat(b.getAttribute("data-eye")) });
    });
  });
  if (btnBubble) {
    btnBubble.addEventListener("click", function () {
      applyState({ bubble: !state.bubble });
    });
  }
  if (btnWet) {
    btnWet.addEventListener("click", function () {
      applyState({ wet: !state.wet });
    });
  }
  if (btnFlush) {
    btnFlush.addEventListener("click", function () {
      if (zoom && zoom.action) zoom.action("flush");
      state.bubble = false;
      syncButtons();
      updateReadout();
      emit("l06:zoom", { mode: "parallax", action: "flush" });
    });
  }
  if (btnReset) {
    btnReset.addEventListener("click", function () {
      state = { eye: 0, bubble: false, wet: false };
      if (zoom && zoom.action) zoom.action("reset");
      syncButtons();
      updateReadout();
      emit("l06:zoom", { mode: "parallax", action: "reset" });
    });
  }

  syncButtons();
  updateReadout();

  /* Optional guarded 2D Paper.js titration curve panel (#zoom-curve-canvas) */
  var curveCanvas = document.getElementById("zoom-curve-canvas");
  var curveKit = null;
  if (curveCanvas && window.TitrationCurves2D && window.paper) {
    try {
      curveKit = TitrationCurves2D.create({ canvas: curveCanvas, scene: "curve" });
      curveKit.setState({ u: 0.5 });
      var curveSlider = document.getElementById("zoom-curve-slider");
      var curveRead = document.getElementById("zoom-curve-read");
      function updateCurve2D(u) {
        curveKit.setState({ u: u });
        var rd = curveKit.reading ? curveKit.reading() : null;
        if (curveRead && rd && rd.rows) {
          curveRead.textContent = rd.rows.slice(0, 2).map(function (r) { return r[0] + ": " + r[1]; }).join(" · ");
        }
      }
      if (curveSlider) {
        curveSlider.addEventListener("input", function () {
          updateCurve2D(parseFloat(curveSlider.value));
        });
      }
      updateCurve2D(0.5);
      window.addEventListener("resize", function () {
        if (curveKit && curveKit.resize) curveKit.resize();
      });
    } catch (e) {
      curveKit = null;
    }
  }
  if (!curveKit) {
    var cw = document.getElementById("zoom-curve-wrap");
    if (cw) cw.classList.add("l06-off");
  }

  window.StudyScenes = window.StudyScenes || {};
  window.StudyScenes.zoom = {
    rect: function (partId) {
      if (!partId || !zoom || !zoom.parts || !zoom.parts[partId]) return stage.rect();
      return stage.rectOf(zoom.parts[partId]);
    },
    highlight: function (partId, on) {
      if (!zoom || !zoom.highlight) return;
      zoom.highlight(on === false ? null : partId);
    },
    setMode: function () {},
    setEye: function (e) { applyState({ eye: e }); },
    setBubble: function (b) { applyState({ bubble: !!b }); },
    setWet: function (w) { applyState({ wet: !!w }); },
    flush: function () { if (btnFlush) btnFlush.click(); },
    reset: function () { if (btnReset) btnReset.click(); }
  };
})();
