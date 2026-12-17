/* Lesson 03 · Interactions: Sort game (SortDnD), Position Explorer (#pos-explorer), and The Bridge (#bridge).
   LessonKit (loaded earlier) runs Do Now, Wonder Wall, quiz, self-rating, recall and locked solutions. */
(function () {
  "use strict";
  var D = window.L03;
  if (!D) return;

  var toast = window.LessonKit ? window.LessonKit.toast : function () {};
  var emit = function (n, d) { document.dispatchEvent(new CustomEvent(n, { detail: d || {} })); };
  var burst = function (el, n) {
    if (window.StudyNarrator && window.StudyNarrator.burst && el) {
      window.StudyNarrator.burst(el.getBoundingClientRect(), n || 14);
    }
  };

  // Move recall box built by LessonKit into #recall-box
  var rb = document.getElementById("recall-box");
  var rc = document.querySelector("#reflect .aq.recall");
  if (rb && rc) rb.appendChild(rc);

  // ============ 1. Sort Game (SortDnD) ============
  var tray = document.getElementById("sort-tray");
  var bins = Array.prototype.slice.call(document.querySelectorAll("#titration-sort .bin"));
  var picked = null;

  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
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
      var el = document.querySelector('#titration-sort .sort-item[data-id="' + it.id + '"]');
      var bin = el && el.closest(".bin");
      var chosen = bin ? bin.getAttribute("data-bin") : null;
      if (chosen) placed++;
      var ok = chosen === it.bin;
      if (ok) right++;
      if (el) {
        el.classList.toggle("right", ok);
        el.classList.toggle("wrong", !!chosen && !ok);
      }
      out.push('<div class="fb-row"><span class="' + (ok ? "ok" : "no") + '">' + (ok ? "✓" : "✗") + "</span><b>" +
        it.emo + " " + it.name + "</b><span>" + D.bins[it.bin] + ". " + it.why + "</span></div>");
    });
    if (placed < D.items.length) {
      toast("Place all " + D.items.length + " cards first. " + (D.items.length - placed) + " still in the tray.");
      return;
    }
    var sc = document.getElementById("sort-score");
    if (sc) sc.textContent = "You got " + right + " / " + D.items.length + (right === D.items.length ? ". Perfect!" : ". Read the reasons below.");
    var fb = document.getElementById("sort-feedback");
    if (fb) { fb.innerHTML = out.join(""); fb.classList.add("on"); }
    if (right >= 8) burst(sc, 18);
    emit("l03:sort", { correct: right, total: D.items.length });
  }

  if (tray) {
    buildSort();
    var chk = document.getElementById("sort-check");
    var rst = document.getElementById("sort-reset");
    if (chk) chk.addEventListener("click", checkSort);
    if (rst) rst.addEventListener("click", buildSort);
  }

  // ============ 2. Position Explorer (#pos-explorer) ============
  var track = document.getElementById("pos-track");
  var info = document.getElementById("pos-info");
  var pinEls = [];

  function setBar(id, frac, txt) {
    var el = document.getElementById(id);
    if (el) el.style.setProperty("--w", Math.max(0, Math.min(100, frac * 100)) + "%");
    var b = document.querySelector('#pos-bars [data-b="' + id + '"]');
    if (b) b.textContent = txt;
  }

  function showPin(i, quiet) {
    var p = D.pins[i];
    if (!p || !info) return;
    pinEls.forEach(function (el, k) { el.setAttribute("aria-pressed", String(k === i)); });
    var nAcid = D.C_acid * (p.v / 1000);
    info.innerHTML = "<b>" + p.label + " · " + p.stage + "</b> — Flask colour: <b>" + p.colour +
      "</b> (pH ≈ " + p.ph.toFixed(1) + "). " + p.note;
    setBar("bar-vol", p.v / 25.0, p.v.toFixed(2) + " cm³");
    setBar("bar-mol", nAcid / 0.00250, nAcid.toFixed(5) + " mol");
    if (!quiet) emit("l03:pin", { v: p.v, stage: p.stage, index: i });
  }

  if (track && D.pins) {
    D.pins.forEach(function (p, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "pos-pin" + (p.v === 20.00 ? " ok-pin" : "");
      b.textContent = p.label;
      b.setAttribute("aria-pressed", String(i === 0));
      b.addEventListener("click", function () { showPin(i, false); });
      track.appendChild(b);
      pinEls.push(b);
    });
    showPin(0, true);
  }

  // ============ 3. The Bridge (#bridge) ============
  var bridgeCard = document.getElementById("bridge-card");
  var bridgeSolve = document.getElementById("bridge-solve");
  var bridgeVerdict = document.getElementById("bridge-verdict");
  var bridgeAns = { q1: null, q2: null };

  if (bridgeCard) {
    ["q1", "q2"].forEach(function (qk) {
      var btns = Array.prototype.slice.call(bridgeCard.querySelectorAll('[data-bq="' + qk + '"] button'));
      btns.forEach(function (b) {
        b.addEventListener("click", function () {
          bridgeAns[qk] = b.getAttribute("data-v");
          btns.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        });
      });
    });

    if (bridgeSolve) {
      bridgeSolve.addEventListener("click", function () {
        var meanInput = document.getElementById("bridge-mean");
        var typed = meanInput ? parseFloat(meanInput.value) : NaN;
        var q1Ok = bridgeAns.q1 === "concordant";
        var q2Ok = bridgeAns.q2 === "strength";
        var meanOk = isFinite(typed) && Math.abs(typed - D.tobiMean) <= 0.02;
        var allOk = q1Ok && q2Ok && meanOk;

        ["q1", "q2"].forEach(function (qk) {
          var rightV = qk === "q1" ? "concordant" : "strength";
          var btns = Array.prototype.slice.call(bridgeCard.querySelectorAll('[data-bq="' + qk + '"] button'));
          btns.forEach(function (b) {
            var v = b.getAttribute("data-v");
            b.classList.remove("ok", "no");
            if (b.getAttribute("aria-pressed") === "true") b.classList.add(v === rightV ? "ok" : "no");
          });
        });

        if (bridgeVerdict) {
          bridgeVerdict.classList.add("on");
          bridgeVerdict.classList.toggle("bad", !allOk);
          if (allOk) {
            bridgeVerdict.innerHTML = "<b>Clue logged!</b> Mean = <b>20.07 cm³</b> (from 20.10, 20.00, 20.10 cm³; rough 20.80 cm³ rejected). " +
              "The jerrycan needs about 20 cm³ of 0.100 mol dm⁻³ HCl per 25.0 cm³. Lesson 04 turns that titre into a concentration!";
            burst(bridgeVerdict, 18);
          } else {
            bridgeVerdict.innerHTML = "<b>Check your numbers:</b> Leave out the rough 20.80 cm³, average the three concordant titres (20.10, 20.00, 20.10) to get <b>20.07 cm³</b>, and remember the titre gives the unknown alkali's strength in Lesson 04.";
          }
        }
        emit("l03:bridge", { correct: allOk });
      });
    }
  }

  window.L03UI = {
    showPin: showPin,
    solveBridge: function () {
      var m = document.getElementById("bridge-mean");
      if (m) m.value = "20.07";
      var q1 = document.querySelector('[data-bq="q1"] button[data-v="concordant"]');
      var q2 = document.querySelector('[data-bq="q2"] button[data-v="strength"]');
      if (q1) q1.click();
      if (q2) q2.click();
      if (bridgeSolve) bridgeSolve.click();
    }
  };
})();
