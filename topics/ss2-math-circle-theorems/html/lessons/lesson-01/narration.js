/* ==========================================================
   Lesson 01 · StudyNarrator Choreography (en-NG)
   Symbols and units are spelled out for clear Nigerian English TTS.
   ========================================================== */
window.NARRATION = {
  rate: 0.96,
  pitch: 1.01,

  waits: {
    donow: {
      event: "kit:donow",
      timeout: 180000,
      prompt: "Your turn! Answer at least one Do Now card in your head, reveal it, and mark yourself",
      react: function () { return "Good warm-up! Now let us visit the Oke-Ado circular stage in Ibadan."; }
    },
    note: {
      event: "kit:note",
      timeout: 120000,
      prompt: "Type your prediction (or tap a seed note) and pin it to the Wonder Wall",
      react: function () { return "Pinned! Now let us sort the parts of a circle before we measure."; }
    },
    sort: {
      event: "l1:sort",
      timeout: 180000,
      prompt: "Your turn! Sort all twelve circle cards into lines, regions, or curves, then tap Check",
      react: function (d) {
        if (!d || d.total == null) return "You can revisit the circle parts sort anytime.";
        if (d.correct === d.total) return "Brilliant! All twelve circle parts in the right bin.";
        return "You got " + d.correct + " out of " + d.total + ". Read the short notes below, then let us open the 2D geometry bench.";
      }
    },
    bench: {
      event: "l1:bench-done",
      timeout: 300000,
      prompt: "Your turn! Record three chord lengths, then switch to Recover Buried Centre and click Construct Bisectors",
      react: function () { return "Well done! You proved that d squared plus half c squared always equals r squared, and you recovered peg O."; }
    },
    pin: {
      event: "l1:pin",
      timeout: 120000,
      prompt: "Your turn! Tap the distance pins to see how moving closer to O makes the chord longer",
      react: function () { return "Notice the pattern: as d shrinks toward zero, the chord grows up to the diameter of twenty metres."; }
    },
    bridge: {
      event: "l1:bridge",
      timeout: 180000,
      prompt: "Your turn! Complete the three steps to recover peg O and check Bola's four-metre guess",
      react: function (d) {
        return d && d.correct
          ? "Case settled! Peg O sits where two non-parallel chord bisectors cross, and the sixteen-metre baffle sits exactly six metres from O."
          : "Check the right triangle again: half of sixteen is eight, and the square root of ten squared minus eight squared is six metres.";
      }
    },
    quiz: {
      event: "kit:quiz-done",
      timeout: 600000,
      prompt: "Answer the twelve quiz questions, or press Next to continue",
      react: function (d) {
        if (!d) return "Quiz complete!";
        if (d.score >= d.total - 2) return "Excellent work — " + d.score + " out of " + d.total + "!";
        return "You scored " + d.score + " out of " + d.total + ". Read the worked explanations on any question you missed.";
      }
    }
  },

  actions: {
    story: function (arg) { if (window.StudyScenes && StudyScenes.story) StudyScenes.story.beat(+arg); },
    open: function (arg) { var el = document.querySelector(arg); if (el && el.tagName === "DETAILS") el.open = true; },
    bench: function (arg) {
      var b = window.StudyScenes && StudyScenes.bench; if (!b) return;
      var p = String(arg).split(":");
      if (p[0] === "reset") b.reset();
      else if (p[0] === "sub") b.setSubMode(p[1]);
      else if (p[0] === "vocab") b.setVocab(p[1]);
      else if (p[0] === "preset") b.setPreset(p[1]);
      else if (p[0] === "slant") b.toggleSlant(p[1] === "1");
      else if (p[0] === "cd") b.toggleCD(p[1] === "1");
      else if (p[0] === "bisectors") b.constructBisectors();
      else if (p[0] === "record") b.record();
      else if (p[0] === "hl") b.highlight(p[1] || null);
    },
    zoom: function (arg) {
      var z = window.StudyScenes && StudyScenes.zoom; if (!z) return;
      var p = String(arg).split(":");
      if (p[0] === "sub") z.setSubMode(p[1]);
      else if (p[0] === "step") z.setStep(+p[1]);
      else if (p[0] === "reset") z.reset();
      else if (p[0] === "hl") z.highlight(p[1] || null);
    },
    pin: function (arg) { if (window.L01 && L01.showPin) L01.showPin(+arg, true); },
    bridge: function (arg) { if (window.L01 && L01.bridge && arg === "solve") L01.bridge.solve(); }
  },

  script: [
    {
      title: "Welcome & Do Now",
      steps: [
        {
          target: ".l-hero .display", cue: "Lesson 1", sparkle: true,
          say: "Welcome to Lesson 1 of Circle Theorems: Parts of a Circle, Subtended Angles, and Chord–Centre Symmetry."
        },
        {
          target: ".l-hero .question", cue: "Guiding question",
          say: "Here is today's puzzle. Why does a sixteen-metre straight timber baffle sit six metres from the centre peg, and how can two chalk chords recover a buried centre?"
        },
        {
          target: "#donow-list", cue: "Do Now", wait: "donow",
          say: "Start with four quick warm-up cards on straight-line angles, isosceles triangles, Pythagoras' theorem, and triangle congruence. Think of your answer before you tap reveal."
        }
      ]
    },
    {
      title: "The Story",
      steps: [
        {
          target: { scene: "story", part: "musa" }, action: "story:0", cue: "Oke-Ado stage",
          say: "We are at the Oke-Ado Youth Centre in Ibadan. Uncle Musa points to the ten-metre-radius concrete stage: fresh mortar has buried the brass centre peg O, and the front timber baffle chord A B measures sixteen metres."
        },
        {
          target: { scene: "story", part: "bola" }, action: "story:1", cue: "Bola's guess",
          say: "Apprentice Bola taps the plank and guesses that any line from the middle cuts it in two, putting the baffle about four metres from the centre."
        },
        {
          target: { scene: "story", part: "kemi" }, action: "story:2", cue: "Kemi's square",
          say: "Kemi holds up her carpenter's square. Only a line drawn perpendicular from the centre cuts a chord cleanly in half! A slanted line cuts it unevenly."
        },
        {
          target: { scene: "story", part: "olatunji" }, action: "story:3", cue: "Surveyor's test",
          say: "Engineer Olatunji challenges them before breaking any concrete: prove the exact distance to the baffle, and show how two chords on the rim pinpoint a lost centre."
        },
        {
          target: { scene: "story", part: "kemi" }, action: "story:4", cue: "Drafting studio",
          say: "In the geometry studio, Kemi projects the blueprint. First, let us lock down every circle term so nobody confuses a sector with a segment or a chord with a secant."
        }
      ]
    },
    {
      title: "Wonder Wall",
      steps: [
        {
          target: "#wall-wonder", cue: "Pin your idea", wait: "note",
          say: "Pin your prediction on the Wonder Wall. What must be true about a line from the centre so it bisects a chord, and can just two chords locate a hidden centre?"
        }
      ]
    },
    {
      title: "Sort Game",
      steps: [
        {
          target: "#ct-sort", cue: "Circle parts",
          say: "Sort twelve circle terms into three bins: straight lines and segments, two-dimensional regions inside the circle, and curved boundary parts."
        },
        {
          target: "#ct-sort", cue: "Your turn", wait: "sort",
          say: "Your turn. Drag each card into its bin, or tap a card then tap a bin, and press Check."
        }
      ]
    },
    {
      title: "2D Chord Lab",
      steps: [
        {
          target: "#method-cards", action: "bench:reset", cue: "Four steps",
          say: "Now open the 2D Paper.js geometry bench. Follow the four method cards: inspect vocabulary, test perpendicular versus slanted lines, compare equal chords, and recover a buried centre."
        },
        {
          target: { scene: "bench", part: "sector-shade" }, action: "bench:vocab:sector", cue: "Sector vs Segment",
          say: "Look at the highlighted minor sector: bounded by two radii and an arc, like a pizza slice. Compare that with a segment, which is bounded by a chord and an arc."
        },
        {
          target: { scene: "bench", part: "perp-OM" }, action: "bench:preset:oke-ado", cue: "Oke-Ado baffle",
          say: "On the sixteen-metre baffle chord A B, when O M meets A B at ninety degrees, A M equals M B equals eight metres, and the distance d is exactly six metres."
        },
        {
          target: { scene: "bench", part: "perp-OM" }, action: "bench:slant:1", cue: "Slanted line fails",
          say: "Watch what happens when we slant O K away from ninety degrees: A K and K B are no longer equal, and the slanted line is longer than the true perpendicular distance."
        },
        {
          target: "#bench-stage", action: "bench:slant:0", cue: "Your turn", wait: "bench",
          say: "Your turn. Record three different chord lengths into the table, then switch to Recover Buried Centre and click Construct Bisectors."
        },
        {
          target: "#expected", action: "open:#expected", cue: "Check your table",
          say: "Compare your trials with the expected table. Notice that d squared plus half c squared always equals one hundred square metres, which is r squared."
        }
      ]
    },
    {
      title: "Make Sense",
      steps: [
        {
          target: "#concepts-lang", cue: "Exact language",
          say: "Lock in the exact WAEC language. Chord A B subtends angle A C B at C when straight segments from both endpoints A and B meet at C. Points all lying on one circumference are concyclic."
        },
        {
          target: "#chord-theorem-a", cue: "Chord Theorem A", sparkle: true,
          say: "Chord Theorem A: a straight line drawn from the centre of a circle perpendicular to a chord bisects the chord. In WAEC exams, write the reason in brackets: perpendicular from centre bisects chord."
        },
        {
          target: "#eq-chord", cue: "Pythagoras link",
          say: "The perpendicular turns every chord problem into two right-angled triangles with radius r as hypotenuse: r squared equals d squared plus half c squared."
        },
        {
          target: "#pos-explorer", action: "pin:2", cue: "Your turn", wait: "pin",
          say: "Your turn. Tap the distance pins on the ten-metre stage and watch how the chord grows as d gets smaller, reaching twenty metres at the diameter."
        }
      ]
    },
    {
      title: "Proof Zoom",
      steps: [
        {
          target: "#zoom-stage", action: "zoom:sub:rhs", cue: "RHS proof",
          say: "Zoom into the formal four-step proof. Step 1 marks the right angles at M. Step 2 marks equal radii O A and O B as hypotenuses."
        },
        {
          target: { scene: "zoom", part: "perp-OM" }, action: "zoom:step:4", cue: "Congruent triangles",
          say: "With shared side O M, triangle O A M is congruent to triangle O B M by R H S — right angle, hypotenuse, and side — locking A M equal to M B."
        },
        {
          target: "#zoom-stage", action: "zoom:sub:buried-peg", cue: "Recovering peg O",
          say: "Switch to the Buried Peg tab and step through: the perpendicular bisectors of two non-parallel chords intersect cleanly at centre O."
        }
      ]
    },
    {
      title: "Worked Examples & Bridge",
      steps: [
        {
          target: ["#ex1", "#ex2"], action: "zoom:reset", cue: "Examples 1 & 2",
          say: "Work through Examples 1 and 2 carefully: always halve the chord first, and double the half-chord at the end when asked for the full chord length."
        },
        {
          target: ["#ex3", "#ex4"], cue: "Examples 3 & 4",
          say: "In Example 3, notice the classic WAEC check: add the two distances when parallel chords sit on opposite sides of O, and subtract when they sit on the same side."
        },
        {
          target: "#bridge-steps", cue: "Solve the mystery", wait: "bridge",
          say: "Now back to Oke-Ado. Complete the three steps to pinpoint Uncle Musa's buried peg O and prove Bola's four-metre guess wrong."
        }
      ]
    },
    {
      title: "Quiz & Reflection",
      steps: [
        {
          target: "#quiz-list", cue: "12-question quiz", wait: "quiz",
          say: "Test yourself with twelve WAEC, NECO, and JAMB questions. Every question gives instant feedback and a full worked explanation."
        },
        {
          target: "#reflect", cue: "Reflect & assign",
          say: "Finish by rating your confidence from one to four, completing the exit ticket and blank-page recall, and trying the tin-lid home investigation and thirty-mark paper. Well done today!"
        }
      ]
    }
  ]
};
