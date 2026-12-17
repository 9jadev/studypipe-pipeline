/* Lesson 07 · 2D Paper.js "Which-Theorem-Applies" Solver Bench (window.StudyScenes.bench)
   Wraps window.CircleTheorems2D in mode: "solver" with Mark, Match, Move controls,
   numerical + WAEC reason checker, and live audit logging. */
(function () {
  "use strict";

  var canvas = document.getElementById("bench-canvas");
  if (!canvas) return;

  var D = window.L07 || {};
  var emit = function (name, detail) { document.dispatchEvent(new CustomEvent(name, { detail: detail || {} })); };
  var burst = function (el, n) { if (window.StudyNarrator && el) window.StudyNarrator.burst(el.getBoundingClientRect(), n || 14); };

  var presetWrap = document.getElementById("preset-picker");
  var targetWrap = document.getElementById("target-pills");
  var markBtn = document.getElementById("mark-btn");
  var auxBtn = document.getElementById("aux-btn");
  var resetBtn = document.getElementById("bench-reset");
  var valInput = document.getElementById("solver-val");
  var reasonSel = document.getElementById("reason-picker");
  var checkBtn = document.getElementById("solver-check");
  var solveBtn = document.getElementById("solver-solve");
  var fbEl = document.getElementById("solver-fb");
  var givensEl = document.getElementById("solver-givens");

  var rdPreset = document.getElementById("rd-preset");
  var rdTarget = document.getElementById("rd-target");
  var rdPattern = document.getElementById("rd-pattern");
  var rdCount = document.getElementById("rd-count");

  var completedPresets = {};
  var benchDoneSent = false;
  var kit = null;

  function setMethodStep(n) {
    for (var i = 1; i <= 4; i++) {
      var m = document.getElementById("m" + i);
      if (!m) continue;
      m.classList.toggle("now", i === n);
      if (i < n) m.classList.add("done");
    }
  }

  function populateReasons() {
    if (!reasonSel || !D.reasons) return;
    reasonSel.innerHTML = '<option value="">Choose WAEC reason…</option>';
    D.reasons.forEach(function (r) {
      var opt = document.createElement("option");
      opt.value = r.key;
      opt.textContent = r.label;
      reasonSel.appendChild(opt);
    });
  }

  function buildPresetChips() {
    if (!presetWrap || !D.presets) return;
    presetWrap.innerHTML = "";
    D.presets.forEach(function (p) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "ct-chip";
      b.setAttribute("data-preset", p.id);
      b.setAttribute("aria-pressed", p.id === "oke-ado" ? "true" : "false");
      b.textContent = p.short;
      b.addEventListener("click", function () {
        if (!kit) return;
        kit.setState({ preset: p.id });
        if (fbEl) { fbEl.textContent = "Loaded " + p.title + ". Mark equal lengths, then tap a target angle."; fbEl.className = "ct-fb"; }
        setMethodStep(2);
      });
      presetWrap.appendChild(b);
    });
  }

  function syncUI(r) {
    if (!r) return;
    if (rdPreset) rdPreset.textContent = (r.title || "Oke-Ado").replace(/^\d+\.\s*/, "");
    if (rdTarget) rdTarget.textContent = r.targetInfo ? r.targetInfo.label : "–";
    if (rdPattern) rdPattern.textContent = r.activePattern ? r.activePattern.split("(")[0].trim() : "–";
    if (rdCount) rdCount.textContent = (r.solvedCount || 0) + " / " + (r.totalCount || 0);
    if (givensEl) givensEl.textContent = "Given: " + (r.givens || "") + " · Pattern: " + (r.activePattern || "");

    if (presetWrap) {
      Array.prototype.forEach.call(presetWrap.querySelectorAll("button"), function (b) {
        var pid = b.getAttribute("data-preset");
        b.setAttribute("aria-pressed", String(pid === r.preset));
        b.classList.toggle("done", !!completedPresets[pid]);
      });
    }
    if (markBtn) markBtn.setAttribute("aria-pressed", String(!!r.marked));
    if (auxBtn) auxBtn.setAttribute("aria-pressed", String(!!r.auxLines));

    if (targetWrap && r.targets) {
      targetWrap.innerHTML = "";
      r.targets.forEach(function (t) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "ct-pill" + (r.solved && r.solved[t.key] ? " solved" : "");
        b.setAttribute("aria-pressed", String(t.key === r.target));
        b.textContent = r.solved && r.solved[t.key] ? (t.label + " = " + t.val + "° ✓") : (t.label + " = ?");
        b.addEventListener("click", function () {
          if (!kit) return;
          kit.action("selectTarget", t.key);
          if (valInput) valInput.value = "";
          if (reasonSel) reasonSel.value = "";
          setMethodStep(3);
        });
        targetWrap.appendChild(b);
      });
    }
  }

  function checkCompletion(r) {
    if (!r || !r.valid) return;
    completedPresets[r.preset] = true;
    var countDone = Object.keys(completedPresets).length;
    if (!benchDoneSent && completedPresets["oke-ado"] && countDone >= 3) {
      benchDoneSent = true;
      emit("l7:bench-done", { presetsCompleted: countDone });
    }
  }

  function handleCheck(valOverride, reasonOverride) {
    if (!kit) return null;
    var cur = kit.reading();
    var tInfo = cur.targetInfo;
    if (!tInfo) return null;
    var rawVal = valOverride !== undefined ? valOverride : (valInput ? valInput.value.trim() : "");
    var rKey = reasonOverride !== undefined ? reasonOverride : (reasonSel ? reasonSel.value : "");
    if (rawVal === "" || isNaN(Number(rawVal))) {
      if (fbEl) { fbEl.textContent = "Enter a degree value for " + tInfo.label + " first."; fbEl.className = "ct-fb err"; }
      return { ok: false };
    }
    if (!rKey) {
      if (fbEl) { fbEl.textContent = "Pick the bracketed WAEC reason — numbers alone lose marks!"; fbEl.className = "ct-fb err"; }
      return { ok: false };
    }
    var res = kit.action("checkStep", { target: tInfo.key, value: Number(rawVal), reasonKey: rKey });
    if (res && res.ok) {
      var after = kit.reading();
      if (fbEl) {
        fbEl.textContent = "✓ " + tInfo.label + " = " + tInfo.val + "° (" + tInfo.reasonText + ")";
        fbEl.className = "ct-fb ok";
      }
      if (valInput) valInput.value = "";
      if (reasonSel) reasonSel.value = "";
      setMethodStep(4);
      burst(checkBtn || canvas, 14);
      emit("l7:bench", {
        preset: cur.preset,
        presetTitle: cur.title,
        target: tInfo.key,
        label: tInfo.label,
        val: tInfo.val,
        pattern: tInfo.pattern,
        reasonText: tInfo.reasonText,
        solvedCount: after.solvedCount,
        totalCount: after.totalCount
      });
      checkCompletion(after);
    } else if (res) {
      var msg = !res.numOk && !res.reasonOk
        ? "Check both the degree value and WAEC reason. Hint: " + (res.hint || "")
        : !res.numOk
          ? "Reason matches, but recheck the angle value. Hint: " + (res.hint || "")
          : "Angle value is right, but pick the exact WAEC reason for " + tInfo.pattern + ".";
      if (fbEl) { fbEl.textContent = "✗ " + msg; fbEl.className = "ct-fb err"; }
    }
    return res;
  }

  function solveCurrentStep() {
    if (!kit) return;
    var cur = kit.reading();
    var tInfo = cur && cur.targetInfo;
    if (!tInfo) return;
    if (valInput) valInput.value = String(tInfo.val);
    if (reasonSel) reasonSel.value = tInfo.reasonKey;
    handleCheck(tInfo.val, tInfo.reasonKey);
  }

  populateReasons();
  buildPresetChips();

  if (window.CircleTheorems2D && typeof window.paper !== "undefined") {
    kit = window.CircleTheorems2D.create({
      canvas: canvas,
      mode: "solver",
      preset: "oke-ado",
      r_m: 10,
      onChange: function (r) { syncUI(r); }
    });
    syncUI(kit.reading());
  } else {
    var fb = document.querySelector("#bench-stage .stage-fallback");
    if (fb) fb.style.display = "flex";
  }

  if (markBtn) markBtn.addEventListener("click", function () {
    if (!kit) return;
    kit.action("markAll");
    setMethodStep(2);
    if (fbEl) { fbEl.textContent = "Marked equal radii and 90° right angles. Now tap a target angle!"; fbEl.className = "ct-fb"; }
  });
  if (auxBtn) auxBtn.addEventListener("click", function () {
    if (!kit) return;
    kit.action("toggleAux");
    if (fbEl) { fbEl.textContent = "Toggled auxiliary-line overlay."; fbEl.className = "ct-fb"; }
  });
  if (resetBtn) resetBtn.addEventListener("click", function () {
    if (!kit) return;
    kit.action("reset");
    if (valInput) valInput.value = "";
    if (reasonSel) reasonSel.value = "";
    if (fbEl) { fbEl.textContent = "Solver reset. Start with Step 1: Mark Equal Radii & 90°."; fbEl.className = "ct-fb"; }
    setMethodStep(1);
    emit("l7:bench-reset", {});
  });
  if (checkBtn) checkBtn.addEventListener("click", function () { handleCheck(); });
  if (solveBtn) solveBtn.addEventListener("click", solveCurrentStep);
  if (valInput) valInput.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); handleCheck(); } });

  var domParts = {
    "preset-picker": presetWrap,
    "mark-btn": markBtn,
    "aux-btn": auxBtn,
    "reason-picker": reasonSel
  };

  window.StudyScenes = window.StudyScenes || {};
  window.StudyScenes.bench = {
    rect: function (part) {
      if (part && domParts[part]) return domParts[part].getBoundingClientRect();
      return kit ? kit.rect(part) : canvas.getBoundingClientRect();
    },
    highlight: function (part) {
      if (kit) kit.highlight(part);
    },
    setPreset: function (id) {
      if (kit) kit.setState({ preset: id });
    },
    markAll: function () {
      if (kit) { kit.setState({ marked: true }); setMethodStep(2); }
    },
    toggleAux: function (force) {
      if (!kit) return;
      if (typeof force === "boolean") kit.setState({ auxLines: force });
      else kit.action("toggleAux");
    },
    selectTarget: function (key) {
      if (kit) kit.action("selectTarget", key);
    },
    checkStep: handleCheck,
    solveCurrent: solveCurrentStep,
    solveAll: function () {
      if (!kit) return;
      var cur = kit.reading();
      if (!cur || !cur.targets) return;
      cur.targets.forEach(function (t) {
        if (!cur.solved[t.key]) {
          kit.action("selectTarget", t.key);
          handleCheck(t.val, t.reasonKey);
        }
      });
    },
    reset: function () {
      if (resetBtn) resetBtn.click();
    },
    reading: function () { return kit ? kit.reading() : null; }
  };
})();
