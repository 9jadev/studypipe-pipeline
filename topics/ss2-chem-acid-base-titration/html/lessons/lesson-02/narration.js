/* Lesson 02 · StudyNarrator choreography: The Mole and Concentration (en-NG). 30 steps, 11 chapters. */
window.NARRATION = {
  rate: 0.96,
  pitch: 1.01,

  waits: {
    donow: {
      event: "kit:donow", timeout: 120000,
      prompt: "Your turn! Answer the four Do Now cards and mark yourself",
      react: function () { return "Good. Now let us step back into Mama Sade's soap yard."; }
    },
    note: {
      event: "kit:note", timeout: 120000,
      prompt: "Your turn! Pin your idea to the Wonder Wall",
      react: function () { return "Pinned! Now let us sort which lab steps protect the mass and which protect the volume."; }
    },
    sort: {
      event: "l02:sort", timeout: 180000,
      prompt: "Your turn! Sort all ten cards, then tap Check",
      react: function (d) {
        if (!d || d.total == null) return "No problem. You can come back to the sort later.";
        if (d.correct === d.total) return "Perfect! Ten out of ten. You know how to protect both mass and volume.";
        if (d.correct >= 7) return "Good work, " + d.correct + " out of " + d.total + ". Read the reason under each card you missed.";
        return "You got " + d.correct + " out of " + d.total + ". Ask yourself: does this step keep all the solid in, or fix the final volume?";
      }
    },
    bench: {
      event: "l02:bench-done", timeout: 420000,
      prompt: "Your turn! Complete one clean preparation and one flagged preparation",
      react: function () { return "Well done! Both a clean preparation and a flagged preparation are recorded."; }
    },
    bridge: {
      event: "l02:bridge", timeout: 180000,
      prompt: "Your turn! Answer the three questions and give your verdict",
      react: function (d) {
        return d && d.correct
          ? "Case settled! Four point zero zero grams of real sodium hydroxide makes zero point four zero zero moles per cubic decimetre, and dried sodium carbonate gives us a true primary standard."
          : "Not quite. Look at the green rings: zero point one zero zero moles of sodium hydroxide is four point zero zero grams, and pellets absorb water from the air.";
      }
    },
    quiz: {
      event: "kit:quiz-done", timeout: 600000,
      prompt: "Your turn! Answer the quiz questions, or press Next to skip",
      react: function (d) {
        if (!d) return "Quiz complete!";
        if (d.score >= d.total - 2) return "Excellent, " + d.score + " out of " + d.total + "! You have mastered moles, concentration and standard solutions.";
        if (d.score >= 9) return "Well done, " + d.score + " out of " + d.total + ". Read the explanations on the ones you missed.";
        return "You scored " + d.score + " out of " + d.total + ". Go back to the bench and the worked examples, then try again.";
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
      else if (p[0] === "solid") b.setSolid(p[1]);
      else if (p[0] === "fault") b.setFault(p[1]);
      else if (p[0] === "act") b.action(p[1]);
      else if (p[0] === "hl") b.highlight(p[1] || null);
    },
    zoom: function (arg) {
      var z = window.StudyScenes && StudyScenes.zoom; if (!z) return;
      var p = String(arg).split(":");
      if (p[0] === "dilute") z.dilute(p[1] !== "off");
      else if (p[0] === "solute") z.setSolute(p[1]);
      else if (p[0] === "reset") z.reset();
    },
    video: function () {
      var v = document.getElementById("lesson-video") || document.querySelector("#concepts h2");
      if (v && v.scrollIntoView) v.scrollIntoView({ behavior: "smooth", block: "center" });
    },
    pin: function (arg) { if (window.L02 && L02.showPin) L02.showPin(+arg, true); },
    bridge: function (arg) {
      if (arg === "solve" && window.L02 && L02.bridge && L02.bridge.ui) L02.bridge.ui.solve();
    }
  },

  script: [
    {
      title: "Welcome",
      steps: [
        { target: ".l-hero .display", cue: "Lesson 2 · Mole & concentration", sparkle: true,
          say: "Welcome to Lesson 2. Today we turn the word strong into an exact number, and we learn how to weigh and dissolve a standard solution." },
        { target: ".l-hero .question", cue: "Our guiding question",
          say: "Here is our question. How do we turn strong into a number, and how do we weigh and dissolve exactly?" }
      ]
    },
    {
      title: "Do Now",
      steps: [
        { target: "#donow-list", cue: "Your turn", wait: "donow",
          say: "Start with four Do Now cards from Lesson 1: neutralisation, sulfuric acid, phenolphthalein, and the molar mass of sodium hydroxide. Answer each in your head before revealing it." }
      ]
    },
    {
      title: "The Story",
      steps: [
        { target: { scene: "story", part: "jerrycan" }, action: "story:0", cue: "A handful of pellets",
          say: "At Bodija Soap Works, Mama Sade pours caustic soda pellets into the jerrycan. A handful for a small bucket, two handfuls for a big one, she says." },
        { target: { scene: "story", part: "tobi" }, action: "story:1", cue: "Tobi asks",
          say: "Tobi notices the problem. How strong is a handful? Without measurement, the soap is different every week." },
        { target: { scene: "story", part: "ayo" }, action: "story:2", cue: "Tare the balance",
          say: "In the chemistry lab, Mr Ayo places a weighing boat on the balance and tares it to zero. To a chemist, strong is a number: how many moles in each cubic decimetre." },
        { target: { scene: "story", part: "ayo" }, action: "story:3", cue: "Four point zero zero grams",
          say: "He weighs four point zero zero grams of sodium hydroxide. That is nought point one nought nought moles. Dissolve it and make the volume two hundred and fifty cubic centimetres, and the strength is fixed." },
        { target: { scene: "story", part: "uche" }, action: "story:4", cue: "No line on the jerrycan",
          say: "Uche suggests pouring pellets straight into the jerrycan, but a jerrycan has no mark, and adding water later dilutes the mixture." },
        { target: { scene: "story", part: "ayo" }, action: "story:5", cue: "One line on a thin neck",
          say: "Mr Ayo shows them the volumetric flask. One engraved line on a thin neck gives us an exact volume." }
      ]
    },
    {
      title: "Wonder Wall",
      steps: [
        { target: "#wall-wonder", cue: "Pin your idea", wait: "note",
          say: "Pin your idea to the Wonder Wall. How would you make a liquid whose strength is known exactly, using only a balance and a flask?" }
      ]
    },
    {
      title: "Sort Game",
      steps: [
        { target: "#chem-sort", cue: "Three bins",
          say: "Now sort ten lab actions into three bins: protects the mass, protects the volume, or neither." },
        { target: "#chem-sort", cue: "Your turn", wait: "sort",
          say: "Your turn. Drag each card, or tap a card then a bin, and press Check." }
      ]
    },
    {
      title: "Virtual Bench",
      steps: [
        { target: "#method-cards", action: "bench:solid:na2co3", cue: "Four method cards",
          say: "On the virtual bench, follow four steps. Weigh dried anhydrous sodium carbonate, dissolve and transfer it with rinsing, fill to the mark with a dropper, and invert ten times." },
        { target: { scene: "bench", part: "balance" }, action: "bench:hl:balance", cue: "The balance",
          say: "Here is the top-pan balance. Always tare the weighing boat first, and weigh to nought point nought one grams." },
        { target: { scene: "bench", part: "mark" }, action: "bench:hl:mark", cue: "Volumetric flask & mark",
          say: "Pour the solution through a funnel into the two hundred and fifty cubic centimetre volumetric flask, rinse the boat, beaker and funnel in, and use the dropper so the bottom of the meniscus sits on the ring mark at eye level." },
        { target: "#bench-stage", action: "bench:hl:", cue: "Your turn", wait: "bench",
          say: "Your turn. Complete one clean preparation, then choose a fault such as overshoot or unrinsed boat and complete a second run. I will continue once both are recorded." },
        { target: "#expected", action: "open:#expected", cue: "Compare results",
          say: "Compare your table with the expected results. Notice that sodium hydroxide pellets are hygroscopic, so dried sodium carbonate is our true primary standard." }
      ]
    },
    {
      title: "Concepts",
      steps: [
        { target: ["#lesson-video", "#concepts h2"], action: "video", cue: "Explainer video",
          say: "Make Sense opens with an explainer video. It walks you through the mole, concentration in moles per cubic decimetre and grams per cubic decimetre, and dilution. Watch it now, or return to it any time." },
        { target: "#mole-box", cue: "What is a mole?", sparkle: true,
          say: "A mole is a counting unit: six point zero two times ten to the twenty-three particles. n equals m over M, where M is the molar mass in grams per mole." },
        { target: "#eq-list", cue: "Key equations",
          say: "Concentration C equals n over V, with V in cubic decimetres. Divide cubic centimetres by one thousand. Mass concentration rho equals C times M. And on dilution, C one V one equals C two V two." },
        { target: "#props-table", cue: "Two ways to report strength",
          say: "Amount concentration is in moles per cubic decimetre, and mass concentration is in grams per cubic decimetre. They describe the same solution and differ only by the molar mass M." },
        { target: "#ph-explorer", action: "pin:2", cue: "Concentration explorer",
          say: "Tap any pin in the concentration explorer to see how C in moles per cubic decimetre matches rho in grams per cubic decimetre and the mass in two hundred and fifty cubic centimetres." }
      ]
    },
    {
      title: "Zoom",
      steps: [
        { target: { scene: "zoom", part: "mark" }, action: "zoom:reset", cue: "Cut-away neck",
          say: "Zoom into the cut-away neck of the volumetric flask. The meniscus sits on the mark and the solute ions spread evenly." },
        { target: "#zoom-stage", action: "zoom:dilute:on", cue: "Dilute 25 to 250",
          say: "Tap Dilute to pour twenty-five point zero cubic centimetres of stock into two hundred and fifty cubic centimetres. The ions per cubic centimetre drop tenfold, while the total number of particles stays unchanged." }
      ]
    },
    {
      title: "Worked Examples",
      steps: [
        { target: ["#ex1", "#ex2"], action: "zoom:reset", cue: "Standard & pellets",
          say: "Example one finds the mass of sodium carbonate needed: five point three zero grams. Example two converts four point zero zero grams of sodium hydroxide in two hundred and fifty cubic centimetres into nought point four zero zero moles per cubic decimetre, or sixteen point zero grams per cubic decimetre." },
        { target: ["#ex3", "#ex4"], cue: "Units & dilution",
          say: "Example three converts between grams per cubic decimetre and moles per cubic decimetre. Example four uses C one V one equals C two V two to check dilution." }
      ]
    },
    {
      title: "The Bridge",
      steps: [
        { target: "#bridge-card", cue: "Settle the case", wait: "bridge",
          say: "Back to Mama Sade's yard. Answer the three bridge questions to calculate the real sodium hydroxide needed and explain why a chemist starts with dried sodium carbonate." },
        { target: "#big-idea", cue: "The big idea", sparkle: true,
          say: "The big idea: a number needs a measured mass, a measured volume and a known molar mass, and a measured solution then measures every other solution." }
      ]
    },
    {
      title: "Quiz & Reflection",
      steps: [
        { target: "#quiz-list", cue: "Quiz time", wait: "quiz",
          say: "Now take the quiz: twelve exam-style questions on moles, concentration and standard solutions, plus two review questions from Lesson 1." },
        { target: "#reflect", cue: "Reflect and assignment",
          say: "Finally, rate your confidence from one to four, complete your blank-page recall and exit ticket, and try the sugar-drink home investigation and thirty-mark paper. Well done today." }
      ]
    }
  ]
};
