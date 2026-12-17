/* Lesson 06 · StudyNarrator choreography: Errors, Precautions & the Practical Clinic (en-NG). 28 steps. */
window.NARRATION = {
  rate: 0.96,
  pitch: 1.01,

  waits: {
    donow: {
      event: "kit:donow", timeout: 120000,
      prompt: "Your turn! Answer the four Do Now cards and mark yourself",
      react: function () {
        return "Good. Now let us step into the school chemistry lab, where Tobi and Uche have different titres for the exact same solutions.";
      }
    },
    note: {
      event: "kit:note", timeout: 120000,
      prompt: "Your turn! Pin one idea on the Wonder Wall: which errors make the answer too high, and which are harmless?",
      react: function () {
        return "Pinned. Keep that prediction in mind as we test every fault on the clinic bench.";
      }
    },
    sort: {
      event: "l06:sort", timeout: 180000,
      prompt: "Your turn! Sort all ten faults into Titre too high, Titre too low, or No effect, then Check",
      react: function (d) {
        if (!d || d.total == null) return "No wahala, you can revisit the sort cards any time.";
        if (d.correct === d.total) return "Perfect, all ten! You already know which way every fault pushes the titre.";
        if (d.correct >= 7) return "Well done, " + d.correct + " out of " + d.total + ". Check the one-line reasons under the cards.";
        return "You got " + d.correct + " out of " + d.total + ". Remember: a wet flask changes no moles, while a wet burette dilutes the acid.";
      }
    },
    bench: {
      event: "l06:bench-done", timeout: 360000,
      prompt: "Your turn! Predict, Run and Record at least five different faults on the clinic bench",
      react: function () {
        return "Sharp work! Look at the dot plot below the bench: every fault pushes your calculated concentration above or below the dashed zero point zero eight zero zero line.";
      }
    },
    pin: {
      event: "l06:pin", timeout: 120000,
      prompt: "Your turn! Tap the fault pins to compare each titre and past-tense precaution",
      react: function () {
        return "Notice how every precaution is written in the past tense and states the exact reason.";
      }
    },
    zoom: {
      event: "l06:zoom", timeout: 150000,
      prompt: "Your turn! Move the eye Above, Level and Below, or switch on the Air bubble and Wet wall",
      react: function () {
        return "See how looking from above makes you read low, while looking from below makes you read high. Eye level is the only true reading.";
      }
    },
    bridge: {
      event: "l06:bridge", timeout: 180000,
      prompt: "Your turn! Answer the four verdict and indicator questions for Mama Sade",
      react: function (d) {
        return d && d.correct >= 3
          ? "Case closed! Weigh four point four four grams of pellets for every four point zero zero grams needed, and check each batch by titration."
          : "Almost there. Read the explanations in green: four point zero zero divided by zero point nine zero zero gives four point four four grams.";
      }
    },
    quiz: {
      event: "kit:quiz-done", timeout: 600000,
      prompt: "Answer all the quiz questions, or press Next to move on",
      react: function (d) {
        if (!d) return "Quiz complete!";
        if (d.score >= d.total - 2) return "Excellent work, " + d.score + " out of " + d.total + "! You are ready for the WAEC practical hall.";
        if (d.score >= 8) return "Well done, " + d.score + " out of " + d.total + ". Read the explanations for the ones you missed.";
        return "You scored " + d.score + " out of " + d.total + ". Revisit the fault table and worked examples, then try again.";
      }
    }
  },

  actions: {
    story: function (arg) { if (window.StudyScenes && StudyScenes.story) StudyScenes.story.beat(+arg); },
    open: function (arg) { var el = document.querySelector(arg); if (el && el.tagName === "DETAILS") el.open = true; },
    bench: function (arg) {
      var b = window.StudyScenes && StudyScenes.bench; if (!b) return;
      var p = String(arg).split(":");
      if (p[0] === "fault") b.setFault(p[1]);
      else if (p[0] === "run") b.run();
      else if (p[0] === "read") b.read();
      else if (p[0] === "record") b.record();
      else if (p[0] === "reset") b.reset();
    },
    zoom: function (arg) {
      var z = window.StudyScenes && StudyScenes.zoom; if (!z) return;
      var p = String(arg).split(":");
      if (p[0] === "eye") z.setEye(parseFloat(p[1]));
      else if (p[0] === "bubble") z.setBubble(p[1] === "true");
      else if (p[0] === "wet") z.setWet(p[1] === "true");
      else if (p[0] === "flush") z.flush();
      else if (p[0] === "reset") z.reset();
    },
    pin: function (arg) {
      if (window.L06 && L06.showPin) L06.showPin(+arg, true);
    }
  },

  script: [
    {
      title: "Welcome",
      steps: [
        {
          target: ".l-hero h1",
          say: "Welcome to Lesson six, our final lesson in Acid Base Titration. Today we diagnose practical errors, write WAEC precautions in the past tense, and deliver Mama Sade's final verdict.",
          sparkle: true
        },
        {
          target: "#objectives",
          cue: "Five practical goals",
          say: "Here are your five goals: predict error directions, write past-tense precautions, calculate percentage uncertainty, complete a full practical layout, and advise Mama Sade."
        }
      ]
    },
    {
      title: "Do Now",
      steps: [
        {
          target: "#donow-list",
          cue: "Tap to reveal answers",
          say: "First, a quick five-minute Do Now from earlier lessons: purity formula, flask rinsing, mole ratio, and methyl orange colour.",
          wait: "donow"
        }
      ]
    },
    {
      title: "The Story",
      steps: [
        {
          target: "#story-stage",
          action: "story:0",
          say: "Look at the school lab. Tobi's titre is twenty point zero zero cubic centimetres, but Uche got twenty-two point two zero for the exact same solutions."
        },
        {
          target: "#story-stage",
          action: "story:1",
          say: "Uche admits his burette was wet because he rinsed it with water to make it clean."
        },
        {
          target: "#story-stage",
          action: "story:2",
          say: "Mr Ayo explains: water inside the burette dilutes the acid, so more volume is needed, making the titre too big and the calculated concentration too high."
        },
        {
          target: "#story-stage",
          action: "story:3",
          say: "Tobi asks what else can go wrong: an air bubble in the jet, a wet pipette, parallax from reading above, or overshooting the end-point."
        },
        {
          target: "#story-stage",
          action: "story:4",
          say: "Now we visit Mama Sade in Bodija. Her pellets are ninety point zero per cent pure, so she must weigh more, not guess by hand."
        },
        {
          target: "#story-stage",
          action: "story:5",
          say: "Four point four four grams for every four point zero zero grams needed, weighed on a scale. And in the exam hall, show every line of working."
        }
      ]
    },
    {
      title: "Wonder Wall",
      steps: [
        {
          target: "#wonder",
          cue: "Pin your idea",
          say: "Before we test the faults, pin one idea on the Wonder Wall: which errors push the answer up, which pull it down, and which do no harm?",
          wait: "note"
        }
      ]
    },
    {
      title: "Sort Game",
      steps: [
        {
          target: "#sort",
          cue: "Sort all ten faults",
          say: "Time for the Sort Game. Group these ten lab habits into Titre too high, Titre too low, or No effect, then tap Check.",
          wait: "sort"
        }
      ]
    },
    {
      title: "Virtual Bench",
      steps: [
        {
          target: "#bench-stage",
          action: "bench:fault:bubble",
          say: "Welcome to the Practical Clinic bench. Let us inspect the burette jet first. When an air bubble is trapped in the jet, it escapes during the run and inflates the reading."
        },
        {
          target: { scene: "bench", part: "bubble" },
          cue: "Watch the jet bubble",
          say: "See that bubble in the jet? Always fill the jet and remove the bubble before taking your initial reading."
        },
        {
          target: { scene: "bench", part: "funnel" },
          action: "bench:fault:funnelLeft",
          cue: "Remove the funnel",
          say: "If the funnel is left in the top of the burette, drops fall in during the run, so the scale drops less than the volume delivered."
        },
        {
          target: { scene: "bench", part: "eye" },
          action: "bench:fault:parallax",
          cue: "Eye level matters",
          say: "And watch the eye marker near the meniscus. Looking from above or below shifts where the liquid bottom lines up with the scale."
        },
        {
          target: "#bench-stage",
          action: "bench:fault:wetBurette",
          cue: "Predict, Run, Record",
          say: "Now it is your turn. Choose at least five different faults, predict the direction each time, then tap Run and Record.",
          wait: "bench"
        },
        {
          target: "#graph-card",
          cue: "Compare with true C",
          say: "Look at the live dot plot. Every recorded fault sits above or below the dashed zero point zero eight zero zero line, except a clean run."
        }
      ]
    },
    {
      title: "Concepts",
      steps: [
        {
          target: "#concepts",
          say: "In Make Sense, remember the two golden rules. A wet conical flask does not change the moles pipetted in, so it does no harm. A wet burette dilutes the acid, so it does."
        },
        {
          target: "#props-table",
          cue: "Past-tense precautions",
          say: "Study the comparison table. Every WAEC precaution must be written in the past tense and state the reason why it was done."
        },
        {
          target: "#pos-explorer",
          action: "pin:1",
          cue: "Tap each fault pin",
          say: "Use the Fault Explorer to inspect the exact numbers for each fault, including the wet burette reading of twenty-two point two zero cubic centimetres.",
          wait: "pin"
        }
      ]
    },
    {
      title: "Zoom",
      steps: [
        {
          target: "#zoom-stage",
          action: "zoom:eye:0.9",
          say: "Let us zoom right into the burette meniscus. With the eye above the meniscus, the line of sight hits higher on the scale, so you read low."
        },
        {
          target: { scene: "zoom", part: "jet" },
          action: "zoom:bubble:true",
          cue: "Flush the jet",
          say: "You can also switch on the air bubble in the jet or the wet film on the glass wall. Try moving the eye and flushing the jet yourself.",
          wait: "zoom"
        }
      ]
    },
    {
      title: "Worked Examples",
      steps: [
        {
          target: "#ex1",
          action: "open:#ex1 details",
          say: "In Worked Example one, we trace Uche's wet burette step by step: twenty-two point two two two cubic centimetres gives zero point zero eight eight nine moles per cubic decimetre, eleven point one per cent too high."
        },
        {
          target: "#ex2",
          action: "open:#ex2 details",
          say: "Worked Example two gives Mama Sade's mass: four point zero zero divided by zero point nine zero zero equals four point four four grams of pellets."
        },
        {
          target: "#ex3",
          action: "open:#ex3 details",
          say: "Worked Example three walks through a full six-step WAEC titration layout, and Example four shows why a larger titre gives a smaller percentage uncertainty."
        }
      ]
    },
    {
      title: "The Bridge",
      steps: [
        {
          target: "#bridge",
          cue: "Deliver the verdict",
          say: "Now let us close the case for Mama Sade and check your indicator choices for carbonate and ethanoic acid titrations.",
          wait: "bridge"
        },
        {
          target: "#big-idea",
          say: "Remember the Big Idea: measure, repeat, show the working, and say which way each error pushes the answer.",
          sparkle: true
        }
      ]
    },
    {
      title: "Quiz & Reflection",
      steps: [
        {
          target: "#quiz",
          cue: "Test yourself",
          say: "Finish the fourteen-question quiz, then rate your confidence on the five I-can statements and try the thirty-mark home paper.",
          wait: "quiz"
        }
      ]
    }
  ]
};
