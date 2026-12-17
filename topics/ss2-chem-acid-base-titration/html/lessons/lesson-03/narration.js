/* Lesson 03 · StudyNarrator choreography: The Titration Practical (en-NG). 28 steps, 10 chapters. */
window.NARRATION = {
  rate: 0.96,
  pitch: 1.01,

  waits: {
    donow: {
      event: "kit:donow",
      timeout: 120000,
      prompt: "Your turn! Answer the four Do Now cards and check yourself",
      react: function () { return "Good start. Now let us join Tobi, Uche and Mr Ayo in the chemistry lab."; }
    },
    note: {
      event: "kit:note",
      timeout: 120000,
      prompt: "Your turn! Pin your question or prediction on the Wonder Wall",
      react: function () { return "Pinned! Now let us sort out the right and wrong titration habits."; }
    },
    sort: {
      event: "l03:sort",
      timeout: 180000,
      prompt: "Your turn! Sort all ten titration cards, then tap Check",
      react: function (d) {
        if (!d || d.total == null) return "No problem. You can finish the sort any time.";
        if (d.correct === d.total) return "Ten out of ten! You know every rinsing and reading rule.";
        if (d.correct >= 7) return "Well done, " + d.correct + " out of " + d.total + ". Check the reason under any card you missed.";
        return "You got " + d.correct + " out of " + d.total + ". Remember: burette and pipette take their own solution; the flask takes distilled water only.";
      }
    },
    bench: {
      event: "l03:bench-done",
      timeout: 480000,
      prompt: "Your turn! Run a rough titration and at least two accurate runs within 0.10 cubic centimetres",
      react: function (d) {
        var m = d && d.mean != null ? d.mean.toFixed(2) : "20.07";
        return "Excellent practical work! Your concordant mean is " + m + " cubic centimetres, and your dot plot shows the tight band.";
      }
    },
    pin: {
      event: "l03:pin",
      timeout: 120000,
      prompt: "Your turn! Tap the volume pins and check twenty point zero zero cubic centimetres",
      filter: function (d) { return d && d.v === 20.00; },
      react: function () { return "Twenty point zero zero cubic centimetres: nought point zero zero two nought nought moles of hydrochloric acid, and the first permanent orange!"; }
    },
    bridge: {
      event: "l03:bridge",
      timeout: 180000,
      prompt: "Your turn! Enter Tobi's mean titre and check your verdict",
      react: function (d) {
        return d && d.correct
          ? "Spot on! Twenty point zero seven cubic centimetres is logged for Lesson 4."
          : "Leave out the rough twenty point eight zero, and average the three concordant runs to get twenty point zero seven cubic centimetres.";
      }
    },
    quiz: {
      event: "kit:quiz-done",
      timeout: 600000,
      prompt: "Your turn! Complete the twelve quiz questions, or press Next to skip",
      react: function (d) {
        if (!d) return "Quiz complete!";
        if (d.score >= d.total - 2) return "Superb, " + d.score + " out of " + d.total + "! You have mastered titration technique.";
        if (d.score >= 8) return "Good job, " + d.score + " out of " + d.total + ". Review any explanation you missed.";
        return "You scored " + d.score + " out of " + d.total + ". Revisit the virtual bench and worked examples, then try again.";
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
      else if (p[0] === "preset") b.preset(+p[1] || 0);
      else if (p[0] === "hl") b.highlight(p[1] || null);
      else if (p[0] === "act") b.action(p[1]);
    },
    zoom: function (arg) {
      var z = window.StudyScenes && StudyScenes.zoom;
      if (!z) return;
      var p = String(arg).split(":");
      if (p[0] === "drop") z.action("addAcid", { n: +p[1] || 1 });
      else if (p[0] === "reset") z.reset();
    },
    pin: function (arg) {
      if (window.L03UI && L03UI.showPin) L03UI.showPin(+arg, true);
    },
    bridge: function () {
      if (window.L03UI && L03UI.solveBridge) L03UI.solveBridge();
    }
  },

  script: [
    {
      title: "Welcome",
      steps: [
        {
          target: ".l-hero .display",
          cue: "Lesson 3 · The Titration Practical",
          sparkle: true,
          say: "Welcome to Lesson 3. Today we learn how to add just enough acid, one drop at a time, and stop at the exact colour change."
        },
        {
          target: ".l-hero .question",
          cue: "Our guiding question",
          say: "Here is our guiding question: how do we add just enough liquid, one drip at a time, and see exactly when to stop?"
        }
      ]
    },
    {
      title: "Do Now",
      steps: [
        {
          target: "#donow-list",
          cue: "Quick warm-up",
          wait: "donow",
          say: "First, warm up with these four retrieval cards from Lessons 1 and 2."
        }
      ]
    },
    {
      title: "The Story",
      steps: [
        {
          target: "#story-stage",
          action: "story:0",
          cue: "School chemistry lab",
          say: "Tobi has a sample from Mama Sade's jerrycan. He knows it is an alkali, but not how strong it is."
        },
        {
          target: "#story-stage",
          action: "story:1",
          cue: "Standard acid & burette",
          say: "Mr Ayo points to the burette and pipette. We use standard nought point one nought nought moles per cubic decimetre hydrochloric acid to measure the unknown."
        },
        {
          target: "#story-stage",
          action: "story:3",
          cue: "Yellow methyl orange",
          say: "Mr Ayo pipettes twenty-five point zero cubic centimetres of the jerrycan liquid onto a white tile and adds two drops of methyl orange."
        },
        {
          target: "#story-stage",
          action: "story:5",
          cue: "First permanent orange",
          sparkle: true,
          say: "Drop by drop, the colour turns from yellow to a permanent pale orange at twenty point zero zero cubic centimetres. That is the end-point!"
        }
      ]
    },
    {
      title: "Wonder Wall",
      steps: [
        {
          target: "#wonder",
          cue: "Pin your thought",
          wait: "note",
          say: "Why must we slow down to single drops near the end, and why use a white tile? Pin your thought on the Wonder Wall."
        }
      ]
    },
    {
      title: "Sort Game",
      steps: [
        {
          target: "#titration-sort",
          cue: "Do, Don't, or Optional",
          wait: "sort",
          say: "Before touching the glassware, sort these ten titration habits into Do, Don't, or Optional."
        }
      ]
    },
    {
      title: "Virtual Bench",
      steps: [
        {
          target: "#method-cards",
          cue: "Four steps",
          say: "Follow the four method cards: rinse and fill the burette, pipette the alkali, titrate to the first permanent colour change, and repeat for concordant titres."
        },
        {
          target: { scene: "bench", part: "burette" },
          action: "bench:hl:burette",
          cue: "The 50 cm³ burette",
          say: "This is the fifty cubic centimetre burette. Its scale reads downwards from zero at the top to fifty at the bottom."
        },
        {
          target: { scene: "bench", part: "tap" },
          action: "bench:hl:tap",
          cue: "The PTFE tap",
          say: "Use the tap to run acid fast at first, then slow, then one single drop at a time near the end-point."
        },
        {
          target: { scene: "bench", part: "flask" },
          action: "bench:hl:flask",
          cue: "Flask on white tile",
          say: "The conical flask sits on a white tile so you can spot the first faint permanent colour change clearly."
        },
        {
          target: "#bench-stage",
          action: "bench:hl:",
          cue: "Run your titrations",
          wait: "bench",
          say: "Now it is your turn on the bench. Rinse, fill, clear the bubble, pipette, add indicator, then record a rough run and at least two accurate runs within nought point one nought cubic centimetres."
        },
        {
          target: "#graph-card",
          cue: "Live titre dot plot",
          say: "Look at the dot plot. Your rough titre sits outside, while your concordant accurate runs cluster inside the nought point one nought band around the mean."
        }
      ]
    },
    {
      title: "Concepts",
      steps: [
        {
          target: "#concepts .eq",
          cue: "Key formulas",
          say: "Remember the three key equations: titre equals final minus initial, mean equals sum of concordant titres divided by their count, and n equals C times V."
        },
        {
          target: "#ind-table",
          cue: "Direction matters!",
          say: "Check the colour table carefully. With acid in the burette, methyl orange goes yellow to orange, and phenolphthalein goes pink to colourless."
        },
        {
          target: "#pos-explorer",
          cue: "Explore each volume",
          wait: "pin",
          say: "Tap the volume pins along the titration path, and finish on twenty point zero zero cubic centimetres."
        }
      ]
    },
    {
      title: "Zoom",
      steps: [
        {
          target: "#zoom-stage",
          cue: "Meniscus & indicator",
          say: "Let us zoom right into the burette meniscus. Always read the bottom of the dark meniscus band at eye level, to the nearest nought point zero five cubic centimetres."
        },
        {
          target: "#zoom-readout",
          action: "zoom:drop:4",
          cue: "Watch the colour shift",
          say: "As each drop lands, hydrogen ions convert the yellow ionised form of methyl orange into its red un-ionised form."
        }
      ]
    },
    {
      title: "Worked Examples",
      steps: [
        {
          target: "#ex1",
          cue: "Example 1: Titre",
          say: "In Example 1, subtract the initial reading from the final reading, and write the titre to two decimal places."
        },
        {
          target: "#ex2",
          cue: "Example 2: Concordant mean",
          say: "In Example 2, reject Tobi's rough titre of twenty point eight zero, then average the three concordant titres to get twenty point zero seven cubic centimetres."
        },
        {
          target: "#ex3",
          cue: "Example 3: Moles delivered",
          say: "In Example 3, convert twenty point zero zero cubic centimetres to nought point zero two zero zero zero cubic decimetres, then multiply by concentration to get nought point zero zero two nought nought moles."
        },
        {
          target: "#ex4",
          cue: "Example 4: One extra drop",
          say: "Example 4 shows why we slow down: one extra drop is only nought point two five percent error, but a full one cubic centimetre overshoot is five percent!"
        }
      ]
    },
    {
      title: "The Bridge & Quiz",
      steps: [
        {
          target: "#bridge-card",
          cue: "Settle Tobi's table",
          wait: "bridge",
          say: "Now help Tobi log his mean titre on the Bridge card so we can calculate the jerrycan's strength in Lesson 4."
        },
        {
          target: "#big-idea",
          sparkle: true,
          cue: "The Big Idea",
          say: "A good titre is one the whole class could repeat; the number we need is the mean of the concordant titres."
        },
        {
          target: "#quiz-list",
          cue: "12-question check",
          wait: "quiz",
          say: "Complete the twelve WAEC and NECO practice questions, then rate your confidence and tackle the written assignment."
        }
      ]
    }
  ]
};
