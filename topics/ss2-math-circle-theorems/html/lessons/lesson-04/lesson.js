/* Lesson 04 · Interactive widgets:
   1. Tangent Facts vs Traps sort game (SortDnD -> emits l4:sort)
   2. Investigation results table (listens to l4:bench / l4:bench-reset)
   3. External tangent-angle explorer (#pos-explorer -> emits l4:pin)
   4. Bridge challenge (#bridge -> emits l4:bridge)
   Shared LessonKit runs Do Now, Wonder Wall, 12-question Quiz + 2 review MCQs, Self-rating, Recall, Locked Solutions. */
(function () {
  "use strict";
  var D = window.L04;
  if (!D) return;

  var toast = window.LessonKit ? window.LessonKit.toast : function () {};
  var emit = function (n, d) { document.dispatchEvent(new CustomEvent(n, { detail: d || {} })); };
  var burst = function (el, n) {
    if (window.StudyNarrator && window.StudyNarrator.burst && el) {
      window.StudyNarrator.burst(el.getBoundingClientRect(), n || 14);
    }
  };

  // ============ 1. Tangent Facts vs Traps Sort ============
  var tray = document.getElementById("sort-tray");
  var bins = Array.prototype.slice.call(document.querySelectorAll("#ct-sort .bin"));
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
    if (fb) fb.classList.remove("on");
    var sc = document.getElementById("sort-score");
    if (sc) sc.textContent = "";
    shuffle(D.items).forEach(function (it) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "sort-item";
      b.setAttribute("data-id", it.id);
      b.innerHTML = '<span class="emo" aria-hidden="true">' + it.emo + "</span>" + it.name;
      if (window.SortDnD) SortDnD.attach(b, { bins: bins, onDrop: place, onTap: pick });
      else b.addEventListener("click", function () { pick(b); });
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
    var placed = 0, right = 0, rows = [];
    D.items.forEach(function (it) {
      var el = document.querySelector('#ct-sort .sort-item[data-id="' + it.id + '"]');
      var bin = el && el.closest(".bin");
      var chosen = bin ? bin.getAttribute("data-bin") : null;
      if (chosen) placed++;
      var ok = chosen === it.bin;
      if (ok) right++;
      if (el) {
        el.classList.toggle("right", ok);
        el.classList.toggle("wrong", !!chosen && !ok);
      }
      rows.push(
        '<div class="fb-row"><span class="' + (ok ? "ok" : "no") + '">' + (ok ? "✓" : "✗") +
        "</span><b>" + it.emo + " " + it.name + "</b><span>" + D.bins[it.bin] + ". " + it.why + "</span></div>"
      );
    });
    if (placed < D.items.length) {
      toast("Place all " + D.items.length + " cards first. " + (D.items.length - placed) + " still in the tray.");
      return;
    }
    var sc = document.getElementById("sort-score");
    if (sc) {
      sc.textContent = "You got " + right + " / " + D.items.length + (right === D.items.length ? ". Perfect!" : ". See the reasons below.");
    }
    var fb = document.getElementById("sort-feedback");
    if (fb) {
      fb.innerHTML = rows.join("");
      fb.classList.add("on");
    }
    if (right >= 8 && sc) burst(sc, 20);
    emit("l4:sort", { correct: right, total: D.items.length });
  }

  if (tray) {
    buildSort();
    var scBtn = document.getElementById("sort-check");
    var srBtn = document.getElementById("sort-reset");
    if (scBtn) scBtn.addEventListener("click", checkSort);
    if (srBtn) srBtn.addEventListener("click", buildSort);
  }

  // ============ 2. Investigation Results Table (filled from bench.js) ============
  var tbody = document.querySelector("#results-table tbody");
  var rcount = 0;
  if (tbody) {
    document.addEventListener("l4:bench", function (e) {
      var d = e.detail || {};
      if (d.OK == null) return;
      rcount++;
      var tr = document.createElement("tr");
      tr.className = "fresh";
      tr.innerHTML =
        '<td data-label="Setup / OK"><b>' + d.OK.toFixed(1) + ' m</b><span class="rc-sub">' + d.label + "</span></td>" +
        '<td data-label="KM (m)">' + d.KM.toFixed(1) + "</td>" +
        '<td data-label="KN (m)">' + d.KN.toFixed(1) + "</td>" +
        '<td data-label="∠MKN">' + d.angMKN + "°</td>" +
        '<td data-label="∠MON">' + d.angMON + "°</td>" +
        '<td data-label="∠KMN">' + d.angKMN + "°</td>";
      tbody.appendChild(tr);
      setTimeout(function () { tr.classList.remove("fresh"); }, 1400);
      var line = document.getElementById("results-line");
      if (line) line.textContent = "Cases recorded: " + rcount + " (∠MKN + ∠MON = " + d.sumKite + "°)";
    });
    document.addEventListener("l4:bench-reset", function () {
      tbody.innerHTML = "";
      rcount = 0;
      var line = document.getElementById("results-line");
      if (line) line.textContent = "Cases recorded: 0";
    });
  }

  // ============ 3. External Tangent-Angle Explorer (#pos-explorer) ============
  var track = document.getElementById("pos-track");
  if (track && D.pins) {
    var info = document.getElementById("pos-info");
    var pinEls = [];
    var showPin = function (i, quiet) {
      var p = D.pins[i];
      if (!p) return;
      pinEls.forEach(function (el, k) { el.setAttribute("aria-pressed", String(k === i)); });
      if (info) {
        info.innerHTML =
          "<b>" + p.label + "</b> · ∠MGN = <b>" + p.ext + "°</b><br>" +
          "Central ∠MON = <b>" + p.central + "°</b> · " +
          "Base ∠GMN = ∠GNM = <b>" + p.base + "°</b> · " +
          "Radius–chord ∠OMN = <b>" + p.radChord + "°</b><br>" +
          p.note;
      }
      if (!quiet) emit("l4:pin", { index: i, ext: p.ext, central: p.central, base: p.base });
    };
    D.pins.forEach(function (p, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "ct-pin";
      b.setAttribute("aria-pressed", "false");
      b.innerHTML = "∠MGN = " + p.ext + "°<br><small>∠MON = " + p.central + "°</small>";
      b.setAttribute("aria-label", p.label + ", external angle " + p.ext + " degrees");
      b.addEventListener("click", function () { showPin(i); });
      track.appendChild(b);
      pinEls.push(b);
    });
    D.showPin = showPin;
    showPin(D.refPin, true);
  }

  // ============ 4. Bridge: Settling Tower K & Pole G (3 steps) ============
  var bridgeRoot = document.getElementById("bridge-steps");
  if (bridgeRoot && D.bridge) {
    var answered = 0, correct = 0;
    var verdict = document.getElementById("bridge-verdict");
    D.bridge.forEach(function (st, i) {
      var card = document.createElement("div");
      card.className = "ct-bq";
      card.innerHTML = "<h4>Step " + (i + 1) + ". " + st.q + '</h4><div class="opts"></div><p class="why"></p>';
      var opts = card.querySelector(".opts");
      var why = card.querySelector(".why");
      st.o.forEach(function (text, k) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = text;
        b.addEventListener("click", function () {
          if (card.getAttribute("data-done")) return;
          card.setAttribute("data-done", "1");
          var ok = k === st.a;
          if (ok) correct++;
          answered++;
          Array.prototype.forEach.call(opts.children, function (x, j) {
            x.disabled = true;
            x.classList.toggle("correct", j === st.a);
            x.classList.toggle("incorrect", j === k && !ok);
          });
          why.textContent = (ok ? "Yes. " : "Not quite. ") + st.why;
          why.classList.add("on");
          if (ok) burst(b, 10);
          if (answered === D.bridge.length) finishBridge();
        });
        opts.appendChild(b);
      });
      bridgeRoot.appendChild(card);
    });

    function finishBridge() {
      if (verdict) {
        verdict.innerHTML =
          "<strong>Blueprint verified.</strong> Both armoured floodlight ducts from tower K measure an identical <strong>24 m</strong> (5–12–13 scaled by 2), and pole G's 52° twin tangents lock <strong>∠MON = 128°</strong> and <strong>∠GMN = 64°</strong>. You got " +
          correct + " of " + D.bridge.length + " first time.";
        verdict.classList.add("on");
        burst(verdict, 24);
      }
      var big = document.getElementById("big-idea");
      if (big) big.classList.add("reveal", "in");
      emit("l4:bridge", { correct: correct === D.bridge.length, score: correct, total: D.bridge.length });
    }

    D.bridge.solve = function () {
      Array.prototype.forEach.call(bridgeRoot.children, function (card, i) {
        if (!card.getAttribute("data-done")) {
          var btns = card.querySelectorAll(".opts button");
          if (btns[D.bridge[i].a]) btns[D.bridge[i].a].click();
        }
      });
    };
  }
})();
