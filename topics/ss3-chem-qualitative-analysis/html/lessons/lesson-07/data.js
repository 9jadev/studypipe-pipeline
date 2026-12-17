window.LESSON = {
  number: 7, total: 7,
  title: "The Full Unknown <em>and the case verdict</em>",
  question: "Can we analyse a completely unknown mixture, defend every conclusion, and tell Mallam Audu what is safe?",
  heroArt: "Observation → Inference → Confirmed",
  heroArtSmall: "Then calculate, then recommend.",
  objectives: [
    { n: "01", text: "Plan and carry out a complete analysis of a mixture of a soluble salt and an insoluble carbonate." },
    { n: "02", text: "Record observations and inferences in a ruled table using examiner language." },
    { n: "03", text: "Distinguish “present” from “confirmed”, and drops from excess." },
    { n: "04", text: "Calculate percentage composition, purity and water of crystallisation from practical data." },
    { n: "05", text: "Write an evidence-based report and recommendation for the factory and the honey seller." }
  ],
  meta: [{ c: "var(--amber)", t: "L1 Plan the order" }, { c: "var(--pink)", t: "L2 Present the report" }, { c: "var(--teal)", t: "L3 Waste safety" }, { c: "var(--ok)", t: "L4 Table & calculation" }, { c: "var(--warn)", t: "L6 Client report" }, { c: "var(--pink)", t: "L7 Safe water" }],
  timetable: [["0–5", "Do Now"], ["5–15", "Story & Wonder"], ["15–45", "Sort + full unknown"], ["45–50", "Movement break"], ["50–65", "Make sense & zoom"], ["65–80", "Examples, Bridge, verdict"]],
  story: {
    beats: [
      { who: "audu", set: "market", caption: "The NAFDAC officer comes on Friday.", text: "Tell me plainly: is my water safe?" },
      { who: "zainab", set: "market", caption: "Zainab has the evidence.", text: "We have evidence, Papa, but evidence must be written so someone else can follow it." },
      { who: "eze", set: "lab", caption: "A full unknown first.", text: "If you can analyse a mixture you have never seen, you can defend the real samples." },
      { who: "chidi", set: "lab", caption: "Chidi's shortcut.", text: "And if the unknown is blue, it is copper. No need for the table." },
      { who: "eze", set: "lab", caption: "Mr Eze insists on the table.", text: "The blue tells you copper is present. It does not tell you the anion, the mass, or whether the blue is from a mixture. Write the table." },
      { who: "zainab", set: "lab", caption: "The method.", text: "Observation, inference, confirmation, calculation. Then the verdict." }
    ]
  },
  wonder: {
    prompt: "What is the smallest set of tests that would identify both the cation and the anion in an unknown mixture, and how would you prove each one?",
    seeds: ["Dissolve and filter first (Zainab)", "Test the filtrate and the residue separately (Mr Eze)", "Confirm with KI or BaCl₂ (Chidi)", "Weigh the residue to find the percentage (Audu)"]
  },
  sort: {
    intro: "Is this a preliminary test, a wet test or a confirmatory test?",
    bins: [{ id: "pre", label: "Preliminary" }, { id: "wet", label: "Wet test" }, { id: "confirm", label: "Confirmatory" }],
    items: [
      { id: "u1", name: "record colour and appearance", bin: "pre", why: "A physical observation." },
      { id: "u2", name: "test solubility in water", bin: "pre", why: "Separates soluble from insoluble." },
      { id: "u3", name: "flame test on the solid", bin: "pre", why: "A clue to the metal." },
      { id: "u4", name: "add NaOH in drops and excess", bin: "wet", why: "A cation test." },
      { id: "u5", name: "add NH₃ in drops and excess", bin: "wet", why: "A cation test." },
      { id: "u6", name: "add AgNO₃ after HNO₃, then NH₃", bin: "wet", why: "A halide test." },
      { id: "u7", name: "confirm Pb²⁺ with KI", bin: "confirm", why: "Unique yellow PbI₂." },
      { id: "u8", name: "confirm SO₄²⁻ with BaCl₂ and HCl", bin: "confirm", why: "Acid-insoluble BaSO₄." },
      { id: "u9", name: "confirm CO₃²⁻ with acid and limewater", bin: "confirm", why: "CO₂ turns limewater milky." },
      { id: "u10", name: "confirm NH₄⁺ with Nessler's reagent", bin: "confirm", why: "Brown precipitate." }
    ]
  },
  bench: {
    mode: "unknown", key: "sample", modeLabel: "Full unknown",
    intro: "Unknown X is a mixture of a soluble salt and an insoluble carbonate. Dissolve, filter, test the filtrate and the residue separately, then calculate.",
    samples: [{ id: "x", label: "Unknown X" }],
    reagents: [{ id: "naoh", label: "NaOH" }, { id: "nh3", label: "NH₃" }, { id: "ba", label: "BaCl₂ + HCl" }, { id: "hcl", label: "HCl" }, { id: "flame", label: "Flame" }], excess: true,
    hint: "Test the filtrate and the residue separately. Write “present” until the confirmatory test is positive.",
    method: [
      { h: "Weigh, dissolve, filter", p: "Keep the filtrate and the residue; dry and weigh the residue." },
      { h: "Test the filtrate", p: "NaOH and NH₃ for the cation; BaCl₂ + HCl for the anion." },
      { h: "Test the residue", p: "HCl gives CO₂; the solution gives Ca²⁺ tests and a brick-red flame." },
      { h: "Calculate and report", p: "Percentage of soluble salt; write the observation/inference table." }
    ],
    columns: ["Test", "Observation", "Inference"],
    expected: "<p><strong>(a)</strong> 5.00 g of X + water: blue filtrate, white residue. X is a mixture of a soluble copper salt and an insoluble compound.</p><p><strong>(b)(i)</strong> Filtrate + NaOH: blue gelatinous ppt, insoluble in excess. Cu²⁺ present.</p><p><strong>(b)(ii)</strong> Filtrate + NH₃: light-blue ppt, deep blue in excess. Cu²⁺ confirmed.</p><p><strong>(b)(iii)</strong> Filtrate + BaCl₂ + HCl: white ppt, insoluble. SO₄²⁻ confirmed.</p><p><strong>(c)(i)</strong> Residue + HCl: effervescence; CO₂ turns limewater milky. CO₃²⁻ confirmed.</p><p><strong>(c)(ii)</strong> Residue solution + NaOH: white ppt, insoluble. Ca²⁺ present.</p><p><strong>(c)(iii)</strong> Residue solution + NH₃: no ppt. Ca²⁺ supported.</p><p><strong>(c)(iv)</strong> Flame: brick-red. Ca²⁺ confirmed.</p><p><strong>(d)</strong> Residue 2.00 g; soluble salt 3.00 g; percentage 60.0 %.</p>",
    questions: [
      { q: "Why were the filtrate and the residue tested separately?", a: "The filtrate contains the soluble salt; the residue contains the insoluble carbonate. They have different ions." },
      { q: "Which observation confirmed Cu²⁺, and which only showed it was present?", a: "The deep-blue solution in excess NH₃ confirmed it; the blue precipitate with NaOH only showed it was present." },
      { q: "Why was the residue washed before drying?", a: "To remove soluble impurities that would add to the mass." },
      { q: "How does the mass of the residue give the percentage of the soluble salt?", a: "The residue is the insoluble part; the soluble part is the difference, and percentage = mass ÷ total × 100." },
      { q: "Which line would change if the unknown were two soluble salts?", a: "There would be no residue; both ions would be in the filtrate, and a different separation would be needed." }
    ]
  },
  concepts: {
    definitions: [
      { t: "Mixture", d: "two or more substances that can be separated by physical means." },
      { t: "Filtrate / residue", d: "the soluble part that passes the paper / the insoluble part left on it." },
      { t: "Percentage composition", d: "mass of a component ÷ mass of the sample × 100 %." },
      { t: "Percentage purity", d: "mass of the active compound found ÷ mass of the impure sample weighed × 100 %." }
    ],
    equations: [
      { eq: "CuSO₄·5H₂O(s) → CuSO₄(aq) + 5H₂O(l)", note: "dissolving" },
      { eq: "Cu²⁺ + 2OH⁻ → Cu(OH)₂(s)", note: "blue precipitate" },
      { eq: "Cu(OH)₂(s) + 4NH₃ → [Cu(NH₃)₄]²⁺ + 2OH⁻", note: "deep blue" },
      { eq: "Ba²⁺ + SO₄²⁻ → BaSO₄(s)", note: "acid-insoluble" },
      { eq: "CaCO₃(s) + 2HCl → CaCl₂(aq) + H₂O(l) + CO₂(g)", note: "effervescence" },
      { eq: "CO₂ + Ca(OH)₂ → CaCO₃(s) + H₂O", note: "limewater milky" }
    ],
    callout: "The examiner marks the observation and the inference on separate lines, and “confirmed” only after the confirmatory test. Write the table as if someone else must repeat every step.",
    table: {
      head: ["Line", "What it must contain"],
      rows: [
        ["Observation", "what you see, smell or hear; drops or excess stated"],
        ["Inference", "the ion or gas it suggests; “present”, not “confirmed”"],
        ["Confirmation", "the unique test and its positive result"],
        ["Calculation", "mass, moles, percentage, unit and 3 s.f."]
      ]
    },
    pins: [
      { n: "Table", d: "Observation and inference in separate columns; drops and excess on separate lines." },
      { n: "Present", d: "The observation is consistent with the ion; other ions may share it." },
      { n: "Confirmed", d: "A unique confirmatory test has also been positive." },
      { n: "Report", d: "Evidence → confirmation → calculation → recommendation." }
    ]
  },
  zoom: { intro: "Build a table line in three layers: observation, inference, confirmation. “Present” becomes “confirmed” only when the third layer is added.", modes: [{ id: "examiner", label: "Examiner's eye" }, { id: "confirmed", label: "Confirmed" }] },
  examples: [
    { title: "Example 1 · Percentage of the soluble salt", q: "5.00 g of X leaves 2.00 g of dried residue. Find the mass and percentage of the soluble salt.", steps: ["<code>m = 5.00 − 2.00 = 3.00 g</code>", "<code>p = (3.00 ÷ 5.00) × 100 = 60.0 %</code>", "<code>(2.00 ÷ 5.00) × 100 = 40.0 %</code>", "Check: <code>60.0 + 40.0 = 100.0 %</code>"], answer: "Answer: 3.00 g, 60.0 % soluble salt; 40.0 % residue." },
    { title: "Example 2 · Purity of the treatment powder C", q: "2.00 g of C leaves 0.44 g of inert residue after acid treatment. Find the percentage of CaCO₃.", steps: ["<code>m = 2.00 − 0.44 = 1.56 g</code>", "<code>p = (1.56 ÷ 2.00) × 100 = 78.0 %</code>", "<code>(0.44 ÷ 2.00) × 100 = 22.0 %</code>", "Check: <code>78.0 + 22.0 = 100.0 %</code>"], answer: "Answer: 78.0 % CaCO₃, 22.0 % sand/clay." },
    { title: "Example 3 · Water of crystallisation of F", q: "4.92 g of MgSO₄·xH₂O leaves 2.40 g of anhydrous MgSO₄. Find x.", steps: ["<code>m(H₂O) = 4.92 − 2.40 = 2.52 g</code>", "<code>n = 2.40 ÷ 120 = 0.0200 mol</code>", "<code>n(H₂O) = 2.52 ÷ 18 = 0.140 mol</code>", "<code>x = 0.140 ÷ 0.0200 = 7.0</code>"], answer: "Answer: x = 7." },
    { title: "Example 4 · Sulphate in A", q: "250 cm³ of A gives 0.466 g of BaSO₄. Find the concentration of SO₄²⁻ in mol dm⁻³ and g dm⁻³.", steps: ["<code>n = 0.466 ÷ 233 = 0.00200 mol</code>", "Ratio 1:1, so n(SO₄²⁻) = 0.00200 mol.", "<code>C = 0.00200 ÷ 0.250 = 0.00800 mol dm⁻³</code>", "<code>m = 0.00200 × 96 = 0.192 g</code>", "<code>ρ = 0.192 ÷ 0.250 = 0.768 g dm⁻³</code>"], answer: "Answer: 0.00800 mol dm⁻³ = 0.768 g dm⁻³." }
  ],
  bridge: {
    title: "Write the verdict",
    intro: "Use all the evidence from Lessons 1–6. Choose the statement that is supported.",
    rows: [
      { label: "A · clear, iron and sulphate", options: ["Hard, iron-rich water with sulphate", "Safe, pure water", "Lead-contaminated water"], answer: "Hard, iron-rich water with sulphate", hint: "Iron gives the brown film; sulphate is confirmed." },
      { label: "B · drainage with Pb²⁺ and Cu²⁺", options: ["The dangerous sample; keep it away from the intake", "Safe to drink", "The treatment powder"], answer: "The dangerous sample; keep it away from the intake", hint: "Lead is toxic; the intake is downstream." },
      { label: "C · 78 % CaCO₃, 22 % sand", options: ["Chalk, not a water purifier", "Activated carbon", "A strong disinfectant"], answer: "Chalk, not a water purifier", hint: "Calcium carbonate does not remove lead." },
      { label: "Honey · starch positive, protein negative", options: ["Consistent with a sugar syrup, not pure honey", "Pure honey", "A protein food"], answer: "Consistent with a sugar syrup, not pure honey", hint: "The panel, not one test." },
      { label: "What should Audu do?", options: ["Move the intake upstream, stop using the chalk, test the water", "Boil the water and keep the intake", "Add more chalk"], answer: "Move the intake upstream, stop using the chalk, test the water", hint: "Boiling does not remove lead." }
    ],
    verdict: "<p><strong>Final verdict:</strong> A is hard, iron- and sulphate-rich water; B is lead- and copper-contaminated drainage; C is chalk, not a purifier; D is the clean control; E is nitrate-polluted. Move the intake upstream, stop using C, have the water tested, report the battery sheds, and do not rely on boiling to remove lead. The honey is not supported as pure.</p>"
  },
  bigIdea: "Evidence, confirmation, calculation, recommendation — that is the whole practical.",
  reflect: {
    icans: ["I can plan a full analysis of a mixture.", "I can write a complete observation/inference table.", "I can confirm each ion.", "I can calculate percentage composition and purity.", "I can write a clear recommendation from evidence."],
    exit: { q: "4.00 g of an impure sample contains 3.20 g of the active compound. Find the percentage purity.", a: "<code>(3.20 ÷ 4.00) × 100 = 80.0 %</code>." },
    recall: ["the full practical layout", "five examiner-language rules", "the cation and anion confirmatory tests", "three calculation types", "the case verdict", "one lead-safety rule"]
  },
  assignment: {
    partA: "Paper work only. Write a one-page report for a family member explaining why a clear liquid is not necessarily safe, using the case samples as examples. Do not include medical advice; recommend a certified water test.",
    partB: [
      { q: "A 5.00 g mixture of CuSO₄·5H₂O and CaCO₃ leaves 2.00 g of residue. Write the observations and inferences for the filtrate and the residue.", marks: 4, a: "Blue filtrate: Cu²⁺ present (1); white residue: insoluble calcium compound (1); mixture of soluble copper salt and insoluble calcium salt (1); residue mass gives the insoluble fraction, difference gives the soluble salt (1)." },
      { q: "Describe confirmatory tests for Cu²⁺, SO₄²⁻, CO₃²⁻ and Ca²⁺.", marks: 4, a: "Cu²⁺: deep blue in excess NH₃ (1); SO₄²⁻: BaCl₂ + HCl white ppt (1); CO₃²⁻: HCl gives CO₂, limewater milky (1); Ca²⁺: brick-red flame and white ppt with NaOH (1)." },
      { q: "Calculate the mass and percentage of CuSO₄·5H₂O and the percentage of CaCO₃ in the 5.00 g mixture with 2.00 g residue.", marks: 4, a: "<code>m = 5.00 − 2.00 = 3.00 g</code> (1); <code>p = (3.00 ÷ 5.00) × 100 = 60.0 %</code> (1); <code>(2.00 ÷ 5.00) × 100 = 40.0 %</code> (1); check 60.0 + 40.0 = 100.0 % (1)." },
      { q: "2.00 g of C leaves 0.44 g of inert residue. Calculate the percentage of CaCO₃ and inert matter, and comment on its usefulness.", marks: 4, a: "<code>m = 2.00 − 0.44 = 1.56 g</code> (1); <code>p = (1.56 ÷ 2.00) × 100 = 78.0 %</code> (1); <code>(0.44 ÷ 2.00) × 100 = 22.0 %</code> (1); mostly chalk, not a purifier (1)." },
      { q: "4.92 g of MgSO₄·xH₂O leaves 2.40 g of anhydrous MgSO₄. Find x and the formula.", marks: 4, a: "<code>m(H₂O) = 4.92 − 2.40 = 2.52 g</code> (1); <code>n = 2.40 ÷ 120 = 0.0200 mol</code> (1); <code>n(H₂O) = 2.52 ÷ 18 = 0.140 mol</code> (1); <code>x = 0.140 ÷ 0.0200 = 7.0</code>, MgSO₄·7H₂O (1)." },
      { q: "250 cm³ of A gives 0.466 g of BaSO₄. Calculate the concentration of SO₄²⁻ in mol dm⁻³ and g dm⁻³.", marks: 4, a: "<code>n = 0.466 ÷ 233 = 0.00200 mol</code> (1); ratio 1:1 (1); <code>C = 0.00200 ÷ 0.250 = 0.00800 mol dm⁻³</code> (1); <code>ρ = (0.00200 × 96) ÷ 0.250 = 0.768 g dm⁻³</code> (1)." },
      { q: "Define a double salt and give one example. Explain why potash alum is acidic, and name the Group III reagent.", marks: 3, a: "A double salt gives all its ions in water, e.g. Mohr's salt (1); Al³⁺ hydrolysis releases H₃O⁺ (1); Group III: NH₃ with NH₄Cl (1)." },
      { q: "Write three recommendations to Mallam Audu based on the case evidence.", marks: 3, a: "Move the intake upstream and keep drainage out (1); stop using the chalk and use a certified treatment (1); have the water tested, report the battery sheds, do not rely on boiling for lead (1)." }
    ]
  },
  teacher: "<p><strong>80-minute timetable:</strong> 0–5 Do Now · 5–15 Story & Wonder · 15–45 Sort + full unknown · <strong>45–50 movement break</strong> · 50–65 Make sense & zoom · 65–80 Examples, Bridge, verdict.</p><p><strong>Competences:</strong> L1 plan the test order; L2 present the report to a non-specialist; L3 lead and silver waste, acid handling; L4 table, equation, calculation; L6 a laboratory report for a client; L7 safe water and honest food labelling.</p><p><strong>Support:</strong> a blank table skeleton. <strong>Stretch:</strong> analyse a mixture of two soluble salts and explain why a residue test would fail.</p>",
  narration: {
    script: [
      { title: "Do Now", steps: [{ target: "#donow", cue: "Four cards", say: "Answer from memory, then reveal. The links take you back through the unit." }] },
      { title: "The Story", steps: [{ target: "#story", cue: "The verdict", say: "The officer comes on Friday. Zainab has evidence, but it must be written so someone else can follow it." }] },
      { title: "The Bench", steps: [{ target: "#practical", cue: "Full unknown", say: "Dissolve, filter, test the filtrate and the residue separately, confirm each ion, then calculate the percentage." }] },
      { title: "Make Sense", steps: [{ target: "#concepts", cue: "Examiner language", say: "Observation and inference on separate lines. Present until the confirmatory test is positive. Drops and excess on separate lines." }] },
      { title: "Examples and Bridge", steps: [{ target: "#examples", cue: "Show every line", say: "Calculate the percentage composition, the purity, the water of crystallisation and the sulphate concentration." }] },
      { title: "Quiz and Verdict", steps: [{ target: "#quiz", cue: "Twelve questions", say: "Twelve questions, then the final report. Evidence, confirmation, calculation, recommendation." }] }
    ]
  }
};
