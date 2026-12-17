/* ==========================================================
   StudyPipe — Welcome Hub guided tour · Qualitative Analysis
   Nigerian English (en-NG) first. Read by assets/js/narrator.js (window.NARRATION).
   Chapters: Welcome · The 3D Bench · The Case File · Journey · Explorer · Mastery.
   ========================================================== */
(function () {
  "use strict";
  document.querySelectorAll(".combo-tab[data-combo]").forEach(function (n) {
    n.addEventListener("click", function () { document.dispatchEvent(new CustomEvent("hub:tab", { detail: { combo: n.getAttribute("data-combo") } })); });
  });

  function lab() { return window.StudyLab; }

  window.NARRATION = {
    rate: 0.95,
    pitch: 1.02,

    actions: {
      labmode: function (m) { if (lab()) lab().setMode(m); },
      labrun: function () { if (lab()) lab().run(); },
      labreset: function () { if (lab()) lab().reset(); },
      combo: function (k) { var t = document.querySelector('.combo-tab[data-combo="' + k + '"]'); if (t) t.click(); },
      myth: function (i) {
        var cards = document.querySelectorAll("#myths .myth-card");
        cards.forEach(function (c, k) { var on = k === +i; c.classList.toggle("is-flipped", on); c.setAttribute("aria-expanded", on ? "true" : "false"); });
      }
    },

    waits: {
      "hub-lab": {
        event: "lab:result", timeout: 90000,
        prompt: "Your turn! Choose a sample and a mode, then run the test.",
        filter: function (d) { return d && d.observation; },
        react: function (d) {
          if (!d) return { say: "No wahala. You can play with the bench any time. Let's keep going." };
          return { say: "Good. You saw: " + d.observation + ". Now ask yourself: is that a clue, or is it a confirmation?", target: "#lab-readouts", sparkle: true, cue: "Observation recorded" };
        }
      },
      "explorer-tab": {
        event: "hub:tab", timeout: 60000,
        prompt: "Your turn! Tap one of the other graphic tabs.",
        filter: function (d) { return d && d.combo; },
        react: function () { return { say: "Good. Now slide along the graphic and watch the reading change.", target: "#combo-slider", cue: "Slide along" }; }
      }
    },

    script: [
      {
        title: "Welcome",
        steps: [
          { target: ".hero-title", cue: "The rusty sachet", sparkle: true,
            say: "Welcome! In this seven-lesson unit we find out what is really inside Mallam Audu's sachet water, and whether Mama Ngozi's honey is genuine. The tool is qualitative analysis: naming the invisible ions in a sample, and proving it." },
          { target: ".hero-meta", cue: "7 lessons · 5 benches",
            say: "You have seven lessons of about eighty minutes, five practical benches and one organic bench, eighty-four quiz questions and seven thirty-mark papers. Everything works offline." }
        ]
      },
      {
        title: "The 3D Bench",
        steps: [
          { target: "#lab", action: "labmode:preliminary", cue: "The analysis bench",
            say: "This is the analysis bench. It has a rack of test tubes, dropper bottles, a burner with a nichrome wire, a filter funnel and a gas jar. Drag sideways to turn it." },
          { target: "#lab-readouts", cue: "Five samples",
            say: "The five samples are A to E: the borehole, the drainage, the white powder, the rival sachet and the well. Choose a sample, then run the test." },
          { target: "#lab-readouts", action: "labmode:cations-basic", cue: "Two alkalis",
            say: "In the cation mode, sodium hydroxide and aqueous ammonia are added in drops and then in excess. The drops tell you a precipitate formed. The excess tells you whether it dissolves." },
          { target: "#lab-readouts", action: "labmode:anions", cue: "Acidify first",
            say: "In the anion mode, barium chloride and silver nitrate are used. But first we acidify, because a white precipitate is not sulphate until it survives hydrochloric acid." },
          { target: "#lab-readouts", action: "labmode:gases", cue: "Four observations",
            say: "In the gas mode, every gas needs four observations: effervescence, colour and odour, moist litmus, and the confirmatory test." },
          { target: "#lab .lab-ctrl-common", cue: "Try it yourself",
            say: "Your turn. Choose a sample and a mode, then run the test.",
            wait: "hub-lab" }
        ]
      },
      {
        title: "The Case File",
        steps: [
          { target: "#mystery .section-title", cue: "The case", sparkle: true,
            say: "Every lesson closes one piece of one case: the rusty sachet at Mallam Audu's factory." },
          { target: ".mystery-narrative", cue: "Sabon Gari, Kaduna",
            say: "The sachets stain reddish-brown, the water tastes of metal, and three children fell ill. Chidi thinks clear means pure. Mister Eze says: do not taste, do not guess — make the ion show itself, then prove it." },
          { target: ".clues", cue: "Four clues",
            say: "Look at the clues: a brown film, a rotten-egg smell, a white treatment powder, and a clear rival sachet that passes every test." },
          { target: ".case-card", cue: "Case File #RUSTY-SACHET",
            say: "We open the case in Lesson 1, find the first cation clue in Lesson 2, confirm lead in Lesson 3, and close the file in Lesson 7." },
          { target: ".stats", cue: "Why it matters",
            say: "Qualitative analysis is a practical-paper staple, and the core skill is evidence, not guessing." }
        ]
      },
      {
        title: "Journey",
        steps: [
          { target: "#journey .section-title", cue: "Seven lessons",
            say: "Seven lessons take you from appearance and solubility, through the two alkalis, the amphoteric three, the acid gases, precipitation and the brown ring, the organic side, and finally a full unknown." },
          { target: ".lessons", cue: "Each lesson",
            say: "Each lesson opens with a Do Now, then a 3D story, a sort game, a virtual bench, a zoom, worked examples and a twelve-question quiz." },
          { target: ".thread-note", cue: "Spaced retrieval",
            say: "Every Do Now pulls cards from earlier lessons, so the ideas come back before you need them again." }
        ]
      },
      {
        title: "Explorer",
        steps: [
          { target: "#explorer .section-title", cue: "Four graphics",
            say: "Four graphics preview the whole unit: flame and dry heat, the cation matrix, the anion decision tree and the gas cards." },
          { target: "#combo-curve", action: "combo:flame", cue: "Flame colours",
            say: "Start with the flame colours. Sodium is golden-yellow, potassium lilac, calcium brick-red, copper blue-green and barium apple-green. A dirty wire can carry sodium and turn every flame yellow." },
          { target: "#combo-curve", action: "combo:cations", cue: "Cation matrix",
            say: "The cation matrix reminds you that the excess result and the confirmatory test are where the marks are." },
          { target: "#combo-slider", cue: "Your turn",
            say: "Your turn. Tap another tab and slide along the graphic.",
            wait: "explorer-tab" }
        ]
      },
      {
        title: "Mastery",
        steps: [
          { target: "#master .section-title", cue: "Six outcomes",
            say: "By the end you can read the evidence, fingerprint the cations, test the anions and gases, read the organic side, calculate from the bench, and write the report." },
          { target: "#archetypes", cue: "Six calculations",
            say: "Six calculation archetypes run through the unit: moles from a precipitate, mass of an ion, percentage purity, water of crystallisation, Ksp, and a mixture by difference." },
          { target: "#myths", action: "myth:0", cue: "Three myths",
            say: "Three myths to bury: clear means pure; a white precipitate names the ion; and the observation is the inference." },
          { target: ".finale", cue: "Begin",
            say: "When you are ready, begin Lesson 1. The case file opens with five samples on a bench." }
        ]
      }
    ]
  };
})();
