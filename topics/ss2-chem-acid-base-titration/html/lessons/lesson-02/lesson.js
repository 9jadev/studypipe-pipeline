/* Lesson 02 · interactions: "Mass, volume or neither?" sort (SortDnD), the concentration explorer
   (#ph-explorer: NaOH and Na2CO3 pins in 250 cm³), and the Soap Works bridge (#bridge).
   LessonKit (loaded earlier) runs Do Now, Wonder Wall, quiz, rating, recall and locked solutions. */
(function () {
  "use strict";
  var D = window.L02;
  if (!D) return;

  var toast = window.LessonKit ? window.LessonKit.toast : function () {};
  var emit = function (n, d) { document.dispatchEvent(new CustomEvent(n, { detail: d || {} })); };
  var burst = function (el, n) {
    if (window.StudyNarrator && window.StudyNarrator.burst && el) {
      window.StudyNarrator.burst(el.getBoundingClientRect(), n || 14);
    }
  };

  // recall box (built by LessonKit) goes into #recall-box
  var rb = document.getElementById("recall-box");
  var rc = document.querySelector("#reflect .aq.recall");
  if (rb && rc) rb.appendChild(rc);

  // ============ 1. Sort (SortDnD bins) ============
  var tray = document.getElementById("sort-tray");
  var bins = Array.prototype.slice.call(document.querySelectorAll("#chem-sort .bin"));
  var picked = null;

  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function buildSort() {
    if (!tray) return;
    tray.innerHTML = "";
    bins.forEach(function (b) { b.querySelector(".drop").innerHTML = ""; });
    var fb = document.getElementById("sort-feedback");
    if (fb) { fb.classList.remove("on"); fb.innerHTML = ""; }
    var sc = document.getElementById("sort-score");
    if (sc) sc.textContent = "";
    shuffle(D.items).forEach(function (it) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "sort-item";
      b.setAttribute("data-id", it.id);
      b.innerHTML = '<span class="emo" aria-hidden="true">' + it.emo + "</span>" + it.name;
      if (window.SortDnD) SortDnD.attach(b, { bins: bins, onDrop: place, onTap: pick });
      tray.appendChild(b);
    });
  }

  function pick(b) {
    if (picked) picked.classList.remove("picked");
    picked = picked === b ? null : b;
    if (picked) picked.classList.add("picked");
    bins.forEach(function (bn) { bn.classList.toggle("ready", !!picked); });
  }

  function place(b, bin) {
    b.classList.remove("picked", "right", "wrong");
    bin.querySelector(".drop").appendChild(b);
    picked = null;
    bins.forEach(function (bn) { bn.classList.remove("ready", "over"); });
  }

  bins.forEach(function (bin) {
    bin.addEventListener("click", function (e) {
      if (e.target.closest(".sort-item")) return;
      if (picked) place(picked, bin);
    });
    bin.addEventListener("keydown", function (e) {
      if ((e.key === "Enter" || e.key === " ") && picked) {
        e.preventDefault();
        place(picked, bin);
      }
    });
  });

  function checkSort() {
    var placed = 0, right = 0, out = [];
    D.items.forEach(function (it) {
      var el = document.querySelector('#chem-sort .sort-item[data-id="' + it.id + '"]');
      var bin = el && el.closest(".bin");
      var chosen = bin ? bin.getAttribute("data-bin") : null;
      if (chosen) placed++;
      var ok = chosen === it.bin;
      if (ok) right++;
      if (el) {
        el.classList.toggle("right", ok);
        el.classList.toggle("wrong", !!chosen && !ok);
      }
      out.push('<div class="fb-row"><span class="' + (ok ? "ok" : "no") + '">' + (ok ? "✓" : "✗") + "</span><b>" + it.emo + " " + it.name + "</b><span>" + D.bins[it.bin] + ". " + it.why + "</span></div>");
    });
    if (placed < D.items.length) {
      toast("Place all " + D.items.length + " cards first. " + (D.items.length - placed) + " still in the tray.");
      return;
    }
    document.getElementById("sort-score").textContent =
      "You got " + right + " / " + D.items.length + (right === D.items.length ? ". Perfect!" : ". Read the reasons below.");
    var fb = document.getElementById("sort-feedback");
    fb.innerHTML = out.join("");
    fb.classList.add("on");
    if (right >= 8) burst(document.getElementById("sort-score"), 20);
    emit("l02:sort", { correct: right, total: D.items.length });
  }

  if (tray) {
    buildSort();
    document.getElementById("sort-check").addEventListener("click", checkSort);
    document.getElementById("sort-reset").addEventListener("click", buildSort);
  }

  // ============ 2. Concentration explorer (#ph-explorer) ============
  var track = document.getElementById("ph-track");
  if (track) {
    var info = document.getElementById("ph-info");
    var pinEls = [];
    var setBar = function (id, frac, txt) {
      var el = document.getElementById(id);
      if (el) el.style.setProperty("--w", Math.max(0, Math.min(100, frac * 100)) + "%");
      var b = document.querySelector('#ph-bars [data-b="' + id + '"]');
      if (b) b.textContent = txt;
    };
    var showPin = function (i, quiet) {
      var p = D.pins[i];
      if (!p) return;
      pinEls.forEach(function (el, k) { el.setAttribute("aria-pressed", String(k === i)); });
      var rho = p.C * p.M;
      var n = p.C * p.V_dm3;
      var m = n * p.M;
      info.innerHTML =
        "<b>" + p.solute + "</b> (M = " + p.M + " g mol⁻¹) at <b>" + p.C.toPrecision(3) + " mol dm⁻³</b>: " +
        "mass concentration ρ = C × M = <b>" + rho.toPrecision(3) + " g dm⁻³</b>. " +
        "In <b>250 cm³</b> (0.250 dm³) there are <b>" + n.toPrecision(3) + " mol</b>, which is <b>" + m.toPrecision(3) + " g</b> of solute.";
      var bars = document.getElementById("ph-bars");
      if (bars) bars.setAttribute("aria-hidden", "false");
      setBar("pb-C", p.C / 0.45, p.C.toPrecision(3) + " mol dm⁻³");
      setBar("pb-rho", rho / 24.0, rho.toPrecision(3) + " g dm⁻³");
      emit("l02:pin", { key: p.key, solute: p.solute, C: p.C, rho: rho, m_250: m });
      if (!quiet) emit("kit:pin", { key: p.key, index: i });
    };
    D.pins.forEach(function (p, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "pos-pin";
      b.setAttribute("aria-pressed", "false");
      b.textContent = p.label;
      b.addEventListener("click", function () { showPin(i); });
      track.appendChild(b);
      pinEls.push(b);
    });
    D.showPin = showPin;
  }

  // ============ 3. The bridge: from a handful to a standard solution ============
  var card = document.getElementById("bridge-card");
  if (card) {
    var ANS = D.bridge.answers;
    var pickd = {};
    var verdict = document.getElementById("bridge-verdict");
    var pickOpt = function (q, v) {
      pickd[q] = v;
      Array.prototype.forEach.call(card.querySelectorAll('[data-q="' + q + '"] button'), function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-v") === v));
        b.classList.remove("ok", "no");
      });
    };
    Array.prototype.forEach.call(card.querySelectorAll(".bridge-q"), function (qEl) {
      var q = qEl.getAttribute("data-q");
      Array.prototype.forEach.call(qEl.querySelectorAll("button"), function (b) {
        b.addEventListener("click", function () { pickOpt(q, b.getAttribute("data-v")); });
      });
    });
    var check = function () {
      var keys = Object.keys(ANS);
      if (keys.some(function (k) { return !pickd[k]; })) {
        toast("Answer all three questions first.");
        return;
      }
      var all = true;
      keys.forEach(function (k) {
        var ok = pickd[k] === ANS[k];
        if (!ok) all = false;
        Array.prototype.forEach.call(card.querySelectorAll('[data-q="' + k + '"] button'), function (b) {
          b.classList.toggle("ok", b.getAttribute("data-v") === ANS[k]);
          b.classList.toggle("no", b.getAttribute("data-v") === pickd[k] && !ok);
        });
      });
      verdict.classList.add("on");
      verdict.classList.toggle("bad", !all);
      verdict.innerHTML = all
        ? "<strong>Case settled: a handful cannot be a standard.</strong> For 250 cm³ of 0.400 mol dm⁻³ NaOH, you need n = 0.400 × 0.250 = 0.100 mol, which is m = 0.100 × 40 = 4.00 g of real NaOH. Because NaOH pellets are hygroscopic and absorb water and CO₂ from the air, a chemist first weighs dried anhydrous Na₂CO₃ (a primary standard) and uses it to check the acid, then titrates Mama Sade's jerrycan. <span class=\"model-tag\">Story numbers are a teaching model, not real measurements.</span>"
        : "<strong>Not quite.</strong> Check the green rings: 0.400 mol dm⁻³ × 0.250 dm³ = 0.100 mol, so m = 0.100 × 40 = 4.00 g of real NaOH. Open-sack NaOH pellets absorb water and CO₂, so we start with dried anhydrous Na₂CO₃ as a primary standard.";
      if (all) burst(verdict, 24);
      emit("l02:bridge", { correct: all });
    };
    document.getElementById("bridge-check").addEventListener("click", check);
    document.getElementById("bridge-reset").addEventListener("click", function () {
      pickd = {};
      verdict.classList.remove("on", "bad");
      verdict.innerHTML = "";
      Array.prototype.forEach.call(card.querySelectorAll(".bridge-q button"), function (b) {
        b.setAttribute("aria-pressed", "false");
        b.classList.remove("ok", "no");
      });
    });
    D.bridge.ui = {
      check: check,
      solve: function () {
        pickOpt("mass", "4.00");
        pickOpt("why", "hygroscopic");
        pickOpt("first", "na2co3");
        check();
      }
    };
  }
})();
