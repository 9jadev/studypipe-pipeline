/* Lesson 04 · StudyNarrator choreography (en-NG priority).
   Symbols and units are spelled out for natural Nigerian English classroom speech. */
window.NARRATION = {
  rate: 0.96,
  pitch: 1.01,

  waits: {
    donow: {
      event: "kit:donow", timeout: 180000,
      prompt: "Answer the Do Now cards in your head, reveal each one, and mark yourself",
      react: function (d) {
        if (!d) return "Nice warm-up. Let us step back onto the Oke-Ado stage.";
        return "Warm-up complete. Now let us see what Uncle Musa and Bola need from floodlight tower K.";
      }
    },
    note: {
      event: "kit:note", timeout: 120000,
      prompt: "Pin your prediction to the Wonder Wall, or tap one of the seed notes",
      react: function () { return "Pinned! Let us test your intuition with a quick sort before we measure."; }
    },
    sort: {
      event: "l4:sort", timeout: 180000,
      prompt: "Sort all ten cards into the three bins, then tap Check my sorting",
      react: function (d) {
        if (!d || d.total == null) return "You can retry the sort any time.";
        if (d.correct === d.total) return "Perfect! All ten tangent statements sorted cleanly.";
        return "You got " + d.correct + " out of " + d.total + ". Check the traps below, then let us open the Tangent-Kite lab.";
      }
    },
    bench: {
      event: "l4:bench-done", timeout: 300000,
      prompt: "Your turn! Record three distances on the Tangent-Kite bench and test the Pole G fifty-two degree preset",
      react: function () { return "Well done! Notice that K M and K N stayed equal at every distance, and angle M K N plus angle M O N always summed to one hundred and eighty degrees."; }
    },
    pin: {
      event: "l4:pin", timeout: 120000,
      prompt: "Your turn! Tap the external tangent-angle pins to see how the central and base angles respond",
      react: function () { return "Every time the external angle widens, the central angle shrinks by the exact same amount so their sum stays one hundred and eighty degrees."; }
    },
    bridge: {
      event: "l4:bridge", timeout: 180000,
      prompt: "Your turn! Answer the three steps to settle the floodlight duct lengths and pole G angles",
      react: function (d) {
        return d && d.correct
          ? "Blueprint verified! Both ducts are twenty-four metres, and pole G locks one hundred and twenty-eight degrees at O and sixty-four degrees at the chord."
          : "Review the reasons above: O K is always the hypotenuse opposite ninety degrees, and twin tangents from one point are always equal.";
      }
    },
    quiz: {
      event: "kit:quiz-done", timeout: 600000,
      prompt: "Work through the quiz questions, or tap Next to move on",
      react: function (d) {
        if (!d) return "Quiz complete!";
        if (d.score >= d.total - 2) return "Excellent work! You scored " + d.score + " out of " + d.total + ".";
        return "You scored " + d.score + " out of " + d.total + ". Read the full explanation on any question you missed.";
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
      else if (p[0] === "preset") b.preset(p[1]);
      else if (p[0] === "axis") b.toggleAxis(p[1] === "on");
      else if (p[0] === "chord") b.toggleChord(p[1] === "on");
      else if (p[0] === "record") b.record();
      else if (p[0] === "hl") b.highlight(p[1] || null);
    },
    zoom: function (arg) {
      var z = window.StudyScenes && StudyScenes.zoom; if (!z) return;
      var p = String(arg).split(":");
      if (p[0] === "sub") z.setSubMode(p[1]);
      else if (p[0] === "step") z.setStep(+p[1]);
      else if (p[0] === "reset") z.reset();
      else if (p[0] === "hl") z.highlight(p[1] || null);
    },
    pin: function (arg) { if (window.L04 && L04.showPin) L04.showPin(+arg, true); },
    bridge: function (arg) { if (window.L04 && L04.bridge && arg === "solve") L04.bridge.solve(); }
  },

  script: [
    {
      title: "Welcome & Do Now",
      steps: [
        {
          target: ".l-hero .display", cue: "Lesson 4", sparkle: true,
          say: "Welcome to Lesson 4 of Circle Theorems: tangents to a circle, radius perpendicularity, and equal tangents from an external point."
        },
        {
          target: ".l-hero .question", cue: "Guiding question",
          say: "Here is our guiding question. How long are the two floodlight cable ducts running from tower K to the stage rim, and why must both lengths match?"
        },
        {
          target: "#donow-list", cue: "Warm up", wait: "donow",
          say: "Start with four quick Do Now cards on Pythagoras, right-angle hypotenuse side congruence, quadrilateral angle sums, and tangents versus secants."
        }
      ]
    },
    {
      title: "The Story",
      steps: [
        {
          target: { scene: "story", part: "musa" }, action: "story:0", cue: "Tower K",
          say: "Back at the Oke-Ado Youth Centre circular stage. Uncle Musa stands beside floodlight tower K, twenty-six metres from centre peg O. Two armoured ducts must just skim the ten-metre rim at M and N."
        },
        {
          target: { scene: "story", part: "bola" }, action: "story:1", cue: "Bola's guess",
          say: "Bola squints at his clipboard. Because tower K looks angled towards the north fence, he guesses duct K M needs twenty-two metres and K N needs twenty-five metres."
        },
        {
          target: { scene: "story", part: "kemi" }, action: "story:2", cue: "90 degree corner",
          say: "Kemi holds up her set-square. Every tangent meets the radius at ninety degrees, she explains. Triangles O M K and O N K share the same twenty-six metre hypotenuse and ten-metre radius."
        },
        {
          target: { scene: "story", part: "olatunji" }, action: "story:3", cue: "Pole G (52°)",
          say: "Engineer Olatunji adds a second check: at spotlight pole G, both tangent rails meet at fifty-two degrees. Can we find the central angle M O N and chord angle G M N straight from geometry?"
        },
        {
          target: { scene: "story", part: "kemi" }, action: "story:4", cue: "Twin-tangent kite",
          say: "Inside the geometry studio, Kemi points to the blueprint. Once you see the twin-tangent kite, every side and angle falls straight out."
        }
      ]
    },
    {
      title: "Wonder Wall",
      steps: [
        {
          target: "#wall-wonder", cue: "Pin your idea", wait: "note",
          say: "Before we measure, pin your idea on the Wonder Wall. If an external tower sits tilted towards one fence, could one tangent to a circular stage ever be longer than the other?"
        }
      ]
    },
    {
      title: "Sort Game",
      steps: [
        {
          target: "#ct-sort", cue: "Facts vs traps",
          say: "Now classify ten statements about tangents into three bins: the tangent perpendicular to radius rule, equal tangents and kite symmetry, or false traps."
        },
        {
          target: "#ct-sort", cue: "Your turn", wait: "sort",
          say: "Your turn. Watch carefully for the classic exam traps about chords and the wrong hypotenuse, then tap Check my sorting."
        }
      ]
    },
    {
      title: "Tangent-Kite Lab",
      steps: [
        {
          target: "#method-cards", action: "bench:reset", cue: "Four steps",
          say: "Follow the four method cards on our interactive 2D Tangent-Kite lab. We will test the ninety-degree contact angle, vary distance O K, rotate K, and inspect the kite angles."
        },
        {
          target: { scene: "bench", part: "right-angle-M" }, action: "bench:preset:tower-k", cue: "90° at M",
          say: "Look at the right-angle square at contact point M. Radius O M meets tangent K M at ninety degrees, so O K is always the hypotenuse."
        },
        {
          target: { scene: "bench", part: "tangent-KM" }, action: "bench:record", cue: "Equal tangents",
          say: "At O K equals twenty-six metres and radius ten metres, Pythagoras gives K M equals twenty-four point zero metres, and K N matches at twenty-four point zero metres."
        },
        {
          target: { scene: "bench", part: "chord-MN" }, action: "bench:chord:on", cue: "Chord MN",
          say: "Toggle chord M N on. Because K M equals K N, triangle K M N is isosceles, and the symmetry axis O K cuts chord M N at ninety degrees."
        },
        {
          target: "#bench-stage", cue: "Your turn", wait: "bench",
          say: "Your turn! Drag external point K or use the slider and presets to record three distances, and be sure to test the Pole G fifty-two degree preset."
        },
        {
          target: "#expected", action: "open:#expected", cue: "Expected values",
          say: "Compare your table with the expected geometry values, then answer the five analysis questions before unlocking the model answers."
        }
      ]
    },
    {
      title: "Make Sense",
      steps: [
        {
          target: "#fact-perp", cue: "Tangent ⊥ radius",
          say: "Let us lock in the two theorems and their exact WAEC reasons. First: a tangent to a circle is perpendicular to the radius at the point of contact."
        },
        {
          target: "#fact-equal", cue: "Equal tangents",
          say: "Second: the lengths of two tangents drawn from an external point to a circle are equal, K M equals K N. Remember to quote that exact reason in WAEC."
        },
        {
          target: "#eq-tangent", cue: "Key equations",
          say: "Three equations handle almost every exam question: k equals the square root of d squared minus r squared, K M equals K N, and angle M K N plus angle M O N equals one hundred and eighty degrees."
        },
        {
          target: "#pos-explorer", action: "pin:1", cue: "Your turn", wait: "pin",
          say: "Your turn. Tap the external tangent-angle pins to inspect how forty, fifty-two, sixty-eight, and ninety degrees lock the central and base angles."
        }
      ]
    },
    {
      title: "RHS Proof Zoom",
      steps: [
        {
          target: "#zoom-stage", action: "zoom:step:1", cue: "Step 1: Right angles",
          say: "Now watch the formal RHS congruence proof step by step. Step 1: tangent perpendicular to radius locks angle O M K equals angle O N K equals ninety degrees."
        },
        {
          target: "#zoom-stage", action: "zoom:step:2", cue: "Step 2: Shared O K",
          say: "Step 2: join O M, O N, and O K. Both triangles share hypotenuse O K and have equal radii O M equals O N."
        },
        {
          target: "#zoom-stage", action: "zoom:step:3", cue: "Step 3: RHS proved", sparkle: true,
          say: "Step 3: therefore triangle O M K is congruent to triangle O N K by RHS, proving K M equals K N and that O K bisects both end angles."
        },
        {
          target: "#zoom-stage", action: "zoom:sub:isosceles", cue: "Isosceles △KMN",
          say: "Switch to Isosceles mode to see chord M N and the equal base angles K M N and K N M."
        }
      ]
    },
    {
      title: "Worked Examples",
      steps: [
        {
          target: ["#ex1", "#ex2"], action: "zoom:reset", cue: "Examples 1 & 2",
          say: "Work through Examples 1 and 2 on paper first. Example 1 calculates the twenty-four metre floodlight ducts; Example 2 unlocks the central, base, and radius-chord angles from fifty-two degrees."
        },
        {
          target: ["#ex3", "#ex4"], cue: "Examples 3 & 4",
          say: "Example 3 links twin tangents to a major-arc circumference angle, and Example 4 solves the classic JAMB inscribed-circle triangle perimeter by pairing equal tangents from each corner."
        }
      ]
    },
    {
      title: "Solving the Mystery",
      steps: [
        {
          target: "#bridge-steps", action: "bench:preset:tower-k", cue: "Settle the blueprint", wait: "bridge",
          say: "Now settle the Oke-Ado blueprint mystery. Answer all three steps to confirm the floodlight ducts from tower K and the angles at spotlight pole G."
        }
      ]
    },
    {
      title: "Quiz & Reflection",
      steps: [
        {
          target: "#quiz-list", cue: "WAEC & JAMB Quiz", wait: "quiz",
          say: "Test yourself with the twelve WAEC, NECO, and JAMB questions plus two review cards from Lesson 3. Every option gives an immediate explanation."
        },
        {
          target: "#reflect", cue: "Reflect & assign", sparkle: true,
          say: "Rate your confidence on each goal, complete the exit ticket and blank-page recall, and tackle the home investigation and thirty-mark paper. Ready for Lesson 5: the Alternate Segment Theorem!"
        }
      ]
    }
  ]
};
