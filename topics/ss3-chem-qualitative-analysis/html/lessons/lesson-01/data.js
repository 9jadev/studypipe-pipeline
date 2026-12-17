window.LESSON = {
  number: 1, total: 7,
  title: "The Case File Opens <em>preliminary tests</em>",
  question: "What can we learn about a sample before we add a single drop of reagent — and what can we never learn that way?",
  heroArt: "A · B · C · D · E",
  heroArtSmall: "Five samples. One bench. Evidence, not guesses.",
  objectives: [
    { n: "01", text: "Define qualitative analysis, observation and inference, and explain why they are recorded separately." },
    { n: "02", text: "Describe the preliminary examination: appearance, smell (wafted), solubility, flame test and action of heat." },
    { n: "03", text: "Use solubility rules to decide what stays on the filter paper and what passes into the filtrate." },
    { n: "04", text: "Read flame colours and hot/cold oxide colours as clues to the metal." },
    { n: "05", text: "Calculate the water of crystallisation of a hydrated salt from a heating experiment." }
  ],
  meta: [
    { c: "var(--amber)", t: "L1 Critical thinking" },
    { c: "var(--pink)", t: "L2 Local context" },
    { c: "var(--teal)", t: "L3 Safety" },
    { c: "var(--ok)", t: "L4 Tables & symbols" },
    { c: "var(--warn)", t: "L5 Virtual bench" }
  ],
  timetable: [["0–5", "Do Now"], ["5–15", "Story & Wonder"], ["15–45", "Sort + bench"], ["45–50", "Movement break"], ["50–65", "Make sense & zoom"], ["65–80", "Examples, Bridge, quiz"]],
  story: {
    beats: [
      { who: "zainab", set: "market", caption: "Mallam Audu's sachet factory, Sabon Gari, Kaduna.", text: "Papa, look at this. It was clear yesterday. Today it has a rust stain." },
      { who: "audu", set: "market", caption: "The factory yard.", text: "The machine is clean. The water is clear when it leaves the borehole. Maybe the sachet film is bad." },
      { who: "chidi", set: "market", caption: "Chidi has a theory.", text: "Clear means pure. And this white powder in the sack is just powder. What else can it be?" },
      { who: "eze", set: "lab", caption: "The school chemistry laboratory.", text: "Clear only means the liquid does not colour the light. It says nothing about what is dissolved. We must make the ions show themselves." },
      { who: "zainab", set: "lab", caption: "Five samples on the bench.", text: "Borehole, drainage, treatment powder, rival sachet, well near the dump. A to E." },
      { who: "eze", set: "lab", caption: "Mr Eze's rule.", text: "Before any reagent, look, waft, dissolve, heat, flame. Write what you see. Do not write what you hope." }
    ]
  },
  wonder: {
    prompt: "Without tasting anything, what could the look, smell, solubility, flame and behaviour on heating tell you about these five samples — and what could they never prove?",
    seeds: ["The brown stain means iron (Zainab)", "A white powder could be anything (Chidi)", "The powder dissolves only partly, so it is a mixture (Audu)", "A flame colour can name a metal, but which metal? (Mr Eze)"]
  },
  sort: {
    intro: "Sort each clue by what it can point to. Some clues are not enough on their own.",
    bins: [{ id: "transition", label: "Transition metal" }, { id: "group", label: "Group 1 or 2 metal" }, { id: "notenough", label: "Not enough on its own" }],
    items: [
      { id: "s1", name: "a blue solid or blue solution", bin: "transition", why: "Cu²⁺ is blue in solution." },
      { id: "s2", name: "a pale green solid", bin: "transition", why: "Fe²⁺ salts are pale green." },
      { id: "s3", name: "a yellow-brown solid", bin: "transition", why: "Fe³⁺ salts are yellow-brown." },
      { id: "s4", name: "a brick-red flame", bin: "group", why: "Ca²⁺ gives brick-red." },
      { id: "s5", name: "a golden-yellow flame", bin: "group", why: "Na⁺ gives golden-yellow." },
      { id: "s6", name: "a lilac flame", bin: "group", why: "K⁺ gives lilac." },
      { id: "s7", name: "an apple-green flame", bin: "group", why: "Ba²⁺ gives apple-green." },
      { id: "s8", name: "a white solid that dissolves completely", bin: "notenough", why: "Many salts are white and soluble." },
      { id: "s9", name: "a white residue on the filter paper", bin: "notenough", why: "Many insoluble salts are white." },
      { id: "s10", name: "a colourless solution with no flame colour", bin: "notenough", why: "Most ions are colourless and give no useful flame." }
    ]
  },
  bench: {
    mode: "preliminary", key: "sample", modeLabel: "Preliminary",
    intro: "A white powder, a dark liquid and three clear liquids. Use appearance, smell, solubility, flame and dry heat before any wet test.",
    samples: [{ id: "a", label: "A borehole" }, { id: "b", label: "B drainage" }, { id: "c", label: "C powder" }, { id: "d", label: "D control" }, { id: "e", label: "E well" }, { id: "f", label: "F hydrate" }],
    reagents: null, excess: false,
    hint: "Record the observation first. A flame colour or a brown film is a clue, not a confirmation.",
    method: [
      { h: "Look and waft", p: "Record colour, state and any odour. Waft; never inhale." },
      { h: "Dissolve and filter", p: "Add water, stir, filter. Keep the filtrate and the residue." },
      { h: "Clean wire, flame", p: "Dip the wire in concentrated HCl, then the sample, then the flame." },
      { h: "Heat a small portion", p: "Use a dry hard-glass tube; note the hot and cold residue colours." }
    ],
    columns: ["Test", "Observation", "Inference"],
    expected: "<p><strong>A:</strong> colourless liquid, no smell, mixes completely, no useful flame, faint brown film on evaporation. <em>Water with a little iron; not proof.</em></p><p><strong>B:</strong> dark, oily, rotten-egg smell, no useful flame, blackens a little on heating. <em>Polluted water; sulphur and possibly copper or lead; needs wet tests.</em></p><p><strong>C:</strong> white powder, odourless, partly dissolves, brick-red flame, white residue hot and cold. <em>A calcium salt; probably a carbonate or an insoluble calcium compound.</em></p><p><strong>D:</strong> clear, no smell, no residue, no flame. <em>The control; no preliminary clue.</em></p><p><strong>E:</strong> clear, faint earthy smell, white residue on evaporation. <em>Dissolved salts; nitrate suspected only after the brown-ring test.</em></p><p><strong>F:</strong> white crystals, dissolves, colourless droplets condense on the cool wall on heating, white powder left. <em>A hydrated salt; the water of crystallisation can be calculated.</em></p>",
    questions: [
      { q: "Which samples were indistinguishable by appearance alone, and why does that matter?", a: "A, D and E are all clear liquids. Appearance alone cannot separate them, so a wet test is needed. Clarity is not purity." },
      { q: "Why is a flame test not a confirmatory test?", a: "A dirty wire can carry sodium and turn every flame yellow, and a strong colour can mask a weaker one. A flame is supporting evidence; a unique wet test confirms." },
      { q: "What does the brown film on A suggest, and what test would you do next?", a: "Iron(II) oxidising to iron(III) on standing. Next, test with NaOH and NH₃, and confirm Fe²⁺ with K₃[Fe(CN)₆]." },
      { q: "Why does the residue stay on the filter paper while the salt passes through?", a: "The residue is insoluble in water; the salt is soluble, so it passes into the filtrate." },
      { q: "What does the heating of F prove about the original crystals?", a: "It is a hydrate: water of crystallisation is driven off, leaving the anhydrous salt. The mass loss gives x." }
    ]
  },
  concepts: {
    definitions: [
      { t: "Qualitative analysis", d: "identifying the substances present, without measuring how much." },
      { t: "Observation", d: "what you see, smell or hear, for example “a white precipitate formed”." },
      { t: "Inference", d: "the ion, gas or substance that the observation suggests, for example “Ca²⁺ may be present”." },
      { t: "Cation / anion", d: "a positive ion / a negative ion." },
      { t: "Precipitate / filtrate / residue", d: "an insoluble solid formed in solution / the liquid that passes the filter paper / the solid left on it." },
      { t: "Hydrated salt", d: "a crystal with water of crystallisation built in; heating leaves the anhydrous salt." }
    ],
    equations: [
      { eq: "MgSO₄·7H₂O(s) → MgSO₄(s) + 7H₂O(g)", note: "water of crystallisation driven off by heat" },
      { eq: "CuSO₄·5H₂O(s) → CuSO₄(s) + 5H₂O(g)", note: "blue hydrate to white anhydrous salt" },
      { eq: "2FeSO₄(s) → Fe₂O₃(s) + SO₂(g) + SO₃(g)", note: "strong heating of iron(II) sulphate" }
    ],
    callout: "Preliminary tests narrow the field. They never confirm an ion; confirmation needs a wet test with a known result.",
    table: {
      head: ["Test", "What it can tell you", "What it cannot tell you"],
      rows: [
        ["Colour", "Cu²⁺ (blue), Fe²⁺ (pale green), Fe³⁺ (yellow-brown)", "the anion, or the concentration"],
        ["Solubility", "soluble salt versus insoluble residue", "which ions are in the filtrate"],
        ["Flame", "a clue to the metal (Na, K, Ca, Cu, Ba)", "a confirmation; impurities mask colours"],
        ["Dry heat", "hydrate, carbonate, nitrate, hot/cold oxide colour", "the exact salt without a wet test"]
      ]
    },
    pins: [
      { n: "A", d: "clear, leaves a brown film — iron oxidation suspected; test with NaOH/NH₃." },
      { n: "B", d: "dark and smells of rotten eggs — sulphide; cations need wet tests." },
      { n: "C", d: "white, partly soluble, brick-red flame — a calcium salt." },
      { n: "D", d: "clear control — no preliminary clue; use it to judge contamination." },
      { n: "E", d: "clear, white residue — dissolved salts; nitrate needs the brown ring." },
      { n: "F", d: "white hydrate — water of crystallisation can be calculated." }
    ]
  },
  zoom: {
    intro: "Two zooms: water leaving a hydrate lattice, and a metal ion exciting electrons in a flame.",
    modes: [{ id: "hydrate", label: "Hydrate lattice" }, { id: "flame", label: "Flame colour" }]
  },
  examples: [
    { title: "Example 1 · Molar mass and percentage water of MgSO₄·7H₂O",
      q: "Find the molar mass of MgSO₄·7H₂O and the percentage by mass of water. (MgSO₄ = 120, H₂O = 18)",
      steps: ["<code>M(MgSO₄) = 24 + 32 + 4 × 16 = 24 + 32 + 64 = 120 g mol⁻¹</code>", "<code>M(7H₂O) = 7 × 18 = 126 g mol⁻¹</code>", "<code>M(MgSO₄·7H₂O) = 120 + 126 = 246 g mol⁻¹</code>", "<code>% water = (126 ÷ 246) × 100 = 51.2 %</code>"],
      answer: "Answer: 246 g mol⁻¹; 51.2 % water." },
    { title: "Example 2 · Finding x from a heating experiment",
      q: "4.92 g of MgSO₄·xH₂O leaves 2.40 g of anhydrous MgSO₄. Find x.",
      steps: ["<code>m(H₂O) = 4.92 − 2.40 = 2.52 g</code>", "<code>n(MgSO₄) = 2.40 ÷ 120 = 0.0200 mol</code>", "<code>n(H₂O) = 2.52 ÷ 18 = 0.140 mol</code>", "<code>x = 0.140 ÷ 0.0200 = 7.0</code>", "Formula: MgSO₄·7H₂O."],
      answer: "Answer: x = 7." },
    { title: "Example 3 · A solubility deduction",
      q: "5.00 g of a mixture of NaCl and CaCO₃ leaves 0.80 g of dry residue. Find the mass and percentage of NaCl.",
      steps: ["<code>m(NaCl) = 5.00 − 0.80 = 4.20 g</code>", "<code>% NaCl = (4.20 ÷ 5.00) × 100 = 84.0 %</code>", "The residue is CaCO₃, which is insoluble; the filtrate contains NaCl."],
      answer: "Answer: 4.20 g NaCl, 84.0 %; residue 0.80 g CaCO₃." },
    { title: "Example 4 · Reading a flame and a residue",
      q: "A white solid gives a brick-red flame; on strong heating it gives CO₂ and a white residue that stays white when cold. Deduce what you can.",
      steps: ["Brick-red flame → Ca²⁺ present.", "Gas turns limewater milky → CO₂, so a carbonate is present.", "White residue hot and cold → CaO, not ZnO or PbO, which change colour. The sample is likely CaCO₃."],
      answer: "Answer: calcium carbonate; a wet test is still needed before “confirmed”." }
  ],
  bridge: {
    title: "Classify the five samples on the evidence board",
    intro: "Use only the preliminary evidence. If a sample needs a wet test, choose “needs a wet test”.",
    rows: [
      { label: "A · borehole", options: ["Calcium salt", "Iron clue, needs a wet test", "Clean control"], answer: "Iron clue, needs a wet test", hint: "Clear, but leaves a brown film." },
      { label: "B · drainage", options: ["Clean control", "Polluted, needs cation tests", "Pure sodium chloride"], answer: "Polluted, needs cation tests", hint: "Dark, oily, rotten-egg smell." },
      { label: "C · powder", options: ["Calcium salt", "Copper salt", "Clean control"], answer: "Calcium salt", hint: "White, partly soluble, brick-red flame." },
      { label: "D · control", options: ["Calcium salt", "Iron clue", "Clean control"], answer: "Clean control", hint: "Clear, no residue, no flame." },
      { label: "E · well", options: ["Clean control", "Dissolved salts, needs the brown ring", "Calcium salt"], answer: "Dissolved salts, needs the brown ring", hint: "Clear, white residue on evaporation." }
    ],
    verdict: "<p><strong>Verdict:</strong> preliminary tests have narrowed the field. A is an iron clue; B is polluted; C is a calcium salt; D is the control; E carries dissolved salts. No ion is confirmed yet.</p>"
  },
  bigIdea: "Preliminary tests tell you where to look, not what is there. The next step is a wet test with a known result.",
  reflect: {
    icans: ["I can separate an observation from an inference.", "I can use the solubility rules.", "I can name the flame colour of the common metals.", "I can describe the action of heat on a hydrated salt.", "I can calculate x in a hydrate."],
    exit: { q: "3.00 g of a hydrate leaves 1.80 g of anhydrous salt of molar mass 120 g mol⁻¹. Find the moles of water lost.", a: "<code>m(H₂O) = 3.00 − 1.80 = 1.20 g</code>, then <code>n(H₂O) = 1.20 ÷ 18 = 0.0667 mol</code>." },
    recall: ["definition of qualitative analysis", "observation versus inference", "three solubility rules", "four flame colours", "what happens when a hydrate is heated", "one heating and one smelling precaution"]
  },
  assignment: {
    partA: "With an adult, place small samples of table salt, sugar, chalk dust, baking soda and detergent on clean saucers. Record appearance and solubility; waft any smell; heat a tiny amount on a metal spoon held with a cloth, away from the face. Do not taste, do not heat unknown or lead-containing materials, and wash your hands.",
    partB: [
      { q: "Define qualitative analysis and explain the difference between an observation and an inference, with one example.", marks: 4, a: "Qualitative analysis identifies substances present without measuring how much (1). An observation is what is seen, smelled or heard (1); an inference is the ion or substance it suggests (1); confirmation needs a unique test (1)." },
      { q: "State what is in the filtrate and the residue for: (a) NaCl + AgCl; (b) KNO₃ + BaSO₄; (c) NaCl + CaCO₃; (d) KNO₃ + PbSO₄.", marks: 4, a: "(a) NaCl filtrate, AgCl residue (1); (b) KNO₃ filtrate, BaSO₄ residue (1); (c) NaCl filtrate, CaCO₃ residue (1); (d) KNO₃ filtrate, PbSO₄ residue (1)." },
      { q: "State the flame colour of Na, K, Ca and Cu, and explain why a flame test cannot confirm an ion alone.", marks: 4, a: "Na golden-yellow (1); K lilac (1); Ca brick-red (1); Cu blue-green (1). Impurities, especially sodium, can mask or add colour; a wet confirmatory test is still needed." },
      { q: "Describe what is seen when ZnCO₃, Pb(NO₃)₂, CuCO₃ and hydrated FeSO₄ are heated strongly.", marks: 4, a: "ZnCO₃: yellow hot, white cold (1); Pb(NO₃)₂: reddish-brown NO₂ + O₂, reddish-brown hot residue turning yellow cold (1); CuCO₃: black CuO + CO₂ (1); FeSO₄ hydrate: white anhydrous, then reddish-brown Fe₂O₃ + SO₂ + SO₃ (1)." },
      { q: "4.92 g of MgSO₄·xH₂O leaves 2.40 g of anhydrous MgSO₄. Find x.", marks: 4, a: "<code>m(H₂O) = 4.92 − 2.40 = 2.52 g</code> (1); <code>n(MgSO₄) = 2.40 ÷ 120 = 0.0200 mol</code> (1); <code>n(H₂O) = 2.52 ÷ 18 = 0.140 mol</code> (1); <code>x = 0.140 ÷ 0.0200 = 7.0</code> (1)." },
      { q: "5.00 g of NaCl + CaCO₃ leaves 0.80 g of residue. Find the mass and percentage of NaCl and the percentage of CaCO₃.", marks: 4, a: "<code>m(NaCl) = 5.00 − 0.80 = 4.20 g</code> (1); <code>% NaCl = (4.20 ÷ 5.00) × 100 = 84.0 %</code> (1); <code>% CaCO₃ = (0.80 ÷ 5.00) × 100 = 16.0 %</code> (1); check 84.0 + 16.0 = 100.0 % (1)." },
      { q: "Explain why a clear solution is not necessarily pure, and why a flame test alone is not a confirmation.", marks: 3, a: "Many ions are colourless, so a clear solution can still contain Pb²⁺, SO₄²⁻ or NO₃⁻ (1); a flame colour can be masked or contaminated by sodium (1); confirmation needs a unique wet test (1)." },
      { q: "Design a safe order of preliminary tests for a white powder, and state one safety rule for smelling and one for heating.", marks: 3, a: "Appearance and wafted smell (1); solubility and filtration (1); flame and dry heat with a clean wire and a small sample (1). Waft, never inhale; point the tube away from people." }
    ]
  },
  teacher: "<p><strong>80-minute timetable:</strong> 0–5 Do Now · 5–15 Story & Wonder · 15–45 Sort + bench · <strong>45–50 movement break</strong> · 50–65 Make sense & zoom · 65–80 Examples, Bridge, quiz. Assignment at home.</p><p><strong>Competences:</strong> L1 predict before testing; L2 describe the factory and market samples in your own words; L3 wafting, goggles, lead safety; L4 read a table and a flame; L5 use the virtual bench.</p><p><strong>Support:</strong> a solubility-rule card. <strong>Stretch:</strong> why sodium contamination ruins a potassium flame test.</p>",
  narration: {
    script: [
      { title: "Do Now", steps: [{ target: "#donow", cue: "Four cards", say: "Start with four retrieval cards. Answer from memory, then reveal. The links take you back to the lesson that taught it." }] },
      { title: "The Story", steps: [{ target: "#story", cue: "The rusty sachet", say: "A sachet that was clear yesterday has a rust stain today. Mallam Audu blames the film. Chidi says clear means pure. Mr Eze says: make the ions show themselves." }] },
      { title: "The Bench", steps: [{ target: "#practical", cue: "Preliminary tests", say: "Look, waft, dissolve, filter, flame and heat. Record the observation first; the inference comes after. A flame colour is a clue, not a confirmation." }] },
      { title: "Make Sense", steps: [{ target: "#concepts", cue: "Solubility and hydrates", say: "The solubility rules decide what stays on the paper. Heating a hydrate drives off water of crystallisation, and the mass loss gives x." }] },
      { title: "Examples and Bridge", steps: [{ target: "#examples", cue: "Show every line", say: "Four worked examples. Write every line and keep the units. Then classify the five samples on the evidence board." }] },
      { title: "Quiz and Reflect", steps: [{ target: "#quiz", cue: "Twelve questions", say: "Twelve questions with instant feedback. Then rate yourself honestly and take the thirty-mark paper home." }] }
    ]
  }
};
