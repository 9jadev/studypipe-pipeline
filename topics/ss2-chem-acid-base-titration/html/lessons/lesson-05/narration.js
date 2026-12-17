/* Lesson 05 · StudyNarrator choreography: Purity, Mixtures & Back-reasoning (en-NG). 28 steps.
   Key spotlight parts: scaleBar, purityBar, volFlask, balance, burette. Includes video slot step in Concepts. */
window.NARRATION = {
  rate: 0.96,
  pitch: 1.01,
  pillTitle: "Play the guided lesson",

  waits: {
    donow: {
      event: "kit:donow", timeout: 180000,
      prompt: "Your turn! Answer the four Do Now cards, reveal each one, and mark yourself honestly",
      react: function (d) {
        if (d && d.got === d.total) return "All four from memory! Your titration foundations are rock solid.";
        return "Good warm-up. Use the revisit links after the lesson for any card you missed.";
      }
    },
    note: {
      event: "kit:note", timeout: 120000,
      prompt: "Your turn! Pin your prediction to the Wonder Wall, or tap a seed note",
      react: function () { return "Pinned! Keep that idea ready as we sort the working steps and test the samples."; }
    },
    sort: {
      event: "l5:sort", timeout: 180000,
      prompt: "Your turn! Sort all ten cards into stage one, two or three, then tap Check",
      react: function (d) {
        if (!d || d.total == null) return "You can come back to the sort game anytime.";
        if (d.correct === d.total) return "Ten out of ten! Titration moles first, scale-up second, mass and purity last.";
        return "You got " + d.correct + " out of " + d.total + ". Remember: find moles in the aliquot first, scale to the whole flask second, then find mass and purity.";
      }
    },
    bench: {
      event: "l5:bench-done", timeout: 420000,
      prompt: "Your turn! Dissolve, pipette, titrate, show scale-up and calculate for all three presets",
      react: function () { return "All three samples analysed! Ninety point zero per cent for the pellets, thirty-two point zero per cent NaOH in the mixture, and nought point eight nought nought moles per cubic decimetre for the vinegar."; }
    },
    pin: {
      event: "l5:pin", timeout: 120000,
      prompt: "Your turn! Tap a scale factor pin to see what it multiplies",
      react: function () { return "Always check both volumes: the flask volume over the aliquot volume, or the final volume over the stock volume."; }
    },
    zoom: {
      event: "l5:zoom", timeout: 150000,
      prompt: "Your turn! Lift the twenty-five point zero cubic centimetre aliquot or switch to the mixture",
      react: function () { return "Notice how the particles per cubic centimetre never change when you pipette an aliquot."; }
    },
    bridge: {
      event: "l5:bridge", timeout: 180000,
      prompt: "Your turn! Answer the three Bridge questions to deliver the verdict",
      react: function (d) {
        return d && d.correct
          ? "Case solved! Mama Sade's pellets are ninety point zero per cent pure, and Mama Kemi's vinegar is nought point eight nought nought moles per cubic decimetre."
          : "Check the red outline and try again. Purity is mass found over mass weighed, times one hundred per cent.";
      }
    },
    quiz: {
      event: "kit:quiz-done", timeout: 600000,
      prompt: "Your turn! Complete the quiz questions, or press Next to skip",
      react: function (d) {
        if (!d) return "Quiz finished!";
        if (d.score >= d.total - 2) return "Superb, " + d.score + " out of " + d.total + "! You have mastered purity, mixtures and back-reasoning.";
        return "You scored " + d.score + " out of " + d.total + ". Check the worked steps in each explanation, especially the scale factor.";
      }
    }
  },

  actions: {
    story: function (arg) { if (window.StudyScenes && StudyScenes.story) StudyScenes.story.beat(+arg); },
    open: function (arg) { var el = document.querySelector(arg); if (el && el.tagName === "DETAILS") el.open = true; },
    method: function (arg) {
      document.querySelectorAll("#method-cards .method").forEach(function (c, i) { c.classList.toggle("now", i === +arg - 1); });
    },
    bench: function (arg) {
      var b = window.StudyScenes && StudyScenes.bench; if (!b) return;
      var p = String(arg).split(":");
      if (p[0] === "reset") b.reset();
      else if (p[0] === "sample") b.setSample && b.setSample(p[1]);
      else if (p[0] === "action") b.action && b.action(p[1]);
      else if (p[0] === "demo") b.demo && b.demo();
    },
    zoom: function (arg) {
      var z = window.StudyScenes && StudyScenes.zoom; if (!z) return;
      var p = String(arg).split(":");
      if (p[0] === "mode") z.setMode && z.setMode(p[1]);
      else if (p[0] === "action") z.action && z.action(p[1]);
      else if (p[0] === "reset") z.reset && z.reset();
    },
    pin: function (arg) { if (window.L05 && L05.showPin) L05.showPin(+arg, false); }
  },

  script: [
    {
      title: "Welcome",
      steps: [
        { target: ".l-hero .display", cue: "Lesson 5 · Purity & Mixtures", sparkle: true,
          say: "Welcome to Lesson 5. Today we put titration to work on real samples: checking percentage purity, analysing mixtures, and undoing a dilution." },
        { target: ".l-hero .question", cue: "Guiding question",
          say: "Our guiding question: was Mama Sade's pure bag really pure, and how strong is Mama Kemi's vinegar?" }
      ]
    },
    {
      title: "Do Now",
      steps: [
        { target: "#donow-list", cue: "Your turn", wait: "donow",
          say: "Start with four Do Now retrieval cards from earlier lessons. Answer from memory first, reveal, and mark yourself." }
      ]
    },
    {
      title: "The Story",
      steps: [
        { target: { scene: "story", part: "sade" }, action: "story:0", cue: "Mama Sade's sack",
          say: "In Bodija, Mama Sade lifts her sack stamped pure. If the bag says pure, she asks, why is my soap so soft?" },
        { target: { scene: "story", part: "ayo" }, action: "story:1", cue: "2.00 g in 250 cm³",
          say: "In the chemistry lab, Mr Ayo weighs two point zero zero grams of pellets, dissolves them, and makes the solution up to two hundred and fifty cubic centimetres." },
        { target: { scene: "story", part: "tobi" }, action: "story:2", cue: "22.50 cm³ titre",
          say: "Tobi pipettes twenty-five point zero cubic centimetres and titrates with nought point two nought nought moles per cubic decimetre hydrochloric acid. The burette reads twenty-two point five zero cubic centimetres." },
        { target: { scene: "story", part: "uche" }, action: "story:3", cue: "Volume to grams",
          say: "Uche thinks twenty-two point five means pure caustic soda. Mr Ayo reminds him: a titre is only a volume. Turn it into grams." },
        { target: { scene: "story", part: "kemi" }, action: "story:4", cue: "Mama Kemi's vinegar",
          say: "Mama Kemi brings her vinegar bottle. Mr Ayo explains that it is too strong to titrate directly, so they dilute ten point zero cubic centimetres to one hundred cubic centimetres first." },
        { target: { scene: "story", part: "ayo" }, action: "story:5", cue: "Undo the dilution",
          say: "Because the vinegar was diluted tenfold, the titrated liquid is ten times weaker than the bottle. At the end, we multiply back by ten." }
      ]
    },
    {
      title: "Wonder Wall",
      steps: [
        { target: "#wall-wonder", cue: "Your turn", wait: "note",
          say: "If we titrate only twenty-five point zero cubic centimetres from a two hundred and fifty cubic centimetre flask, how do we find the mass in the whole flask? Pin your thought." }
      ]
    },
    {
      title: "Sort Game",
      steps: [
        { target: "#l05-sort", cue: "Order the steps", wait: "sort",
          say: "Every purity or mixture problem follows three stages. Sort these ten working lines into stage one, stage two, or stage three, then tap Check." }
      ]
    },
    {
      title: "Virtual Bench",
      steps: [
        { target: "#method-cards", action: "method:1", cue: "4-step method",
          say: "Look at the four-step bench method: weigh and dissolve to the mark, pipette an aliquot and titrate, scale to the whole flask, then divide by the weighed mass." },
        { target: { scene: "bench", part: "volFlask" }, action: "bench:sample:pellets", cue: "Volumetric flask",
          say: "On the bench, we have the balance, volumetric flask, pipette, burette, scale bar and purity bar. Let us start with Mama Sade's two point zero zero grams of pellets." },
        { target: { scene: "bench", part: "scaleBar" }, action: "bench:demo", cue: "Scale bar & purity",
          say: "Watch the full run: dissolving, pipetting twenty-five point zero cubic centimetres, titrating to twenty-two point five zero, and scaling up by ten to get ninety point zero per cent." },
        { target: "#bench-stage", cue: "Your turn", wait: "bench",
          say: "Now it is your turn. Run Dissolve, Pipette, Titrate, Show scale-up and Calculate for all three presets: pellets, the NaOH plus NaCl mixture, and vinegar." }
      ]
    },
    {
      title: "Concepts",
      steps: [
        { target: ["#lesson-video", "#concepts h2"], cue: "Explainer video", sparkle: true,
          say: "Before we dive into the equations, watch the explainer video right here in Make Sense to see how the aliquot scales back to the whole flask." },
        { target: "#concepts .callout.big", cue: "Key insight",
          say: "Remember this big idea: concentration in the flask already tells you the whole flask's content. The twenty-five point zero cubic centimetre portion only checks the concentration; it does not shrink the mass." },
        { target: "#props-table", cue: "Compare the 3 types",
          say: "Compare purity, mixture and dilution side by side: what is weighed, what is titrated, what is found, and what you subtract or multiply." },
        { target: "#pos-explorer", action: "pin:0", cue: "Scale factors", wait: "pin",
          say: "Tap each scale-factor pin below to see how two hundred and fifty over twenty-five, five hundred over twenty-five, and one hundred over ten work." }
      ]
    },
    {
      title: "Zoom",
      steps: [
        { target: { scene: "zoom", part: "volFlask" }, action: "zoom:mode:pellets", cue: "Same per cm³",
          say: "In the 3D concept zoom, look inside the volumetric flask. Every cubic centimetre holds the exact same concentration of sodium and hydroxide ions." },
        { target: { scene: "zoom", part: "scaleBar" }, action: "zoom:action:lift", cue: "×10 scale-up",
          say: "When we lift a twenty-five point zero cubic centimetre aliquot, the scale-up arrow multiplies those moles by ten to recover the whole flask, and the purity bar shows ninety point zero per cent NaOH." },
        { target: "#zoom-stage", cue: "Your turn", wait: "zoom",
          say: "Try switching between the pellets and the mixture, or slide the purity bar below to see how the active mass compares with inert matter." }
      ]
    },
    {
      title: "Worked Examples",
      steps: [
        { target: "#ex1", action: "open:#ex1", cue: "Example 1 · Pellets",
          say: "Worked Example 1 checks Mama Sade's pellets: C b equals nought point one eight nought moles per cubic decimetre, whole-flask n equals nought point nought four five nought moles, mass equals one point eight zero grams, giving ninety point zero per cent." },
        { target: "#ex2", action: "open:#ex2", cue: "Example 2 · Mixture",
          say: "Worked Example 2 solves a five point zero zero gram mixture of NaOH and NaCl in five hundred cubic centimetres: one point six zero grams of NaOH, thirty-two point zero per cent, and three point four zero grams of NaCl by difference." },
        { target: "#ex3", action: "open:#ex3", cue: "Example 3 · Vinegar",
          say: "Worked Example 3 undoes Mama Kemi's dilution: nought point nought eight nought nought times ten gives nought point eight nought nought moles per cubic decimetre, or forty-eight point zero grams per cubic decimetre." },
        { target: "#ex4", action: "open:#ex4", cue: "Example 4 · Carbonate",
          say: "Worked Example 4 combines a two-to-one mole ratio with scale-up for impure sodium carbonate, giving eighty-eight point three per cent." }
      ]
    },
    {
      title: "The Bridge",
      steps: [
        { target: "#bridge", cue: "Solve the case", wait: "bridge",
          say: "Now solve the mystery for Mama Sade and Mama Kemi! Answer the three Bridge questions to deliver the verdict." }
      ]
    },
    {
      title: "Quiz & Reflection",
      steps: [
        { target: "#quiz-list", cue: "12 WAEC MCQs", wait: "quiz",
          say: "Test yourself with the twelve WAEC, NECO and JAMB questions plus two review questions. Take your time and read every explanation." },
        { target: "#reflect", cue: "Reflect & Assignment",
          say: "Finally, rate your five I-can statements, try the exit ticket, and complete the thirty-mark written assignment at home. Well done!" }
      ]
    }
  ]
};
