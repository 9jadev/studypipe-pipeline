window.LESSON = {
  number: 4, total: 7,
  title: "Acid Radicals I <em>gases from acid</em>",
  question: "What does a fizzing test tube actually prove — and how do we identify the gas that leaves it?",
  heroArt: "CO₂ · SO₂ · H₂S",
  heroArtSmall: "Four observations for every gas.",
  objectives: [
    { n: "01", text: "Describe the tests for CO₃²⁻/HCO₃⁻, SO₃²⁻ and S²⁻ using dilute acid." },
    { n: "02", text: "Identify the ten common gases from colour, odour, moist litmus and a confirmatory test." },
    { n: "03", text: "Choose a drying agent and a collection method for each gas, with a reason." },
    { n: "04", text: "Explain why a dry gas cannot change litmus." },
    { n: "05", text: "Calculate the mass and volume of a gas evolved from a known mass of solid." }
  ],
  meta: [{ c: "var(--amber)", t: "L1 Predict" }, { c: "var(--teal)", t: "L3 Toxic gases" }, { c: "var(--ok)", t: "L4 Gas table" }, { c: "var(--warn)", t: "L5 Gas bench" }, { c: "var(--pink)", t: "L7 Air quality" }],
  timetable: [["0–5", "Do Now"], ["5–15", "Story & Wonder"], ["15–45", "Sort + bench"], ["45–50", "Movement break"], ["50–65", "Make sense & zoom"], ["65–80", "Examples, Bridge, quiz"]],
  story: {
    beats: [
      { who: "zainab", set: "lab", caption: "The treatment powder fizzes.", text: "It is doing something. Is that good?" },
      { who: "chidi", set: "lab", caption: "Chidi's shortcut.", text: "Fizzing means carbon dioxide. Carbon dioxide is harmless. The powder is fine." },
      { who: "eze", set: "lab", caption: "Mr Eze slows him down.", text: "Fizzing means a gas. Which gas? We test it. And carbon dioxide is not harmless if it comes from a powder that is supposed to purify water." },
      { who: "zainab", set: "market", caption: "The drainage smells of bad eggs.", text: "This one smells like a bad egg." },
      { who: "eze", set: "lab", caption: "Hydrogen sulphide.", text: "That is hydrogen sulphide. It is toxic. Waft it, do not breathe it. And notice: the gas tests use moist litmus, because a dry gas cannot make ions." },
      { who: "chidi", set: "lab", caption: "Four observations.", text: "So I need more than one observation for every gas? Effervescence, colour and odour, moist litmus, and the confirmatory test." }
    ]
  },
  wonder: {
    prompt: "A gas is colourless and smells of nothing. What tests would you run before you call it carbon dioxide?",
    seeds: ["Limewater goes milky (Zainab)", "Does it relight a splint? (Chidi)", "Moist litmus first (Mr Eze)", "Could it be hydrogen? (Audu)"]
  },
  sort: {
    intro: "Which gas is this? Use the confirmatory observation, not the smell alone.",
    bins: [{ id: "co2", label: "CO₂" }, { id: "so2", label: "SO₂" }, { id: "h2s", label: "H₂S" }],
    items: [
      { id: "g1", name: "turns limewater milky; colourless and odourless", bin: "co2", why: "CO₂." },
      { id: "g2", name: "turns limewater milky; smells of burning matches", bin: "so2", why: "SO₂." },
      { id: "g3", name: "turns acidified dichromate orange → green", bin: "so2", why: "SO₂ is a reducing agent." },
      { id: "g4", name: "blackens lead(II) ethanoate paper", bin: "h2s", why: "Black PbS." },
      { id: "g5", name: "rotten-egg smell", bin: "h2s", why: "H₂S." },
      { id: "g6", name: "decolourises acidified KMnO₄", bin: "so2", why: "SO₂." },
      { id: "g7", name: "turns moist blue litmus faintly red only", bin: "co2", why: "A weak acid gas." },
      { id: "g8", name: "turns moist blue litmus red, then bleaches it", bin: "so2", why: "SO₂." },
      { id: "g9", name: "gives a yellow sulphur deposit with acidified dichromate", bin: "h2s", why: "H₂S." },
      { id: "g10", name: "is produced when dilute acid is added to a carbonate", bin: "co2", why: "CO₂." }
    ]
  },
  bench: {
    mode: "gases", key: "gas", modeLabel: "Gases",
    intro: "Add dilute HCl to a carbonate, a sulphite and a sulphide. Collect the gas and make four observations.",
    samples: [{ id: "co2", label: "CO₂" }, { id: "so2", label: "SO₂" }, { id: "h2s", label: "H₂S" }],
    reagents: null, excess: false,
    hint: "Effervescence, colour and odour, moist litmus, and the confirmatory test. Four observations, not one.",
    method: [
      { h: "Generate the gas", p: "Dilute HCl on carbonate, sulphite or sulphide." },
      { h: "Moist litmus first", p: "A dry gas cannot form H⁺ or OH⁻ ions." },
      { h: "Confirm it", p: "Limewater, acidified dichromate or lead ethanoate." },
      { h: "Dry and collect", p: "Choose the drying agent and the delivery method." }
    ],
    columns: ["Gas test", "Observation", "Inference"],
    expected: "<p><strong>CO₂:</strong> vigorous effervescence; colourless, odourless; moist blue litmus faintly red; limewater milky, then clear in excess; no effect on acidified KMnO₄ or K₂Cr₂O₇.</p><p><strong>SO₂:</strong> effervescence; colourless, smell of burning matches; moist blue litmus red then bleached; acidified K₂Cr₂O₇ orange → green; acidified KMnO₄ decolourised; limewater milky, then clear.</p><p><strong>H₂S:</strong> effervescence; colourless, rotten-egg smell; moist blue litmus faintly red; lead(II) ethanoate paper black; acidified K₂Cr₂O₇ green with a yellow sulphur deposit.</p>",
    questions: [
      { q: "Why must the litmus be moist?", a: "Litmus changes colour because of H⁺ or OH⁻ ions in water. A dry gas cannot form them." },
      { q: "Why does limewater turn milky and then clear?", a: "CO₂ forms insoluble CaCO₃; excess CO₂ forms soluble Ca(HCO₃)₂." },
      { q: "How does SO₂ differ from CO₂ with acidified dichromate?", a: "SO₂ reduces orange dichromate to green Cr³⁺; CO₂ has no effect." },
      { q: "Why is H₂S dangerous even at low concentration?", a: "It is toxic and can deaden the sense of smell; work in a fume cupboard and waft." },
      { q: "Which drying agent would you choose for NH₃, and why not concentrated H₂SO₄?", a: "Quicklime; concentrated H₂SO₄ reacts with the alkali to form ammonium sulphate." }
    ]
  },
  concepts: {
    definitions: [
      { t: "Gas test", d: "identifying a gas by its physical properties and a confirmatory reaction." },
      { t: "Effervescence", d: "the rapid production of bubbles of gas." },
      { t: "Drying agent", d: "a substance that removes water vapour without reacting with the gas." },
      { t: "Upward / downward delivery", d: "collecting a gas lighter / denser than air by displacing air." }
    ],
    equations: [
      { eq: "CO₃²⁻ + 2H⁺ → CO₂(g) + H₂O", note: "carbonate" },
      { eq: "HCO₃⁻ + H⁺ → CO₂(g) + H₂O", note: "hydrogencarbonate" },
      { eq: "SO₃²⁻ + 2H⁺ → SO₂(g) + H₂O", note: "sulphite" },
      { eq: "S²⁻ + 2H⁺ → H₂S(g)", note: "sulphide" },
      { eq: "CO₂ + Ca(OH)₂ → CaCO₃(s) + H₂O", note: "limewater milky" },
      { eq: "CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂", note: "clears in excess" }
    ],
    callout: "Every gas needs four observations: effervescence, colour and odour, moist litmus, and the confirmatory test. A dry gas cannot change litmus because it cannot form H⁺ or OH⁻ ions.",
    table: {
      head: ["Gas", "Colour / odour", "Moist litmus", "Confirmatory test"],
      rows: [
        ["CO₂", "colourless, odourless", "faintly red", "limewater milky, then clear"],
        ["SO₂", "colourless, burning matches", "red then bleached", "dichromate orange → green"],
        ["H₂S", "colourless, rotten egg", "faintly red", "lead ethanoate paper black"],
        ["NH₃", "colourless, pungent", "red → blue", "white fumes with HCl"],
        ["Cl₂", "greenish-yellow, choking", "red then bleached", "starch-iodide blue-black"]
      ]
    },
    pins: [
      { n: "CO₂", d: "Limewater milky, then clear; no effect on dichromate or permanganate." },
      { n: "SO₂", d: "Burning-match smell; dichromate green; permanganate decolourised." },
      { n: "H₂S", d: "Rotten egg; black lead ethanoate; yellow sulphur with dichromate." },
      { n: "NH₃", d: "Moist red litmus blue; white fumes with concentrated HCl; dry with quicklime." },
      { n: "Cl₂", d: "Greenish-yellow; bleaches moist litmus; starch-iodide blue-black." }
    ]
  },
  zoom: { intro: "Watch CO₂ build CaCO₃ in limewater, SO₂ reduce dichromate, and H₂S blacken lead ethanoate.", modes: [{ id: "gas", label: "CO₂ in limewater" }, { id: "dichromate", label: "SO₂ with dichromate" }] },
  examples: [
    { title: "Example 1 · Mass of carbon dioxide", q: "2.00 g of pure CaCO₃ is treated with excess dilute HCl. Find the mass of CO₂. (CaCO₃ = 100, CO₂ = 44)", steps: ["<code>n = 2.00 ÷ 100 = 0.0200 mol</code>", "Ratio 1:1, so n(CO₂) = 0.0200 mol.", "<code>m = 0.0200 × 44 = 0.880 g</code>"], answer: "Answer: 0.880 g." },
    { title: "Example 2 · Volume at s.t.p.", q: "Find the volume of the CO₂ in Example 1 at s.t.p. (1 mol = 22.4 dm³)", steps: ["<code>V = n × 22.4</code>", "<code>V = 0.0200 × 22.4 = 0.448 dm³</code>", "<code>0.448 × 1000 = 448 cm³</code>"], answer: "Answer: 0.448 dm³ = 448 cm³." },
    { title: "Example 3 · Drying and collection", q: "Choose a drying agent and a collection method for ammonia, and explain each choice.", steps: ["Ammonia is alkaline and reacts with concentrated H₂SO₄, so quicklime is used.", "Ammonia is lighter than air (Mr 17), so it is collected by upward delivery.", "Fused CaCl₂ is not used because it forms CaCl₂·8NH₃."], answer: "Answer: quicklime; upward delivery." },
    { title: "Example 4 · Deducing an anion from gas tests", q: "A solid gives a colourless gas with dilute HCl. The gas smells of burning matches and turns acidified dichromate green. Name the anion.", steps: ["The smell and the dichromate colour change identify SO₂.", "SO₂ comes from a sulphite with acid.", "The anion is SO₃²⁻."], answer: "Answer: sulphite, SO₃²⁻." }
  ],
  bridge: {
    title: "Explain the fizz and the smell",
    intro: "Use the four observations. Do not accept “fizzing means CO₂” without a test.",
    rows: [
      { label: "C · fizzing with acid, gas turns limewater milky", options: ["Carbonate, CO₂", "Sulphide, H₂S", "Nitrate, NO₂"], answer: "Carbonate, CO₂", hint: "Limewater is the confirmatory test." },
      { label: "B · rotten-egg smell, blackens lead ethanoate", options: ["Sulphide, H₂S", "Carbonate, CO₂", "Sulphite, SO₂"], answer: "Sulphide, H₂S", hint: "Black PbS." },
      { label: "Cleaning agent · choking gas, dichromate green", options: ["Sulphite, SO₂", "Carbonate, CO₂", "Chloride, Cl₂"], answer: "Sulphite, SO₂", hint: "SO₂ is a reducing agent." },
      { label: "Which gas needs quicklime as its drying agent?", options: ["NH₃", "CO₂", "H₂S"], answer: "NH₃", hint: "Concentrated H₂SO₄ reacts with ammonia." }
    ],
    verdict: "<p><strong>Verdict:</strong> C is a carbonate — the “treatment powder” is chalk, not a purifier. B contains sulphide from the anaerobic drainage. The cleaning agent contains a sulphite.</p>"
  },
  bigIdea: "A gas is identified by a set of observations, not by the fact that it fizzes.",
  reflect: {
    icans: ["I can name the gas from each acid reaction.", "I can give four observations for a gas.", "I can choose a drying agent.", "I can choose a collection method.", "I can calculate the mass and volume of a gas."],
    exit: { q: "1.00 g of CaCO₃ is treated with excess HCl. Find the moles of CO₂ evolved.", a: "<code>n = 1.00 ÷ 100 = 0.0100 mol</code>; ratio 1:1, so n(CO₂) = 0.0100 mol." },
    recall: ["the three acid gases", "four observations for a gas", "the gas table for five gases", "two drying-agent rules", "two collection rules", "why moist litmus is used"]
  },
  assignment: {
    partA: "With adult supervision, put a spoonful of baking soda in a cup, add a little vinegar, and hold a piece of moist blue litmus paper in the gas (do not inhale). If available, bubble the gas through cloudy limewater. Do not use bleach, ammonia or any unknown chemical.",
    partB: [
      { q: "Complete the gas tests table for CO₂, SO₂ and H₂S: colour, odour, moist litmus and confirmatory test.", marks: 4, a: "CO₂: colourless, odourless, faintly red, limewater milky (1); SO₂: burning matches, red then bleached, dichromate green (1); H₂S: rotten egg, faintly red, lead ethanoate black (1); all four observations in each row (1)." },
      { q: "Describe what is seen when dilute HCl is added to a carbonate, a sulphite and a sulphide.", marks: 4, a: "Carbonate: CO₂, limewater milky (1); sulphite: SO₂, choking, dichromate green (1); sulphide: H₂S, rotten egg, lead ethanoate black (1); gas must be tested, not just smelled (1)." },
      { q: "State a suitable drying agent for NH₃, H₂S, CO₂ and Cl₂, with one reason for the ammonia choice.", marks: 4, a: "NH₃ quicklime (1), because H₂SO₄ reacts and CaCl₂ forms CaCl₂·8NH₃ (1); H₂S fused CaCl₂ or silica gel (1); CO₂ and Cl₂ concentrated H₂SO₄ (1)." },
      { q: "State the collection method for NH₃, CO₂, H₂ and Cl₂, with a reason for each.", marks: 4, a: "NH₃ upward (less dense) (1); CO₂ downward (denser) (1); H₂ upward (1); Cl₂ downward (1)." },
      { q: "2.00 g of CaCO₃ is treated with excess HCl. Find the mass and volume of CO₂ at s.t.p. (CaCO₃ = 100, CO₂ = 44, 1 mol = 22.4 dm³)", marks: 4, a: "<code>n = 2.00 ÷ 100 = 0.0200 mol</code> (1); ratio 1:1 (1); <code>m = 0.0200 × 44 = 0.880 g</code> (1); <code>V = 0.0200 × 22.4 = 0.448 dm³</code> (1)." },
      { q: "A solid gives a choking gas with HCl; the gas turns dichromate green and limewater milky. Identify the anion.", marks: 4, a: "SO₂ (1); choking smell and dichromate green (1); sulphite (1); limewater alone is shared with CO₂ (1)." },
      { q: "Explain why moist litmus is used and why a dry gas may give no colour change.", marks: 3, a: "Litmus needs H⁺ or OH⁻ ions (1); moist litmus supplies water (1); a dry gas cannot form the ions (1)." },
      { q: "State three safety rules for testing H₂S and SO₂.", marks: 3, a: "Fume cupboard or ventilation (1); waft, never inhale (1); tube mouth away from face and wash hands (1)." }
    ]
  },
  teacher: "<p><strong>80-minute timetable:</strong> 0–5 Do Now · 5–15 Story & Wonder · 15–45 Sort + bench · <strong>45–50 movement break</strong> · 50–65 Make sense & zoom · 65–80 Examples, Bridge, quiz.</p><p><strong>Competences:</strong> L1 predict the gas; L3 H₂S and SO₂ are toxic; L4 gas table, equation, observation; L5 virtual gas bench; L7 air quality.</p><p><strong>Support:</strong> a four-observation card. <strong>Stretch:</strong> balance the dichromate–SO₂ equation.</p>",
  narration: {
    script: [
      { title: "Do Now", steps: [{ target: "#donow", cue: "Four cards", say: "Answer from memory, then reveal. The links take you back to Lesson 3." }] },
      { title: "The Story", steps: [{ target: "#story", cue: "The fizzing powder", say: "The treatment powder fizzes. Chidi says carbon dioxide, so it is harmless. Mr Eze says: test the gas, then decide." }] },
      { title: "The Bench", steps: [{ target: "#practical", cue: "Four observations", say: "Generate the gas, test moist litmus, then confirm with limewater, dichromate or lead ethanoate. Four observations, not one." }] },
      { title: "Make Sense", steps: [{ target: "#concepts", cue: "Drying and collection", say: "Quicklime for ammonia, fused CaCl₂ for H₂S, concentrated H₂SO₄ for CO₂. Upward delivery for light gases, downward for dense ones." }] },
      { title: "Examples and Bridge", steps: [{ target: "#examples", cue: "Show every line", say: "Calculate the mass and volume of CO₂, then explain the fizz and the rotten-egg smell." }] },
      { title: "Quiz and Reflect", steps: [{ target: "#quiz", cue: "Twelve questions", say: "Twelve questions with instant feedback, then rate yourself and take the paper home." }] }
    ]
  }
};
