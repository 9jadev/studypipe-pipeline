/* Lesson 06 · StudyNarrator choreography (en-NG voice priority).
   Symbols and equations are spelled out clearly for natural Nigerian English classroom TTS. */
window.NARRATION = {
  rate: 0.96,
  pitch: 1.01,

  waits: {
    note: {
      event: "kit:note",
      timeout: 120000,
      prompt: "Type your prediction or tap a seed note, then pin it to the Wonder Wall",
      react: function () {
        return "Great thinking! Your prediction is pinned. Now let us sort which length rule fits each circle diagram.";
      }
    },
    sort: {
      event: "l6:sort",
      timeout: 180000,
      prompt: "Sort all ten cards into Internal Chords, External Secants, or Arc and Chord Mensuration, then tap Check",
      react: function (d) {
        if (!d || d.total == null) return "You can revisit the sorting anytime.";
        if (d.correct === d.total) return "Brilliant! All " + d.total + " cards sorted cleanly. You know your length rules.";
        return "You got " + d.correct + " out of " + d.total + ". Check the reasons below, then let us test the area boxes on the lab bench.";
      }
    },
    bench: {
      event: "l6:bench-done",
      timeout: 300000,
      prompt: "Your turn! Record at least one Internal Chords case and one External Tangent-Secant case on the 2D bench",
      react: function () {
        return "Well done! You verified both the internal equal-area rectangles and the external whole-secant product.";
      }
    },
    pin: {
      event: "l6:pin",
      timeout: 120000,
      prompt: "Your turn! Tap the JAMB ratio cards to compare internal splits, whole secants, and arc-chord setups",
      react: function () {
        return "Notice how every JAMB length question comes back to either equal chord products or outer times whole secant.";
      }
    },
    bridge: {
      event: "l6:bridge",
      timeout: 180000,
      prompt: "Your turn! Answer the three blueprint checks to settle Bola's two errors for Uncle Musa",
      react: function (d) {
        return d && d.correct
          ? "Blueprint verified! Eight metres for X D and six metres for P T, with zero concrete broken."
          : "Good try! Remember: inside the circle, pieces multiply; outside the circle, always multiply outer by the whole secant.";
      }
    },
    quiz: {
      event: "kit:quiz-done",
      timeout: 600000,
      prompt: "Complete the WAEC, NECO and JAMB quiz, or press Next to continue",
      react: function (d) {
        if (!d) return "Quiz complete!";
        if (d.score >= d.total - 2) return "Superb work! " + d.score + " out of " + d.total + ". You are UTME-ready on circle lengths.";
        return "You scored " + d.score + " out of " + d.total + ". Read the explanations on any missed item so the whole-secant trap never catches you.";
      }
    }
  },

  actions: {
    story: function (arg) {
      if (window.StudyScenes && StudyScenes.story) StudyScenes.story.beat(+arg);
    },
    open: function (arg) {
      var el = document.querySelector(arg);
      if (el && el.tagName === "DETAILS") el.open = true;
    },
    bench: function (arg) {
      var b = window.StudyScenes && StudyScenes.bench;
      if (!b) return;
      var p = String(arg).split(":");
      if (p[0] === "reset") b.reset();
      else if (p[0] === "preset") b.setPreset(p[1]);
      else if (p[0] === "mode") b.setSubMode(p[1]);
      else if (p[0] === "trap") b.toggleTrap(p[1] !== "off");
      else if (p[0] === "record") b.record();
      else if (p[0] === "hl") b.highlight(p[1] || null);
    },
    zoom: function (arg) {
      var z = window.StudyScenes && StudyScenes.zoom;
      if (!z) return;
      var p = String(arg).split(":");
      if (p[0] === "mode") z.setSubMode(p[1], true);
      else if (p[0] === "step") z.setStep(+p[1], true);
      else if (p[0] === "theta") z.setTheta(+p[1], true);
      else if (p[0] === "reset") z.reset();
    },
    pin: function (arg) {
      if (window.L06 && L06.showPin) L06.showPin(+arg, true);
    }
  },

  script: [
    {
      title: "Welcome & Do Now",
      steps: [
        {
          target: ".l-hero .display", cue: "Lesson 6", sparkle: true,
          say: "Welcome to Lesson 6 of Circle Theorems: Intersecting Chords, Tangent-Secant, and Arc-Chord Links. This is a favourite JAMB and UTME speed topic."
        },
        {
          target: ".l-hero .question", cue: "Guiding question",
          say: "Our guiding question: how can Uncle Musa calculate the exact lengths of buried floor trenches and an external tangent pipe without breaking open the concrete slab?"
        },
        {
          target: "#donow-list", cue: "Warm-up",
          say: "Start with four quick Do Now cards on similar triangles, same-segment angles, alternate segment, and chord Pythagoras. Answer each in your head before revealing."
        }
      ]
    },
    {
      title: "The Story",
      steps: [
        {
          target: { scene: "story", part: "musa" }, action: "story:0", cue: "Buried conduits",
          say: "Back at the Oke-Ado circular stage, Uncle Musa points to two straight floor conduits A B and C D crossing at junction X. A X is six metres, X B is four metres, and C X is three metres, while a manhole hides end D."
        },
        {
          target: { scene: "story", part: "musa" }, action: "story:1", cue: "External power box P",
          say: "Outside the rim at power box P, a secant duct enters at E four metres away and runs five metres inside to F. Uncle Musa needs the exact length of a straight tangent pipe P T."
        },
        {
          target: { scene: "story", part: "bola" }, action: "story:2", cue: "Bola's guesses",
          say: "Bola quickly adds six plus four equals ten to guess X D is seven metres, and multiplies four times five equals twenty for P T squared."
        },
        {
          target: { scene: "story", part: "kemi" }, action: "story:3", cue: "Two classic traps",
          say: "Kemi shakes her head. Two classic traps in ten seconds! Inside a circle, chord pieces multiply, they do not add. And outside, P T squared uses the whole secant P F, which is four plus five equals nine metres."
        },
        {
          target: { scene: "story", part: "olatunji" }, action: "story:4", cue: "To the studio",
          say: "In the drafting studio, Engineer Olatunji opens the 2D Area-Product Lab so we can watch two shaded rectangles lock to the exact same area."
        }
      ]
    },
    {
      title: "Wonder Wall",
      steps: [
        {
          target: "#wall-wonder", cue: "Pin your idea", wait: "note",
          say: "Pin your prediction on the Wonder Wall. Why do crossing chord pieces multiply instead of adding, and why must an external tangent use the whole secant P F?"
        }
      ]
    },
    {
      title: "Sort Game",
      steps: [
        {
          target: "#ct-sort", cue: "Which rule fits?", wait: "sort",
          say: "Before we measure, sort these ten diagram clues into Internal Chords, External Tangent-Secant or Secant-Secant, and Arc-Chord Mensuration. Drag or tap each card, then tap Check."
        }
      ]
    },
    {
      title: "Virtual Lab Bench",
      steps: [
        {
          target: "#method-cards", action: "bench:reset", cue: "Four lab steps",
          say: "Here is our 2D Paper-dot-J-S Area-Product Lab. Follow the four method cards to verify both internal conduits and external secants."
        },
        {
          target: { scene: "bench", part: "area-box-1" }, action: "bench:preset:oke-ado", cue: "Equal areas",
          say: "In Internal Chords mode, look at the two shaded rectangles on the right. Six times four equals twenty-four square metres, and three times eight also equals twenty-four square metres."
        },
        {
          target: { scene: "bench", part: "whole-secant-PF" }, action: "bench:preset:tangent-secant", cue: "Whole secant PF",
          say: "Now switch to External Tangent-Secant mode. With P E equal to four metres and E F equal to five metres, the whole secant P F is nine metres, so P E times P F equals thirty-six, matching P T squared where P T is six metres."
        },
        {
          target: { scene: "bench", part: "area-box-2" }, action: "bench:trap:on", cue: "Trap exposed",
          say: "Watch the red trap box appear! Multiplying outer four by inner five gives only twenty, noticeably smaller than thirty-six. Never fall for P E times E F."
        },
        {
          target: "#bench-stage", cue: "Your turn", wait: "bench",
          say: "Your turn! Drag junction X or external point P, try the presets, and tap Record Case in both Internal and External modes."
        },
        {
          target: "#expected", action: "open:#expected", cue: "Check results",
          say: "Compare your recorded rows with the expected table and attempt the five analysis questions before unlocking the model answers."
        }
      ]
    },
    {
      title: "Make Sense",
      steps: [
        {
          target: "#thm-4a", cue: "Theorem 4A",
          say: "Let us make sense of the proofs. Theorem 4A states that when two chords A B and C D intersect inside a circle at X, A X times X B equals C X times X D."
        },
        {
          target: "#thm-4b", cue: "Theorem 4B",
          say: "Theorem 4B states that from an external point P, tangent P T squared equals outer P E times whole secant P F, where P F equals P E plus E F. For two secants, P E times P F equals P G times P H."
        },
        {
          target: "#eq-strip", cue: "Four key laws", sparkle: true,
          say: "Keep these four equations sharp for JAMB: internal chord products, tangent-secant with whole P F, secant-secant, and the mensuration chord formula c equals two r sine theta over two."
        },
        {
          target: "#pos-explorer", action: "pin:2", cue: "Ratio explorer", wait: "pin",
          say: "Your turn! Tap the five JAMB ratio setups to inspect the matching similar-triangle ratios and solved lengths."
        }
      ]
    },
    {
      title: "2D Proof Zoom",
      steps: [
        {
          target: "#zoom-stage", action: "zoom:mode:internal", cue: "Similar triangles",
          say: "Zoom into the proof stage. Joining A C and B D creates two triangles with equal same-segment angles at A and D and equal vertically opposite angles at X."
        },
        {
          target: "#zoom-stage", action: "zoom:step:3", cue: "Cross-multiply",
          say: "Because triangle A X C is similar to triangle D X B by A A A, A X over D X equals C X over B X. Cross-multiplying turns that ratio into A X times X B equals C X times X D."
        },
        {
          target: "#zoom-stage", action: "zoom:mode:tangent-secant", cue: "Tangent-secant proof",
          say: "Switch to Tangent-Secant proof. Angle P is common, and by the alternate segment theorem, angle P T E equals angle P F T. So triangle P T E is similar to the whole triangle P F T, which is why the whole secant P F appears."
        },
        {
          target: "#zoom-stage", action: "zoom:mode:arc-chord", cue: "Arc vs chord",
          say: "Finally, in Arc-Chord mode, dropping the perpendicular from O splits the central angle into theta over two, giving straight chord length two r sine theta over two."
        }
      ]
    },
    {
      title: "Worked Examples",
      steps: [
        {
          target: "#ex1", cue: "Example 1",
          say: "Work through all four examples step by step. Example 1 solves Uncle Musa's buried conduits: six times four divided by three gives eight metres, so total conduit C D is eleven metres."
        },
        {
          target: "#ex2", cue: "Quadratic split",
          say: "Example 2 is a classic JAMB quadratic split: when total chord length is thirteen centimetres, set the parts to x and thirteen minus x, factorise x squared minus thirteen x plus thirty-six equals zero, and pick the shorter root four centimetres."
        },
        {
          target: "#ex3", cue: "Whole secant",
          say: "Example 3 chains tangent-secant and secant-secant from P: always add outer plus inner first, and subtract the outer part at the end when asked for the inner chord."
        },
        {
          target: "#ex4", cue: "Arc & chord",
          say: "Example 4 links mensuration: for radius twenty-one centimetres and sixty degrees, the curved arc is twenty-two centimetres while the straight chord is twenty-one centimetres."
        }
      ]
    },
    {
      title: "Solving the Mystery",
      steps: [
        {
          target: "#bridge-card", cue: "Your turn", wait: "bridge",
          say: "Back to Oke-Ado! Answer the three quick blueprint checks to settle Bola's addition and outer-times-inner mistakes once and for all."
        },
        {
          target: "#big-idea", cue: "The big idea", sparkle: true,
          say: "Remember the big idea: for crossing chords, multiply the two pieces from the junction; for external tangents and secants, always multiply the outer part by the whole distance to the far rim."
        }
      ]
    },
    {
      title: "Quiz & Reflection",
      steps: [
        {
          target: "#quiz-list", cue: "UTME & WAEC Quiz", wait: "quiz",
          say: "Now test your speed on the fourteen quiz questions, including two review questions from Lesson 5. Watch out for whole-secant traps and quadratic roots."
        },
        {
          target: "#reflect", cue: "Reflect & Exit Ticket",
          say: "Rate your confidence from one to four, complete the two-mark exit ticket, and try the bowl-rim home investigation and thirty-mark paper below. When you are ready, move on to Lesson 7, our final Mark-Match-Move Exam Clinic!"
        }
      ]
    }
  ]
};
