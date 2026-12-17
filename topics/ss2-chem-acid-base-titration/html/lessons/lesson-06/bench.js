/* Lesson 06 · 3D Practical Clinic Bench (window.StudyScenes.bench).
   Wraps TitrationBench in `clinic` mode with fault selector, prediction check, compact readout,
   results table, and CustomEvents `l06:bench`, `l06:bench-done`, `l06:bench-reset`. */
(function () {
  "use strict";
  if (!window.SceneKit || typeof THREE === "undefined") return;

  var root = document.getElementById("bench-stage");
  var canvas = document.getElementById("bench-canvas");
  if (!root || !canvas) return;

  var bench = null;
  var hasRun = false;
  var runCount = 0;
  var recorded = {};
  var doneEmitted = false;
  var currentFault = "none";

  if (window.TitrationBench) {
    bench = TitrationBench.create({
      mode: "clinic",
      fault: "none",
      quality: "auto",
      labels: false
    });
  } else {
    /* Fallback placeholder when TitrationBench is unavailable (never throws) */
    var fbMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.4 });
    bench = new THREE.Group();
    var fbMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.45, 16), fbMat);
    fbMesh.position.y = 0.25;
    bench.add(fbMesh);
  }

  function frame(dt, t) {
    if (bench && bench.update) bench.update(dt, t);
  }

  var stage = SceneKit.createStage({
    root: root,
    canvas: canvas,
    fov: 38,
    target: new THREE.Vector3(0, 0.28, 0),
    pitch: 0.14,
    yaw: 0.28,
    distance: 1.1,
    minHeight: 340,
    maxHeight: 460,
    onFrame: frame,
    autoFit: false,
    portraitPitch: 0
  });

  if (stage) {
    stage.rig.add(bench);
    var frameBench = function () {
      if (!stage || !bench.viewFor) return;
      var v = bench.viewFor("all");
      if (!v || !v.target || !isFinite(v.target[0]) || !isFinite(v.target[1]) || !isFinite(v.target[2])) return;
      stage.target.set(v.target[0], v.target[1], v.target[2]);
      var tRad = Math.tan(THREE.MathUtils.degToRad(stage.camera.fov) / 2);
      var span = v.size ? Math.max(v.size[0], v.size[1]) * 1.15 : 2 * (v.dist || 1.1) * tRad;
      stage.fitHeight = span;
      stage.fitWidth = span * 0.9;
      if (v.pitch != null) stage.pitch = v.pitch;
      if (v.yaw != null) stage.yaw = v.yaw;
      stage.resize();
    };
    requestAnimationFrame(function () { setTimeout(frameBench, 60); });
    stage.start();
  }

  var FAULT_NAMES = {
    none: "No fault (clean)",
    bubble: "Air bubble in jet",
    wetBurette: "Wet burette",
    wetPipette: "Wet pipette",
    funnelLeft: "Funnel left in",
    parallax: "Parallax (above)",
    overshoot: "Overshoot end-point",
    wrongIndicator: "Wrong indicator (PP/Na₂CO₃)"
  };

  var selFault = document.getElementById("bench-fault");
  var selPred = document.getElementById("bench-pred");
  var btnRun = document.getElementById("bench-run");
  var btnRead = document.getElementById("bench-read");
  var btnRecord = document.getElementById("bench-record");
  var btnReset = document.getElementById("bench-reset");
  var hintEl = document.getElementById("bench-hint");
  var tbody = document.getElementById("results-tbody");
  var tallyEl = document.getElementById("bench-tally");

  var roFault = document.getElementById("ro-fault");
  var roTitre = document.getElementById("ro-titre");
  var roC = document.getElementById("ro-c");
  var roErr = document.getElementById("ro-err");

  function emit(name, detail) {
    document.dispatchEvent(new CustomEvent(name, { detail: detail || {} }));
  }

  function safeRead() {
    if (bench && bench.reading) return bench.reading();
    return {
      mode: "clinic", fault: currentFault, faultLabel: FAULT_NAMES[currentFault] || currentFault,
      titre: 20.00, titreExact: 20.00, C: 0.0800, Ctrue: 0.0800, errPct: 0, direction: "none",
      flaskVolume: hasRun ? 45.0 : 0, fmt: { titre: "20.00", C: "0.0800" }
    };
  }

  function updateReadout(showValues) {
    var r = safeRead();
    if (roFault) roFault.textContent = FAULT_NAMES[currentFault] || currentFault;
    if (!showValues || !r.flaskVolume) {
      if (roTitre) roTitre.textContent = "—";
      if (roC) roC.textContent = "—";
      if (roErr) roErr.textContent = "—";
      return;
    }
    var titreStr = (r.fmt && r.fmt.titre) ? r.fmt.titre + " cm³" : Number(r.titre).toFixed(2) + " cm³";
    var cStr = isFinite(r.C) ? Number(r.C).toFixed(4) : "—";
    var errStr = isFinite(r.errPct) ? (r.errPct > 0.05 ? "+" : "") + r.errPct.toFixed(1) + "%" : "—";
    if (roTitre) roTitre.textContent = titreStr;
    if (roC) roC.textContent = cStr;
    if (roErr) roErr.textContent = errStr;
  }

  function setFault(f) {
    currentFault = FAULT_NAMES[f] ? f : "none";
    if (selFault && selFault.value !== currentFault) selFault.value = currentFault;
    hasRun = false;
    if (bench && bench.setState) {
      bench.setState({ mode: "clinic", fault: currentFault });
    }
    updateReadout(false);
    if (hintEl) hintEl.textContent = "Selected: " + (FAULT_NAMES[currentFault] || currentFault) + ". Predict the direction, then tap Run.";
  }

  function doRun() {
    if (bench && bench.action) {
      bench.setState({ mode: "clinic", fault: currentFault });
      bench.action("run");
    }
    hasRun = true;
    updateReadout(true);
    var r = safeRead();
    if (hintEl) {
      hintEl.textContent = "Run complete (" + (r.fmt ? r.fmt.titre : r.titre.toFixed(2)) + " cm³). Tap Read to inspect the meniscus, then Record.";
    }
    return r;
  }

  function doRead() {
    if (!hasRun) doRun();
    if (bench && bench.action) bench.action("read");
    updateReadout(true);
    var r = safeRead();
    if (hintEl) {
      hintEl.textContent = "Burette read to 0.05 cm³: " + (r.fmt ? r.fmt.titre : r.titre.toFixed(2)) + " cm³. Now tap Record.";
    }
    return r;
  }

  function dirLabel(d) {
    if (d === "higher") return "Too high";
    if (d === "lower") return "Too low";
    return "No effect";
  }

  function doRecord() {
    if (!hasRun) doRun();
    if (bench && bench.action) bench.action("record");
    var r = safeRead();
    runCount += 1;
    var pred = selPred ? selPred.value : "";
    var actualDir = r.direction || "none";
    var predOk = pred ? (pred === actualDir) : null;

    recorded[currentFault] = true;
    var uniqueCount = Object.keys(recorded).length;

    if (tbody) {
      if (tbody.querySelector(".tt-empty-row")) tbody.innerHTML = "";
      var tr = document.createElement("tr");
      var titreDisplay = (r.fmt && r.fmt.titre) ? r.fmt.titre : Number(r.titre).toFixed(2);
      var cCalc = isFinite(r.C) ? Number(r.C).toFixed(4) : "—";
      var cTrue = isFinite(r.Ctrue) ? Number(r.Ctrue).toFixed(4) : "0.0800";
      var errTxt = isFinite(r.errPct) ? (r.errPct > 0.05 ? "+" : "") + r.errPct.toFixed(1) + "%" : "0.0%";
      var predTag = predOk === null ? "" : (predOk ? ' <span class="tt-tag-ok">✓</span>' : ' <span class="tt-tag-no">✗</span>');
      tr.innerHTML =
        "<td>" + (FAULT_NAMES[currentFault] || currentFault) + "</td>" +
        "<td>" + titreDisplay + "</td>" +
        "<td>" + cCalc + "</td>" +
        "<td>" + cTrue + "</td>" +
        "<td>" + errTxt + "</td>" +
        "<td>" + dirLabel(actualDir) + predTag + "</td>";
      tbody.appendChild(tr);
    }

    if (tallyEl) {
      tallyEl.textContent = uniqueCount + " of 5 different faults recorded";
    }

    if (hintEl) {
      var msg = "Recorded " + (FAULT_NAMES[currentFault] || currentFault) + ": " + dirLabel(actualDir) + ".";
      if (predOk === true) msg += " Your prediction matched!";
      else if (predOk === false) msg += " You predicted " + dirLabel(pred) + ", but the result was " + dirLabel(actualDir) + ".";
      hintEl.textContent = msg;
    }

    var detail = {
      fault: currentFault,
      faultLabel: FAULT_NAMES[currentFault] || currentFault,
      runIndex: runCount,
      titre: r.titre,
      titreExact: r.titreExact,
      C: r.C,
      Ctrue: r.Ctrue,
      errPct: r.errPct,
      direction: actualDir,
      predicted: pred,
      predictionOk: predOk,
      uniqueFaults: uniqueCount
    };
    emit("l06:bench", detail);

    if (uniqueCount >= 5 && !doneEmitted) {
      doneEmitted = true;
      emit("l06:bench-done", { count: uniqueCount });
    }
    return detail;
  }

  function doReset() {
    hasRun = false;
    runCount = 0;
    recorded = {};
    doneEmitted = false;
    currentFault = "none";
    if (selFault) selFault.value = "none";
    if (selPred) selPred.value = "";
    if (bench && bench.action) bench.action("reset");
    if (bench && bench.setState) bench.setState({ mode: "clinic", fault: "none" });
    updateReadout(false);
    if (tbody) tbody.innerHTML = '<tr class="tt-empty-row"><td colspan="6">Select a fault, predict its direction, then tap Run and Record.</td></tr>';
    if (tallyEl) tallyEl.textContent = "0 of 5 different faults recorded";
    if (hintEl) hintEl.textContent = "Choose a fault, predict its effect, and tap Run.";
    emit("l06:bench-reset", {});
  }

  if (selFault) selFault.addEventListener("change", function () { setFault(selFault.value); });
  if (btnRun) btnRun.addEventListener("click", doRun);
  if (btnRead) btnRead.addEventListener("click", doRead);
  if (btnRecord) btnRecord.addEventListener("click", doRecord);
  if (btnReset) btnReset.addEventListener("click", doReset);

  updateReadout(false);

  window.StudyScenes = window.StudyScenes || {};
  window.StudyScenes.bench = {
    rect: function (partId) {
      if (!partId || !bench || !bench.parts || !bench.parts[partId]) return stage.rect();
      return stage.rectOf(bench.parts[partId]);
    },
    highlight: function (partId, on) {
      if (!bench || !bench.highlight) return;
      bench.highlight(on === false ? null : partId);
    },
    setMode: function (m) {
      if (bench && bench.setState) bench.setState({ mode: m || "clinic" });
    },
    setFault: setFault,
    run: doRun,
    read: doRead,
    record: doRecord,
    reset: doReset,
    finish: function () {
      if (bench && bench.finish) bench.finish();
    }
  };
})();
