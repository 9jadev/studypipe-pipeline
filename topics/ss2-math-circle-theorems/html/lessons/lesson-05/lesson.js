/* Lesson 05 · Interactions: Same-side vs Alternate-segment sort (SortDnD),
   Alternate-segment results table, Angle explorer (#pos-explorer), and Oke-Ado Roof Truss bridge. */
(function () {
  "use strict";
  var D = window.L05;
  if (!D) return;

  var toast = window.LessonKit ? window.LessonKit.toast : function () {};
  var emit = function (n, d) { document.dispatchEvent(new CustomEvent(n, { detail: d || {} })); };
  var burst = function (el, n) {
    if (window.StudyNarrator && el) window.StudyNarrator.burst(el.getBoundingClientRect(), n || 14);
  };

  // ============ 1. Same Side or Alternate Segment Sort ============
  var tray = document.getElementById("sort-tray");
  var bins = Array.prototype.slice.call(document.querySelectorAll("#alt-sort .bin"));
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
      var el = document.querySelector('#alt-sort .sort-item[data-id="' + it.id + '"]');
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
      sc.textContent = "You got " + right + " / " + D.items.length +
        (right === D.items.length ? ". Perfect!" : ". Check the reasons below.");
    }
    var fb = document.getElementById("sort-feedback");
    if (fb) { fb.innerHTML = rows.join(""); fb.classList.add("on"); }
    if (right >= 8 && sc) burst(sc, 20);
    emit("l5:sort", { correct: right, total: D.items.length });
  }

  if (tray) {
    buildSort();
    var btnCheck = document.getElementById("sort-check");
    var btnReset = document.getElementById("sort-reset");
    if (btnCheck) btnCheck.addEventListener("click", checkSort);
    if (btnReset) btnReset.addEventListener("click", buildSort);
  }

  // ============ 2. Results Table (filled from bench.js) ============
  var tbody = document.querySelector("#results-table tbody");
  var rcount = 0;
  if (tbody) {
    document.addEventListener("l5:bench", function (e) {
      var d = e.detail || {};
      if (d.angUMP == null) return;
      rcount++;
      var matchTxt = Math.abs(d.diffAlt || 0) === 0 ? "✓ Match" : "Check";
      var tr = document.createElement("tr");
      tr.className = "fresh";
      tr.innerHTML =
        '<td data-label="Trial"><b>' + rcount + '</b><span class="rc-sub">' + (d.label || "Trial " + rcount) + "</span></td>" +
        '<td data-label="∠UMP">' + d.angUMP + "°</td>" +
        '<td data-label="∠MRP">' + d.angMRP + "°</td>" +
        '<td data-label="∠MSP">' + d.angMSP + "°</td>" +
        '<td data-label="∠TMP">' + d.angTMP + "°</td>" +
        '<td data-label="Check">' + matchTxt + "</td>";
      tbody.appendChild(tr);
      setTimeout(function () { tr.classList.remove("fresh"); }, 1400);
      var line = document.getElementById("results-line");
      if (line) line.textContent = "Settings recorded: " + rcount;
    });
    document.addEventListener("l5:bench-reset", function () {
      tbody.innerHTML = "";
      rcount = 0;
      var line = document.getElementById("results-line");
      if (line) line.textContent = "Settings recorded: 0";
    });
  }

  // ============ 3. Interactive Angle Explorer (#pos-explorer) ============
  var track = document.getElementById("pos-track");
  if (track && D.pins) {
    var info = document.getElementById("pos-info");
    var pinEls = [];
    var showPin = function (i, quiet) {
      var p = D.pins[i];
      if (!p) return;
      pinEls.forEach(function (el, k) { el.setAttribute("aria-pressed", String(k === i)); });
      var comp = 90 - p.theta;
      var supp = 180 - p.theta;
      info.innerHTML =
        "<b>" + p.label + " (∠UMP = " + p.theta + "°)</b><br>" +
        "Complementary ∠DMP = 90° − " + p.theta + "° = <b>" + comp + "°</b> · " +
        "Semicircle ∠MPD = <b>90°</b> → ∠MDP = ∠MRP = <b>" + p.theta + "°</b> · " +
        "Same-side ∠MSP = <b>" + supp + "°</b><br>" + p.note;
      if (!quiet) emit("l5:pin", { index: i, theta: p.theta });
    };
    D.pins.forEach(function (p, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "pos-pin";
      b.setAttribute("aria-pressed", "false");
      b.innerHTML = p.theta + "°<br><span>" + p.label + "</span>";
      b.setAttribute("aria-label", p.label + ", chord angle " + p.theta + " degrees");
      b.addEventListener("click", function () { showPin(i); });
      track.appendChild(b);
      pinEls.push(b);
    });
    D.showPin = showPin;
    showPin(D.refPin, true);
  }

  // ============ 4. Bridge: Oke-Ado Roof Truss (64° vs 116°) ============
  var bridgeRoot = document.getElementById("bridge-steps");
  if (bridgeRoot && D.bridge) {
    var answered = 0, correct = 0;
    var verdict = document.getElementById("bridge-verdict");
    D.bridge.forEach(function (st, i) {
      var card = document.createElement("div");
      card.className = "ct-bq";
      card.innerHTML = "<h4>Step " + (i + 1) + ". " + st.q + '</h4><div class="opts"></div><p class="why"></p>';
      var opts = card.querySelector(".opts"), why = card.querySelector(".why");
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
          why.textContent = (ok ? "Spot on! " : "Not quite. ") + st.why;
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
          "<strong>Blueprint verified!</strong> Steel truss corner <b>∠MRP</b> in the opposite segment equals <b>64°</b> " +
          "(matching ∠UMP), whereas same-side corner <b>∠MSP</b> equals <b>116°</b> — stopping Bola's 116° cutting mistake before fabrication. " +
          "You got " + correct + " of " + D.bridge.length + " first time.";
        verdict.classList.add("on");
        burst(verdict, 24);
      }
      var big = document.getElementById("big-idea");
      if (big) big.classList.add("reveal", "in");
      emit("l5:bridge", { correct: correct === D.bridge.length, score: correct, total: D.bridge.length });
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
