/* Lesson 02 · 3D Concept Zoom (window.StudyScenes.zoom)
   TitrationZoom v1 `flask-neck` mode: cut-away 250 cm³ volumetric flask neck with meniscus on the mark
   and 25.0 cm³ pipette of stock. Dilute pours 25.0 cm³ into 250 cm³ (ten times fewer particles per cm³,
   total particles unchanged). Counters come from kit.counters(). Emits l02:zoom. */
(function () {
  "use strict";
  var root = document.getElementById("zoom-stage");
  var canvas = document.getElementById("zoom-canvas");
  if (!root || !canvas) return;

  var emit = function (n, d) { document.dispatchEvent(new CustomEvent(n, { detail: d || {} })); };
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var toastEl = $("#zoom-toast"), toastT;
  function toast(m) {
    if (!toastEl) return;
    toastEl.textContent = m;
    toastEl.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove("show"); }, 3000);
  }

  if (typeof THREE === "undefined" || !window.TitrationZoom) {
    root.classList.add("no-webgl");
    return;
  }

  var small = root.clientWidth < 560;
  var kit = TitrationZoom.create({
    mode: "flask-neck",
    solute: "na2co3",
    dilute: false,
    labels: !small
  });

  var stage = window.SceneKit && SceneKit.createStage({
    root: root,
    canvas: canvas,
    fov: 32,
    pitch: 0.12,
    yaw: 0.25,
    autoFit: false,
    portraitPitch: 0.06,
    onFrame: function (dt, t) { kit.update(dt, t); }
  });
  if (stage) {
    stage.rig.add(kit);
    frameKit();
    stage.start();
  }
  function frameKit() {
    if (!stage) return;
    var v = kit.viewFor("all");
    if (v) {
      stage.target.set(v.target[0], v.target[1], v.target[2]);
      var span = v.dist * 2 * Math.tan(18 * Math.PI / 180) / 1.25;
      stage.fitHeight = span * 1.05;
      stage.fitWidth = span * 0.85;
      stage.zoom = 1;
    }
    if (stage.resize) stage.resize();
  }
  if (window.ResizeObserver && stage) {
    new ResizeObserver(function () { setTimeout(frameKit, 30); }).observe(canvas.parentElement);
  }

  var readout = $("#zoom-readout");
  var soluteBtns = $$("#zoom-solute [data-solute]");
  var diluteBtn = $("#zoom-dilute");
  var resetBtn = $("#zoom-reset");

  function paint() {
    if (!readout) return;
    var rows = kit.counters ? kit.counters() : [];
    readout.innerHTML = rows.slice(0, 3).map(function (row, i) {
      return "<div" + (i === 2 ? ' class="hot"' : "") + "><span>" + row[0] + "</span><b>" + row[1] + "</b></div>";
    }).join("");
  }

  function setSolute(sol) {
    if (sol !== "na2co3" && sol !== "naoh") return;
    kit.setState({ solute: sol, dilute: false });
    soluteBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-solute") === sol)); });
    if (diluteBtn) diluteBtn.setAttribute("aria-pressed", "false");
    paint();
    emit("l02:zoom", { mode: "flask-neck", solute: sol, dilute: false });
  }

  function dilute(on) {
    var next = on == null ? !(kit.reading().dilute) : !!on;
    if (next) {
      kit.action("dilute");
      toast("25.0 cm³ diluted to 250 cm³: 10× fewer ions per cm³, same total particles.");
    } else {
      kit.action("undilute");
    }
    if (diluteBtn) diluteBtn.setAttribute("aria-pressed", String(next));
    paint();
    emit("l02:zoom", { mode: "flask-neck", solute: kit.reading().solute, dilute: next });
  }

  function reset() {
    kit.action("reset");
    soluteBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-solute") === "na2co3")); });
    if (diluteBtn) diluteBtn.setAttribute("aria-pressed", "false");
    paint();
    emit("l02:zoom", { mode: "flask-neck", solute: "na2co3", dilute: false });
  }

  soluteBtns.forEach(function (b) {
    b.addEventListener("click", function () { setSolute(b.getAttribute("data-solute")); });
  });
  if (diluteBtn) diluteBtn.addEventListener("click", function () { dilute(); });
  if (resetBtn) resetBtn.addEventListener("click", reset);

  if (kit.on) {
    kit.on("done", function () { paint(); });
    kit.on("state", function () { paint(); });
  }

  window.StudyScenes = window.StudyScenes || {};
  window.StudyScenes.zoom = {
    setMode: function () {},
    setSolute: setSolute,
    dilute: dilute,
    reset: reset,
    highlight: function (p) { if (!p) kit.highlight(null); else kit.highlight(p); },
    rect: function (p) {
      if (!stage) return null;
      var o = p && kit.parts && kit.parts[p];
      return stage.rectOf(o || kit, 10);
    },
    reading: function () { return kit.reading(); },
    kit: kit,
    stage: stage
  };

  paint();
})();
