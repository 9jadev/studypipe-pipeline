/* Lesson 01 · interactions:
   1. Acid / Alkali / Neutral sort (SortDnD.attach), emits l01:sort
   2. Results table (#results-table) populated from l01:bench
   3. pH Explorer (#ph-explorer): 7 pH pins + optional 2D TitrationCurves2D "ranges" scene
   4. The Bridge (#bridge): classify Mama Sade's 3 unlabelled bottles, emits l01:bridge
   5. Recall box placement for LessonKit's bank recall card */
(function () {
  "use strict";
  var D = window.L01;
  if (!D) return;

  var toast = window.LessonKit ? window.LessonKit.toast : function () {};
  var emit = function (n, d) { document.dispatchEvent(new CustomEvent(n, { detail: d || {} })); };
  var burst = function (el, n) {
    if (window.StudyNarrator && el && window.StudyNarrator.burst) {
      window.StudyNarrator.burst(el.getBoundingClientRect(), n || 14);
    }
  };

  // ============ 1. Sort ============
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
      rows.push('<div class="fb-row"><span class="' + (ok ? "ok" : "no") + '">' + (ok ? "✓" : "✗") + "</span><b>" + it.emo + " " + it.name + "</b><span>" + D.bins[it.bin] + ". " + it.why + "</span></div>");
    });
    if (placed < D.items.length) {
      toast("Place all " + D.items.length + " cards first. " + (D.items.length - placed) + " still in the tray.");
      return;
    }
    var scoreEl = document.getElementById("sort-score");
    if (scoreEl) scoreEl.textContent = "You got " + right + " / " + D.items.length + (right === D.items.length ? ". Perfect!" : ". See the reasons below.");
    var fb = document.getElementById("sort-feedback");
    if (fb) { fb.innerHTML = rows.join(""); fb.classList.add("on"); }
    if (right >= 8) burst(scoreEl, 20);
    emit("l01:sort", { correct: right, total: D.items.length });
  }

  if (tray) {
    buildSort();
    var chk = document.getElementById("sort-check");
    var rst = document.getElementById("sort-reset");
    if (chk) chk.addEventListener("click", checkSort);
    if (rst) rst.addEventListener("click", buildSort);
  }

  // ============ 2. Results table (from the bench) ============
  var tbody = document.querySelector("#results-table tbody");
  var ORDER = ["hcl", "vinegar", "naoh", "lime", "water", "soap"];
  var LABELS = { hcl: "Dilute HCl", vinegar: "Vinegar", naoh: "NaOH solution", lime: "Lime juice", water: "Distilled water", soap: "Soapy water" };
  var rowState = {};

  function verdictText(rec) {
    if (!rec.pp && !rec.mo && !rec.litmus) return "—";
    if (rec.pp === "pink" || rec.pp === "faint pink") return "Alkali";
    if (rec.mo === "red" || rec.mo === "red-orange") return "Acid";
    if (rec.litmus && rec.litmus.blue === "red") return "Acid";
    if (rec.litmus && rec.litmus.red === "blue") return "Alkali";
    if (rec.pp === "colourless" && rec.mo === "yellow") return "Neutral";
    if (rec.zobo) return rec.tube === "soap" ? "Alkali (zobo)" : "Tested (zobo)";
    return "Test PP + MO";
  }

  function renderResults(freshTube) {
    if (!tbody) return;
    tbody.innerHTML = "";
    var count = 0;
    ORDER.forEach(function (key) {
      var rec = rowState[key];
      if (!rec) return;
      count++;
      var tr = document.createElement("tr");
      if (key === freshTube) tr.className = "fresh";
      var redL = rec.litmus ? rec.litmus.red : "—";
      var blueL = rec.litmus ? rec.litmus.blue : "—";
      var mo = rec.mo || "—";
      var pp = rec.pp || "—";
      var sub = rec.zobo ? '<span class="rc-sub">Zobo: ' + rec.zobo + "</span>" : "";
      tr.innerHTML =
        '<td data-label="Liquid"><b>' + (LABELS[key] || rec.label) + "</b>" + sub + "</td>" +
        '<td data-label="Red litmus">' + redL + "</td>" +
        '<td data-label="Blue litmus">' + blueL + "</td>" +
        '<td data-label="Methyl orange">' + mo + "</td>" +
        '<td data-label="Phenolphthalein">' + pp + "</td>" +
        '<td data-label="Verdict"><b>' + verdictText(rec) + "</b></td>";
      tbody.appendChild(tr);
    });
    var line = document.getElementById("results-line");
    if (line) line.textContent = "Liquids recorded: " + count;
  }

  if (tbody) {
    document.addEventListener("l01:bench", function (e) {
      var d = e.detail || {};
      if (!d.tube) return;
      var rec = rowState[d.tube] || { tube: d.tube, label: d.label };
      if (d.indicator === "litmus") {
        rec.litmus = { red: d.redLitmus || "—", blue: d.blueLitmus || "—" };
      } else if (d.indicator === "mo") {
        rec.mo = d.colour;
      } else if (d.indicator === "pp") {
        rec.pp = d.colour;
      } else if (d.indicator === "zobo") {
        rec.zobo = d.colour;
      }
      rowState[d.tube] = rec;
      renderResults(d.tube);
    });
    document.addEventListener("l01:bench-reset", function () {
      rowState = {};
      renderResults(null);
    });
  }

  // ============ 3. pH Explorer (#ph-explorer) + optional 2D ranges ============
  var ranges2D = null;
  var phCanvas = document.getElementById("ph-2d-canvas");
  if (phCanvas && window.paper && window.TitrationCurves2D) {
    try {
      ranges2D = TitrationCurves2D.create({ canvas: phCanvas, scene: "ranges" });
    } catch (err) {
      ranges2D = null;
    }
  }
  if (!ranges2D && phCanvas) {
    var wrap = phCanvas.closest(".tb-strip");
    if (wrap) wrap.style.display = "none";
  }

  var track = document.getElementById("ph-track");
  if (track && D.pins) {
    var info = document.getElementById("ph-info");
    var pinEls = [];
    var showPin = function (i, quiet) {
      var p = D.pins[i];
      if (!p) return;
      pinEls.forEach(function (el, k) { el.setAttribute("aria-pressed", String(k === i)); });
      if (info) {
        info.innerHTML =
          "<b>pH " + p.pH + " · " + p.kind + "</b><br>" +
          "Litmus: <b>" + p.litmus + "</b> · Methyl orange: <b>" + p.mo + "</b> · Methyl red: <b>" + p.mr + "</b> · Phenolphthalein: <b>" + p.pp + "</b><br>" +
          p.note;
      }
      if (ranges2D && ranges2D.setState) {
        try { ranges2D.setState({ u: p.pH / 14 }); } catch (e) {}
      }
      if (!quiet) emit("l01:pin", { index: i, pH: p.pH, kind: p.kind });
    };

    D.pins.forEach(function (p, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "pos-pin";
      b.setAttribute("aria-pressed", "false");
      b.innerHTML = "pH " + p.pH + "<br><small>" + p.kind.split(" ")[0] + "</small>";
      b.setAttribute("aria-label", "pH " + p.pH + ", " + p.kind);
      b.addEventListener("click", function () { showPin(i); });
      track.appendChild(b);
      pinEls.push(b);
    });
    D.showPin = showPin;
    showPin(3, true); // start at pH 7 neutral
  }

  // ============ 4. The Bridge (#bridge) ============
  var bridgeBtn = document.getElementById("bridge-check");
  if (bridgeBtn && D.bridge) {
    var verdict = document.getElementById("bridge-verdict");
    var big = document.getElementById("big-idea");
    var bridgeMsg = document.getElementById("bridge-msg");
    bridgeBtn.addEventListener("click", function () {
      var allRight = true;
      D.bridge.bottles.forEach(function (bt) {
        var sel = document.getElementById("br-" + bt.id);
        var val = sel ? sel.value : "";
        if (val !== bt.answer) allRight = false;
        if (sel) {
          sel.classList.toggle("ok", val === bt.answer);
          sel.classList.toggle("no", val !== "" && val !== bt.answer);
        }
      });
      if (bridgeMsg) {
        bridgeMsg.textContent = allRight
          ? "All three bottles labelled! The jerrycan is alkaline, Mama Kemi's bottle is acidic, and the third bottle is neutral. Next lesson we measure how strong the alkali is."
          : "Check the clues again: pink phenolphthalein means alkali, red methyl orange means acid, and no litmus change with colourless phenolphthalein means neutral.";
        bridgeMsg.classList.add("on");
      }
      if (allRight) {
        if (verdict) { verdict.classList.add("on"); burst(verdict, 22); }
        if (big) big.classList.add("in");
      }
      emit("l01:bridge", { correct: allRight });
    });
  }

  // ============ 5. Move bank's blank-page recall into #recall-box ============
  var rcBox = document.getElementById("recall-box");
  var rc = document.querySelector("#reflect .aq.recall");
  if (rcBox && rc) {
    rcBox.innerHTML = "";
    rcBox.appendChild(rc);
  }
})();
