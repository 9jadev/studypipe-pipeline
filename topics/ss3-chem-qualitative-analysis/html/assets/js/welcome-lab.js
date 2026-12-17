/* ==========================================================
   StudyPipe · Welcome Hub 3D Hero Lab (window.StudyLab)
   Uses AnalysisBench on #lab-canvas; HUD modes preliminary / cations-basic / anions / gases.
   ========================================================== */
(function () {
  "use strict";
  var root = document.getElementById("lab");
  var canvas = document.getElementById("lab-canvas");
  if (!root || !canvas) return;
  var fallback = document.getElementById("lab-fallback");
  var small = root.clientWidth < 560;

  var state = { mode: "preliminary", sample: "a" };
  var kit = window.AnalysisBench ? AnalysisBench.create({ mode: state.mode, sample: state.sample, cation: "ca", anion: "so4", gas: "co2" }) : null;
  var stage = (typeof THREE !== "undefined") && window.SceneKit && SceneKit.createStage({
    root: canvas.parentElement || root, canvas: canvas, fov: 32, target: new THREE.Vector3(0, 0.75, 0), pitch: 0.12, yaw: 0.0,
    minYaw: -0.7, maxYaw: 0.7, minHeight: 280, maxHeight: 420, adaptiveHeight: false, portraitPitch: 0.14, fitMarginX: 0.96, fitMarginY: 0.94,
    onFrame: function (dt, t) { if (kit && kit.update) kit.update(dt, t); }
  });
  if (stage && kit) { stage.rig.add(kit); stage.start(); }
  else { if (fallback) fallback.hidden = false; root.classList.add("no-webgl"); }

  var modeEl = document.getElementById("hud-mode"), sampleEl = document.getElementById("hud-sample"),
      testEl = document.getElementById("hud-test"), obsEl = document.getElementById("hud-obs"), info = document.getElementById("lab-info");
  var MODE_LABEL = { preliminary: "Preliminary", "cations-basic": "Cations", anions: "Anions", gases: "Gases" };
  var SAMPLE_LABEL = { a: "A borehole", b: "B drainage", c: "C powder", d: "D control", e: "E well" };

  function paint(r) {
    if (!r) return;
    if (modeEl) modeEl.textContent = MODE_LABEL[state.mode] || state.mode;
    if (sampleEl) sampleEl.textContent = SAMPLE_LABEL[state.sample] || state.sample;
    if (testEl) testEl.textContent = state.mode === "preliminary" ? "flame / heat" : state.mode === "anions" ? "BaCl₂ / AgNO₃" : state.mode === "gases" ? "gas test" : "NaOH / NH₃";
    if (obsEl) obsEl.textContent = (r.observation || "—");
    if (info) info.textContent = r.observation + " · " + r.inference;
  }
  function sync() {
    document.querySelectorAll("[data-mode]").forEach(function (b) { b.setAttribute("aria-selected", String(b.getAttribute("data-mode") === state.mode)); });
    document.querySelectorAll("[data-sample]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-sample") === state.sample)); });
  }
  document.querySelectorAll("[data-mode]").forEach(function (b) {
    b.addEventListener("click", function () {
      state.mode = b.getAttribute("data-mode");
      if (kit) kit.setState({ mode: state.mode, sample: state.sample });
      sync(); paint(kit ? kit.reading() : null);
    });
  });
  document.querySelectorAll("[data-sample]").forEach(function (b) {
    b.addEventListener("click", function () {
      state.sample = b.getAttribute("data-sample");
      if (kit) kit.setState({ sample: state.sample });
      sync(); paint(kit ? kit.reading() : null);
    });
  });
  var run = document.getElementById("lab-run");
  if (run) run.addEventListener("click", function () {
    if (kit) {
      var r = kit.action("test", { mode: state.mode, sample: state.sample });
      paint(r);
      document.dispatchEvent(new CustomEvent("lab:result", { detail: { observation: r.observation, inference: r.inference, mode: state.mode, sample: state.sample } }));
    }
  });
  var reset = document.getElementById("lab-reset");
  if (reset) reset.addEventListener("click", function () { if (kit) { var r = kit.reset(); paint(r); } });
  sync(); paint(kit ? kit.reading() : null);
  window.StudyLab = {
    kit: kit, stage: stage,
    reading: function () { return kit ? kit.reading() : null; },
    setMode: function (m) { state.mode = m; if (kit) kit.setState({ mode: m }); sync(); paint(kit ? kit.reading() : null); },
    setSample: function (s) { state.sample = s; if (kit) kit.setState({ sample: s }); sync(); paint(kit ? kit.reading() : null); },
    run: function () { if (kit) paint(kit.action("test", { mode: state.mode, sample: state.sample })); },
    reset: function () { if (kit) paint(kit.reset()); },
    highlight: function (part) { if (kit && kit.highlight) kit.highlight(part); },
    rect: function () { return canvas.getBoundingClientRect(); }
  };
})();
