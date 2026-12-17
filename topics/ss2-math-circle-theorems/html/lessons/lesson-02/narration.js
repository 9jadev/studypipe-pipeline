/* Lesson 02 · StudyNarrator choreography (en-NG voice priority).
   Symbols and angles are spelled out naturally for Nigerian English TTS. */
window.NARRATION = {
  rate: 0.96,
  pitch: 1.01,

  waits: {
    donow: {
      event: "kit:donow", timeout: 180000,
      prompt: "Answer the Do Now cards in your head, reveal them, and mark how you did",
      react: function (d) {
        if (!d) return "Good warm-up! Let us head to the Oke-Ado stage.";
        if (d.got === d.total) return "Sharp memory! Every single warm-up card nailed. Now let us hear Bola's claim.";
        return "Good effort on the warm-up. Follow any revisit link later if you need a quick refresher.";
      }
    },
    note: {
      event: "kit:note", timeout: 120000,
      prompt: "Pin your prediction to the Wonder Wall (or tap a seed note)",
      react: function () { return "Pinned! Now let us sort the theorem clues before we test them live."; }
    },
    sort: {
      event: "l2:sort", timeout: 180000,
      prompt: "Sort all ten clue cards into the three theorem bins, then tap Check my sorting",
      react: function (d) {
        if (!d || d.total == null) return "You can revisit the sort game anytime.";
        if (d.correct === d.total) return "Brilliant! All ten clues sorted cleanly into the right theorem bins.";
        return "You got " + d.correct + " out of " + d.total + ". Check the feedback notes, then let us open the live circle lab.";
      }
    },
    bench: {
      event: "l2:bench-done", timeout: 300000,
      prompt: "Your turn! Test four configurations on the 2D circle bench and tap Record View for each",
      react: function () { return "Well done! Notice how the ratio stays exactly two point zero zero in every single case — even when O falls outside or the arc flips to reflex."; }
    },
    pin: {
      event: "l2:pin", timeout: 120000,
      prompt: "Your turn! Tap the stage position pins to compare x, y, two x, and two y around the circle",
      react: function () { return "Look at that: x and y shift as C moves, yet their sum stays locked at fifty-four degrees all along the back arc."; }
    },
    bridge: {
      event: "l2:bridge", timeout: 180000,
      prompt: "Your turn! Answer the three Oke-Ado stage steps to settle Bola's claim",
      react: function (d) {
        return d && d.correct
          ? "Case settled! Fifty-four degrees across the whole back row, one hundred and twenty-six on the front apron, and ninety degrees on the diameter rig."
          : "Check the explanations carefully: minor-arc seats face the reflex central angle, and a diameter always locks ninety degrees.";
      }
    },
    quiz: {
      event: "kit:quiz-done", timeout: 600000,
      prompt: "Complete the WAEC, NECO and JAMB quiz, or press Next to continue",
      react: function (d) {
        if (!d) return "Quiz complete!";
        if (d.score >= d.total - 2) return "Outstanding! You scored " + d.score + " out of " + d.total + ".";
        return "You scored " + d.score + " out of " + d.total + ". Read the full explanation on any question you missed.";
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
      if (p[0] === "preset") b.setPreset(p[1]);
      else if (p[0] === "toggleD") b.toggleD(p[1] === "1");
      else if (p[0] === "record") b.record();
      else if (p[0] === "reset") b.reset();
      else if (p[0] === "hl") b.highlight(p[1] || null);
    },
    zoom: function (arg) {
      var z = window.StudyScenes && StudyScenes.zoom;
      if (!z) return;
      var p = String(arg).split(":");
      if (p[0] === "step") z.setStep(+p[1]);
      else if (p[0] === "case") z.setCase(p[1]);
      else if (p[0] === "reset") z.reset();
      else if (p[0] === "hl") z.highlight(p[1] || null);
    },
    pin: function (arg) { if (window.L02 && L02.showPin) L02.showPin(+arg, true); },
    bridge: function (arg) { if (window.L02 && L02.bridge && arg === "solve") L02.bridge.solve(); }
  },

  script: [
    {
      title: "Welcome & Do Now",
      steps: [
        {
          target: ".l-hero .display", cue: "Lesson 2", sparkle: true,
          say: "Welcome to Lesson 2 of Circle Theorems: Angle at the Centre, Angles in the Same Segment, and Angle in a Semicircle."
        },
        {
          target: ".l-hero .question", cue: "Guiding question",
          say: "Here is today's puzzle. Why does every back-row seat along the curved Oke-Ado wall see the exact same fifty-four degree stage width, and why does a diameter lock every view at ninety degrees?"
        },
        {
          target: "#donow-list", cue: "Warm up", wait: "donow",
          say: "First, warm up with four quick Do Now cards on equal radii, subtended angles, chord Pythagoras, and the exterior angle of a triangle."
        }
      ]
    },
    {
      title: "The Story",
      steps: [
        {
          target: { scene: "story", part: "musa" }, action: "story:0", cue: "108° speaker arc",
          say: "Back at Oke-Ado Youth Centre in Ibadan, Uncle Musa points to front speakers A and B, set so angle A O B equals one hundred and eight degrees at the centre peg."
        },
        {
          target: { scene: "story", part: "bola" }, action: "story:1", cue: "Bola's claim",
          say: "Bola waves towards the side of the curved back wall. A seat dead centre gets fifty-four degrees, he says, but anyone sitting off to the side gets squeezed down to thirty or thirty-five degrees!"
        },
        {
          target: { scene: "story", part: "kemi" }, action: "story:2", cue: "Kemi checks",
          say: "Kemi laughs and checks the back rim with her sighting frame. Moving along this back arc does not shrink the angle by a single degree, she insists."
        },
        {
          target: { scene: "story", part: "musa" }, action: "story:3", cue: "Apron & diameter",
          say: "Uncle Musa asks two more questions: what about a VIP bench on the front apron between A and B, and what about a spotlight camera facing diameter P Q?"
        },
        {
          target: { scene: "story", part: "olatunji" }, action: "story:4", cue: "Into the studio",
          say: "In the drafting studio, Engineer Olatunji opens the 2D circle prover. One central-angle law explains all three as soon as you draw a line through centre O and use equal radii."
        }
      ]
    },
    {
      title: "Wonder Wall",
      steps: [
        {
          target: "#wall-wonder", cue: "Pin your prediction", wait: "note",
          say: "Before we measure, pin your prediction on the Wonder Wall. Does angle A C B shrink as seat C slides sideways, and what happens if C hops onto the front apron?"
        }
      ]
    },
    {
      title: "Sort Game",
      steps: [
        {
          target: "#ct-sort", cue: "Sort the clues", wait: "sort",
          say: "Now sort each geometric clue into the rule that directly unlocks it: Angle at Centre equals twice the rim, Angles in the Same Segment, or Angle in a Semicircle equals ninety degrees."
        }
      ]
    },
    {
      title: "2D Angle-Ratio Lab",
      steps: [
        {
          target: { scene: "bench", part: "angle-AOB" }, action: "bench:preset:inside", cue: "Central 108°",
          say: "Welcome to the interactive 2D circle bench. Here angle A O B is one hundred and eight degrees at centre O, and angle A C B at the top of the major arc is exactly fifty-four degrees — a ratio of two to one."
        },
        {
          target: { scene: "bench", part: "angle-ACB" }, action: "bench:preset:outside", cue: "O outside",
          say: "Now slide C far to the right so centre O falls outside triangle A C B. Look at the readout: angle A C B is still fifty-four degrees! Bola's side-seat hunch is already in trouble."
        },
        {
          target: { scene: "bench", part: "reflex-arc" }, action: "bench:preset:reflex", cue: "Reflex 252°",
          say: "Hop C onto the front minor arc between A and B. Immediately the central arc flips to the reflex angle, two hundred and fifty-two degrees, and half of two hundred and fifty-two is one hundred and twenty-six degrees."
        },
        {
          target: { scene: "bench", part: "angle-ADB" }, action: "bench:preset:bowtie", cue: "Bow-tie D",
          say: "Switch on point D on the same major arc. Both angle A C B and angle A D B read fifty-four degrees because they stand on chord A B from the same side."
        },
        {
          target: "#bench-stage", action: "bench:preset:diameter", cue: "Your turn!", wait: "bench",
          say: "Finally, look at the diameter preset: central angle one hundred and eighty degrees locks the rim angle at ninety degrees. Now it is your turn — test four configurations and tap Record View for each."
        }
      ]
    },
    {
      title: "Make Sense",
      steps: [
        {
          target: "#theorem-1-box", cue: "Theorem 1", sparkle: true,
          say: "Here is Theorem 1 in full WAEC form: the angle an arc subtends at the centre of a circle is twice the angle it subtends at any point on the remaining part of the circumference."
        },
        {
          target: "#eq-theorem1", cue: "Three equations",
          say: "Remember all three equations together: angle A O B equals two times angle A C B, angles in the same segment are equal, and the angle in a semicircle is always ninety degrees."
        },
        {
          target: "#pos-explorer", cue: "Explore positions", wait: "pin",
          say: "Tap the stage position pins to see how angles x and y change around the rim while two x plus two y stays locked."
        }
      ]
    },
    {
      title: "Stepped Proof Zoom",
      steps: [
        {
          target: { scene: "zoom", part: "ray-COD" }, action: "zoom:step:1", cue: "Step 1: Ray COD",
          say: "Let us prove Theorem 1 step by step, just as WAEC requires. Step one: draw the construction ray from C straight through centre O to D."
        },
        {
          target: { scene: "zoom", part: "tri-OAC" }, action: "zoom:step:2", cue: "Step 2: Isosceles x",
          say: "Step two: O A equals O C because both are radii. That makes triangle O A C isosceles with base angles x and x, so the exterior angle A O D equals two x."
        },
        {
          target: { scene: "zoom", part: "tri-OBC" }, action: "zoom:step:3", cue: "Step 3: Isosceles y",
          say: "Step three: O B equals O C on the other side, giving base angles y and y and exterior angle B O D equal to two y."
        },
        {
          target: { scene: "zoom", part: "angle-AOB" }, action: "zoom:step:4", cue: "Step 4: 2(x + y)", sparkle: true,
          say: "Step four: add the two wedges at O. Two x plus two y equals two times x plus y, which is twice angle A C B. Try switching between Inside, Outside, Reflex, Same Segment, and Semicircle below the canvas."
        }
      ]
    },
    {
      title: "Worked Examples",
      steps: [
        {
          target: "#ex1", cue: "Major vs Minor arc",
          say: "In Example 1, notice the minor-arc trap: for point E on the minor arc, subtract one hundred and thirty-two from three hundred and sixty first to get reflex two hundred and twenty-eight, then halve to one hundred and fourteen degrees."
        },
        {
          target: "#ex2", cue: "Hidden isosceles radii",
          say: "Example 2 is a classic WAEC favourite: whenever centre O is marked, tick the equal radii O M equals O N first to unlock the central angle before halving."
        },
        {
          target: "#ex4", cue: "Semicircle 90°",
          say: "And in Example 4, spotting diameter A B immediately hands you two ninety-degree right angles on opposite sides of the circle."
        }
      ]
    },
    {
      title: "Solving the Mystery",
      steps: [
        {
          target: "#bridge-card", cue: "Settle Bola's claim", wait: "bridge",
          say: "Now let us return to Oke-Ado Youth Centre and settle Bola's claim once and for all. Work through the three steps below."
        },
        {
          target: "#big-idea", cue: "The Big Idea", sparkle: true,
          say: "One law rules all three: the central angle equals twice the rim angle on the same arc, and both same-segment equality and the ninety-degree semicircle follow immediately."
        }
      ]
    },
    {
      title: "Quiz & Reflection",
      steps: [
        {
          target: "#quiz-list", cue: "Exam quiz", wait: "quiz",
          say: "Test yourself on the WAEC, NECO and JAMB quiz, including two spaced-retrieval questions from Lesson 1. Take your time and read every explanation."
        },
        {
          target: "#reflect", cue: "Rate & recall",
          say: "Finish by rating your confidence, trying the two-mark exit ticket, and completing your blank-page recall before moving on to Lesson 3 on Cyclic Quadrilaterals."
        }
      ]
    }
  ]
};
