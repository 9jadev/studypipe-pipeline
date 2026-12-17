/* Lesson 06 · Interactive widgets:
   1. Sort Game (#ct-sort via SortDnD) -> emits l6:sort
   2. Investigation Results Table (#results-table, filled from l6:bench events)
   3. Interactive JAMB Ratio Explorer (#pos-explorer) -> emits l6:pin
   4. Bridge Challenge (#bridge-steps) -> unlocks .vt-verdict & emits l6:bridge */
(function () {
  "use strict";
  var D = window.L06;
  if (!D) return;

  var toast = window.LessonKit ? window.LessonKit.toast : function () {};
  var emit = function (n, d) { document.dispatchEvent(new CustomEvent(n, { detail: d || {} })); };
  var burst = function (el, n) {
    if (window.StudyNarrator && window.StudyNarrator.burst && el) {
      window.StudyNarrator.burst(el.getBoundingClientRect(), n || 14);
    }
  };

  // ============ 1. Formula-Fit Sort Game ============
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
    var scoreEl = document.getElementById("sort-score");
    if (scoreEl) {
      scoreEl.textContent = "You got " + right + " / " + D.items.length + (right === D.items.length ? ". Perfect!" : ". Check the reasons below.");
    }
    var fb = document.getElementById("sort-feedback");
    if (fb) {
      fb.innerHTML = rows.join("");
      fb.classList.add("on");
    }
    if (right >= 8) burst(scoreEl, 20);
    emit("l6:sort", { correct: right, total: D.items.length });
  }

  if (tray) {
    buildSort();
    var chkBtn = document.getElementById("sort-check");
    var rstBtn = document.getElementById("sort-reset");
    if (chkBtn) chkBtn.addEventListener("click", checkSort);
    if (rstBtn) rstBtn.addEventListener("click", buildSort);
  }

  // ============ 2. Investigation Results Table (filled from bench) ============
  var tbody = document.querySelector("#results-table tbody");
  var rcount = 0;

  function fmt1(v) {
    return typeof v === "number" && isFinite(v) ? v.toFixed(1) : "–";
  }

  if (tbody) {
    document.addEventListener("l6:bench", function (e) {
      var d = e.detail || {};
      var r = d.reading;
      if (!r) return;
      rcount++;
      var tr = document.createElement("tr");
      tr.className = "fresh";
      var modeLabel, s1, s2, p1, s3, s4, p2;
      if (r.subMode === "internal") {
        modeLabel = "Internal #" + rcount;
        s1 = "AX=" + fmt1(r.AX);
        s2 = "XB=" + fmt1(r.XB);
        p1 = fmt1(r.prodAB);
        s3 = "CX=" + fmt1(r.CX);
        s4 = "XD=" + fmt1(r.XD);
        p2 = fmt1(r.prodCD);
      } else if (r.subMode === "secant-secant") {
        modeLabel = "Sec–Sec #" + rcount;
        s1 = "PE=" + fmt1(r.PE);
        s2 = "PF=" + fmt1(r.PF);
        p1 = fmt1(r.prodPEF);
        s3 = "PG=" + fmt1(r.PG);
        s4 = "PH=" + fmt1(r.PH);
        p2 = fmt1(r.prodPGH);
      } else {
        modeLabel = "Tan–Sec #" + rcount;
        s1 = "PE=" + fmt1(r.PE);
        s2 = "PF=" + fmt1(r.PF);
        p1 = fmt1(r.prodPEF);
        s3 = "PT=" + fmt1(r.PT);
        s4 = "PT=" + fmt1(r.PT);
        p2 = fmt1(r.PT2);
      }
      tr.innerHTML =
        '<td><b>' + modeLabel + '</b><span class="rc-sub">' + s1 + " · " + s2 + " vs " + s3 + " · " + s4 + "</span></td>" +
        "<td>" + s1 + " / " + s2 + "</td>" +
        "<td><b>" + p1 + "</b></td>" +
        "<td>" + s3 + " / " + s4 + "</td>" +
        "<td><b>" + p2 + "</b></td>";
      tbody.appendChild(tr);
      setTimeout(function () { tr.classList.remove("fresh"); }, 1400);
      var line = document.getElementById("results-line");
      if (line) line.textContent = "Cases recorded: " + rcount;
    });

    document.addEventListener("l6:bench-reset", function () {
      tbody.innerHTML = "";
      rcount = 0;
      var line = document.getElementById("results-line");
      if (line) line.textContent = "Cases recorded: 0";
    });
  }

  // ============ 3. Interactive JAMB Ratio Explorer (#pos-explorer) ============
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
          "<b>" + p.tag + "</b> · " + p.label + "<br>" +
          "<span>Similarity / Model:</span> <strong>" + p.sim + "</strong><br>" +
          "<span>Working:</span> " + p.calc + "<br>" +
          "<em>" + p.note + "</em>";
      }
      if (!quiet) emit("l6:pin", { index: i, label: p.label });
    };
    D.pins.forEach(function (p, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "pos-pin";
      b.setAttribute("aria-pressed", "false");
      b.innerHTML = p.short;
      b.setAttribute("aria-label", p.tag + ": " + p.label);
      b.addEventListener("click", function () { showPin(i); });
      track.appendChild(b);
      pinEls.push(b);
    });
    D.showPin = showPin;
    showPin(D.refPin || 0, true);
  }

  // ============ 4. Bridge Challenge (Oke-Ado Buried Conduits & External Duct) ============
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
          why.textContent = (ok ? "Spot on. " : "Not quite. ") + st.why;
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
          "<strong>Blueprint verified!</strong> Buried segment <strong>XD = 8 m</strong> (6 × 4 = 3 × 8 = 24 m²) and external tangent pipe <strong>PT = 6 m</strong> (4 × 9 = 36 m²)—determined without breaking a single centimetre of concrete. You got " +
          correct + " of " + D.bridge.length + " first time.";
        verdict.classList.add("on");
        burst(verdict, 24);
      }
      var big = document.getElementById("big-idea");
      if (big) big.classList.add("reveal", "in");
      emit("l6:bridge", { correct: correct === D.bridge.length, score: correct, total: D.bridge.length });
    }

    D.bridgeSolve = function () {
      Array.prototype.forEach.call(bridgeRoot.children, function (card, i) {
        if (!card.getAttribute("data-done")) {
          var btns = card.querySelectorAll(".opts button");
          if (btns[D.bridge[i].a]) btns[D.bridge[i].a].click();
        }
      });
    };
  }
})();
