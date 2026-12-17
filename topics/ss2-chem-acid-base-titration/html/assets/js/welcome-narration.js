/* ==========================================================
   StudyPipe — Welcome Hub guided tour · Acid–Base Titration
   Nigerian English (en-NG) first. Read by assets/js/narrator.js (window.NARRATION).
   3D targets use { lab: "<part>" } → window.StudyLab.rect()/highlight() (welcome-lab.js).
   Parts: rack, tubeAcid, tubeAlkali, tubeWater, dropper · burette, tap, jet, meniscus, flask, tile,
          pipette, filler, washBottle, funnel, bottle, clamp.
   Actions: "labmode:<indicator|titrate|curve>", "labind:<mo|pp>", "labdrop", "labadd:<cm3>", "labdrip",
            "labrun:<reading>", "labreset", "labtitrate" (titrate mode, methyl orange, fresh burette), "labcurve:<reading>", "combo:<ranges|curve|converter|meniscus>",
            "comboslide:<0..1>", "myth:<i>".
   Waits: hub-lab (lab:result: a learner dropped indicator or stopped a titration),
          explorer-tab (hub:tab).
   Chapters: Welcome · The 3D Lab (indicators) · The 3D Lab (titration) · Mystery Case File · Journey ·
             Explorer · Mastery · Method.
   Symbols are spelled out in every `say` for the TTS engine.
   Story numbers (02-lesson.md): 25.0 cm³ of jerrycan liquid, 0.100 mol dm⁻³ HCl, end-point 20.00 cm³,
   0.00200 mol, 0.0800 mol dm⁻³, 90.0 % pure.
   ========================================================== */
