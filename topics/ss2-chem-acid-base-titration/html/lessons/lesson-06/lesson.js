/* Lesson 06 · interactions: Sort game ("What does the fault do to the titre?"),
   Fault Explorer (#pos-explorer), and Mama Sade's Final Verdict Bridge (#bridge).
   LessonKit (shared) runs Do Now, Wonder Wall, Quiz, Self-rating, Recall and Locked Solutions. */
(function () {
  "use strict";
  var D = window.L06;
  if (!D) return;

  var toast = window.LessonKit ? window.LessonKit.toast : function () {};
  var emit = function (n, d) { document.dispatchEvent(new CustomEvent(n, { detail: d || {} })); };
  var burst = function (el, n) { if (window.StudyNarrator && el) window.StudyNarrator.burst(el.getBoundingClientRect(), n || 14); };

  /* Label each table cell from its column heading so the phone layout can show
     stacked cards with "Effect on titre: Too high" instead of a sideways scroll. */
  Array.prototype.forEach.call(document.querySelectorAll("table.tbl-paper"), function (table) {
    var heads = Array.prototype.map.call(table.querySelectorAll("thead th"), function (th) {
      return (th.textContent || "").trim();
    });
    Array.prototype.forEach.call(table.querySelectorAll("tbody tr"), function (tr) {
      Array.prototype.forEach.call(tr.children, function (td, i) {
        if (!td.getAttribute("data-label") && heads[i]) td.setAttribute("data-label", heads[i]);
      });
    });
  });

  var rc = document.querySelector("#reflect .aq.recall");
  if (rc && !document.getElementById("recall-box")) rc.id = "recall-box";

  /* ============ 1. Sort: Titre too high / Titre too low / No effect ============ */
  var tray = document.getElementById("sort-tray");
  var bins = Array.prototype.slice.call(document.querySelectorAll("#sort .bin"));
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
      var el = document.querySelector('#sort .sort-item[data-id="' + it.id + '"]');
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
        "<b>" + it.emo + " " + it.name + "</b>" +
        "<span>" + D.bins[it.bin] + ". " + it.why + "</span></div>"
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
    if (right >= 8) burst(sc, 20);
    emit("l06:sort", { correct: right, total: D.items.length });
  }

  if (tray) {
    buildSort();
    var chk = document.getElementById("sort-check");
    var rst = document.getElementById("sort-reset");
    if (chk) chk.addEventListener("click", checkSort);
    if (rst) rst.addEventListener("click", buildSort);
  }

  /* ============ 2. Fault Explorer (#pos-explorer) ============ */
  var track = document.getElementById("pos-track");
  if (track && D.pins) {
    var info = document.getElementById("pos-info");
    var pinEls = [];

    function showPin(i, quiet) {
      var p = D.pins[i];
      if (!p) return;
      pinEls.forEach(function (el, k) {
        el.setAttribute("aria-pressed", String(k === i));
      });
      if (info) {
        info.innerHTML =
          "<b>" + p.label + "</b> · Direction: <b>" + p.dir + "</b><br>" +
          "Titre: <b>" + p.titre + "</b> · Calculated C: <b>" + p.C + "</b> (true: 0.0800 mol dm⁻³, error: <b>" + p.err + "</b>)<br>" +
          p.why + "<br>" +
          "<em>Precaution:</em> " + p.precaution;
      }
      if (!quiet) emit("l06:pin", { key: p.key, index: i, label: p.label });
    }

    D.pins.forEach(function (p, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "tt-pin";
      b.setAttribute("aria-pressed", "false");
      b.textContent = p.label;
      b.addEventListener("click", function () { showPin(i); });
      track.appendChild(b);
      pinEls.push(b);
    });

    D.showPin = showPin;
    showPin(1, true); /* Start on Wet burette (22.20 cm³ -> 0.0889 mol dm⁻³) */
  }

  /* ============ 3. The Bridge: Mama Sade's Final Verdict ============ */
  var bridgeRoot = document.getElementById("bridge-steps");
  if (bridgeRoot && D.bridge) {
    var answered = {}, rightCount = 0;

    D.bridge.forEach(function (q, qi) {
      var box = document.createElement("div");
      box.className = "tt-bq";
      box.innerHTML =
        "<h4>" + q.q + "</h4>" +
        '<div class="opts">' +
        q.opts.map(function (o, oi) {
          return '<button type="button" data-qi="' + qi + '" data-oi="' + oi + '">' + o + "</button>";
        }).join("") +
        "</div>" +
        '<p class="why" id="bq-why-' + qi + '">' + q.why + "</p>";
      bridgeRoot.appendChild(box);
    });

    bridgeRoot.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-qi]");
      if (!btn) return;
      var qi = +btn.getAttribute("data-qi");
      var oi = +btn.getAttribute("data-oi");
      if (answered[qi] != null) return;
      answered[qi] = oi;
      var q = D.bridge[qi];
      var ok = oi === q.a;
      if (ok) rightCount++;

      var siblings = bridgeRoot.querySelectorAll('button[data-qi="' + qi + '"]');
      siblings.forEach(function (b, k) {
        if (k === q.a) b.classList.add("correct");
        else if (k === oi && !ok) b.classList.add("incorrect");
      });
      var why = document.getElementById("bq-why-" + qi);
      if (why) why.classList.add("on");

      if (Object.keys(answered).length === D.bridge.length) {
        var vd = document.getElementById("bridge-verdict");
        if (vd) {
          vd.classList.add("on");
          vd.classList.toggle("bad", rightCount < 3);
          vd.innerHTML =
            "<b>Final Verdict for Mama Sade (" + rightCount + " / " + D.bridge.length + "):</b> " +
            "Weigh <b>4.44 g</b> of the 90.0 % pure pellets for every 4.00 g of NaOH needed (about 11 % more), use a scale instead of guessing by hand, and check each batch by titration.";
          burst(vd, 18);
        }
        emit("l06:bridge", { correct: rightCount, total: D.bridge.length });
      }
    });
  }
})();
