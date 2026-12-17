/* Lesson 04 · StudyNarrator choreography: Calculations I — Concentration from a Titre (en-NG voice first). 28 steps. */
window.NARRATION = {
  rate: 0.96,
  pitch: 1.01,

  waits: {
    donow: {
      event: "kit:donow",
      timeout: 120000,
      prompt: "Your turn! Answer the four Do Now cards and mark yourself",
      react: function () {
        return "Good. Remember how to find moles from concentration and volume, because we will use it in every step today.";
      }
    },
    note: {
      event: "kit:note",
      timeout: 120000,
      prompt: "Your turn! Pin your idea to the Wonder Wall",
      react: function () {
        return "Pinned. Now let us sort ten acid and base pairs by their mole ratio before we calculate.";
      }
    },
    sort: {
      event: "l4:sort",
      timeout: 180000,
      prompt: "Your turn! Sort all ten pairs into 1 to 1, 1 to 2, or 2 to 1, then tap Check",
      react: function (d) {
        if (!d || d.total == null) return "No wahala, you can try the sort again later.";
        if (d.correct === d.total) return "Perfect, all ten! Always read the mole ratio straight from the balanced equation.";
        if (d.correct >= 7) return "Well done, " + d.correct + " out of " + d.total + ". Check the reasons under the cards.";
        return "You got " + d.correct + " out of " + d.total + ". Look at the hydrogen ions and hydroxide or carbonate ions in each formula.";
      }
    },
    bench: {
      event: "l4:bench-done",
      timeout: 420000,
      prompt: "Your turn! Solve all three presets on the bench: HCl with NaOH, HCl with sodium carbonate, and NaOH with sulfuric acid",
      react: function () {
        return "Sharp work! Every time, the formula route and the mole route gave the exact same concentration.";
      }
    },
    pin: {
      event: "l4:pin",
      timeout: 120000,
      prompt: "Your turn! Tap the 1 to 1, 1 to 2, and 2 to 1 ratio pins",
      react: function () {
        return "See how the factor 2 moves between the top and bottom depending on which reactant needs two molecules.";
      }
    },
    zoom: {
      event: "l4:zoom",
      timeout: 150000,
      prompt: "Your turn! Switch pairs or tap Mix and Add Acid to watch the leftover particles",
      react: function () {
        return "That is why the mole ratio matters: particles only cancel in their exact equation ratio, and any extra sits left over.";
      }
    },
    bridge: {
      event: "l4:bridge",
      timeout: 180000,
      prompt: "Your turn! Answer the three Bridge steps to find the jerrycan strength",
      react: function (d) {
        return d && d.correct >= 3
          ? "Mystery clue unlocked! The jerrycan is nought point nought eight nought nought moles per cubic decimetre, five times weaker than Mama Sade wanted."
          : "Look at the green rings: C b equals nought point nought eight nought nought moles per cubic decimetre, which is three point two nought grams per cubic decimetre.";
      }
    },
    quiz: {
      event: "kit:quiz-done",
      timeout: 600000,
      prompt: "Answer all the quiz questions, or press Next to move on",
      react: function (d) {
        if (!d) return "Quiz complete!";
        if (d.score >= d.total - 2) return "Excellent, " + d.score + " out of " + d.total + "! You have mastered titration calculations.";
        if (d.score >= 8) return "Well done, " + d.score + " out of " + d.total + ". Read the explanations for any missed questions.";
        return "You scored " + d.score + " out of " + d.total + ". Revisit the worked examples, then try again.";
      }
    }
  },

  actions: {
    story: function (arg) { if (window.StudyScenes && StudyScenes.story) StudyScenes.story.beat(+arg); },
    open: function (arg) { var el = document.querySelector(arg); if (el && el.tagName === "DETAILS") el.open = true; },
    bench: function (arg) {
      var b = window.StudyScenes && StudyScenes.bench; if (!b) return;
      var p = String(arg).split(":");
      if (p[0] === "pair") b.setPair(p[1]);
      else if (p[0] === "stepF") b.stepFormula();
      else if (p[0] === "stepM") b.stepMoles();
      else if (p[0] === "check") b.check();
      else if (p[0] === "reset") b.reset();
      else if (p[0] === "hl") b.highlight(p[1] || null);
    },
    zoom: function (arg) {
      var z = window.StudyScenes && StudyScenes.zoom; if (!z) return;
      z.setMode(arg);
    },
    pin: function (arg) { if (window.L04 && L04.showPin) L04.showPin(+arg); },
    bridge: function (arg) { if (arg === "solve" && window.L04 && L04.solveBridge) L04.solveBridge(); }
  },

  script: [
    {
      title: "Welcome",
      steps: [
        {
          target: ".l-hero .display",
          cue: "Lesson 4 · Concentration",
          sparkle: true,
          say: "Welcome to Lesson 4! Today we turn Tobi's titre of twenty point zero zero cubic centimetres into the true strength of Mama Sade's jerrycan."
        },
        {
          target: "#objectives",
          cue: "Five goals today",
          say: "Our goals are simple: balance the equation, read the mole ratio, solve by the titration formula and by moles side by side, and convert to grams per cubic decimetre."
        }
      ]
    },
    {
      title: "Do Now",
      steps: [
        {
          target: "#donow-list",
          cue: "Your turn",
          wait: "donow",
          say: "Before we begin, wake up Lessons 1, 2, and 3 with these four quick Do Now cards."
        }
      ]
    },
    {
      title: "The Story",
      steps: [
        {
          target: "#story-stage",
          action: "story:0",
          cue: "Tobi's titre table",
          say: "We are back in the school chemistry lab. Tobi holds her titre table: twenty point zero zero cubic centimetres."
        },
        {
          target: { scene: "story", part: "uche" },
          action: "story:1",
          cue: "Uche's guess",
          say: "Uche thinks twenty means the liquid is twenty something strong. Let us hear what Mr Ayo says."
        },
        {
          target: { scene: "story", part: "ayo" },
          action: "story:2",
          cue: "Volume vs strength",
          say: "Mr Ayo reminds them: twenty cubic centimetres is a volume, not a strength. You need the acid concentration and the alkali volume too."
        },
        {
          target: { scene: "story", part: "board" },
          action: "story:3",
          cue: "The balanced equation",
          say: "He writes the equation on the board: H C l plus N a O H gives N a C l plus water. One acid cancels one alkali."
        },
        {
          target: "#story-stage",
          action: "story:5",
          cue: "Equal moles",
          say: "Now Tobi sees it: find the moles of acid added, and divide by the twenty-five point zero cubic centimetres of jerrycan alkali."
        }
      ]
    },
    {
      title: "Wonder Wall",
      steps: [
        {
          target: "#wall-wonder",
          cue: "Pin your prediction",
          wait: "note",
          say: "How would you turn a single burette volume into a concentration, and would sulfuric acid change the answer? Pin your thought to the Wonder Wall."
        }
      ]
    },
    {
      title: "Sort Game",
      steps: [
        {
          target: "#tt-sort",
          cue: "Sort the mole ratios",
          wait: "sort",
          say: "Now sort these ten acid and base pairs into 1 to 1, 1 to 2, or 2 to 1 acid to base."
        }
      ]
    },
    {
      title: "Virtual Bench",
      steps: [
        {
          target: "#method-cards",
          cue: "Four steps",
          say: "Here is our calculation bench. Follow the four method steps: choose the pair, load the titre, step both routes side by side, and convert to grams per cubic decimetre."
        },
        {
          target: { scene: "bench", part: "equationBoard" },
          action: "bench:pair:hcl-naoh",
          cue: "Equation on the wall board",
          say: "Look at the wall board behind the bench. It shows the balanced equation for the chosen pair."
        },
        {
          target: { scene: "bench", part: "ratioChips" },
          cue: "Mole ratio chip",
          say: "This ratio chip reminds you of n a to n b and which solution is the unknown."
        },
        {
          target: { scene: "bench", part: "panelFormula" },
          action: "bench:stepF",
          cue: "Formula route",
          say: "The left column builds the formula route: C a V a over C b V b equals n a over n b."
        },
        {
          target: { scene: "bench", part: "panelMoles" },
          action: "bench:stepM",
          cue: "Mole route",
          say: "The right column builds the mole route step by step: moles of known, mole ratio, then concentration."
        },
        {
          target: "#bench-stage",
          action: "bench:check",
          cue: "Your turn",
          wait: "bench",
          say: "Now it is your turn. Solve all three presets on the bench and tap Check for each one."
        }
      ]
    },
    {
      title: "Concepts",
      steps: [
        {
          target: "#lesson-video, #concepts",
          cue: "Watch the explainer",
          say: "Let us make sense of the maths. Watch the short explainer video here to see how the mole ratio controls every titration calculation."
        },
        {
          target: "#eq-titration",
          cue: "Master formula",
          say: "Memorise this master equation: C a V a over C b V b equals n a over n b, where a is always the acid and b is always the base."
        },
        {
          target: "#concept-warning",
          sparkle: true,
          cue: "Watch the 1 : 1 trap",
          say: "Careful! C a V a equals C b V b works only when the ratio is 1 to 1. For sulfuric acid with sodium hydroxide it is 1 over 2, and for hydrochloric acid with sodium carbonate it is 2 over 1."
        },
        {
          target: "#pos-explorer",
          cue: "Tap the ratio pins",
          wait: "pin",
          say: "Tap the three ratio pins in the explorer to compare 1 to 1, 1 to 2, and 2 to 1."
        }
      ]
    },
    {
      title: "Zoom",
      steps: [
        {
          target: { scene: "zoom", part: "tile" },
          action: "zoom:pair:h2so4-naoh",
          cue: "1 acid : 2 base",
          say: "In the 3D particle zoom, look at sulfuric acid with sodium hydroxide: every single acid molecule pairs with two alkali units."
        },
        {
          target: "#zoom-stage",
          action: "zoom:mix",
          cue: "Your turn",
          wait: "zoom",
          say: "Try mixing the particles, or add an extra acid unit to see what gets left over."
        }
      ]
    },
    {
      title: "Worked Examples",
      steps: [
        {
          target: "#ex1",
          cue: "Example 1 · Jerrycan",
          say: "Study Example 1 for the jerrycan: C b equals nought point one nought nought times twenty point zero zero divided by twenty-five point zero, giving nought point nought eight nought nought moles per cubic decimetre."
        },
        {
          target: "#ex2",
          cue: "Examples 2 and 3",
          say: "In Example 2, two H C l react with one sodium carbonate, so the factor 2 goes in the denominator when solving for C b. And in Example 3, one sulfuric acid needs two sodium hydroxide."
        }
      ]
    },
    {
      title: "The Bridge",
      steps: [
        {
          target: "#bridge-card",
          cue: "First clue",
          wait: "bridge",
          say: "Now solve the three Bridge steps to unlock our first solid number clue about Mama Sade's jerrycan."
        },
        {
          target: "#big-idea",
          sparkle: true,
          cue: "The big idea",
          say: "Here is the big idea: moles of the known times the equation's ratio gives moles of the unknown; divide by its volume to get its strength."
        }
      ]
    },
    {
      title: "Quiz & Reflection",
      steps: [
        {
          target: "#quiz-list",
          cue: "14 questions",
          wait: "quiz",
          say: "Test yourself with the twelve WAEC, NECO, and JAMB questions, plus two review questions from earlier lessons."
        },
        {
          target: "#reflect",
          cue: "Rate and recall",
          say: "Rate your five I can goals, complete the exit ticket, and try the Part A and Part B assignment at home. Well done today!"
        }
      ]
    }
  ]
};
