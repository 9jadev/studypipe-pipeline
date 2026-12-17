/* Lesson 03 · StudyNarrator choreography (en-NG priority).
   Symbols and angles are spelled out naturally for Nigerian English TTS clarity. */
window.NARRATION = {
  rate: 0.96,
  pitch: 1.01,

  waits: {
    donow: {
      event: "kit:donow",
      timeout: 180000,
      prompt: "Reveal each Do Now card and mark how well you remembered it",
      react: function (d) {
        if (!d) return "Good warm-up! Let us step onto the Oke-Ado stage.";
        if (d.got === d.total) return "Sharp memory! You got all four right. Let us head to the stage.";
        return "Well done for checking honestly. Keep those rules handy as we inspect the canopy.";
      }
    },
    note: {
      event: "kit:note",
      timeout: 120000,
      prompt: "Type your idea (or tap a seed note) and pin it to the Wonder Wall",
      react: function () { return "Pinned! Now let us sort real cyclic rules from exam traps."; }
    },
    sort: {
      event: "l3:sort",
      timeout: 180000,
      prompt: "Sort all ten cards into the three bins, then tap Check",
      react: function (d) {
        if (!d || d.total == null) return "You can revisit the sort anytime.";
        if (d.correct === d.total) return "Brilliant! All ten cards in the right bin.";
        return "You scored " + d.correct + " out of " + d.total + ". Check the feedback rows below, then onto our geometry bench.";
      }
    },
    bench: {
      event: "l3:bench-done",
      timeout: 300000,
      prompt: "Your turn! Test a cyclic quad, toggle Extend Q R to T, and spring the Non-Cyclic Trap P X O Y",
      react: function () { return "Well done! You saw opposite corners lock to one hundred and eighty degrees on the rim, and break immediately when a vertex sits at centre O."; }
    },
    pin: {
      event: "l3:pin",
      timeout: 120000,
      prompt: "Your turn! Tap the four radial pins to see how moving vertex V4 changes the opposite sum",
      react: function () { return "Notice the sharp rule: inside the circle exceeds one hundred and eighty degrees, outside falls below it, and only on the rim hits one hundred and eighty."; }
    },
    bridge: {
      event: "l3:bridge",
      timeout: 180000,
      prompt: "Your turn! Answer the three Oke-Ado canopy audit steps",
      react: function (d) {
        return d && d.correct
          ? "Blueprint verified! Canopy P Q R S is cyclic, while Bola's centre-peg frame P X O Y is governed by Theorem 1."
          : "Good try! Remember to check that all four corners sit on the circumference before using one hundred and eighty degrees.";
      }
    },
    quiz: {
      event: "kit:quiz-done",
      timeout: 600000,
      prompt: "Complete the quiz questions, or press Next to continue",
      react: function (d) {
        if (!d) return "Quiz finished!";
        if (d.score >= d.total - 2) return "Superb work! You scored " + d.score + " out of " + d.total + ".";
        return "You scored " + d.score + " out of " + d.total + ". Read the worked explanations for any question you missed.";
      }
    }
  },

  actions: {
    story: function (arg) { if (window.StudyScenes && StudyScenes.story) StudyScenes.story.beat(+arg); },
    open: function (arg) { var el = document.querySelector(arg); if (el && el.tagName === "DETAILS") el.open = true; },
    bench: function (arg) {
      var b = window.StudyScenes && StudyScenes.bench; if (!b) return;
      var p = String(arg).split(":");
      if (p[0] === "preset") b.setPreset(p[1]);
      else if (p[0] === "extend") b.toggleExtend(p[1] === "1");
      else if (p[0] === "diag") b.toggleDiagonals(p[1] === "1");
      else if (p[0] === "record") b.record();
      else if (p[0] === "reset") b.reset();
      else if (p[0] === "hl") b.highlight(p[1] || null);
    },
    zoom: function (arg) {
      var z = window.StudyScenes && StudyScenes.zoom; if (!z) return;
      var p = String(arg).split(":");
      if (p[0] === "mode") z.setMode(p[1]);
      else if (p[0] === "step") z.setStep(+p[1]);
      else if (p[0] === "ratio") z.setRatio(parseFloat(p[1]));
      else if (p[0] === "hl") z.highlight(p[1] || null);
    },
    pin: function (arg) { if (window.L03 && L03.showPin) L03.showPin(+arg, true); },
    bridge: function (arg) { if (window.L03 && L03.bridge && arg === "solve") L03.bridge.solve(); }
  },

  script: [
    {
      title: "Welcome",
      steps: [
        { target: ".l-hero .display", cue: "Lesson 3", sparkle: true,
          say: "Welcome to Lesson 3 of Circle Theorems: Cyclic Quadrilaterals and Concyclic Points." },
        { target: ".l-hero .question", cue: "Guiding question",
          say: "Here is today's puzzle on the Oke-Ado circular stage. Why do opposite canopy corners always add up to one hundred and eighty degrees, while Bola's centre-peg frame P X O Y breaks the rule?" }
      ]
    },
    {
      title: "Do Now",
      steps: [
        { target: "#donow-list", cue: "Warm-up", wait: "donow",
          say: "Begin with four quick warm-up cards on Theorem 1, angles around a point, angle in a semicircle, and concyclic points. Answer in your head before you reveal each card." }
      ]
    },
    {
      title: "The Story",
      steps: [
        { target: { scene: "story", part: "musa" }, action: "story:0", cue: "Uncle Musa",
          say: "At the Oke-Ado stage courtyard, Uncle Musa points to four canopy anchor bolts P, Q, R and S on the circular rim. Corner plate P is seventy-six degrees. He needs opposite corner R and the exterior brace angle where side Q R extends to post T." },
        { target: { scene: "story", part: "kemi" }, action: "story:1", cue: "Kemi checks",
          say: "Kemi marks one hundred and four degrees at R and seventy-six degrees outside at angle S R T. Because all four anchors sit on the rim, opposite corners total one hundred and eighty degrees." },
        { target: { scene: "story", part: "bola" }, action: "story:2", cue: "Bola's sketch",
          say: "Bola holds up his own inner frame P X O Y linking three rim points straight to centre peg O. He thinks sixty-two degrees at P forces one hundred and eighteen degrees at O." },
        { target: { scene: "story", part: "olatunji" }, action: "story:3", cue: "Engr. Olatunji",
          say: "Engineer Olatunji stops him right away. Because O is the centre, Theorem 1 forces angle X O Y to be two times sixty-two, which is one hundred and twenty-four degrees, not one hundred and eighteen!" },
        { target: { scene: "story", part: "kemi" }, action: "story:4", cue: "In the studio",
          say: "Back in the studio, Kemi sums them: sixty-two plus one hundred and twenty-four equals one hundred and eighty-six degrees, not one hundred and eighty. Every single vertex must sit on the circle." }
      ]
    },
    {
      title: "Wonder Wall",
      steps: [
        { target: "#wall-wonder", cue: "Your prediction", wait: "note",
          say: "Pin your prediction to the Wonder Wall. Why does pulling just one corner inward to centre O break the one hundred and eighty degree lock?" }
      ]
    },
    {
      title: "Sort Game",
      steps: [
        { target: "#cyclic-sort", cue: "Cyclic or trap?", wait: "sort",
          say: "Sort these ten geometry claims into True Cyclic Property, Non-Cyclic Trap, or Valid Concyclic Test, then tap Check." }
      ]
    },
    {
      title: "Cyclic Quad Lab",
      steps: [
        { target: { scene: "bench", part: "quad-PQRS" }, action: "bench:preset:oke-ado", cue: "All four on rim",
          say: "Look at the Oke-Ado canopy on our two-D geometry bench. All four corners P, Q, R and S sit on the rim, and seventy-six plus one hundred and four equals one hundred and eighty degrees." },
        { target: { scene: "bench", part: "ext-angle-SRT" }, action: "bench:extend:1", cue: "Exterior angle",
          say: "Now we extend side Q R straight to T. Watch exterior angle S R T: it equals seventy-six degrees, matching opposite interior angle P." },
        { target: { scene: "bench", part: "trap-PXOY" }, action: "bench:preset:trap-pxoy", cue: "Centre-peg trap",
          say: "Watch what happens when we spring Bola's Trap Mode P X O Y. Vertex O sits at the centre, so sixty-two plus one hundred and twenty-four flashes red at one hundred and eighty-six degrees!" },
        { target: "#bench-stage", action: "bench:preset:oke-ado", cue: "Your turn", wait: "bench",
          say: "Now it is your turn. Drag the rim pins, test the exterior ray, try the diameter side, and record your readings in the table." }
      ]
    },
    {
      title: "Make Sense",
      steps: [
        { target: "#theorem2-box", cue: "Theorem 2", sparkle: true,
          say: "Here is Theorem 2: the opposite angles of a cyclic quadrilateral are supplementary, meaning they add up to one hundred and eighty degrees. In WAEC, always write opposite angles of a cyclic quadrilateral in brackets." },
        { target: "#pos-explorer", cue: "Radial test", wait: "pin",
          say: "Test the radial concyclic explorer. Tap each distance from zero to fourteen metres and watch the opposite sum cross one hundred and eighty degrees only when vertex V4 sits on the ten-metre rim." }
      ]
    },
    {
      title: "Proof & Concyclic Zoom",
      steps: [
        { target: { scene: "zoom", part: "quad-PQRS" }, action: "zoom:step:1", cue: "Step 1 · Radii",
          say: "In the proof zoom, we join radii O Q and O S. By Theorem 1, the two central angles at O are two times angle P and two times angle R." },
        { target: { scene: "zoom", part: "quad-PQRS" }, action: "zoom:step:2", cue: "Step 2 · Full turn",
          say: "Together those two central angles make a full three hundred and sixty degree turn around O. Dividing by two proves angle P plus angle R equals one hundred and eighty degrees." },
        { target: { scene: "zoom", part: "quad-PQRS" }, action: "zoom:step:3", cue: "Step 3 · Exterior",
          say: "Finally, on straight line Q R T, exterior angle S R T and interior angle R also sum to one hundred and eighty degrees, so exterior angle S R T equals interior opposite angle P." },
        { target: { scene: "zoom", part: "vertex-V4" }, action: "zoom:ratio:1.35", cue: "Concyclic slider",
          say: "Switch to Concyclic mode and drag V4 off the rim: the sum drops below one hundred and eighty outside the circle, and rises above one hundred and eighty inside it." }
      ]
    },
    {
      title: "Examples & Bridge",
      steps: [
        { target: "#examples", cue: "Worked examples",
          say: "Study the four worked examples carefully: canopy opposite angles, an algebraic cyclic equation, the diameter plus cyclic chain, and combining Theorem 1 with Theorem 2." },
        { target: "#bridge", cue: "Solve the mystery", wait: "bridge", sparkle: true,
          say: "Time to settle the Oke-Ado canopy audit. Answer all three steps to unlock the final blueprint verdict." }
      ]
    },
    {
      title: "Quiz & Reflection",
      steps: [
        { target: "#quiz", cue: "WAEC & JAMB Quiz", wait: "quiz",
          say: "Test yourself with the twelve WAEC, NECO, and JAMB questions, plus two spaced-retrieval questions from Lesson 2." },
        { target: "#reflect", cue: "Reflect & recall",
          say: "Finish by rating your confidence, trying the blank-page recall checklist, and locking in the two-mark exit ticket before tackling the home assignment. Well done!" }
      ]
    }
  ]
};
