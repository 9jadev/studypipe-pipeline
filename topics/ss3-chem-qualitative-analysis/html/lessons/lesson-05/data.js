window.LESSON = {
  number: 5, total: 7,
  title: "Acid Radicals II <em>acidification and the brown ring</em>",
  question: "Why must we acidify before we believe a precipitate — and how does a brown ring prove a nitrate?",
  heroArt: "SO₄²⁻ · Cl⁻ · NO₃⁻",
  heroArtSmall: "Acidify first. Then confirm.",
  objectives: [
    { n: "01", text: "Test for SO₄²⁻, SO₃²⁻ and CO₃²⁻ with BaCl₂ followed by dilute HCl." },
    { n: "02", text: "Test for Cl⁻, Br⁻ and I⁻ with AgNO₃ after dilute HNO₃, then excess NH₃." },
    { n: "03", text: "Carry out and explain the brown-ring test for NO₃⁻." },
    { n: "04", text: "Explain why acidification prevents false positives." },
    { n: "05", text: "Calculate the percentage of an ion from a weighed precipitate and compare an ionic product with Ksp." }
  ],
  meta: [{ c: "var(--amber)", t: "L1 Predict" }, { c: "var(--teal)", t: "L3 Acid safety" }, { c: "var(--ok)", t: "L4 Gravimetry" }, { c: "var(--warn)", t: "L5 Bench" }, { c: "var(--pink)", t: "L6 Lab report" }],
  timetable: [["0–5", "Do Now"], ["5–15", "Story & Wonder"], ["15–45", "Sort + bench"], ["45–50", "Movement break"], ["50–65", "Make sense & zoom"], ["65–80", "Examples, Bridge, quiz"]],
  story: {
    beats: [
      { who: "zainab", set: "lab", caption: "A white precipitate with BaCl₂.", text: "Is that sulphate? It is white." },
      { who: "chidi", set: "lab", caption: "Chidi's shortcut.", text: "White precipitate with barium means sulphate. Everyone knows that." },
      { who: "eze", set: "lab", caption: "The acid step.", text: "Add dilute HCl. If it stays, sulphate is confirmed. If it dissolves, it could have been a carbonate or a sulphite." },
      { who: "zainab", set: "lab", caption: "B gives a white curd.", text: "Silver nitrate after nitric acid gives a white curd that dissolves in ammonia. Chloride." },
      { who: "eze", set: "lab", caption: "The brown ring.", text: "Fresh FeSO₄, then concentrated H₂SO₄ down the wall. Do not shake. A brown ring means nitrate." },
      { who: "zainab", set: "market", caption: "The anion picture is complete.", text: "A is sulphate-rich, B is chloride-rich, E is nitrate-polluted. The water case is nearly solved." }
    ]
  },
  wonder: {
    prompt: "Why would a carbonate or a sulphite give a false positive with barium chloride, and how does adding acid remove the false positive?",
    seeds: ["BaCO₃ dissolves in acid (Zainab)", "BaSO₃ dissolves too (Mr Eze)", "BaSO₄ does not (Chidi)", "Ag₂CO₃ dissolves in nitric acid (Audu)"]
  },
  sort: {
    intro: "Which anion is confirmed? Use the acidification step and the ammonia solubility.",
    bins: [{ id: "so4", label: "SO₄²⁻" }, { id: "cl", label: "Cl⁻" }, { id: "no3", label: "NO₃⁻" }],
    items: [
      { id: "n1", name: "white ppt with BaCl₂, insoluble in HCl", bin: "so4", why: "BaSO₄ survives acid." },
      { id: "n2", name: "white ppt with Ba(NO₃)₂, insoluble in HNO₃", bin: "so4", why: "BaSO₄." },
      { id: "n3", name: "white ppt with BaCl₂, insoluble in HCl, brick-red flame", bin: "so4", why: "Sulphate with calcium." },
      { id: "n4", name: "white curd with AgNO₃, soluble in excess NH₃", bin: "cl", why: "AgCl." },
      { id: "n5", name: "white ppt with AgNO₃ that darkens in sunlight", bin: "cl", why: "AgCl photodecomposes." },
      { id: "n6", name: "white curd with AgNO₃, soluble in NH₃, no effervescence", bin: "cl", why: "AgCl." },
      { id: "n7", name: "brown ring at the interface with FeSO₄ and concentrated H₂SO₄", bin: "no3", why: "Nitrate." },
      { id: "n8", name: "brown ring that disappears when the tube is shaken", bin: "no3", why: "The complex is destroyed by mixing." },
      { id: "n9", name: "white ppt with BaCl₂ that dissolves in HCl with effervescence", bin: "so4", why: "This is a carbonate, not sulphate — the acid removes the false positive." },
      { id: "n10", name: "cream ppt with AgNO₃, sparingly soluble in NH₃", bin: "cl", why: "This is bromide, not chloride; the cream colour is the clue." }
    ]
  },
  bench: {
    mode: "anions", key: "anion", modeLabel: "Anions",
    intro: "Acidify before you believe a precipitate. BaCl₂ + HCl for sulphate; AgNO₃ + HNO₃ + NH₃ for halides; FeSO₄ + concentrated H₂SO₄ for nitrate.",
    samples: [{ id: "so4", label: "SO₄²⁻" }, { id: "so3", label: "SO₃²⁻" }, { id: "co3", label: "CO₃²⁻" }, { id: "cl", label: "Cl⁻" }, { id: "br", label: "Br⁻" }, { id: "i", label: "I⁻" }, { id: "no3", label: "NO₃⁻" }],
    reagents: [{ id: "ba", label: "BaCl₂" }, { id: "ag", label: "AgNO₃" }, { id: "ring", label: "Brown ring" }], excess: true,
    hint: "Record the precipitate, then the acid result. Only a precipitate that survives acid is sulphate.",
    method: [
      { h: "BaCl₂, then HCl", p: "White ppt that remains = SO₄²⁻." },
      { h: "HNO₃, AgNO₃, NH₃", p: "White/cream/yellow; NH₃ solubility separates the halides." },
      { h: "Brown ring", p: "Fresh FeSO₄, concentrated H₂SO₄ down the wall; do not shake." },
      { h: "Filter, wash, dry, weigh", p: "The mass of BaSO₄ or AgCl gives the percentage of the ion." }
    ],
    columns: ["Test", "Observation", "Inference"],
    expected: "<p><strong>SO₄²⁻:</strong> white BaSO₄, insoluble in dilute HCl.</p><p><strong>SO₃²⁻:</strong> white BaSO₃, soluble in dilute HCl; the solid gives SO₂ with acid.</p><p><strong>CO₃²⁻:</strong> white BaCO₃, soluble in HCl with effervescence; CO₂ turns limewater milky.</p><p><strong>Cl⁻:</strong> white curdy AgCl, soluble in excess NH₃; darkens in sunlight.</p><p><strong>Br⁻:</strong> cream AgBr, sparingly soluble in excess NH₃.</p><p><strong>I⁻:</strong> yellow AgI, insoluble in excess NH₃.</p><p><strong>NO₃⁻:</strong> brown ring at the interface; the ring disappears on shaking.</p>",
    questions: [
      { q: "Why is dilute HCl added after BaCl₂?", a: "To dissolve BaCO₃ and BaSO₃, which would otherwise give a false positive. BaSO₄ remains." },
      { q: "Why is dilute HNO₃ used before AgNO₃, and not HCl?", a: "HNO₃ acidifies without adding Cl⁻; HCl would precipitate AgCl and give a false positive." },
      { q: "Why is the brown ring destroyed by shaking?", a: "The ring is a delicate complex at the interface; shaking mixes the layers and destroys it." },
      { q: "Why must the FeSO₄ be freshly prepared?", a: "Old FeSO₄ has oxidised to Fe³⁺ and gives no ring." },
      { q: "How does washing the precipitate improve the accuracy of the percentage?", a: "It removes soluble impurities that would add to the mass." }
    ]
  },
  concepts: {
    definitions: [
      { t: "Acidification", d: "adding dilute acid to remove ions that would otherwise precipitate with the test reagent." },
      { t: "Gravimetric determination", d: "finding the mass of an ion from the mass of a precipitate." },
      { t: "Ionic product Q", d: "the product of ion concentrations at the moment of mixing; if Q > Ksp, a precipitate forms." }
    ],
    equations: [
      { eq: "Ba²⁺ + SO₄²⁻ → BaSO₄(s)", note: "white, acid-insoluble" },
      { eq: "Ba²⁺ + SO₃²⁻ → BaSO₃(s)", note: "white, acid-soluble" },
      { eq: "BaSO₃(s) + 2H⁺ → Ba²⁺ + SO₂(g) + H₂O", note: "the acid step" },
      { eq: "Ag⁺ + Cl⁻ → AgCl(s)", note: "white curd" },
      { eq: "AgCl(s) + 2NH₃ → [Ag(NH₃)₂]⁺ + Cl⁻", note: "dissolves in excess" },
      { eq: "Ag⁺ + Br⁻ → AgBr(s)", note: "cream" },
      { eq: "Ag⁺ + I⁻ → AgI(s)", note: "yellow" },
      { eq: "NO₃⁻ + 3Fe²⁺ + 4H⁺ → NO(g) + 3Fe³⁺ + 2H₂O", note: "brown-ring chemistry" }
    ],
    callout: "Acidification removes the impostors: BaCO₃ and BaSO₃ dissolve in HCl, BaSO₄ does not; Ag₂CO₃ dissolves in HNO₃, AgCl does not (but AgCl does dissolve in NH₃).",
    table: {
      head: ["Anion", "Reagent", "Observation", "Acid behaviour", "Confirm"],
      rows: [
        ["SO₄²⁻", "BaCl₂", "white ppt", "insoluble in HCl", "BaSO₄"],
        ["SO₃²⁻", "BaCl₂", "white ppt", "soluble in HCl", "SO₂ with acid"],
        ["CO₃²⁻", "BaCl₂", "white ppt", "soluble with effervescence", "CO₂ limewater"],
        ["Cl⁻", "AgNO₃", "white curd", "soluble in NH₃", "AgCl"],
        ["Br⁻", "AgNO₃", "cream ppt", "sparingly soluble in NH₃", "AgBr"],
        ["I⁻", "AgNO₃", "yellow ppt", "insoluble in NH₃", "AgI"],
        ["NO₃⁻", "FeSO₄ + H₂SO₄", "brown ring", "—", "do not shake"]
      ]
    },
    pins: [
      { n: "SO₄²⁻", d: "BaSO₄ white, insoluble in HCl; weigh it to find the percentage." },
      { n: "Cl⁻", d: "White curd, soluble in excess NH₃; darkens in sunlight." },
      { n: "Br⁻", d: "Cream precipitate, sparingly soluble in excess NH₃." },
      { n: "I⁻", d: "Yellow precipitate, insoluble in excess NH₃." },
      { n: "NO₃⁻", d: "Brown ring with fresh FeSO₄ and concentrated H₂SO₄; do not shake." }
    ]
  },
  zoom: { intro: "Watch BaSO₃ dissolve in acid while BaSO₄ stays, then watch the brown ring form at the interface.", modes: [{ id: "acidify", label: "Acidification" }, { id: "brownring", label: "Brown ring" }] },
  examples: [
    { title: "Example 1 · Percentage sulphate from BaSO₄", q: "3.00 g of an impure sulphate gives 2.33 g of BaSO₄. Find the percentage of SO₄²⁻. (BaSO₄ = 233, SO₄ = 96)", steps: ["<code>n = 2.33 ÷ 233 = 0.0100 mol</code>", "Ratio 1:1, so n(SO₄²⁻) = 0.0100 mol.", "<code>m = 0.0100 × 96 = 0.960 g</code>", "<code>p = (0.960 ÷ 3.00) × 100 = 32.0 %</code>"], answer: "Answer: 32.0 %." },
    { title: "Example 2 · Percentage chloride from AgCl", q: "2.00 g of an impure chloride gives 4.305 g of AgCl. Find the percentage of NaCl. (AgCl = 143.5, NaCl = 58.5)", steps: ["<code>n = 4.305 ÷ 143.5 = 0.0300 mol</code>", "Ratio 1:1, so n(NaCl) = 0.0300 mol.", "<code>m = 0.0300 × 58.5 = 1.755 g</code>", "<code>p = (1.755 ÷ 2.00) × 100 = 87.75 %</code>, which is 87.8 % to 3 s.f."], answer: "Answer: 87.8 %." },
    { title: "Example 3 · Will a precipitate form?", q: "Equal volumes of 0.0100 mol dm⁻³ Pb(NO₃)₂ and 0.0100 mol dm⁻³ KI are mixed. Ksp(PbI₂) = 1.4 × 10⁻⁸. Will PbI₂ precipitate?", steps: ["Equal volumes dilute each concentration by 2: <code>[Pb²⁺] = 0.0100 ÷ 2 = 0.00500 mol dm⁻³</code>", "<code>[I⁻] = 0.0100 ÷ 2 = 0.00500 mol dm⁻³</code>", "<code>Q = [Pb²⁺][I⁻]² = 0.00500 × (0.00500)² = 1.25 × 10⁻⁷</code>", "Q > Ksp (1.25 × 10⁻⁷ > 1.4 × 10⁻⁸), so a precipitate forms."], answer: "Answer: yes, PbI₂ precipitates." },
    { title: "Example 4 · Deducing an anion from a table", q: "A solution gives a white precipitate with BaCl₂ that dissolves in dilute HCl with effervescence; the gas turns limewater milky. Name the anion.", steps: ["The precipitate with Ba²⁺ could be a carbonate or a sulphite.", "The gas turns limewater milky and has no choking smell, so it is CO₂.", "The anion is CO₃²⁻."], answer: "Answer: carbonate, CO₃²⁻." }
  ],
  bridge: {
    title: "Complete the anion report",
    intro: "Use the acidification result, the halide colours and the brown ring.",
    rows: [
      { label: "A · white ppt with BaCl₂, remains in HCl", options: ["SO₄²⁻ confirmed", "CO₃²⁻ confirmed", "Cl⁻ confirmed"], answer: "SO₄²⁻ confirmed", hint: "BaSO₄ is acid-insoluble." },
      { label: "B · white curd with AgNO₃, dissolves in NH₃", options: ["Cl⁻ confirmed", "Br⁻ confirmed", "I⁻ confirmed"], answer: "Cl⁻ confirmed", hint: "AgCl is soluble in excess NH₃." },
      { label: "E · brown ring at the interface", options: ["NO₃⁻ confirmed", "SO₄²⁻ confirmed", "I⁻ confirmed"], answer: "NO₃⁻ confirmed", hint: "Brown ring = nitrate." },
      { label: "C · white ppt with BaCl₂, dissolves in HCl with fizzing", options: ["CO₃²⁻, not sulphate", "SO₄²⁻ confirmed", "NO₃⁻ confirmed"], answer: "CO₃²⁻, not sulphate", hint: "The acid removes the false positive." }
    ],
    verdict: "<p><strong>Verdict:</strong> A is sulphate-rich, B is chloride-rich, E is nitrate-polluted, and C is a carbonate. The acidification step has separated the real sulphate from the impostors.</p>"
  },
  bigIdea: "Acidify before you believe a precipitate; weigh it and the ion becomes a number.",
  reflect: {
    icans: ["I can test for sulphate, sulphite and carbonate.", "I can test for the three halides.", "I can carry out the brown-ring test.", "I can explain acidification.", "I can calculate a percentage from a precipitate and compare Q with Ksp."],
    exit: { q: "1.165 g of BaSO₄ is obtained from a sample. Find the moles of SO₄²⁻.", a: "<code>n = 1.165 ÷ 233 = 0.00500 mol</code>; ratio 1:1, so n(SO₄²⁻) = 0.00500 mol." },
    recall: ["the sulphate test", "the sulphite difference", "the three halide colours", "the brown-ring method", "two acidification reasons", "the gravimetric steps", "the Ksp rule"]
  },
  assignment: {
    partA: "Paper work only. Read the label of a bottled water and a fertiliser, list any sulphate, chloride or nitrate mentioned, and write the test you would use to confirm each. Do not test unknown substances at home.",
    partB: [
      { q: "Describe the test for SO₄²⁻, including the acidification step and the ionic equation.", marks: 4, a: "BaCl₂ gives a white precipitate (1); excess dilute HCl leaves it (1); <code>Ba²⁺ + SO₄²⁻ → BaSO₄(s)</code> (1); the acid dissolves BaCO₃ and BaSO₃ (1)." },
      { q: "Describe the tests for Cl⁻, Br⁻ and I⁻ with AgNO₃, including colours and ammonia behaviour.", marks: 4, a: "Acidify with HNO₃, add AgNO₃ (1); Cl⁻ white curd, soluble in NH₃ (1); Br⁻ cream, sparingly soluble (1); I⁻ yellow, insoluble (1)." },
      { q: "Describe the brown-ring test for NO₃⁻ and explain why the tube must not be shaken.", marks: 4, a: "Fresh FeSO₄ (1); concentrated H₂SO₄ down the wall (1); brown ring at the interface (1); shaking destroys the complex (1)." },
      { q: "Explain why acidification is needed before BaCl₂ and before AgNO₃.", marks: 4, a: "HCl dissolves BaCO₃ and BaSO₃ (1); BaSO₄ remains (1); HNO₃ dissolves Ag₂CO₃ and Ag₂SO₃ (1); HCl cannot be used because it adds Cl⁻ and precipitates AgCl (1)." },
      { q: "3.00 g of an impure sulphate gives 2.33 g of BaSO₄. Calculate the percentage of SO₄²⁻. (BaSO₄ = 233, SO₄ = 96)", marks: 4, a: "<code>n = 2.33 ÷ 233 = 0.0100 mol</code> (1); ratio 1:1 (1); <code>m = 0.0100 × 96 = 0.960 g</code> (1); <code>p = (0.960 ÷ 3.00) × 100 = 32.0 %</code> (1)." },
      { q: "2.00 g of an impure chloride gives 4.305 g of AgCl. Calculate the percentage of NaCl. (AgCl = 143.5, NaCl = 58.5)", marks: 4, a: "<code>n = 4.305 ÷ 143.5 = 0.0300 mol</code> (1); ratio 1:1 (1); <code>m = 0.0300 × 58.5 = 1.755 g</code> (1); <code>p = (1.755 ÷ 2.00) × 100 = 87.75 %</code>, 87.8 % (1)." },
      { q: "Equal volumes of 0.0100 mol dm⁻³ Pb(NO₃)₂ and KI are mixed. Ksp(PbI₂) = 1.4 × 10⁻⁸. Show whether a precipitate forms.", marks: 3, a: "Concentrations halve to 0.00500 (1); <code>Q = 0.00500 × (0.00500)² = 1.25 × 10⁻⁷</code> (1); Q > Ksp, so PbI₂ precipitates (1)." },
      { q: "State three precautions for a gravimetric determination of sulphate.", marks: 3, a: "Wash the precipitate with distilled water (1); dry to constant mass (1); handle the filter paper carefully so no solid is lost (1)." }
    ]
  },
  teacher: "<p><strong>80-minute timetable:</strong> 0–5 Do Now · 5–15 Story & Wonder · 15–45 Sort + bench · <strong>45–50 movement break</strong> · 50–65 Make sense & zoom · 65–80 Examples, Bridge, quiz.</p><p><strong>Competences:</strong> L1 predict the false positive; L3 concentrated H₂SO₄ and silver nitrate stains; L4 table, equation, precipitate mass; L5 virtual bench; L6 a water laboratory's gravimetric report.</p><p><strong>Support:</strong> an acidification flow chart. <strong>Stretch:</strong> why AgBr is only sparingly soluble in NH₃ while AgCl dissolves readily.</p>",
  narration: {
    script: [
      { title: "Do Now", steps: [{ target: "#donow", cue: "Four cards", say: "Answer from memory, then reveal. The links take you back to Lesson 4." }] },
      { title: "The Story", steps: [{ target: "#story", cue: "Acidify first", say: "A white precipitate with BaCl₂ is not sulphate until it survives acid. B gives a white curd with AgNO₃, soluble in ammonia: chloride. E gives a brown ring: nitrate." }] },
      { title: "The Bench", steps: [{ target: "#practical", cue: "Precipitation", say: "Choose an anion and a reagent. Add drops, then acid, then excess. Record the precipitate and the acid result." }] },
      { title: "Make Sense", steps: [{ target: "#concepts", cue: "Gravimetry", say: "Filter, wash, dry and weigh the precipitate. The mass gives the percentage of the ion. Compare Q with Ksp to predict a precipitate." }] },
      { title: "Examples and Bridge", steps: [{ target: "#examples", cue: "Show every line", say: "Calculate the percentage of sulphate and chloride, then complete the anion report." }] },
      { title: "Quiz and Reflect", steps: [{ target: "#quiz", cue: "Twelve questions", say: "Twelve questions with instant feedback, then rate yourself and take the paper home." }] }
    ]
  }
};
