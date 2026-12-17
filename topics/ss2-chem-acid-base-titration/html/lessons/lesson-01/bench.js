/* Lesson 01 · 3D Virtual Lab Bench (window.StudyScenes.bench).
   Uses TitrationBench mode "rack" (5 tubes: HCl, vinegar, NaOH, lime juice, water; + soapy water in zobo mode).
   Emits l01:bench per test, l01:bench-done once all 5 liquids are tested with both MO and PP, and l01:bench-reset on reset. */
(function () {
  "use strict";
  var root = document.getElementById("bench-stage");
  var canvas = document.getElementById("bench-canvas");
  if (!root || !canvas) return;

  var emit = function (n, d) { document.dispatchEvent(new CustomEvent(n, { detail: d || {} })); };
  var readoutEl = document.getElementById("bench-readout");
  var hintEl = document.getElementById("bench-hint");
  var small = root.clientWidth < 560;

  var state = { ind: "mo", tube: "hcl", zobo: false };
  var doneSent = false;

  var kit = window.TitrationBench ? TitrationBench.create({
    mode: "rack",
    indicator: state.ind,
    zobo: state.zobo,
    labels: !small
  }) : null;

  var stage = (typeof THREE !== "undefined") && window.SceneKit && SceneKit.createStage({
    root: root,
    canvas: canvas,
    fov: 34,
    target: new THREE.Vector3(0, 0.08, 0),
    pitch: 0.18,
    yaw: 0.05,
    minYaw: -0.9,
    maxYaw: 0.9,
    minHeight: 320,
    maxHeight: 450,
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

  var IND_LABELS = { litmus: "Litmus", mo: "Methyl orange", pp: "Phenolphthalein", zobo: "Zobo extract" };
  var TUBE_LABELS = { hcl: "Dilute HCl", vinegar: "Vinegar", naoh: "NaOH", lime: "Lime juice", water: "Water", soap: "Soapy water" };

  function paintReadout() {
    if (!readoutEl) return;
    if (!kit) {
      readoutEl.innerHTML = '<div><span>Bench</span><b class="sm">Kit loading</b></div>';
      return;
    }
    var r = kit.reading();
    var last = r.last;
    var testedCount = 0;
    ["hcl", "vinegar", "naoh", "lime", "water"].forEach(function (k) {
      var arr = (r.tested && r.tested[k]) || [];
      if (arr.indexOf("mo") >= 0 && arr.indexOf("pp") >= 0) testedCount++;
    });
    var tubeText = last ? (TUBE_LABELS[last.tube] || last.label) : (TUBE_LABELS[state.tube] || "—");
    var indText = last ? (IND_LABELS[last.indicator] || last.indicator) : (IND_LABELS[state.ind] || state.ind);
    var colText = last ? last.colour : "Tap Drop";
    readoutEl.innerHTML =
      '<div><span>Tube</span><b class="sm">' + tubeText + "</b></div>" +
      '<div><span>Indicator</span><b class="sm">' + indText + "</b></div>" +
      '<div class="hot"><span>Colour</span><b class="sm">' + colText + "</b></div>" +
      '<div><span>MO + PP</span><b>' + testedCount + "/5</b></div>";
  }

  function paintHint() {
    if (!hintEl) return;
    if (!kit) { hintEl.textContent = "3D bench unavailable; check the expected results below."; return; }
    var r = kit.reading();
    if (r.allTested) {
      hintEl.textContent = "All five liquids tested with methyl orange and phenolphthalein. Compare the table below.";
    } else {
      hintEl.textContent = "Test all five liquids with both methyl orange (MO) and phenolphthalein (PP), or tap Test all.";
    }
  }

  function syncButtons() {
    var indBtns = document.querySelectorAll("#bench-ind [data-ind]");
    Array.prototype.forEach.call(indBtns, function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-ind") === state.ind));
    });
    var tubeBtns = document.querySelectorAll("#bench-tubes [data-tube]");
    Array.prototype.forEach.call(tubeBtns, function (b) {
      var tk = b.getAttribute("data-tube");
      b.setAttribute("aria-pressed", String(tk === state.tube));
      if (tk === "soap") b.hidden = !state.zobo;
    });
    var zoboBtn = document.getElementById("bench-zobo");
    if (zoboBtn) zoboBtn.setAttribute("aria-pressed", String(state.zobo));
  }

  function runTest(tubeKey, indKey, instant) {
    if (!kit) return null;
    var tk = tubeKey || state.tube;
    var ik = indKey || state.ind;
    if (ik === "zobo" && !state.zobo) toggleZobo(true);
    var res = kit.action("test", { tube: tk, indicator: ik, instant: !!instant });
    if (res) {
      var r = kit.reading();
      emit("l01:bench", {
        tube: res.tube,
        label: res.label,
        indicator: res.indicator,
        colour: res.colour,
        redLitmus: res.redLitmus || null,
        blueLitmus: res.blueLitmus || null,
        text: res.text,
        kind: res.kind,
        reading: r
      });
      if (!doneSent && r.allTested) {
        doneSent = true;
        emit("l01:bench-done", { reading: r });
      }
    }
    paintReadout();
    paintHint();
    return res;
  }

  function testAll() {
    if (!kit) return;
    var tubes = ["hcl", "vinegar", "naoh", "lime", "water"];
    var inds = state.ind === "zobo" ? ["zobo"] : ["litmus", "mo", "pp"];
    if (state.zobo && inds.indexOf("zobo") < 0) inds.push("zobo");
    if (state.zobo) tubes.push("soap");
    inds.forEach(function (ik) {
      tubes.forEach(function (tk) {
        if (tk === "soap" && ik !== "zobo") return;
        runTest(tk, ik, true);
      });
    });
  }

  function setMode(indKey) {
    if (!indKey) return;
    state.ind = indKey;
    if (indKey === "zobo" && !state.zobo) state.zobo = true;
    if (kit) kit.setState({ indicator: state.ind, zobo: state.zobo });
    syncButtons();
    paintReadout();
  }

  function setTube(tubeKey) {
    if (!tubeKey) return;
    state.tube = tubeKey;
    syncButtons();
    paintReadout();
  }

  function toggleZobo(force) {
    state.zobo = typeof force === "boolean" ? force : !state.zobo;
    if (state.zobo) state.ind = "zobo";
    else if (state.ind === "zobo") { state.ind = "mo"; if (state.tube === "soap") state.tube = "hcl"; }
    if (kit) kit.setState({ zobo: state.zobo, indicator: state.ind });
    syncButtons();
    paintReadout();
  }

  function reset() {
    doneSent = false;
    state.ind = "mo";
    state.tube = "hcl";
    state.zobo = false;
    if (kit) {
      kit.reset();
      kit.setState({ indicator: "mo", zobo: false, labels: !small });
    }
    syncButtons();
    paintReadout();
    paintHint();
    emit("l01:bench-reset", {});
  }

  var indBar = document.getElementById("bench-ind");
  if (indBar) {
    indBar.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-ind]");
      if (btn) setMode(btn.getAttribute("data-ind"));
    });
  }
  var tubeBar = document.getElementById("bench-tubes");
  if (tubeBar) {
    tubeBar.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-tube]");
      if (btn) setTube(btn.getAttribute("data-tube"));
    });
  }
  var on = function (id, fn) { var el = document.getElementById(id); if (el) el.addEventListener("click", fn); };
  on("bench-drop", function () { runTest(state.tube, state.ind, false); });
  on("bench-all", testAll);
  on("bench-zobo", function () { toggleZobo(); });
  on("bench-reset", reset);

  window.StudyScenes = window.StudyScenes || {};
  window.StudyScenes.bench = {
    rect: function (part) {
      if (!stage) return null;
      if (!part || !kit || !kit.parts || !kit.parts[part]) return root.getBoundingClientRect();
      return stage.rectOf(kit.parts[part], 14);
    },
    highlight: function (part) { if (kit && kit.highlight) kit.highlight(part || null); },
    setMode: setMode,
    setTube: setTube,
    test: function (tubeKey, indKey) { return runTest(tubeKey, indKey, false); },
    testAll: testAll,
    toggleZobo: toggleZobo,
    reset: reset,
    reading: function () { return kit ? kit.reading() : null; }
  };

  syncButtons();
  paintReadout();
  paintHint();
})();
