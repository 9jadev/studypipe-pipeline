/* ==========================================================
   StudyPipe — Welcome Hub Guided Tour · Circle Theorems (en-NG)
   Read by assets/js/narrator.js (window.NARRATION).
   2D Paper.js targets use { lab: "<part>" } -> window.StudyLab.rect()/highlight().
   Parts: rim, centre-O, angle-AOB, angle-ACB, quad-PQRS, tangent-TMU, solver-board.
   Actions: labmode:<centre|cyclic-tangent|solver>, labpreset:<oke-ado|reflex|diameter>,
            labsub:<cyclic|alt>, labd:<on|off>, labtrap:<on|off>, labsweep,
            labsolver:<AOB|ACB|ABC|BCD|TAB>, combo:<centre-rim|same-opp|tangent-sweep|chord-dist>,
            comboslide:<0..1>, myth:<0|1|2>.
   Waits: hub-lab (lab:result), explorer-tab (hub:tab).
   Symbols and units are spelled out in every `say` for crisp Nigerian English TTS.
   ========================================================== */
(function () {
  "use strict";

  document.querySelectorAll("#explorer .combo-tab[data-combo]").forEach(function (n) {
    n.addEventListener("click", function () {
      document.dispatchEvent(new CustomEvent("hub:tab", { detail: { combo: n.getAttribute("data-combo") } }));
    });
  });

  function lab() { return window.StudyLab; }

  window.NARRATION = {
    rate: 0.95,
    pitch: 1.02,

    actions: {
      labmode: function (m) { if (lab()) lab().setMode(m); },
      labpreset: function (p) { if (lab()) lab().setPreset(p); },
      labsub: function (s) { if (lab()) { lab().setMode("cyclic-tangent"); lab().setSubView(s); } },
      labd: function (v) { if (lab()) lab().toggleD(v === "on"); },
      labtrap: function (v) { if (lab()) { lab().setMode("cyclic-tangent"); lab().setSubView("cyclic"); lab().toggleTrap(v === "on"); } },
      labsweep: function () { if (lab()) lab().triggerSweep(); },
      labsolver: function (k) { if (lab()) { lab().setMode("solver"); lab().selectSolverTarget(k); } },
      combo: function (k) {
        var t = document.querySelector('#explorer .combo-tab[data-combo="' + k + '"]');
        if (t) t.click();
      },
      comboslide: function (u) {
        var s = document.getElementById("combo-slider");
        if (!s) return;
        s.value = Math.round((parseFloat(u) || 0.5) * 1000);
        s.dispatchEvent(new Event("input", { bubbles: true }));
      },
      myth: function (i) {
        var cards = document.querySelectorAll("#myths .myth-card");
        var n = parseInt(i, 10);
        cards.forEach(function (c, k) {
          var on = k === n;
          c.classList.toggle("is-flipped", on);
          c.setAttribute("aria-expanded", on ? "true" : "false");
        });
      }
    },

    waits: {
      "hub-lab": {
        event: "lab:result",
        timeout: 90000,
        prompt: "Your turn! Drag pin C round the rim, or tap Reflex or Diameter.",
        filter: function (d) { return d && !d.byTour; },
        react: function (d) {
          if (!d) return { say: "No wahala! You can drag the pins on the proving board any time. Let us continue." };
          if (d.mode === "centre" && d.isDiam) {
            return { say: "Spot on! When A B passes straight through centre O as a diameter, the angle at the circumference locks at ninety degrees.", target: "#lab-readouts", sparkle: true, cue: "Semicircle = 90°" };
          }
          if (d.mode === "centre" && d.isReflex) {
            return { say: "Sharp observation! On the minor arc, the reflex angle at the centre takes over, so the rim angle jumps to " + d.acb + " degrees.", target: "#lab-readouts", sparkle: true, cue: "Reflex case" };
          }
          if (d.mode === "cyclic-tangent" && d.trapO) {
            return { say: "You caught Bola's trap! Because vertex O sits at the centre, sixty-two plus one hundred and twenty-four equals one hundred and eighty-six, not one hundred and eighty.", target: "#lab-readouts", sparkle: true, cue: "Not cyclic!" };
          }
          return { say: "Nice work! Watch how every angle updates live from the exact coordinates and keeps the theorem locked.", target: "#lab-readouts", sparkle: true, cue: "Live invariant" };
        }
      },
      "explorer-tab": {
        event: "hub:tab",
        timeout: 60000,
        prompt: "Your turn! Tap another tab in the Interactive Explorer.",
        filter: function (d) { return d && d.combo !== "chord-dist"; },
        react: function (d) {
          if (!d) return { say: "No problem. You can explore the other three graphics whenever you like." };
          return { say: "Well done! Now drag the slider under the canvas to watch the geometry and the graph move together.", target: "#combo-slider", cue: "Drag the slider" };
        }
      }
    },

    script: [
      {
        title: "Welcome",
        steps: [
          {
            target: ".hero-title",
            cue: "Oke-Ado Stage Blueprint",
            sparkle: true,
            say: "Welcome! In this seven-lesson SS2 Mathematics unit, we crack Circle Theorems by auditing the Oke-Ado circular stage blueprint in Ibadan. Circle geometry shows up again and again in WAEC, NECO, and JAMB."
          },
          {
            target: ".hero-meta",
            cue: "7 lessons · 100% offline",
            say: "You have seven eighty-minute lessons, seven two-D interactive proving benches, seven proof zooms, eighty-four quiz questions, and seven thirty-mark written papers. Everything runs completely offline."
          }
        ]
      },
      {
        title: "The 2D Workbench: Centre & Rim",
        steps: [
          {
            target: "#lab",
            action: "labpreset:oke-ado",
            cue: "Live 2D Proving Board",
            say: "Meet the Oke-Ado Circle Theorem Proving Board. It is drawn live in two-D plane geometry so every degree reading comes straight from the point positions."
          },
          {
            target: { lab: "centre-O" },
            cue: "Centre peg O",
            say: "Right in the middle sits brass survey peg O. Two front stage speakers A and B subtend one hundred and eight degrees at O."
          },
          {
            target: { lab: "angle-ACB" },
            cue: "Rim angle = 54°",
            say: "At the back curve, seat C sees fifty-four degrees—exactly half of one hundred and eight. Even if we turn on a second seat D on the same arc, both see fifty-four degrees."
          },
          {
            target: "#lab-readouts",
            action: "labd:on",
            cue: "Same segment bow-tie",
            say: "Look at the readout: angle A C B and angle A D B are both fifty-four degrees. That is why we call them angles in the same segment."
          },
          {
            target: "#lab-readouts",
            action: "labpreset:reflex",
            cue: "Minor arc = 126°",
            sparkle: true,
            say: "Now hop seat C onto the front apron between A and B. The reflex angle at O is two hundred and fifty-two degrees, so the front-apron angle jumps to one hundred and twenty-six degrees."
          },
          {
            target: "#ctrl-centre",
            action: "labpreset:oke-ado",
            cue: "Try dragging pin C",
            say: "Your turn! Drag pin C round the rim, or tap Reflex or Diameter to watch the ratio stay locked at two.",
            wait: "hub-lab"
          }
        ]
      },
      {
        title: "Cyclic, Tangents & Solver",
        steps: [
          {
            target: { lab: "quad-PQRS" },
            action: "labsub:cyclic",
            cue: "Cyclic quad = 180°",
            say: "Switch to Cyclic and Tangent mode. When all four canopy anchors P, Q, R, and S sit on the rim, opposite corners seventy-six and one hundred and four add up to one hundred and eighty degrees."
          },
          {
            target: "#lab-readouts",
            action: "labtrap:on",
            cue: "Bola's O-vertex trap",
            say: "Pull one corner inward to centre peg O and the warning flashes red! Sixty-two plus one hundred and twenty-four equals one hundred and eighty-six, not one hundred and eighty. A shape touching O is not cyclic."
          },
          {
            target: { lab: "tangent-TMU" },
            action: "labsweep",
            cue: "Sweep across the chord",
            sparkle: true,
            say: "Now watch the Alternate Segment sweep: the sixty-four degree angle between tangent M U and chord M P crosses the chord onto angle M R P—never onto the same-side angle of one hundred and sixteen degrees."
          },
          {
            target: { lab: "solver-board" },
            action: "labsolver:BCD",
            cue: "Which-Theorem-Applies",
            say: "Finally, Solver mode previews Lesson seven's Mark, Match, Move routine: tap any unknown angle and the active theorem shape lights up with its exact WAEC reason."
          }
        ]
      },
      {
        title: "The Oke-Ado Mystery",
        steps: [
          {
            target: "#mystery .section-title",
            cue: "One case across 7 lessons",
            sparkle: true,
            say: "Every lesson solves one architectural snag on the ten-metre-radius circular stage at Oke-Ado Youth Centre in Ibadan."
          },
          {
            target: ".mystery-narrative",
            cue: "Kemi vs Bola's guesses",
            say: "Foreman Uncle Musa and Engineer Olatunji need exact lengths and angles before cutting steel. Apprentice Bola keeps guessing by eye, while Kemi proves every number using pure circle geometry."
          },
          {
            target: ".case-card",
            cue: "Case File #OKE-ADO",
            say: "From recovering buried centre peg O in Lesson one to passing the City Inspector's five-angle audit in Lesson seven, every clue builds on the last."
          },
          {
            target: ".stats",
            cue: "WAEC · NECO · JAMB",
            say: "WAEC Chief Examiner reports repeatedly flag circle geometry as a topic where missing bracketed reasons cost easy marks. This unit trains both the number and the reason together."
          }
        ]
      },
      {
        title: "Your 7-Lesson Journey",
        steps: [
          {
            target: "#journey .section-title",
            cue: "7 progressive lessons",
            say: "Here is your full seven-lesson roadmap—each lesson takes eighty minutes with a built-in movement break at forty-five minutes."
          },
          {
            target: '#journey .lesson[data-lesson="1"]',
            cue: "Lesson 1 · Chords",
            say: "Lesson one locks down circle vocabulary and chord-centre symmetry using Pythagoras."
          },
          {
            target: '#journey .lesson[data-lesson="2"]',
            cue: "Lesson 2 · Theorem 1",
            say: "Lesson two proves the angle at the centre is twice the rim angle, plus same segment and the ninety-degree semicircle."
          },
          {
            target: '#journey .lesson[data-lesson="3"]',
            cue: "Lesson 3 · Cyclic Quads",
            say: "Lesson three proves cyclic quadrilaterals sum to one hundred and eighty degrees and exposes the centre-peg trap."
          },
          {
            target: '#journey .lesson[data-lesson="5"]',
            cue: "Lessons 4 & 5 · Tangents",
            say: "Lessons four and five cover tangent perpendicular to radius, equal twin tangents, and the Alternate Segment Theorem."
          },
          {
            target: '#journey .lesson[data-lesson="7"]',
            cue: "Lessons 6 & 7 · Chords & Clinic",
            say: "Lesson six tackles JAMB intersecting chords and secants, and Lesson seven brings everything together in the Which-Theorem-Applies Exam Clinic."
          },
          {
            target: ".thread-note",
            cue: "Spaced retrieval",
            say: "Every lesson opens with a Do Now warm-up pulling cards from earlier lessons so the theorems stay fresh."
          }
        ]
      },
      {
        title: "Interactive Explorer",
        steps: [
          {
            target: "#explorer .section-title",
            cue: "4 live 2D graphics",
            say: "Before starting Lesson one, preview the four core relationships in the Interactive Explorer."
          },
          {
            target: "#combo-curve",
            action: "combo:centre-rim",
            cue: "Central vs Rim",
            say: "First, Central versus Inscribed Angle pairs the circle with its two-to-one graph."
          },
          {
            target: "#combo-ind",
            action: "combo:same-opp",
            cue: "Same vs Opposite",
            say: "Second, Same versus Opposite Segment shows the flat fifty-four degree line jumping cleanly to one hundred and twenty-six degrees across the chord."
          },
          {
            target: "#combo-curve",
            action: "combo:chord-dist",
            cue: "Chord distance curve",
            say: "Fourth, the Chord Distance Curve plots c equals two root r squared minus d squared, peaking at the twenty-metre diameter when d equals zero."
          },
          {
            target: "#combo-tabs",
            cue: "Tap a tab",
            say: "Your turn! Tap any of the other tabs in the Interactive Explorer.",
            wait: "explorer-tab"
          }
        ]
      },
      {
        title: "What You Will Master",
        steps: [
          {
            target: "#master .outcomes",
            cue: "6 core outcomes",
            say: "By the end of Lesson seven, you will identify every circle part, write formal four-part WAEC proofs, and unlock crowded five-theorem exam diagrams."
          },
          {
            target: "#archetypes",
            cue: "6 calculation types",
            say: "Almost every numerical circle question in WAEC, NECO, and JAMB fits one of these six calculation archetypes—each laid out step by step."
          },
          {
            target: ".formula-strip",
            cue: "Formula strip",
            say: "Keep this formula strip in mind: from chord Pythagoras and angle at centre equals two times rim, right down to A X times X B equals C X times X D and P T squared equals P E times P F."
          }
        ]
      },
      {
        title: "Three Myths to Bust",
        steps: [
          {
            target: "#myths .section-title",
            cue: "Tap to flip",
            say: "Let us bust Bola's three favourite exam myths right now."
          },
          {
            target: "#myths .myth-card:nth-child(1)",
            action: "myth:0",
            cue: "Myth 1 busted",
            say: "Myth one: walking nearer one side of a curved wall narrows your view. False! Angles in the same segment stay strictly equal."
          },
          {
            target: "#myths .myth-card:nth-child(2)",
            action: "myth:1",
            cue: "Myth 2 busted",
            say: "Myth two: any four-sided polygon inside a circle has opposite angles adding to one hundred and eighty degrees. False! All four vertices must sit on the circumference."
          },
          {
            target: "#myths .myth-card:nth-child(3)",
            action: "myth:2",
            cue: "Myth 3 busted",
            say: "Myth three: in P T squared equals P E times P F, P F means only the inner chord. False! P F is the entire secant from P to the far rim."
          }
        ]
      },
      {
        title: "Ready to Begin",
        steps: [
          {
            target: "#method .loop",
            cue: "5-step inquiry loop",
            say: "Every lesson follows the same five-step inquiry loop: Wonder, Investigate, Make sense, Apply, and Reflect—so you discover every theorem before memorising it."
          },
          {
            target: ".finale",
            cue: "Start Lesson 1",
            sparkle: true,
            say: "You are ready! Tap Start Lesson one to recover Uncle Musa's buried brass centre peg on the Oke-Ado stage. Let us go!"
          }
        ]
      }
    ]
  };
})();
