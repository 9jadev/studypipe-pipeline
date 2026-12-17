window.LESSON = {
  number: 6, total: 7,
  title: "The Organic Side <em>food tests and Mama Ngozi's honey</em>",
  question: "How can a few drops of reagent tell sugar from starch, or an aldehyde from a ketone — and is Mama Ngozi's honey genuine?",
  heroArt: "Fehling's · I₂ · Biuret",
  heroArtSmall: "One test is a clue. A panel is a case.",
  objectives: [
    { n: "01", text: "Describe the tests for alkenes/alkynes, terminal alkynes, alkanols, alkanoic acids, alkanals and alkanones." },
    { n: "02", text: "Carry out the food tests for reducing and non-reducing sugars, starch, proteins and fats." },
    { n: "03", text: "Explain the chemistry of each positive result, including hydrolysis and neutralisation." },
    { n: "04", text: "Use a control and a panel of tests to build an evidence table." },
    { n: "05", text: "Calculate molar masses of the sugars and interpret a percentage composition." }
  ],
  meta: [{ c: "var(--amber)", t: "L1 Design a panel" }, { c: "var(--pink)", t: "L2 Explain to a trader" }, { c: "var(--teal)", t: "L3 Bromine safety" }, { c: "var(--ok)", t: "L4 Tables" }, { c: "var(--warn)", t: "L7 Honest labelling" }],
  timetable: [["0–5", "Do Now"], ["5–15", "Story & Wonder"], ["15–45", "Sort + bench"], ["45–50", "Movement break"], ["50–65", "Make sense & zoom"], ["65–80", "Examples, Bridge, quiz"]],
  story: {
    beats: [
      { who: "ngozi", set: "market", caption: "Mama Ngozi's stall.", text: "Pure honey, straight from the farm. Taste it, it is sweet." },
      { who: "zainab", set: "market", caption: "Zainab refuses to taste.", text: "I am not tasting it. I will test it. Sweetness is not a fingerprint." },
      { who: "chidi", set: "market", caption: "Chidi's shortcut.", text: "If it is sweet, it is honey. What else can it be?" },
      { who: "eze", set: "lab", caption: "Mr Eze sets the panel.", text: "Honey is mostly glucose and fructose, with a little protein and no starch. A sugar syrup can be sweet too. We need a panel, not one test." },
      { who: "zainab", set: "lab", caption: "Controls beside every sample.", text: "Glucose, sucrose, starch, albumen and palm oil, each with its own control." },
      { who: "eze", set: "lab", caption: "The rule of the panel.", text: "A control tells you what a negative looks like. Without it, a faint colour is just a guess." }
    ]
  },
  wonder: {
    prompt: "Which tests would you run on a honey sample to decide whether it is genuine, and what would each result prove?",
    seeds: ["Fehling's for reducing sugar (Zainab)", "Iodine for starch (Mr Eze)", "Biuret for protein (Chidi)", "A control for every test (Mama Ngozi)"]
  },
  sort: {
    intro: "Which food class does this result point to?",
    bins: [{ id: "carb", label: "Carbohydrate" }, { id: "protein", label: "Protein" }, { id: "fat", label: "Fat" }],
    items: [
      { id: "f1", name: "brick-red precipitate with Fehling's", bin: "carb", why: "Reducing sugar." },
      { id: "f2", name: "blue-black colour with iodine", bin: "carb", why: "Starch." },
      { id: "f3", name: "violet colour with Biuret", bin: "protein", why: "Peptide bonds." },
      { id: "f4", name: "translucent spot on filter paper", bin: "fat", why: "Oil/fat." },
      { id: "f5", name: "red-stained oil layer with Sudan III", bin: "fat", why: "Fat." },
      { id: "f6", name: "no reaction with Fehling's until hydrolysed and neutralised, then brick-red", bin: "carb", why: "Non-reducing sugar." },
      { id: "f7", name: "white ppt turning brick-red with Millon's reagent", bin: "protein", why: "Protein." },
      { id: "f8", name: "silver mirror with Tollens", bin: "carb", why: "Reducing sugar/aldehyde." },
      { id: "f9", name: "yellow with concentrated HNO₃, then orange with NH₃", bin: "protein", why: "Xanthoproteic test." },
      { id: "f10", name: "permanent greasy mark that does not dry", bin: "fat", why: "Fat." }
    ]
  },
  bench: {
    mode: "organic", key: "organic", modeLabel: "Organic & food",
    intro: "Run the functional-group tests and the five food tests, each with a known control beside it.",
    samples: [{ id: "honey", label: "Honey" }, { id: "glucose", label: "Glucose" }, { id: "sucrose", label: "Sucrose" }, { id: "starch", label: "Starch" }, { id: "albumen", label: "Albumen" }, { id: "oil", label: "Palm oil" }],
    reagents: [{ id: "fehling", label: "Fehling's" }, { id: "iodine", label: "Iodine" }, { id: "biuret", label: "Biuret" }, { id: "sudan", label: "Sudan III" }], excess: false,
    hint: "Read the observation, then ask: is this enough on its own, or does the panel need another test?",
    method: [
      { h: "Functional groups", p: "Bromine water, KMnO₄, Na, NaHCO₃, 2,4-DNPH, Fehling's, Tollens." },
      { h: "Five food tests", p: "Reducing sugar, non-reducing sugar, starch, protein, fat." },
      { h: "Hydrolyse sucrose", p: "Dilute HCl, then NaOH, then Fehling's." },
      { h: "Run a control", p: "A known positive and a known negative beside the honey." }
    ],
    columns: ["Test", "Observation", "Inference"],
    expected: "<p><strong>Honey:</strong> reducing sugar positive; starch positive (blue-black); protein negative or trace; fat negative. The starch result is the surprise.</p><p><strong>Glucose:</strong> reducing sugar positive; no starch, protein or fat.</p><p><strong>Sucrose:</strong> no reducing sugar before hydrolysis; positive after hydrolysis and neutralisation.</p><p><strong>Starch:</strong> iodine blue-black; no reducing sugar before hydrolysis.</p><p><strong>Albumen:</strong> Biuret violet; Millon's white → brick-red; xanthoproteic yellow → orange.</p><p><strong>Palm oil:</strong> translucent spot; Sudan III red-stained oil layer.</p>",
    questions: [
      { q: "Why does sucrose need hydrolysis before Fehling's?", a: "Sucrose is non-reducing; hydrolysis frees glucose and fructose, which reduce Fehling's." },
      { q: "Why must the hydrolysate be neutralised?", a: "Fehling's solution needs an alkaline medium; the acid must be neutralised with NaOH." },
      { q: "What does the starch result suggest about the honey?", a: "A strong blue-black is not expected in pure honey; it suggests added starch or a sugar syrup." },
      { q: "Why is a single food test not enough to identify a food?", a: "A food contains several classes; one test gives one clue. A panel with controls is stronger." },
      { q: "How does the Biuret test differ from Millon's test?", a: "Biuret detects peptide bonds (violet); Millon's detects phenolic groups in proteins (white → brick-red)." }
    ]
  },
  concepts: {
    definitions: [
      { t: "Functional group", d: "the reactive part of an organic molecule." },
      { t: "Unsaturation", d: "a multiple bond (C=C or C≡C) that can add bromine or be oxidised." },
      { t: "Reducing sugar", d: "a sugar with a free aldehyde or ketone group that reduces Fehling's/Benedict's to Cu₂O." },
      { t: "Hydrolysis", d: "breaking a glycosidic bond with water; neutralisation removes the acid so Fehling's can work." }
    ],
    equations: [
      { eq: "C₆H₁₂O₆ + 2Cu²⁺ + 2H₂O → C₆H₁₂O₇ + Cu₂O(s) + 4H⁺", note: "Fehling's, qualitative" },
      { eq: "C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆", note: "sucrose → glucose + fructose" },
      { eq: "RCHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → RCOO⁻ + 2Ag(s) + 4NH₃ + 2H₂O", note: "Tollens, qualitative" }
    ],
    callout: "One test is a clue; a panel with controls is a case. Honey that gives a strong starch test and no protein is not what its label claims.",
    table: {
      head: ["Test", "Reagent", "Positive result", "What it shows"],
      rows: [
        ["Reducing sugar", "Fehling's/Benedict's", "brick-red Cu₂O", "free aldehyde/ketone"],
        ["Non-reducing sugar", "hydrolyse, neutralise, Fehling's", "brick-red", "sucrose after hydrolysis"],
        ["Starch", "iodine", "blue-black", "amylose helix"],
        ["Protein", "Biuret", "violet", "peptide bonds"],
        ["Fat", "filter paper / Sudan III", "translucent spot / red stain", "oil or fat"]
      ]
    },
    pins: [
      { n: "Glucose", d: "Reducing sugar: brick-red with Fehling's." },
      { n: "Sucrose", d: "Non-reducing until hydrolysed and neutralised." },
      { n: "Starch", d: "Iodine blue-black; disappears on heating and returns on cooling." },
      { n: "Protein", d: "Biuret violet; Millon's and xanthoproteic are supporting tests." },
      { n: "Fat", d: "Translucent spot; Sudan III red-stained oil layer." }
    ]
  },
  zoom: { intro: "Watch Cu²⁺ reduce to Cu₂O at an aldehyde, sucrose split into two sugars, and iodine slip into the amylose helix.", modes: [{ id: "organic", label: "Fehling's" }, { id: "iodine", label: "Iodine & starch" }] },
  examples: [
    { title: "Example 1 · Molar masses of the sugars", q: "Find the molar mass of glucose (C₆H₁₂O₆) and sucrose (C₁₂H₂₂O₁₁).", steps: ["<code>M(glucose) = 6 × 12 + 12 × 1 + 6 × 16 = 72 + 12 + 96 = 180 g mol⁻¹</code>", "<code>M(sucrose) = 12 × 12 + 22 × 1 + 11 × 16 = 144 + 22 + 176 = 342 g mol⁻¹</code>", "<code>2 × 180 − 18 = 342 g mol⁻¹</code>"], answer: "Answer: 180 and 342 g mol⁻¹." },
    { title: "Example 2 · Deducing a functional group", q: "A liquid gives a yellow-orange precipitate with 2,4-DNPH, a brick-red precipitate with Fehling's and a silver mirror with Tollens. Name the functional group.", steps: ["2,4-DNPH positive → a carbonyl group (C=O).", "Fehling's and Tollens positive → the carbonyl is an aldehyde, not a ketone.", "The functional group is –CHO (alkanal)."], answer: "Answer: aldehyde, –CHO." },
    { title: "Example 3 · Distinguishing ethanal from propanone", q: "Describe one test that distinguishes ethanal from propanone, with the observation for each.", steps: ["Warm each with Fehling's solution.", "Ethanal gives a brick-red precipitate of Cu₂O; propanone gives no precipitate.", "Tollens' reagent is an alternative: ethanal gives a silver mirror; propanone does not."], answer: "Answer: Fehling's (or Tollens'); ethanal positive, propanone negative." },
    { title: "Example 4 · Why sucrose needs two extra steps", q: "Explain why sucrose gives no brick-red precipitate with Fehling's until it has been boiled with dilute HCl and then neutralised.", steps: ["Sucrose is non-reducing; its glycosidic bond hides the aldehyde group.", "Dilute HCl hydrolyses sucrose to glucose and fructose, which are reducing.", "The acid must be neutralised with NaOH because Fehling's needs an alkaline medium."], answer: "Answer: hydrolysis frees the reducing sugars; neutralisation lets Fehling's work." }
  ],
  bridge: {
    title: "Judge Mama Ngozi's honey",
    intro: "Use the panel. A single positive does not prove honey, and a single negative does not clear it.",
    rows: [
      { label: "Reducing sugar positive", options: ["Expected in honey, not proof", "Proves pure honey", "Proves starch"], answer: "Expected in honey, not proof", hint: "Honey and syrup both contain reducing sugars." },
      { label: "Starch strongly positive", options: ["Not expected in pure honey", "Expected in honey", "Proves protein"], answer: "Not expected in pure honey", hint: "A strong blue-black suggests added starch." },
      { label: "Protein negative", options: ["Consistent with a syrup", "Proves honey", "Proves fat"], answer: "Consistent with a syrup", hint: "Honey has only traces of protein." },
      { label: "What should Zainab recommend?", options: ["A laboratory certificate or a trusted supplier", "Trust the sweet taste", "Add more sugar"], answer: "A laboratory certificate or a trusted supplier", hint: "The label claim is not supported." }
    ],
    verdict: "<p><strong>Verdict:</strong> the honey is consistent with a sugar syrup, not pure honey. The evidence is strong enough to refuse the label, but a full authenticity test needs a laboratory.</p>"
  },
  bigIdea: "A panel with controls turns a sweet taste into evidence.",
  reflect: {
    icans: ["I can name the test for each functional group.", "I can carry out the five food tests.", "I can explain hydrolysis and neutralisation.", "I can use a control.", "I can build an evidence table for a food sample."],
    exit: { q: "A food sample gives a violet colour with Biuret and no brick-red precipitate with Fehling's. Name one food class present and one absent.", a: "Protein is present (Biuret violet); a reducing sugar is absent or below the detection limit (no brick-red with Fehling's)." },
    recall: ["the functional-group tests", "the five food tests", "the sucrose hydrolysis steps", "the meaning of a control", "the chemistry of the Fehling's result", "one safety rule for bromine water"]
  },
  assignment: {
    partA: "With adult supervision, test a little honey, sugar solution, starch solution (from rice water), egg white and cooking oil using iodine, Biuret (NaOH + a few drops of copper sulphate solution) and the filter-paper spot test. Do not use Fehling's or bromine water at home; do not taste unknown samples; wash hands.",
    partB: [
      { q: "Complete the functional-group tests: alkene, terminal alkyne, alkanol, alkanoic acid and alkanal.", marks: 4, a: "Alkene: bromine water decolourised (1); terminal alkyne: ammoniacal CuCl reddish-brown (1); alkanol/acid: Na gives H₂, NaHCO₃ gives CO₂ (1); alkanal: 2,4-DNPH and Fehling's/Tollens (1)." },
      { q: "Describe one test that distinguishes ethanal from propanone, with the observation for each.", marks: 4, a: "Warm with Fehling's (1); ethanal brick-red (1); propanone no precipitate (1); Tollens alternative (1)." },
      { q: "Explain why sucrose must be hydrolysed and neutralised before it gives a positive Fehling's test.", marks: 4, a: "Sucrose is non-reducing (1); hydrolysis gives glucose and fructose (1); they are reducing (1); neutralisation because Fehling's needs alkali (1)." },
      { q: "Describe the tests for reducing sugar, starch, protein and fat, with the positive observation for each.", marks: 4, a: "Fehling's brick-red (1); iodine blue-black (1); Biuret violet (1); filter-paper translucent spot or Sudan III red stain (1)." },
      { q: "A honey sample gives a reducing-sugar positive, a strong starch positive and a protein negative. Explain what this suggests and why one test is not enough.", marks: 4, a: "Reducing sugar expected (1); starch not expected, suggests syrup (1); protein negative consistent with syrup (1); a panel with controls is needed (1)." },
      { q: "Calculate the molar masses of glucose and sucrose, and show that sucrose is two hexose units minus one water.", marks: 4, a: "<code>M(glucose) = 72 + 12 + 96 = 180 g mol⁻¹</code> (1); <code>M(sucrose) = 144 + 22 + 176 = 342 g mol⁻¹</code> (1); <code>2 × 180 = 360 g mol⁻¹</code> (1); <code>360 − 18 = 342 g mol⁻¹</code> (1)." },
      { q: "Why is a control important in the honey investigation?", marks: 3, a: "Shows a true negative under the same conditions (1); prevents over-reading a faint colour (1); checks the reagent is working (1)." },
      { q: "Write a short recommendation to a consumer who is told that a thin, syrupy honey is “pure”.", marks: 3, a: "The strong starch test and no protein do not support pure honey (1); the label claim is not supported (1); ask for a laboratory certificate or a trusted supplier (1)." }
    ]
  },
  teacher: "<p><strong>80-minute timetable:</strong> 0–5 Do Now · 5–15 Story & Wonder · 15–45 Sort + bench · <strong>45–50 movement break</strong> · 50–65 Make sense & zoom · 65–80 Examples, Bridge, quiz.</p><p><strong>Competences:</strong> L1 design a panel and a control; L2 explain the result to Mama Ngozi; L3 bromine water and Tollens in the fume cupboard; L4 table, colour, conclusion; L5 virtual organic bench; L7 honest food labelling.</p><p><strong>Support:</strong> a food-test colour strip. <strong>Stretch:</strong> why a ketone gives 2,4-DNPH but no Fehling's.</p>",
  narration: {
    script: [
      { title: "Do Now", steps: [{ target: "#donow", cue: "Four cards", say: "Answer from memory, then reveal. The links take you back to Lesson 5." }] },
      { title: "The Story", steps: [{ target: "#story", cue: "Mama Ngozi's honey", say: "Mama Ngozi says the honey is pure because it is sweet. Zainab will not taste it. She sets up a panel with controls." }] },
      { title: "The Bench", steps: [{ target: "#practical", cue: "Food tests", say: "Fehling's for reducing sugar, iodine for starch, Biuret for protein, Sudan III for fat. Run a known control beside each." }] },
      { title: "Make Sense", steps: [{ target: "#concepts", cue: "Hydrolysis", say: "Sucrose is non-reducing until it is hydrolysed and neutralised. Then Fehling's can work." }] },
      { title: "Examples and Bridge", steps: [{ target: "#examples", cue: "Show every line", say: "Calculate the molar masses, then judge the honey on the whole panel, not one test." }] },
      { title: "Quiz and Reflect", steps: [{ target: "#quiz", cue: "Twelve questions", say: "Twelve questions with instant feedback, then rate yourself and take the paper home." }] }
    ]
  }
};
