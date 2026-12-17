/* Lesson 01 · 3D Concept Zoom (window.StudyScenes.zoom).
   Uses TitrationZoom mode "ions": particle-level beaker with H3O+ + Cl- and Na+ + OH-.
   Mix lifts the partition so H3O+ + OH- -> H2O while Na+ and Cl- stay as spectator salt ions.
   Emits l01:zoom on mix, reset, and state updates. */
(function () {
  "use strict";
  var root = document.getElementById("zoom-stage");
  var canvas = document.getElementById("zoom-canvas");
  if (!root || !canvas) return;

  var emit = function (n, d) { document.dispatchEvent(new CustomEvent(n, { detail: d || {} })); };
  var countEl = document.getElementById("zoom-counters");
  var small = root.clientWidth < 560;

  var kit = window.TitrationZoom ? TitrationZoom.create({
    mode: "ions",
    labels: !small
  }) : null;

  var stage = (typeof THREE !== "undefined") && window.SceneKit && SceneKit.createStage({
    root: root,
    canvas: canvas,
    fov: 34,
    target: new THREE.Vector3(0, 0.12, 0),
    pitch: 0.22,
    yaw: 0.05,
    minYaw: -0.9,
    maxYaw: 0.9,
    minHeight: 300,
    maxHeight: 430,
    onFrame: function (dt, t) {
      if (kit && kit.update) kit.update(dt, t);
    }
  });

  if (stage && kit) {
    stage.rig.add(kit);
    stage.start();
  } else if (!kit) {
    root.classList.add("no-webgl");
  }

  var COLORS = ["var(--crimson)", "var(--sky)", "var(--teal)", "var(--amber)"];
  function paint() {
    if (!countEl) return;
    if (!kit) {
      countEl.innerHTML = '<span class="counter">The 3D zoom kit is not loaded on this device.</span>';
      return;
    }
    var rows = kit.counters ? kit.counters() : [];
    if (!rows || !rows.length) {
      countEl.innerHTML = '<span class="counter">Tap Mix to watch H₃O⁺ and OH⁻ form water.</span>';
      return;
    }
    countEl.innerHTML = rows.slice(0, 4).map(function (r, idx) {
      return '<span class="counter"><i style="--c:' + COLORS[idx % COLORS.length] + '"></i>' + r[0] + "<b>" + r[1] + "</b></span>";
    }).join("");
  }

  if (kit && kit.on) {
    kit.on("state", function () { paint(); });
    kit.on("done", function () { paint(); emit("l01:zoom", { mode: "ions", reading: kit.reading() }); });
    kit.on("reset", function () { paint(); });
  }

  function mix() {
    if (!kit) return;
    kit.action("mix");
    paint();
    emit("l01:zoom", { mode: "ions", reading: kit.reading() });
  }

  function reset() {
    if (!kit) return;
    kit.action("reset");
    paint();
    emit("l01:zoom", { mode: "ions", reading: kit.reading() });
  }

  var on = function (id, fn) { var el = document.getElementById(id); if (el) el.addEventListener("click", fn); };
  on("zoom-mix", mix);
  on("zoom-reset", reset);

  window.StudyScenes = window.StudyScenes || {};
  window.StudyScenes.zoom = {
    setMode: function () { /* single mode: ions */ },
    mix: mix,
    reset: reset,
    highlight: function (p) { if (kit && kit.highlight) kit.highlight(p || null); },
    rect: function (p) {
      if (!stage) return null;
      if (!p || !kit || !kit.parts || !kit.parts[p]) return root.getBoundingClientRect();
      return stage.rectOf(kit.parts[p], 14);
    },
    reading: function () { return kit ? kit.reading() : null; }
  };

  paint();
})();
