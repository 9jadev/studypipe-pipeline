/* Lesson 07 · Interactive widgets:
   1. Mark-Match-Move Sort Game (SortDnD)
   2. Composite Solver Audit Results Table (filled live from l7:bench)
   3. "What's Missing?" Auxiliary-Line Explorer (#pos-explorer)
   4. Bridge: Oke-Ado Final Sign-Off Audit (3 reasoning steps)
   Shared LessonKit boots Do Now, Wonder Wall, Quiz, Self-Rating & Locked Solutions. */
(function () {
  "use strict";
  var D = window.L07;
  if (!D) return;

  var toast = window.LessonKit ? window.LessonKit.toast : function () {};
  var emit = function (name, detail) { document.dispatchEvent(new CustomEvent(name, { detail: detail || {} })); };
  var burst = function (el, n) { if (window.StudyNarrator && el) window.StudyNarrator.burst(el.getBoundingClientRect(), n || 14); };

  // ============ 1. Mark, Match, Move Sort Game ============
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
    bin.addEventListener("click", function (e) { if (e.target.closest(".sort-item")) return; if (picked) place(picked, bin); });
    bin.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && picked) { e.preventDefault(); place(picked, bin); } });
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
        '<div class="fb-row"><span class="' + (ok ? "ok" : "no") + '">' + (ok ? "✓" : "✗") + "</span>" +
        "<b>" + it.emo + " " + it.name + "</b><span>" + D.bins[it.bin] + ". " + it.why + "</span></div>"
      );
    });
    if (placed < D.items.length) {
      toast("Place all " + D.items.length + " cards first (" + (D.items.length - placed) + " left in tray).");
      return;
    }
    var sc = document.getElementById("sort-score");
    if (sc) sc.textContent = "You got " + right + " / " + D.items.length + (right === D.items.length ? ". Sharp diagnostic eyes!" : ". Review the tactical reasons below.");
    var fb = document.getElementById("sort-feedback");
    if (fb) { fb.innerHTML = rows.join(""); fb.classList.add("on"); }
    if (right >= 8) burst(sc, 20);
    emit("l7:sort", { correct: right, total: D.items.length });
  }

  if (tray) {
    buildSort();
    var chk = document.getElementById("sort-check");
    var rst = document.getElementById("sort-reset");
    if (chk) chk.addEventListener("click", checkSort);
    if (rst) rst.addEventListener("click", buildSort);
  }

  // ============ 2. Composite Audit Table (filled from l7:bench) ============
  var tbody = document.querySelector("#results-table tbody");
  var stepCount = 0;
  if (tbody) {
    document.addEventListener("l7:bench", function (e) {
      var d = e.detail || {};
      if (!d.label) return;
      stepCount++;
      var tr = document.createElement("tr");
      tr.className = "fresh";
      tr.innerHTML =
        '<td data-label="Step"><b>' + stepCount + '</b><span class="rc-sub">' + (d.presetTitle || d.preset) + "</span></td>" +
        '<td data-label="Target"><strong>' + d.label + "</strong></td>" +
        '<td data-label="Value">' + d.val + "°</td>" +
        '<td data-label="Pattern & Reason">' + d.pattern + '<span class="rc-sub">(' + d.reasonText + ")</span></td>";
      tbody.appendChild(tr);
      setTimeout(function () { tr.classList.remove("fresh"); }, 1500);
      var line = document.getElementById("results-line");
      if (line) line.textContent = "Verified audit steps logged: " + stepCount;
    });
    document.addEventListener("l7:bench-reset", function () {
      tbody.innerHTML = "";
      stepCount = 0;
      var line = document.getElementById("results-line");
      if (line) line.textContent = "Verified audit steps logged: 0";
    });
  }

  // ============ 3. "What's Missing?" Auxiliary-Line Explorer (#pos-explorer) ============
  var track = document.getElementById("pos-track");
  if (track && D.auxPins) {
    var info = document.getElementById("pos-info");
    var pinEls = [];
    var showPin = function (i, quiet) {
      var p = D.auxPins[i];
      if (!p) return;
      pinEls.forEach(function (el, k) { el.setAttribute("aria-pressed", String(k === i)); });
      if (info) {
        info.innerHTML =
          "<b>" + p.title + "</b><br>" +
          "<strong>Draw:</strong> " + p.move + "<br>" +
          "<strong>Unlocks:</strong> " + p.unlocks + "<br>" +
          "<strong>Watch out:</strong> " + p.trap;
      }
      if (!quiet) emit("l7:pin", { index: i, title: p.title });
    };
    D.auxPins.forEach(function (p, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "pos-pin";
      b.setAttribute("aria-pressed", "false");
      b.textContent = p.short;
      b.addEventListener("click", function () { showPin(i); });
      track.appendChild(b);
      pinEls.push(b);
    });
    D.showPin = showPin;
    showPin(0, true);
  }

  // ============ 4. Bridge: Oke-Ado Final Sign-Off Audit ============
  var bridgeRoot = document.getElementById("bridge-steps");
  if (bridgeRoot && D.bridge) {
    var answered = 0, correct = 0;
    var verdict = document.getElementById("bridge-verdict");
    D.bridge.forEach(function (st, i) {
      var card = document.createElement("div");
      card.className = "ct-bq";
      card.innerHTML = "<h4>" + st.q + '</h4><div class="opts"></div><p class="why"></p>';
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
          why.textContent = (ok ? "Verified. " : "Check again. ") + st.why;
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
          "<strong>City Inspector Audit Passed!</strong> Marking equal radii, matching diameter, cyclic, and tangent patterns, and stating exact WAEC reasons turned a tangled composite stage plan into five rock-solid steps (120°, 60°, 90°, 75° &amp; 105°, 60°). Score: " +
          correct + " / " + D.bridge.length + ".";
        verdict.classList.add("on");
        burst(verdict, 24);
      }
      var big = document.getElementById("big-idea");
      if (big) big.classList.add("reveal", "in");
      emit("l7:bridge", { correct: correct === D.bridge.length, score: correct, total: D.bridge.length });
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
