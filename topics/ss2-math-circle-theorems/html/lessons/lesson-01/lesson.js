/* ==========================================================
   Lesson 01 · Interactions (lesson.js)
   - Circle Parts Sort (SortDnD) -> emits l1:sort
   - Chord–Distance Results Table -> listens to l1:bench / l1:bench-reset
   - Distance Preset Explorer (#pos-explorer) -> emits l1:pin
   - Oke-Ado Bridge Challenge (#bridge) -> emits l1:bridge
   LessonKit (shared) auto-runs Do Now, Wonder Wall, Quiz,
   Self-Rating, Blank-Page Recall, and Locked Solutions.
   ========================================================== */
(function () {
  "use strict";
  var D = window.L01;
  if (!D) return;

  var toast = window.LessonKit ? window.LessonKit.toast : function () {};
  var emit = function (n, d) { document.dispatchEvent(new CustomEvent(n, { detail: d || {} })); };
  var burst = function (el, n) {
    if (window.StudyNarrator && window.StudyNarrator.burst && el) {
      window.StudyNarrator.burst(el.getBoundingClientRect(), n || 14);
    }
  };

  // ============ 1. Circle Parts Sort (#ct-sort) ============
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
      if (window.SortDnD) {
        SortDnD.attach(b, { bins: bins, onDrop: place, onTap: pick });
      } else {
        b.addEventListener("click", function () { pick(b); });
      }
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
      rows.push('<div class="fb-row"><span class="' + (ok ? "ok" : "no") + '">' + (ok ? "✓" : "✗") + "</span><b>" + it.emo + " " + it.name + "</b><span>" + D.bins[it.bin] + ". " + it.why + "</span></div>");
    });
    if (placed < D.items.length) {
      toast("Place all " + D.items.length + " cards first (" + (D.items.length - placed) + " left in the tray).");
      return;
    }
    var sc = document.getElementById("sort-score");
    if (sc) sc.textContent = "You got " + right + " / " + D.items.length + (right === D.items.length ? ". Perfect!" : ". Check the reasons below.");
    var fb = document.getElementById("sort-feedback");
    if (fb) { fb.innerHTML = rows.join(""); fb.classList.add("on"); }
    if (right >= 10) burst(sc, 20);
    emit("l1:sort", { correct: right, total: D.items.length });
  }

  if (tray) {
    buildSort();
    var btnCheck = document.getElementById("sort-check");
    var btnReset = document.getElementById("sort-reset");
    if (btnCheck) btnCheck.addEventListener("click", checkSort);
    if (btnReset) btnReset.addEventListener("click", buildSort);
  }

  // ============ 2. Chord–Distance Results Table (#results-table) ============
  var tbody = document.querySelector("#results-table tbody");
  var rcount = 0;
  if (tbody) {
    document.addEventListener("l1:bench", function (e) {
      var d = e.detail || {};
      if (d.c == null) return;
      rcount++;
      var tr = document.createElement("tr");
      tr.className = "fresh";
      tr.innerHTML =
        '<td data-label="Trial"><b>' + rcount + '</b><span class="rc-sub">r = 10.0 m</span></td>' +
        '<td data-label="c (m)">' + (+d.c).toFixed(1) + "</td>" +
        '<td data-label="AM (m)">' + (+d.AM).toFixed(1) + "</td>" +
        '<td data-label="d (m)">' + (+d.d).toFixed(1) + "</td>" +
        '<td data-label="d²+(c/2)²">' + (+d.check).toFixed(1) + "</td>";
      tbody.appendChild(tr);
      setTimeout(function () { tr.classList.remove("fresh"); }, 1400);
      var line = document.getElementById("results-line");
      if (line) line.textContent = "Trials recorded: " + rcount + " (target: 3+ chords)";
    });
    document.addEventListener("l1:bench-reset", function () {
      tbody.innerHTML = "";
      rcount = 0;
      var line = document.getElementById("results-line");
      if (line) line.textContent = "Trials recorded: 0 (target: 3+ chords)";
    });
  }

  // ============ 3. Distance Preset Explorer (#pos-explorer) ============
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
          "<b>d = " + p.d.toFixed(1) + " m</b> · " + p.status + "<br>" +
          "Half-chord c/2 = <b>" + p.half.toFixed(1) + " m</b> · Full chord c = <b>" + p.chord.toFixed(1) + " m</b><br>" +
          p.note;
      }
      if (!quiet) emit("l1:pin", { index: i, d: p.d, chord: p.chord });
    };
    D.pins.forEach(function (p, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "ct-pin";
      b.setAttribute("aria-pressed", "false");
      b.innerHTML = "d = " + p.d.toFixed(1) + " m<br>c = " + p.chord.toFixed(1) + " m";
      b.setAttribute("aria-label", "Distance " + p.d + " metres, chord " + p.chord + " metres");
      b.addEventListener("click", function () { showPin(i); });
      track.appendChild(b);
      pinEls.push(b);
    });
    D.showPin = showPin;
    showPin(D.refPin, true);
  }

  // ============ 4. The Bridge: Recover Peg O & Measure the 16 m Baffle ============
  var bridgeRoot = document.getElementById("bridge-steps");
  var btnRunBench = document.getElementById("bridge-run-bench");
  if (btnRunBench) {
    btnRunBench.addEventListener("click", function () {
      if (window.StudyScenes && window.StudyScenes.bench) {
        window.StudyScenes.bench.setSubMode("recover");
        window.StudyScenes.bench.constructBisectors();
      }
      var stage = document.getElementById("bench-stage");
      if (stage && stage.scrollIntoView) stage.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  if (bridgeRoot && D.bridge) {
    var answered = 0, correct = 0;
    var verdict = document.getElementById("bridge-verdict");
    D.bridge.forEach(function (st, i) {
      var card = document.createElement("div");
      card.className = "ct-bq";
      card.innerHTML = "<h4>Step " + (i + 1) + ". " + st.q + '</h4><div class="ct-bopts"></div><p class="ct-bwhy"></p>';
      var opts = card.querySelector(".ct-bopts");
      var why = card.querySelector(".ct-bwhy");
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
          why.textContent = (ok ? "Correct. " : "Not quite. ") + st.why;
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
          "<strong>Mystery solved!</strong> Peg O lies at the unique intersection of the perpendicular bisectors of any two non-parallel rim chords, and the 16 m baffle sits exactly <strong>6 m</strong> from O because OM ⊥ AB forms a 6–8–10 right triangle — catching Bola's 4 m guess. (" + correct + " of " + D.bridge.length + " first time.)";
        verdict.classList.add("on");
        burst(verdict, 22);
      }
      var big = document.getElementById("big-idea");
      if (big) big.classList.add("reveal", "in");
      emit("l1:bridge", { correct: correct === D.bridge.length, score: correct, total: D.bridge.length });
    }

    D.bridge.solve = function () {
      Array.prototype.forEach.call(bridgeRoot.children, function (card, i) {
        if (!card.getAttribute("data-done")) {
          var btns = card.querySelectorAll(".ct-bopts button");
          if (btns[D.bridge[i].a]) btns[D.bridge[i].a].click();
        }
      });
    };
  }
})();
