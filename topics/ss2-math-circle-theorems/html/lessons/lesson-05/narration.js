/* Lesson 05 · StudyNarrator choreography (en-NG).
   Symbols and angle names are spelled out clearly for natural Nigerian English speech. */
window.NARRATION = {
  rate: 0.96,
  pitch: 1.01,

  waits: {
    note: {
      event: "kit:note",
      timeout: 120000,
      prompt: "Type your prediction (or tap a seed) and pin it to the Wonder Wall",
      react: function () {
        return "Pinned! Now let us test your intuition with a quick sorting challenge.";
      }
    },
    sort: {
      event: "l5:sort",
      timeout: 180000,
      prompt: "Sort all ten angles into 64 degrees, 116 degrees, or Not Fixed, then tap Check",
      react: function (d) {
        if (!d || d.total == null) return "You can revisit the sort cards any time.";
        if (d.correct === d.total) return "Brilliant! All " + d.total + " angles sorted correctly.";
        return "You scored " + d.correct + " out of " + d.total + ". Check the reasons below, then let us sweep the angle on the 2D board.";
      }
    },
    bench: {
      event: "l5:bench-done",
      timeout: 300000,
      prompt: "Your turn! Run both sweeps (Acute and Obtuse) and record 3 chord angles on the board",
      react: function () {
        return "Well done! Every single time, angle U M P matches angle M R P across the chord, while same-side angle M S P stays supplementary.";
      }
    },
    pin: {
      event: "l5:pin",
      timeout: 120000,
      prompt: "Your turn! Tap different chord angles to see how angle D M P and angle M R P change together",
      react: function () {
        return "Look at that: angle D M P and angle U M P always sum to ninety degrees, locking angle M R P equal to angle U M P.";
      }
    },
    bridge: {
      event: "l5:bridge",
      timeout: 180000,
      prompt: "Your turn! Answer the three steps to settle Bola's roof-truss cutting angle",
      react: function (d) {
        return d && d.correct
          ? "Blueprint saved! Bracket R across the chord is sixty-four degrees, and Bola's near-side bracket S is one hundred and sixteen degrees."
          : "Look closely at the rule: always cross the chord into the opposite segment to find the equal angle.";
      }
    },
    quiz: {
      event: "kit:quiz-done",
      timeout: 600000,
      prompt: "Answer the WAEC, NECO and JAMB quiz questions, or press Next to skip",
      react: function (d) {
        if (!d) return "Quiz complete!";
        if (d.score >= d.total - 2) return "Outstanding! You scored " + d.score + " out of " + d.total + ".";
        return "You scored " + d.score + " out of " + d.total + ". Read the explanations on the ones you missed so the alternate-segment rule sticks.";
      }
    }
  },

  actions: {
    story: function (arg) { if (window.StudyScenes && StudyScenes.story) StudyScenes.story.beat(+arg); },
    open: function (arg) { var el = document.querySelector(arg); if (el && el.tagName === "DETAILS") el.open = true; },
    bench: function (arg) {
      var b = window.StudyScenes && StudyScenes.bench;
      if (!b) return;
      var p = String(arg).split(":");
      if (p[0] === "reset") b.reset();
      else if (p[0] === "preset") b.setPreset(p[1]);
      else if (p[0] === "sweepAcute") b.sweepAcute();
      else if (p[0] === "sweepObtuse") b.sweepObtuse();
      else if (p[0] === "diam") b.toggleDiam(p[1] !== "off");
      else if (p[0] === "record") b.record();
      else if (p[0] === "hl") b.highlight(p[1] || null);
    },
    zoom: function (arg) {
      var z = window.StudyScenes && StudyScenes.zoom;
      if (!z) return;
      var p = String(arg).split(":");
      if (p[0] === "step") z.setStep(+p[1], true);
      else if (p[0] === "parallel") z.setSubMode("parallel", true);
      else if (p[0] === "diameter") z.setSubMode("diameter", true);
      else if (p[0] === "reset") z.reset(true);
    },
    pin: function (arg) { if (window.L05 && L05.showPin) L05.showPin(+arg, true); },
    bridge: function (arg) { if (window.L05 && L05.bridge && arg === "solve") L05.bridge.solve(); }
  },

  script: [
    {
      title: "Welcome",
      steps: [
        {
          target: ".l-hero .display", cue: "Lesson 5", sparkle: true,
          say: "Welcome to Lesson 5 of Circle Theorems: the Alternate Segment Theorem and tangent-chord riders."
        },
        {
          target: ".l-hero .question", cue: "Guiding question",
          say: "Here is today's puzzle at the Oke-Ado stage. Why does the roof truss across the stage match the sixty-four degree safety-rail tangent angle, while Bola's same-side corner reads one hundred and sixteen degrees?"
        }
      ]
    },
    {
      title: "Do Now",
      steps: [
        {
          target: "#donow-list", cue: "Warm up", wait: "donow",
          say: "Start with four quick Do Now cards on tangent perpendicularity, angle in a semicircle, cyclic quadrilaterals, and alternate interior angles. Answer each in your head before revealing."
        }
      ]
    },
    {
      title: "The Story",
      steps: [
        {
          target: { scene: "story", part: "musa" }, action: "story:0", cue: "Uncle Musa",
          say: "At the Oke-Ado circular stage, Uncle Musa points to the safety-rail tangent T M U meeting tie-chord M P at sixty-four degrees. They need the steel roof-truss corner angles at R on the far rim and S on the near rim."
        },
        {
          target: { scene: "story", part: "bola" }, action: "story:1", cue: "Bola's guess",
          say: "Bola taps bracket S right next to tangent ray M U and guesses sixty-four degrees on the same side, leaving one hundred and sixteen degrees for bracket R."
        },
        {
          target: { scene: "story", part: "kemi" }, action: "story:2", cue: "Kemi stops him",
          say: "Kemi steps in immediately. Bola has them completely backwards! Bracket S on the near side is one hundred and sixteen degrees, and bracket R across the chord is sixty-four degrees."
        },
        {
          target: { scene: "story", part: "olatunji" }, action: "story:3", cue: "WAEC warning",
          say: "Engineer Olatunji warns them that candidates lose more WAEC marks on this theorem than any other because they pick the same side of the chord instead of crossing into the alternate segment."
        },
        {
          target: { scene: "story", part: "kemi" }, action: "story:4", cue: "To the studio",
          say: "Back in the Technical Drawing Studio, Kemi opens the 2D sweep board to watch sixty-four degrees jump across chord M P onto R, and prove it using one diameter."
        }
      ]
    },
    {
      title: "Wonder Wall",
      steps: [
        {
          target: "#wall-wonder", cue: "Pin your idea", wait: "note",
          say: "Before we test it, pin your prediction on the Wonder Wall. Why does the equal sixty-four degree angle sit on the opposite side of chord M P rather than the same side?"
        }
      ]
    },
    {
      title: "Sort Game",
      steps: [
        {
          target: "#alt-sort", cue: "Same or alternate?",
          say: "Now sort ten angles around tangent T M U and chord M P into three bins: equals sixty-four degrees, equals one hundred and sixteen degrees, or not fixed."
        },
        {
          target: "#alt-sort", cue: "Your turn", wait: "sort",
          say: "Your turn. Drag or tap each card into its bin, then tap Check."
        }
      ]
    },
    {
      title: "2D Sweep Lab",
      steps: [
        {
          target: "#method-cards", action: "bench:reset", cue: "Four steps",
          say: "Let us investigate on the 2D Alternate-Segment board. Follow the four method cards: spot chord M P, run the acute sweep, test the obtuse sweep, and drag P and R."
        },
        {
          target: { scene: "bench", part: "angle-UMP" }, action: "bench:preset:truss-64", cue: "Tangent–chord angle",
          say: "Look at the amber sixty-four degree corner between tangent ray M U and chord M P."
        },
        {
          target: { scene: "bench", part: "angle-MRP" }, action: "bench:sweepAcute", cue: "Sweep across!",
          say: "Watch the acute sweep! The sixty-four degree wedge lifts out, crosses chord M P, and lands squarely on angle M R P in the opposite segment."
        },
        {
          target: { scene: "bench", part: "angle-MSP" }, action: "bench:sweepObtuse", cue: "Obtuse sweep",
          say: "Now check Bola's same-side corner at S. Angle M S P is one hundred and sixteen degrees — it matches the obtuse tangent angle T M P on the opposite side."
        },
        {
          target: "#bench-stage", cue: "Your turn", wait: "bench",
          say: "Your turn! Run both sweeps, try the Steep forty-eight degree and Shallow twenty-five degree presets or drag P yourself, and record at least three chord angles."
        },
        {
          target: "#expected", action: "open:#expected", cue: "Expected results",
          say: "Compare your table with the expected results, and test what happens when P slides close to M: angle M S P opens towards one hundred and eighty degrees!"
        }
      ]
    },
    {
      title: "Make Sense",
      steps: [
        {
          target: "#thm-alt", cue: "Theorem 3", sparkle: true,
          say: "Here is Theorem 3, the Alternate Segment Theorem. The angle between a tangent and a chord drawn from the point of contact equals the angle subtended by that chord in the alternate, opposite segment."
        },
        {
          target: "#proof-alt", cue: "WAEC 4-part proof",
          say: "Memorise the clean WAEC four-part proof: draw diameter M D, use tangent perpendicular to radius for ninety degrees, use angle in a semicircle for a second ninety degrees, and slide across with angles in the same segment."
        },
        {
          target: "#eq-alt", cue: "Key equations",
          say: "Keep these three links side by side: angle U M P equals angle M R P, obtuse angle T M P equals angle M S P, and opposite angles M R P plus M S P sum to one hundred and eighty degrees."
        },
        {
          target: "#pos-explorer", action: "pin:2", cue: "Your turn", wait: "pin",
          say: "Your turn. Tap the chord angles from twenty-five degrees to ninety degrees and watch complementary angle D M P lock the proof together."
        }
      ]
    },
    {
      title: "Diameter Proof Zoom",
      steps: [
        {
          target: "#zoom-stage", action: "zoom:step:1", cue: "Frame 1: Diameter",
          say: "Step inside the 2D proof zoom. Frame 1 draws diameter M D through centre O. Since angle U M D is ninety degrees, angle U M P equals ninety degrees minus angle D M P."
        },
        {
          target: "#zoom-stage", action: "zoom:step:2", cue: "Frame 2: Semicircle",
          say: "Frame 2 joins D to P. Angle M P D sits in a semicircle, so it is ninety degrees, forcing angle M D P to also equal ninety degrees minus angle D M P."
        },
        {
          target: "#zoom-stage", action: "zoom:step:3", cue: "Frame 3: Same segment",
          say: "Frame 3 slides angle M D P along the major arc onto angle M R P by angles in the same segment. Proof complete!"
        },
        {
          target: "#zoom-stage", action: "zoom:parallel", cue: "Parallel chord rider",
          say: "Now look at the classic WAEC twin-tangent plus parallel-chord rider: equal tangents give sixty-two degrees, parallel lines give Z-angle B A C equal to sixty-two degrees, and alternate segment gives angle A C B equal to sixty-two degrees — proving triangle A B C is isosceles!"
        }
      ]
    },
    {
      title: "Worked Examples & Bridge",
      steps: [
        {
          target: "#ex1", cue: "Worked examples",
          say: "Work through all four WAEC-style examples on paper first: roof-truss triangle sum, diameter plus tangent-chord, twin tangents with a parallel chord, and centre radii chained with alternate segment."
        },
        {
          target: "#bridge-card", cue: "Your turn", wait: "bridge",
          say: "Now settle the Oke-Ado roof truss once and for all. Answer the three steps to stop Bola's cutting mistake."
        },
        {
          target: "#big-idea", cue: "The big idea", sparkle: true,
          say: "Remember the finger check: put your finger on the tangent-chord angle, cross the chord into the opposite segment, and land on the equal circumference angle. Never stay on the same side."
        }
      ]
    },
    {
      title: "Quiz & Reflection",
      steps: [
        {
          target: "#quiz-list", cue: "Exam quiz", wait: "quiz",
          say: "Test yourself on the WAEC, NECO and JAMB quiz questions, including two spaced-retrieval questions from earlier lessons."
        },
        {
          target: "#reflect", cue: "Reflect & assign",
          say: "Rate your confidence from one to four, tackle the two-mark exit ticket, and try the paper-wedge home investigation and thirty-mark written paper. See you in Lesson 6!"
        }
      ]
    }
  ]
};
