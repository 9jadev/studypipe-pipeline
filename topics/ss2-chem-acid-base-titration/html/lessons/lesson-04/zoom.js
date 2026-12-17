/* Lesson 04 · 3D Particle Ratio Zoom (window.StudyScenes.zoom)
   Uses TitrationZoom in "ratio" mode (1 HCl : 1 NaOH, 1 H₂SO₄ : 2 NaOH, 2 HCl : 1 Na₂CO₃).
   Counters live in #zoom-readout; emits l4:zoom. */
(function () {
  "use strict";
  var root = document.getElementById("zoom-stage");
  var canvas = document.getElementById("zoom-canvas");
  if (!root || !canvas) return;

  var $ = function (s) { return document.querySelector(s); };
  var emit = function (n, d) { document.dispatchEvent(new CustomEvent(n, { detail: d || {} })); };

  var readoutEl = $("#zoom-readout");
  var toastEl = $("#zoom-toast"), toastT;
  var pairBtns = Array.prototype.slice.call(document.querySelectorAll("#zoom-stage [data-zpair]"));
  var mixBtn = $("#zoom-mix");
  var addAcidBtn = $("#zoom-add-acid");
  var addBaseBtn = $("#zoom-add-base");
  var resetBtn = $("#zoom-reset");

  function toast(m) {
    if (!toastEl) return;
    toastEl.textContent = m;
    toastEl.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove("show"); }, 3400);
  }

  var state = { pair: "hcl-naoh" };
  var z = null, stage = null;

  function registerParts() {
    // Kit parts are read directly through kit.parts; nothing to register.
  }

  function paintReadout(r) {
    if (!readoutEl) return;
    var rows = (r && r.rows) || (z && z.counters && z.counters()) || [
      ["Acid used", "0"],
      ["Base used", "0"],
      ["Ratio", "1 : 1"],
      ["Leftover", "None"]
    ];
    readoutEl.innerHTML = rows.slice(0, 4).map(function (row, idx) {
      return "<div" + (idx === 2 ? ' class="hot"' : "") + "><span>" + row[0] + "</span><b>" + row[1] + "</b></div>";
    }).join("");
  }

  if (window.TitrationZoom && window.SceneKit && typeof THREE !== "undefined") {
    try {
      z = TitrationZoom.create({ mode: "ratio", pair: "hcl-naoh", labels: window.innerWidth >= 560 });
      stage = SceneKit.createStage({
        root: root,
        canvas: canvas,
        fov: 38,
        pitch: 0.32,
        yaw: 0.25,
        onFrame: function (dt, t) { if (z && z.update) z.update(dt, t); }
      });
      if (stage) {
        stage.rig.add(z);
        registerParts();
        stage.start();
      }
      if (z.on) {
        z.on("state", function (r) { paintReadout(r); });
        z.on("done", function (d) {
          paintReadout(z.reading());
          emit("l4:zoom", { mode: "ratio", pair: state.pair, action: d && d.action });
        });
      }
    } catch (e) {
      z = null;
      stage = null;
    }
  }
  if (!z || !stage) {
    root.classList.add("no-webgl");
  }

  function setPair(pair, quiet) {
    state.pair = pair;
    pairBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-zpair") === pair));
    });
    if (z) {
      z.setState({ pair: pair });
      registerParts();
      paintReadout(z.reading());
    } else {
      paintReadout(null);
    }
    if (!quiet) {
      emit("l4:zoom", { mode: "ratio", pair: pair, action: "pair" });
    }
  }

  function mix() {
    if (z) {
      z.action("mix");
      paintReadout(z.reading());
    }
    toast("Reacted in the exact equation ratio!");
    emit("l4:zoom", { mode: "ratio", pair: state.pair, action: "mix" });
  }

  function addAcid() {
    if (z) {
      z.action("addAcid");
      paintReadout(z.reading());
    }
    emit("l4:zoom", { mode: "ratio", pair: state.pair, action: "addAcid" });
  }

  function addBase() {
    if (z) {
      z.action("addBase");
      paintReadout(z.reading());
    }
    emit("l4:zoom", { mode: "ratio", pair: state.pair, action: "addBase" });
  }

  function reset() {
    if (z) {
      z.reset();
      z.setState({ pair: state.pair });
      paintReadout(z.reading());
    }
  }

  pairBtns.forEach(function (b) {
    b.addEventListener("click", function () { setPair(b.getAttribute("data-zpair")); });
  });
  if (mixBtn) mixBtn.addEventListener("click", mix);
  if (addAcidBtn) addAcidBtn.addEventListener("click", addAcid);
  if (addBaseBtn) addBaseBtn.addEventListener("click", addBase);
  if (resetBtn) resetBtn.addEventListener("click", reset);

  window.StudyScenes = window.StudyScenes || {};
  window.StudyScenes.zoom = {
    setMode: function (m) {
      var p = String(m || "").split(":");
      if (p[0] === "pair" && p[1]) setPair(p[1]);
      else if (p[0] === "mix") mix();
      else if (p[0] === "addAcid") addAcid();
      else if (p[0] === "addBase") addBase();
      else if (p[0] === "reset") reset();
      else if (m === "hcl-naoh" || m === "h2so4-naoh" || m === "hcl-na2co3") setPair(m);
    },
    reset: reset,
    highlight: function (part) { if (z && z.highlight) z.highlight(part || null); },
    rect: function (part) {
      var obj = part;
      if (typeof part === "string") obj = z && z.parts ? z.parts[part] : null;
      if (stage && obj) return stage.rectOf(obj);
      var r = canvas.getBoundingClientRect();
      return { left: r.left, top: r.top, width: r.width, height: r.height };
    },
    reading: function () { return z ? z.reading() : null; },
    kit: z
  };

  setPair("hcl-naoh", true);
})();
