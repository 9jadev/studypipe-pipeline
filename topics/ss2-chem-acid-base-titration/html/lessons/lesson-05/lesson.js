/* Lesson 05 · Interactive widgets: Sort (SortDnD), Scale Explorer (#pos-explorer),
   The Bridge (#bridge), and LessonKit.boot(). Emits l5:sort, l5:pin, l5:bridge. */
(function () {
  "use strict";
  var D = window.L05;
  if (!D) return;
  var toast = window.LessonKit ? window.LessonKit.toast : function () {};
  var emit = function (n, d) { document.dispatchEvent(new CustomEvent(n, { detail: d || {} })); };
  var burst = function (el, n) {
    if (window.StudyNarrator && window.StudyNarrator.burst && el) {
      window.StudyNarrator.burst(el.getBoundingClientRect(), n || 14);
    }
  };

  // ============ 1. Sort Game: Which stage of working comes 1st, 2nd or 3rd? ============
  var tray = document.getElementById("sort-tray");
  var bins = Array.prototype.slice.call(document.querySelectorAll("#l05-sort .bin"));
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
    picked = null;

    shuffle(D.items).forEach(function (it) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "sort-item";
      b.setAttribute("data-id", it.id);
      b.textContent = it.name;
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
      var el = document.querySelector('#l05-sort .sort-item[data-id="' + it.id + '"]');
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
        "<b>" + it.name + "</b><span>" + D.bins[it.bin] + ". " + it.why + "</span></div>"
      );
    });
    if (placed < D.items.length) {
      toast("Place all " + D.items.length + " cards first. " + (D.items.length - placed) + " still in the tray.");
      return;
    }
    var sc = document.getElementById("sort-score");
    if (sc) sc.textContent = "You got " + right + " / " + D.items.length + (right === D.items.length ? ". Perfect!" : ". See the reasons below.");
    var fb = document.getElementById("sort-feedback");
    if (fb) { fb.innerHTML = rows.join(""); fb.classList.add("on"); }
    if (right >= 8) burst(sc, 18);
    emit("l5:sort", { correct: right, total: D.items.length });
  }

  if (tray) {
    buildSort();
    var ck = document.getElementById("sort-check");
    var rs = document.getElementById("sort-reset");
    if (ck) ck.addEventListener("click", checkSort);
    if (rs) rs.addEventListener("click", buildSort);
  }

  // ============ 2. Scale Explorer (#pos-explorer) ============
  var pinWrap = document.getElementById("pos-pins");
  var posInfo = document.getElementById("pos-info");

  function showPin(idx, quiet) {
    var pin = D.pins[idx];
    if (!pin || !pinWrap || !posInfo) return;
    Array.prototype.forEach.call(pinWrap.querySelectorAll(".pos-pin"), function (b, i) {
      b.setAttribute("aria-pressed", String(i === idx));
    });
    posInfo.innerHTML =
      "<strong>" + pin.title + " · Factor " + pin.factor + "</strong>" +
      "<p>" + pin.body + "</p>";
    if (!quiet) emit("l5:pin", { id: pin.id, factor: pin.factor });
  }

  if (pinWrap && posInfo && D.pins) {
    pinWrap.innerHTML = D.pins.map(function (p, i) {
      return '<button type="button" class="pos-pin" data-pin="' + i + '" aria-pressed="' + (i === 0 ? "true" : "false") + '">' + p.label + "</button>";
    }).join("");
    Array.prototype.forEach.call(pinWrap.querySelectorAll(".pos-pin"), function (b) {
      b.addEventListener("click", function () { showPin(+b.getAttribute("data-pin"), false); });
    });
    showPin(0, true);
  }
  D.showPin = showPin;

  // ============ 3. The Bridge (#bridge) ============
  var bqIds = ["bq1", "bq2", "bq3"];
  var bqState = { q1: null, q2: null, q3: null };
  var verdictEl = document.getElementById("bridge-verdict");

  function renderBridge() {
    bqIds.forEach(function (id, idx) {
      var key = "q" + (idx + 1);
      var box = document.getElementById(id);
      var qData = D.bridge && D.bridge[key];
      if (!box || !qData) return;
      box.innerHTML =
        "<p>" + qData.prompt + "</p>" +
        '<div class="opts">' +
        qData.options.map(function (op, j) {
          return '<button type="button" data-oi="' + j + '" aria-pressed="false">' + op.label + "</button>";
        }).join("") +
        "</div>";
      Array.prototype.forEach.call(box.querySelectorAll("button"), function (btn) {
        btn.addEventListener("click", function () {
          var oi = +btn.getAttribute("data-oi");
          bqState[key] = qData.options[oi].ok;
          Array.prototype.forEach.call(box.querySelectorAll("button"), function (b2, j2) {
            b2.setAttribute("aria-pressed", String(j2 === oi));
            b2.classList.remove("ok", "no");
          });
          btn.classList.add(bqState[key] ? "ok" : "no");
          checkBridge();
        });
      });
    });
  }

  function checkBridge() {
    if (bqState.q1 === null || bqState.q2 === null || bqState.q3 === null) return;
    var allOk = bqState.q1 && bqState.q2 && bqState.q3;
    if (verdictEl) {
      verdictEl.className = "l05-verdict on" + (allOk ? "" : " bad");
      verdictEl.innerHTML = allOk
        ? "<strong>Case solved: 90.0 % pure!</strong> About 10 % of what Mama Sade weighs is not caustic soda — leaving un-saponified oil and soft soap. And Mama Kemi's vinegar is 0.800 mol dm⁻³ (48.0 g dm⁻³). <span class=\"note\">Story numbers are a teaching model, not real measurements.</span>"
        : "<strong>Check your answers.</strong> One or more choices need another look (red outline). Remember: purity = (mass found ÷ mass weighed) × 100 %, NaCl is found by difference, and vinegar is multiplied back by 10.0.";
    }
    if (allOk) burst(verdictEl, 22);
    emit("l5:bridge", { correct: allOk });
  }

  renderBridge();

  // ============ 4. Boot LessonKit ============
  if (window.LessonKit && LessonKit.boot) {
    LessonKit.boot();
  }
})();
