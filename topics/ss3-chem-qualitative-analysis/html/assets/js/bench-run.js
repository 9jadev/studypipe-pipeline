/* Shared bench runner for the qualitative-analysis unit. */
(function () {
  "use strict";
  window.StudyBench = {
    boot: function (cfg) {
      var root = document.getElementById("bench-stage");
      var canvas = document.getElementById("bench-canvas");
      if (!root || !canvas || !cfg || !window.AnalysisBench) return;
      var controls = document.getElementById("bench-controls");
      var readout = document.getElementById("bench-readout");
      var hint = document.getElementById("bench-hint");
      var resultsLine = document.getElementById("results-line");
      var table = document.getElementById("results-table");
      var expected = document.getElementById("expected-body");
      var aq = document.getElementById("aq-list");
      var methods = document.getElementById("method-cards");
      var intro = document.getElementById("bench-intro");
      if (intro) intro.textContent = cfg.intro || "";
      if (methods) {
        methods.innerHTML = "";
        (cfg.method || []).forEach(function (m, i) {
          var d = document.createElement("div");
          d.className = "method";
          d.innerHTML = "<b>" + String(i + 1).padStart(2, "0") + "</b><h4>" + m.h + "</h4><p>" + m.p + "</p>";
          methods.appendChild(d);
        });
      }
      if (table) {
        table.querySelector("thead").innerHTML = "<tr>" + (cfg.columns || ["Test", "Observation", "Inference"]).map(function (c) { return "<th>" + c + "</th>"; }).join("") + "</tr>";
        table.querySelector("tbody").innerHTML = "";
      }
      if (expected) expected.innerHTML = cfg.expected || "";
      if (aq) {
        aq.innerHTML = "";
        (cfg.questions || []).forEach(function (q, i) {
          var box = document.createElement("div");
          box.className = "aq";
          box.setAttribute("data-answer", "l" + (cfg.lesson || "") + "-aq" + i);
          box.innerHTML = '<div class="aq-top"><h4>Analysis ' + (i + 1) + '</h4><span class="marks">locked</span></div><p>' + q.q + '</p><textarea class="l-textarea" placeholder="Your answer…" aria-label="Your answer to analysis question ' + (i + 1) + '"></textarea><label class="tick"><input type="checkbox"> I have attempted this on paper</label><details class="reveal-box solution"><summary>Model answer <small>unlocks after you try</small></summary><div class="reveal-body">' + q.a + '</div></details>';
          aq.appendChild(box);
        });
      }

      var key = cfg.key || "cation";
      var state = { mode: cfg.mode || "cations-basic", reagent: cfg.reagents && cfg.reagents[0] ? cfg.reagents[0].id : "naoh", excess: false };
      state[key] = cfg.samples && cfg.samples[0] ? cfg.samples[0].id : "ca";
      // one tube per sample; with a single sample (unknown X) use one tube per reagent instead
      var labels = {};
      (cfg.samples || []).forEach(function (s) { labels[s.id] = s.short || s.label; });
      (cfg.reagents || []).forEach(function (s) { if (!labels[s.id]) labels[s.id] = s.short || s.label; });
      var perReagent = (cfg.samples || []).length < 2 && (cfg.reagents || []).length > 1;
      state.labels = labels;
      state.slotKey = perReagent ? "reagent" : key;
      state.slots = perReagent ? cfg.reagents.map(function (r) { return r.id; }).filter(function (id) { return id !== "flame"; })
                               : (cfg.samples || []).map(function (s) { return s.id; });
      var kit = AnalysisBench.create(state);
      delete state.labels; delete state.slots; delete state.slotKey;
      var stage = (typeof THREE !== "undefined") && window.SceneKit && SceneKit.createStage({
        root: canvas.parentElement || root, canvas: canvas, fov: 32, target: new THREE.Vector3(0, 0.75, 0), pitch: 0.12, yaw: 0.0,
        minYaw: -0.7, maxYaw: 0.7, minHeight: 280, maxHeight: 420, adaptiveHeight: false, portraitPitch: 0.14, fitMarginX: 0.96, fitMarginY: 0.94,
        onFrame: function (dt, t) { if (kit && kit.update) kit.update(dt, t); }
      });
      if (stage && kit) { stage.rig.add(kit); stage.start(); } else root.classList.add("no-webgl");

      function paint() {
        var r = kit.reading();
        var s = (cfg.samples || []).find(function (x) { return x.id === state[key]; }) || {};
        var g = (cfg.reagents || []).find(function (x) { return x.id === state.reagent; }) || {};
        if (readout) {
          readout.innerHTML =
            '<div><span>Mode</span><b>' + (cfg.modeShort || cfg.modeLabel || cfg.mode) + '</b></div>' +
            '<div><span>Sample</span><b>' + (s.short || (s.label || "—").split(" ")[0]) + '</b></div>' +
            '<div><span>Reagent</span><b>' + (g.short || (g.label || "—").split(" ")[0]) + '</b></div>' +
            '<div class="hot"><span>Observation</span><b>' + (r.observation || "—") + '</b></div>';
        }
        if (hint) hint.textContent = cfg.hint || "Choose a sample and a reagent, then run the test. Read the observation before you infer.";
      }
      function renderControls() {
        if (!controls) return;
        controls.innerHTML = "";
        if (cfg.samples && cfg.samples.length) {
          var row = document.createElement("div"); row.className = "an-row"; row.setAttribute("role", "group");
          cfg.samples.forEach(function (s) {
            var b = document.createElement("button"); b.type = "button"; b.textContent = s.label; b.setAttribute("aria-pressed", String(state[key] === s.id));
            b.addEventListener("click", function () { state[key] = s.id; kit.setState(state); renderControls(); paint(); });
            row.appendChild(b);
          });
          controls.appendChild(row);
        }
        if (cfg.reagents && cfg.reagents.length) {
          var row2 = document.createElement("div"); row2.className = "an-row"; row2.setAttribute("role", "group");
          cfg.reagents.forEach(function (s) {
            var b = document.createElement("button"); b.type = "button"; b.textContent = s.label; b.setAttribute("aria-pressed", String(state.reagent === s.id));
            b.addEventListener("click", function () { state.reagent = s.id; state.excess = false; kit.setState(state); renderControls(); paint(); });
            row2.appendChild(b);
          });
          controls.appendChild(row2);
        }
        var acts = document.createElement("div"); acts.className = "an-actions";
        if (cfg.excess) {
          var ex = document.createElement("button"); ex.type = "button"; ex.className = "vt-btn"; ex.textContent = state.excess ? "Excess added" : "Add excess"; ex.setAttribute("aria-pressed", String(state.excess));
          ex.addEventListener("click", function () { state.excess = !state.excess; kit.setState(state); renderControls(); paint(); });
          acts.appendChild(ex);
        }
        var run = document.createElement("button"); run.type = "button"; run.className = "vt-btn pri"; run.textContent = "Run test";
        run.addEventListener("click", function () {
          var r = kit.action("test", state);
          paint();
          if (table) {
            var tr = document.createElement("tr");
            var sampleLabel = ((cfg.samples || []).find(function (s) { return s.id === state[key]; }) || {}).label || "";
            var reagentLabel = ((cfg.reagents || []).find(function (s) { return s.id === state.reagent; }) || {}).label || (state.excess ? "excess" : "test");
            tr.innerHTML = "<td>" + sampleLabel + " + " + reagentLabel + (state.excess ? " (excess)" : "") + "</td><td>" + r.observation + "</td><td>" + r.inference + "</td>";
            table.querySelector("tbody").appendChild(tr);
            var rows = table.querySelectorAll("tbody tr").length;
            if (resultsLine) resultsLine.textContent = "Tests recorded: " + rows;
            document.dispatchEvent(new CustomEvent("l" + String(cfg.lesson || "").padStart(2, "0") + ":bench", { detail: r }));
          }
        });
        acts.appendChild(run);
        var reset = document.createElement("button"); reset.type = "button"; reset.className = "vt-btn"; reset.textContent = "Reset";
        reset.addEventListener("click", function () { state.excess = false; kit.reset(); if (table) table.querySelector("tbody").innerHTML = ""; if (resultsLine) resultsLine.textContent = "Tests recorded: 0"; renderControls(); paint(); });
        acts.appendChild(reset);
        controls.appendChild(acts);
      }
      renderControls(); paint();
      window.StudyScenes = window.StudyScenes || {};
      window.StudyScenes.bench = { kit: kit, stage: stage, reading: function () { return kit.reading(); } };
    }
  };
})();
