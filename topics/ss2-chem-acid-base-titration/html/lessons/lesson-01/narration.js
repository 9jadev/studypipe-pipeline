/* Lesson 01 · StudyNarrator choreography (en-NG priority in narrator.js). 28 steps.
   Symbols and formulae are spelled out in `say` strings for clear Nigerian English TTS. */
window.NARRATION = {
  rate: 0.96,
  pitch: 1.01,

  waits: {
    note: {
      event: "kit:note",
      timeout: 120000,
      prompt: "Your turn! Type your idea or tap a seed note, then pin it to the Wonder Wall",
      react: function () {
        return "Pinned to the Wonder Wall. Keep that question in mind as we test the liquids.";
      }
    },
    sort: {
      event: "l01:sort",
      timeout: 180000,
      prompt: "Your turn! Sort every card into Acid, Alkali or Neutral, then tap Check",
      react: function (d) {
        if (!d || d.total == null) return "You can revisit the sorting cards anytime.";
        if (d.correct === d.total) return "Perfect! All " + d.total + " liquids in the right bin.";
        return "You got " + d.correct + " out of " + d.total + ". Read the short reasons, then let us move to the bench.";
      }
    },
    bench: {
      event: "l01:bench-done",
      timeout: 300000,
      prompt: "Your turn! Test all five tubes with methyl orange and phenolphthalein (or tap Test all)",
      react: function () {
        return "Well done. Every tube is recorded. Notice how methyl orange is yellow in both water and sodium hydroxide, while phenolphthalein turns pink only in the alkali.";
      }
    },
    bridge: {
      event: "l01:bridge",
      timeout: 180000,
      prompt: "Your turn! Label all three bottles in Mama Sade's yard and tap Check labels",
      react: function (d) {
        return d && d.correct
          ? "Spot on! The jerrycan is alkaline, Mama Kemi's bottle is acidic, and the third bottle is neutral. Next lesson we measure how concentrated that alkali really is."
          : "Look closely at the indicator clues again: pink phenolphthalein points to alkali, red methyl orange to acid.";
      }
    },
    quiz: {
      event: "kit:quiz-done",
      timeout: 600000,
      prompt: "Your turn! Answer the twelve questions, or press Next to skip",
      react: function (d) {
        if (!d) return "Quiz complete!";
        if (d.score >= d.total - 2) return "Excellent work, " + d.score + " out of " + d.total + "!";
        return "You scored " + d.score + " out of " + d.total + ". Read the explanations on the ones you missed.";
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
      else if (p[0] === "ind") b.setMode(p[1]);
      else if (p[0] === "tube") b.setTube(p[1]);
      else if (p[0] === "test") b.test(p[1], p[2]);
      else if (p[0] === "zobo") b.toggleZobo(p[1] === "on");
      else if (p[0] === "hl") b.highlight(p[1] || null);
    },
    zoom: function (arg) {
      var z = window.StudyScenes && StudyScenes.zoom;
      if (!z) return;
      var p = String(arg).split(":");
      if (p[0] === "mix") z.mix();
      else if (p[0] === "reset") z.reset();
      else if (p[0] === "hl") z.highlight(p[1] || null);
    },
    pin: function (arg) {
      if (window.L01 && L01.showPin) L01.showPin(+arg, true);
    }
  },

  script: [
    {
      title: "Welcome",
      steps: [
        {
          target: ".l-hero .display",
          cue: "Lesson 1",
          sparkle: true,
          say: "Welcome to Lesson 1 of Acid-Base Titration: Acids, Bases, Salts and Indicators."
        },
        {
          target: ".l-hero .question",
          cue: "Guiding question",
          say: "Here is our guiding question. Which bottle is the acid, which the alkali and which is neutral, and how do we know?"
        }
      ]
    },
    {
      title: "Do Now",
      steps: [
        {
          target: "#donow-list",
          cue: "Warm-up",
          say: "Start with four quick warm-up cards: ions in sodium chloride, solute and solvent, balancing an equation, and litmus in lime juice. Reveal each answer and mark yourself honestly."
        }
      ]
    },
    {
      title: "The Story",
      steps: [
        {
          target: { scene: "story", part: "sade" },
          action: "story:0",
          cue: "Bodija soap yard",
          say: "At Mama Sade's soap yard in Bodija, Ibadan, the new batch of soap came out greasy with no foam. She suspects the caustic soda in the jerrycan."
        },
        {
          target: { scene: "story", part: "tobi" },
          action: "story:1",
          cue: "Three bottles",
          say: "Tobi points to three unlabelled bottles on the table: a white jerrycan, a bottle from Mama Kemi, and a bottle of plain water."
        },
        {
          target: { scene: "story", part: "kemi" },
          action: "story:2",
          cue: "Mama Kemi",
          say: "Next door, Mama Kemi says her bottle is only sour water for ogi, and wrinkles her nose at the jerrycan."
        },
        {
          target: { scene: "story", part: "uche" },
          action: "story:3",
          cue: "Never taste!",
          say: "Uche suggests tasting a drop, but Mr Ayo stops him at once. Never taste or smell a chemical in the lab or at home. We let colour talk for us."
        },
        {
          target: { scene: "story", part: "ayo" },
          action: "story:4",
          cue: "Indicator dye",
          say: "Inside the school chemistry lab, Mr Ayo drops indicator into lime juice. An indicator is a dye that wears a different coat in acid and in alkali."
        },
        {
          target: ".story-caption",
          action: "story:5",
          cue: "Clue, not strength",
          say: "Remember Mr Ayo's warning: a colour tells us acid or alkali, not how strong the solution is. Measurement comes in the next lessons."
        }
      ]
    },
    {
      title: "Wonder Wall",
      steps: [
        {
          target: "#wonder",
          cue: "Your turn!",
          wait: "note",
          say: "Without tasting or smelling, how could you tell whether a clear liquid is acidic, alkaline or neither? Pin your idea to the Wonder Wall."
        }
      ]
    },
    {
      title: "Sort Game",
      steps: [
        {
          target: "#chem-sort",
          cue: "Your turn!",
          wait: "sort",
          say: "Sort these ten everyday and laboratory liquids into acid, alkali or neutral, then tap Check."
        }
      ]
    },
    {
      title: "Virtual Bench",
      steps: [
        {
          target: { scene: "bench", part: "rack" },
          action: "bench:hl:rack",
          cue: "Five test tubes",
          say: "Here is our five-tube rack: dilute hydrochloric acid, vinegar, sodium hydroxide solution, lime juice and distilled water."
        },
        {
          target: { scene: "bench", part: "dropperPP" },
          action: "bench:test:naoh:pp",
          cue: "Phenolphthalein",
          say: "Watch phenolphthalein in sodium hydroxide: it turns bright pink, while in water and acids it stays colourless."
        },
        {
          target: { scene: "bench", part: "tubeNaOH" },
          action: "bench:hl:tubeNaOH",
          cue: "Your turn!",
          wait: "bench",
          say: "Now it is your turn. Test all five tubes with both methyl orange and phenolphthalein, and try the zobo toggle too."
        },
        {
          target: "#expected",
          action: "open:#expected",
          cue: "Expected colours",
          say: "Compare your table with the expected results. Notice that methyl orange is yellow in both water and sodium hydroxide, so phenolphthalein is needed to separate them."
        }
      ]
    },
    {
      title: "Concepts",
      steps: [
        {
          target: "#concepts .eq",
          cue: "Neutralisation",
          say: "An acid releases hydrogen ions in water, and an alkali releases hydroxide ions. When they react, they form a salt and water."
        },
        {
          target: "#props-table",
          cue: "Indicator table",
          say: "Keep these four indicator ranges handy: litmus, methyl orange, methyl red and phenolphthalein."
        },
        {
          target: "#ph-explorer",
          action: "pin:1",
          cue: "pH explorer",
          say: "Tap the pH pins from one to thirteen to see how every indicator changes colour across the scale."
        }
      ]
    },
    {
      title: "Zoom",
      steps: [
        {
          target: "#zoom-stage",
          action: "zoom:reset",
          cue: "Particle view",
          say: "Let us zoom right into the beaker. On one side are hydronium and chloride ions; on the other side, sodium and hydroxide ions."
        },
        {
          target: "#zoom-mix",
          action: "zoom:mix",
          cue: "H plus + O H minus",
          sparkle: true,
          say: "Watch as we mix them: each hydrogen ion pairs with a hydroxide ion to make water, while sodium and chloride ions stay behind as spectator salt ions."
        }
      ]
    },
    {
      title: "Worked Examples",
      steps: [
        {
          target: "#ex1",
          cue: "Formula masses",
          say: "In Worked Example 1, we add up the atomic masses for sodium hydroxide, forty grams per mole; hydrochloric acid, thirty-six point five; and sulfuric acid, ninety-eight grams per mole."
        },
        {
          target: "#ex2",
          cue: "Balancing",
          say: "In Example 2, sulfuric acid needs two sodium hydroxide formula units to balance sodium sulfate, giving a one to two ratio."
        },
        {
          target: "#ex3",
          cue: "Two indicators",
          say: "In Example 3, yellow methyl orange alone could be water or alkali, so pink phenolphthalein confirms the liquid is alkaline."
        },
        {
          target: "#ex4",
          cue: "Spectator ions",
          say: "In Example 4, the ionic equation is H plus plus O H minus gives H two O. Sodium and chloride ions are spectators."
        }
      ]
    },
    {
      title: "The Bridge",
      steps: [
        {
          target: "#bridge",
          cue: "Your turn!",
          wait: "bridge",
          say: "Back to Mama Sade's soap yard. Use the indicator clues to label the white jerrycan, Mama Kemi's bottle and the third clear bottle."
        },
        {
          target: "#big-idea",
          cue: "Big idea",
          sparkle: true,
          say: "Here is the big idea of Lesson 1: an indicator sorts liquids into sides of neutral; to say how strong, we must measure."
        }
      ]
    },
    {
      title: "Quiz & Reflection",
      steps: [
        {
          target: "#quiz-list",
          cue: "Your turn!",
          wait: "quiz",
          say: "Test yourself on all twelve exam-style questions. Read each explanation carefully."
        },
        {
          target: "#reflect",
          cue: "Reflect & assign",
          say: "Rate your confidence on the five goals, try the blank-page recall and exit ticket, and complete the zobo home investigation and thirty-mark written paper."
        }
      ]
    }
  ]
};
