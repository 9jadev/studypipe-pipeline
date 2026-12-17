/* Lesson 03 · 3D Virtual Titration Bench (window.StudyScenes.bench):
   Wraps TitrationBench v1 in `titrate` mode. Emits `l03:bench`, `l03:bench-done`, `l03:bench-reset`. */
(function () {
  "use strict";
  var root = document.getElementById("bench-stage");
  var canvas = document.getElementById("bench-canvas");
  if (!root || !canvas) return;

  var emit = function (n, d) { document.dispatchEvent(new CustomEvent(n, { detail: d || {} })); };
  var $ = function (s) { return document.querySelector(s); };
  var toastEl = $("#bench-toast"), toastT;
  function toast(m) {
    if (!toastEl) return;
    toastEl.textContent = m;
    toastEl.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove("show"); }, 2800);
  }

  if (typeof THREE === "undefined" || !window.TitrationBench) {
    root.classList.add("no-webgl");
    return;
  }

  var small = root.clientWidth < 560;
  var kit = TitrationBench.create({
    mode: "titrate",
    indicator: "mo",
    pair: "hcl-naoh",
    labels: !small
  });

  var stage = window.SceneKit && SceneKit.createStage({
    root: root,
    canvas: canvas,
    fov: 32,
    pitch: 0.14,
    yaw: 0.25,
    portraitPitch: 0.08,
    onFrame: function (dt, t) {
      kit.update(dt, t);
      paintReadout();
    }
  });

  if (stage) {
    stage.rig.add(kit);
    if (stage.resize) stage.resize();
    stage.start();
  }

  var readoutEl = $("#bench-readout");
  var hintEl = $("#bench-hint");
  var tbody = document.querySelector("#results-table tbody");
  var meanEl = $("#results-mean");
  var indBtns = Array.prototype.slice.call(document.querySelectorAll("#bench-ind [data-ind]"));
  var fastBtn = $("#btn-fast");
  var slowBtn = $("#btn-slow");
  var tapMode = null; // "fast" | "slow" | null
  var doneFired = false;
  var lastKey = "";

  function setTapUI(mode) {
    tapMode = mode;
    if (fastBtn) fastBtn.setAttribute("aria-pressed", String(mode === "fast"));
    if (slowBtn) slowBtn.setAttribute("aria-pressed", String(mode === "slow"));
  }

  function closeTap() {
    if (tapMode) {
      kit.action("close");
      setTapUI(null);
    }
  }

  function updateMethods(r) {
    var f = r.flags || {};
    var m1 = $("#m1"), m2 = $("#m2"), m3 = $("#m3"), m4 = $("#m4");
    var d1 = !!(f.rinsed && f.filled && !f.bubble && !f.funnelIn);
    var d2 = !!(f.pipetteRinsed && r.flaskVolume >= 24.9 && f.indicatorAdded);
    var d3 = !!(r.atEndpoint && r.permanent);
    var d4 = !!(r.rows && r.rows.length >= 3 && r.concordant && r.concordant.length >= 2);
    if (m1) { m1.classList.toggle("done", d1); m1.classList.toggle("now", !d1); }
    if (m2) { m2.classList.toggle("done", d2); m2.classList.toggle("now", d1 && !d2); }
    if (m3) { m3.classList.toggle("done", d3); m3.classList.toggle("now", d1 && d2 && !d3); }
    if (m4) { m4.classList.toggle("done", d4); m4.classList.toggle("now", d1 && d2 && d3 && !d4); }
  }

  function paintReadout() {
    if (!readoutEl) return;
    var r = kit.reading();
    var key = r.fmt.final + "|" + r.fmt.titre + "|" + r.colour + "|" + r.fmt.n + "|" + r.atEndpoint + "|" + r.overshot;
    if (key === lastKey) return;
    lastKey = key;
    readoutEl.innerHTML =
      '<div><span>Reading / cm³</span><b>' + r.fmt.final + "</b></div>" +
      '<div class="hot"><span>Titre / cm³</span><b>' + r.fmt.titre + "</b></div>" +
      '<div><span>Colour</span><b>' + r.colour + "</b></div>" +
      '<div><span>n(HCl) / mol</span><b>' + r.fmt.n + "</b></div>";
    updateMethods(r);

    if (hintEl) {
      if (r.overshot) {
        hintEl.textContent = "Overshot! You passed the end-point (" + r.colour + "). Swirl, Read & Record as a rough/overshot run, or Reset.";
      } else if (r.atEndpoint && r.permanent) {
        hintEl.textContent = "Permanent colour change (30 s)! Tap Read, then Record to log this titre.";
      } else if (r.atEndpoint) {
        hintEl.textContent = "Colour changed! Tap Swirl to check it stays for 30 s, then Read & Record.";
      } else if (r.delivered > 18.0 && r.delivered < 20.0 && r.flaskVolume > 0) {
        hintEl.textContent = "Close to 20 cm³ — close the fast tap and switch to Slow or 1 drop, swirling between drops.";
      }
    }
  }

  function renderTable(r) {
    if (!tbody) return;
    if (!r.rows || !r.rows.length) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;opacity:.7">No titres recorded yet — complete a titration and tap Record.</td></tr>';
      if (meanEl) meanEl.textContent = "Concordant mean: — (need rough + at least 2 accurate runs within 0.10 cm³)";
      return;
    }
    tbody.innerHTML = r.rows.map(function (row, idx) {
      var label = row.trial === "rough" ? "Rough" : "Trial " + row.trial;
      var cls = idx === r.rows.length - 1 ? ' class="fresh"' : "";
      var note = row.overshot ? " (overshot)" : "";
      return "<tr" + cls + "><td>" + label + "</td><td>" + row.final.toFixed(2) + "</td><td>" +
        row.initial.toFixed(2) + "</td><td><b>" + row.titre.toFixed(2) + "</b></td><td>" + row.colour + note + "</td></tr>";
    }).join("");
    if (meanEl) {
      if (r.mean != null && r.concordant && r.concordant.length >= 2) {
        meanEl.innerHTML = "Concordant titres (" + r.concordant.map(function (v) { return v.toFixed(2); }).join(", ") +
          " cm³) → <b>Mean = " + r.mean.toFixed(2) + " cm³</b>";
      } else {
        meanEl.textContent = "Record a rough titre and at least 2 accurate titres within 0.10 cm³ to find the mean.";
      }
    }
  }

  function checkDone(r) {
    var hasRough = r.rows && r.rows.some(function (x) { return x.trial === "rough"; });
    var hasConc = r.concordant && r.concordant.length >= 2;
    if (hasRough && hasConc && !doneFired) {
      doneFired = true;
      emit("l03:bench-done", r);
      toast("Concordant titres recorded! Mean = " + r.mean.toFixed(2) + " cm³.");
    }
  }

  function wireBtn(id, fn) {
    var el = $(id);
    if (el) el.addEventListener("click", fn);
  }

  indBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      var ind = b.getAttribute("data-ind");
      kit.setState({ indicator: ind });
      if (kit.reading().flaskVolume > 0) kit.action("addIndicator", { indicator: ind });
      indBtns.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      paintReadout();
      toast("Indicator set to " + (ind === "pp" ? "phenolphthalein (pink → colourless)" : "methyl orange (yellow → orange)") + ".");
    });
  });

  wireBtn("#btn-rinse", function () {
    closeTap();
    kit.action("rinse", { what: "both" });
    paintReadout();
    toast("Burette rinsed with HCl; pipette rinsed with jerrycan alkali.");
  });
  wireBtn("#btn-fill", function () {
    closeTap();
    kit.action("fill");
    paintReadout();
    toast("Burette filled above 0.00 cm³ with 0.100 mol dm⁻³ HCl.");
  });
  wireBtn("#btn-jet", function () {
    closeTap();
    kit.action("runToJet");
    kit.action("removeFunnel");
    paintReadout();
    toast("Air bubble cleared from jet, funnel removed, initial reading 0.00 cm³.");
  });
  wireBtn("#btn-pipette", function () {
    closeTap();
    kit.action("pipette");
    paintReadout();
    toast("25.0 cm³ of jerrycan alkali pipetted into the conical flask.");
  });
  wireBtn("#btn-ind", function () {
    closeTap();
    var activeInd = document.querySelector('#bench-ind [aria-pressed="true"]');
    var ind = activeInd ? activeInd.getAttribute("data-ind") : "mo";
    kit.action("addIndicator", { indicator: ind });
    paintReadout();
    toast("2 drops of " + (ind === "pp" ? "phenolphthalein" : "methyl orange") + " added.");
  });
  wireBtn("#btn-fast", function () {
    if (tapMode === "fast") { closeTap(); return; }
    kit.action("open", { rate: "fast" });
    setTapUI("fast");
    toast("Tap open fast — tap again to close before 18 cm³.");
  });
  wireBtn("#btn-slow", function () {
    if (tapMode === "slow") { closeTap(); return; }
    kit.action("open", { rate: "slow" });
    setTapUI("slow");
    toast("Tap open slow — watch the colour in the flask.");
  });
  wireBtn("#btn-drop", function () {
    closeTap();
    kit.action("drip", { n: 1 });
    paintReadout();
  });
  wireBtn("#btn-swirl", function () {
    closeTap();
    kit.action("swirl");
    kit.action("wait", { s: 30 });
    paintReadout();
    var r = kit.reading();
    if (r.atEndpoint) toast("Swirled 30 s — colour stays! Tap Read and Record.");
    else toast("Swirled — solution still " + r.colour.toLowerCase() + ".");
  });
  wireBtn("#btn-read", function () {
    closeTap();
    var val = kit.action("read");
    paintReadout();
    toast("Meniscus read at eye level: " + Number(val).toFixed(2) + " cm³.");
  });
  wireBtn("#btn-record", function () {
    closeTap();
    var rec = kit.action("record");
    var r = kit.reading();
    renderTable(r);
    paintReadout();
    emit("l03:bench", r);
    toast("Recorded " + (rec && rec.titre != null ? rec.titre.toFixed(2) + " cm³" : "titre") + ". Refill to run the next trial.");
    kit.action("refill");
    paintReadout();
    checkDone(r);
  });
  wireBtn("#btn-reset", function () {
    closeTap();
    doneFired = false;
    kit.reset();
    lastKey = "";
    var r = kit.reading();
    renderTable(r);
    paintReadout();
    if (hintEl) hintEl.textContent = "Start with Rinse → Fill → Run to jet → Pipette 25.0 → Indicator, then titrate.";
    emit("l03:bench-reset", {});
    toast("Bench reset.");
  });

  window.StudyScenes = window.StudyScenes || {};
  window.StudyScenes.bench = {
    setMode: function (m) { kit.setState({ mode: m || "titrate" }); },
    reset: function () { var b = $("#btn-reset"); if (b) b.click(); else kit.reset(); },
    action: function (name, payload) { var res = kit.action(name, payload); paintReadout(); return res; },
    preset: function (n) {
      closeTap();
      var rr = kit.action("preset", { tobi: n, instant: true });
      var r = kit.reading();
      renderTable(r);
      paintReadout();
      emit("l03:bench", r);
      checkDone(r);
      return rr;
    },
    highlight: function (p) { if (!p) kit.clearHighlight(); else kit.highlight(p); },
    rect: function (p) {
      if (!stage) return null;
      var o = p && kit.parts && kit.parts[p];
      return stage.rectOf(o || kit, 10);
    },
    reading: function () { return kit.reading(); },
    kit: kit,
    stage: stage
  };

  renderTable(kit.reading());
  paintReadout();
})();
