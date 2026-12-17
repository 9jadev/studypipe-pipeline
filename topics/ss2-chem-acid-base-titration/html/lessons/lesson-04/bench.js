/* Lesson 04 · Virtual Titration Calculation Bench (window.StudyScenes.bench)
   Uses TitrationBench in "titrate" mode with board: true, plus DOM #calc-panel (panelFormula, panelMoles)
   showing the formula route and mole route side by side. Emits l4:bench and l4:bench-done. */
(function () {
  "use strict";
  var D = window.L04;
  var root = document.getElementById("bench-stage");
  var canvas = document.getElementById("bench-canvas");
  if (!root || !canvas || !D) return;

  var $ = function (s) { return document.querySelector(s); };
  var emit = function (n, d) { document.dispatchEvent(new CustomEvent(n, { detail: d || {} })); };

  var readoutEl = $("#bench-readout");
  var toastEl = $("#bench-toast"), toastT;
  var hintEl = $("#bench-hint");
  var titreInput = $("#bench-titre");
  var pairBtns = Array.prototype.slice.call(document.querySelectorAll("#bench-ctl [data-pair]"));
  var stepFBtn = $("#bench-step-f");
  var stepMBtn = $("#bench-step-m");
  var checkBtn = $("#bench-check");
  var resetBtn = $("#bench-reset");
  var tbody = $("#results-table tbody");
  var varsLine = $("#vars-line");

  var calcPanel = $("#calc-panel");
  var panelFormula = $("#panel-formula");
  var panelMoles = $("#panel-moles");
  var ratioChipEl = $("#calc-ratio-chip");

  function toast(m) {
    if (!toastEl) return;
    toastEl.textContent = m;
    toastEl.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove("show"); }, 3400);
  }

  function sig3(x) {
    if (!isFinite(x) || x === 0) return "0.000";
    var p = Math.pow(10, 3 - Math.ceil(Math.log10(Math.abs(x))));
    var r = Math.round(x * p) / p;
    if (r >= 100) return r.toFixed(0);
    if (r >= 10) return r.toFixed(1);
    if (r >= 1) return r.toFixed(2);
    if (r >= 0.1) return r.toFixed(3);
    if (r >= 0.01) return r.toFixed(4);
    return r.toPrecision(3);
  }

  // ---------- 3D TitrationBench ----------
  var kit = null, stage = null;
  if (window.TitrationBench && window.SceneKit && typeof THREE !== "undefined") {
    try {
      kit = TitrationBench.create({
        mode: "titrate",
        pair: "hcl-naoh",
        indicator: "mo",
        board: true,
        labels: window.innerWidth >= 560
      });
      stage = SceneKit.createStage({
        root: root,
        canvas: canvas,
        fov: 38,
        pitch: 0.22,
        yaw: 0.38,
        onFrame: function (dt, t) { if (kit && kit.update) kit.update(dt, t); }
      });
      if (stage) {
        stage.rig.add(kit);
        stage.start();
      }
    } catch (e) {
      kit = null;
      stage = null;
    }
  }
  if (!kit || !stage) {
    root.classList.add("no-webgl");
  }

  // ---------- State ----------
  var state = {
    pairKey: "hcl-naoh",
    titre: 20.00,
    fSteps: 0,
    mSteps: 0,
    checked: false,
    solved: {}
  };

  function getPreset(key) {
    for (var i = 0; i < D.presets.length; i++) {
      if (D.presets[i].key === key) return D.presets[i];
    }
    return D.presets[0];
  }

  function compute(preset, titre) {
    var V_t = Math.max(0.5, Math.min(49.5, +titre || preset.titreDefault));
    var C_k = preset.C_known;
    var V_u = preset.V_flask;
    var na = preset.na, nb = preset.nb;

    // n_known in mol
    var n_k = (C_k * V_t) / 1000;
    // ratio unknown / known
    var n_u = preset.unknownRole === "base" ? n_k * (nb / na) : n_k * (na / nb);
    var V_u_dm3 = V_u / 1000;
    var C_u = n_u / V_u_dm3;
    var rho = C_u * preset.M_unknown;

    var ratioFrac = na + " / " + nb;
    var factorStr = preset.unknownRole === "base"
      ? (na === 1 ? "" : na + " × ")
      : (nb === 1 ? "" : nb + " × ");
    var topStr = preset.unknownRole === "base"
      ? (nb === 1 ? "" : nb + " × ")
      : (na === 1 ? "" : na + " × ");

    var f1 = preset.eq + " (nₐ : n_b = " + preset.ratio + ")";
    var f2 = preset.unknownRole === "base"
      ? "C_b = (" + topStr + "Cₐ × Vₐ) ÷ (" + factorStr + "V_b)"
      : "Cₐ = (" + topStr + "C_b × V_b) ÷ (" + factorStr + "Vₐ)";
    var denom = preset.unknownRole === "base" ? (na * V_u) : (nb * V_u);
    var numer = preset.unknownRole === "base" ? (nb * C_k * V_t) : (na * C_k * V_t);
    var f3 = (preset.unknownRole === "base" ? "C_b = " : "Cₐ = ") +
      "(" + topStr + C_k.toFixed(3) + " × " + V_t.toFixed(2) + ") ÷ (" + factorStr + V_u.toFixed(1) + ") = " +
      numer.toFixed(3) + " ÷ " + denom.toFixed(1) + " = " + sig3(C_u) + " mol dm⁻³";
    var f4 = "ρ = " + sig3(C_u) + " × " + preset.M_unknown + " = " + sig3(rho) + " g dm⁻³";

    var m1 = "n(" + preset.knownName + ") = (" + C_k.toFixed(3) + " × " + V_t.toFixed(2) + ") ÷ 1000 = " + n_k.toFixed(5) + " mol";
    var m2 = preset.unknownRole === "base"
      ? "n(" + preset.unknownName + ") = " + n_k.toFixed(5) + (na === 1 && nb === 1 ? "" : " × " + nb + " ÷ " + na) + " = " + n_u.toFixed(5) + " mol"
      : "n(" + preset.unknownName + ") = " + n_k.toFixed(5) + (na === 1 && nb === 1 ? "" : " × " + na + " ÷ " + nb) + " = " + n_u.toFixed(5) + " mol";
    var m3 = "V(" + preset.unknownName + ") = " + V_u.toFixed(1) + " cm³ = " + V_u_dm3.toFixed(4) + " dm³";
    var m4 = "C = " + n_u.toFixed(5) + " ÷ " + V_u_dm3.toFixed(4) + " = " + sig3(C_u) + " mol dm⁻³ (matches formula!)";

    return {
      C: C_u,
      C_str: sig3(C_u),
      rho: rho,
      rho_str: sig3(rho),
      n_k: n_k,
      n_u: n_u,
      ratioFrac: ratioFrac,
      formulaLines: [f1, f2, f3, f4],
      moleLines: [m1, m2, m3, m4]
    };
  }

  function renderPanels() {
    var preset = getPreset(state.pairKey);
    var res = compute(preset, state.titre);

    if (ratioChipEl) {
      ratioChipEl.innerHTML = "<b>" + preset.eq + "</b> · Ratio <code>" + preset.ratio + "</code> · Unknown: <b>" + preset.unknownName + "</b>";
    }

    function fillList(box, lines, count, emptyMsg) {
      if (!box) return;
      var ol = box.querySelector("ol");
      if (!ol) return;
      if (count === 0) {
        ol.innerHTML = '<li class="tt-wait">' + emptyMsg + "</li>";
        return;
      }
      var html = "";
      for (var i = 0; i < count; i++) {
        html += "<li>" + lines[i] + "</li>";
      }
      ol.innerHTML = html;
    }

    fillList(panelFormula, res.formulaLines, state.fSteps, "Tap Step formula to start.");
    fillList(panelMoles, res.moleLines, state.mSteps, "Tap Step moles to start.");

    if (readoutEl) {
      readoutEl.innerHTML =
        "<div><span>Pair</span><b>" + preset.label + "</b></div>" +
        "<div><span>Ratio</span><b>" + preset.ratio + "</b></div>" +
        "<div><span>Titre</span><b>" + state.titre.toFixed(2) + " cm³</b></div>" +
        '<div class="hot"><span>C unknown</span><b>' + (state.checked ? res.C_str + " mol dm⁻³" : "—") + "</b></div>";
    }
  }

  function updateMethodCards() {
    var solvedCount = Object.keys(state.solved).length;
    var cards = [$("#m1"), $("#m2"), $("#m3"), $("#m4")];
    cards.forEach(function (c) { if (c) c.classList.remove("now", "done"); });
    if (state.fSteps > 0 || state.mSteps > 0) {
      if (cards[0]) cards[0].classList.add("done");
      if (cards[1]) cards[1].classList.add("done");
      if (cards[2]) cards[2].classList.add(state.checked ? "done" : "now");
      if (cards[3] && state.checked) cards[3].classList.add("done");
    } else {
      if (cards[0]) cards[0].classList.add("now");
    }
    if (varsLine) {
      varsLine.textContent = "Presets solved: " + solvedCount + " of 3 (HCl/NaOH · HCl/Na₂CO₃ · NaOH/H₂SO₄)";
    }
  }

  function setPair(key, quiet) {
    var preset = getPreset(key);
    state.pairKey = preset.key;
    state.titre = preset.titreDefault;
    state.fSteps = 0;
    state.mSteps = 0;
    state.checked = false;
    if (titreInput) titreInput.value = state.titre.toFixed(2);
    pairBtns.forEach(function (b) {
      var on = b.getAttribute("data-pair") === state.pairKey;
      b.setAttribute("aria-pressed", String(on));
      if (state.solved[b.getAttribute("data-pair")]) b.classList.add("tried");
    });
    if (kit) {
      try {
        kit.setState({ pair: state.pairKey, indicator: "mo", board: true });
      } catch (e) {}
    }
    renderPanels();
    updateMethodCards();
    if (!quiet && hintEl) {
      hintEl.textContent = "Loaded " + preset.label + " (titre " + state.titre.toFixed(2) + " cm³). Step formula and moles, then Check.";
    }
  }

  function stepFormula() {
    if (state.fSteps < 4) state.fSteps++;
    renderPanels();
    updateMethodCards();
  }

  function stepMoles() {
    if (state.mSteps < 4) state.mSteps++;
    renderPanels();
    updateMethodCards();
  }

  function check() {
    var preset = getPreset(state.pairKey);
    if (titreInput) {
      var v = parseFloat(titreInput.value);
      if (isFinite(v) && v >= 5 && v <= 45) state.titre = v;
    }
    state.fSteps = 4;
    state.mSteps = 4;
    state.checked = true;
    state.solved[preset.key] = true;

    if (kit) {
      try {
        kit.action("runTo", { reading: state.titre, instant: false });
      } catch (e) {}
    }

    var res = compute(preset, state.titre);
    renderPanels();
    updateMethodCards();

    pairBtns.forEach(function (b) {
      if (state.solved[b.getAttribute("data-pair")]) b.classList.add("tried");
    });

    if (tbody) {
      var empty = tbody.querySelector(".tt-empty");
      if (empty) empty.remove();
      Array.prototype.forEach.call(tbody.children, function (tr) { tr.classList.remove("fresh"); });
      var tr = document.createElement("tr");
      tr.className = "fresh";
      tr.innerHTML =
        "<td><b>" + preset.label + "</b><small>" + preset.unknownName + "</small></td>" +
        "<td>" + preset.ratio + "</td>" +
        "<td>" + state.titre.toFixed(2) + "</td>" +
        "<td>" + res.C_str + "</td>" +
        "<td>" + res.rho_str + "</td>";
      tbody.appendChild(tr);
    }

    toast(preset.label + ": C = " + res.C_str + " mol dm⁻³ (" + res.rho_str + " g dm⁻³)");
    if (hintEl) hintEl.textContent = "Checked! Formula and mole routes both give " + res.C_str + " mol dm⁻³.";

    var kitReading = kit ? kit.reading() : {};
    var detail = Object.assign({}, kitReading, {
      pair: preset.key,
      titre: state.titre,
      C: res.C,
      rho: res.rho
    });
    emit("l4:bench", detail);

    if (Object.keys(state.solved).length >= 3) {
      emit("l4:bench-done", { solved: Object.keys(state.solved) });
    }
  }

  function reset() {
    state.solved = {};
    pairBtns.forEach(function (b) { b.classList.remove("tried"); });
    if (tbody) {
      tbody.innerHTML = '<tr class="tt-empty"><td colspan="5">Your solved cases appear here, one row per check.</td></tr>';
    }
    if (kit) {
      try { kit.reset(); } catch (e) {}
    }
    setPair("hcl-naoh", true);
    if (hintEl) hintEl.textContent = "Choose a pair, step through both routes, then tap Check.";
    emit("l4:bench-reset", {});
  }

  pairBtns.forEach(function (b) {
    b.addEventListener("click", function () { setPair(b.getAttribute("data-pair")); });
  });
  if (titreInput) {
    titreInput.addEventListener("change", function () {
      var v = parseFloat(titreInput.value);
      if (isFinite(v)) {
        state.titre = Math.max(5, Math.min(45, v));
        state.checked = false;
        renderPanels();
      }
    });
  }
  if (stepFBtn) stepFBtn.addEventListener("click", stepFormula);
  if (stepMBtn) stepMBtn.addEventListener("click", stepMoles);
  if (checkBtn) checkBtn.addEventListener("click", check);
  if (resetBtn) resetBtn.addEventListener("click", reset);

  // ---------- StudyScenes.bench API ----------
  function domRect(el) {
    var r = (el || canvas).getBoundingClientRect();
    return { left: r.left, top: r.top, width: r.width, height: r.height };
  }

  window.StudyScenes = window.StudyScenes || {};
  window.StudyScenes.bench = {
    setMode: function (m) { setPair(m); },
    setPair: setPair,
    stepFormula: stepFormula,
    stepMoles: stepMoles,
    check: check,
    reset: reset,
    highlight: function (part) {
      if (panelFormula) panelFormula.classList.remove("tt-hl");
      if (panelMoles) panelMoles.classList.remove("tt-hl");
      if (ratioChipEl) ratioChipEl.classList.remove("tt-hl");
      if (part === "panelFormula" && panelFormula) { panelFormula.classList.add("tt-hl"); if (kit) kit.highlight(null); return; }
      if (part === "panelMoles" && panelMoles) { panelMoles.classList.add("tt-hl"); if (kit) kit.highlight(null); return; }
      if (part === "ratioChips" && ratioChipEl) { ratioChipEl.classList.add("tt-hl"); }
      if (kit) kit.highlight(part || null);
    },
    rect: function (part) {
      if (part === "panelFormula" && panelFormula) return domRect(panelFormula);
      if (part === "panelMoles" && panelMoles) return domRect(panelMoles);
      if (part === "ratioChips" && ratioChipEl) return domRect(ratioChipEl);
      var obj = part;
      if (typeof part === "string") obj = kit && kit.parts ? kit.parts[part] : null;
      if (stage && obj) return stage.rectOf(obj);
      return domRect(canvas);
    },
    reading: function () { return kit ? kit.reading() : null; },
    kit: kit
  };

  setPair("hcl-naoh", true);
})();
