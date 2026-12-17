/* Lesson 06 · Live Clinic Graph (window.StudyGraph): calculated C (y) against fault run (x).
   Plots each recorded fault as a dot (join: false) against the dashed true 0.0800 mol dm⁻³ line.
   Fed by l06:bench and cleared by l06:bench-reset. */
(function () {
  "use strict";
  var el = document.getElementById("graph-clinic");
  if (!el || !window.StudyGraph) return;

  var points = [];
  var last = null;

  var g = StudyGraph.create(el, {
    theme: "paper",
    x: { label: "Fault run", unit: "", min: 0, max: 6, step: 1 },
    y: { label: "Calculated C", unit: "mol dm⁻³", min: 0.04, max: 0.10, step: 0.01 },
    aria: "Dot plot of calculated concentration in moles per cubic decimetre against fault run compared with the true 0.0800 line"
  });

  function paint() {
    var xMax = Math.max(6, points.length + 1);
    var series = [
      {
        id: "trueC",
        name: "True C (0.0800)",
        tone: "teal",
        fn: function () { return 0.0800; },
        fnRange: [0, xMax],
        dashed: true
      }
    ];
    if (points.length) {
      series.push({
        id: "runs",
        name: "Recorded fault",
        tone: "amber",
        join: false,
        points: points.map(function (p) { return [p.x, p.y]; })
      });
    }

    g.set({
      x: { label: "Fault run", unit: "", min: 0, max: xMax, step: 1 },
      y: { label: "Calculated C", unit: "mol dm⁻³", min: 0.04, max: 0.10, step: 0.01 },
      series: series,
      marker: last ? { x: last.x, y: last.y, label: last.label, tone: "pink" } : null
    });

    var badge = document.getElementById("graph-badge");
    if (badge) {
      badge.textContent = points.length + (points.length === 1 ? " run" : " runs");
      badge.classList.toggle("wait", !points.length);
    }

    var note = document.getElementById("graph-note");
    if (note) {
      if (!points.length) {
        note.innerHTML = "Run and <b>Record</b> faults on the bench above. Each recorded run lands here as a dot compared against the dashed <b>0.0800 mol dm⁻³</b> true concentration line.";
      } else {
        var dirTxt = last.y > 0.0805 ? "above the true line (too high)" : last.y < 0.0795 ? "below the true line (too low)" : "on the true line (no error)";
        note.innerHTML = "Run " + last.x + " (<b>" + last.label + "</b>): C = <b>" + last.y.toFixed(4) + " mol dm⁻³</b>, sitting " + dirTxt + ".";
      }
    }
  }

  document.addEventListener("l06:bench", function (e) {
    var d = e.detail || {};
    if (!isFinite(d.C)) return;
    var x = d.runIndex || (points.length + 1);
    var y = +Number(d.C).toFixed(4);
    var label = d.faultLabel || d.fault || ("Run " + x);
    points.push({ x: x, y: y, label: label });
    last = { x: x, y: y, label: label };
    paint();
  });

  document.addEventListener("l06:bench-reset", function () {
    points = [];
    last = null;
    paint();
  });

  paint();
})();
