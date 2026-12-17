/* Lesson 07 · StudyNarrator choreography (Nigerian English, en-NG).
   All symbols and units are spelled out for crisp TTS pronunciation. */
window.NARRATION = {
  rate: 0.96,
  pitch: 1.01,

  waits: {
    note: {
      event: "kit:note", timeout: 120000,
      prompt: "Type your habit for crowded exam diagrams (or tap a seed) and pin it to the Wonder Wall",
      react: function () { return "Pinned nicely! Now let us drill your eyes with the Mark, Match, Move sort game."; }
    },
    sort: {
      event: "l7:sort", timeout: 180000,
      prompt: "Sort all ten clues into Visual Shape Trigger, Auxiliary Line Move, or Examiner Reason, then tap Check",
      react: function (d) {
        if (!d || d.total == null) return "Good effort. Let us move straight to the interactive theorem solver.";
        if (d.correct === d.total) return "Brilliant! Ten out of ten. Your diagnostic eyes are exam ready.";
        return "You got " + d.correct + " out of " + d.total + ". Read the tactical notes below, then open the theorem solver.";
      }
    },
    bench: {
      event: "l7:bench-done", timeout: 360000,
      prompt: "Your turn! Complete the Oke-Ado Final Audit plus at least two other presets on the Theorem Solver",
      react: function () { return "Audit steps unlocked! Notice how pairing each degree value with its exact WAEC reason builds a watertight proof."; }
    },
    pin: {
      event: "l7:pin", timeout: 120000,
      prompt: "Your turn! Tap the What's Missing cards to see which auxiliary line unlocks each diagram",
      react: function () { return "Keep those five triggers in mind: whenever centre O sits empty, join radii to O first."; }
    },
    bridge: {
      event: "l7:bridge", timeout: 180000,
      prompt: "Your turn! Verify all three steps of the City Inspector's Final Audit",
      react: function (d) {
        return d && d.correct
          ? "City Inspector Audit Passed! Every single angle on the Oke-Ado blueprint is verified with a valid WAEC reason."
          : "Audit complete. Check the highlighted reasons so you never lose a method mark in Paper two.";
      }
    },
    quiz: {
      event: "kit:quiz-done", timeout: 600000,
      prompt: "Answer the twelve synoptic exam questions, or press Next to skip",
      react: function (d) {
        if (!d) return "Quiz complete!";
        if (d.score >= d.total - 2) return "Outstanding! You scored " + d.score + " out of " + d.total + ". You are ready for WAEC, NECO, and JAMB circle theorems.";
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
      else if (p[0] === "preset") b.setPreset(p[1]);
      else if (p[0] === "mark") b.markAll();
      else if (p[0] === "aux") b.toggleAux(p[1] !== "off");
      else if (p[0] === "target") b.selectTarget(p[1]);
      else if (p[0] === "solve") b.solveCurrent();
    },
    zoom: function (arg) {
      var z = window.StudyScenes && StudyScenes.zoom; if (!z) return;
      var p = String(arg).split(":");
      if (p[0] === "sub") z.setSubMode(p[1]);
      else if (p[0] === "aux") z.toggleAux(p[1] !== "off");
      else if (p[0] === "reset") z.reset();
    },
    pin: function (arg) { if (window.L07 && L07.showPin) L07.showPin(+arg, true); },
    bridge: function (arg) { if (window.L07 && L07.bridge && arg === "solve") L07.bridge.solve(); }
  },

  script: [
    {
      title: "Welcome",
      steps: [
        { target: ".l-hero .display", cue: "Lesson 7", sparkle: true,
          say: "Welcome to Lesson seven, the grand finale of Circle Theorems: the Which-Theorem-Applies Solver and Multi-Step Exam Clinic." },
        { target: ".l-hero .question", cue: "Our question",
          say: "When five lines crowd a single WAEC diagram, how do we spot which theorem unlocks the first angle, and pass the City Inspector's final stage audit?" }
      ]
    },
    {
      title: "Do Now",
      steps: [
        { target: "#donow-list", cue: "Your turn", wait: "donow",
          say: "Warm up with four synoptic cards covering all six previous lessons: marking radii and right angles, exact WAEC reasons, the intersecting-circles cyclic trap, and chord-secant products." }
      ]
    },
    {
      title: "The Story",
      steps: [
        { target: { scene: "story", part: "olatunji" }, action: "story:0", cue: "Final Audit",
          say: "At the Oke-Ado circular stage, Engineer Olatunji spreads the composite blueprint. The City Structural Inspector arrives at noon and needs five locked angles verified with written geometric reasons." },
        { target: { scene: "story", part: "bola" }, action: "story:1", cue: "Too many lines",
          say: "Bola drops his pencil. Triangles inside circles, a tangent at the corner, and a diameter across the middle! How do you even know which theorem to try first?" },
        { target: { scene: "story", part: "kemi" }, action: "story:2", cue: "Mark, Match, Move",
          say: "Kemi holds up her three-colour highlighters. Use Mark, Match, Move! Mark equal radii and right angles first, match one shape around the unknown angle, and move one justified line at a time." },
        { target: { scene: "story", part: "musa" }, action: "story:3", cue: "Missing lines",
          say: "Uncle Musa points to the twin-circle fountain annex sheet where there are not enough lines drawn yet." },
        { target: { scene: "story", part: "olatunji" }, action: "story:4", cue: "To the solver",
          say: "In the drafting studio, Engineer Olatunji replies: if centre O sits empty, join radii to O! Let us train your eyes on the two-D theorem solver." }
      ]
    },
    {
      title: "Wonder Wall",
      steps: [
        { target: "#wall-wonder", cue: "Pin your habit", wait: "note",
          say: "Pin your idea on the Wonder Wall. What single habit stops you from freezing when a WAEC diagram mixes four theorems together?" }
      ]
    },
    {
      title: "Sort Game",
      steps: [
        { target: "#ct-sort", cue: "Diagnostic drill",
          say: "Before we open the solver, sort these ten clues into visual shape triggers, auxiliary line moves, and examiner reasons." },
        { target: "#ct-sort", cue: "Your turn", wait: "sort",
          say: "Your turn. Drag or tap each card into the right bin, then tap Check." }
      ]
    },
    {
      title: "Theorem Solver",
      steps: [
        { target: "#method-cards", action: "bench:reset", cue: "Mark, Match, Move",
          say: "Follow the four solver steps: pick a composite preset, mark equal radii and ninety-degree corners, tap an unknown angle to isolate its shape, then enter the degree value and exact WAEC reason." },
        { target: { scene: "bench", part: "mark-btn" }, action: "bench:mark", cue: "Step 1: Mark",
          say: "Watch Step one on the Oke-Ado Final Audit. Clicking Mark ticks equal radii O-A, O-B, and O-C, and adds the ninety-degree semicircle and tangent corners immediately." },
        { target: { scene: "bench", part: "shape-overlay" }, action: "bench:target:AOB", cue: "Step 2: Match",
          say: "Tap angle A-O-B. The solver dims the clutter and highlights isosceles triangle O-A-B in gold. Since angle O-A-B is thirty degrees, angle A-O-B is one hundred and eighty minus sixty, which is one hundred and twenty degrees." },
        { target: { scene: "bench", part: "reason-picker" }, action: "bench:solve", cue: "Step 3: Move",
          say: "Pair one hundred and twenty degrees with its WAEC reason, and the solver logs it into your audit table and advances to angle A-C-B automatically." },
        { target: "#bench-stage", cue: "Your turn", wait: "bench",
          say: "Your turn! Finish the Oke-Ado Final Audit, then complete at least two other WAEC presets — like Reflex plus Tangent or Intersecting Circles." },
        { target: "#expected", action: "open:#expected", cue: "Check all 5 angles",
          say: "Compare your logged steps with the expected Oke-Ado sign-off sheet, and try the five analysis questions." }
      ]
    },
    {
      title: "Make Sense",
      steps: [
        { target: "#concepts", cue: "Master Checklist",
          say: "Let us lock in the Mark, Match, Move checklist. Spend ten seconds marking radii, diameters, equal tangents, ninety-degree corners, and parallel arrows before calculating a single number." },
        { target: "#props-table", cue: "WAEC wording",
          say: "Study this master comparison table: every visual shape cue mapped directly to its exact WAEC bracketed reason and the classic trap to avoid." },
        { target: "#pos-explorer", action: "pin:1", cue: "Your turn", wait: "pin",
          say: "Your turn. Tap each What's Missing card to see the exact dashed auxiliary line that unlocks stalled proof riders." }
      ]
    },
    {
      title: "Auxiliary Clinic",
      steps: [
        { target: "#zoom-stage", action: "zoom:sub:intersecting", cue: "Intersecting circles",
          say: "Look at the Auxiliary-Line Clinic. Here centre O of Circle two lies on Circle one, with no lines drawn to O yet." },
        { target: "#zoom-stage", action: "zoom:aux:on", cue: "Join OM and ON", sparkle: true,
          say: "Toggle Auxiliary Lines! Dashed radii O-M and O-N immediately reveal cyclic quadrilateral M-P-N-O in green, while warning in red that M-Q-N-O is not cyclic because O is the centre of Circle two." },
        { target: "#zoom-stage", action: "zoom:sub:diameter-tangent", cue: "Diameter from tangent",
          say: "Try the Diameter from Tangent and Common Chord tabs too — each dashed line turns a hard proof into two simple ninety-degree or cyclic steps." }
      ]
    },
    {
      title: "Worked Examples",
      steps: [
        { target: "#ex1", cue: "Composite riders",
          say: "Study all four multi-theorem worked examples: centre plus cyclic bow-tie, reflex angle plus tangent, twin tangents with alternate segment, and the classic intersecting-circles proof rider." }
      ]
    },
    {
      title: "Solving the Mystery",
      steps: [
        { target: "#bridge", cue: "Final Sign-Off", wait: "bridge",
          say: "Back to Oke-Ado for the City Inspector's final audit. Answer the three verification steps to lock in all five stage angles." },
        { target: "#big-idea", cue: "The big idea", sparkle: true,
          say: "Never guess on a crowded circle diagram. Mark equal lengths and ninety-degree corners, match the theorem shape, and move one reasoned line at a time." }
      ]
    },
    {
      title: "Quiz & Reflection",
      steps: [
        { target: "#quiz", cue: "Synoptic quiz", wait: "quiz",
          say: "Test yourself on all twelve synoptic WAEC, NECO, and JAMB questions, plus two spaced-retrieval questions from Lesson six." },
        { target: "#reflect", cue: "Reflect & assign",
          say: "Rate your confidence on each goal, complete the exit ticket and blank-page recall, and tackle the thirty-mark synoptic written paper at home. Well done on completing the entire Circle Theorems unit!" }
      ]
    }
  ]
};