(function () {
  "use strict";

  // The explorer tabs do not emit events themselves, so the tour listens to their clicks here.
  document.querySelectorAll(".combo-tab[data-combo]").forEach(function (n) {
    n.addEventListener("click", function () { document.dispatchEvent(new CustomEvent("hub:tab", { detail: { combo: n.getAttribute("data-combo") } })); });
  });

  function spoken(x) { return String(x).replace("-", "minus ").replace(".", " point "); }
  function lab() { return window.StudyLab; }

  window.NARRATION = {
    rate: 0.95,
    pitch: 1.02,

    actions: {
      labmode: function (m) { if (lab()) lab().setMode(m); },
      labind: function (i) { if (lab()) lab().setIndicator(i); },
      labdrop: function () { if (lab()) lab().dropIndicator(); },
      labadd: function (v) { if (lab()) lab().add(parseFloat(v) || 1); },
      labdrip: function () { if (lab()) lab().drip(); },
      labrun: function (v) { if (lab()) lab().runTo(parseFloat(v) || 0); },
      labreset: function () { if (lab()) lab().resetBench(); },
      labtitrate: function () { if (lab()) { lab().setMode("titrate"); lab().setIndicator("mo"); lab().resetBench(); } },
      labcurve: function (v) { if (lab()) { lab().setMode("curve"); lab().resetBench(); lab().runTo(parseFloat(v) || 23); } },
      combo: function (k) {
        var t = document.querySelector('.combo-tab[data-combo="' + k + '"]');
        if (t) t.click();
      },
      comboslide: function (u) {
        var s = document.getElementById("combo-slider");
        if (!s) return;
        s.value = Math.round((parseFloat(u) || 0.5) * 1000);
        s.dispatchEvent(new Event("input", { bubbles: true }));
      },
      myth: function (i) {
        var cards = document.querySelectorAll("#myths .myth-card");
        var n = parseInt(i, 10);
        cards.forEach(function (c, k) {
          var on = k === n;
          c.classList.toggle("is-flipped", on);
          c.setAttribute("aria-expanded", on ? "true" : "false");
        });
      }
    },

    waits: {
      "hub-lab": {
        event: "lab:result", timeout: 90000,
        prompt: "Your turn! Drop indicator in the tubes, or add acid from the burette.",
        filter: function (d) { return !d.byTour && (d.tubes || (d.final != null && d.V > 0)); },
        react: function (d) {
          if (!d) return { say: "No wahala. You can play with the bench any time. Let's keep going." };
          if (d.tubes) {
            return d.ind === "mo"
              ? { say: "Good. Methyl orange is red in the acid, but yellow in both the alkali and the water. One indicator is a clue, not a measurement.", target: "#lab-readouts", sparkle: true, cue: "Red, yellow, yellow" }
              : { say: "Good. Phenolphthalein turns pink only in the alkali. Acid and water are both colourless, so again we need a second clue.", target: "#lab-readouts", sparkle: true, cue: "Pink only in alkali" };
          }
          if (d.atEndpoint) return { say: "Well done! The first permanent colour change came at " + spoken(d.final.toFixed(2)) + " cubic centimetres. Within one drop of the exact twenty point zero zero.", target: "#lab-readouts", sparkle: true, cue: "Titre " + d.final.toFixed(2) + " cm³" };
          if (d.overshot) return { say: "Oh dear, you overshot. The flask is already past the end-point, so the titre would be too high. Tap refill and reset, and slow down near nineteen and a half.", target: "#lab-readouts", cue: "Overshot" };
          return { say: "The flask is still " + d.colour + " at " + spoken(d.final.toFixed(2)) + " cubic centimetres. Keep adding, and go drop by drop near twenty.", target: "#lab-readouts", cue: d.final.toFixed(2) + " cm³" };
        }
      },
      "explorer-tab": {
        event: "hub:tab", timeout: 60000,
        prompt: "Your turn! Tap one of the other graphic tabs.",
        filter: function (d) { return d.combo !== "meniscus"; },
        react: function (d) {
          if (!d) return { say: "No problem. You can try the other graphics later." };
          return { say: "Good. Now slide along the graphic and watch the readings change.", target: "#combo-slider", cue: "Slide along" };
        }
      }
    },

    script: [
      {
        title: "Welcome",
        steps: [
          { target: ".hero-title", cue: "The jerrycan mystery", sparkle: true,
            say: "Welcome! In this six-lesson unit we find out what is really inside Mama Sade's unlabelled jerrycan. Titration is a favourite in the WAEC and NECO practical papers, and the calculations come up in JAMB too." },
          { target: ".hero-meta", cue: "6 lessons · 3 practicals",
            say: "You have six lessons of about eighty minutes each, three practicals and three calculation benches, seventy-two quiz questions and six thirty-mark papers. Everything works offline." }
        ]
      },
      {
        title: "The 3D Lab: indicators",
        steps: [
          { target: "#lab", action: "labmode:indicator", cue: "Live 3D lab",
            say: "This is Mister Ayo's titration bench. It has three modes: indicator, titrate and curve. Drag sideways to turn it. We start with the indicator rack." },
          { target: { lab: "rack" }, cue: "Three unlabelled tubes",
            say: "Three test tubes: dilute hydrochloric acid, sodium hydroxide solution, and plain distilled water. Nobody tastes anything in a laboratory. We let colour do the talking." },
          { target: { lab: "dropper" }, action: "labind:mo", cue: "Methyl orange",
            say: "This is the indicator bottle. An indicator is a dye that wears a different coat in acid and in alkali. First choose methyl orange." },
          { target: "#lab-readouts", action: "labdrop", cue: "Two drops in each",
            say: "Now two drops go into each tube in turn. Watch the colours appear: they come from the model, never from a trick." },
          { target: "#lab-readouts", cue: "Red, yellow, yellow",
            say: "Methyl orange is red in the acid, but yellow in both the alkali and the water. So it cannot tell those two apart. We need a second indicator." },
          { target: { lab: "tubeAlkali" }, action: "labind:pp", cue: "Phenolphthalein",
            say: "Switch to phenolphthalein. It will be pink only in the alkali." },
          { target: "#lab-readouts", action: "labdrop", cue: "Pink only in alkali",
            say: "Pink in the alkali, colourless in the acid and in the water. A colour tells us which side of neutral a liquid is on. It does not tell us how strong." },
          { target: "#ctrl-indicator", cue: "Try it yourself",
            say: "Your turn. Choose an indicator and drop it into the tubes.",
            wait: "hub-lab" }
        ]
      },
      {
        title: "The 3D Lab: titration",
        steps: [
          { target: { lab: "burette" }, action: "labtitrate", cue: "50 cm³ burette",
            say: "Now we titrate. This is a fifty cubic centimetre burette. The scale reads downwards, from zero at the top, and we read to the nearest nought point nought five." },
          { target: { lab: "flask" }, cue: "25.0 cm³ in the flask",
            say: "Underneath, a conical flask on a white tile. It holds twenty-five point zero cubic centimetres of the jerrycan liquid, with two drops of methyl orange, which is why it is yellow." },
          { target: { lab: "pipette" }, cue: "Bulb pipette and filler",
            say: "That twenty-five was measured with this bulb pipette and its rubber filler. Never pipette by mouth!" },
          { target: { lab: "meniscus" }, cue: "Read the bottom",
            say: "Always read the bottom of the curved surface, the meniscus, with your eye level with it." },
          { target: { lab: "tap" }, action: "labrun:19", cue: "Run to 19 cm³",
            say: "The burette holds hydrochloric acid, nought point one nought nought moles per cubic decimetre. Open the tap and run it quickly to about nineteen cubic centimetres. The flask is still yellow." },
          { target: { lab: "jet" }, action: "labrun:19.9", cue: "Slow down",
            say: "Now slow right down. Close to the end-point we add the acid drop by drop, swirling all the time." },
          { target: "#lab-readouts", action: "labrun:20.02", cue: "Yellow to orange", sparkle: true,
            say: "There! The first permanent colour change, yellow to orange. The titre is twenty point zero zero cubic centimetres. That means nought point nought nought two nought nought moles of acid neutralised the alkali in the flask." },
          { target: "#ctrl-titrate", action: "labreset", cue: "Your turn to titrate",
            say: "Your turn. Add acid from the burette, quickly at first, then drop by drop, and stop at the first permanent colour change.",
            wait: "hub-lab" }
        ]
      },
      {
        title: "Mystery Case File",
        steps: [
          { target: "#mystery .section-title", cue: "The case", sparkle: true,
            say: "Every lesson closes one piece of one case: the jerrycan at Mama Sade's soap works." },
          { target: ".mystery-narrative", cue: "Bodija, Ibadan",
            say: "Mama Sade's soap came out soft and greasy. She says her bag of caustic soda pellets is lying, although it says pure. Uche thinks a colour change means the liquid is neutral. Mister Ayo says: do not taste, do not guess, measure." },
          { target: ".clues", cue: "Four clues",
            say: "Look at the clues: soft, greasy soap; a bag marked pure; three bottles with no labels; and indicators that turn different colours in each." },
          { target: ".case-card", cue: "Case File #JERRYCAN",
            say: "We open the case in Lesson 1, find the first clue in Lesson 4, the core reveal in Lesson 5, and close the file in Lesson 6." },
          { target: ".stats", cue: "Why it matters",
            say: "Titration appears in the WAEC and NECO practical papers, and the mole ratio is the core skill behind every question." }
        ]
      },
      {
        title: "Your Lesson Journey",
        steps: [
          { target: "#journey .lessons", cue: "6 lessons",
            say: "Here is your journey: six lessons, from a colour in a test tube to a verdict on the pellets." },
          { target: '.lesson[data-lesson="1"]', cue: "Lessons 1 and 2",
            say: "Lesson 1 sorts the three bottles with indicators. Lesson 2 makes a standard solution by weighing exactly and filling to the mark." },
          { target: '.lesson[data-lesson="3"]', cue: "Lessons 3 and 4",
            say: "Lesson 3 is the titration practical itself. Lesson 4 turns a titre into the strength of the jerrycan, for one to one, one to two and two to one reactions." },
          { target: '.lesson[data-lesson="5"]', cue: "Lessons 5 and 6",
            say: "Lesson 5 is the core reveal: purity, mixtures and Mama Kemi's vinegar. Lesson 6 is the practical clinic, where we judge faults and give the verdict." },
          { target: ".thread-note", cue: "Spaced retrieval",
            say: "Every lesson starts with a Do Now that brings back ideas from earlier lessons, so nothing is forgotten." }
        ]
      },
      {
        title: "Explorer",
        steps: [
          { target: "#explorer .explorer", action: "combo:ranges", cue: "Indicator ranges",
            say: "These four graphics preview the unit. The first shows four indicators against pH. Methyl orange turns near pH three to four, and phenolphthalein near pH eight to ten." },
          { target: "#combo-curve", action: "comboslide:0.7", cue: "pH 9.8",
            say: "Slide the marker to a high pH: phenolphthalein is now pink, litmus is blue, and methyl orange is yellow. Each dye has its own narrow band." },
          { target: "#combo-curve", action: "labcurve:23", cue: "The titration curve", sparkle: true,
            say: "This is the titration curve: pH against the volume of acid added. It falls slowly, then drops off a cliff at twenty cubic centimetres, the equivalence point. The pink ring is the live dot from the burette in the 3D lab." },
          { target: ".combo-info", cue: "Choose by the cliff",
            say: "An indicator suits a pair of solutions when its colour band lies inside that steep drop. With ethanoic acid the equivalence point is slightly alkaline, so phenolphthalein is the right choice." },
          { target: "#combo-curve", action: "combo:converter", cue: "Converter",
            say: "The converter shows the same solution counted in grams per cubic decimetre and moles per cubic decimetre. They differ only by the molar mass. For caustic soda, nought point four zero zero moles per cubic decimetre is sixteen point zero grams per cubic decimetre." },
          { target: "#combo-curve", action: "combo:meniscus", cue: "Meniscus reader",
            say: "And the meniscus reader. Look from above and you read too low. Look from below and you read too high. Only with your eye level with the meniscus do you read the true value." },
          { target: "#combo-tabs", cue: "Try a tab",
            say: "Your turn. Tap another tab.",
            wait: "explorer-tab" }
        ]
      },
      {
        title: "Mastery",
        steps: [
          { target: "#master .outcomes", cue: "6 outcomes",
            say: "By the end of Lesson 6 you will master these six skills, from sorting acids and alkalis to judging the errors in a practical." },
          { target: "#archetypes", cue: "6 calculation types",
            say: "Almost every number question is one of these six types: moles from mass, concentration, dilution, the titration formula, the moles method, and percentage purity. Every step has a note under it." },
          { target: ".formula-strip", cue: "6 key formulas",
            say: "And here are the formulas to carry into the exam hall: n equals m over M, C equals n over V, rho equals C times M, C one V one equals C two V two, the titration formula, and percentage purity." },
          { target: "#myths", action: "myth:0", cue: "Myth 1 busted",
            say: "First myth: the end-point is the same as neutral pH seven. No! The end-point is where your indicator turns. The equivalence point is where the amounts match the equation." },
          { target: "#myths", action: "myth:1", cue: "Myth 2 busted",
            say: "Second myth: always rinse the conical flask with the solution you are titrating. No! Rinse the burette and the pipette with their own solutions, but the flask only with distilled water." },
          { target: "#myths", action: "myth:2", cue: "Myth 3 busted",
            say: "Third myth: a bigger titre always means a stronger sample. It depends which solution is in the burette. Check where each solution is before you reason." }
        ]
      },
      {
        title: "Method",
        steps: [
          { target: "#method .loop", cue: "How every lesson works",
            say: "Every lesson follows the same loop: wonder, investigate, make sense, apply, then reflect. And there is a movement break at forty-five minutes." },
          { target: ".finale", cue: "Start Lesson 1", sparkle: true,
            say: "You are ready! Tap Start Lesson 1, and let's find out what is in Mama Sade's jerrycan." }
        ]
      }
    ]
  };
})();
