window.LESSON = {
  number: 2, total: 7,
  title: "Two Alkalis, <em>two fingerprints</em>",
  question: "How can two colourless reagents make different metal ions show themselves?",
  heroArt: "NaOH · NH₃",
  heroArtSmall: "Drops, then excess: two lines of evidence for every ion.",
  objectives: [
    { n: "01", text: "Describe the reaction of Ca²⁺, Cu²⁺, Fe²⁺, Fe³⁺ and NH₄⁺ with NaOH and NH₃, in drops and in excess." },
    { n: "02", text: "Explain why the excess result is as important as the drops result." },
    { n: "03", text: "Write ionic equations for the hydroxide precipitates and the ammonium gas test." },
    { n: "04", text: "Use the results to identify the cations in the case samples." },
    { n: "05", text: "Calculate the mass of a hydroxide precipitate from a given amount of ion." }
  ],
  meta: [{ c: "var(--amber)", t: "L1 Predict" }, { c: "var(--pink)", t: "L2 Local context" }, { c: "var(--teal)", t: "L3 Safety" }, { c: "var(--ok)", t: "L4 Tables" }, { c: "var(--warn)", t: "L5 Virtual bench" }],
  timetable: [["0–5", "Do Now"], ["5–15", "Story & Wonder"], ["15–45", "Sort + bench"], ["45–50", "Movement break"], ["50–65", "Make sense & zoom"], ["65–80", "Examples, Bridge, quiz"]],
  story: {
    beats: [
      { who: "zainab", set: "lab", caption: "Three filtrates on the bench.", text: "A is clear, B is dark, C is cloudy. Where do I start?" },
      { who: "eze", set: "lab", caption: "Mr Eze explains the two alkalis.", text: "Sodium hydroxide gives every solution a high dose of OH⁻. Ammonia gives a smaller dose, and it can also grab the metal as a ligand." },
      { who: "chidi", set: "lab", caption: "Chidi's rule.", text: "So if I see a white precipitate, it is calcium. White means calcium." },
      { who: "zainab", set: "lab", caption: "A dirty-green precipitate appears.", text: "No. It is iron(II), and the air is turning it brown." },
      { who: "eze", set: "lab", caption: "The excess test.", text: "The drops tell you a precipitate formed; the excess tells you whether it dissolves. Both lines earn marks." },
      { who: "zainab", set: "lab", caption: "The case file grows.", text: "So A carries iron and calcium, B carries copper, and C is a calcium salt. We are naming ions, not guessing." }
    ]
  },
  wonder: {
    prompt: "Why does the same reagent give different colours with different ions, and why must we record what happens in excess?",
    seeds: ["Iron(II) is green, iron(III) is brown (Zainab)", "Copper gives blue (Chidi)", "Ammonia dissolves some precipitates (Mr Eze)", "A white precipitate could be calcium, zinc, aluminium or lead (Audu)"]
  },
  sort: {
    intro: "What do you see first when NaOH is added? Sort by the first observation, before the excess result.",
    bins: [{ id: "coloured", label: "Coloured precipitate" }, { id: "white", label: "White precipitate" }, { id: "none", label: "No precipitate" }],
    items: [
      { id: "a1", name: "Cu²⁺", bin: "coloured", why: "Blue Cu(OH)₂." },
      { id: "a2", name: "Fe²⁺", bin: "coloured", why: "Dirty-green Fe(OH)₂." },
      { id: "a3", name: "Fe³⁺", bin: "coloured", why: "Reddish-brown Fe(OH)₃." },
      { id: "a4", name: "Ca²⁺", bin: "white", why: "White Ca(OH)₂." },
      { id: "a5", name: "Zn²⁺", bin: "white", why: "White gelatinous Zn(OH)₂." },
      { id: "a6", name: "Al³⁺", bin: "white", why: "White gelatinous Al(OH)₃." },
      { id: "a7", name: "Pb²⁺", bin: "white", why: "White Pb(OH)₂." },
      { id: "a8", name: "NH₄⁺", bin: "none", why: "No precipitate; NH₃ gas on warming." },
      { id: "a9", name: "Na⁺", bin: "none", why: "No precipitate." },
      { id: "a10", name: "K⁺", bin: "none", why: "No precipitate." }
    ]
  },
  bench: {
    mode: "cations-basic", key: "cation", modeLabel: "Cations",
    intro: "Add NaOH and NH₃ in drops, then in excess. The drops show a precipitate; the excess shows whether it dissolves.",
    samples: [{ id: "ca", label: "Ca²⁺" }, { id: "cu", label: "Cu²⁺" }, { id: "fe2", label: "Fe²⁺" }, { id: "fe3", label: "Fe³⁺" }, { id: "nh4", label: "NH₄⁺" }],
    reagents: [{ id: "naoh", label: "NaOH" }, { id: "nh3", label: "NH₃" }], excess: true,
    hint: "Record the drops observation, then tap “Add excess” and record again.",
    method: [
      { h: "Five clean tubes", p: "Ca²⁺, Cu²⁺, Fe²⁺, Fe³⁺ and NH₄⁺." },
      { h: "NaOH in drops", p: "Record colour; then add excess." },
      { h: "NH₃ on fresh portions", p: "Drops, then excess. Record both." },
      { h: "Warm the ammonium tube", p: "Test the gas with moist red litmus and HCl." }
    ],
    columns: ["Test", "Observation", "Inference"],
    expected: "<p><strong>Ca²⁺:</strong> white ppt with NaOH, insoluble in excess; no ppt with NH₃. Confirm by brick-red flame and white CaC₂O₄.</p><p><strong>Cu²⁺:</strong> blue ppt with NaOH, insoluble in excess; light-blue ppt with NH₃, soluble in excess to deep blue <span class='chem-eq'>[Cu(NH₃)₄]²⁺</span>.</p><p><strong>Fe²⁺:</strong> dirty-green ppt with NaOH or NH₃, insoluble in excess, turning brown on standing. Confirm with K₃[Fe(CN)₆] (Turnbull's blue).</p><p><strong>Fe³⁺:</strong> reddish-brown ppt with NaOH or NH₃, insoluble in excess. Confirm with KSCN (blood-red).</p><p><strong>NH₄⁺:</strong> no ppt; on warming, a colourless gas turns moist red litmus blue and gives dense white fumes with concentrated HCl.</p>",
    questions: [
      { q: "Why is a white precipitate not enough to identify calcium?", a: "Zinc, aluminium and lead also give white precipitates. The excess result and a confirmatory test are needed." },
      { q: "Why does NH₃ give no precipitate with Ca²⁺?", a: "NH₃ is a weak base; the OH⁻ concentration is too low to exceed Ksp(Ca(OH)₂)." },
      { q: "What happens to Fe(OH)₂ on standing, and why?", a: "It is oxidised by oxygen to brown Fe(OH)₃: 4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃." },
      { q: "Which cation gives a deep-blue solution in excess NH₃?", a: "Cu²⁺, through [Cu(NH₃)₄]²⁺." },
      { q: "Why must the ammonium tube be warmed?", a: "Warming releases NH₃ gas so it can be tested with litmus and HCl." }
    ]
  },
  concepts: {
    definitions: [
      { t: "Hydroxide precipitate", d: "an insoluble solid formed when OH⁻ joins a metal ion in solution." },
      { t: "Drops / excess", d: "a small amount of reagent / more than enough to react with all the ions." },
      { t: "Amphoteric", d: "a hydroxide that dissolves in excess alkali by forming a complex ion." },
      { t: "Complex ion", d: "a metal ion bonded to ligands such as NH₃ or OH⁻." }
    ],
    equations: [
      { eq: "Ca²⁺ + 2OH⁻ → Ca(OH)₂(s)", note: "white precipitate" },
      { eq: "Cu²⁺ + 2OH⁻ → Cu(OH)₂(s)", note: "blue precipitate" },
      { eq: "Cu(OH)₂(s) + 4NH₃ → [Cu(NH₃)₄]²⁺ + 2OH⁻", note: "deep-blue solution in excess" },
      { eq: "Fe²⁺ + 2OH⁻ → Fe(OH)₂(s)", note: "dirty-green precipitate" },
      { eq: "4Fe(OH)₂(s) + O₂ + 2H₂O → 4Fe(OH)₃(s)", note: "brown on standing" },
      { eq: "Fe³⁺ + 3OH⁻ → Fe(OH)₃(s)", note: "reddish-brown precipitate" },
      { eq: "NH₄⁺ + OH⁻ → NH₃(g) + H₂O", note: "on warming" }
    ],
    callout: "NaOH supplies a high concentration of OH⁻; NH₃ supplies a low concentration and can also act as a ligand. The drops tell you a precipitate formed; the excess tells you whether it dissolves.",
    table: {
      head: ["Cation", "Colour in solution", "NaOH drops / excess", "NH₃ drops / excess", "Confirm"],
      rows: [
        ["Ca²⁺", "colourless", "white / insoluble", "no ppt / no ppt", "brick-red flame"],
        ["Cu²⁺", "blue", "blue / insoluble", "light blue / deep blue", "ammine complex"],
        ["Fe²⁺", "pale green", "dirty green / insoluble, brown on standing", "dirty green / insoluble", "Turnbull's blue"],
        ["Fe³⁺", "yellow-brown", "reddish-brown / insoluble", "reddish-brown / insoluble", "blood-red with KSCN"],
        ["NH₄⁺", "colourless", "no ppt / NH₃ on warming", "no visible reaction", "white fumes with HCl"]
      ]
    },
    pins: [
      { n: "Ca²⁺", d: "white ppt with NaOH, insoluble in excess; no ppt with NH₃; brick-red flame." },
      { n: "Cu²⁺", d: "blue ppt; excess NH₃ gives the deep-blue ammine complex." },
      { n: "Fe²⁺", d: "dirty-green ppt, brown on standing; Turnbull's blue confirm." },
      { n: "Fe³⁺", d: "reddish-brown ppt; blood-red with KSCN." },
      { n: "NH₄⁺", d: "no ppt; warming releases NH₃, which turns moist red litmus blue." }
    ]
  },
  zoom: { intro: "Watch OH⁻ attack a metal aquo complex, then watch NH₃ ligands replace water around copper.", modes: [{ id: "hydroxide", label: "Hydroxide" }, { id: "ammine", label: "Copper ammine" }] },
  examples: [
    { title: "Example 1 · Ionic equation for iron(III)", q: "Write the ionic equation for Fe³⁺ with NaOH.", steps: ["Write the ions: Fe³⁺ and OH⁻.", "Balance the charge: three OH⁻ are needed for one Fe³⁺.", "<code>Fe³⁺ + 3OH⁻ → Fe(OH)₃(s)</code>"], answer: "Answer: Fe³⁺ + 3OH⁻ → Fe(OH)₃(s)." },
    { title: "Example 2 · Deducing a cation from a table", q: "A green solution gives a dirty-green precipitate with NaOH that turns brown on standing; NH₃ gives the same green precipitate. Name the cation.", steps: ["The green colour and dirty-green precipitate point to Fe²⁺.", "The brown colour on standing is Fe(OH)₂ oxidising to Fe(OH)₃.", "NH₃ gives the same result because both reagents supply OH⁻; confirm with K₃[Fe(CN)₆]."], answer: "Answer: Fe²⁺." },
    { title: "Example 3 · Mass of copper(II) hydroxide", q: "25.0 cm³ of 0.0200 mol dm⁻³ CuSO₄ is treated with excess NaOH. Find the mass of Cu(OH)₂ precipitated. (M = 98 g mol⁻¹)", steps: ["<code>n = 0.0200 × 0.0250 = 0.000500 mol</code>", "Ratio 1:1, so n(Cu(OH)₂) = 0.000500 mol.", "<code>m = 0.000500 × 98 = 0.0490 g</code>"], answer: "Answer: 0.0490 g." },
    { title: "Example 4 · Why ammonia gives no precipitate with calcium", q: "Explain why NH₃(aq) gives no precipitate with Ca²⁺, while NaOH does.", steps: ["NH₃ is a weak base, so the concentration of OH⁻ is low.", "The ionic product does not reach Ksp(Ca(OH)₂).", "NaOH supplies a high [OH⁻], so Ca(OH)₂ precipitates."], answer: "Answer: the low [OH⁻] in ammonia is not enough to exceed Ksp." }
  ],
  bridge: {
    title: "Identify the cations in A, B and C",
    intro: "Use the drops and excess observations. If a white precipitate could be more than one ion, choose “needs a confirmatory test”.",
    rows: [
      { label: "A · dirty green, then brown", options: ["Fe²⁺ present", "Cu²⁺ confirmed", "NH₄⁺ confirmed"], answer: "Fe²⁺ present", hint: "The brown colour is oxidation." },
      { label: "A · white ppt with NaOH, insoluble in excess", options: ["Ca²⁺ possible", "Zn²⁺ confirmed", "Pb²⁺ confirmed"], answer: "Ca²⁺ possible", hint: "A confirmatory flame or oxalate test is still needed." },
      { label: "B · blue ppt, deep blue in excess NH₃", options: ["Cu²⁺ confirmed", "Fe³⁺ present", "Ca²⁺ confirmed"], answer: "Cu²⁺ confirmed", hint: "The ammine complex is the fingerprint." },
      { label: "C · white ppt, insoluble in excess NaOH, no NH₃ ppt", options: ["Ca²⁺ possible", "Zn²⁺ confirmed", "Al³⁺ confirmed"], answer: "Ca²⁺ possible", hint: "Brick-red flame confirms." }
    ],
    verdict: "<p><strong>Verdict:</strong> A is iron- and calcium-rich; B contains copper; C is a calcium salt. The case now has cations, but the anions are still unknown.</p>"
  },
  bigIdea: "Two alkalis, two doses, two lines of evidence per ion.",
  reflect: {
    icans: ["I can give the NaOH drops and excess result for five cations.", "I can give the NH₃ drops and excess result.", "I can write the ionic equation for a hydroxide precipitate.", "I can explain the ammonium gas test.", "I can calculate the mass of a precipitate."],
    exit: { q: "50.0 cm³ of 0.0100 mol dm⁻³ FeCl₃ is treated with excess NaOH. Find the moles of Fe(OH)₃ formed.", a: "<code>n = 0.0100 × 0.0500 = 0.000500 mol</code>; ratio 1:1, so n(Fe(OH)₃) = 0.000500 mol." },
    recall: ["the five cation colours", "NaOH drops/excess for each", "NH₃ drops/excess for each", "the ammonium gas test", "two ionic equations", "one precaution"]
  },
  assignment: {
    partA: "Paper work only. Make a table of five metal-containing household items (iron supplement, copper coin, chalk slurry, salty water, cloudy limewater) and predict what NaOH and NH₃ would do. Do not test unknown household chemicals; do not handle lead or batteries.",
    partB: [
      { q: "Complete the NaOH observations for Ca²⁺, Cu²⁺, Fe²⁺, Fe³⁺ and NH₄⁺.", marks: 4, a: "Ca white ppt, insoluble (1); Cu blue ppt, insoluble (1); Fe²⁺ dirty green, brown on standing, and Fe³⁺ reddish-brown (1); NH₄⁺ no ppt, NH₃ on warming (1)." },
      { q: "Complete the NH₃ observations for the same five cations.", marks: 4, a: "Ca no ppt (1); Cu light blue, deep blue in excess (1); Fe²⁺ dirty green and Fe³⁺ reddish-brown (1); NH₄⁺ no visible reaction (1)." },
      { q: "Write ionic equations for Ca²⁺, Cu²⁺, Fe²⁺ and Fe³⁺ with NaOH.", marks: 4, a: "<code>Ca²⁺ + 2OH⁻ → Ca(OH)₂(s)</code> (1); <code>Cu²⁺ + 2OH⁻ → Cu(OH)₂(s)</code> (1); <code>Fe²⁺ + 2OH⁻ → Fe(OH)₂(s)</code> (1); <code>Fe³⁺ + 3OH⁻ → Fe(OH)₃(s)</code> (1)." },
      { q: "Describe, in the past tense, how you would test for NH₄⁺ in a solid salt.", marks: 4, a: "Sample in a tube; NaOH added (1); warmed gently, mouth away (1); gas wafted to moist red litmus, turns blue (1); glass rod with concentrated HCl gives white fumes (1)." },
      { q: "A dirty-green precipitate turns brown on standing. Deduce the ion and explain.", marks: 4, a: "Fe²⁺ (1); Fe(OH)₂ (1); <code>4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃</code> (1); Fe(OH)₃ is reddish-brown (1)." },
      { q: "25.0 cm³ of 0.0200 mol dm⁻³ CuSO₄ is treated with excess NaOH. Find the mass of Cu(OH)₂. (M = 98)", marks: 4, a: "<code>n = 0.0200 × 0.0250 = 0.000500 mol</code> (1); ratio 1:1 (1); <code>m = 0.000500 × 98 = 0.0490 g</code> (1); unit (1)." },
      { q: "Why is the excess observation as important as the drops observation?", marks: 3, a: "Drops show a precipitate formed (1); excess shows whether it dissolves or changes (1); this separates the amphoteric and complex-forming ions (1)." },
      { q: "Explain why a wet test is needed before writing “Fe²⁺ is confirmed”.", marks: 3, a: "The green precipitate shows Fe²⁺ is present (1); a confirmatory test such as Turnbull's blue is unique (1); only then is “confirmed” allowed (1)." }
    ]
  },
  teacher: "<p><strong>80-minute timetable:</strong> 0–5 Do Now · 5–15 Story & Wonder · 15–45 Sort + bench · <strong>45–50 movement break</strong> · 50–65 Make sense & zoom · 65–80 Examples, Bridge, quiz.</p><p><strong>Competences:</strong> L1 predict a colour; L3 NaOH and NH₃ are corrosive; L4 table, colour, equation; L5 virtual bench.</p><p><strong>Support:</strong> a cation-colour strip. <strong>Stretch:</strong> write the copper ammine equation and explain the colour change.</p>",
  narration: {
    script: [
      { title: "Do Now", steps: [{ target: "#donow", cue: "Four cards", say: "Answer from memory, then reveal. The links take you back to Lesson 1." }] },
      { title: "The Story", steps: [{ target: "#story", cue: "Two alkalis", say: "Mr Eze adds NaOH and NH₃ in drops and excess. Chidi thinks white means calcium. Zainab sees the dirty-green precipitate of iron turning brown." }] },
      { title: "The Bench", steps: [{ target: "#practical", cue: "Drops then excess", say: "Choose a cation and a reagent, add drops, then excess. Record both observations. The excess is where the marks are." }] },
      { title: "Make Sense", steps: [{ target: "#concepts", cue: "Hydroxides and complexes", say: "NaOH supplies OH⁻; NH₃ supplies a little OH⁻ and can act as a ligand. Copper gives the deep-blue ammine complex." }] },
      { title: "Examples and Bridge", steps: [{ target: "#examples", cue: "Show every line", say: "Write the ionic equation with charges and state symbols. Then identify the cations in A, B and C." }] },
      { title: "Quiz and Reflect", steps: [{ target: "#quiz", cue: "Twelve questions", say: "Twelve questions with instant feedback, then rate yourself and take the paper home." }] }
    ]
  }
};
