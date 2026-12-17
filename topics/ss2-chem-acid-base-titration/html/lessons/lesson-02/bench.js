/* Lesson 02 · 3D Standard-Solution Bench (window.StudyScenes.bench)
   TitrationBench v1 `standard` mode: weigh Na2CO3 (5.30 g) or NaOH pellets (4.00 g), dissolve,
   transfer, rinse, fill to the 250 cm³ mark, invert, and test faults (overshoot, boatNotRinsed, hotSolution).
   Every number comes from kit.reading() / TitrationBench.model.
   Emits l02:bench (per completed prep), l02:bench-done (clean + flagged prep), l02:bench-reset. */
(function () {
  "use strict";
  var root = document.getElementById("bench-stage");
  var canvas = document.getElementById("bench-canvas");
  if (!root || !canvas) return;

  var emit = function (n, d) { document.dispatchEvent(new CustomEvent(n, { detail: d || {} })); };
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var toastEl = $("#bench-toast"), toastT;
  function toast(m) {
    if (!toastEl) return;
    toastEl.textContent = m;
    toastEl.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove("show"); }, 3400);
  }

  if (typeof THREE === "undefined" || !window.TitrationBench) {
    toast("The 3D bench is not available on this device. Use the expected results below.");
    root.classList.add("no-webgl");
    return;
  }

  var small = root.clientWidth < 560;
  var state = { solid: "na2co3", fault: "none", cleanDone: false, flaggedDone: false, doneSent: false };
  var records = [];

  var kit = TitrationBench.create({
    mode: "standard",
    solid: "na2co3",
    mass_g: 5.30,
    fault: "none",
    labels: !small
  });

  var stage = window.SceneKit && SceneKit.createStage({
    root: root,
    canvas: canvas,
    fov: 32,
    pitch: 0.22,
    yaw: 0.28,
    onFrame: function (dt, t) { kit.update(dt, t); }
  });
  if (stage) {
    stage.rig.add(kit);
    stage.start();
    // The kit's first frame can still hold a transient empty transform; frame one tick later.
    requestAnimationFrame(function () { setTimeout(frameKit, 60); });
  }
  function frameKit() {
    if (!stage) return;
    var v = kit.viewFor && kit.viewFor("all");
    var tx = v && (v.target.x != null ? v.target.x : (v.target ? v.target[0] : null));
    var ty = v && (v.target.y != null ? v.target.y : (v.target ? v.target[1] : null));
    var tz = v && (v.target.z != null ? v.target.z : (v.target ? v.target[2] : null));
    var ok = v && isFinite(tx) && isFinite(ty) && isFinite(tz) && isFinite(v.dist) && v.dist > 0;
    if (ok) {
      stage.target.set(tx, ty, tz);
      stage.dist = v.dist;
      if (v.pitch != null) stage.pitch = v.pitch;
      if (v.yaw != null) stage.yaw = v.yaw;
      stage.zoom = 1;
    } else {
      stage.target.set(0.02, 0.11, 0);
      stage.dist = 0.95;
      stage.pitch = 0.20;
      stage.yaw = 0.22;
    }
    if (stage.refit) stage.refit();
  }
  if (window.ResizeObserver && stage) {
    new ResizeObserver(function () { setTimeout(frameKit, 30); }).observe(canvas.parentElement);
  }

  // ---------- DOM ----------
  var readoutEl = $("#bench-readout");
  var hintEl = $("#bench-hint");
  var tbody = $("#results-table tbody");
  var rowsLine = $("#rows-line");
  var solidBtns = $$("#bench-solid [data-solid]");
  var faultBtns = $$("#bench-fault [data-fault]");
  var cards = ["m1", "m2", "m3", "m4"].map(function (id) { return document.getElementById(id); });

  function tile(lbl, val, hot) {
    return "<div" + (hot ? ' class="hot"' : "") + "><span>" + lbl + "</span><b>" + val + "</b></div>";
  }

  function paintReadout() {
    if (!readoutEl) return;
    var r = kit.reading();
    var st = r.steps || {};
    var weighed = st.weighed;
    var mixed = st.mixed;
    var bal = weighed ? r.fmt.balance : "0.00";
    var nVal = weighed ? r.fmt.n : "–";
    var cVal = mixed ? (r.fault !== "none" ? r.fmt.Ctrue : r.fmt.C) : "–";
    var rhoVal = mixed ? r.fmt.rho : "–";
    readoutEl.innerHTML =
      tile("m / g", bal) +
      tile("n / mol", nVal) +
      tile("C / mol dm⁻³", cVal, mixed) +
      tile("ρ / g dm⁻³", rhoVal);
  }

  function updateCards() {
    var st = (kit.reading().steps) || {};
    var done = 0, now = 0;
    if (st.weighed) { done = 1; now = 1; }
    if (st.transferred && st.rinsed) { done = 2; now = 2; }
    if (st.toMark) { done = 3; now = 3; }
    if (st.mixed) { done = 4; now = -1; }
    cards.forEach(function (c, i) {
      if (!c) return;
      c.classList.toggle("done", i < done);
      c.classList.toggle("now", i === now);
    });
  }

  var FAULT_NOTE = {
    none: "",
    overshoot: "overshoot +2 cm³",
    boatNotRinsed: "boat not rinsed",
    hotSolution: "made up hot"
  };

  function paintTable() {
    if (!tbody) return;
    tbody.innerHTML = "";
    records.forEach(function (rec, idx) {
      var tr = document.createElement("tr");
      if (idx === records.length - 1) tr.className = "fresh";
      var tag = rec.tag ? '<small class="tb-sub">' + rec.tag + "</small>" : "";
      tr.innerHTML =
        "<td>" + rec.solidLabel + tag + "</td>" +
        "<td>" + rec.m + "</td>" +
        "<td>" + rec.M + "</td>" +
        "<td>" + rec.n + "</td>" +
        "<td>" + rec.V + "</td>" +
        "<td>" + rec.C + "</td>" +
        "<td>" + rec.rho + "</td>";
      tbody.appendChild(tr);
    });
    if (rowsLine) {
      rowsLine.textContent =
        "Clean preps: " + (state.cleanDone ? "1" : "0") + " of 1 · Flagged preps: " + (state.flaggedDone ? "1" : "0") + " of 1";
    }
  }

  function setSolid(sol) {
    if (sol !== "na2co3" && sol !== "naoh") return;
    state.solid = sol;
    var mass = sol === "na2co3" ? 5.30 : 4.00;
    kit.setState({ solid: sol, mass_g: mass });
    kit.action("reset");
    solidBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-solid") === sol)); });
    if (hintEl) {
      hintEl.textContent = sol === "na2co3"
        ? "Dried anhydrous Na₂CO₃ (5.30 g, primary standard)."
        : "NaOH pellets (4.00 g): hygroscopic, not a primary standard.";
    }
    paintReadout();
    updateCards();
  }

  function setFault(flt) {
    if (["none", "overshoot", "boatNotRinsed", "hotSolution"].indexOf(flt) < 0) return;
    state.fault = flt;
    kit.setState({ fault: flt });
    faultBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-fault") === flt)); });
    if (hintEl) {
      hintEl.textContent = flt === "none"
        ? "Clean preparation selected: weigh, dissolve, transfer, rinse, fill, invert."
        : "Fault active (" + FAULT_NOTE[flt] + "): complete the preparation to see the error.";
    }
    paintReadout();
  }

  function recordPrep(r) {
    var fault = r.fault || "none";
    var tag = fault === "none" ? "" : FAULT_NOTE[fault] + " (" + r.fmt.errPct + " %)";
    if (fault === "none" && !r.primaryStandard) tag = "hygroscopic pellets";
    records.push({
      solidLabel: r.solid === "na2co3" ? "Na₂CO₃" : "NaOH",
      tag: tag,
      m: r.fmt.mass_g,
      M: String(r.M),
      n: r.fmt.n,
      V: r.fmt.V_dm3,
      C: fault === "none" ? r.fmt.C : r.fmt.Ctrue,
      rho: fault === "none" ? r.fmt.rho : (r.Ctrue * r.M).toPrecision(3)
    });
    if (fault === "none") state.cleanDone = true;
    else state.flaggedDone = true;
    paintTable();
    emit("l02:bench", r);
    if (state.cleanDone && state.flaggedDone && !state.doneSent) {
      state.doneSent = true;
      emit("l02:bench-done", r);
    }
  }

  function runAction(name) {
    if (name === "reset") {
      kit.action("reset");
      if (hintEl) hintEl.textContent = "Bench reset. Start with Weigh.";
      paintReadout();
      updateCards();
      emit("l02:bench-reset", {});
      return;
    }
    if (name === "fill") {
      kit.action("fillStd");
      kit.action("toMark");
      if (hintEl) {
        hintEl.textContent = state.fault === "overshoot"
          ? "Overshot! Meniscus is 2 cm³ above the mark."
          : "Filled to the 250 cm³ mark with the dropper.";
      }
    } else if (name === "dilute") {
      kit.action("dilute");
      var rd = kit.reading();
      records.push({
        solidLabel: rd.solid === "na2co3" ? "Na₂CO₃" : "NaOH",
        tag: "diluted 25.0 → 100 cm³",
        m: "–",
        M: String(rd.M),
        n: (rd.C * 0.025).toPrecision(3),
        V: "0.100",
        C: rd.fmt.dilutionC,
        rho: (rd.dilutionModel.C * rd.M).toPrecision(3)
      });
      paintTable();
      if (hintEl) hintEl.textContent = "Diluted 25.0 cm³ to 100 cm³: C₂ = " + rd.fmt.dilutionC + " mol dm⁻³.";
      toast("Diluted 25.0 cm³ → 100 cm³: C₂ = " + rd.fmt.dilutionC + " mol dm⁻³");
      emit("l02:bench", rd);
    } else {
      kit.action(name);
    }
    if (name === "weigh" && hintEl) hintEl.textContent = "Weighed on tared balance. Next: Dissolve.";
    if (name === "dissolveStd" && hintEl) hintEl.textContent = "Dissolved in distilled water. Next: Transfer.";
    if (name === "transfer" && hintEl) hintEl.textContent = "Transferred through funnel. Next: Rinse.";
    if (name === "rinseStd" && hintEl) hintEl.textContent = "Boat, beaker and funnel rinsed in. Next: Fill.";
    if (name === "invert") {
      var r = kit.reading();
      recordPrep(r);
      if (hintEl) {
        hintEl.textContent = r.fault === "none"
          ? "Mixed! C = " + r.fmt.C + " mol dm⁻³ (ρ = " + r.fmt.rho + " g dm⁻³)."
          : "Flagged (" + FAULT_NOTE[r.fault] + "): true C = " + r.fmt.Ctrue + " mol dm⁻³ (" + r.fmt.errPct + " %).";
      }
      toast(r.fault === "none" ? "Recorded: C = " + r.fmt.C + " mol dm⁻³" : "Flagged run recorded (" + r.fmt.errPct + " %)");
    }
    paintReadout();
    updateCards();
  }

  solidBtns.forEach(function (b) {
    b.addEventListener("click", function () { setSolid(b.getAttribute("data-solid")); });
  });
  faultBtns.forEach(function (b) {
    b.addEventListener("click", function () { setFault(b.getAttribute("data-fault")); });
  });
  $$("#bench-actions [data-act]").forEach(function (b) {
    b.addEventListener("click", function () { runAction(b.getAttribute("data-act")); });
  });

  window.StudyScenes = window.StudyScenes || {};
  window.StudyScenes.bench = {
    setMode: function () {},
    setSolid: setSolid,
    setFault: setFault,
    action: runAction,
    reset: function () { runAction("reset"); },
    reading: function () { return kit.reading(); },
    highlight: function (p) { if (!p) kit.clearHighlight(); else kit.highlight(p); },
    rect: function (p) {
      if (!stage) return null;
      var o = p && kit.parts && kit.parts[p];
      return stage.rectOf(o || kit, 10);
    },
    kit: kit,
    stage: stage
  };

  paintReadout();
  paintTable();
  updateCards();
})();
