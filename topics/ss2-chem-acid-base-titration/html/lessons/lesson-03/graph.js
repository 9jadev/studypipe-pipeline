/* Lesson 03 · Live Titre Dot Plot (StudyGraph) — plots Rough (x=0) and Accurate trials (x=1,2,3...)
   against Titre (y / cm³) with join: false, mean line, and ±0.10 cm³ concordance band. Fed by `l03:bench`. */
(function () {
  "use strict";
  var el = document.getElementById("titre-graph");
  if (!el || !window.StudyGraph) return;

  var badge = document.getElementById("graph-badge");
  var note = document.getElementById("graph-note");
  var rows = [];
  var meanVal = null;
  var concordant = [];

  var g = StudyGraph.create(el, {
    theme: "paper",
    x: { label: "Trial (0 = Rough, 1–3 = Accurate)", unit: "", min: 0, max: 4, step: 1 },
    y: { label: "Titre V", unit: "cm³", min: 19.0, max: 21.5, step: 0.5, auto: true },
    aria: "Dot plot of titre volume in cm³ (vertical) against trial number (horizontal) with mean line and concordance band"
  });

  function paint() {
    var roughPts = [];
    var accPts = [];
    rows.forEach(function (r, idx) {
      var x = r.trial === "rough" ? 0 : (Number(r.trial) || idx);
      if (r.trial === "rough") roughPts.push([x, r.titre]);
      else accPts.push([x, r.titre]);
    });

    var series = [];
    if (roughPts.length) {
      series.push({ id: "rough", name: "Rough (overshot)", tone: "pink", points: roughPts, join: false });
    }
    if (accPts.length) {
      series.push({ id: "accurate", name: "Accurate", tone: "teal", points: accPts, join: false });
    }

    var guides = [];
    if (meanVal != null && concordant.length >= 2) {
      guides.push({ axis: "y", value: meanVal, label: "Mean " + meanVal.toFixed(2) + " cm³", tone: "teal" });
      guides.push({ axis: "y", value: +(meanVal + 0.10).toFixed(2), label: "+0.10", tone: "muted" });
      guides.push({ axis: "y", value: +(meanVal - 0.10).toFixed(2), label: "−0.10", tone: "muted" });
    }

    var lastPt = rows.length ? rows[rows.length - 1] : null;
    var lastX = lastPt ? (lastPt.trial === "rough" ? 0 : (Number(lastPt.trial) || rows.length - 1)) : 0;

    g.set({
      series: series,
      guides: guides,
      marker: lastPt ? { x: lastX, y: lastPt.titre, label: lastPt.titre.toFixed(2), tone: "amber" } : null
    });

    if (badge) {
      badge.textContent = rows.length + (rows.length === 1 ? " trial" : " trials");
      badge.classList.toggle("wait", !rows.length);
    }

    if (note) {
      if (!rows.length) {
        note.innerHTML = "Record a rough titration and at least two accurate runs on the bench above. Each titre lands here as a dot.";
      } else if (meanVal != null && concordant.length >= 2) {
        note.innerHTML = "The rough dot is excluded. Your concordant accurate dots sit inside the <b>±0.10 cm³</b> band around the mean line at <b>" + meanVal.toFixed(2) + " cm³</b>.";
      } else {
        note.innerHTML = "Keep recording accurate runs. Two or more accurate titres within <b>0.10 cm³</b> will draw the mean line and concordance band.";
      }
    }
  }

  document.addEventListener("l03:bench", function (e) {
    var d = e.detail || {};
    rows = d.rows ? d.rows.slice() : [];
    meanVal = d.mean != null ? d.mean : null;
    concordant = d.concordant ? d.concordant.slice() : [];
    paint();
  });

  document.addEventListener("l03:bench-reset", function () {
    rows = [];
    meanVal = null;
    concordant = [];
    paint();
  });

  paint();
})();
