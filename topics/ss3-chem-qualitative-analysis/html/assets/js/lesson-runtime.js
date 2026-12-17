/* Shared lesson renderer for the qualitative-analysis unit. */
(function () {
  "use strict";
  window.LessonRuntime = {
    boot: function (L, Q) {
      if (!L) return;
      var $ = function (id) { return document.getElementById(id); };
      document.title = "Lesson " + L.number + " · " + L.title + " · StudyPipe";
      if ($("lesson-crumb")) $("lesson-crumb").innerHTML = "Lesson " + L.number + " of " + L.total + " · <b>" + L.title + "</b>";
      if ($("lesson-eyebrow")) $("lesson-eyebrow").textContent = "SS3 Chemistry · Lesson " + L.number + " of " + L.total + " · 80 minutes";
      if ($("lesson-title")) $("lesson-title").innerHTML = L.title;
      if ($("lesson-question")) $("lesson-question").textContent = L.question;
      if ($("hero-art-big")) $("hero-art-big").textContent = L.heroArt || "A · B · C · D · E";
      if ($("hero-art-small")) $("hero-art-small").textContent = L.heroArtSmall || "Five samples. One bench. Evidence, not guesses.";

      var obj = $("objectives");
      if (obj) obj.innerHTML = (L.objectives || []).map(function (o) { return "<li><b>" + o.n + "</b><span>" + o.text + "</span></li>"; }).join("");
      var meta = $("lesson-meta");
      if (meta) meta.innerHTML = (L.meta || []).map(function (m) { return '<span class="chip" style="--c:' + (m.c || "var(--amber)") + '"><i></i>' + m.t + "</span>"; }).join("");
      var time = $("timetable");
      if (time) time.innerHTML = (L.timetable || []).map(function (t) { return "<span><b>" + t[0] + "</b> " + t[1] + "</span>"; }).join("");

      if (L.story) {
        if ($("story-caption")) $("story-caption").textContent = (L.story.beats && L.story.beats[0] && L.story.beats[0].caption) || "";
        if ($("story-transcript")) $("story-transcript").innerHTML = (L.story.beats || []).map(function (b) { return "<p><strong>" + (b.caption || b.who) + ":</strong> " + b.text + "</p>"; }).join("");
      }

      if (L.wonder) {
        if ($("wonder-prompt")) $("wonder-prompt").textContent = L.wonder.prompt;
        var seeds = $("wonder-seeds");
        if (seeds) seeds.innerHTML = (L.wonder.seeds || []).map(function (s) { return "<button type=\"button\">" + s + "</button>"; }).join("");
      }

      // ---- sort
      if (L.sort) {
        if ($("sort-intro")) $("sort-intro").textContent = L.sort.intro || "";
        var tray = $("sort-tray"), binsRoot = $("sort-bins");
        if (tray && binsRoot) {
          tray.innerHTML = ""; binsRoot.innerHTML = "";
          var bins = (L.sort.bins || []).map(function (b) {
            var el = document.createElement("div");
            el.className = "bin";
            el.setAttribute("data-bin", b.id);
            el.innerHTML = "<h4>" + b.label + "</h4><div class=\"bin-items\"></div>";
            binsRoot.appendChild(el);
            return el;
          });
          var items = (L.sort.items || []).map(function (it) {
            var el = document.createElement("button");
            el.type = "button"; el.className = "sort-item"; el.setAttribute("data-item", it.id); el.setAttribute("data-bin", it.bin);
            el.innerHTML = it.name;
            el.dataset.why = it.why || "";
            tray.appendChild(el);
            return el;
          });
          var selected = null;
          items.forEach(function (el) {
            SortDnD.attach(el, {
              bins: bins,
              onDrop: function (item, bin) {
                var target = bin ? bin.querySelector(".bin-items") : tray;
                target.appendChild(item); item.classList.remove("picked");
                if (bin) item.dataset.placed = bin.getAttribute("data-bin");
              },
              onTap: function (item) {
                if (selected) selected.classList.remove("picked");
                selected = item; item.classList.add("picked");
              }
            });
            el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); el.click(); } });
            el.addEventListener("click", function () {
              if (selected === el) { el.classList.remove("picked"); selected = null; }
              else { items.forEach(function (x) { x.classList.remove("picked"); }); selected = el; el.classList.add("picked"); }
            });
          });
          bins.forEach(function (bin) {
            bin.addEventListener("click", function () {
              if (!selected) return;
              bin.querySelector(".bin-items").appendChild(selected);
              selected.dataset.placed = bin.getAttribute("data-bin");
              selected.classList.remove("picked"); selected = null;
            });
          });
          var check = $("sort-check"), reset = $("sort-reset"), fb = $("sort-feedback"), score = $("sort-score");
          if (check) check.addEventListener("click", function () {
            var correct = 0, total = items.length;
            items.forEach(function (el) {
              var placed = el.dataset.placed;
              var ok = placed === el.getAttribute("data-bin");
              el.classList.toggle("ok", ok); el.classList.toggle("no", !ok && !!placed);
              if (ok) correct++;
            });
            if (score) score.textContent = correct + " / " + total + " correct";
            if (fb) {
              fb.innerHTML = "<p><strong>" + (correct === total ? "All correct. You are ready for the bench." : "Not yet. Read the reason under each item, then try again.") + "</strong></p>" +
                items.map(function (el) { return "<p><b>" + el.textContent + "</b> → " + (L.sort.bins.find(function (b) { return b.id === el.getAttribute("data-bin"); }) || {}).label + ". " + (el.dataset.why || "") + "</p>"; }).join("");
              fb.classList.add("on");
            }
          });
          if (reset) reset.addEventListener("click", function () {
            items.forEach(function (el) { el.classList.remove("ok", "no", "picked"); delete el.dataset.placed; tray.appendChild(el); });
            if (score) score.textContent = ""; if (fb) { fb.innerHTML = ""; fb.classList.remove("on"); }
            selected = null;
          });
        }
      }

      // ---- bench is booted by bench.js

      // ---- concepts
      if (L.concepts) {
        if ($("defs")) $("defs").innerHTML = (L.concepts.definitions || []).map(function (d) { return "<p><strong>" + d.t + ":</strong> " + d.d + "</p>"; }).join("");
        if ($("eqs")) $("eqs").innerHTML = (L.concepts.equations || []).map(function (e) { return '<div class="eq" data-note="' + (e.note || "") + '">' + e.eq + "</div>"; }).join("");
        if ($("big-rule")) $("big-rule").innerHTML = "<p>" + (L.concepts.callout || "") + "</p>";
        var tbl = $("props-table");
        if (tbl && L.concepts.table) {
          tbl.querySelector("thead").innerHTML = "<tr>" + L.concepts.table.head.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr>";
          tbl.querySelector("tbody").innerHTML = L.concepts.table.rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("");
        }
        var track = $("ph-track"), info = $("ph-info"), exp = $("ph-explorer");
        if (track && L.concepts.pins) {
          var paperSim = null;
          if (exp && window.ConceptCanvas && window.paper) {
            var oldWrap = exp.querySelector(".an-paper-wrap");
            if (oldWrap) oldWrap.remove();
            var pWrap = document.createElement("div");
            pWrap.className = "an-paper-wrap";
            var pCanvas = document.createElement("canvas");
            pCanvas.id = "ph-paper-canvas";
            pCanvas.setAttribute("aria-label", "Interactive 2D chemistry simulation for " + L.title);
            pWrap.appendChild(pCanvas);
            exp.insertBefore(pWrap, track);
            paperSim = window.ConceptCanvas.mount(pCanvas, L.number, L.concepts.pins);
          }
          track.innerHTML = "";
          L.concepts.pins.forEach(function (p, i) {
            var b = document.createElement("button"); b.type = "button"; b.textContent = p.n; b.setAttribute("aria-pressed", String(i === 0));
            b.addEventListener("click", function () {
              Array.prototype.forEach.call(track.children, function (c) { c.setAttribute("aria-pressed", "false"); });
              b.setAttribute("aria-pressed", "true");
              if (info) info.innerHTML = "<b>" + p.n + "</b> " + p.d;
              if (paperSim) paperSim.render(i);
            });
            track.appendChild(b);
          });
          if (info) info.innerHTML = "<b>" + L.concepts.pins[0].n + "</b> " + L.concepts.pins[0].d;
        }
      }

      // ---- zoom is booted by zoom.js

      // ---- examples
      var exRoot = $("examples-list");
      if (exRoot) {
        exRoot.innerHTML = (L.examples || []).map(function (ex, i) {
          return '<article class="ex" id="ex' + (i + 1) + '"><h3>' + ex.title + "</h3><p class=\"q\">" + ex.q + '</p><ol class="steps-sol">' +
            (ex.steps || []).map(function (s) { return "<li>" + s + "</li>"; }).join("") +
            '</ol><p class="answer-line">' + ex.answer + "</p></article>";
        }).join("");
      }

      // ---- bridge
      var bRoot = $("bridge-body");
      if (bRoot && L.bridge) {
        bRoot.innerHTML = "<h3>" + (L.bridge.title || "Solve the case") + "</h3><p>" + (L.bridge.intro || "") + "</p>" +
          (L.bridge.rows || []).map(function (r, i) {
            var opts = r.options.map(function (o) { return "<option>" + o + "</option>"; }).join("");
            return '<div class="an-bridge-row"><div><strong>' + r.label + "</strong><p>" + (r.hint || "") + "</p></div><select data-br=\"" + i + "\"><option value=\"\">Choose…</option>" + opts + "</select></div>";
          }).join("") +
          '<div class="bridge-actions" style="margin-top:14px"><button class="btn btn-primary" type="button" id="bridge-check">Check the evidence</button></div><p class="br-msg" id="bridge-msg" aria-live="polite"></p><div class="an-verdict" id="bridge-verdict"></div>';
        var checkB = $("bridge-check");
        if (checkB) checkB.addEventListener("click", function () {
          var ok = 0;
          (L.bridge.rows || []).forEach(function (r, i) {
            var sel = bRoot.querySelector('[data-br="' + i + '"]');
            var good = sel.value === r.answer;
            sel.classList.toggle("ok", good); sel.classList.toggle("no", !good);
            if (good) ok++;
          });
          var msg = $("bridge-msg");
          if (msg) { msg.classList.add("on"); msg.textContent = ok + " of " + (L.bridge.rows || []).length + " correct. " + (ok === (L.bridge.rows || []).length ? "The case is ready for a verdict." : "Use the observations, not the labels."); }
          if (ok === (L.bridge.rows || []).length) { var v = $("bridge-verdict"); if (v) { v.classList.add("on"); v.innerHTML = L.bridge.verdict || ""; } }
        });
      }
      if ($("big-idea") && L.bigIdea) $("big-idea").innerHTML = "<p>" + L.bigIdea + "</p>";

      // ---- quiz: data.js sets window.LESSON_QUIZ before LessonKit loads
      if (Q) window.LESSON_QUIZ = Q;

      // ---- reflect
      var rate = $("rate-list");
      if (rate) {
        rate.innerHTML = (L.reflect.icans || []).map(function (t, i) {
          return '<div class="rate" data-rate="r' + (i + 1) + '"><p>' + t + '</p><div class="rate-btns">' +
            [1, 2, 3, 4].map(function (v) { return '<button type="button" data-v="' + v + '" data-r="' + v + '" aria-pressed="false">' + v + "</button>"; }).join("") + "</div></div>";
        }).join("");
      }
      if ($("exit-ticket") && L.reflect.exit) {
        $("exit-ticket").innerHTML = '<h3>Exit ticket</h3><div class="aq" data-answer="exit"><div class="aq-top"><h4>' + L.reflect.exit.q + '</h4><span class="marks">2 marks</span></div><textarea class="l-textarea" placeholder="Your answer…" aria-label="Exit ticket answer"></textarea><details class="reveal-box solution"><summary>Model answer <small>unlocks after you try</small></summary><div class="reveal-body">' + L.reflect.exit.a + "</div></details></div>";
      }
      if ($("recall-box") && L.reflect.recall) {
        $("recall-box").innerHTML = '<h3>Blank-page recall</h3><div class="callout tip"><p>Close your notes and write down: ' + L.reflect.recall.join(" · ") + ".</p></div>";
      }

      // ---- assignment
      var aRoot = $("assignment-body");
      if (aRoot) {
        var html = "";
        if (L.assignment.partA) html += '<h3>Part A · Practical home investigation</h3><div class="callout tip"><p>' + L.assignment.partA + "</p></div>";
        html += '<h3>Part B · Written paper · 30 marks</h3>';
        (L.assignment.partB || []).forEach(function (b, i) {
          html += '<div class="aq" data-answer="b' + (i + 1) + '"><div class="aq-top"><h4>b' + (i + 1) + '. ' + b.q + '</h4><span class="marks">' + b.marks + ' marks</span></div><textarea class="l-textarea" placeholder="Your answer…" aria-label="Assignment answer ' + (i + 1) + '"></textarea><label class="tick"><input type="checkbox"> I have attempted this on paper</label><details class="reveal-box solution"><summary>Model answer <small>unlocks after you try</small></summary><div class="reveal-body">' + b.a + "</div></details></div>";
        });
        aRoot.innerHTML = html;
      }

      if ($("teacher-body") && L.teacher) $("teacher-body").innerHTML = L.teacher;

      // prev/next
      var prev = $("prev-lesson"), next = $("next-lesson");
      if (prev) { if (L.number > 1) { prev.href = "../lesson-0" + (L.number - 1) + "/index.html"; prev.textContent = "← Lesson " + (L.number - 1); } else { prev.href = "../../index.html"; prev.textContent = "← Unit Overview"; } }
      if (next) { if (L.number < L.total) { next.href = "../lesson-0" + (L.number + 1) + "/index.html"; next.textContent = "Lesson " + (L.number + 1) + " →"; } else { next.href = "../../index.html"; next.textContent = "Back to the hub →"; } }

      // re-run LessonKit-dependent builders if they ran before the DOM was filled
      if (window.LessonKit && window.LessonKit.refresh) window.LessonKit.refresh();
    }
  };
})();
