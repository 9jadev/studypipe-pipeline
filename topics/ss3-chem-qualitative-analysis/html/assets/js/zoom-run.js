/* Shared zoom runner for the qualitative-analysis unit. */
(function () {
  "use strict";
  window.StudyZoom = {
    boot: function (cfg) {
      var root = document.getElementById("zoom-stage");
      var canvas = document.getElementById("zoom-canvas");
      if (!root || !canvas || !cfg || !window.AnalysisZoom) return;
      var controls = document.getElementById("zoom-controls");
      var counters = document.getElementById("zoom-counters");
      var intro = document.getElementById("zoom-intro");
      if (intro) intro.textContent = cfg.intro || "";
      var modes = cfg.modes || [{ id: "hydroxide", label: "Hydroxide" }];
      var state = { mode: modes[0].id };
      var kit = AnalysisZoom.create({ mode: state.mode });
      var stage = (typeof THREE !== "undefined") && window.SceneKit && SceneKit.createStage({
        root: canvas.parentElement || root, canvas: canvas, fov: 34, target: new THREE.Vector3(0, 0.62, 0), pitch: 0.16, yaw: 0.05,
        minYaw: -0.8, maxYaw: 0.8, minHeight: 240, maxHeight: 360, adaptiveHeight: false,
        onFrame: function (dt, t) { if (kit && kit.update) kit.update(dt, t); }
      });
      if (stage && kit) { stage.rig.add(kit); stage.start(); } else root.classList.add("no-webgl");

      function paint() {
        var r = kit.reading();
        if (counters) counters.innerHTML = '<div class="counter"><b>' + (r.counter || "") + '</b></div>';
      }
      function render() {
        if (!controls) return;
        controls.innerHTML = "";
        var row = document.createElement("div"); row.className = "an-row"; row.setAttribute("role", "group");
        modes.forEach(function (m) {
          var b = document.createElement("button"); b.type = "button"; b.textContent = m.label; b.setAttribute("aria-pressed", String(state.mode === m.id));
          b.addEventListener("click", function () { state.mode = m.id; kit.setState({ mode: m.id }); render(); paint(); });
          row.appendChild(b);
        });
        controls.appendChild(row);
        var acts = document.createElement("div"); acts.className = "an-actions";
        var run = document.createElement("button"); run.type = "button"; run.className = "vt-btn pri"; run.textContent = "Run the zoom";
        run.addEventListener("click", function () { kit.action("run"); paint(); });
        acts.appendChild(run);
        var reset = document.createElement("button"); reset.type = "button"; reset.className = "vt-btn"; reset.textContent = "Reset";
        reset.addEventListener("click", function () { kit.reset(); paint(); });
        acts.appendChild(reset);
        controls.appendChild(acts);
      }
      render(); paint();
      window.StudyScenes = window.StudyScenes || {};
      window.StudyScenes.zoom = { kit: kit, stage: stage };
    }
  };
})();
