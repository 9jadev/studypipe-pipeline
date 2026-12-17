window.LESSON = {
  number: 3, total: 7,
  title: "The Amphoteric Three <em>and the confirmatory tests</em>",
  question: "When three ions give the same white precipitate, how do we prove which one is there?",
  heroArt: "Zn²⁺ · Al³⁺ · Pb²⁺",
  heroArtSmall: "Same white precipitate. Different confirmatory tests.",
  objectives: [
    { n: "01", text: "Describe the reactions of Zn²⁺, Al³⁺ and Pb²⁺ with NaOH and NH₃, in drops and in excess." },
    { n: "02", text: "Explain amphoteric behaviour and complex-ion formation." },
    { n: "03", text: "Use confirmatory tests (KI, K₂CrO₄, KSCN, K₄[Fe(CN)₆], K₃[Fe(CN)₆]) to separate ions that share an observation." },
    { n: "04", text: "Assemble the full cation matrix and use it on the case samples." },
    { n: "05", text: "Calculate the mass of a confirmatory precipitate." }
  ],
  meta: [{ c: "var(--amber)", t: "L1 Design a separation" }, { c: "var(--pink)", t: "L2 Explain clearly" }, { c: "var(--teal)", t: "L3 Lead safety" }, { c: "var(--ok)", t: "L4 Matrix" }, { c: "var(--warn)", t: "L7 Community water" }],
  timetable: [["0–5", "Do Now"], ["5–15", "Story & Wonder"], ["15–45", "Sort + bench"], ["45–50", "Movement break"], ["50–65", "Make sense & zoom"], ["65–80", "Examples, Bridge, quiz"]],
  story: {
    beats: [
      { who: "zainab", set: "market", caption: "The battery sheds beside the drainage.", text: "If lead is in this water, the children are in danger." },
      { who: "chidi", set: "lab", caption: "Chidi has a theory.", text: "But the white precipitate dissolved in excess NaOH. That means aluminium, and aluminium is not dangerous." },
      { who: "eze", set: "lab", caption: "Mr Eze corrects him.", text: "Zinc, aluminium and lead all dissolve in excess NaOH. The excess alone cannot tell them apart." },
      { who: "zainab", set: "lab", caption: "A bright yellow precipitate.", text: "Lead(II) iodide. Now we have a name." },
      { who: "eze", set: "lab", caption: "C is not lead.", text: "C's precipitate did not dissolve in excess, and KI gave no yellow. C is calcium, not lead. This is why we confirm." },
      { who: "zainab", set: "market", caption: "The case file grows.", text: "B contains lead. That is the dangerous sample, and the factory intake is downstream of the sheds." }
    ]
  },
  wonder: {
    prompt: "Three ions give a white precipitate that dissolves in excess NaOH. What extra tests would you design to tell them apart, and what would you use as a control?",
    seeds: ["Add KI to find lead (Zainab)", "Ammonia dissolves zinc but not aluminium (Mr Eze)", "A yellow precipitate is lead chromate (Chidi)", "Test a known sample beside the unknown (Audu)"]
  },
  sort: {
    intro: "Which amphoteric ion is this? Use the excess result and the confirmatory test.",
    bins: [{ id: "zn", label: "Zn²⁺" }, { id: "al", label: "Al³⁺" }, { id: "pb", label: "Pb²⁺" }],
    items: [
      { id: "z1", name: "NaOH excess soluble; NH₃ excess soluble", bin: "zn", why: "Zinc forms both a zincate and an ammine complex." },
      { id: "z2", name: "NaOH excess soluble; NH₃ excess insoluble", bin: "al", why: "Aluminium hydroxide is not soluble in excess NH₃." },
      { id: "z3", name: "NaOH excess soluble; NH₃ excess insoluble; KI yellow", bin: "pb", why: "Yellow PbI₂ confirms lead." },
      { id: "z4", name: "NaOH excess soluble; K₂CrO₄ yellow", bin: "pb", why: "Yellow PbCrO₄." },
      { id: "z5", name: "NaOH excess soluble; NH₃ excess soluble; no yellow with KI", bin: "zn", why: "Zinc ammine complex; no lead iodide." },
      { id: "z6", name: "NaOH excess soluble; NH₃ excess insoluble; no yellow with KI", bin: "al", why: "Aluminium hydroxide; no lead iodide." },
      { id: "z7", name: "white ppt with dilute HCl, soluble on boiling and reappearing on cooling", bin: "pb", why: "PbCl₂." },
      { id: "z8", name: "NaOH excess soluble; no yellow with K₂CrO₄", bin: "al", why: "No lead chromate; aluminium remains." },
      { id: "z9", name: "NaOH excess soluble; white ppt with K₄[Fe(CN)₆]", bin: "zn", why: "Zinc hexacyanoferrate(II)." },
      { id: "z10", name: "NaOH excess soluble; white ppt with NH₃, insoluble in excess; no yellow with KI", bin: "al", why: "Aluminium." }
    ]
  },
  bench: {
    mode: "cations-advanced", key: "cation", modeLabel: "Amphoteric three",
    intro: "Test Zn²⁺, Al³⁺ and Pb²⁺ with NaOH and NH₃ in drops and excess, then confirm with KI and K₂CrO₄. Always run a known control.",
    samples: [{ id: "zn", label: "Zn²⁺" }, { id: "al", label: "Al³⁺" }, { id: "pb", label: "Pb²⁺" }],
    reagents: [{ id: "naoh", label: "NaOH" }, { id: "nh3", label: "NH₃" }, { id: "ki", label: "KI" }, { id: "k2cro4", label: "K₂CrO₄" }], excess: true,
    hint: "The excess result narrows the field; KI or K₂CrO₄ names the lead.",
    method: [
      { h: "NaOH, drops then excess", p: "All three give a white precipitate that dissolves." },
      { h: "NH₃, drops then excess", p: "Zinc dissolves; aluminium and lead do not." },
      { h: "Confirm lead", p: "KI gives yellow PbI₂; K₂CrO₄ gives yellow PbCrO₄." },
      { h: "Run a control", p: "Repeat beside a known sample to rule out contamination." }
    ],
    columns: ["Test", "Observation", "Inference"],
    expected: "<p><strong>Zn²⁺:</strong> white gelatinous ppt with NaOH, soluble in excess → [Zn(OH)₄]²⁻; white ppt with NH₃, soluble in excess → [Zn(NH₃)₄]²⁺; no yellow with KI.</p><p><strong>Al³⁺:</strong> white gelatinous ppt with NaOH, soluble in excess → [Al(OH)₄]⁻; white ppt with NH₃, insoluble in excess; no yellow with KI or K₂CrO₄.</p><p><strong>Pb²⁺:</strong> white ppt with NaOH, soluble in excess → [Pb(OH)₄]²⁻; white ppt with NH₃, insoluble in excess; bright yellow PbI₂ with KI; yellow PbCrO₄ with K₂CrO₄; white PbCl₂ with dilute HCl, soluble on boiling and reappearing on cooling.</p>",
    questions: [
      { q: "Why can excess NaOH not separate Zn²⁺ from Al³⁺?", a: "Both hydroxides are amphoteric and dissolve in excess OH⁻. NH₃ or a confirmatory test is needed." },
      { q: "Which reagent confirms Pb²⁺, and what colour is the precipitate?", a: "KI gives bright yellow PbI₂; K₂CrO₄ gives yellow PbCrO₄." },
      { q: "How does NH₃ separate Zn²⁺ from Al³⁺?", a: "Zn²⁺ forms a soluble ammine complex in excess NH₃; Al(OH)₃ stays insoluble." },
      { q: "Why is a control important in a confirmatory test?", a: "It shows what a true negative looks like and catches contamination." },
      { q: "Why is lead contamination more serious than excess iron in drinking water?", a: "Lead is toxic at very low concentrations and is not removed by boiling; iron is a nutrient at trace levels but spoils taste and colour." }
    ]
  },
  concepts: {
    definitions: [
      { t: "Amphoteric hydroxide", d: "a hydroxide that dissolves in excess alkali by forming a soluble complex ion." },
      { t: "Ligand", d: "an ion or molecule that bonds to a metal ion; NH₃ and OH⁻ are ligands here." },
      { t: "Confirmatory test", d: "a test whose positive result is unique to one ion under the conditions used." },
      { t: "Present / confirmed", d: "consistent with the ion / proven by a unique confirmatory test." }
    ],
    equations: [
      { eq: "Zn(OH)₂(s) + 2OH⁻ → [Zn(OH)₄]²⁻", note: "zincate" },
      { eq: "Zn(OH)₂(s) + 4NH₃ → [Zn(NH₃)₄]²⁺ + 2OH⁻", note: "zinc ammine" },
      { eq: "Al(OH)₃(s) + OH⁻ → [Al(OH)₄]⁻", note: "aluminate" },
      { eq: "Pb(OH)₂(s) + 2OH⁻ → [Pb(OH)₄]²⁻", note: "plumbite" },
      { eq: "Pb²⁺ + 2I⁻ → PbI₂(s)", note: "yellow" },
      { eq: "Pb²⁺ + CrO₄²⁻ → PbCrO₄(s)", note: "yellow" },
      { eq: "Fe³⁺ + SCN⁻ → [Fe(SCN)]²⁺", note: "blood-red" }
    ],
    callout: "The excess result narrows the field; the confirmatory test names the ion. Never write “confirmed” from a shared observation.",
    table: {
      head: ["Ion", "NaOH excess", "NH₃ excess", "KI", "K₂CrO₄", "Conclusion"],
      rows: [
        ["Zn²⁺", "dissolves", "dissolves", "no yellow", "no yellow", "[Zn(NH₃)₄]²⁺"],
        ["Al³⁺", "dissolves", "insoluble", "no yellow", "no yellow", "negative confirmations"],
        ["Pb²⁺", "dissolves", "insoluble", "yellow PbI₂", "yellow PbCrO₄", "Pb²⁺ confirmed"]
      ]
    },
    pins: [
      { n: "Zn²⁺", d: "Soluble in both excess NaOH and excess NH₃; no yellow with KI." },
      { n: "Al³⁺", d: "Soluble in excess NaOH, insoluble in excess NH₃; no yellow with KI or K₂CrO₄." },
      { n: "Pb²⁺", d: "Soluble in excess NaOH, insoluble in excess NH₃; yellow with KI or K₂CrO₄." },
      { n: "Control", d: "A known sample beside the unknown shows what a true positive looks like." }
    ]
  },
  zoom: { intro: "Watch the hydroxide solid dissolve in excess OH⁻, then watch Pb²⁺ and I⁻ build the yellow PbI₂ lattice.", modes: [{ id: "amphoteric", label: "Amphoteric" }, { id: "confirm", label: "Lead confirm" }] },
  examples: [
    { title: "Example 1 · Separating the three", q: "A white precipitate dissolves in excess NaOH. How would you decide whether the ion is Zn²⁺, Al³⁺ or Pb²⁺?", steps: ["Add NH₃ to a fresh portion: if the precipitate dissolves in excess, Zn²⁺ is present.", "If it does not dissolve, test with KI: a yellow precipitate confirms Pb²⁺.", "If KI gives no yellow and NH₃ does not dissolve the precipitate, Al³⁺ is present."], answer: "Answer: NH₃ separates Zn²⁺; KI confirms Pb²⁺; the remainder is Al³⁺." },
    { title: "Example 2 · Amphoteric equation", q: "Write the equation for aluminium hydroxide dissolving in excess NaOH.", steps: ["The solid is Al(OH)₃.", "Excess OH⁻ reacts with it to form the aluminate complex.", "<code>Al(OH)₃(s) + OH⁻ → [Al(OH)₄]⁻</code>"], answer: "Answer: Al(OH)₃(s) + OH⁻ → [Al(OH)₄]⁻." },
    { title: "Example 3 · Mass of lead(II) iodide", q: "50.0 cm³ of 0.0100 mol dm⁻³ Pb(NO₃)₂ is treated with excess KI. Find the mass of PbI₂. (Pb = 207, I = 127)", steps: ["<code>n = 0.0100 × 0.0500 = 0.000500 mol</code>", "Ratio 1:1, so n(PbI₂) = 0.000500 mol.", "<code>M = 207 + 2 × 127 = 207 + 254 = 461 g mol⁻¹</code>", "<code>m = 0.000500 × 461 = 0.2305 g</code>"], answer: "Answer: 0.2305 g." },
    { title: "Example 4 · Why ammonia separates zinc from aluminium", q: "Explain why excess NH₃ dissolves Zn(OH)₂ but not Al(OH)₃.", steps: ["Zn²⁺ can form a stable soluble ammine complex with NH₃.", "Al³⁺ does not form a soluble ammine complex under these conditions.", "The difference is the stability of the complex, not the amount of OH⁻ alone."], answer: "Answer: Zn²⁺ forms [Zn(NH₃)₄]²⁺; Al³⁺ does not." }
  ],
  bridge: {
    title: "Confirm the dangerous ion in B",
    intro: "Use the amphoteric table and the confirmatory tests. Rule out the ions that share the white precipitate.",
    rows: [
      { label: "B · white ppt, soluble in excess NaOH", options: ["Zn²⁺, Al³⁺ or Pb²⁺ possible", "Only Ca²⁺ possible", "Only Fe³⁺ possible"], answer: "Zn²⁺, Al³⁺ or Pb²⁺ possible", hint: "All three are amphoteric." },
      { label: "B · NH₃ excess: precipitate stays", options: ["Zn²⁺ likely", "Al³⁺ or Pb²⁺ possible", "Cu²⁺ confirmed"], answer: "Al³⁺ or Pb²⁺ possible", hint: "Zinc would dissolve." },
      { label: "B · KI gives a bright yellow precipitate", options: ["Pb²⁺ confirmed", "Al³⁺ confirmed", "Ca²⁺ confirmed"], answer: "Pb²⁺ confirmed", hint: "Yellow PbI₂." },
      { label: "C · white ppt, insoluble in excess NaOH", options: ["Ca²⁺ possible, not lead", "Pb²⁺ confirmed", "Zn²⁺ confirmed"], answer: "Ca²⁺ possible, not lead", hint: "C is not amphoteric, and KI gives no yellow." }
    ],
    verdict: "<p><strong>Verdict:</strong> B contains Pb²⁺ — the dangerous ion. C is calcium, not lead. The factory's drainage is the hazard, and the intake is downstream of it.</p>"
  },
  bigIdea: "When ions share an observation, the confirmatory test is the only thing that earns the word “confirmed”.",
  reflect: {
    icans: ["I can describe the amphoteric three with NaOH and NH₃.", "I can explain complex-ion formation.", "I can choose a confirmatory test for Zn²⁺, Al³⁺, Pb²⁺, Fe²⁺ and Fe³⁺.", "I can use a control.", "I can calculate the mass of a confirmatory precipitate."],
    exit: { q: "A white precipitate dissolves in excess NaOH and gives a yellow precipitate with KI. Name the ion and write the equation for the yellow precipitate.", a: "Pb²⁺; <code>Pb²⁺ + 2I⁻ → PbI₂(s)</code>." },
    recall: ["the amphoteric three table", "the lead confirmatory tests", "the iron confirmatory tests", "present versus confirmed", "one lead-safety rule", "the zinc ammine equation"]
  },
  assignment: {
    partA: "Paper work only. Design a flow chart that would separate a mixture of Zn²⁺, Al³⁺ and Pb²⁺ using NaOH, NH₃ and KI, with a control at each stage. Do not handle lead salts at home.",
    partB: [
      { q: "Describe the reactions of Zn²⁺, Al³⁺ and Pb²⁺ with NaOH in drops and excess.", marks: 4, a: "Each gives a white gelatinous ppt in drops (1); Zn dissolves to [Zn(OH)₄]²⁻ (1); Al to [Al(OH)₄]⁻ (1); Pb to [Pb(OH)₄]²⁻ (1)." },
      { q: "Write equations for the dissolution of Zn(OH)₂, Al(OH)₃ and Pb(OH)₂ in excess NaOH, and the zinc ammine complex.", marks: 4, a: "<code>Zn(OH)₂ + 2OH⁻ → [Zn(OH)₄]²⁻</code> (1); <code>Al(OH)₃ + OH⁻ → [Al(OH)₄]⁻</code> (1); <code>Pb(OH)₂ + 2OH⁻ → [Pb(OH)₄]²⁻</code> (1); <code>Zn(OH)₂ + 4NH₃ → [Zn(NH₃)₄]²⁺ + 2OH⁻</code> (1)." },
      { q: "Describe two confirmatory tests for Pb²⁺, with observations.", marks: 4, a: "KI: bright yellow PbI₂ (1), insoluble in excess NH₃ (1); K₂CrO₄: yellow PbCrO₄ (1); dilute HCl: white PbCl₂, soluble on boiling and reappearing on cooling (1)." },
      { q: "Describe the confirmatory tests for Fe²⁺ and Fe³⁺.", marks: 4, a: "Fe²⁺ with K₃[Fe(CN)₆]: dark blue (1); decolourises acidified KMnO₄ (1). Fe³⁺ with KSCN: blood-red (1); with K₄[Fe(CN)₆]: Prussian blue (1)." },
      { q: "A white ppt dissolves in excess NaOH, does not dissolve in excess NH₃, and gives yellow with KI. A second white ppt dissolves in both excess NaOH and excess NH₃. Identify both ions.", marks: 4, a: "First Pb²⁺ (1): amphoteric, insoluble in NH₃, yellow PbI₂ (1). Second Zn²⁺ (1): soluble ammine complex (1)." },
      { q: "50.0 cm³ of 0.0100 mol dm⁻³ Pb(NO₃)₂ is treated with excess KI. Find the mass of PbI₂. (M = 461)", marks: 4, a: "<code>n = 0.0100 × 0.0500 = 0.000500 mol</code> (1); ratio 1:1 (1); <code>m = 0.000500 × 461 = 0.2305 g</code> (1); unit (1)." },
      { q: "Why is the excess NaOH result not enough on its own to identify an amphoteric ion?", marks: 3, a: "Zn²⁺, Al³⁺ and Pb²⁺ all dissolve (1); the excess narrows the field but does not separate them (1); a second reagent such as NH₃ or KI is needed (1)." },
      { q: "State three safety rules for handling lead(II) salts.", marks: 3, a: "Gloves and goggles (1); no eating, drinking or hand-to-mouth contact (1); collect lead waste separately, do not pour it down the sink, wash hands (1)." }
    ]
  },
  teacher: "<p><strong>80-minute timetable:</strong> 0–5 Do Now · 5–15 Story & Wonder · 15–45 Sort + bench · <strong>45–50 movement break</strong> · 50–65 Make sense & zoom · 65–80 Examples, Bridge, quiz.</p><p><strong>Competences:</strong> L1 design a separation order; L3 lead salts are toxic; L4 matrix, equation, confirmatory colour; L5 virtual bench; L7 protect community water.</p><p><strong>Support:</strong> a three-ion flow chart. <strong>Stretch:</strong> why PbCl₂ dissolves in hot water but PbI₂ does not.</p>",
  narration: {
    script: [
      { title: "Do Now", steps: [{ target: "#donow", cue: "Four cards", say: "Answer from memory, then reveal. The links take you back to Lesson 2." }] },
      { title: "The Story", steps: [{ target: "#story", cue: "Lead in the drainage", say: "Zinc, aluminium and lead all dissolve in excess NaOH. Chidi thinks aluminium. Zainab adds KI and gets a bright yellow precipitate: lead." }] },
      { title: "The Bench", steps: [{ target: "#practical", cue: "Amphoteric three", say: "Test NaOH and NH₃ in drops and excess, then confirm with KI and K₂CrO₄. Always run a known control." }] },
      { title: "Make Sense", steps: [{ target: "#concepts", cue: "Complex ions", say: "Excess OH⁻ pulls the metal centre into a soluble complex. NH₃ does the same for zinc and copper, but not for aluminium." }] },
      { title: "Examples and Bridge", steps: [{ target: "#examples", cue: "Show every line", say: "Write the amphoteric equations with charges. Then confirm the dangerous ion in B and rule out aluminium." }] },
      { title: "Quiz and Reflect", steps: [{ target: "#quiz", cue: "Twelve questions", say: "Twelve questions with instant feedback, then rate yourself and take the paper home." }] }
    ]
  }
};
